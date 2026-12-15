# 台州博雅塑料包装

塑料软包装源头工厂的中文单页静态站。构建命令留空，把本目录当作站点根目录即可，适合下一步放到 Cloudflare Pages。这一步没有部署。

本地预览：

```bash
python3 -m http.server 8765
```

然后打开 http://127.0.0.1:8765/

## 询盘

接收地址还没定。页面只检查称呼和联系电话，不会显示已经发送成功。

开通时只改 `js/config.js` 里的 `quoteEndpoint`，填 `http` 或 `https` 地址。校验通过后，页面向该地址 POST JSON，字段为 `name`、`phone`、`product`、`size`、`quantity`、`message`、`source`。留空则不发送。

## 上线前仍是占位

- 电话：`0576-88030192`
- 微信：已放入营销部何晓英的微信二维码
- 备案：`浙ICP备XXXXXXXX号`
- `robots.txt` 和 `sitemap.xml` 里的域名仍是 `https://example.com/`

不要补写未确认的电话、微信、备案号、客户评价或合作案例。
