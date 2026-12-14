import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');
const txtFiles = fs.readdirSync(publicDir).filter((f) => /^[a-f0-9]{32}\.txt$/i.test(f));

if (txtFiles.length === 0) {
  console.error('No 32-hex IndexNow key file found in public/.');
  process.exit(1);
}

const keyFile = txtFiles[0];
const key = fs.readFileSync(path.join(publicDir, keyFile), 'utf8').trim();
const sitemapPath = path.resolve('dist-prod/sitemap-0.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error('dist-prod/sitemap-0.xml not found. Run npm run build:prod first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: 'jichangmi.blog',
  key,
  keyLocation: `https://jichangmi.blog/${keyFile}`,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow using keyLocation ${payload.keyLocation}...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`IndexNow response: HTTP ${res.status}`, text || '(empty body)');
if (!res.ok) process.exit(1);
