# CLAUDE.md — 设计师个人作品集网站

## 项目概述

为设计师构建的国际水准个人品牌网站，目标：
- 作品展示、商业获客、求职展示、品牌建设、内容运营
- 设计参考：Apple / Linear / Stripe 级别极简风格
- 部署：阿里云 OSS + CDN 静态托管

## 技术栈（已确定）

- Astro v5 + @astrojs/vue（布局 .astro，交互组件 .vue）
- Vue 3 Composition API + `<script setup lang="ts">`
- Tailwind CSS + CSS Variables（Design Token）
- MDX（作品/博客内容管理）
- @vueuse/motion 或 GSAP（Vue 组件动效）
- Lucide Vue Next（图标）
- Formspree / Web3Forms（表单后端）
- Live2D / Three.js（虚拟人，按需加载）
- **语言：仅中文，不做多语言**

## 规范文档体系

所有开发必须遵循 `docs/` 下的规范文件。编码前先读对应规范：

| 做什么 | 先读 |
|--------|------|
| 写样式/颜色/字体/间距 | `docs/02-品牌与视觉体系/` |
| 处理响应式适配 | `docs/02-品牌与视觉体系/响应式适配规范.md` |
| 写动效 | `docs/04-动效设计/动效设计规范.md` |
| 写组件 | `docs/05-组件库/组件架构.md` + 对应 Atom/Molecule/Organism |
| 写页面/模板 | `docs/05-组件库/Organisms-区块组件.md` |
| 处理作品/博客内容 | `docs/06-内容与作品管理/内容目录与Frontmatter规范.md` |
| SEO | `docs/07-SEO与多语言/SEO与结构化数据.md` |
| 联系表单 | `docs/08-客户转化/咨询流程与表单设计.md` |
| 工程配置/命名/目录 | `docs/09-工程规范/` |
| 部署/OSS/CDN | `docs/10-部署运维/` |
| 验收 | `docs/09-工程规范/代码质量与验收标准.md` |
| 多设备测试 | `docs/09-工程规范/设备测试矩阵.md` |

## 内容数据（用户已提供）

- `content/site/site.json` — 站点全局配置（姓名、社交链接、Analytics）
- `content/resume/resume.json` — 人员简介（履历、技能、教育）
- `content/portfolio/*.mdx` — 作品案例
- `content/services/services.json` — 服务与报价
- `content/awards/awards.json` — 奖项荣誉

## 核心设计约束

- 色彩：黑白灰基底，强调色 `#0066FF` 占比 ≤ 5%
- 字体：英文 Inter / 中文 Noto Sans SC
- 间距：8pt Grid（4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128, 192, 256）
- 暗黑模式：`[data-theme="dark"]` 覆盖 CSS 变量，不支持独立 Token
- 动效：优雅克制，ease-out 为主，禁用 bounce/elastic
- 禁止：渐变泛滥、玻璃拟态、卡片堆积、复杂阴影、Loading Spinner

## 组件目录结构

```
src/components/
├── ui/        # Atoms: Button, Input, Badge, Tag, Avatar, Divider, Icon, Link, Typography, Skeleton
├── shared/    # Molecules: ProjectCard, BlogCard, AwardCard, TimelineItem, ContactItem, SocialLink, FilterBar
├── layout/    # Organisms: Navbar, Footer, Hero, ProjectGrid, PortfolioSection, ContactSection, CTASection
└── templates/ # Templates: HomeTemplate, PortfolioTemplate, BlogTemplate, ArticleTemplate, AboutTemplate
```

## 开发原则

- 一个组件一个 `.vue` 文件（`<script setup lang="ts">`），页面用 `.astro`
- 禁止内联样式，全部 Tailwind + CSS 变量
- 每个组件用 `defineProps<T>()` 定义 Props 类型
- 不做过度抽象，三个相似行好过一个过早抽象
- 新增作品无需修改代码（通过 MDX Frontmatter 驱动）
