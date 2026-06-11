# PhotoLearn 样片库前端

这是 `D:\PhotoLearn` 的纯前端展示站，用 Vue 3 + Vite 构建。

## 本地开发

```powershell
cd D:\PhotoLearn\site
npm.cmd install
npm.cmd run build:index
npm.cmd run dev
```

打开：

```text
http://127.0.0.1:5173/
```

## 生成索引

每次新增参考样片和复刻卡片后运行：

```powershell
cd D:\PhotoLearn\site
npm.cmd run build:index
```

脚本会扫描：

- `01_参考样片库`
- `02_复刻卡片`

并生成：

- `site/src/data/library.json`
- `site/public/images/*.png`

## 一键构建 / 同步

在根目录运行：

```powershell
cd D:\PhotoLearn
.\sync.ps1
```

如果当前目录已经是 git 仓库并配置了 GitHub remote，脚本会自动提交并 push。

## GitHub Pages

仓库推到 GitHub 后，启用 GitHub Pages，并选择 GitHub Actions 部署。`.github/workflows/pages.yml` 会自动构建 `site/dist` 并发布。
