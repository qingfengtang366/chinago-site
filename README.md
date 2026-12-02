# ChinaGo 静态外贸网站（英 / 中 / 西 / 法 / 俄 五语种 · 0 成本可上线）

基于 FineOak 风格（极简、Bootstrap 5、全响应式、干净留白）的纯静态外贸采购代理官网，
品牌统一为 **ChinaGo**，站点域名 **chinago.ccwu.cc**，可直接部署到 Cloudflare Pages / Netlify 免费托管。

## 一、站点结构（5 个语种 × 6 个页面 = 30 页）

| 语言 | hreflang | 目录 | 页面 |
| --- | --- | --- | --- |
| English（默认 / x-default） | `en` | 根目录 `/` | `index.html` `about.html` `services.html` `products.html` `contact.html` `thank-you.html` |
| 简体中文 | `zh-CN` | `/zh/` | 同名 6 页 |
| Español 西班牙语 | `es` | `/es/` | 同名 6 页 |
| Français 法语 | `fr` | `/fr/` | 同名 6 页 |
| Русский 俄语 | `ru` | `/ru/` | 同名 6 页 |

- 每页 head 均配置 `canonical` 与 6 条 `hreflang`（en / zh-CN / es / fr / ru / x-default），供 Google 分语言收录；
- 导航右上角语言下拉含 5 项，可互相切换，当前语种高亮；
- `sitemap.xml` 收录 5 语种 × 5 个正式页 = 25 条 URL（`thank-you` 为 noindex 跳转页，不列入），每条都带 5 条 `xhtml:link` 语言交替；
- 新增语种无需改样式：所有页面共用 `assets/` 下同一套 CSS/JS/图片。

## 二、品牌资源（已统一为 ChinaGo）

- 字标 Logo：`assets/img/logo.png`（青绿双叶图形 + `#7BC092` “ChinaGo” 字标，1149×332，白底）；
- 站点图标：`assets/img/favicon.png`（同一套青绿叶形，256×256）；
- 主色调：`#C6E6E8` / `#B0D5DF`（浅青）用于大面积色块，`#9CC8D3` 用于细线，`#4FA287` 取自叶子作为小标题点缀，深墨 `#0F3A44` 用于页脚与浅色块上的文字；全部定义在 `assets/css/style.css` 顶部的 `:root` 变量；
- 历史版本备份：深橄榄绿字标 `tools/backup_logo_olive.png`、荧光绿图标 `tools/backup_favicon_neon.png`、原 YOUDAHUO / 优货多 字标与图标 `tools/backup_logo_old.png`、`tools/backup_favicon_old.png`，需要回退时直接覆盖即可。

### 已写入站点的联系信息

- 邮箱：`youdahuo@outlook.com`（**仍沿用原邮箱**，因询盘实际收件箱在此；如需换 `@chinago` 新邮箱，请先注册可收信地址再全局替换）
- 电话：`+86 153 2599 5406`（tel: `+8615325995406`）
- 地址：Yiwu International Trade City, Zhejiang, China（中文：中国浙江义乌国际商贸城）
- WhatsApp：https://wa.me/qr/K7CREY2LBUK3O1
- Facebook：https://www.facebook.com/share/1CU6VZvdyY/
- YouTube：https://youtube.com/@linsonsourcingagent
- TikTok：https://www.tiktok.com/@linson.sourcing.w
- 产品图：`assets/img/product-1 ~ 6.jpg`（五金工具 / 服装围巾 / 新能源 / 毛绒玩具 / 音箱电器 / 日用百货）

## 三、目录结构

```
chinago_site/
├── index.html about.html services.html products.html contact.html thank-you.html   # 英文
├── zh/  es/  fr/  ru/                                                              # 四个语种镜像，各 6 页
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── img/  (logo, favicon, product-1~6.jpg)
│   └── vendor/  (本地化 Bootstrap 5.3.3 + Font Awesome 6.5.2，不依赖公网 CDN)
├── tools/        # 生成脚本与原始备份（本地维护用，已从部署包排除）
└── README.md
```

## 四、本地预览

```bash
cd chinago_site
python -m http.server 8080
```

- 英文 `http://localhost:8080/`
- 中文 `http://localhost:8080/zh/`
- 西语 `http://localhost:8080/es/`
- 法语 `http://localhost:8080/fr/`
- 俄语 `http://localhost:8080/ru/`

## 五、询盘表单：已接通（Access Key 已填入）

