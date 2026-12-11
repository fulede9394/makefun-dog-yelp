// Publishes a one-line review written from the resident dog's viewpoint.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const reviewSpec = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 199,
  verdict:
    "3 stars: he reheats one tea four times, lets Kevin the sink spider live rent-free, then charges me a dropped sock for lap access—but the lap is warm, the cheese is shared, and I'll be back tomorrow.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("review must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("review must fit on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`review exceeds ${cap} characters`);
  }
  return trimmed;
}

function publishReview(): void {
  const text = validate(reviewSpec.verdict, reviewSpec.characterCap);
  mkdirSync(dirname(reviewSpec.destination), { recursive: true });
  writeFileSync(reviewSpec.destination, `${text}\n`, "utf8");
}

publishReview();
