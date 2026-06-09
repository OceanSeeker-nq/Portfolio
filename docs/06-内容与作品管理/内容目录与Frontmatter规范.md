# 内容目录与 Frontmatter 规范

## 目标

实现无需修改代码即可更新内容。所有作品、博客、履历数据脱离组件，通过 MDX 文件和 JSON 数据文件管理。

## 内容目录结构

```
content/
├── portfolio/
│   ├── project-a.mdx
│   ├── project-b.mdx
│   └── project-c.mdx
├── blog/
│   ├── 2025-01-design-system.mdx
│   └── 2025-02-case-study.mdx
├── awards/
│   └── awards.json
├── services/
│   └── services.json
├── resume/
│   └── resume.json
├── social/
│   └── social.json
└── site/
    └── site.json
```

## Portfolio MDX

`content/portfolio/{slug}.mdx`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | string | 是 | 项目标题 |
| `slug` | string | 是 | URL 标识 |
| `year` | number | 是 | 完成年份 |
| `category` | string | 是 | Branding / UI-UX / Illustration / Motion / Product |
| `cover` | string | 是 | 封面图路径 |
| `featured` | boolean | 否 | 首页精选，默认 false |
| `client` | string | 否 | 客户名称 |
| `services` | string[] | 否 | 服务类型列表 |
| `tags` | string[] | 否 | 标签 |
| `summary` | string | 否 | 一句话摘要（≤120字） |
| `metaTitle` | string | 否 | SEO 标题 |
| `metaDescription` | string | 否 | SEO 描述 |
| `ogImage` | string | 否 | OG 分享图 |
| `order` | number | 否 | 排序权重，越大越靠前 |

### MDX 正文规范

- 标题层级从 H2 开始（H1 由模板渲染）
- 图片使用 `<Image>` 组件，禁用 `<img>`
- 禁止内联样式和 HTML
- 代码块标注语言

## Blog MDX

`content/blog/{date}-{slug}.mdx`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | string | 是 | 文章标题 |
| `slug` | string | 是 | URL 标识 |
| `date` | string | 是 | `YYYY-MM-DD` |
| `category` | string | 是 | Design-Thinking / Case-Study / Tools / Career |
| `cover` | string | 否 | 封面图 |
| `tags` | string[] | 否 | 标签 |
| `excerpt` | string | 是 | 摘要 ≤200字 |
| `author` | string | 否 | 默认站点作者名 |

## Awards JSON

```json
[
  {
    "title": "Awwwards Site of the Day",
    "year": 2025,
    "organization": "Awwwards",
    "description": "...",
    "certificate": "/images/awards/awwwards-2025.webp",
    "link": "https://www.awwwards.com/..."
  }
]
```

## Services JSON

```json
[
  {
    "title": "品牌视觉设计",
    "description": "从 0 到 1 构建品牌视觉体系",
    "deliverables": ["Logo 设计", "VI 规范手册", "品牌物料"],
    "timeline": "2-4 周",
    "priceRange": "¥8,000 - ¥30,000"
  }
]
```

## Resume JSON

`content/resume/resume.json`

```json
{
  "name": "[姓名]",
  "title": "[职位，如 Brand Designer]",
  "location": "[城市]",
  "email": "[邮箱]",
  "bio": "[个人简介 100-150 字]",
  "experience": [
    {
      "company": "[公司名]",
      "role": "[职位]",
      "start": "2022-06",
      "end": "至今",
      "description": "[工作描述]",
      "highlights": ["亮点1", "亮点2"]
    }
  ],
  "education": [
    {
      "school": "[学校名]",
      "degree": "[学位]",
      "field": "[专业]",
      "year": 2020
    }
  ],
  "skills": ["Brand Identity", "UI Design", "Figma", "..."],
  "languages": [
    { "name": "中文", "level": "母语" },
    { "name": "English", "level": "Fluent" }
  ],
  "resumePDF": "/files/resume.pdf"
}
```

### 简历 PDF 生成

- 下载入口：关于页面 / Navbar（可选）
- 生成方式：构建时将 `/pages/resume` 通过 Puppeteer 或 browserless 打印为 PDF
- MVP 方案：手动设计 PDF → 放入 `public/files/` → resume.json 中引用路径
- 必须提供中英文双版本

## Site 全局配置

`content/site/site.json`

```json
{
  "name": "[设计师姓名]",
  "title": "Brand Designer",
  "url": "https://example.com",
  "defaultLocale": "zh-CN",
  "locales": ["zh-CN", "en"],
  "ogImage": "/images/og/og-default.webp",
  "social": {
    "dribbble": "https://dribbble.com/...",
    "behance": "https://behance.net/...",
    "linkedin": "https://linkedin.com/in/...",
    "twitter": "",
    "instagram": ""
  },
  "analytics": {
    "provider": "plausible",
    "id": "your-site-id"
  }
}
```

## 内容发布流程

1. 创建 MDX 文件 → 2. 填写 Frontmatter → 3. 上传图片 → 4. 本地预览 → 5. `git commit` → 6. 自动部署
