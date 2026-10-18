# 部署到 Cloudflare Pages

这个项目是纯静态站点：没有服务端、数据库或环境变量。构建产物在 `dist/`。

推荐直接使用 **Cloudflare Pages + Git 集成**。以后修改人物、地图和玩法时，每次 push 都会自动构建并生成预览地址，适合 vibe coding 的迭代节奏。

> 注意：Cloudflare Pages 的 Direct Upload 项目创建后无法切换成 Git 集成。如果准备长期迭代，建议一开始就走 Git 集成。参考 [Pages Direct Upload 文档](https://developers.cloudflare.com/pages/get-started/direct-upload/) 与 [Git integration 文档](https://developers.cloudflare.com/pages/get-started/git-integration/)。

## 方式一：Git 集成（推荐）

### 1. 把项目放进 GitHub

在项目目录执行：

```powershell
cd C:\Users\zm\Documents\line-of-fire
git init
git add .
git commit -m "feat: playable Line of Fire demo"
git branch -M main
```

在 GitHub 创建一个空仓库，然后：

```powershell
git remote add origin https://github.com/<你的用户名>/line-of-fire.git
git push -u origin main
```

### 2. 连接 Cloudflare Pages

1. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**。
2. 授权 GitHub，选择 `line-of-fire` 仓库。
3. 生产分支选择 `main`。
4. 构建设置填写：

| 设置 | 值 |
| --- | --- |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（如果仓库根目录就是本项目） |

5. 在环境变量里添加（可选但建议）：

```
NODE_VERSION=20
```

6. 点击 **Save and Deploy**。

构建完成后网址是：

```
https://<项目名>.pages.dev
```

以后每次 push 到 `main` 都会自动部署；其他分支会自动生成 Preview URL，非常适合先看一版再合并。

### 3. 自定义域名

Pages 项目 → **Custom domains** → 添加你的域名。按提示在 DNS 中添加 CNAME（如果域名本身也托管在 Cloudflare，通常会自动完成）。

## 方式二：Wrangler CLI 直接上传

适合暂时不想接 Git 的情况。

```powershell
cd C:\Users\zm\Documents\line-of-fire
npm run build

npx wrangler@latest login
npx wrangler@latest pages project create
# 交互式输入项目名，例如 line-of-fire

npx wrangler@latest pages deploy dist --project-name line-of-fire
```

也可以在已有项目上重复最后一条命令进行新版本部署：

```powershell
npm run build
npx wrangler@latest pages deploy dist --project-name line-of-fire
```

> 使用 Wrangler 直接上传的项目同样属于 Direct Upload。如果以后想改成 Git 自动部署，需要新建项目。

## 方式三：Dashboard 拖拽（最快验证）

1. 本地生成构建产物：

```powershell
npm run build
```

2. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → **Drag and drop your files**。
3. 拖入 **`dist` 文件夹里的内容**，确保 `index.html` 位于上传根目录，而不是多套一层 `dist/`。
4. 选择 **Deploy site**。

也可以把 `dist` 的内容压缩成 zip 后上传，同样要保证 `index.html` 在 zip 根目录。

## 构建与本地预览

```powershell
npm run build
npm run serve
```

- `npm run build`：`src/` → `dist/`，同时生成根目录的 `LINE_OF_FIRE.html`。
- `npm run serve`：在 <http://127.0.0.1:4173/> 预览 `dist/index.html`。
- 本机如果因为进程沙箱限制导致 `npm run build` 失败，可以改用：

```powershell
.\build-cli.cmd
```

这个脚本绕过 npm/esbuild 的子进程问题，直接调用 esbuild CLI，然后组装 HTML。

## 如果你看到的是 Workers Builds 界面

如果表单里同时有 **Deploy command**、**Preview command**、**API token**，说明你创建的是 **Worker**，不是 Pages。这个游戏仍然可以部署为 Worker 的 Static Assets，但需要仓库根目录有 `wrangler.jsonc`（本项目已添加）：

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "line-of-fire",
  "compatibility_date": "2026-10-18",
  "assets": {
    "directory": "./dist"
  },
  "previews": {}
}
```

字段这样填：

| 字段 | 填写 |
| --- | --- |
| 构建命令 / Build command | `npm run build` |
| 部署命令 / Deploy command | `npx wrangler deploy` |
| 预览命令 / Preview command | `npx wrangler preview`（留默认也可以） |
| 启用预览构建 / Enable preview builds | 勾选 |
| 启用 Cloudflare Access 保护 | **不勾选**（否则访问游戏要先登录 Cloudflare） |
| 高级设置 → 路径 / Root directory | 留空或 `/` |
| API 令牌 | 留空让 Cloudflare 自动生成；如必须新建，名称可填 `line-of-fire-builds` |
| 令牌名称 | 仅在新建自定义令牌时填写，建议 `line-of-fire-builds` |
| 变量名称 | `NODE_VERSION` |
| 变量值 | `20`（或 `22`） |

构建完成后 Worker 地址通常是：

```
https://line-of-fire.<你的-workers-子域>.workers.dev
```

> 如果选择 Workers 部署，需要先把新增的 `wrangler.jsonc` 一起 commit/push，否则构建环境里没有静态资源配置。  
> 如果你只想要最简单的静态站，建议返回创建流程，选择 **Pages**，这样不需要 Deploy command、Preview command、API token。

### Workers 部署失败时检查

- `wrangler.jsonc` 的 `assets.directory` 必须是 `./dist`。
- `npm run build` 后 `dist/index.html` 必须存在。
- Deploy command 必须是 `npx wrangler deploy`，不要填 `npm run build`。
- Preview command 必须是 `npx wrangler preview`，不要填 `npm run build`。
- 如果项目根目录不是仓库根目录，把“路径”改成实际子目录，例如 `line-of-fire`。

## 常见问题

**构建报 Node 版本错误**  
在 Pages 项目设置中增加环境变量 `NODE_VERSION=20` 或 `NODE_VERSION=22`。`esbuild 0.25` 需要 Node 18+。

**部署后 404**  
Build output directory 必须是 `dist`，且该目录里有 `index.html`。

**页面能打开但没有声音 / 无法锁定鼠标**  
音效和 Pointer Lock 都需要用户先点击页面，这是浏览器策略，不是部署问题。首次点击“进入酒店”或“进入内区”后会初始化音频和鼠标锁定。

**更新后仍看到旧画面**  
Cloudflare 会有缓存。等待一分钟，或强制刷新（Ctrl+F5）。需要更严格的缓存策略时，可在 `dist/` 加 Cloudflare Pages 的 `_headers` 文件。

**没有 server / SSR 需求**  
不需要 Workers，也不需要 Pages Functions。这个项目就是纯静态资源。
