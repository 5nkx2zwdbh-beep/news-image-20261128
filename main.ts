// news-image-20261128 entry (Node 22, standard library only).
//
// The picture is entry.png: a 1024x1024 newspaper front page for
// Saturday 28 November 2026, generated whole by Nano Banana 2.1
// (gemini-nano-banana-2.1) from a prompt written for this bounty.
// Lead story: Taiwan votes in local elections as China sends 33
// warplanes and eight warships around the island. Below it: the
// school blast in Asadabad that killed seven children, the record
// drone night over Russia and Ukraine with Kyiv's Black Sea
// ceasefire proposal, and the conservatives' landslide in
// Victoria's state election ending 12 years of Labor rule.
//
// The program does one thing: it places that exact file at the
// grader's output path, byte for byte. No network, no clock, no
// randomness anywhere in the path, so two runs write identical
// bytes. It refuses to run if the source is not a PNG, and after
// writing it reads the output back and refuses to report success
// unless the bytes match the source exactly.
//
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`refusing: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outDir, 'entry.png');

if (!existsSync(sourcePath)) fail(`${sourcePath} is missing`);
const bytes = readFileSync(sourcePath);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  fail(`${sourcePath} is not a PNG`);
}
if (bytes.length < 33 || bytes.readUInt32BE(12) !== 0x49484452) {
  fail(`${sourcePath} has no IHDR chunk where one belongs`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  fail(`${sourcePath} is ${width}x${height}, over the 1024x1024 cap`);
}
if (bytes.length > 1048576) fail(`${sourcePath} is over the 1 MiB cap`);

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, bytes);

const written = readFileSync(targetPath);
if (!written.equals(bytes)) fail(`${targetPath} does not match ${sourcePath} byte for byte`);

const digest = createHash('sha256').update(bytes).digest('hex');
console.log(`wrote ${targetPath} (${bytes.length} bytes, sha256 ${digest}, read back identical)`);
