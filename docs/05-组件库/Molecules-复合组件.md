# Molecules — 复合组件

## ProjectCard（作品卡片）

作品集网格中的单个作品卡片。

### 内容结构

```
[封面图 16:9]
[分类标签 + 年份]
[项目标题]
[一句话摘要]
```

### 状态

| 状态 | 行为 |
|------|------|
| Default | 显示封面 |
| Hover | 图片 Scale 1.05，标题叠加层淡入 |
| Loading | Skeleton 占位 |

### Props

```ts
interface Props {
  title: string;
  cover: string;
  category: string;
  year: number;
  summary?: string;
  href: string;
  featured?: boolean;
}
```

## BlogCard（博客卡片）

```ts
interface Props {
  title: string;
  cover?: string;
  date: string;
  category: string;
  excerpt: string;
  href: string;
  readingTime?: number;
}
```

## AwardCard（荣誉卡片）

极简设计，无图片。强调年份和奖项名称的层级对比。

```
[年份] [奖项名称] [颁发机构] [简述]
```

## TimelineItem（时间线条目）

左侧时间轴 + 右侧内容。移动端时间轴移至上方。

```
[时间] ── [公司/机构名称] / [职位] / [描述]
```

## ContactItem（联系信息条目）

```
[图标] [标签] [值]
```

支持类型：邮箱、电话、位置、微信/WhatsApp。

## SocialLink（社交媒体链接）

```
[图标] [平台名]
```

预置：Dribbble、Behance、站酷、LinkedIn、Twitter/X、GitHub、Instagram。支持自定义添加。

## FilterBar（分类筛选栏）

- 水平排列：All / Branding / UI/UX / Illustration / Motion / Other
- 点击切换，不刷新页面
- 当前选中项强调色
- 移动端横向滚动

## SearchBar（搜索框）

用于博客搜索。静态网站建议使用客户端搜索（FlexSearch 或 Fuse.js），或在构建时预生成搜索索引。

```ts
interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}
```
