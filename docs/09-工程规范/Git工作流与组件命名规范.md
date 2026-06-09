# Git 工作流与组件命名规范

## 分支策略

Trunk-based 轻量分支：

```
main          ← 始终可部署
├── feat/xxx  ← 功能分支
├── fix/xxx   ← 修复分支
└── content/xxx ← 内容更新
```

- `main` 始终可部署，禁止直接提交
- 分支从 `main` 创建，合并后删除
- 单人项目不使用 `develop`

## 分支命名

```
feat/add-project-card
feat/i18n-setup
fix/image-lazy-loading
content/add-project-brand-refresh
```

规则：`{type}/{简短描述}`，全小写，`-` 连接。

## 提交规范

Conventional Commits：

```
<type>(<scope>): <subject>
```

### Type

| Type | 用途 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `content` | 内容更新 |
| `style` | 样式调整 |
| `refactor` | 代码重构 |
| `perf` | 性能优化 |
| `docs` | 文档更新 |
| `chore` | 工具配置 |

### 示例

```
feat(portfolio): add project card hover animation
fix(navbar): correct mobile menu overlay z-index
content(portfolio): add brand refresh project
perf(images): implement lazy loading for portfolio grid
```

每完成一个原子改动就提交，不攒大 commit。

## 文件命名

| 类型 | 命名 | 示例 |
|------|------|------|
| 组件 | PascalCase.vue | `Button.vue`, `ProjectCard.vue` |
| 页面 | kebab-case.astro | `about.astro` |
| 样式 | kebab-case.css | `tokens.css` |
| 工具 | kebab-case.ts | `seo.ts` |
| Composables | use-xxx.ts | `useTheme.ts`, `useI18n.ts` |
| MDX | kebab-case.mdx | `brand-refresh.mdx` |

## CSS 类名

优先 Tailwind utilities，自定义类用 `kebab-case`：

```css
.hero-section { }
.project-card { }
.is-active { }
```

## TypeScript 命名

```ts
interface ProjectCardProps { }
type Category = 'Branding' | 'UI-UX';
const featuredProjects = [];
function getProjectBySlug(slug: string) { }
const MAX_PROJECTS_PER_PAGE = 12;
```

## 目录命名

```
kebab-case: components/ui/, content/portfolio/, composables/useTheme.ts
```

## Vue Composables

```ts
// src/composables/useTheme.ts
export function useTheme() {
  const theme = ref<'light' | 'dark'>('light');
  // ...
  return { theme, toggle };
}
```

Vue Composable 文件放在 `src/composables/`，函数名 `use` 前缀。
