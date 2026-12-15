// Contact endpoint for the portfolio site and, with a bearer token, for the
// e-commerce backend. Environment variables it needs on Vercel:
//   GMAIL_USER          the Gmail address that sends (mt469063@gmail.com)
//   GMAIL_APP_PASSWORD  a Google App password for that account, never the login password
//   CONTACT_TO          where the portfolio form delivers (defaults to GMAIL_USER)
//   MAIL_API_TOKEN      bearer token for backend callers; unset means token mode is closed
// Tokens rotate: regenerate the vault entry, refill MAIL_API_TOKEN, redeploy, then update the caller.
// Token callers send "Authorization: Bearer <token>"; a bare token is accepted too. No Origin needed.
const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Two callers, two modes, one rule: this endpoint must never become an open relay.
//  1. The portfolio's contact form (browser, no secret). It may only ever send to
//     CONTACT_TO, the site owner's own inbox, and only from an allowed origin.
//  2. A backend holding MAIL_API_TOKEN. It may send to any address.
const SITE_ORIGINS = [
  "https://portifolio-amber-nine-22.vercel.app",
  "http://localhost:3000",
];

const MAX_BODY_BYTES = 32 * 1024;
const MAX_MESSAGE_CHARS = 5000;
const MAX_TEXT_CHARS = 20000;
const MAX_SUBJECT_CHARS = 200;

// Best effort: one warm function instance keeps its own counters, so these limits
// are per instance. The bearer token and the owner-only rule are the real walls.
const RATE = { windowMs: 60 * 1000, perIpAnon: 5, perIpToken: 60 };
const hits = new Map();

function rateLimited(ip, limit) {
  const now = Date.now();
  const slot = hits.get(ip) || { start: now, count: 0 };
  if (now - slot.start > RATE.windowMs) {
    slot.start = now;
    slot.count = 0;
  }
  slot.count += 1;
  hits.set(ip, slot);
  if (hits.size > 5000) hits.clear();
  return slot.count > limit;
}

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    let raw = "";
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) {
        reject(Object.assign(new Error("empty body"), { status: 400 }));
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          reject(Object.assign(new Error("body must be a JSON object"), { status: 400 }));
          return;
        }
        resolve(parsed);
      } catch (e) {
        reject(Object.assign(new Error("invalid JSON"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (v) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function presentedToken(header) {
  if (typeof header !== "string") return "";
  const raw = header.trim();
  if (!raw) return "";
  const bearer = /^Bearer\s+(.+)$/i.exec(raw);
  return (bearer ? bearer[1] : raw).trim();
}

function tokenMatches(header, expected) {
  const given = presentedToken(header);
  if (!given || !expected) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    json(res, 405, { ok: false, error: "method not allowed" });
    return;
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    json(res, 500, { ok: false, error: "mail credentials are not configured" });
    return;
  }

  const origin = req.headers.origin;
  const trusted = tokenMatches(req.headers.authorization, process.env.MAIL_API_TOKEN);
  const ip = clientIp(req);

  if (trusted) {
    if (rateLimited(ip, RATE.perIpToken)) {
      json(res, 429, { ok: false, error: "rate limited" });
      return;
    }
  } else {
    if (!origin || !SITE_ORIGINS.includes(origin)) {
      const sentHeader = typeof req.headers.authorization === "string" && req.headers.authorization.trim() !== "";
      json(res, 403, {
        ok: false,
        error: "not allowed",
        auth: !process.env.MAIL_API_TOKEN
          ? "token_not_configured"
          : sentHeader
            ? "token_mismatch"
            : "no_authorization",
        origin: origin ? "not_allowed" : "missing",
      });
      return;
    }
    if (rateLimited(ip, RATE.perIpAnon)) {
      json(res, 429, { ok: false, error: "rate limited" });
      return;
    }
  }

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    json(res, e.status || 400, { ok: false, error: e.message });
    return;
  }

  let to;
  let subject;
  let text;
  let replyTo;
  let fromName;

  if (trusted) {
    to = str(body.to, 320);
    subject = str(body.subject, MAX_SUBJECT_CHARS);
    text = str(body.text, MAX_TEXT_CHARS);
    fromName = str(body.fromName, 120) || "Notification";
    if (!isEmail(to) || !subject || !text) {
      json(res, 400, { ok: false, error: "to, subject and text are required" });
      return;
    }
    if (isEmail(body.from)) replyTo = str(body.from, 320);
  } else {
    if (str(body.botcheck, 100)) {
      json(res, 200, { ok: true, id: "ignored" });
      return;
    }
    const firstName = str(body.firstName, 80);
    const lastName = str(body.lastName, 80);
    const email = str(body.email, 320);
    const phone = str(body.phone, 40);
    const message = str(body.message, MAX_MESSAGE_CHARS);
    if (!firstName || !lastName || !message || !isEmail(email)) {
      json(res, 400, { ok: false, error: "missing or invalid fields" });
      return;
    }
    const name = `${firstName} ${lastName}`.trim();
    to = process.env.CONTACT_TO || user; // never the caller's choice
    subject = `Portfolio message from ${name}`.slice(0, MAX_SUBJECT_CHARS);
    text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "not given"}`,
      "",
      message,
    ].join("\n");
    replyTo = email;
    fromName = "Portfolio contact form";
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    const info = await transporter.sendMail({
      from: `"${fromName.replace(/["\\]/g, "")}" <${user}>`,
      to,
      replyTo,
      subject,
      text,
    });
    json(res, 200, { ok: true, id: info.messageId, response: info.response });
  } catch (err) {
    json(res, 502, { ok: false, error: "send failed", detail: String(err && err.message) });
  }
};