表单走 **Web3Forms** 免费端点，5 个语种的联系页共用同一个 Access Key（已写入），跳转地址按语种各自配好：

| 页面 | 提交后跳转 |
| --- | --- |
| `contact.html` | `https://chinago.ccwu.cc/thank-you.html` |
| `zh/contact.html` | `https://chinago.ccwu.cc/zh/thank-you.html` |
| `es/contact.html` | `https://chinago.ccwu.cc/es/thank-you.html` |
| `fr/contact.html` | `https://chinago.ccwu.cc/fr/thank-you.html` |
| `ru/contact.html` | `https://chinago.ccwu.cc/ru/thank-you.html` |

- 询盘会发到 Web3Forms 账号绑定的邮箱（`youdahuo@outlook.com`）；
- 需要增加收件人时，在 Web3Forms 后台的 **Recipients** 里添加，不必改代码；
- Access Key 写在页面里是 Web3Forms 的公开用法，若担心滥用，可在后台轮换 Key，再改 `tools/src_zh|src_en/contact.html` 并跑 `python tools/build_i18n.py` 重建 5 个语种；
- 免费额度内询盘直接进邮箱，表单自带 honeypot 防垃圾。

## 六、推送到 GitHub 并上线（0 成本）

```bash
cd chinago_site
git init
git add .
git commit -m "ChinaGo multilingual static site (en zh es fr ru)"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/chinago-site.git
git push -u origin main
```

Cloudflare Pages：**Workers & Pages → Create application → Pages → Connect to Git**，
Build command 留空（或 `exit 0`）、Build output directory 留空，保存后几十秒拿到 `xxx.pages.dev`，
再到 **Custom domains** 绑定 `chinago.ccwu.cc`（域名 NS 指向 Cloudflare）。

备选：把整个文件夹拖到 https://app.netlify.com/drop 。

## 七、上线后检查清单

- [ ] 5 个 `contact.html` 均已填入 Web3Forms `access_key`
- [ ] 核对电话、邮箱、地址、社交链接
- [ ] 域名 DNS 已指向托管平台，HTTPS 正常
- [ ] Google Search Console 提交 `https://chinago.ccwu.cc/sitemap.xml`，确认 25 条 URL 收录
- [ ] 抽查 5 个语种的语言下拉互跳与移动端汉堡菜单
- [ ] 西 / 法 / 俄文案已由母语者复核（正式投放前建议必做）

## 八、维护说明

- **页面由脚本生成，改文案请改脚本再重建**（脚本与母版都在工作目录的 `tools/` 下，**未打进部署包**）：
  - `tools/src_zh/` 中文母版、`tools/src_en/` 英文母版；
  - `tools/translations.py` 中文 → 西 / 法 / 俄对照表；
  - `tools/build_i18n.py` 负责重建 `zh/es/fr/ru`、统一 canonical + hreflang + 语言下拉、重写 `sitemap.xml`；
  - 运行 `python tools/build_i18n.py` 即可全量重建（幂等，可重复执行）；
  - `tools/validate_site.py` 做交付前校验（标签配对、资源路径、hreflang 数量、品牌残留）。
- `tools/audit_links.py` 做全站链接审计：大小写精确匹配（Windows 不区分大小写，GitHub Pages 区分）、锚点是否真实存在、canonical 自指、6 条 hreflang 是否互指一致、语言下拉是否指向同页、sitemap/robots 对应、表单 redirect 与 access_key。
- `tools/http_crawl.py` 配合本地 `python -m http.server 8123` 跑真实 HTTP 抓取，确认 30 页 + 21 个资源文件全部返回 200。
- 表单提交成功后的 `thank-you.html` 由构建脚本自动套用同一套顶栏、导航（含语言下拉）与页脚，五个语种一致，`noindex` 保持不变。
- 只改某一句文案时，直接改对应语种的 HTML 也可以，但下次重建会被脚本覆盖。
- 新增语种（例如德语 `de`）：在 `tools/build_i18n.py` 的 `LANGS` 里加一项、补一份对照表，重建后即自动获得目录、hreflang、下拉与 sitemap。

## 九、版权说明

页面布局参照 FineOak 模板的公开风格描述（极简 Bootstrap、响应式）独立编写，未复制其受保护源码；
Bootstrap（MIT）、Font Awesome（免费授权）已本地化引入。产品图片为自有素材，Logo 为本站自制。
