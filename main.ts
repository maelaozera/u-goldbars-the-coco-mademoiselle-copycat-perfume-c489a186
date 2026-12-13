// The Coco Mademoiselle Copycat Perfume Recipe Contest entry.
// An original inspired-by DIY recipe built from the public notes:
// Sicilian orange and bergamot on top; May rose, jasmine and lychee
// in the heart; patchouli, vetiver, vanilla and white musk at the base.
// The program writes one short recipe text for the pairwise judge.
// Layering base, heart, then top keeps each stage easy to follow.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const title = 'Mademoiselle at the Market (10 ml)';
const needs =
  'You need: 10 ml roller bottle, jojoba oil, pipette, skin-safe essential/fragrance oils below.';
const stepOne = '1) Pour 8 ml jojoba oil into the bottle.';
const stepTwo =
  '2) Base first: 2 drops patchouli, 1 vetiver, 3 vanilla, 4 white musk. Roll to mix.';
const stepThree =
  '3) Heart: 4 drops May rose (or rose), 3 jasmine, 3 lychee. Roll again.';
const stepFour =
  '4) Top last, so it sparkles first: 5 drops Sicilian/sweet orange, 5 bergamot.';
const stepFive =
  '5) Top up with jojoba, cap, shake 20 seconds. Rest 3 days in a dark drawer, shaking daily; bright citrus settles into rosy, musky warmth.';
const wear =
  'Wear 1-2 rolls on wrists/neck. Patch-test first; citrus can irritate in sun, so favour shaded skin. Label, use within 6 months.';
const twist =
  'My twist: layer over plain vanilla lotion; the dry-down turns soft and expensive, the orange-lychee opening stays playful.';

const lines = [
  title,
  needs,
  stepOne,
  stepTwo,
  stepThree,
  stepFour,
  stepFive,
  wear,
  twist,
];

const recipe = lines.join('\n') + '\n';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outputDir, 'entry.txt'), recipe);
