/**
 * KARTO (كارتو) — Standalone Egyptian & Gulf E-Commerce SaaS Engine
 * - Free Plan: 0 EGP/mo + 1% per order (deducted from merchant prepaid wallet)
 * - Pro Plan: 1,000 EGP/mo (0% order fee + unlimited staff + all pro tools)
 * - Affiliate Auto-Split: 20% of platform fee goes automatically to referrer's withdrawable balance; 80% to platform owner!
 * - 13 Distinct Themes: 3 Standard Free + 10 Luxury Premium (500 EGP one-time each, live previewable)
 * - Shipping: Native Sekka (سكة - sekka-eg.vercel.app) cheaper & faster + Bosta, Aramex, Mylerz, J&T, R2S
 * - Cloud Sync: Firebase Firestore REST (fox-systems-store) + localStorage instant cache
 */
(function (global) {
  const FB = 'https://firestore.googleapis.com/v1/projects/fox-systems-store/databases/(default)/documents';
  const STORAGE_KEY = 'karto_platform_state_v1';

  const THEMES = [
    // 3 STANDARD FREE THEMES
    { id: 'classic-clean', name: 'كلاسيك نضيف', en: 'Classic Clean', tier: 'free', price: 0, niche: 'عام / متعدد', layout: 'grid', bg: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', accent: '#0F172A', accent2: '#10B981', radius: '12px', font: 'Cairo', heroStyle: 'split', badge: 'مجاني' },
    { id: 'dark-modern', name: 'دارك عصري', en: 'Dark Modern', tier: 'free', price: 0, niche: 'إلكترونيات / عام', layout: 'grid', bg: '#0B0F17', surface: '#131A27', text: '#F8FAFC', muted: '#94A3B8', accent: '#3B82F6', accent2: '#06B6D4', radius: '14px', font: 'Cairo', heroStyle: 'center', badge: 'مجاني' },
    { id: 'express-cod', name: 'إكسبريس COD', en: 'Express Funnel', tier: 'free', price: 0, niche: 'ميديا بايرز / منتج واحد', layout: 'funnel', bg: '#FFFFFF', surface: '#F1F5F9', text: '#111827', muted: '#4B5563', accent: '#EF4444', accent2: '#F59E0B', radius: '10px', font: 'Cairo', heroStyle: 'banner', badge: 'مجاني' },

    // 10 LUXURY PREMIUM THEMES (500 EGP ONE-TIME EACH)
    { id: 'noir-atelier', name: 'نوار أتيليه', en: 'Noir Atelier', tier: 'premium', price: 500, niche: 'أزياء فاخرة وملابس', layout: 'editorial', bg: '#0A0A0C', surface: '#141418', text: '#F5F2EB', muted: '#A39E93', accent: '#C8A96A', accent2: '#E5D3B3', radius: '4px', font: 'Cairo', heroStyle: 'editorial', badge: 'فخم • 500 ج.م' },
    { id: 'oud-royal', name: 'عود رويال', en: 'Oud Royal', tier: 'premium', price: 500, niche: 'عطور وبخور وهدايا ملكية', layout: 'luxury', bg: '#140B0E', surface: '#211217', text: '#FDF6EC', muted: '#C9B2A6', accent: '#D4AF37', accent2: '#991B1B', radius: '16px', font: 'Cairo', heroStyle: 'royal', badge: 'فخم • 500 ج.م' },
    { id: 'cyber-pulse', name: 'سايبر بالس', en: 'Cyber Pulse', tier: 'premium', price: 500, niche: 'جيمينج وإكسسوارات تقنية', layout: 'glass', bg: '#060813', surface: '#0F152B', text: '#F0F9FF', muted: '#7DD3FC', accent: '#00E5FF', accent2: '#A855F7', radius: '18px', font: 'Cairo', heroStyle: 'neon', badge: 'فخم • 500 ج.م' },
    { id: 'silk-bloom', name: 'سيلك بلوم', en: 'Silk Bloom', tier: 'premium', price: 500, niche: 'مستحضرات تجميل وعناية', layout: 'soft', bg: '#FDF8F6', surface: '#FFFFFF', text: '#2D1E1E', muted: '#8C6D6D', accent: '#BE5A6A', accent2: '#E8B4BC', radius: '22px', font: 'Cairo', heroStyle: 'soft', badge: 'فخم • 500 ج.م' },
    { id: 'urban-drop', name: 'أوربان دروب', en: 'Urban Drop', tier: 'premium', price: 500, niche: 'ستريت وير وسنيكرز', layout: 'bold', bg: '#111111', surface: '#1B1B1B', text: '#FFFFFF', muted: '#A1A1AA', accent: '#FF3B30', accent2: '#FACC15', radius: '2px', font: 'Cairo', heroStyle: 'street', badge: 'فخم • 500 ج.م' },
    { id: 'bazaar-mega', name: 'بازار ميجا', en: 'Bazaar Mega', tier: 'premium', price: 500, niche: 'متجر كبير بمستوى أمازون ونون', layout: 'mega', bg: '#0E131B', surface: '#161E2B', text: '#F8FAFC', muted: '#94A3B8', accent: '#F59E0B', accent2: '#10B981', radius: '12px', font: 'Cairo', heroStyle: 'mega', badge: 'فخم • 500 ج.م' },
    { id: 'velvet-home', name: 'فيلفيت هوم', en: 'Velvet Home', tier: 'premium', price: 500, niche: 'أثاث وديكور منزلي', layout: 'wide', bg: '#F7F4EE', surface: '#FFFFFF', text: '#1F2421', muted: '#6B705C', accent: '#3A5A40', accent2: '#A3B18A', radius: '14px', font: 'Cairo', heroStyle: 'editorial', badge: 'فخم • 500 ج.م' },
    { id: 'gold-vault', name: 'جولد فولت', en: 'Gold Vault', tier: 'premium', price: 500, niche: 'ذهب وساعات ومجوهرات', layout: 'luxury', bg: '#08090B', surface: '#121418', text: '#FAF8F5', muted: '#9CA3AF', accent: '#EAB308', accent2: '#FDE047', radius: '8px', font: 'Cairo', heroStyle: 'royal', badge: 'فخم • 500 ج.م' },
    { id: 'fresh-mart', name: 'فريش مارت', en: 'Fresh Mart', tier: 'premium', price: 500, niche: 'سوبر ماركت وأغذية وأورجانيك', layout: 'compact', bg: '#F2FBF5', surface: '#FFFFFF', text: '#0F291E', muted: '#4D7C68', accent: '#16A34A', accent2: '#F97316', radius: '16px', font: 'Cairo', heroStyle: 'mega', badge: 'فخم • 500 ج.م' },
    { id: 'craft-minimal', name: 'كرافت مينيمال', en: 'Craft Minimal', tier: 'premium', price: 500, niche: 'هاند ميد وهدايا فنية', layout: 'soft', bg: '#FAF9F6', surface: '#FFFFFF', text: '#1C1917', muted: '#78716C', accent: '#B45309', accent2: '#D97706', radius: '18px', font: 'Cairo', heroStyle: 'split', badge: 'فخم • 500 ج.م' }
  ];

  const SHIPPING_PARTNERS = [
    { id: 'sekka', name: 'سكة للشحن السريع (Sekka)', badge: 'الأرخص والأسرع • ربط مباشر', baseFee: 35, eta: 'خلال 24 ساعة', apiUrl: 'https://sekka-eg.vercel.app/api/orders', highlight: true, desc: 'شريك الشحن الحصري — أرخص 30% من شركات الشحن التقليدية مع إصدار بوليصة AWB فورية وتتبع حي.' },
    { id: 'bosta', name: 'بوسطة (Bosta)', badge: 'ربط API مباشر', baseFee: 55, eta: '24 – 48 ساعة', apiUrl: 'https://app.bosta.co/api/v2/deliveries', highlight: false, desc: 'تغطية كل محافظات مصر وتحصيل COD مباشر لحساب التاجر.' },
    { id: 'aramex', name: 'أرامكس (Aramex)', badge: 'مصر والخليج', baseFee: 75, eta: '1 – 3 أيام', apiUrl: 'https://ws.aramex.net/ShippingAPI.V2', highlight: false, desc: 'شحن محلي ودولي للسعودية والإمارات والكويت.' },
    { id: 'mylerz', name: 'مايلرز (Mylerz)', badge: 'شحن نفس اليوم', baseFee: 50, eta: 'نفس اليوم / 24 ساعة', apiUrl: 'https://integration.mylerz.net/api', highlight: false, desc: 'ممتاز لبراندات الملابس والمرتجعات السريعة.' },
    { id: 'jt', name: 'J&T Express', badge: 'اقتصادي', baseFee: 48, eta: '24 – 72 ساعة', apiUrl: 'https://openapi.jtjms-eg.com', highlight: false, desc: 'أسعار اقتصادية للأوردرات الكبيرة.' }
  ];

  const WHOLESALE_CATALOG = [
    { id: 'wh1', name: 'ساعة ذكية Ultra Pro 2026 AMOLED', cat: 'إلكترونيات', wholesalePrice: 680, suggestedPrice: 1150, stock: 120, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', supplier: 'مصنع النيل للتقنية' },
    { id: 'wh2', name: 'عطر عود ملكي فاخر 100ml', cat: 'عطور', wholesalePrice: 320, suggestedPrice: 650, stock: 85, img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80', supplier: 'دار العطور الشرقية' },
    { id: 'wh3', name: 'هودي أوفرسايز قطن ميلتون ثقيل', cat: 'ملابس', wholesalePrice: 290, suggestedPrice: 590, stock: 200, img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80', supplier: 'مصنع المحلة للملابس' },
    { id: 'wh4', name: 'سماعة بلوتوث ANC عزل ضوضاء', cat: 'إلكترونيات', wholesalePrice: 410, suggestedPrice: 790, stock: 150, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', supplier: 'تكنو جملة مصر' },
    { id: 'wh5', name: 'شنطة لابتوب جلد طبيعي ضد الماء', cat: 'إكسسوارات', wholesalePrice: 450, suggestedPrice: 890, stock: 64, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', supplier: 'ورشة الجلود المصرية' },
    { id: 'wh6', name: 'سيروم فيتامين C أصلي للعناية بالبشرة', cat: 'تجميل', wholesalePrice: 190, suggestedPrice: 420, stock: 180, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80', supplier: 'كوزمو فارما جملة' }
  ];

  const GOVS = [
    { name: 'القاهرة والجيزة', fee: 35 },
    { name: 'الإسكندرية والدلتا', fee: 45 },
    { name: 'مدن القناة', fee: 50 },
    { name: 'الصعيد والبحر الأحمر', fee: 65 }
  ];

  function defaultState() {
    return {
      platformOwnerBalance: 4820,
      platformStats: { totalGmv: 642500, totalOrders: 814, proRevenue: 6000, themeRevenue: 3500, dfyRevenue: 3900 },
      paymobConfig: { mode: 'sandbox', publicKey: '', integrationId: '', iframeId: '', sekkaApiKey: 'SKK-LIVE-KARTO-DEMO' },
      affiliates: [
        {
          code: 'MEDIAMAX',
          name: 'أحمد طارق (Media Buyer)',
          email: 'ahmed@mediamax.eg',
          method: 'InstaPay',
          payoutAccount: 'ahmed.media@instapay',
          clicks: 342,
          signups: 14,
          referredGmv: 285000,
          earnedBalance: 570,
          withdrawnTotal: 1200,
          history: [
            { date: '2026-12-18', desc: '20% من عمولة 1% — متجر أتيليه كايرو (أوردر #1041)', amount: 4.8 },
            { date: '2026-12-19', desc: '20% من اشتراك Pro — متجر سمارت زون', amount: 200 }
          ]
        }
      ],
      stores: [
        {
          slug: 'cairo-style',
          name: 'كايرو ستايل',
          tagline: 'أزياء وإكسسوارات فاخرة بتوصيل سريع لكل مصر',
          ownerName: 'كريم محمود',
          ownerEmail: 'karim@cairostyle.eg',
          plan: 'free', // 'free' (1% fee) | 'pro' (1000 EGP/mo, 0% fee)
          status: 'active',
          referredBy: 'MEDIAMAX',
          walletBalance: 250, // Prepaid EGP for 1% deductions
          salesBalance: 1450, // Online card sales available to withdraw
          aiCredits: 25,
          whatsappAddon: true,
          foxPosSyncKey: 'FOX-POS-SYNC-8841',
          themeId: 'noir-atelier',
          ownedThemes: ['classic-clean', 'dark-modern', 'express-cod', 'noir-atelier', 'bazaar-mega'],
          customAccent: '#C8A96A',
          logoEmoji: '◆',
          heroTitle: 'تشكيلة الشتاء الفاخرة 2026',
          heroSub: 'خامات عالمية، شحن خلال 24 ساعة مع سكة، واستبدال مجاني.',
          shippingProvider: 'sekka',
          shippingApiKeys: { sekka: 'SKK-MERCHANT-901', bosta: '', aramex: '', mylerz: '' },
          pixels: { meta: '124908123456', tiktok: '', ga4: '' },
          products: [
            { id: 'p1', name: 'جاكيت صوف إيطالي فاخر', cat: 'ملابس', price: 1450, oldPrice: 1850, stock: 24, variants: ['M', 'L', 'XL'], colors: ['أسود', 'كحلي', 'جملي'], img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', desc: 'جاكيت شتوي بخامة صوف مستورد وتبطين حراري مريح جداً.' },
            { id: 'p2', name: 'ساعة كرونوغراف ستانلس أسود', cat: 'ساعات', price: 1200, oldPrice: 1550, stock: 15, variants: ['42mm', '44mm'], colors: ['أسود ذهبي', 'فضي'], img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80', desc: 'مقاومة للماء مع ضمان سنة وعلبة هدايا فخمة.' },
            { id: 'p3', name: 'عطر عود نوار 100ml', cat: 'عطور', price: 780, oldPrice: 950, stock: 40, variants: ['100ml', '50ml'], colors: ['أصلي'], img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80', desc: 'ثبات يدوم 24 ساعة بمزيج العود والعنبر والفانيليا.' },
            { id: 'p4', name: 'سنيكرز جلد طبيعي مريح', cat: 'أحذية', price: 980, oldPrice: 1250, stock: 18, variants: ['41', '42', '43', '44'], colors: ['أبيض', 'أسود'], img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc: 'نعل طبي مريح للمشي الطويل وخامة جلد طبيعي 100%.' }
          ],
          coupons: [
            { code: 'WELCOME10', type: 'percent', value: 10, minOrder: 500, used: 12, maxUses: 100, active: true },
            { code: 'SAVE100', type: 'fixed', value: 100, minOrder: 1000, used: 4, maxUses: 50, active: true }
          ],
          staff: [
            { id: 'st1', name: 'سارة علي', email: 'sara@cairostyle.eg', role: 'orders', roleLabel: 'كول سنتر وتأكيد طلبات', perms: ['orders', 'abandoned'], active: true },
            { id: 'st2', name: 'محمود حسن', email: 'mahmoud@cairostyle.eg', role: 'inventory', roleLabel: 'مسؤول مخزون وشحن', perms: ['products', 'shipping', 'orders'], active: true }
          ],
          abandonedCarts: [
            { id: 'ab1', customer: 'يوسف طارق', phone: '01099887766', items: 'جاكيت صوف إيطالي × 1', total: 1450, date: 'منذ ساعتين', recovered: false }
          ],
          orders: [
            { id: 'KRT-1041', date: '2026-12-19 14:12', customer: 'محمد سعيد', phone: '01122334455', gov: 'القاهرة والجيزة', address: 'المعادي - شارع 9', items: [{ name: 'جاكيت صوف إيطالي فاخر', qty: 1, price: 1450, variant: 'L' }], subtotal: 1450, discount: 0, shippingFee: 35, total: 1485, paymentMethod: 'COD', status: 'مؤكد', shippingPartner: 'sekka', awb: 'SKK-882910', platformFee: 14.85, affiliateShare: 2.97, ownerShare: 11.88 }
          ],
          auditLog: [
            { time: '14:15', user: 'سارة علي (كول سنتر)', action: 'تأكيد الأوردر KRT-1041 وإصدار بوليصة سكة SKK-882910' }
          ]
        }
      ],
      walletRequests: [],
      withdrawalRequests: [],
      dfyRequests: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const st = defaultState();
    saveState(st);
    return st;
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
    syncToCloud(st);
  }

  // Non-blocking Firestore REST sync so cross-device demo works at 0 EGP/mo
  function syncToCloud(st) {
    try {
      const payload = { fields: { json: { stringValue: JSON.stringify(st).slice(0, 900000) }, updatedAt: { stringValue: new Date().toISOString() } } };
      fetch(`${FB}/karto_state/main`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
    } catch (_) {}
  }

  async function pullFromCloud() {
    try {
      const res = await fetch(`${FB}/karto_state/main`);
      if (!res.ok) return loadState();
      const doc = await res.json();
      if (doc && doc.fields && doc.fields.json && doc.fields.json.stringValue) {
        const remote = JSON.parse(doc.fields.json.stringValue);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
        return remote;
      }
    } catch (_) {}
    return loadState();
  }

  function getTheme(id) {
    return THEMES.find(t => t.id === id) || THEMES[0];
  }

  function getShippingPartner(id) {
    return SHIPPING_PARTNERS.find(s => s.id === id) || SHIPPING_PARTNERS[0];
  }

  // Capture ?ref=CODE on any landing visit and increment click counter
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

  // Core order placement with automatic 1% wallet deduction & 20% Affiliate / 80% Owner split!
  function placeOrder(storeSlug, orderData) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    if (!store) return { ok: false, error: 'المتجر غير موجود' };
    if (store.status !== 'active') return { ok: false, error: 'هذا المتجر متوقف مؤقتاً' };

    const isPro = store.plan === 'pro';
    const platformFee = isPro ? 0 : +(orderData.total * 0.01).toFixed(2); // Exact 1% on Free plan!
    if (!isPro && store.walletBalance < platformFee) {
      return { ok: false, error: 'رصيد محفظة التاجر غير كافٍ لاستقبال طلبات جديدة (يرجى شحن المحفظة).' };
    }

    let affiliateShare = 0;
    let ownerShare = platformFee;
    if (platformFee > 0) {
      store.walletBalance = +(store.walletBalance - platformFee).toFixed(2);
      if (store.referredBy) {
        const aff = st.affiliates.find(a => a.code === store.referredBy);
        if (aff) {
          affiliateShare = +(platformFee * 0.20).toFixed(2); // Exact 20% of the 1% fee!
          ownerShare = +(platformFee - affiliateShare).toFixed(2); // Remaining 80% to Platform Owner!
          aff.earnedBalance = +(aff.earnedBalance + affiliateShare).toFixed(2);
          aff.referredGmv = +(aff.referredGmv + orderData.total).toFixed(2);
          aff.history.unshift({
            date: new Date().toISOString().slice(0, 10),
            desc: `20% تلقائي من عمولة 1% — متجر ${store.name} (أوردر ${orderData.total} ج.م)`,
            amount: affiliateShare
          });
        }
      }
      st.platformOwnerBalance = +(st.platformOwnerBalance + ownerShare).toFixed(2);
    }

    if (orderData.paymentMethod !== 'COD') {
      store.salesBalance = +(store.salesBalance + orderData.total).toFixed(2);
    }

    // Deduct stock
    (orderData.items || []).forEach(it => {
      const p = store.products.find(x => x.id === it.id);
      if (p) p.stock = Math.max(0, p.stock - (it.qty || 1));
    });

    // Coupon usage increment
    if (orderData.couponCode) {
      const c = store.coupons.find(x => x.code.toUpperCase() === orderData.couponCode.toUpperCase());
      if (c) c.used = (c.used || 0) + 1;
    }

    const orderId = 'KRT-' + (1042 + store.orders.length + Math.floor(Math.random() * 50));
    const awbPrefix = (orderData.shippingPartner === 'sekka') ? 'SKK-' : 'SHP-';
    const order = {
      id: orderId,
      date: new Date().toLocaleString('ar-EG'),
      ...orderData,
      status: 'جديد',
      awb: awbPrefix + Math.floor(100000 + Math.random() * 900000),
      platformFee,
      affiliateShare,
      ownerShare
    };
    store.orders.unshift(order);
    st.platformStats.totalOrders += 1;
    st.platformStats.totalGmv = +(st.platformStats.totalGmv + orderData.total).toFixed(2);
    saveState(st);
    return { ok: true, order };
  }

  // Upgrade to Pro (1,000 EGP/mo) with automatic 20% (200 EGP) to Affiliate!
  function upgradeStoreToPro(storeSlug) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    if (!store) return { ok: false, error: 'المتجر غير موجود' };
    if (store.walletBalance < 1000) return { ok: false, error: 'رصيد المحفظة أقل من 1,000 ج.م — اشحن محفظتك أولاً.' };
    store.walletBalance = +(store.walletBalance - 1000).toFixed(2);
    store.plan = 'pro';
    let affCut = 0;
    if (store.referredBy) {
      const aff = st.affiliates.find(a => a.code === store.referredBy);
      if (aff) {
        affCut = 200; // 20% of 1,000 EGP
        aff.earnedBalance = +(aff.earnedBalance + affCut).toFixed(2);
        aff.history.unshift({ date: new Date().toISOString().slice(0, 10), desc: `20% من اشتراك باقة برو — متجر ${store.name}`, amount: affCut });
      }
    }
    st.platformOwnerBalance = +(st.platformOwnerBalance + (1000 - affCut)).toFixed(2);
    st.platformStats.proRevenue += 1000;
    store.auditLog.unshift({ time: new Date().toTimeString().slice(0, 5), user: store.ownerName, action: 'ترقية المتجر لباقة Pro (1,000 ج.م/شهر — 0% عمولة أوردرات)' });
    saveState(st);
    return { ok: true };
  }

  // Buy a Luxury Theme (500 EGP one-time)
  function buyTheme(storeSlug, themeId) {
    const st = loadState();
    const store = st.stores.find(s => s.slug === storeSlug);
    const th = getTheme(themeId);
    if (!store || !th) return { ok: false, error: 'بيانات غير صحيحة' };
    if (store.ownedThemes.includes(themeId) || th.price === 0) {
      store.themeId = themeId;
      store.customAccent = th.accent;
      saveState(st);
      return { ok: true, alreadyOwned: true };
    }
    if (store.walletBalance < th.price) return { ok: false, error: `رصيد المحفظة غير كافٍ (سعر الثيم ${th.price} ج.م — اشحن المحفظة أولاً).` };
    store.walletBalance = +(store.walletBalance - th.price).toFixed(2);
    store.ownedThemes.push(themeId);
    store.themeId = themeId;
    store.customAccent = th.accent;
    st.platformOwnerBalance = +(st.platformOwnerBalance + th.price).toFixed(2);
    st.platformStats.themeRevenue += th.price;
    store.auditLog.unshift({ time: new Date().toTimeString().slice(0, 5), user: store.ownerName, action: `شراء وتفعيل ثيم فخم: ${th.name} (${th.price} ج.م)` });
    saveState(st);
    return { ok: true };
  }

  global.KARTO = {
    THEMES, SHIPPING_PARTNERS, WHOLESALE_CATALOG, GOVS,
    loadState, saveState, pullFromCloud, getTheme, getShippingPartner,
    trackAffiliateVisit, placeOrder, upgradeStoreToPro, buyTheme
  };
})(window);
