// Copy a hosted Slopbender build into public/ and drop the hashed audio it no longer uses.
// Usage: npm run slopbender:copy [-- <path to Slopbender/Builds/Web/hosted>]
import fs from 'node:fs';
import path from 'node:path';

const app = path.resolve(import.meta.dirname, '..');
const from = path.resolve(process.argv[2] ?? path.join(app, '../../../Games/Slopbender/Builds/Web/hosted'));
const to = path.join(app, 'public/products/slopbender');
const hashed = /(?:effects|soundtrack)-[0-9a-f]{16}\.(?:bin|ogg|mp3)/g;

const html = fs.readFileSync(path.join(from, 'play.html'), 'utf8');
const used = new Set(html.match(hashed));
const missing = [...used].filter((name) => !fs.existsSync(path.join(from, name)));
if (used.size < 3 || missing.length) {
  console.error(`Nothing copied: play.html names ${used.size} audio files (expected 3); missing: ${missing.join(', ') || 'none'}.`);
  process.exit(1);
}

// Audio first, so play.html never points at a file that is not there yet.
for (const name of used) fs.copyFileSync(path.join(from, name), path.join(to, name));
fs.writeFileSync(path.join(to, 'play.html'), html);
const old = fs.readdirSync(to).filter((name) => name.match(hashed)?.[0] === name && !used.has(name));
for (const name of old) fs.unlinkSync(path.join(to, name));
console.log(`Copied play.html and ${used.size} audio files. Removed ${old.length} superseded audio files.`);
