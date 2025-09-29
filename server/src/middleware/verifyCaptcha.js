export function verifyRecaptcha(required = true, minScore = 0.5, expectedAction) {
  return async (req, res, next) => {
    try {
      const token = req.body?.__captcha?.token;
      if (!token) {
        if (required) return res.status(400).json({ ok:false, error:"captcha_missing" });
        return next();
      }

      const params = new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET,
        response: token,
      });
      const resp = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      });
      const data = await resp.json();

      if (!data.success) return res.status(403).json({ ok:false, error:"captcha_failed" });
      if (data.score !== undefined && data.score < minScore)
        return res.status(403).json({ ok:false, error:"captcha_low_score", score: data.score });
      if (expectedAction && data.action && data.action !== expectedAction)
        return res.status(403).json({ ok:false, error:"captcha_bad_action", action: data.action });

      req.captcha = data;
      next();
    } catch (e) {
      console.error("[CAPTCHA] verify error:", e);
      res.status(500).json({ ok:false, error:"captcha_error" });
    }
  };
}
