/**
 * Utility script to extract 120 evenly distributed desktop & mobile WebP frames
 * from public/videos/watch-hero.mp4 into public/frames/{desktop,mobile}/.
 *
 * Requires ffmpeg on PATH (or ffmpeg-static installed).
 * Usage: node scripts/extract-frames.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const VIDEO_PATH = resolve('public/videos/watch-hero.mp4');
const DESKTOP_DIR = resolve('public/frames/desktop');
const MOBILE_DIR = resolve('public/frames/mobile');

if (!existsSync(VIDEO_PATH)) {
  console.error('Source video not found at:', VIDEO_PATH);
  process.exit(1);
}

mkdirSync(DESKTOP_DIR, { recursive: true });
mkdirSync(MOBILE_DIR, { recursive: true });

const ffmpegBin = 'ffmpeg';

console.log('Extracting 120 desktop WebP frames...');
execFileSync(
  ffmpegBin,
  [
    '-y',
    '-i',
    VIDEO_PATH,
    '-vf',
    'fps=30,scale=1280:-2',
    '-vframes',
    '120',
    '-c:v',
    'libwebp',
    '-quality',
    '82',
    resolve(DESKTOP_DIR, 'frame_%03d.webp'),
  ],
  { stdio: 'inherit' }
);

console.log('Extracting 120 mobile WebP frames...');
execFileSync(
  ffmpegBin,
  [
    '-y',
    '-i',
    VIDEO_PATH,
    '-vf',
    'fps=30,scale=720:-2',
    '-vframes',
    '120',
    '-c:v',
    'libwebp',
    '-quality',
    '78',
    resolve(MOBILE_DIR, 'frame_%03d.webp'),
  ],
  { stdio: 'inherit' }
);

console.log('Done! 120 desktop and mobile WebP frames generated.');
