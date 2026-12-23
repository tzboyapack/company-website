/**
 * 博雅包装官网集中配置
 *
 * 1. siteBaseUrl：用于未来切换独立域名时集中管理（当前为 GitHub Pages 实际发布路径）。
 * 2. quoteEndpoint：
 *    - 留空字符串 ""：纯静态模式，仅前端校验并引导生成微信询价单。
 *    - 填 "/api/quote"：使用 Cloudflare Pages Function 转发至企业微信群机器人（不可用时自动降级提示微信询价单，绝不伪造提交成功）。
 */
window.BOYA_SITE_CONFIG = {
  siteBaseUrl: "https://tzboyapack.github.io/company-website/",
  companyName: "台州博雅塑料包装有限公司",
  brandName: "博雅包装",
  brandEn: "BOYA PACKAGING",
  phone: "0576-88030192",
  address: "浙江台州椒江区洪家上洋桥路15号",
  store1688Url:
    "https://sale.1688.com/factory/card.html?__existtitle__=1&__removesafearea__=1&memberId=tzbybz1&aHdkaW5n_isCentral=true&aHdkaW5n_isGrayed=false&aHdkaW5n_isUseGray=true&topOfferIds=933064387476&spm=a26352.24780423.offer.0",
};

window.BOYA_QUOTE_CONFIG = {
  quoteEndpoint: "/api/quote",
};
