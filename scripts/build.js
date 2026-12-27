import { access, readFile } from 'node:fs/promises';

const required = [
  'src/server.js',
  'src/telentir-integration.js',
  'public/index.html',
  'README.md',
  'docker-compose.yml'
];

for (const path of required) {
  await access(new URL(`../${path}`, import.meta.url));
}

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
if (!html.includes('Data sovereignty')) {
  throw new Error('The local architecture guide entry point is missing its expected title.');
}
console.log(`Build checks passed (${required.length} required files). No upstream API calls are built.`);
