/**
 * 询盘接收配置
 *
 * 只改这一个文件即可接通提交，不必改页面结构。
 *
 * quoteEndpoint
 *   留空字符串：表单只在浏览器里检查必填项，不向任何地址发送，
 *   页面也不会显示“已经提交成功”。
 *   填上 http 或 https 地址后：校验通过才会向该地址 POST JSON。
 *
 * 请求体字段：name, phone, product, size, quantity, message, source
 * 成功判定：对方返回 HTTP 2xx。这里没有默认邮箱，也不会偷偷转发。
 *
 * 示例：
 * window.BOYA_QUOTE_CONFIG = {
 *   quoteEndpoint: "https://your-domain.example/api/quote"
 * };
 */
window.BOYA_QUOTE_CONFIG = {
  quoteEndpoint: "",
};
