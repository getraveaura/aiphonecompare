// Ping IndexNow after a Pages deploy. Uses the URLs changed in that deploy
// when the diff maps cleanly onto the built sitemap, and the full sitemap
// otherwise. A failed ping logs the error and exits 0 so the deploy stays green.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { selectIndexNowUrls } from '../src/lib/indexnow.mjs';

function changedFiles() {
  const before = process.env.INDEXNOW_BEFORE || '';
  const sha = process.env.GITHUB_SHA || 'HEAD';
  if (!/^[0-9a-f]{40}$/i.test(before) || /^0+$/.test(before)) return null;
  try {
    const out = execFileSync('git', ['diff', '--name-only', before, sha], { encoding: 'utf8' });
    return out.split('\n').map((line) => line.trim()).filter(Boolean);
  } catch (error) {
    console.log(`IndexNow could not read the deploy diff (${error.message}). Using the full sitemap.`);
    return null;
  }
}

let payload;
try {
  payload = JSON.parse(fs.readFileSync('indexnow-payload.json', 'utf8'));
} catch (error) {
  console.log(`IndexNow skipped: no payload (${error.message}).`);
  process.exit(0);
}

const files = changedFiles();
const urlList = files == null ? payload.urlList : selectIndexNowUrls(files, payload.urlList);
if (files == null) console.log(`IndexNow using the full sitemap (${urlList.length} URLs).`);
else console.log(`IndexNow using ${urlList.length} URL(s) from ${files.length} changed file(s).`);

if (!urlList.length) {
  console.log('IndexNow skipped: empty URL list.');
  process.exit(0);
}

const body = JSON.stringify({ ...payload, urlList });
const pauses = [0, 15000, 20000, 30000, 30000, 45000];
let accepted = false;

for (let attempt = 0; attempt < pauses.length; attempt++) {
  if (pauses[attempt]) await new Promise((resolve) => setTimeout(resolve, pauses[attempt]));
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body,
    });
    const text = (await response.text()).slice(0, 500);
    console.log(`IndexNow attempt ${attempt + 1}: ${response.status} ${text}`);
    if (response.status === 200 || response.status === 202) {
      accepted = true;
      break;
    }
  } catch (error) {
    console.log(`IndexNow attempt ${attempt + 1} failed: ${error.message}`);
  }
}

if (!accepted) console.log('IndexNow did not accept the URL list. The deploy is unchanged.');
process.exit(0);
