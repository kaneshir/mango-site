import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

async function generateOgImage() {
  const font = 'font-family="Inter, Helvetica Neue, Arial, sans-serif"';
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mango"><stop offset="0%" stop-color="#F77F00"/><stop offset="50%" stop-color="#FCBF49"/><stop offset="100%" stop-color="#2A9D8F"/></linearGradient>
        <radialGradient id="warm"><stop offset="0%" stop-color="#F77F00" stop-opacity="0.28"/><stop offset="100%" stop-color="#F77F00" stop-opacity="0"/></radialGradient>
        <radialGradient id="cool"><stop offset="0%" stop-color="#2A9D8F" stop-opacity="0.28"/><stop offset="100%" stop-color="#2A9D8F" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="630" fill="#020617"/>
      <circle cx="1120" cy="40" r="420" fill="url(#warm)"/>
      <circle cx="60" cy="620" r="420" fill="url(#cool)"/>
      <text x="80" y="330" ${font} font-size="76" font-weight="700" fill="#FFFFFF">Practical AI consulting.</text>
      <text x="80" y="420" ${font} font-size="76" font-weight="700" fill="url(#mango)">No tech team required.</text>
      <text x="80" y="540" ${font} font-size="32" fill="#94A3B8">mangosoft.co</text>
    </svg>
  `;
  const logo = await sharp(join(publicDir, 'mango-logo.png')).resize({ width: 250 }).toBuffer();

  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 74, top: 70 }])
    .png()
    .toFile(join(publicDir, 'og-image.png'));

  console.log('Generated og-image.png');
}

generateOgImage().catch(console.error);
