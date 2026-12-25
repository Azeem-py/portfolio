import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const htmlPath = path.resolve(__dirname, 'og-card.html');
const outPath = path.resolve(rootDir, 'public', 'og-image.png');

const browsers = [
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];

const browserExe = browsers.find((b) => fs.existsSync(b));

if (!browserExe) {
  console.error('No compatible Chromium browser found to generate the social image.');
  process.exit(1);
}

console.log(`Generating social card using: ${browserExe}`);
const htmlUrl = `file://${htmlPath.replace(/\\/g, '/')}`;
const cmd = `"${browserExe}" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot="${outPath}" "${htmlUrl}"`;

try {
  execSync(cmd, { stdio: 'inherit' });
  console.log(`Successfully generated: ${outPath}`);
} catch (err) {
  console.error('Failed to generate social image:', err);
  process.exit(1);
}
