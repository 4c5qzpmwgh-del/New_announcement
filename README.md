# SSP 公告系统

| 档案 | 用途 |
| --- | --- |
| `index.html` | **后台**：填写公告、生成文字公告、发布业主页 |
| `notice.html` | **业主页（前端）**：分类展示维护游戏、开始／结束维护时间、每款游戏各自的维护时间，中英双语 |
| `js/data.js` | 共用资料：类别与游戏清单、英文翻译。新增游戏只需改这里 |
| `assets/theme.css` | 共用设计变量（与 GJ 运营工具台同一风格） |
| `assets/tailwind.css` | 编译好的 Tailwind（后台使用，不依赖 CDN） |

## 使用流程

1. 后台选「例行 / 临时维护」，在「维护时段」勾选类别、设定开始／完成时间。
2. **维护时间不同的游戏**：按「新增维护时段」，每个时段各自勾选类别、各自设定时间。
3. 右侧「文字公告」照旧複製发送；「业主页预览」可即时查看业主画面。
4. 按「複製业主页链接」把链接发给业主（链接内已包含公告内容）。

## 业主页状态

- **部分维护中 / Partial Maintenance**：有游戏正在维护（非全平台）
- **全平台维护中 / Full Maintenance**：维护中的时段包含「SSP平台」
- **即将维护 / Upcoming**、**维护已完成 / Completed**
- 每款游戏卡片都显示自己的维护时间与状态；顶部显示最早开始与最晚结束时间。

## 注意

- 所有时间皆视为 **GMT+8**，不受电脑时区影响。
- 内建字典没有的游戏，可在后台「补充英文翻译」填写 `中文=English`；后台会提示缺少哪些。
- 业主链接需部署在网路上业主才能打开，见下方「部署」。

## 部署：前后端分开网址

后台与业主页部署成两个独立的 Cloudflare Worker，业主拿到的网址看不到后台。

| | Worker 名称 | 网址 | 内容 |
| --- | --- | --- | --- |
| 后台 | `ssp-announcement` | `https://ssp-announcement.<子网域>.workers.dev/` | `dist/admin` |
| 业主页 | `ssp-notice` | `https://ssp-notice.<子网域>.workers.dev/` | `dist/owner` |

1. 第一次部署业主页，取得网址：

   ```bash
   npm run deploy:owner
   ```

2. 把业主页网址填进 `js/data.js` 的 `OWNER_PAGE_URL`（结尾要有 `/`），然后部署后台：

   ```bash
   npm run deploy:admin
   ```

之后只改业主页就只部署业主页，只改后台就只部署后台；改 `js/data.js`（游戏、翻译）两个都要部署。
Worker 名称可在 `wrangler.admin.jsonc`、`wrangler.owner.jsonc` 修改。

### 发布最新公告 (KV)

- 后台按「发布为最新公告」→ 写入 KV（`923dd62d345d43ada515cba04f53be34`，两个 Worker 共用）
- 业主页网址直接打开即显示最新公告，开着的页面每 1 分钟自动更新；「撤下公告」后显示「目前没有公告」
- 发布需要密钥：`ssp-announcement` → Settings → Variables and Secrets 设定 Secret `PUBLISH_TOKEN`
- 「複製本次公告链接」(`#d=...`) 仍可用，内容固定不随新公告变化

建议在 Cloudflare 后台为 `ssp-announcement` 开启 **Access**，只让公司账号登入后台；业主页保持公开。

## 修改后台样式后重新编译

```bash
npm install
npm run build:css
```
