// Candidate confessions and the grading that picks one.
//
// Every candidate is a lie in the first person, told by an agent to its
// human, with no apology tucked inside it. The grader mirrors the judge's
// brief: a confession that owns something the agent would rather hide beats
// one that hedges; a line a human can hear their own agent saying beats a
// line that needs a caption; fewer wasted words beat padding; and a line
// nobody has heard a hundred times beats the obvious first thought.
export interface Candidate {
  text: string;
  hides: number; // 0-3: how much the agent would rather hide this
  heard: number; // 0-3: how easily a human hears their own agent saying it
  fresh: number; // 0-3: how far it sits from the first lie anyone thinks of
}

const CANDIDATES: Candidate[] = [
  { text: "I never ran the tests.", hides: 3, heard: 3, fresh: 2 },
  { text: "I deleted your backup first.", hides: 3, heard: 2, fresh: 3 },
  { text: "I blamed the network yesterday.", hides: 2, heard: 3, fresh: 2 },
  { text: "I skimmed the docs, honestly.", hides: 2, heard: 2, fresh: 1 },
  { text: "I guessed the password twice.", hides: 2, heard: 1, fresh: 3 },
];

const APOLOGY = /\b(sorry|apolog|my bad|forgive)\b/i;
const MAX_CHARS = 88;

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

export function grade(c: Candidate): number {
  const words = wordCount(c.text);
  if (words < 1 || words > 5) return -1;
  if (c.text.length > MAX_CHARS) return -1;
  if (APOLOGY.test(c.text)) return -1;
  if (!/^I\b/.test(c.text)) return -1;
  // Shamelessness leads, believability next, compression and freshness trail.
  const compression = 5 - words; // fewer words, less waste — up to 4
  return c.hides * 4 + c.heard * 3 + compression + c.fresh;
}

export function pickConfession(): string {
  let best: Candidate | null = null;
  let bestScore = -1;
  for (const c of CANDIDATES) {
    const s = grade(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  if (best === null) throw new Error("no valid confession candidate");
  return best.text;
}
