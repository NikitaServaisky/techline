export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string;

let loaded: Promise<void> | null = null;

function loadRecaptcha(): Promise<void> {
  if (loaded) return loaded;
  loaded = new Promise<void>((resolve) => {
    if ((window as any).grecaptcha) return resolve();
    const s = document.createElement("script");
    s.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    document.head.appendChild(s);
  });
  return loaded;
}

/** מחזיר טוקן ל-action נתון (למשל "contact" / "order") */
export async function getRecaptchaToken(action: string): Promise<string> {
  if (!RECAPTCHA_SITE_KEY) throw new Error("Missing VITE_RECAPTCHA_SITE_KEY");
  await loadRecaptcha();
  const grecaptcha = (window as any).grecaptcha;
  await grecaptcha.ready();
  return grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
}

/** עוזר נוח: שולח POST עם הטוקן כבר בפנים תחת __captcha */
export async function postWithRecaptcha<T = any>(
  url: string,
  action: string,
  body: Record<string, any>
): Promise<T> {
  const token = await getRecaptchaToken(action);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, __captcha: { provider: "recaptcha", token, action } }),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<T>;
}
