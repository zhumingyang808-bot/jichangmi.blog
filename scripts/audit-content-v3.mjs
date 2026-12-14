import fs from 'node:fs';
import path from 'node:path';

function countHan(text) {
  const stripped = text
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '');
  return (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
}

const rows = ['type,slug,title,url,before_chars'];
for (const [type, dir] of [['brand', 'src/content/brand-reviews'], ['guide', 'src/content/guides']]) {
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const content = fs.readFileSync(path.join(dir, f), 'utf8');
    const slug = f.replace(/\.md$/, '');
    const title = (content.match(/^title:\s*(.+)$/m) || [])[1] || f;
    const url = type === 'brand' ? `/brands/${slug}/` : `/guides/${slug}/`;
    rows.push([type, slug, `"${title.replace(/"/g, '""')}"`, url, countHan(content)].join(','));
  }
}

const target = process.argv[2] || 'reports/content-before-v3.csv';
fs.writeFileSync(target, rows.join('\n'), 'utf8');
console.log(`Saved ${target} with ${rows.length - 1} rows.`);
