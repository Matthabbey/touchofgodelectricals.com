/**
 * IndexNow: tells Bing (which powers Microsoft Copilot and ChatGPT search) and other
 * search engines that pages changed, so they re-crawl within hours instead of weeks.
 *
 * Run AFTER the site is deployed (the key file must be live):
 *   npm run indexnow
 *
 * It reads the live sitemap, so any page added later is included automatically.
 */
const HOST = "www.touchofgodelectricals.com";
const KEY = "d9c867335a9022b46269370bd9772abd";
const SITE = `https://${HOST}`;

async function main() {
  const keyRes = await fetch(`${SITE}/${KEY}.txt`);
  const keyText = (await keyRes.text()).trim();
  if (!keyRes.ok || keyText !== KEY) {
    console.error(`Key file not live yet at ${SITE}/${KEY}.txt (status ${keyRes.status}). Deploy first, then retry.`);
    process.exit(1);
  }

  const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const extra of [`${SITE}/llms.txt`]) if (!urls.includes(extra)) urls.push(extra);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
  });
  console.log(`IndexNow responded ${res.status} ${res.statusText} for ${urls.length} URLs:`);
  urls.forEach((u) => console.log("  " + u));
  if (res.status === 200 || res.status === 202) console.log("Done. Bing / Copilot / ChatGPT search will re-crawl these pages.");
  else console.log(await res.text());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
