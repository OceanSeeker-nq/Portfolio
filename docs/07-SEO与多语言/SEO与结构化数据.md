# SEO 与结构化数据

## 目标

- 全部页面可被搜索引擎索引
- 作品页在设计师相关关键词中获得排名
- 结构化数据帮助搜索引擎理解内容类型

## 每页 Meta 规范

### 必需字段

```html
<title>{页面标题} — {站点名}</title>
<meta name="description" content="{120-160 字符}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="canonical" href="{完整 URL}">
```

### Open Graph

```html
<meta property="og:title" content="{标题}">
<meta property="og:description" content="{描述}">
<meta property="og:image" content="{完整 URL, 1200×630}">
<meta property="og:url" content="{页面 URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{站点名}">
<meta property="og:locale" content="zh_CN">
```

### Twitter Card

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{标题}">
<meta name="twitter:description" content="{描述}">
<meta name="twitter:image" content="{图片 URL}">
```

## 结构化数据 (JSON-LD)

### Person（关于页面）

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "[姓名]",
  "url": "[网站URL]",
  "image": "[头像URL]",
  "jobTitle": "[职位]",
  "sameAs": ["[Dribbble]", "[Behance]", "[LinkedIn]"],
  "knowsAbout": ["Brand Identity", "UI Design", "Illustration"]
}
```

### CreativeWork（作品页）

```json
{
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": "[项目标题]",
  "author": { "@type": "Person", "name": "[姓名]" },
  "dateCreated": "[年份]",
  "description": "[摘要]",
  "image": "[封面图URL]",
  "keywords": "[标签]",
  "url": "[作品页URL]"
}
```

### Article（博客页）

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[标题]",
  "author": { "@type": "Person", "name": "[姓名]" },
  "datePublished": "[YYYY-MM-DD]",
  "dateModified": "[YYYY-MM-DD]",
  "image": "[封面图URL]",
  "description": "[摘要]"
}
```

### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "首页", "item": "[URL]" },
    { "@type": "ListItem", "position": 2, "name": "作品集", "item": "[URL]" },
    { "@type": "ListItem", "position": 3, "name": "[项目名]" }
  ]
}
```

## Sitemap

构建时自动生成 `sitemap.xml`：

- 首页 priority 1.0
- 作品页 priority 0.8
- 博客 priority 0.7
- 服务/联系 priority 0.5

## Robots.txt

```txt
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml
```

## 设计师关键词策略

| 页面 | 目标关键词 |
|------|-----------|
| 首页 | [姓名] 设计师, [城市] 设计师, [领域] 设计师 |
| 作品集 | 品牌设计作品, UI设计案例, [姓名] 作品集 |
| 作品详情 | [项目名] 设计, [行业] 品牌设计 |
| 博客 | [主题] 设计教程, [工具] 使用心得 |

## 分析统计

推荐 Plausible Analytics（轻量、隐私合规、无需 Cookie 同意）：

```html
<script defer data-domain="example.com" src="https://plausible.io/js/script.js"></script>
```

备选 Google Analytics，需 Cookie 同意横幅。配置 ID 存储在 `content/site/site.json` → `analytics` 字段。

## 验证清单

- [ ] `sitemap.xml` 可访问
- [ ] `robots.txt` 正确配置
- [ ] 所有页面有唯一 `<title>` 和 `<meta description>`
- [ ] Open Graph 标签完整，`og:image` 尺寸正确
- [ ] 每页有 `canonical` URL
- [ ] JSON-LD 通过 Google 富结果测试
- [ ] Lighthouse SEO 评分 ≥ 95
