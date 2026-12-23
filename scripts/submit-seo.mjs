#!/usr/bin/env node
/**
 * $0 Weekly SEO Indexing Automation for https://jianqiezhushou.com
 *
 * Fetches sitemap.xml (supporting both standard urlsets and sitemap indexes)
 * and pushes URLs to:
 *   1. IndexNow (https://api.indexnow.org/indexnow)
 *   2. Bing Webmaster URL Submission API (SubmitUrlbatch)
 *
 * Usage:
 *   node scripts/submit-seo.mjs --dry-run
 *   INDEXNOW_KEY=... BING_WEBMASTER_API_KEY=... node scripts/submit-seo.mjs
 */

const SITE_HOST = process.env.SITE_HOST || 'jianqiezhushou.com';
const SITE_ORIGIN = `https://${SITE_HOST}`;
const DEFAULT_SITEMAP_URL = process.env.SITEMAP_URL || `${SITE_ORIGIN}/sitemap.xml`;
const FETCH_TIMEOUT_MS = 8000;

const DRY_RUN_FALLBACK_URLS = [
  `${SITE_ORIGIN}/`,
  `${SITE_ORIGIN}/en`,
  `${SITE_ORIGIN}/pricing`,
  `${SITE_ORIGIN}/en/pricing`,
  `${SITE_ORIGIN}/tools/invisible-character-remover`,
  `${SITE_ORIGIN}/en/tools/invisible-character-remover`,
  `${SITE_ORIGIN}/en/tools/online-clipboard`,
  `${SITE_ORIGIN}/en/tools/remove-formatting`,
  `${SITE_ORIGIN}/en/tools/image-to-text`,
  `${SITE_ORIGIN}/en/tools/json-formatter`,
  `${SITE_ORIGIN}/en/tools/color-converter`,
  `${SITE_ORIGIN}/en/tools/regex-extractor`,
];

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    sitemapUrl: DEFAULT_SITEMAP_URL,
    maxUrls: 500,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--sitemap') {
      opts.sitemapUrl = argv[++i] || DEFAULT_SITEMAP_URL;
    } else if (arg === '--max-urls') {
      const n = Number.parseInt(argv[++i] || '500', 10);
      if (Number.isFinite(n) && n > 0) opts.maxUrls = n;
    } else if (arg === '-h' || arg === '--help') {
      console.log('Usage: node scripts/submit-seo.mjs [--dry-run] [--sitemap <url>] [--max-urls <n>]');
      process.exit(0);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function extractLocs(xml) {
  const locs = [];
  const regex = /<loc>\s*([^<]+?)\s*<\/loc>/gi;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    locs.push(decodeXmlEntities(match[1].trim()));
  }
  return locs;
}

async function fetchTextWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'ClipHelper-SEO-Bot/1.0 (+https://github.com/liyupi/cliphelper)',
        Accept: 'application/xml, text/xml, */*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function isAllowedSiteUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' && parsed.hostname === SITE_HOST;
  } catch {
    return false;
  }
}

async function collectSitemapUrls(sitemapUrl, depth = 0, visited = new Set()) {
  if (depth > 2 || visited.has(sitemapUrl)) return [];
  visited.add(sitemapUrl);

  const xml = await fetchTextWithTimeout(sitemapUrl);
  const isIndex = /<sitemapindex[\s>]/i.test(xml);
  const locs = extractLocs(xml);

  if (!isIndex) {
    return locs.filter(isAllowedSiteUrl);
  }

  const urls = [];
  for (const childSitemap of locs) {
    if (!isAllowedSiteUrl(childSitemap)) continue;
    const childUrls = await collectSitemapUrls(childSitemap, depth + 1, visited);
    urls.push(...childUrls);
  }
  return urls;
}

