import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(input)[0];
const data = readFileSync(input + '/' + name);
for (let i = 0; i < data.length; i++) {
  if (96 < (data[i] | 32) && (data[i] | 32) < 123) data[i] ^= 32;
}
writeFileSync(output + '/' + name.slice(0, -3) + '.out', data);
