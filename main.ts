import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const source = new URL('./entry.png', import.meta.url);

try {
  const png = readFileSync(source);
  if (
    png.length > 1_048_576 ||
    png.length < 33 ||
    png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
    png.readUInt32BE(8) !== 13 ||
    png.toString('ascii', 12, 16) !== 'IHDR' ||
    png.readUInt32BE(16) !== 1024 ||
    png.readUInt32BE(20) !== 1024
  ) {
    throw new Error('entry.png must be a 1024x1024 PNG of at most 1048576 bytes');
  }
} catch (error) {
  console.error(`Cannot copy entry.png: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

mkdirSync('/output', { recursive: true });
copyFileSync(source, '/output/entry.png');
