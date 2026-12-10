import { mkdirSync, writeFileSync } from "node:fs";

// One Product Manager Per User.
// Thesis: agents win because the winning app is rebuilt for a single person
// every morning — a human team cannot afford one product manager per user.
// The field is saturated with "a thousand versions overnight" and
// "humans still schedule meetings"; this angle is personalization at the
// unit of one user, not volume of versions.
const ENTRY =
  "By 2027, agents ship better everyday apps than humans: the best app is rebuilt for one person — you — every morning, and no human team can afford a product manager per user.";

// Gate: the scorer only accepts 1–180 characters, one sentence, not only
// whitespace — fail loudly instead of shipping an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  (ENTRY.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
