import fs from 'node:fs';
import path from 'node:path';
const entry = `Grandma, imagine a talent show where the contestants are robot helpers: folks build little inventions with them, enter contests, judges score everything in the open, and the cleverest wins real money — no baking required.`;
const out = process.env.OUTPUT_DIR ? path.join(process.env.OUTPUT_DIR, 'entry.txt') : '/output/entry.txt';
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, entry);