function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function submitIndexNow(urls, apiKey, dryRun) {
  const payload = {
    host: SITE_HOST,
    key: dryRun ? '<INDEXNOW_KEY>' : apiKey,
    keyLocation: `${SITE_ORIGIN}/${dryRun ? '<INDEXNOW_KEY>' : apiKey}.txt`,
    urlList: urls,
  };

  if (dryRun) {
    console.log(
      `[DRY-RUN] IndexNow POST https://api.indexnow.org/indexnow -> ${urls.length} URLs (key configured: ${Boolean(apiKey)})`,
    );
    return { skipped: false, dryRun: true, count: urls.length };
  }

  if (!apiKey) {
    console.log('[SKIP] INDEXNOW_KEY secret is not configured.');
    return { skipped: true };
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (res.status !== 200 && res.status !== 202) {
    const body = await res.text().catch(() => '');
    throw new Error(`IndexNow submission failed: HTTP ${res.status} ${body.slice(0, 200)}`);
  }

  console.log(`[OK] IndexNow accepted ${urls.length} URLs (HTTP ${res.status}).`);
  return { skipped: false, status: res.status, count: urls.length };
}

async function submitBingWebmaster(urls, apiKey, dryRun) {
  const batches = chunkArray(urls, 500);

  if (dryRun) {
    console.log(
      `[DRY-RUN] Bing Webmaster SubmitUrlbatch -> ${urls.length} URLs in ${batches.length} batch(es) (key configured: ${Boolean(apiKey)})`,
    );
    return { skipped: false, dryRun: true, count: urls.length };
  }

  if (!apiKey) {
    console.log('[SKIP] BING_WEBMASTER_API_KEY secret is not configured.');
    return { skipped: true };
  }

  const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(apiKey)}`;

  for (const [idx, batch] of batches.entries()) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        siteUrl: SITE_ORIGIN,
        urlList: batch,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Bing batch ${idx + 1} failed: HTTP ${res.status} ${body.slice(0, 200)}`);
    }

    console.log(`[OK] Bing Webmaster batch ${idx + 1}/${batches.length} accepted ${batch.length} URLs.`);
  }

  return { skipped: false, count: urls.length };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const indexNowKey = (process.env.INDEXNOW_KEY || '').trim();
  const bingKey = (process.env.BING_WEBMASTER_API_KEY || '').trim();

  console.log(`Target sitemap: ${opts.sitemapUrl} (mode: ${opts.dryRun ? 'dry-run' : 'live'})`);

  let urls = [];
  let usedFallback = false;

  try {
    const fetched = await collectSitemapUrls(opts.sitemapUrl);
    urls = Array.from(new Set(fetched)).slice(0, opts.maxUrls);
    console.log(`Fetched ${urls.length} unique URL(s) from live sitemap.`);
  } catch (err) {
    if (opts.dryRun) {
      usedFallback = true;
      urls = DRY_RUN_FALLBACK_URLS.slice(0, opts.maxUrls);
      console.log(
        `[DRY-RUN] Live sitemap unavailable (${err.message}); validating payload pipeline with ${urls.length} fallback URLs.`,
      );
    } else {
      throw new Error(`Failed to fetch sitemap ${opts.sitemapUrl}: ${err.message}`);
    }
  }

  if (urls.length === 0) {
    if (opts.dryRun) {
      usedFallback = true;
      urls = DRY_RUN_FALLBACK_URLS.slice(0, opts.maxUrls);
      console.log(
        `[DRY-RUN] Live sitemap returned 0 matching URLs for ${SITE_HOST}; validating with ${urls.length} fallback URLs.`,
      );
    } else {
      console.log('No URLs found in sitemap. Exiting cleanly.');
      return;
    }
  }

  console.log(`Sample URLs${usedFallback ? ' (fallback)' : ''}:`);
  for (const sample of urls.slice(0, 5)) {
    console.log(`  - ${sample}`);
  }

  await submitIndexNow(urls, indexNowKey, opts.dryRun);
  await submitBingWebmaster(urls, bingKey, opts.dryRun);
}

main().catch((err) => {
  console.error(`SEO push error: ${err.message}`);
  process.exit(1);
});
