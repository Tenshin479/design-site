# 个人极简设计网站

## 使用
- 安装依赖：`npm i` 或 `pnpm i` 或 `yarn`
- 开发启动：`npm run dev` 打开 `http://localhost:3000`
- 构建：`npm run build`；生产运行：`npm run start`

## 内容编辑
- 修改站点信息：`content/site.json`
- 新增项目：在 `content/projects/` 添加 `<slug>.json` 并将缩略图放置 `public/works/`
- 能力列表：`content/capabilities.json`
- 资源列表：`content/resources.json`
- 关于文案：`content/about.md`

## 部署
- 方案 A：Vercel（推荐，支持“推送即上线”）
  - 将 `design-site/` 推送到 GitHub
  - 在 Vercel 导入仓库，项目根目录选择 `design-site/`
  - 自动构建部署，绑定自定义域名
- 方案 B：Netlify（快速静态托管）
  - 本地执行 `npm run build` 后得到 `out/` 目录
  - 进入 Netlify，使用 “Deploy sites by dragging & dropping” 上传 `out/`
- 方案 C：GitHub Pages
  - 执行 `npm run build` 生成 `out/`
  - 将 `out/` 内容推送到 `gh-pages` 分支，设置 Pages 来源为该分支
  - 访问 `https://<你的用户名>.github.io/<仓库名>/`

## 结构
- `app/` 页面与布局
- `components/` 组件
- `lib/` 内容读取
- `content/` 站点与项目数据
- `public/` 静态资源
- `out/` 静态导出产物（用于静态托管）
