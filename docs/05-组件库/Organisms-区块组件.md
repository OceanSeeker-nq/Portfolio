# Organisms — 区块组件

## Navbar

### 默认状态

- 高度：80px
- Logo 高度：32px
- 背景：`var(--color-bg)` 透明
- 内容槽：`[Logo] ... [Nav Links] ... [Theme Toggle] [Lang Switch] [CTA Button]`

### 滚动后

- 高度收缩：80px → 64px
- Logo 缩小：32px → 24px
- 背景模糊：`backdrop-filter: blur(12px)`，`background: var(--color-bg)` at 95% opacity
- 过渡：height 300ms ease-out, all 300ms ease-out

### 移动端

- Logo + 汉堡菜单
- 展开菜单全屏覆盖，选项左对齐，字号 24px
- 从右侧滑入，duration 300ms

```ts
interface NavbarProps {
  logo: string;
  links: { label: string; href: string }[];
  cta?: { label: string; href: string };
}
```

## Footer

内容区域：

```
[Logo + 简介 2 行] [导航 1] [导航 2] [社交媒体]
[Divider]
[© 年份 Name. All rights reserved.]
```

- 背景：`var(--color-bg-secondary)`
- 上下内边距：80px
- 字号 14px，链接 `--color-text-secondary` → Hover `--color-primary`

## Hero

| 布局 | 结构 |
|------|------|
| 居中 | 标题 + 副标题 + CTA 居中 |
| 左对齐 | 左文右图（推荐虚拟人场景） |
| 全屏 | 全屏背景图 + 居中标题叠加 |

- Desktop: `min-height: calc(100vh - 80px)`
- Mobile: `min-height: 90vh`
- 内容：Display XL 标题 + Body L 副标题 + CTA Button Group

## ProjectGrid

```
[FilterBar]
[CSS Grid: ProjectCard × N]
```

- 列宽：`repeat(auto-fill, minmax(360px, 1fr))`
- 间距：24px

## PortfolioSection（首页精选作品）

- H2 标题 + 3-4 个精选 ProjectCard + "查看全部 →"

## AwardsSection（荣誉区块）

- 网格或列表展示 AwardCard
- 奖项 > 6 个时可启用轮播

## ServicesSection（服务区块）

- 3 列网格：图标 + 服务名 + 描述 + 起报价
- 底部 CTA 按钮

## BlogSection（首页精选文章）

- 3 个 BlogCard + "阅读更多 →"

## ContactSection（联系表单）

- 左栏：联系信息（邮箱、社交）+ 虚拟人
- 右栏：表单（姓名、邮箱、项目简述、预算范围）
- 提交按钮：48px 高

## CTASection（行动号召）

- 全宽浅灰背景，居中 H2 + 描述 + 主按钮

## NotFoundPage（404 页面）

### 布局

居中布局，上下大留白（192px）。

### 内容

```
[大字号数字 "404" — Display XL]
[H2 标题："页面不存在"]
[Body L 描述："你访问的页面可能已被移动或删除"]
[返回首页按钮 — Button lg primary]
[可选：虚拟人示意手势]
```

### 行为

- 不展示 Navbar 导航链接（避免用户继续探索死链）
- 仅显示 Logo + 返回首页链接
- 虚拟人降级为 static 模式（移动端）

### 页面模板

`src/pages/404.astro`，构建时自动生成 `404.html`。

## 空状态设计

| 场景 | 内容 | 行为 |
|------|------|------|
| 作品集为空 | "还没有作品，敬请期待" | 不展示 FilterBar |
| 博客为空 | "还没有文章，先看看作品吧" + 跳转作品集按钮 | — |
| 搜索无结果 | "未找到相关内容，试试其他关键词" | 保留搜索框 |
| 表单提交失败 | "提交失败，请稍后重试或直接发送邮件至 xxx@example.com" | 保留已填内容 |
| 页面加载失败 | 简要错误提示 + 刷新按钮 | — |

空状态样式：居中，Body L 文案 + 可选插图/图标 + 操作按钮。

## 通用规范

- 上下间距 ≥ 96px
- 支持暗黑模式
- 响应式逐级适配
- 每个 Section 有独立 `id` 支持锚点
