import fs from 'node:fs';
const [value] = fs.readdirSync('/input');
fs.writeFileSync('/output/' + value.slice(0, -2) + 'out', fs.readFileSync('/input/' + value).map(b => b^32*((b|32)-97>>>0<26)));
