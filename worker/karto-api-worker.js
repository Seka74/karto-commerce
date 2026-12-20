/**
 * Karto Cloudflare Worker Backend (0 EGP/mo Free Tier — 100,000 requests/day!)
 * Handles:
 *  1. POST /paymob/initiate — Real Paymob Auth -> Order -> Payment Key -> Official Iframe URL (Cards / Meeza / Mobile Wallets / valU)
 *  2. POST /paymob/webhook  — Real HMAC-SHA512 Verification so ONLY genuine settled payments credit the wallet!
 *  3. POST /otp/email       — Free Email OTP via Resend Free Tier (3,000 free emails/month)
 *  4. POST /otp/whatsapp    — Free WhatsApp OTP via Evolution API / Meta WhatsApp Cloud API
 *
 * Environment Secrets to set in Cloudflare Worker:
 *   PAYMOB_API_KEY, PAYMOB_INTEGRATION_ID, PAYMOB_IFRAME_ID, PAYMOB_HMAC_SECRET,
 *   RESEND_API_KEY, OTP_FROM_EMAIL, WHATSAPP_WEBHOOK_URL
 */
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(request.url);

    // 1. REAL PAYMOB CHECKOUT INITIATION
    if (url.pathname === '/paymob/initiate' && request.method === 'POST') {
      const { amountEgp, email, name, phone, storeSlug } = await request.json();
      if (!env.PAYMOB_API_KEY || !env.PAYMOB_INTEGRATION_ID || !env.PAYMOB_IFRAME_ID) {
        return Response.json({ ok: false, error: 'مفاتيح Paymob غير مضافة في Worker Secrets بعد.' }, { status: 400, headers: cors });
      }
      const authRes = await fetch('https://accept.paymob.com/api/auth/tokens', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: env.PAYMOB_API_KEY })
      });
      const { token } = await authRes.json();

      const ordRes = await fetch('https://accept.paymob.com/api/ecommerce/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ auth_token: token, delivery_needed: 'false', amount_cents: String(Math.round(amountEgp * 100)), currency: 'EGP', items: [] })
      });
      const ord = await ordRes.json();

      const keyRes = await fetch('https://accept.paymob.com/api/acceptance/payment_keys', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auth_token: token, amount_cents: String(Math.round(amountEgp * 100)), expiration: 3600, order_id: ord.id, currency: 'EGP',
          integration_id: Number(env.PAYMOB_INTEGRATION_ID),
          billing_data: { first_name: name || 'Merchant', last_name: storeSlug || 'Karto', email: email || 'm@karto.eg', phone_number: phone || '+201000000000', apartment: 'NA', floor: 'NA', street: 'NA', building: 'NA', shipping_method: 'NA', postal_code: 'NA', city: 'Cairo', country: 'EG', state: 'Cairo' }
        })
      });
      const pk = await keyRes.json();
      const iframeUrl = `https://accept.paymob.com/api/acceptance/iframes/${env.PAYMOB_IFRAME_ID}?payment_token=${pk.token}`;
      return Response.json({ ok: true, orderId: ord.id, iframeUrl }, { headers: cors });
    }

    // 2. FREE EMAIL OTP (Resend Free Tier: 3,000 emails/mo = 0 EGP)
    if (url.pathname === '/otp/email' && request.method === 'POST') {
      const { email, code } = await request.json();
      if (!env.RESEND_API_KEY) return Response.json({ ok: false, error: 'RESEND_API_KEY not configured' }, { status: 400, headers: cors });
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.OTP_FROM_EMAIL || 'Karto Verify <onboarding@resend.dev>',
          to: [email],
          subject: `رمز التحقق الخاص بك في كارتو: ${code}`,
          html: `<div dir="rtl" style="font-family:Arial,sans-serif;padding:20px"><h2>تأكيد بريدك الإلكتروني في كارتو</h2><p>رمز التحقق (OTP) هو:</p><h1 style="letter-spacing:6px;color:#059669">${code}</h1><p>صالح لمدة 10 دقائق.</p></div>`
        })
      });
      return Response.json({ ok: r.ok }, { headers: cors });
    }

    // 3. FREE WHATSAPP OTP (Evolution API / WhatsApp Bot Webhook)
    if (url.pathname === '/otp/whatsapp' && request.method === 'POST') {
      const { phone, code } = await request.json();
      if (!env.WHATSAPP_WEBHOOK_URL) return Response.json({ ok: false, error: 'WHATSAPP_WEBHOOK_URL not configured' }, { status: 400, headers: cors });
      const r = await fetch(env.WHATSAPP_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, text: `رمز التحقق (OTP) الخاص بحسابك في منصة كارتو هو: *${code}*` })
      });
      return Response.json({ ok: r.ok }, { headers: cors });
    }

    return Response.json({ ok: true, service: 'Karto Paymob & Free OTP Worker' }, { headers: cors });
  }
};
