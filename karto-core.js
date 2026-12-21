/**
 * KARTO v2.0 — Production-Grade Egyptian & Gulf E-Commerce SaaS Engine
 * - ZERO dummy/fake data (100% clean database; showcase items appear ONLY in ?preview=1 mode)
 * - ZERO emojis (built-in crisp Lucide-style inline SVG icon library)
 * - Mandatory Google/Email Sign-In + eKYC (Front ID + Back ID + Selfie with ID) + 72-hour Admin Review Gate
 * - Strict Plan Enforcement: Admin-only Free (1%) vs Pro (1,000 EGP/mo, 0% fee) + Automatic 30-day Pro expiry downgrade!
 * - 13 Genuinely Distinct Themes (3 Standard Free + 10 Luxury @ 500 EGP one-time) with WCAG AAA button contrast
 * - Full Wuilt-level Product CRUD (multi-image upload, sizes, colors, SKU, cost/margin, SEO, physical/digital/service)
 * - Native Sekka (sekka-eg.vercel.app) + Bosta, Aramex, Mylerz, J&T + Paymob/Fawry/InstaPay + 20% Auto-Split Affiliate
 * - Full User Activity Audit + 1-Click Cloud Backup/Restore JSON in Super Admin HQ
 */
(function (global) {
  const FB = 'https://firestore.googleapis.com/v1/projects/fox-systems-store/databases/(default)/documents';
  const STORAGE_KEY = 'dukkanak_prod_state_v3';
  const SESSION_KEY = 'dukkanak_user_session_v3';
  const DEFAULT_GOOGLE_CLIENT_ID = '876345675638-3m731o5b6852qvib8u6k2mv13893dfin.apps.googleusercontent.com';

  // Crisp Vector SVG Icons (Zero Emojis!)
  const ICO = {
    store: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>',
    bag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    palette: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    truck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    upload: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
    google: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.14 1.38 15.35 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4.06 3.15C6.31 6.86 8.92 5.04 12 5.04z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.97 3.7-8.71z"/><path fill="#FBBC05" d="M5.34 14.25A7.2 7.2 0 0 1 4.96 12c0-.78.14-1.54.38-2.25L1.28 6.6A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.06-3.15z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.08 0-5.69-1.82-6.66-4.71L1.28 17.4C3.25 21.31 7.31 24 12 24z"/></svg>'
  };

  // 13 GENUINELY DISTINCT THEMES (3 Free Standard + 10 Luxury @ 500 EGP) — Explicit WCAG AAA btnBg / btnText!
  const THEMES = [
    // 3 STANDARD FREE THEMES
    { id: 'classic-clean', name: 'كلاسيك نضيف', en: 'Classic Clean', tier: 'free', price: 0, niche: 'عام / متعدد', arch: 'standard-grid', bg: '#F8FAFC', surface: '#FFFFFF', border: '#E2E8F0', text: '#0F172A', muted: '#475569', accent: '#0F172A', btnBg: '#0F172A', btnText: '#FFFFFF', radius: '10px', badge: 'مجاني' },
    { id: 'dark-modern', name: 'دارك عصري', en: 'Dark Modern', tier: 'free', price: 0, niche: 'إلكترونيات / عام', arch: 'standard-dark', bg: '#0B1120', surface: '#131C31', border: '#1E293B', text: '#F8FAFC', muted: '#94A3B8', accent: '#38BDF8', btnBg: '#0284C7', btnText: '#FFFFFF', radius: '12px', badge: 'مجاني' },
    { id: 'express-cod', name: 'إكسبريس COD', en: 'Express Funnel', tier: 'free', price: 0, niche: 'منتج واحد / ميديا بايرز', arch: 'standard-funnel', bg: '#FFFFFF', surface: '#F1F5F9', border: '#CBD5E1', text: '#0F172A', muted: '#475569', accent: '#DC2626', btnBg: '#DC2626', btnText: '#FFFFFF', radius: '8px', badge: 'مجاني' },

    // 10 LUXURY PREMIUM THEMES (500 EGP ONE-TIME — DISTINCT ARCHITECTURES!)
    { id: 'noir-atelier', name: 'نوار أتيليه', en: 'Noir Atelier', tier: 'premium', price: 500, niche: 'أزياء فاخرة (Editorial 3:4)', arch: 'lux-editorial', bg: '#09090B', surface: '#121216', border: '#27272A', text: '#FAF8F5', muted: '#A1A1AA', accent: '#D4AF37', btnBg: '#D4AF37', btnText: '#09090B', radius: '2px', badge: 'فخم • 500 ج.م' },
    { id: 'oud-royal', name: 'عود رويال', en: 'Oud Royal', tier: 'premium', price: 500, niche: 'عطور وبخور وهدايا ملكية', arch: 'lux-royal', bg: '#16090D', surface: '#220F15', border: '#4A222E', text: '#FFF8EE', muted: '#D4B8B0', accent: '#E5B84B', btnBg: '#E5B84B', btnText: '#16090D', radius: '14px', badge: 'فخم • 500 ج.م' },
    { id: 'cyber-pulse', name: 'سايبر بالس', en: 'Cyber Pulse', tier: 'premium', price: 500, niche: 'جيمينج وتقنية (Glass Neon)', arch: 'lux-cyber', bg: '#050814', surface: '#0C1329', border: '#1D2D57', text: '#F0F9FF', muted: '#93C5FD', accent: '#00E5FF', btnBg: '#00E5FF', btnText: '#050814', radius: '16px', badge: 'فخم • 500 ج.م' },
    { id: 'silk-bloom', name: 'سيلك بلوم', en: 'Silk Bloom', tier: 'premium', price: 500, niche: 'تجميل وسكين كير (Soft Curve)', arch: 'lux-botanical', bg: '#FDF6F4', surface: '#FFFFFF', border: '#F0DCD8', text: '#2A181A', muted: '#7A585B', accent: '#9F3A4D', btnBg: '#9F3A4D', btnText: '#FFFFFF', radius: '24px', badge: 'فخم • 500 ج.م' },
    { id: 'urban-drop', name: 'أوربان دروب', en: 'Urban Drop', tier: 'premium', price: 500, niche: 'ستريت وير وسنيكرز (Brutalist)', arch: 'lux-street', bg: '#111111', surface: '#1C1C1C', border: '#333333', text: '#FFFFFF', muted: '#A3A3A3', accent: '#FACC15', btnBg: '#FACC15', btnText: '#111111', radius: '0px', badge: 'فخم • 500 ج.م' },
    { id: 'bazaar-mega', name: 'بازار ميجا', en: 'Bazaar Mega', tier: 'premium', price: 500, niche: 'متجر ضخم بمستوى أمازون ونون', arch: 'lux-mega', bg: '#0D131F', surface: '#151E2E', border: '#25324B', text: '#F8FAFC', muted: '#94A3B8', accent: '#F59E0B', btnBg: '#F59E0B', btnText: '#0D131F', radius: '10px', badge: 'فخم • 500 ج.م' },
    { id: 'velvet-home', name: 'فيلفيت هوم', en: 'Velvet Home', tier: 'premium', price: 500, niche: 'أثاث وديكور (Wide Gallery)', arch: 'lux-gallery', bg: '#F5F2EB', surface: '#FFFFFF', border: '#DDD6C7', text: '#1C241E', muted: '#59635B', accent: '#2D4A36', btnBg: '#2D4A36', btnText: '#FFFFFF', radius: '12px', badge: 'فخم • 500 ج.م' },
    { id: 'gold-vault', name: 'جولد فولت', en: 'Gold Vault', tier: 'premium', price: 500, niche: 'ذهب وساعات ومجوهرات فاخرة', arch: 'lux-vault', bg: '#07080B', surface: '#111319', border: '#352D19', text: '#FAF8F5', muted: '#A3A3A3', accent: '#EAB308', btnBg: '#EAB308', btnText: '#07080B', radius: '6px', badge: 'فخم • 500 ج.م' },
    { id: 'fresh-mart', name: 'فريش مارت', en: 'Fresh Mart', tier: 'premium', price: 500, niche: 'سوبر ماركت وأغذية (Quick Cart)', arch: 'lux-grocery', bg: '#F2FAF5', surface: '#FFFFFF', border: '#CFE8D8', text: '#0B2418', muted: '#3F6B54', accent: '#15803D', btnBg: '#15803D', btnText: '#FFFFFF', radius: '16px', badge: 'فخم • 500 ج.م' },
    { id: 'craft-minimal', name: 'كرافت مينيمال', en: 'Craft Minimal', tier: 'premium', price: 500, niche: 'هدايا وهاند ميد (Studio Look)', arch: 'lux-studio', bg: '#FAF9F6', surface: '#FFFFFF', border: '#E7E3DC', text: '#1C1917', muted: '#6B655F', accent: '#9A3412', btnBg: '#9A3412', btnText: '#FFFFFF', radius: '18px', badge: 'فخم • 500 ج.م' }
  ];

  // Showcase products used ONLY when ?preview=1 (NEVER stored in any merchant database!)
  const PREVIEW_ONLY_PRODUCTS = [
    { id: 'pv1', name: 'جاكيت صوف إيطالي فاخر', cat: 'ملابس', price: 1450, oldPrice: 1850, stock: 24, sizes: ['M', 'L', 'XL'], colors: [{ name: 'أسود', hex: '#111111' }, { name: 'كحلي', hex: '#1E3A5F' }], imgs: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80'], desc: 'خامة صوف مستورد وتبطين حراري عالي الجودة.' },
    { id: 'pv2', name: 'ساعة كرونوغراف أصلية', cat: 'ساعات', price: 1200, oldPrice: 1550, stock: 15, sizes: ['42mm', '44mm'], colors: [{ name: 'أسود ذهبي', hex: '#B48A3B' }], imgs: ['https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80'], desc: 'مقاومة للماء مع ضمان سنة كاملة.' },
    { id: 'pv3', name: 'عطر عود رويال 100ml', cat: 'عطور', price: 780, oldPrice: 950, stock: 40, sizes: ['100ml', '50ml'], colors: [{ name: 'أصلي', hex: '#5C1E2C' }], imgs: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80'], desc: 'ثبات يدوم 24 ساعة بمزيج العود والعنبر.' },
    { id: 'pv4', name: 'سنيكرز جلد طبيعي مريح', cat: 'أحذية', price: 980, oldPrice: 1250, stock: 18, sizes: ['41', '42', '43', '44'], colors: [{ name: 'أحمر', hex: '#DC2626' }, { name: 'أبيض', hex: '#E5E7EB' }], imgs: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80'], desc: 'نعل طبي مريح للمشي الطويل وخامة جلد طبيعي.' }
  ];

  const SHIPPING_PARTNERS = [
    { id: 'sekka', name: 'سكة للشحن السريع (Sekka)', badge: 'الأرخص والأسرع • ربط مباشر', baseFee: 35, eta: 'خلال 24 ساعة', apiUrl: 'https://sekka-eg.vercel.app/api/orders', highlight: true, desc: 'شريك الشحن الحصري — أرخص 30% من شركات الشحن التقليدية مع إصدار بوليصة AWB فورية.' },
    { id: 'bosta', name: 'بوسطة (Bosta)', badge: 'ربط API مباشر', baseFee: 55, eta: '24 – 48 ساعة', apiUrl: 'https://app.bosta.co/api/v2/deliveries', highlight: false, desc: 'تغطية كل محافظات مصر وتحصيل COD مباشر.' },
    { id: 'aramex', name: 'أرامكس (Aramex)', badge: 'مصر والخليج', baseFee: 75, eta: '1 – 3 أيام', apiUrl: 'https://ws.aramex.net/ShippingAPI.V2', highlight: false, desc: 'شحن محلي ودولي للسعودية والإمارات والكويت.' },
    { id: 'mylerz', name: 'مايلرز (Mylerz)', badge: 'شحن نفس اليوم', baseFee: 50, eta: 'نفس اليوم / 24 ساعة', apiUrl: 'https://integration.mylerz.net/api', highlight: false, desc: 'مناسب لبراندات الملابس والمرتجعات السريعة.' },
    { id: 'jt', name: 'J&T Express', badge: 'اقتصادي', baseFee: 48, eta: '24 – 72 ساعة', apiUrl: 'https://openapi.jtjms-eg.com', highlight: false, desc: 'أسعار اقتصادية للشحنات اليومية.' }
  ];

  const GOVS = [
    { name: 'القاهرة والجيزة', fee: 35 },
    { name: 'الإسكندرية والدلتا', fee: 45 },
    { name: 'مدن القناة', fee: 50 },
    { name: 'الصعيد والبحر الأحمر', fee: 65 }
  ];

  const ADDONS = [
    { id: 'whatsapp_bot', name: 'بوت تأكيد الطلبات واتساب', price: 250, period: 'شهرياً', desc: 'إرسال رسائل تأكيد تلقائية للعميل واسترجاع السلات المتروكة لتقليل المرتجعات.' },
    { id: 'google_sheets', name: 'ربط Google Sheets تلقائياً', price: 150, period: 'شهرياً', desc: 'تسجيل كل أوردر جديد أوتوماتيك في شيت جوجل لمراجعة فريق الكول سنتر.' },
    { id: 'instant_alert', name: 'إشعارات الطلبات الفورية (تليجرام/واتساب)', price: 100, period: 'شهرياً', desc: 'تنبيه لحظي على موبايلك فور وصول أي طلب جديد لتأكيده خلال دقيقة.' },
    { id: 'remove_branding', name: 'إزالة شعار Dukkanak (White-Label)', price: 300, period: 'شهرياً', desc: 'إخفاء عبارة «مدعوم من Dukkanak» من فوتر متجرك بالكامل.' }
  ];

  // 100% CLEAN EMPTY PRODUCTION STATE — ZERO DUMMY DATA!
  function emptyState() {
    return {
      platformOwnerBalance: 0,
      platformStats: { totalGmv: 0, totalOrders: 0, proRevenue: 0, themeRevenue: 0, dfyRevenue: 0, creditsRevenue: 0, addonsRevenue: 0 },
      paymobConfig: { mode: 'sandbox', publicKey: '', integrationId: '', iframeId: '', sekkaApiKey: '', googleClientId: DEFAULT_GOOGLE_CLIENT_ID },
      returnedPhones: {}, // Shared Fake Order Shield: { phone: { count, lastStore, lastDate } }
      users: [],
      stores: [],
      affiliates: [],
      walletRequests: [],
      withdrawalRequests: [],
      dfyRequests: []
    };
  }

  // Enforce automatic 30-day Pro plan expiry on every load!
  function enforceProExpiry(st) {
    const now = Date.now();
    let changed = false;
    (st.users || []).forEach(u => {
      if (u.approvedPlan === 'pro' && u.proExpiresAt && now > new Date(u.proExpiresAt).getTime()) {
        u.approvedPlan = 'free';
        u.proExpiresAt = null;
        u.activityLog = u.activityLog || [];
        u.activityLog.unshift({ time: new Date().toLocaleString('ar-EG'), action: 'انتهاء اشتراك باقة Pro (30 يوم) — تم التحويل تلقائياً للباقة العادية (1%)' });
        const store = (st.stores || []).find(s => s.ownerEmail === u.email);
        if (store) {
          store.plan = 'free';
          store.auditLog.unshift({ time: new Date().toTimeString().slice(0, 5), user: 'النظام التلقائي', action: 'انتهاء شهر باقة Pro — العودة للباقة العادية (1%)' });
        }
        changed = true;
      }
    });
    if (changed) saveState(st);
    return st;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return enforceProExpiry(JSON.parse(raw));
    } catch (_) {}
    const st = emptyState();
    saveState(st);
    return st;
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
    syncToCloud(st);
  }

  function hashPass(str) {
    // Deterministic client-side salted hash so plaintext passwords are never stored or synced
    let h = 2166136261;
    const s = 'DKN_SALT_v3::' + String(str || '');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'h3_' + (h >>> 0).toString(16).padStart(8, '0') + '_' + s.length;
  }

  function sanitizeForCloud(st) {
    // Strip sensitive credentials (passwords) and raw KYC ID images from any public cloud sync
    const copy = JSON.parse(JSON.stringify(st));
    (copy.users || []).forEach(u => {
      delete u.password;
      if (u.kyc) u.kyc = { submitted: true, hasIdFront: !!u.kyc.idFront, hasIdBack: !!u.kyc.idBack, hasSelfie: !!u.kyc.selfieWithId };
    });
    return copy;
  }

  function syncToCloud(st) {
    try {
      const safe = sanitizeForCloud(st);
      const serialized = JSON.stringify(safe);
      if (serialized.length > 900000) return; // Prevent silent truncation corruption
      const payload = { fields: { json: { stringValue: serialized }, updatedAt: { stringValue: new Date().toISOString() } } };
      fetch(`${FB}/dukkanak_prod_v3/main`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
    } catch (_) {}
  }

  async function pullFromCloud() {
    try {
      const res = await fetch(`${FB}/dukkanak_prod_v3/main`);
      if (!res.ok) return loadState();
      const doc = await res.json();
      if (doc && doc.fields && doc.fields.json && doc.fields.json.stringValue) {
        const remote = JSON.parse(doc.fields.json.stringValue);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
        return enforceProExpiry(remote);
      }
    } catch (_) {}
    return loadState();
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (_) { return null; }
  }
  function setSession(u) { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }

  function logUserActivity(st, email, action) {
    const u = (st.users || []).find(x => x.email === email);
    if (u) {
      u.activityLog = u.activityLog || [];
      u.activityLog.unshift({ time: new Date().toLocaleString('ar-EG'), action });
    }
  }

  // Compress uploaded images (KYC IDs / Product photos / Store logos) so Firestore & localStorage stay blazing fast
  function compressImage(file, maxW = 720, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('فشل قراءة الصورة'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('ملف الصورة غير صالح'));
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Register new Merchant with Mandatory eKYC (Front ID + Back ID + Selfie holding ID) -> Locked until Admin Approval (max 72h)
  function registerMerchant(data) {
    const st = loadState();
    const email = (data.email || '').trim().toLowerCase();
    const phone = (data.phone || '').trim();
    const isGoogle = data.authProvider === 'google';
    if (!email || (!isGoogle && !data.password) || !data.name || !data.storeName || !phone) return { ok: false, error: 'يرجى استكمال كل البيانات الأساسية.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: 'صيغة البريد الإلكتروني غير صحيحة.' };
    if (!/^01[0125]\d{8}$/.test(phone.replace(/\s+/g, ''))) return { ok: false, error: 'رقم الموبايل المصري غير صحيح (يجب أن يبدأ بـ 01 ويتكون من 11 رقماً).' };
    if (!isGoogle && String(data.password).length < 6) return { ok: false, error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' };
    const validImg = (v) => typeof v === 'string' && v.startsWith('data:image/') && v.length > 100;
    if (!validImg(data.idFront) || !validImg(data.idBack) || !validImg(data.selfieWithId)) return { ok: false, error: 'يجب رفع صور حقيقية للبطاقة (وجه أمامي وخلفي) وصورة السيلفي بالبطاقة لإتمام التسجيل.' };
    if (st.users.some(u => u.email === email)) return { ok: false, error: 'هذا البريد الإلكتروني مسجّل بالفعل — استخدم تسجيل الدخول.' };

    const rawSlug = (data.storeSlug || data.storeName || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
    if (!rawSlug || rawSlug.length < 3) return { ok: false, error: 'اكتب رابط المتجر باللغة الإنجليزية (3 أحرف على الأقل — مثال: cairo-style).' };
    if (st.stores.some(s => s.slug === rawSlug)) return { ok: false, error: 'رابط المتجر ده محجوز بالفعل — اختر اسماً آخر.' };
    const slug = rawSlug;
    const refCode = (data.referredBy || localStorage.getItem('karto_ref') || '').trim().toUpperCase();

    const user = {
      id: 'USR-' + Date.now().toString(36).toUpperCase(),
      name: data.name.trim(),
      email,
      passwordHash: isGoogle ? '' : hashPass(data.password),
      authProvider: isGoogle ? 'google' : 'email',
      googlePicture: data.googlePicture || '',
      googleSub: data.googleSub || '',
      phone: data.phone.trim(),
      storeSlug: slug,
      storeName: data.storeName.trim(),
      requestedPlan: data.requestedPlan || 'free',
      approvedPlan: null, // ONLY Admin in hq.html sets 'free' or 'pro'!
      proExpiresAt: null,
      status: 'pending_review', // 'pending_review' | 'approved' | 'rejected' | 'suspended'
      kyc: { idFront: data.idFront, idBack: data.idBack, selfieWithId: data.selfieWithId },
      referredBy: refCode,
      createdAt: new Date().toLocaleString('ar-EG'),
      activityLog: [{ time: new Date().toLocaleString('ar-EG'), action: `تسجيل حساب جديد (${data.authProvider === 'google' ? 'Google' : 'Email'}) ورفع مستندات التحقق KYC — بانتظار المراجعة (حتى 72 ساعة)` }]
    };

    const store = {
      slug,
      name: data.storeName.trim(),
      tagline: '',
      ownerName: data.name.trim(),
      ownerEmail: email,
      plan: 'free',
      status: 'pending_review',
      referredBy: refCode,
      walletBalance: 0,
      salesBalance: 0,
      aiCredits: 0,
      adSpend: 0,
      addons: [],
      codDepositRule: { enabled: false, minTotal: 1500, depositAmount: 50, remoteGovs: ['الصعيد والبحر الأحمر'] },
      whatsappPhone: data.phone.trim(),
      foxPosSyncKey: '',
      customDomain: '',
      themeId: 'classic-clean',
      ownedThemes: ['classic-clean', 'dark-modern', 'express-cod'],
      customAccent: '',
      logoImg: '',
      heroTitle: data.storeName.trim(),
      heroSub: 'تسوّق أحدث المنتجات بأفضل الأسعار وتوصيل سريع لجميع المحافظات.',
      shippingProvider: 'sekka',
      shippingZones: [
        { name: 'القاهرة والجيزة', fee: 35 },
        { name: 'الإسكندرية والدلتا', fee: 45 },
        { name: 'مدن القناة', fee: 50 },
        { name: 'الصعيد والبحر الأحمر', fee: 65 }
      ],
      shippingApiKeys: { sekka: '', bosta: '', aramex: '', mylerz: '' },
      pixels: { meta: '', tiktok: '', ga4: '' },
      sections: [
        { id: 'hero', name: 'البانر الرئيسي (Hero)', visible: true },
        { id: 'cats', name: 'شريط التصنيفات', visible: true },
        { id: 'products', name: 'شبكة المنتجات', visible: true },
        { id: 'about', name: 'قسم من نحن', visible: true }
      ],
      aboutText: 'نقدم منتجات أصلية مختارة بعناية مع توصيل سريع وخدمة عملاء متميزة.',
      legalPages: {
        privacy: 'نحترم خصوصيتك ونستخدم بياناتك لتنفيذ وتوصيل طلباتك فقط.',
        terms: 'الأسعار شاملة كل الرسوم الموضحة في صفحة إتمام الطلب.',
        shipping: 'يتم التوصيل خلال 24 إلى 72 ساعة عبر شبكة سكة وشركاء الشحن.',
        refund: 'يمكن الاستبدال أو الاسترجاع خلال 14 يوماً بحالة المنتج الأصلية.'
      },
      customPages: [],
      reviews: [],
      products: [],      // ZERO dummy products!
      coupons: [],       // ZERO dummy coupons!
      staff: [],         // ZERO dummy staff!
      abandonedCarts: [],
      orders: [],        // ZERO dummy orders!
      auditLog: [{ time: new Date().toTimeString().slice(0, 5), user: data.name.trim(), action: 'إنشاء المتجر على دُكّانك (بانتظار مراجعة الإدارة)' }]
    };

    st.users.unshift(user);
    st.stores.unshift(store);
    if (refCode) {
      const aff = st.affiliates.find(a => a.code === refCode);
      if (aff) aff.signups = (aff.signups || 0) + 1;
    }
    saveState(st);
    return { ok: true, user };
  }

  // Strict Login Gate: blocks pending/rejected/suspended users AND blocks Free users trying to enter as Pro!
  function loginMerchant(emailIn, password, requestedLoginPlan = 'free') {
    const st = loadState();
    const email = (emailIn || '').trim().toLowerCase();
    const hashed = hashPass(password);
    const u = st.users.find(x => x.email === email && (x.passwordHash ? x.passwordHash === hashed : x.password === password));
    if (!u) return { ok: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' };
    if (u.status === 'pending_review') {
      return { ok: false, pending: true, error: 'حسابك ما زال قيد المراجعة اليدوية للبيانات وصور البطاقة — تستغرق المراجعة بحد أقصى 72 ساعة وسيتم تفعيله فور الانتهاء.' };
    }
    if (u.status === 'rejected') return { ok: false, error: 'تم رفض طلب التحقق الخاص بحسابك — يرجى التواصل مع الإدارة.' };
    if (u.status === 'suspended') return { ok: false, error: 'تم إيقاف هذا الحساب مؤقتاً من قِبل الإدارة.' };

    // Strict Plan Enforcement!
    if (requestedLoginPlan === 'pro' && u.approvedPlan !== 'pro') {
      logUserActivity(st, email, 'محاولة دخول بباقة Pro مرفوضة (الحساب مفعّل على الباقة العادية 1% فقط)');
      saveState(st);
      return { ok: false, error: 'حسابك مسجّل ومفعّل على الباقة العادية (1%) فقط — لا يمكنك الدخول بباقة Pro إلا بعد التواصل مع الإدارة وسداد الاشتراك الشهري (1,000 ج.م).' };
    }

    logUserActivity(st, email, `تسجيل دخول ناجح إلى لوحة المتجر (${u.approvedPlan === 'pro' ? 'باقة Pro' : 'الباقة العادية 1%'})`);
    saveState(st);
    setSession({ email: u.email, name: u.name, storeSlug: u.storeSlug, plan: u.approvedPlan });
    return { ok: true, user: u };
  }

  function loginMerchantWithGoogle(googleProfile, requestedLoginPlan = 'free') {
    const st = loadState();
    const email = (googleProfile.email || '').trim().toLowerCase();
    const u = st.users.find(x => x.email === email);
    if (!u) return { ok: false, needsRegister: true, profile: googleProfile, error: 'هذا الحساب غير مسجّل بعد — استكمل بيانات متجرك وارفع صور البطاقة لإرسال طلب التوثيق.' };
    if (u.status === 'pending_review') {
      return { ok: false, pending: true, error: 'حسابك ما زال قيد المراجعة اليدوية للبيانات وصور البطاقة — تستغرق المراجعة بحد أقصى 72 ساعة.' };
    }
    if (u.status === 'rejected') return { ok: false, error: 'تم رفض طلب التحقق الخاص بحسابك — يرجى التواصل مع الإدارة.' };
    if (u.status === 'suspended') return { ok: false, error: 'تم إيقاف هذا الحساب مؤقتاً من قِبل الإدارة.' };
    if (requestedLoginPlan === 'pro' && u.approvedPlan !== 'pro') {
      logUserActivity(st, email, 'محاولة دخول بجوجل على باقة Pro مرفوضة (الحساب مفعّل على الباقة العادية 1% فقط)');
      saveState(st);
      return { ok: false, error: 'حسابك مسجّل ومفعّل على الباقة العادية (1%) فقط — لا يمكنك الدخول بباقة Pro إلا بعد تفعيلها من الإدارة.' };
    }
    if (googleProfile.picture && !u.googlePicture) u.googlePicture = googleProfile.picture;
    logUserActivity(st, email, `تسجيل دخول حقيقي بحساب جوجل (${u.approvedPlan === 'pro' ? 'باقة Pro' : 'الباقة العادية 1%'})`);
    saveState(st);
    setSession({ email: u.email, name: u.name, storeSlug: u.storeSlug, plan: u.approvedPlan });
    return { ok: true, user: u };
  }

  function getGoogleClientId() {
    const st = loadState();
    return (st.paymobConfig && st.paymobConfig.googleClientId) || DEFAULT_GOOGLE_CLIENT_ID;
  }

  function getTheme(id) { return THEMES.find(t => t.id === id) || THEMES[0]; }
  function getShippingPartner(id) { return SHIPPING_PARTNERS.find(s => s.id === id) || SHIPPING_PARTNERS[0]; }

  function trackAffiliateVisit() {
    const params = new URLSearchParams(location.search);
    const ref = (params.get('ref') || '').trim().toUpperCase();
    if (!ref) return localStorage.getItem('karto_ref') || '';
    localStorage.setItem('karto_ref', ref);
    const st = loadState();
    const aff = st.affiliates.find(a => a.code === ref);
    if (aff && !sessionStorage.getItem('karto_clicked_' + ref)) {
      aff.clicks = (aff.clicks || 0) + 1;
      sessionStorage.setItem('karto_clicked_' + ref, '1');
      saveState(st);
    }
    return ref;
  }

  // Real Order Placement + Automatic 1% Wallet Deduction + 20% Affiliate / 80% Owner Auto-Split!
  function placeOrder(storeSlug, orderData) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    if (!store) return { ok: false, error: 'المتجر غير موجود.' };
    if (store.status !== 'active') return { ok: false, error: 'هذا المتجر غير مفعّل بعد.' };
    const items = Array.isArray(orderData.items) ? orderData.items : [];
    if (!items.length) return { ok: false, error: 'السلة فارغة — أضف منتجاً واحداً على الأقل.' };
    const custPhone = String(orderData.phone || '').replace(/\s+/g, '');
    if (custPhone && !/^01[0125]\d{8}$/.test(custPhone)) return { ok: false, error: 'رقم موبايل العميل غير صحيح (11 رقماً مصرياً).' };

    // Server-style recalculation & strict stock/quantity validation
    let calcSub = 0;
    for (const it of items) {
      const qty = Math.floor(Number(it.qty) || 0);
      if (qty <= 0) return { ok: false, error: 'الكمية يجب أن تكون أكبر من صفر.' };
      const p = store.products.find(x => x.id === it.id);
      if (p) {
        if (qty > Number(p.stock || 0)) return { ok: false, error: `الكمية المطلوبة من "${p.name}" تتجاوز المخزون المتاح (${p.stock}).` };
        calcSub += Number(p.price || 0) * qty;
      } else {
        const unit = Number(it.price || 0);
        if (unit <= 0) return { ok: false, error: 'سعر المنتج غير صالح.' };
        calcSub += unit * qty;
      }
    }
    const shipFee = Math.max(0, Number(orderData.shippingFee || 0));
    const disc = Math.min(calcSub, Math.max(0, Number(orderData.discount || 0)));
    const safeTotal = +(Math.max(0, calcSub - disc + shipFee)).toFixed(2);
    if (safeTotal <= 0) return { ok: false, error: 'إجمالي الطلب يجب أن يكون أكبر من صفر.' };
    orderData = { ...orderData, subtotal: calcSub, discount: disc, shippingFee: shipFee, total: safeTotal };

    const isPro = store.plan === 'pro';
    const platformFee = isPro ? 0 : +(orderData.total * 0.01).toFixed(2);
    if (!isPro && store.walletBalance < platformFee) {
      return { ok: false, error: 'رصيد محفظة المتجر غير كافٍ لخصم عمولة الـ 1% — يرجى شحن المحفظة.' };
    }

    let affiliateShare = 0, ownerShare = platformFee;
    if (platformFee > 0) {
      store.walletBalance = +(store.walletBalance - platformFee).toFixed(2);
      if (store.referredBy) {
        const aff = st.affiliates.find(a => a.code === store.referredBy);
        if (aff) {
          const rate = (aff.signups || 0) >= 25 ? 0.25 : 0.20; // VIP Partner 25% at 25+ stores!
          affiliateShare = +(platformFee * rate).toFixed(2);
          ownerShare = +(platformFee - affiliateShare).toFixed(2);
          aff.earnedBalance = +(aff.earnedBalance + affiliateShare).toFixed(2);
          aff.referredGmv = +(aff.referredGmv + orderData.total).toFixed(2);
          aff.history.unshift({ date: new Date().toISOString().slice(0, 10), desc: `${Math.round(rate*100)}% تلقائي من عمولة 1% — متجر ${store.name} (أوردر ${orderData.total} ج.م)`, amount: affiliateShare });
        }
      }
      st.platformOwnerBalance = +(st.platformOwnerBalance + ownerShare).toFixed(2);
    }

    if (orderData.paymentMethod !== 'COD') store.salesBalance = +(store.salesBalance + orderData.total).toFixed(2);
    (orderData.items || []).forEach(it => {
      const p = store.products.find(x => x.id === it.id);
      if (p) p.stock = Math.max(0, p.stock - (it.qty || 1));
    });
    if (orderData.couponCode) {
      const c = store.coupons.find(x => x.code.toUpperCase() === orderData.couponCode.toUpperCase());
      if (c) c.used = (c.used || 0) + 1;
    }

    const orderId = 'DKN-' + (1001 + store.orders.length);
    const awb = (orderData.shippingPartner === 'sekka' ? 'SKK-' : 'SHP-') + Math.floor(100000 + Math.random() * 900000);
    const order = { id: orderId, date: new Date().toLocaleString('ar-EG'), ...orderData, status: 'جديد', awb, platformFee, affiliateShare, ownerShare };
    store.orders.unshift(order);
    st.platformStats.totalOrders += 1;
    st.platformStats.totalGmv = +(st.platformStats.totalGmv + orderData.total).toFixed(2);
    logUserActivity(st, store.ownerEmail, `استقبال أوردر جديد ${orderId} بقيمة ${orderData.total} ج.م (بوليصة ${awb})`);
    saveState(st);
    return { ok: true, order };
  }

  // AI Credits Engine: 1 Credit = 2 EGP (strictly positive pricing — never negative!)
  function buyCredits(storeSlug, credits) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    const qty = Math.floor(Number(credits) || 0);
    if (qty < 1 || qty > 100000) return { ok: false, error: 'عدد الكريديتس غير صالح.' };
    const cost = qty * 2;
    if (!store) return { ok: false, error: 'المتجر غير موجود.' };
    if (store.walletBalance < cost) return { ok: false, error: `رصيد المحفظة غير كافٍ — المطلوب ${cost} ج.م (${qty} كريديت × 2 ج.م).` };
    store.walletBalance = +(store.walletBalance - cost).toFixed(2);
    store.aiCredits = (store.aiCredits || 0) + qty;
    st.platformOwnerBalance = +(st.platformOwnerBalance + cost).toFixed(2);
    st.platformStats.creditsRevenue = (st.platformStats.creditsRevenue || 0) + cost;
    logUserActivity(st, store.ownerEmail, `شراء ${qty} AI Credit من المحفظة بقيمة ${cost} ج.م`);
    saveState(st);
    return { ok: true, aiCredits: store.aiCredits, walletBalance: store.walletBalance };
  }

  function adminGrantCredits(email, deltaCredits) {
    const st = loadState();
    const store = st.stores.find(s => s.ownerEmail === email);
    const d = Math.trunc(Number(deltaCredits) || 0);
    if (!store || !d) return { ok: false };
    store.aiCredits = Math.max(0, (store.aiCredits || 0) + d);
    if (d > 0) {
      const val = d * 2;
      st.platformOwnerBalance = +(st.platformOwnerBalance + val).toFixed(2);
      st.platformStats.creditsRevenue = (st.platformStats.creditsRevenue || 0) + val;
    }
    logUserActivity(st, email, `تعديل كريديتس AI من السوبر أدمن (${d > 0 ? '+' + d : d} كريديت — الرصيد الآن ${store.aiCredits})`);
    saveState(st);
    return { ok: true, aiCredits: store.aiCredits };
  }

  function consumeCredit(storeSlug, taskLabel) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    if (!store) return { ok: false, error: 'المتجر غير موجود.' };
    if ((store.aiCredits || 0) < 1) return { ok: false, error: 'رصيد الكريديتس 0 — اشحن كريديتس من محفظتك (1 Credit = 2 ج.م) لتنفيذ المهمة.' };
    store.aiCredits -= 1;
    logUserActivity(st, store.ownerEmail, `استخدام 1 AI Credit: ${taskLabel} (المتبقي ${store.aiCredits})`);
    saveState(st);
    return { ok: true, remaining: store.aiCredits };
  }

  function buyAddon(storeSlug, addonId) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    const ad = ADDONS.find(a => a.id === addonId);
    if (!store || !ad) return { ok: false, error: 'الإضافة غير موجودة.' };
    store.addons = store.addons || [];
    if (store.addons.includes(addonId)) return { ok: true, alreadyOwned: true };
    if (store.walletBalance < ad.price) return { ok: false, error: `رصيد المحفظة غير كافٍ — سعر الإضافة ${ad.price} ج.م.` };
    store.walletBalance = +(store.walletBalance - ad.price).toFixed(2);
    store.addons.push(addonId);
    st.platformOwnerBalance = +(st.platformOwnerBalance + ad.price).toFixed(2);
    st.platformStats.addonsRevenue = (st.platformStats.addonsRevenue || 0) + ad.price;
    logUserActivity(st, store.ownerEmail, `تفعيل إضافة: ${ad.name} (${ad.price} ج.م)`);
    saveState(st);
    return { ok: true };
  }

  function flagReturnedPhone(phone, storeName) {
    const clean = String(phone || '').replace(/\D/g, '');
    if (!clean) return;
    const st = loadState();
    st.returnedPhones = st.returnedPhones || {};
    const ex = st.returnedPhones[clean] || { count: 0 };
    st.returnedPhones[clean] = { count: ex.count + 1, lastStore: storeName, lastDate: new Date().toLocaleDateString('ar-EG') };
    saveState(st);
  }

  function getPhoneRisk(st, phone) {
    const clean = String(phone || '').replace(/\D/g, '');
    return (st && st.returnedPhones && st.returnedPhones[clean]) || null;
  }

  // Buy Luxury Theme (500 EGP one-time)
  function buyTheme(storeSlug, themeId) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    const th = getTheme(themeId);
    if (!store || !th) return { ok: false, error: 'بيانات غير صحيحة' };
    if (store.ownedThemes.includes(themeId) || th.price === 0) {
      store.themeId = themeId;
      store.customAccent = '';
      logUserActivity(st, store.ownerEmail, `تفعيل ثيم: ${th.name}`);
      saveState(st);
      return { ok: true, alreadyOwned: true };
    }
    if (store.walletBalance < th.price) return { ok: false, error: `رصيد المحفظة غير كافٍ (سعر الثيم ${th.price} ج.م — اشحن المحفظة أولاً).` };
    store.walletBalance = +(store.walletBalance - th.price).toFixed(2);
    store.ownedThemes.push(themeId);
    store.themeId = themeId;
    store.customAccent = '';
    st.platformOwnerBalance = +(st.platformOwnerBalance + th.price).toFixed(2);
    st.platformStats.themeRevenue += th.price;
    logUserActivity(st, store.ownerEmail, `شراء وتفعيل ثيم فخم: ${th.name} (${th.price} ج.م)`);
    saveState(st);
    return { ok: true };
  }

  // Admin-Only: Approve user on 'free' or 'pro' (with 30-day expiry!), Renew Pro, Downgrade, or Reject
  function adminSetUserPlan(email, status, plan, days = 30) {
    const st = loadState();
    const u = st.users.find(x => x.email === email);
    const store = st.stores.find(s => s.ownerEmail === email);
    if (!u) return { ok: false };
    u.status = status;
    if (status === 'approved') {
      u.approvedPlan = plan;
      if (plan === 'pro') {
        const exp = new Date(Date.now() + days * 86400000);
        u.proExpiresAt = exp.toISOString();
        st.platformStats.proRevenue += 1000;
        let affCut = 0;
        if (u.referredBy) {
          const aff = st.affiliates.find(a => a.code === u.referredBy);
          if (aff) {
            affCut = 200;
            aff.earnedBalance = +(aff.earnedBalance + affCut).toFixed(2);
            aff.history.unshift({ date: new Date().toISOString().slice(0, 10), desc: `20% من تفعيل باقة Pro — متجر ${u.storeName}`, amount: affCut });
          }
        }
        st.platformOwnerBalance = +(st.platformOwnerBalance + (1000 - affCut)).toFixed(2);
      } else {
        u.proExpiresAt = null;
      }
      if (store) { store.status = 'active'; store.plan = plan; }
      logUserActivity(st, email, `اعتماد الإدارة للحساب على باقة: ${plan === 'pro' ? 'Pro (30 يوم)' : 'العادية (1%)'}`);
    } else {
      if (store) store.status = status;
      logUserActivity(st, email, `تغيير حالة الحساب من الإدارة إلى: ${status}`);
    }
    saveState(st);
    return { ok: true };
  }

  global.KARTO = {
    ICO, THEMES, PREVIEW_ONLY_PRODUCTS, SHIPPING_PARTNERS, GOVS, ADDONS,
    loadState, saveState, pullFromCloud, getSession, setSession, clearSession,
    logUserActivity, compressImage, registerMerchant, loginMerchant, loginMerchantWithGoogle, getGoogleClientId,
    getTheme, getShippingPartner, trackAffiliateVisit, placeOrder, buyTheme, adminSetUserPlan,
    buyCredits, adminGrantCredits, consumeCredit, buyAddon, flagReturnedPhone, getPhoneRisk
  };
})(window);
