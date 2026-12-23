// POST /api/quote —— 官网询价表单 -> 企业微信群机器人
// Webhook 地址只从 Cloudflare Pages 环境变量 WECOM_WEBHOOK_URL 读取，不出现在任何静态文件中。

const FIELDS = {
  name: { label: "称呼", max: 40, required: true },
  phone: { label: "联系电话", max: 20, required: true },
  product: { label: "产品类型", max: 60 },
  usage: { label: "使用场景", max: 60 },
  size: { label: "参考尺寸", max: 40 },
  quantity: { label: "预计数量", max: 20 },
  printing: { label: "是否印刷", max: 40 },
  message: { label: "需求说明", max: 1000 },
  source: { label: "来源", max: 60 },
  page: { label: "来源页面", max: 300 },
};
const HONEYPOT = "website";
const MAX_BODY_BYTES = 16 * 1024;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function clean(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string" && typeof value !== "number") return null;
  return String(value).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

function validPhone(value) {
  const compact = value.replace(/[\s()（）]/g, "");
  return /^1[3-9]\d{9}$/.test(compact) || /^0\d{2,3}-?\d{7,8}$/.test(compact);
}

async function readBody(request) {
  const type = (request.headers.get("Content-Type") || "").toLowerCase();
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return { error: json({ ok: false, error: "提交内容过大。" }, 413) };
  }
  try {
    if (type.includes("application/json") || (!type && text.trim().startsWith("{"))) {
      const data = JSON.parse(text || "{}");
      if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("bad");
      return { data };
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const params = new URLSearchParams(type.includes("multipart") ? "" : text);
      const data = {};
      for (const [k, v] of params) data[k] = v;
      if (type.includes("multipart/form-data")) {
        const fd = await new Response(text, { headers: { "Content-Type": request.headers.get("Content-Type") } }).formData();
        for (const [k, v] of fd) if (typeof v === "string") data[k] = v;
      }
      return { data };
    }
  } catch (e) {
    return { error: json({ ok: false, error: "提交格式无法解析。" }, 400) };
  }
  return { error: json({ ok: false, error: "不支持的提交格式，请使用 JSON。" }, 415) };
}

function beijingTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const hour = p.hour === "24" ? "00" : p.hour;
  return p.year + "-" + p.month + "-" + p.day + " " + hour + ":" + p.minute + ":" + p.second + "（北京时间）";
}

// 避免用户填写的内容触发企业微信 markdown 的 @ 或格式
function safeMd(value) {
  return value.replace(/</g, "＜").replace(/>/g, "＞").replace(/@/g, "＠");
}

function buildMarkdown(f) {
  const lines = [
    "## 官网新询价",
    "> 时间：" + beijingTime(),
    "> 来源：" + safeMd(f.source || "boya-website") + (f.page ? "　页面：" + safeMd(f.page) : ""),
    "",
    "**称呼：**" + safeMd(f.name),
    "**联系电话：**" + safeMd(f.phone),
    "**产品类型：**" + (f.product ? safeMd(f.product) : "未填写"),
  ];
  if (f.usage) lines.push("**使用场景：**" + safeMd(f.usage));
  lines.push("**参考尺寸：**" + (f.size ? safeMd(f.size) : "未填写"));
  lines.push("**预计数量：**" + (f.quantity ? safeMd(f.quantity) : "未填写"));
  if (f.printing) lines.push("**是否印刷：**" + safeMd(f.printing));
  lines.push("**需求说明：**" + (f.message ? "\n" + safeMd(f.message) : "未填写"));

  let content = lines.join("\n");
  // 企业微信 markdown 上限 4096 字节
  const enc = new TextEncoder();
  while (enc.encode(content).length > 4000) content = content.slice(0, -50);
  return content;
}

export async function onRequestPost({ request, env }) {
  const parsed = await readBody(request);
  if (parsed.error) return parsed.error;
  const data = parsed.data;

  // 防刷：隐藏字段被填写，视为机器人，静默返回成功，不转发
  const hp = data[HONEYPOT];
  if (hp !== undefined && hp !== null && String(hp).trim() !== "") {
    return json({ ok: true });
  }

  const f = {};
  const errors = [];
  for (const [key, rule] of Object.entries(FIELDS)) {
    const v = clean(data[key]);
    if (v === null) { errors.push(rule.label + "格式不正确。"); f[key] = ""; continue; }
    if (v.length > rule.max) errors.push(rule.label + "不能超过 " + rule.max + " 个字符。");
    if (rule.required && !v) errors.push("请填写" + rule.label + "。");
    f[key] = v;
  }
  if (f.phone && !validPhone(f.phone)) errors.push("请填写有效的手机号或带区号的固定电话。");
  if (errors.length) return json({ ok: false, error: errors.join(""), errors }, 400);

  const webhook = env && typeof env.WECOM_WEBHOOK_URL === "string" ? env.WECOM_WEBHOOK_URL.trim() : "";
  if (!webhook) {
    return json({ ok: false, error: "服务器未配置企业微信通知地址（WECOM_WEBHOOK_URL），询价未发送。" }, 500);
  }

  let result;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msgtype: "markdown", markdown: { content: buildMarkdown(f) } }),
    });
    result = await res.json().catch(() => null);
    if (!res.ok || !result || result.errcode !== 0) {
      return json({ ok: false, error: "企业微信通知发送失败，请稍后再试或通过电话、微信联系我们。", errcode: result ? result.errcode : null }, 502);
    }
  } catch (e) {
    return json({ ok: false, error: "企业微信通知发送失败，请稍后再试或通过电话、微信联系我们。" }, 502);
  }
  return json({ ok: true, message: "询价已提交。" });
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: { Allow: "POST, OPTIONS" } });
}

export async function onRequest(context) {
  const request = context.request;
  if (request.method === "POST") return onRequestPost(context);
  if (request.method === "OPTIONS") return onRequestOptions();
  return json({ ok: false, error: "请使用 POST 提交询价。" }, 405, { Allow: "POST, OPTIONS" });
}
