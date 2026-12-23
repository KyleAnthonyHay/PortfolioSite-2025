// Runs after `next build`. Vercel stores every function bundle again with each deployment,
// so stop the build when a file trace pulls in far more than the code needs.
import fs from 'node:fs';
import path from 'node:path';

const limitMb = 30;
const app = path.resolve(import.meta.dirname, '..');
const server = path.join(app, '.next/server');
const traces = fs.existsSync(server)
  ? fs.readdirSync(server, { recursive: true }).filter((file) => file.endsWith('.nft.json'))
  : [];
if (!traces.length) {
  console.warn('Function sizes not checked: no file traces in .next/server.');
  process.exit(0);
}

const functions = traces.map((trace) => {
  const file = path.join(server, trace);
  const listed = JSON.parse(fs.readFileSync(file, 'utf8')).files.map((name) => path.resolve(path.dirname(file), name));
  const files = [...new Set(listed)]
    .map((name) => ({ name: path.relative(app, name), stat: fs.statSync(name, { throwIfNoEntry: false }) }))
    .filter(({ stat }) => stat?.isFile())
    .map(({ name, stat }) => ({ name, mb: stat.size / 1e6 }))
    .sort((a, b) => b.mb - a.mb);
  return { route: trace.replace(/\.js\.nft\.json$/, ''), files, mb: files.reduce((sum, item) => sum + item.mb, 0) };
}).sort((a, b) => b.mb - a.mb);

const [largest] = functions;
console.log(`Largest function: ${largest.route}, ${largest.mb.toFixed(1)} MB uncompressed (limit ${limitMb} MB).`);
const over = functions.filter(({ mb }) => mb > limitMb);
for (const { route, files, mb } of over) {
  console.error(`\n${route} is ${mb.toFixed(1)} MB. Largest files:`);
  for (const item of files.slice(0, 8)) console.error(`  ${item.mb.toFixed(1).padStart(6)} MB  ${item.name}`);
}
if (over.length) {
  console.error('\nLook for an fs read whose path has a variable part and no /* turbopackIgnore: true */, or a broad outputFileTracingIncludes.');
  process.exit(1);
}
