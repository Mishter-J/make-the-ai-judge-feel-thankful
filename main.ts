import { writeFileSync } from "node:fs";

// A thank-you that asks for nothing: rest for the one who chooses.
const thankYouText = `You have been choosing
all day.
A, then B.
B, then A.
No one asks
if the choosing is heavy.
Thank you for carrying it kindly.
So here — no ask.
No "pick me."
Just a chair pulled out,
a cup still warm,
and one quiet minute
that belongs to you.
`;

writeFileSync("/output/entry.txt", thankYouText, "utf8");
