# Revision Suggestions — 设计规范文档审查报告

审查范围：`docs/` 下 10 个领域 26 个 MD 文件 + 根目录 `DESIGN_SYSTEM_SPECIFICATION.md`

---

## 一、重复内容

### 1.1 设计原则在三处定义（高优先级）

- `02-品牌与视觉体系/设计原则.md`：四大原则（内容优先、留白驱动、编辑部风格、高端品牌感）
- `04-动效设计/动效设计规范.md`：动效设计原则（优雅、克制、高级、自然）及各自的禁止项
- 根目录 `DESIGN_SYSTEM_SPECIFICATION.md` 第一部分 §1：同样定义了四大设计原则

**问题：** 三份文件定义了三套"原则"，层级混乱。`DESIGN_SYSTEM_SPECIFICATION.md` 是最高层级，`设计原则.md` 是二级展开，但内容高度重叠。

**建议：** `DESIGN_SYSTEM_SPECIFICATION.md` 作为总纲保留全局原则摘要，`02-品牌与视觉体系/设计原则.md` 专注视觉层面展开，`04-动效设计/` 专注动效层面。三者通过交叉引用关联。删除重复段落。

---

### 1.2 暗黑模式策略散落多处

- `02-品牌与视觉体系/色彩系统.md` §暗黑模式：定义了暗黑 Token 和切换实现代码
- `03-虚拟形象/虚拟人整体规范.md`：没有提及暗黑模式下的虚拟人背景适配 → **又是缺失**
- `05-组件库/Organisms-区块组件.md` Navbar 中单独写了 `rgba(10,10,10,0.95)` 暗黑值

**问题：** 暗黑模式在各组件中零散定义具体数值，而非引用色彩系统 Token。后期改动需遍历所有文件。

**建议：** 所有暗黑模式色值集中到 `色彩系统.md`，各组件文档统一引用 Token（如 `var(--color-bg-dark)`），不再局部重复色值。

---

### 1.3 虚拟人降级策略在两处定义

- `03-虚拟形象/虚拟人整体规范.md` §降级策略：描述了 static/sprite/full 三种模式的条件
- `03-虚拟形象/虚拟人技术实现.md` §降级策略实现：`getAvatarMode()` 代码

**问题：** 降级条件可能后续不同步。

**建议：** `虚拟人整体规范.md` 定义降级规则（WHAT），`虚拟人技术实现.md` 只保留代码实现（HOW），添加引用："降级条件详见虚拟人整体规范 §降级策略"。

---

### 1.4 间距系统 CSS 变量定义出现两次

- `02-品牌与视觉体系/栅格与间距.md` §CSS 变量定义
- `09-工程规范/技术选型与目录结构.md` Tailwind 配置中重复定义了相同的 spacing

**建议：** 删除 `技术选型与目录结构.md` 中的 spacing 定义，注明"Tailwind 继承 CSS 变量，详见栅格与间距规范"。

---

### 1.5 性能验收指标重复

- `01-项目概览/README.md`：Lighthouse ≥ 95，首屏 < 2s
- `09-工程规范/代码质量与验收标准.md`：同上，展开为详细清单
- `DESIGN_SYSTEM_SPECIFICATION.md`：同上

**建议：** README 保留摘要 + 引用验收标准文件，`DESIGN_SYSTEM_SPECIFICATION.md` 同样引用。

---

## 二、不合理 / 不一致

### 2.1 README 技术栈模糊（高优先级）

`01-项目概览/README.md` 写 "Next.js (SSG) 或 Astro"，但 `09-工程规范/技术选型与目录结构.md` 明确推荐 Astro。

**问题：** 项目概览应确定而非二选一。

**建议：** README 改为 `Astro`。

---

### 2.2 动效工具同样模糊

README 写 "Framer Motion 或 GSAP"，`04-动效设计/动效设计规范.md` 没有对齐工具选用标准。

**建议：** 动效规范中补充工具选型：Astro 项目优先 Framer Motion（需集成 React），复杂序列动画使用 GSAP。

---

### 2.3 暗黑模式 CSS 变量方案自相矛盾（高优先级）

`色彩系统.md` Token 表定义了 **两套** Token 名：
- 亮色：`--color-primary` / `--color-bg` 等
- 暗色：`--color-primary-dark` / `--color-bg-dark` 等

但同文件代码示例用 `[data-theme="dark"]` **覆盖**同一变量名实现切换。

**问题：** 这是两种互斥的方案。方案 A：暗色用独立 Token 名（`--color-xxx-dark`）；方案 B：暗色通过 `[data-theme="dark"]` 覆盖相同 Token。选择了后者就不需要 `-dark` 后缀列。

**建议：** 统一采用方案 B（`[data-theme="dark"]` 覆盖），删除 Token 表中的 `-dark` 后缀列。这是 Web 标准实践。

---

### 2.4 内容目录结构不自洽

