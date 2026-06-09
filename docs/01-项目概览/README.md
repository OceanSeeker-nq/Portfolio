# 设计师个人作品集网站

## 项目定位

打造具有国际设计工作室水准的个人品牌网站，面向以下场景：

- **作品展示** — 以编辑部风格呈现设计案例，让作品本身说话
- **商业获客** — 完整的咨询服务流程，降低潜在客户沟通门槛
- **求职展示** — 结构化履历，快速传达专业能力与经验
- **品牌建设** — 个人 VI 系统化，建立设计师个人品牌资产
- **内容运营** — 博客/设计思考支持长期 SEO 与行业影响力积累

## 设计参考

Apple / Linear / Stripe / Framer / Raycast / Awwwards 获奖作品 / Behance 精选案例

## 技术栈

- **框架**: Astro + @astrojs/vue（Vue 3 Composition API，`<script setup>`）
- **样式**: Tailwind CSS + CSS Variables (Design Token)
- **内容**: MDX (作品/博客)
- **动效**: @vueuse/motion，复杂序列动画用 GSAP
- **虚拟人**: Live2D Cubism SDK / Three.js（按需加载）
- **表单**: Formspree / Web3Forms（静态网站表单服务）
- **部署**: 阿里云 OSS + CDN

## 核心页面

| 页面 | 路由 | 说明 |
|------|------|------|
| 首页 | `/` | Hero + 精选作品 + 服务概览 + CTA |
| 作品集 | `/portfolio` | 作品网格，支持分类筛选 |
| 作品详情 | `/portfolio/[slug]` | 作品案例完整展示 |
| 关于我 | `/about` | 履历 + 虚拟人介绍 + 技能 |
| 博客 | `/blog` | 设计思考与案例复盘 |
| 博客详情 | `/blog/[slug]` | 单篇文章 |
| 联系 | `/contact` | 咨询表单 |
| 服务与报价 | `/services` | 服务类型与价格区间 |

## 验收标准

- **视觉**: 符合 Apple 级极简设计
- **性能**: Lighthouse ≥ 95，首屏加载 < 2s
- **SEO**: 全部页面可索引，结构化数据完整
- **内容**: 新增作品无需修改代码
- **可用性**: 暗黑模式、响应式适配

> 详细检查清单见 [代码质量与验收标准](./09-工程规范/代码质量与验收标准.md)

## 快速上手

```bash
# 安装依赖
pnpm install

# 本地开发
pnpm dev

# 构建
pnpm build

# 预览构建结果
pnpm preview
```
