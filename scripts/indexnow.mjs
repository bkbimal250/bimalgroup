import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(rootDir, 'public');
const siteUrl = new URL('https://bimalglobal.com');
const endpoint = 'https://api.indexnow.org/indexnow';

const keyFileName = readdirSync(publicDir).find((fileName) => {
  if (!/^[a-zA-Z0-9-]{8,128}\.txt$/.test(fileName)) return false;
  const key = fileName.slice(0, -4);
  return readFileSync(path.join(publicDir, fileName), 'utf8').trim() === key;
});

if (!keyFileName) {
  throw new Error('No matching IndexNow key file was found in the public directory.');
}

const key = keyFileName.slice(0, -4);
const sitemap = readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => value.trim());

if (urlList.length === 0) {
  throw new Error('The sitemap does not contain any URLs to submit.');
}

for (const value of urlList) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.origin !== siteUrl.origin) {
    throw new Error(`Sitemap URL is not on the canonical HTTPS host: ${value}`);
  }
}

const response = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: siteUrl.host,
    key,
    keyLocation: new URL(`/${keyFileName}`, siteUrl).toString(),
    urlList,
  }),
});

if (response.status !== 200 && response.status !== 202) {
  const responseBody = await response.text();
  throw new Error(
    `IndexNow rejected the submission (${response.status} ${response.statusText}): ${responseBody}`,
  );
}

console.log(`IndexNow accepted ${urlList.length} URL(s) with HTTP ${response.status}.`);
