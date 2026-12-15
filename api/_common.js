const crypto = require("crypto");
const secret = process.env.SESSION_SECRET;

function sign(payload) {
  if (!secret) throw new Error("Missing SESSION_SECRET");
  const body = Buffer.from(JSON.stringify({
    ...payload,
    exp: Date.now() + 8 * 60 * 60 * 1000
  })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret)
    .update(body).digest("base64url");
  return body + "." + sig;
}

function verify(token) {
  if (!secret || !token) throw new Error("Invalid session");
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", secret)
    .update(body).digest("base64url");
  if (!body || !sig ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    throw new Error("Invalid session");
  }
  const p = JSON.parse(Buffer.from(body, "base64url").toString());
  if (p.exp < Date.now()) throw new Error("Session expired");
  return p;
}

module.exports = { sign, verify };
