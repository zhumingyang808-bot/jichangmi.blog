import fs from 'node:fs';
import path from 'node:path';

const distProd = path.resolve('dist-prod');
const distPreview = path.resolve('dist');

const bannedPhrases = [
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  '榜单顺序为商业合作排序',
];

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

// 1. Verify preview vs prod robots/noindex
const previewHome = fs.readFileSync(path.join(distPreview, 'index.html'), 'utf8');
const prodHome = fs.readFileSync(path.join(distProd, 'index.html'), 'utf8');
const previewRobots = fs.readFileSync(path.join(distPreview, 'robots.txt'), 'utf8');
const prodRobots = fs.readFileSync(path.join(distProd, 'robots.txt'), 'utf8');

console.log('Preview home has noindex:', previewHome.includes('noindex, nofollow'));
console.log('Prod home has index, follow:', prodHome.includes('index, follow'));
console.log('Preview robots Disallow /:', previewRobots.includes('Disallow: /'));
console.log('Prod robots has Sitemap:', prodRobots.includes('Sitemap: https://jichangmi.blog/sitemap-index.xml'));

// 2. Banned phrase scan & internal link check & sitemap diff on dist-prod
const htmlFiles = walkHtml(distProd);
let bannedHits = [];
let brokenLinks = [];
let indexableUrls = [];

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distProd, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  for (const phrase of bannedPhrases) {
    if (html.includes(phrase)) {
      bannedHits.push({ file: rel, phrase });
    }
  }

  const isNoindex = html.includes('name="robots" content="noindex');
  if (!isNoindex && !rel.endsWith('/404.html')) {
    indexableUrls.push(`https://jichangmi.blog${rel}`);
  }

  // Check internal hrefs (excluding inline <script> template literals)
  const htmlNoScript = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const hrefMatches = [...htmlNoScript.matchAll(/href="(\/[^"#?]*)"/g)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/pagefind/') || target === '/rss.xml' || target === '/sitemap-index.xml') {
      const staticPath = path.join(distProd, target.slice(1));
      if (!fs.existsSync(staticPath)) {
        brokenLinks.push({ from: rel, to: target });
      }
      continue;
    }
    const candidate1 = path.join(distProd, target.slice(1), 'index.html');
    const candidate2 = path.join(distProd, target.slice(1));
    if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2)) {
      brokenLinks.push({ from: rel, to: target });
    }
  }
}

// 3. Sitemap check
const sitemapIndex = fs.readFileSync(path.join(distProd, 'sitemap-index.xml'), 'utf8');
const sitemap0 = fs.readFileSync(path.join(distProd, 'sitemap-0.xml'), 'utf8');
const sitemapUrls = [...sitemap0.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const missingInSitemap = indexableUrls.filter((u) => !sitemapUrls.includes(u));
const extraInSitemap = sitemapUrls.filter((u) => !indexableUrls.includes(u));

console.log('Total prod HTML pages:', htmlFiles.length);
console.log('Indexable URLs:', indexableUrls.length);
console.log('Sitemap URLs:', sitemapUrls.length);
console.log('Missing in sitemap:', missingInSitemap.length, missingInSitemap);
console.log('Extra in sitemap:', extraInSitemap.length, extraInSitemap);
console.log('Banned phrase hits:', bannedHits.length, bannedHits);
console.log('Broken internal links:', brokenLinks.length, brokenLinks);

// 4. Count Chinese characters in all markdown articles
function countHan(text) {
  const stripped = text
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '');
  return (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
}

const brandMdDir = path.resolve('src/content/brand-reviews');
const guideMdDir = path.resolve('src/content/guides');
let totalChars = 0;
let articleCount = 0;
const csvRows = ['type,slug,title,category,source_chars,status'];
for (const [type, dir] of [['brand', brandMdDir], ['guide', guideMdDir]]) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.md')) {
      const content = fs.readFileSync(path.join(dir, f), 'utf8');
      const c = countHan(content);
      const title = (content.match(/^title:\s*(.+)$/m) || [])[1] || f;
      const cat = type === 'brand' ? '重点品牌深评' : ((content.match(/^category:\s*(.+)$/m) || [])[1] || '指南');
      csvRows.push([type, f.replace(/\.md$/, ''), `"${title.replace(/"/g, '""')}"`, cat, c, 'ready'].join(','));
      totalChars += c;
      articleCount++;
    }
  }
}
fs.writeFileSync(path.resolve('reports/article-progress.csv'), csvRows.join('\n'), 'utf8');
fs.writeFileSync(path.resolve('reports/article-progress-v2.csv'), csvRows.join('\n'), 'utf8');
console.log(`Markdown articles: ${articleCount}, Total Chinese chars: ${totalChars}`);

if (bannedHits.length > 0 || brokenLinks.length > 0 || missingInSitemap.length > 0 || extraInSitemap.length > 0) {
  process.exit(1);
}
