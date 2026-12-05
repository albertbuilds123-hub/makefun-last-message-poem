// Entry for make.fun's "A Poem for the Last Message You Never Sent"
// (u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0),
// Node 22, standard library only.
//
// The task: one poem about the last message you never sent — the
// text typed at 2 a.m. and deleted, the apology that never left
// drafts, the "I miss you" that stayed unsent. An AI judge compares
// the poems in pairs, highest win rate wins.
//
// The poem below stays with one concrete image all the way through:
// a message that was typed, read back, and deleted, and the way it
// keeps living in the drafts folder anyway. No abstract grief, just
// the thumb hovering over send, the backspace key, and the quiet
// after. It is short enough to be read in one breath and specific
// enough to be somebody's own unsent message.
//
// The program writes the poem to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 1000 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The poem itself, exactly as the judge will read it.
const POEM = `I typed it at 2 a.m., every word in place,
read it back twice, then let it go —
not sent, just thumbed away, line by line,
until the screen was empty again.

It lives in drafts now, where unsent things go,
beside the apology and the almost-yes.
Some nights I open it just to make sure
it still says what I meant, and it does.

That is the worst of it: it was ready.
It only ever needed one brave thumb.
So here it is, finally, in a poem instead —
I miss you. I never stopped. I was afraid.`;

const MAX_CHARS = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(text: string): string[] {
  const bad: string[] = [];
  if (!text.trim()) bad.push('empty: the poem is only whitespace');
  if (text.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${text.length} chars (max ${MAX_CHARS})`);
  }
  return bad;
}

const failures = gate(POEM);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), POEM + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${POEM.length} chars)`);
