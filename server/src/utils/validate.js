export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function clampStr(str, min, max) {
  const s = String(str || "");
  if (!s) return "";
  const t = s.slice(0, max);
  return t.length < min ? "" : t;
}

export function sanitize(str) {
  return String(str).replace(/[\r\n\t\x00-\x1F]+/g, " ").trim();
}
