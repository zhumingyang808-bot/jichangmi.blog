import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';

export async function GET(context: { site?: URL }) {
  const guides = await getCollection('guides', ({ data }) => data.status !== 'draft');
  const guideItems = guides.map((post) => ({
    title: post.data.title,
    pubDate: post.data.pubDate,
    description: post.data.description,
    link: `/guides/${post.id}/`,
  }));

  const brandItems = BRANDS.slice(0, 10).map((b) => ({
    title: `${b.name} 机场评测与套餐账本`,
    pubDate: new Date('2026-12-14'),
    description: b.tagline,
    link: `/brands/${b.id}/`,
  }));

  return rss({
    title: '机场迷 (jichangmi.blog)',
    description: '按预算、每月流量和付款周期算清每月花费的机场推荐与套餐对比博客。',
    site: context.site ?? 'https://jichangmi.blog',
    items: [...guideItems, ...brandItems],
    customData: '<language>zh-cn</language>',
  });
}
