# NEXT_TASK.md

## 当前阶段：V4.0 非品牌内容扩建、六大内容中心与全站验收

已完成：
1. 在 V3.0 基线（27 篇，68,456 有效汉字）基础上完成 V4.0 非品牌内容扩建（共新增 39 篇独立文章，2 篇与旧文高度重叠已合并去重：#07 合并至新手指南，#40 合并至流量倍率解析）。
2. 新建并升级六大内容中心：
   - 机场选购中心 (`/guides/`)
   - 套餐价格中心 (`/compare/`)
   - 客户端教程中心 (`/clients/`)
   - 代理网络知识库 (`/knowledge/`)
   - 故障排查中心 (`/troubleshooting/`)
   - 风险避坑中心 (`/risk/`) 与 AI/流媒体专题 (`/ai-streaming/`)
3. 同步更新顶部 Mega Menu、深墨绿页脚、HTML 网站地图 (`/sitemap/`) 与 `docs/KEYWORD-MAP.csv`。

下一步：
- 执行 `audit-content-v3.mjs`、`astro build`、`pagefind` 与 `verify-site.mjs` 全站工程校验。
- 在 `http://127.0.0.1:4322/` 执行真实浏览器多视口验收与六大内容中心截图。
