import { readFileSync, writeFileSync } from 'node:fs';

const inputPath = '/input/0.in';
const outputPath = '/output/0.out';

const data = readFileSync(inputPath, 'utf8');

const keys = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const emails = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const cards = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const result = data
  .replace(keys, '[KEY]')
  .replace(emails, '[EMAIL]')
  .replace(cards, '[CARD]');

writeFileSync(outputPath, result, 'utf8');