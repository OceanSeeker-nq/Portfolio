# 内容模板使用说明

## 使用流程

1. 复制模板文件，去掉 `.template` 后缀
2. 填入真实数据
3. 删除模板文件
4. `pnpm dev` 本地预览

## 模板清单

| 模板 | 用途 | 生成文件 |
|------|------|----------|
| `site/site.template.json` | 站点全局配置 | `site/site.json` |
| `resume/resume.template.json` | 人员简介 / 履历 | `resume/resume.json` |
| `portfolio/project-template.mdx` | 作品案例（6 板块） | `portfolio/{项目名}.mdx` |

## 作品集模板结构

每个作品案例遵循 6 板块内容骨架，详见 `docs/06-内容与作品管理/作品案例内容骨架.md`：

```
封面 → 概述 → 背景与挑战 → 过程与方法 → 成果 → 反思
```

使用时只需替换 Frontmatter 字段和每一板块下的文字/图片链接。

## 快速上手

```bash
# 1. 配置站点信息
cp content/site/site.template.json content/site/site.json

# 2. 配置个人简介
cp content/resume/resume.template.json content/resume/resume.json

# 3. 创建第一个作品
cp content/portfolio/project-template.mdx content/portfolio/my-project.mdx
```
