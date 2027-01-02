import { globSync, readFileSync } from 'node:fs';

export default {
  heapSize: '8g',
  isolated: true,
  files: globSync('src/**/*.js')
    .filter(file => readFileSync(file, 'utf8').includes('@ensures'))
    .sort(),
};
