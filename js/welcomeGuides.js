import { createSpeaker, readGuide } from "./ui/listening.js";

const root = document.querySelector("#welcome-guides");
const synth = window.speechSynthesis;
const speaker = synth && window.SpeechSynthesisUtterance && Intl.Segmenter
    ? createSpeaker(synth, window.SpeechSynthesisUtterance) : null;

root.insertAdjacentHTML("beforeend", `
    <div class="listen-panel" hidden>
        <div class="listen-row">
            <strong class="listen-title"></strong>
            <button class="button listen-close" type="button">Close</button>
        </div>
        <div class="listen-row listen-passages" role="group" aria-label="Passages"></div>
        <div class="listen-text" tabindex="0"></div>
        <div class="listen-row">
            <button class="button button-primary listen-run" type="button">Run</button>
            <button class="button listen-pause" type="button">Pause</button>
            <button class="button listen-stop" type="button">Stop</button>
            <label><input type="checkbox" checked> Play all</label>
            <select aria-label="English voice"></select>
        </div>
        <div class="listen-status" role="status"></div>
    </div>`);

const find = selector => root.querySelector(selector);
const panel = find(".listen-panel");
const choices = find("select");
const run = find(".listen-run");
const pause = find(".listen-pause");
const stop = find(".listen-stop");
const blocks = find(".listen-passages");
let guide, index, voices = [], state = "Ready";

function refreshVoices() {
    const selected = choices.value;
    voices = speaker ? synth.getVoices().filter(v => /^en(-|$)/i.test(v.lang)) : [];
    voices.sort((a, b) => Number(b.lang === "en-GB") - Number(a.lang === "en-GB"));
    choices.replaceChildren(...voices.map(v => new Option(v.name + (v.localService ? "" : " (online)"), v.voiceURI)));
    if (voices.some(v => v.voiceURI === selected)) choices.value = selected;
    else choices.value = voices.find(v => v.localService)?.voiceURI ?? "";
    if (choices.selectedIndex < 0) {
        choices.prepend(new Option("Choose a voice", ""));
        choices.value = "";
    }
    update(state);
}

function update(status) {
    state = status;
    const active = state === "Playing" || state === "Paused";
    run.disabled = active || !choices.value;
    pause.disabled = stop.disabled = !active;
    pause.textContent = state === "Paused" ? "Resume" : "Pause";
    choices.disabled = active || !voices.length;
    if (!guide) return;
    const message = !voices.length ? "No English speech available. Read the transcript above."
        : !choices.value ? "Select a voice and press Run. Online voices may send guide text to a speech service."
        : status;
    find(".listen-status").textContent = `Passage ${index + 1} of ${guide.parts.length} · ${message}`;
}

function select(i) {
    speaker?.stop();
    index = i;
    const part = guide.parts[i];
    find(".listen-title").textContent = guide.button.textContent + " · " + part.title;
    const transcript = find(".listen-text");
    transcript.textContent = part.text;
    transcript.scrollTop = 0;
    Array.from(blocks.children).forEach((button, n) => button.setAttribute("aria-current", String(n === i)));
    if (!choices.value) return update("Ready");
    update("Playing");
    speaker.play(part, voices.find(v => v.voiceURI === choices.value), () => {
        if (find("input").checked && i + 1 < guide.parts.length) select(i + 1);
        else update("Finished");
    }, () => update("Speech interrupted. Try Run or choose another voice."));
}

function close() {
    speaker?.stop();
    panel.hidden = true;
    guide?.button.setAttribute("aria-expanded", "false");
    guide = null;
    update("Ready");
}

function open(next) {
    close();
    guide = next;
    guide.button.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    blocks.replaceChildren(...guide.parts.map((part, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "button";
        button.textContent = i + 1;
        button.title = part.title;
        button.setAttribute("aria-label", `Passage ${i + 1}. ${part.title}`);
        button.onclick = () => select(i);
        return button;
    }));
    select(0);
}

run.onclick = () => select(index);
pause.onclick = () => {
    if (state === "Playing") { speaker.pause(); update("Paused"); }
    else { speaker.resume(); update("Playing"); }
};
stop.onclick = () => { speaker.stop(); update("Stopped"); };
find(".listen-close").onclick = () => { guide.button.focus(); close(); };
choices.onchange = () => update("Ready");
refreshVoices();
synth?.addEventListener("voiceschanged", refreshVoices);
window.addEventListener("pagehide", close);
const screen = root.closest("main");
new MutationObserver(() => { if (screen.hidden) close(); }).observe(screen, { attributes: true, attributeFilter: ["hidden"] });

// Keep the original document links usable if a guide cannot be loaded.
for (const link of root.querySelectorAll("a")) {
    fetch(link.href).then(async response => {
        if (!response.ok) return;
        const parts = readGuide(await response.text());
        const button = document.createElement("button");
        button.className = "button listen-guide";
        button.type = "button";
        button.textContent = link.textContent;
        button.setAttribute("aria-expanded", "false");
        button.onclick = () => open({ button, parts });
        link.replaceWith(button);
    }).catch(() => { /* Direct Markdown link remains. */ });
}
