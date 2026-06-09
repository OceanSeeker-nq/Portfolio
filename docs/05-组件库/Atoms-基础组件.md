# Atoms — 基础组件

## Button

### Variants

| Variant | 样式 | 用途 |
|---------|------|------|
| `primary` | `bg-accent text-white` | 主 CTA |
| `secondary` | `bg-gray-100 text-primary` | 次要操作 |
| `ghost` | `bg-transparent text-primary` | 导航/工具栏 |
| `outline` | `border border-primary text-primary` | 卡片内操作 |
| `text` | `text-accent p-0` | 行内链接按钮 |

### Sizes

| Size | 高度 | Padding X | 字号 |
|------|------|-----------|------|
| `sm` | 32px | 16px | 14px |
| `md` | 40px | 24px | 16px |
| `lg` | 48px | 32px | 16px |
| `xl` | 56px | 40px | 18px |

### 状态

所有 Variant 需覆盖：`default`、`hover`、`active`、`focus-visible`、`disabled`。

### Props

```vue
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  href?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
});
</script>
```

## Input / Textarea

- 高度：Input 48px / Textarea 自动
- 边框：`1px solid var(--color-border)`
- 圆角：8px
- Focus：边框 `var(--color-accent)`，外发光 `0 0 0 3px rgba(0,102,255,0.1)`

```ts
interface Props {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  modelValue?: string;
}
```

## Badge / Tag

### Badge（状态标签）

高度 24px，内边距 8px 12px，全圆角 12px，字号 12px，字重 500。

### Tag（分类标签）

高度 32px，内边距 12px 16px，圆角 8px，字号 14px。

## Avatar

- 比例 1:1，圆形
- 尺寸：32px / 48px / 96px / 128px
- 边框：`2px solid var(--color-bg)`
- 兜底：首字母缩写

## Divider

- 高度 1px，颜色 `var(--color-border)`
- 水平/垂直方向
- 带文字分割线：文字居中，两侧 24px

## Icon

- 统一封装 Lucide Icons
- Props：`name`、`size`（16/20/24/32）、`strokeWidth`（默认 1.5）
- 颜色继承 `currentColor`

## Link

- 默认 `var(--color-accent)`，Hover 下划线
- 外部链接自动 `rel="noopener noreferrer"`
- Props：`href`、`external`、`underline`

## Typography

```tsx
<Typography variant="display-xl">首页标题</Typography>
<Typography variant="body" as="p">正文段落</Typography>
```

### Variant → CSS 变量映射

| `variant` 值 | CSS 变量 | 字号 | 用途 |
|-------------|----------|------|------|
| `display-xl` | `var(--text-display-xl)` | 72px | 首页主标题 |
| `display-l` | `var(--text-display-l)` | 56px | 二级视觉标题 |
| `h1` | `var(--text-h1)` | 48px | 页面标题 |
| `h2` | `var(--text-h2)` | 36px | 区块标题 |
| `h3` | `var(--text-h3)` | 28px | 卡片标题 |
| `h4` | `var(--text-h4)` | 24px | 子标题 |
| `body-l` | `var(--text-body-l)` | 18px | 引言/摘要 |
| `body` | `var(--text-body)` | 16px | 正文 |
| `small` | `var(--text-small)` | 14px | 辅助信息 |
| `caption` | `var(--text-caption)` | 12px | 标签/图注 |

Props：`variant`（必填）、`as`（HTML 标签，默认按层级自动选择）、`color`（色彩 Token）。

## Skeleton（骨架屏）

用于内容加载中的占位。替代 Loading Spinner。

### 样式

- 背景：`var(--color-bg-secondary)` 渐变动画
- 动画：`shimmer` 效果，`background-position` 从左到右，1.5s，`ease-in-out` 无限循环
- 圆角：4px

### 变体

| 变体 | 用途 |
|------|------|
| `text` | 文字行占位：高度 16px，宽 60-100% |
| `title` | 标题占位：高度 28px，宽 40-60% |
| `rect` | 图片/卡片占位：16:9 比例 |
| `circle` | 头像占位：1:1 圆形 |

### 使用场景

- 作品卡片列表加载中 → `Skeleton rect` × 3
- 博客列表加载中 → `Skeleton text` × 5
- 关于页虚拟人区域 → `Skeleton circle` 128px

### Props

```vue
<script setup lang="ts">
interface Props {
  variant?: 'text' | 'title' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
}
defineProps<Props>();
</script>
```
