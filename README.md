# 日本北海道 8天7晚 冬季旅行互动网站框架

纯静态零构建框架，本地直接双击 `index.html` 即可打开，或上传到 GitHub Pages / Cloudflare Pages / Vercel / Netlify 直接生成公网访问链接。

## 目录结构

```text
hokkaido-trip-site/
├── index.html          # 主入口页面与弹窗模板
├── css/
│   └── styles.css      # 响应式样式（桌面侧边栏 + 移动端适配）
├── js/
│   ├── config.js       # 全局配置（可在此填入 Google Maps Embed API Key）
│   ├── trip-data.js    # 8天行程、机票、通勤路段、酒店、预算结构化数据
│   └── app.js          # Hash 路由、谷歌地图通勤模块、机票编辑与清单打卡逻辑
└── README.md
```

## 页面路由

- `#flights`：机票登机牌首页 + 行程总览入口 + 22 项必去清单 + JR 5日券精算
- `#day-1` ~ `#day-8`：每日独立行程页，顶部内置 Google Maps 通勤视图与点对点路段切换器
- `#guide`：4 家住宿总览（一键复制日文地址 & 地图定位）、黑猫寄行李填单卡、预算表与避坑指南

## Google Maps 通勤地图说明

1. **免 Key 模式（默认可用）**：每页顶部地图可预览当前选中的起终点路段，右侧列出当天每一段的交通方式、耗时、距离与费用，并提供「打开当前段实时导航」与「全天多点串联路线」直达 Google Maps。
2. **官方实时路线嵌入模式（推荐）**：在 Google Cloud Console 免费开启 **Maps Embed API**（其 Directions 模式免费无额度限制），将生成的 API Key 填到 `js/config.js` 的 `googleMapsEmbedApiKey` 字段（或在网页左下角「配置 Google Maps API Key」按钮中填入），顶部 iframe 将自动升级为官方内嵌路线图，直接在网页内展示换乘路线、时间与距离。

## 快速发布成可分享链接

- **Netlify Drop**：打开 `https://app.netlify.com/drop`，直接将整个 `hokkaido-trip-site` 文件夹拖进去，5 秒生成永久 HTTPS 链接。
- **Cloudflare Pages / Vercel**：将目录推送到 Git 仓库后一键导入，无需构建命令（输出目录设为 `.`）。
- **本地预览**：直接双击 `index.html`，或在项目目录执行 `python -m http.server 8080` 访问 `http://localhost:8080`。
