# 台州博雅塑料包装

塑料软包装源头工厂的中文单页静态站。构建命令留空，把本目录当作站点根目录即可，适合下一步放到 Cloudflare Pages。这一步没有部署。

本地预览：

```bash
python3 -m http.server 8765
```

然后打开 http://127.0.0.1:8765/

## 询盘

`js/config.js` 的 `quoteEndpoint` 为 `/api/quote`，由 `functions/api/quote.js`（Cloudflare Pages Function）接收，并转发到企业微信群机器人。

- 请求体 JSON 字段：`name`、`phone`、`product`、`size`、`quantity`、`message`、`source`、`page`，以及防刷隐藏字段 `website`。
- 必填：`name`、`phone`（手机号或带区号的固定电话）。
- `website` 被填写时静默返回成功，不转发。
- 企业微信群机器人 Webhook 地址只放在 Cloudflare Pages 环境变量 `WECOM_WEBHOOK_URL` 中，不要写进任何静态文件。
- `functions/` 目录必须和站点文件一起部署，Pages Functions 才会生效。

## 上线前仍是占位

- 电话：`0576-88030192`
- 微信：已放入营销部何晓英的微信二维码
- 备案：`浙ICP备XXXXXXXX号`
- `robots.txt` 和 `sitemap.xml` 里的域名仍是 `https://example.com/`

不要补写未确认的电话、微信、备案号、客户评价或合作案例。
