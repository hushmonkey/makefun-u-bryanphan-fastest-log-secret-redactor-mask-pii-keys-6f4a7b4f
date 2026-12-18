import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inputDir = '/input';
const outputDir = '/output';

const inputFiles = readdirSync(inputDir);
if (inputFiles.length !== 1) {
  throw new Error(`Expected exactly one file in ${inputDir}, found ${inputFiles.length}`);
}
const inputName = inputFiles[0];
const outputName = inputName.replace(/\.in$/, '.out');

const data = readFileSync(`${inputDir}/${inputName}`, 'utf8');

const keys = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const emails = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const cards = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const result = data
  .replace(keys, '[KEY]')
  .replace(emails, '[EMAIL]')
  .replace(cards, '[CARD]');

writeFileSync(`${outputDir}/${outputName}`, result, 'utf8');