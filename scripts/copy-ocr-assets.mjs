// The text reader is served from our own site: copy its files out of node_modules.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('public/ocr', { recursive: true });
const files = [
  'tesseract.js/dist/worker.min.js',
  ...['', '-simd', '-relaxedsimd'].map((v) => `tesseract.js-core/tesseract-core${v}-lstm.wasm.js`),
  '@tesseract.js-data/tha/4.0.0_best_int/tha.traineddata.gz'
];
for (const file of files) copyFileSync(`node_modules/${file}`, `public/ocr/${file.split('/').pop()}`);
