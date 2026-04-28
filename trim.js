import { readFileSync, writeFileSync } from 'fs';
const f = 'src/pages/LandingPage.jsx';
const lines = readFileSync(f, 'utf8').split('\n').slice(0, 362);
writeFileSync(f, lines.join('\n'));
console.log('Done, kept', lines.length, 'lines');