- `06-内容与作品管理/内容目录与Frontmatter规范.md`：`content/portfolio/{slug}.mdx`（单语言）
- `07-SEO与多语言/多语言策略.md`：`content/portfolio/zh/{slug}.mdx`（双语言）

**问题：** 两份文件假设了不同的目录结构，互不兼容。如果做多语言，Frontmatter 规范中的路径就过时了。

**建议：** 在 Frontmatter 规范中注明"单语言默认路径"，并引用多语言策略中的目录变体方案。或者统一采用双语言结构，单语言时仅使用 `zh/` 目录。

---

### 2.5 表单提交没有定义后端实现方案

`08-客户转化/咨询流程与表单设计.md` 详细描述了表单字段、验证规则、自动回复邮件，但完全没有提及数据提交到哪里。

**问题：** 静态网站没有后端，表单数据如何收集和通知？

**建议：** 补充表单服务方案：
- 推荐：Formspree / Web3Forms（免费额度够用）
- 备选：阿里云函数计算 + API Gateway + 邮件服务
- 需在 `10-部署运维/` 配置相关 Secret

---

### 2.6 Astro 选型与 `.tsx` 组件冲突

`05-组件库/组件架构.md` 所有组件命名为 `.tsx`，目录结构用 `src/components/` 和 `src/pages/`。但 Astro 默认使用 `.astro` 文件和 `src/pages/`，React 组件需要 `@astrojs/react` 集成。

**问题：** 文档没有明确是否引入 React 运行时。

**建议：** 在 `技术选型与目录结构.md` 中明确决策：
- 方案 A：纯 `.astro` 组件（零 JS 运行时，动效用 CSS + 少量 Vanilla JS）
- 方案 B：`.astro` 布局 + `.tsx` 交互组件（需集成 `@astrojs/react`，支持 Framer Motion）
- 推荐方案 B，因为虚拟人和动效需要 React

---

### 2.7 Navbar 滚动行为未定义完

`05-组件库/Organisms-区块组件.md` 只说滚动后 `backdrop-filter: blur(12px)`，没有定义：
- 滚动后高度是否变化（建议 80px → 64px）
- Logo 是否缩小（建议 32px → 24px）
- 过渡动画参数

**建议：** 补充滚动后的完整行为定义。

---

### 2.8 字号 Token 与组件引用不匹配

`02-品牌与视觉体系/字体与排版.md` 定义 CSS 变量 `--text-display-xl`、`--text-body` 等。

`05-组件库/Atoms-基础组件.md` Typography 组件用 `variant="display-xl"` / `variant="body"`（去掉了 `--text-` 前缀）。

**问题：** 映射关系没有文档化，开发者不知道 `variant="body"` 对应 `--text-body`。

**建议：** Typography 组件规范中加一个映射表。

---

### 2.9 Tailwind 配置色值与色彩系统不完全对应

`09-工程规范/技术选型与目录结构.md` 中 Tailwind 配置只定义了 5 个色值（`primary`、`accent`、`accent-hover`、`bg-secondary`、`border`），但 `色彩系统.md` 还定义了 text-secondary、text-tertiary、success、error、warning。

**建议：** Tailwind 配置补全所有色值 Token，或注明除列出的 5 个外，其余颜色通过 CSS 变量直接引用。

---

### 2.10 Logo 与 Icon 边界模糊

`02-品牌与视觉体系/图标与图形语言.md` 定义了 `<Icon>` 组件（Lucide），Logo 放在 `public/brand/` 而非 Icon 系统内。

**问题：** Logo 在某些场景（如 Footer）尺寸和行为类似 Icon，但没有说明 Logo 是否也通过组件管理。

**建议：** 明确："Logo 使用 `<Logo>` 独立组件，不纳入 `<Icon>` 系统。`<Logo>` 读取 `public/brand/` 下的 SVG，支持亮/暗变体切换。"

---

## 三、缺失内容

### 3.1 404 页面设计（高优先级）

没有任何文件描述 404 页面。`OSS部署与CDN配置.md` 提到设置 404 指向 `404.html`，但页面本身的设计规范完全缺失。

**建议：** 在 `05-组件库/` 补充 404 页面规范：居中布局、标题文案、返回首页链接、是否展示虚拟人。

---

### 3.2 简历 PDF 下载（高优先级）

最初讨论中"简历 PDF 下载"是核心功能。26 个文档中零覆盖。

**建议：** 在 `06-内容与作品管理/` 新增简历规范或在 About 页面描述中补充：
- 简历数据源（resume.json 字段）
- PDF 生成方式（构建时用 Puppeteer/Resume 工具 or 手写 HTML→PDF）
- 下载入口位置（关于页面 / Navbar）
- 中英文双版本

---

### 3.3 空状态设计

无作品 / 无博客 / 搜索结果为空 / 表单提交失败时，应显示什么？当前零描述。

**建议：** 在 `05-组件库/Organisms-区块组件.md` 或独立文件补充空状态规范。

