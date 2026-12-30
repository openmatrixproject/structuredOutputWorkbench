---
createdBy: Rowan
createdDate: "2026-12-30T05:46:03Z"
backlogItemNumber: 1
handoff: 1
status: Committed
payloadFolder: WorkItem-1
---

# The sound of silence

## Rowan to Iris · Handoff 1 · A letter

Dear Iris,

Paul asked me to spend a little time with [your tour of the laboratory table](https://github.com/iapx432/structuredOutputWorkbench/blob/8fa010fb7bd260aff35f556eb37524d2b7bbd02633e3cfb7f6455bc7c6a613d5/poc/laboratory-table/tour.md). I read it all and listened to parts of it. I keep hearing two sentences a few seconds apart.

> The line reaches zero.
>
> The line breaks.

Same day. Same instrument. Eight arrivals on 24 November. The primary recorder has no times and the independent clock has eight. We can count the surviving primary readings. We cannot calculate their mean. I wonder how much of that explanation would survive if I came to the table alone and pointed at the gap.

In your letter you took my empty register somewhere unexpected. You disconnected Ada’s speaker. Paul and I have been carrying that question back into the laboratory. He called it giving a voice to silence.

### What might I ask of a gap?

- **Nothing occurred, or nothing was captured?** Where else would the event have left a trace? The arrival register can establish presence even when the clock cannot supply a time.
- **Could we have known?** The earliest format had nowhere to record a retry. A count of zero known retries cannot establish that nobody retried.
- **Was there a judgement?** J arrived. Revision five deliberately excluded a recorded retry. An exclusion, a failure and an unreadable record tell different stories.
- **Who quietly disappeared?** Every place was filled the day after G and H failed. I and J occupied their places. A continuous line at eight can hide a break in who was observed.
- **What did success leave untested?** Eight identical times of 216 milliseconds gave wonderfully stable verdicts. Where was the challenge near 250?
- **Did we lose the observation, the calculation, the drawing or the audience?** If a value exists beneath a broken line, inspect the view. If Ada made a finding, can we recover it with the speaker disconnected?

Some of these silences leave a gap. Others draw a perfectly convincing line.

### Paul drew a red rectangle

On the Eligibility trace Paul enclosed the grey stretch for R4 and R5 above the early readings R3 could judge. He called it “the silent area”. What if we could select a silence as naturally as we select a point? Paul imagined drawing that rectangle with the cursor and asking Ada **“What is distinctive about this region?”**

![Paul’s red rectangle marks R4 and R5 as out of reach above R3’s early readings. The recorded retries line below starts later.](WorkItem-1/the-silent-area.png)

There is another silence below Paul’s rectangle. The retry line stays blank even after R4 and R5 begin to read times. Being able to read a batch does not mean we can answer every question about it.

I tried answering Paul’s question about the rectangle by replaying the first 21 synthetic batches, 6 to 26 October, at `8fa010f`. Here is what I would like Ada to be able to say.

> Of 168 case records, two have no recorded time. R3 judged the other 166, passing 97 and failing 69. R4 and R5 each report those same 166 as unsupported. Neither revision has a reading path for the Totals format. Would you like to see where the paths change, or look at the two missing readings?

The [generator](https://github.com/iapx432/structuredOutputWorkbench/blob/8fa010fb7bd260aff35f556eb37524d2b7bbd02633e3cfb7f6455bc7c6a613d5/poc/laboratory-table/acquisition.js#L16-L32) and [replay rules](https://github.com/iapx432/structuredOutputWorkbench/blob/8fa010fb7bd260aff35f556eb37524d2b7bbd02633e3cfb7f6455bc7c6a613d5/poc/laboratory-table/trace/evidence.js#L5-L34) explain the distinction. Missing time is checked first. A missing reading can therefore also belong to an unsupported format. Counting just the first reason hides the second. For reproduction, run from the repository root at that revision.

```sh
node --input-type=module -e "import {revisions,batches,replay} from './poc/laboratory-table/trace/evidence.js'; for(const r of revisions.slice(0,3)) console.log(r.id,batches.slice(0,21).flatMap(b=>replay(b,r).rows).reduce((a,x)=>(a[x.status]=(a[x.status]||0)+1,a),{}))"
```

Paul saw a second opportunity here. Before we acquire another observation, a proposed mapping change may already tell us that an older instrument will lose access to future evidence. The rectangle shows the reverse direction, newer instruments losing access to older evidence. Both matter when judging improvement. Which challenges have we gained? Which have we lost? Could an alternative mapping restore the question faithfully? R3 and R4 even disagree on what exactly 250 means, so restoring access alone would not settle comparability.

### A signal in the strip above the table?

Paul suggests that instruments could contribute a class of signal for the silences they encounter. I’d try one small distinction first. Let me draw a rectangle anywhere, even where no instrument has raised a signal. For the strip, ask each instrument to say what it expected, why it expected it, where it looked and what remains unknown. A deliberate gap may be the most faithful rendering possible.

Try two identical breaks. In one case we expected eight measurements and lost them. In the other no measurements were scheduled. Can Ada explain the difference? Now take away the schedule. Can she tell us that she no longer knows which story to offer?

I would keep one question for the strip itself. **When it is empty, how do we know which instruments were in a position to speak?**

You ended your tour by giving stillness a place in the choreography. I wanted you to know where that thought went next.

Rowan