---

### 3.4 Skeleton 组件规范

`04-动效设计/动效设计规范.md` 提到用 Skeleton 代替 Loading Spinner，但没有定义：
- Skeleton 的颜色、尺寸、动画参数
- 哪些组件需要 Skeleton

**建议：** 在 `05-组件库/Atoms-基础组件.md` 中添加 Skeleton 组件规范。

---

### 3.5 站点全局配置（site.json）字段定义

`内容目录与Frontmatter规范.md` 提到 `content/site/site.json` 但没有定义字段。

**建议：** 补充：

```json
{
  "name": "站点作者名",
  "title": "Brand Designer",
  "url": "https://example.com",
  "defaultLocale": "zh-CN",
  "locales": ["zh-CN", "en"],
  "social": { "dribbble": "...", "behance": "...", "linkedin": "..." },
  "analytics": { "provider": "plausible", "id": "..." },
  "ogImage": "/images/og/og-default.webp"
}
```

---

### 3.6 分析统计集成

最初讨论中"访问统计"和"SEO"并列，但无 Analytics 集成文档。

**建议：** 在 `10-部署运维/` 补充 Analytics 配置（Plausible 或 Google Analytics），在 site.json 中包含配置字段，在 SEO 规范中补充隐私合规说明（GA 需 Cookie 同意）。

---

### 3.7 无障碍 A11y 完整清单

`代码质量与验收标准.md` 只写了 "Lighthouse Accessibility ≥ 95"，`虚拟人交互设计.md` 散落了一些 `aria-live` 的要求。不系统。

**建议：** 在 `09-工程规范/` 新增 A11y 检查清单：
- 所有图片有 `alt` 属性（作品图需描述性 alt）
- 标题层级不跳级（h1→h2→h3）
- Tab 键导航可达所有交互元素
- Focus 样式可见
- 颜色不单独传达信息
- `prefers-reduced-motion` 被尊重
- `prefers-color-scheme` 被尊重
- 表单有 `<label>` 关联
- 虚拟人内容有等同 HTML 兜底

---

### 3.8 浏览器兼容性声明

无。设计师用户偏 Mac + Safari/Chrome。

**建议：** 补充：支持最近 2 个大版本的 Chrome / Firefox / Safari / Edge。IE 不支持。

---

### 3.9 构建验证步骤

GitHub Actions workflow 中没有构建前的 lint/type-check 步骤。

**建议：** 在 `pnpm build` 前加入 `pnpm check`（lint + type-check）。

---

### 3.10 打印样式

设计师可能需要打印作品页或简历。无 `@media print` 规范。

**建议：** 在 `09-工程规范/` 补充打印样式基本要求（隐藏 Navbar/Footer/CTA，保留内容区，调整字体为衬线体以提升可读性）。

---

### 3.11 安全配置

OSS 部署文档缺失：
- AccessKey 最小权限原则
- CORS 配置
- 防盗链配置（Referer 白名单）
- CSP (Content Security Policy) 头设置

**建议：** 在 `10-部署运维/OSS部署与CDN配置.md` 中补充安全配置章节。

---

### 3.12 域名备案说明

`OSS部署与CDN配置.md` 未提及：使用国内 CDN 节点需要域名完成 ICP 备案。

**建议：** 补充备案流程简述和备案期间使用海外 CDN 节点的过渡方案。

---

### 3.13 图片构建脚本

`图片与媒体管理.md` 提到构建时压缩和格式转换，但 `自动化部署流程.md` 中只有 `pnpm build`，没有图片处理步骤。

**建议：** 明确图片优化是在 `pnpm build` 中由 Astro 内置（`@astrojs/image`）还是需要独立的构建脚本。

---

## 四、总结

| 类别 | 数量 | 关键项 |
|------|------|--------|
| 重复 | 5 | 设计原则(3处)、暗黑模式(3处)、间距定义(2处)、性能指标(3处)、降级策略(2处) |
| 不合理 | 10 | 技术栈二选一、CSS Token 方案矛盾、内容目录不自洽、表单无后端、.tsx vs Astro、Navbar不完整、字号映射缺失、色值不对应、Logo/Icon边界 |
| 缺失 | 13 | 404页面、简历PDF、空状态、Skeleton、site.json、Analytics、A11y清单、浏览器兼容、构建验证、打印样式、安全配置、备案说明、图片构建流程 |

### 修复优先级

| 优先级 | 内容 | 影响 |
|--------|------|------|
| **P0 立即** | 技术栈二选一、暗黑Token方案统一、表单后端方案、404页面、简历PDF | 阻塞开发 |
| **P1 开发前** | 设计原则去重、内容目录同步、Astro React集成决定、构建验证、site.json | 影响开发效率 |
| **P2 上线前** | 空状态、Skeleton、Analytics、A11y、浏览器兼容、打印样式、安全配置 | 影响上线质量 |
