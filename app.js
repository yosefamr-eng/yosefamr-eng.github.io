(function () {
  "use strict";

  var CATALOG = Array.isArray(window.SYSTEMS_CATALOG) ? window.SYSTEMS_CATALOG : [];

  var FX = {
    USD: { rate: 1, sym: "$", after: false },
    AED: { rate: 3.67, sym: " AED", after: true },
    GBP: { rate: 0.79, sym: "£", after: false },
    SAR: { rate: 3.75, sym: " SAR", after: true }
  };

  var I18N = {
    en: {
      ribbon: "🔥 Founding Case-Study Offer: Test any workflow on sample data in 48 hours — Pay ONLY after live verification (20% Off, 3 slots open)",
      ribbonBtn: "Claim Pilot Slot →",
      cmdk: "Quick Find",
      bookNav: "🚀 Book 48h Pilot",
      eyebrow: "Fault-Tolerant B2B Automation Engineering • UK • EU • UAE • KSA",
      heroTitle: '40 Turnkey <span class="grad-text">AI & Make.com Systems</span> Deployed on Your Stack in 48 Hours',
      heroSub: "Stop gambling on fragile Zaps or 6-week custom agency scopes. Every workflow below is pre-engineered with idempotent Data Store deduplication, BasicResume API fallbacks, and live audit ledgers—testable right inside your browser.",
      ctaBrowse: "Explore All 40 Workflows ↓",
      ctaPilot: "🟢 Claim 20% Case-Study Pilot",
      ctaPartner: "🤝 20% Agency Partner Calculator",
      kpi1: "Validated Make.com & n8n Systems",
      kpi2: "B2B Verticals Covered",
      kpi3: "Sandbox Proof Before You Pay",
      kpi4: "Silent Data Loss (BasicResume Guard)",
      calcTitle: "Calculate Your Exact ROI — Or Your 20% Agency Partner Earnings",
      calcSub: "Transparent fixed setup pricing with zero upfront risk for end-clients and instant 20% revenue share for agencies.",
      pilotTag: "End-Client Track • 20% Off Founding Case-Study",
      pilotHeading: "📈 Live B2B Time & Cost Savings Calculator",
      pilotDesc: "Slide your monthly volume to see how fast a single workflow pays back its 20%-discounted pilot setup.",
      roiL1: "Monthly Transactions / Leads / Invoices",
      roiL2: "Manual Minutes Saved per Item",
      roiL3: "Team Hourly Cost",
      roiOutHrs: "Saved / Month",
      roiOutMo: "Monthly Value",
      roiOutDays: "Payback Speed",
      btnPilotDrawer: "🚀 Request 48-Hour Risk-Free Pilot",
      partnerTag: "For HubSpot, Xero, Shopify & Marketing Agencies",
      partnerHeading: "🤝 20% Agency Partner & White-Label Margin",
      partnerDesc: "Refer clients for an instant 20% cash payout—or buy at 20% wholesale discount and resell under your own agency brand.",
      agL1: "Client Deployments per Quarter",
      agL2: "Average System Value",
      agL3: "White-Label Agency Markup (Optional)",
      agOutRef: "20% Direct Referral",
      agOutWl: "White-Label Profit",
      agOutSla: "Turnkey Delivery",
      btnPartnerDrawer: "🤝 Lock In 20% Agency Partner Rate",
      tlTitle: "How Your 48-Hour Zero-Risk Pilot Works",
      tlSub: "You keep 100% ownership of your Make.com / n8n workspace and API keys—and settle only after seeing real results.",
      catTitle: "Interactive 40-System Architecture & Live Simulation Catalog",
      catSub: "Click any system to inspect its visual node pipeline, run a live test payload simulation, or export a 1-page PDF scope.",
      searchPh: "Search 40 systems, Quote-to-Cash, Odoo, MSP, Xero, HubSpot...",
      allCat: "All Systems",
      allTools: "All Tools",
      pilotNote: "20% Off Case-Study Pilot",
      partnerPayout: "20% Partner Fee:",
      inspectBtn: "⚡ Inspect & Simulate",
      addBundle: "+ Bundle",
      inBundle: "✓ Bundled",
      compTitle: "Why Fragile Freelancer Zaps Break — vs. Fault-Tolerant Engineering",
      compSub: "Built with production software engineering standards so a single API hiccup never freezes your billing or sales desk.",
      faqTitle: "Frequently Asked Questions (Clients & Agency Partners)",
      timeline: [
        { hr: "Hour 0 – 6", t: "1. Sample Payload & Stack Check", d: "Share 3–5 anonymized sample rows/invoices and connect a sandbox webhook—zero production disruption." },
        { hr: "Hour 6 – 24", t: "2. Blueprint Customization", d: "I configure the pre-built Make.com / n8n modules, Data Store dedup keys, and BasicResume error shields." },
        { hr: "Hour 24 – 36", t: "3. Live Proof Walkthrough", d: "Watch your actual sample cases route cleanly into your CRM, Xero/Sheets ledger, and Slack channels." },
        { hr: "Hour 36 – 48", t: "4. Production Go-Live & Handover", d: "You settle the 20%-discounted Case-Study invoice only once verified live—backed by 14-day hypercare." }
      ],
      compRows: [
        ["Engineering Layer", "Typical Freelancer Zap / Script", "Yosef Amr Fault-Tolerant Architecture"],
        ["Duplicate Webhook Retries", "❌ Creates duplicate invoices & double emails", "✅ Idempotent Data Store key check blocks duplicates"],
        ["OpenAI / External API Timeout (502)", "❌ Entire scenario crashes & drops customer data", "✅ BasicResume + ifempty() fallback keeps pipeline alive"],
        ["Audit & CFO Traceability", "❌ Black-box execution logs that expire", "✅ Store-First timestamped Google Sheets / ERP ledger"],
        ["Turnaround & Pricing Risk", "❌ Weeks of hourly billing & scope creep", "✅ Fixed 48h turnkey setup — pay after live proof"]
      ],
      faqs: [
        { q: "Do I pay anything upfront for the 48-Hour Case-Study Pilot?", a: "Zero upfront payment for approved B2B companies. We run the workflow against 3–5 anonymized sample records first; you settle the 20%-discounted setup fee only once you verify it working." },
        { q: "Where does the automation run, and who owns the credentials?", a: "100% inside YOUR own Make.com or n8n account. Your API keys, Xero/HubSpot tokens, and customer data never leave your infrastructure, and you keep full ownership forever." },
        { q: "How does the 20% Agency Partner / White-Label track work?", a: "Two flexible options: (1) Introduce a client and receive a 20% cash commission on settlement, or (2) Get a flat 20% wholesale partner discount and bill your client directly under your agency's brand while I deliver behind the scenes under NDA." },
        { q: "Why aren't raw .blueprint.json files downloadable publicly?", a: "To protect proprietary prompt engineering and client IP. You can test the live node simulation right here in the browser, and full native .blueprint.json files + CSV templates are handed over into your workspace upon deployment." },
        { q: "Can you customize any of the 40 workflows to our exact ERP or CRM?", a: "Yes—every blueprint is modular. Whether you use Xero, QuickBooks, Zoho, Odoo, HubSpot, Pipedrive, Salesforce, Shopify, HaloPSA, or custom REST webhooks, the trigger and ledger nodes swap cleanly within the 48h sprint." }
      ]
    },
    ar: {
      ribbon: "🔥 عرض أول 3 شركات (Case-Study Pilot): جرّب أي سيستم على بياناتك خلال 48 ساعة — وادفع فقط بعد التأكد من تشغيله فعلياً (خصم 20%)",
      ribbonBtn: "احجز تجربة الـ 48 ساعة ←",
      cmdk: "بحث سريع",
      bookNav: "🚀 احجز تجربة 48 ساعة",
      eyebrow: "هندسة أنظمة أوتوميشن للشركات بدون أخطاء • الإمارات • السعودية • بريطانيا • أوروبا",
      heroTitle: '40 سيستم أوتوميشن <span class="grad-text">بالـ AI و Make.com</span> جاهزين للتشغيل في شركتك خلال 48 ساعة',
      heroSub: "بدل الانتظار شهور أو الاعتماد على سيناريوهات بدائية بتقع عند أول عطل، كل الأنظمة هنا مبنية مسبقاً بحماية منع التكرار (Data Store) ودرع BasicResume وسجلات مراجعة لحظية — وتقدر تحاكي تشغيلها دلوقتي قدام عينك.",
      ctaBrowse: "استكشف الـ 40 سيستم بالكامل ↓",
      ctaPilot: "🟢 احصل على خصم 20% + تجربة قبل الدفع",
      ctaPartner: "🤝 حاسبة عمولة الـ 20% للوكالات",
      kpi1: "سيستم Make.com و n8n مفحوص وجاهز",
      kpi2: "قطاع أعمال مغطى بالكامل",
      kpi3: "تجربة عملية قبل سداد أي مبلغ",
      kpi4: "نسبة ضياع البيانات (حماية BasicResume)",
      calcTitle: "احسب التوفير الشهري لشركتك — أو أرباح وكالتك بنظام الـ 20%",
      calcSub: "تسعير ثابت وواضح بدون أي مخاطرة مسبقة للشركات، وعمولة فورية 20% أو White-Label للوكالات.",
      pilotTag: "مسار الشركات المباشر • خصم 20% مقابل تقييم Case-Study",
      pilotHeading: "📈 حاسبة توفير الساعات والتكلفة الشهرية",
      pilotDesc: "حرّك المؤشر حسب حجم العمليات الشهرية لتعرف خلال كام يوم يسترد السيستم تكلفته بالكامل.",
      roiL1: "عدد العمليات / الفواتير / العملاء شهرياً",
      roiL2: "الدقائق اليدوية الموفرة لكل عملية",
      roiL3: "تكلفة ساعة العمل للفريق",
      roiOutHrs: "ساعات موفرة / شهر",
      roiOutMo: "قيمة التوفير الشهري",
      roiOutDays: "فترة استرداد التكلفة",
      btnPilotDrawer: "🚀 اطلب تجربة الـ 48 ساعة بدون مقدم",
      partnerTag: "لوكالات التسويق و HubSpot و Xero و Shopify",
      partnerHeading: "🤝 حاسبة أرباح شراكة الوكالات (20% عمولة أو White-Label)",
      partnerDesc: "رشّح عملاءك واستلم 20% عمولة فورية، أو احصل على خصم شريك 20% وبِع الأنظمة باسم وكالتك مع تنفيذ كامل خلال 48 ساعة.",
      agL1: "عدد المشاريع المنفذة كل ربع سنة",
      agL2: "متوسط قيمة السيستم الواحد",
      agL3: "هامش ربح الوكالة الإضافي (White-Label)",
      agOutRef: "عمولة إحالة مباشرة 20%",
      agOutWl: "صافي ربح White-Label",
      agOutSla: "سرعة التسليم",
      btnPartnerDrawer: "🤝 انضم لبرنامج شركاء الـ 20%",
      tlTitle: "إزاي بتمشي تجربة الـ 48 ساعة بدون أي مخاطرة؟",
      tlSub: "السيستم بيتبني بالكامل داخل حسابك الخاص وتحت ملكيتك 100% — ومبتدفعش غير بعد ما تشوفه شغال فعلياً.",
      catTitle: "كتالوج الـ 40 سيستم التفاعلي ومحاكي التشغيل الحي",
      catSub: "اضغط على أي سيستم لمشاهدة مخطط الـ Nodes، تشغيل محاكاة حية للبيانات، أو استخراج عرض فني ومالي PDF في ثانية.",
      searchPh: "ابحث في الـ 40 سيستم، HubSpot، Odoo، MSP، Xero، العقارات، الجمارك...",
      allCat: "كل الأنظمة",
      allTools: "كل الأدوات",
      pilotNote: "سعر تجربة الـ Case-Study (-20%)",
      partnerPayout: "عمولة الشريك 20%:",
      inspectBtn: "⚡ فحص وتشغيل المحاكاة",
      addBundle: "+ ضم للباقة",
      inBundle: "✓ مضاف للباقة",
      compTitle: "ليه السيناريوهات العادية بتقع — مقابل الهندسة المحمية ضد الأعطال؟",
      compSub: "كل سيستم مبني بمعايير هندسة البرمجيات عشان أي بطء في API خارجي ميوقفش حساباتك أو مبيعاتك أبداً.",
      faqTitle: "الأسئلة الشائعة للشركات والوكالات الشريكة",
      timeline: [
        { hr: "ساعة 0 – 6", t: "1. استلام عينة تجريبية بسيطة", d: "تبعت 3–5 أمثلة بيانات تجريبية بدون أي تأثير على أنظمتك الحالية." },
        { hr: "ساعة 6 – 24", t: "2. تهيئة السيستم وقواعد الحماية", d: "ربط الموديولات وتفعيل منع التكرار Data Store وحماية BasicResume." },
        { hr: "ساعة 24 – 36", t: "3. عرض حي بالبيانات الحقيقية", d: "تشوف البيانات بتتحلل وتترحل للشيت والـ CRM و Slack قدام عينك." },
        { hr: "ساعة 36 – 48", t: "4. التسليم النهائي وضمان 14 يوم", d: "سداد قيمة التأسيس المخفضة 20% فقط بعد استلام السيستم شغال بالكامل." }
      ],
      compRows: [
        ["معيار المقارنة", "سيناريوهات الفريلانسرز التقليدية", "هندسة الأنظمة المحمية (Yosef Amr)"],
        ["تكرار إرسال الـ Webhook", "❌ تكرار الفواتير وإرسال الإيميل مرتين للعميل", "✅ فحص Data Store يمنع أي تكرار نهائياً"],
        ["توقف مؤقت في OpenAI أو API خارجي", "❌ انهيار السيناريو بالكامل وضياع بيانات العميل", "✅ مسار BasicResume الاحتياطي يكمل العملية بأمان"],
        ["سجل المراجعة للمدير المالي CFO", "❌ بدون سجل واضح بعد انتهاء صلاحية اللوج", "✅ تسجيل Store-First فوري بكل التوقيتات والقيم"],
        ["المخاطرة والوقت", "❌ أسابيع انتظار وتكلفة مفتوحة بالساعة", "✅ تسليم خلال 48 ساعة والدفع بعد التجربة الحية"]
      ],
      faqs: [
        { q: "هل بدفع أي مقدم قبل تجربة الـ 48 ساعة؟", a: "لا يوجد أي دفعة مقدمة للشركات الجادة؛ بنجرب السيستم على عينة بيانات تجريبية أولاً، وبتدفع السعر المخفض 20% فقط بعد التأكد من نجاحه." },
        { q: "فين بيشتغل السيستم ومين بيملك الحسابات والبيانات؟", a: "السيستم بيشتغل 100% داخل حساب شركتك على Make.com أو n8n، وكل مفاتيح الـ API والبيانات تحت ملكيتك الكاملة." },
        { q: "إزاي بيشتغل نظام الـ 20% للوكالات؟", a: "تقدر تختار إما عمولة إحالة كاش 20% فور إتمام الصفقة، أو خصم شريك 20% وتبيع السيستم باسم وكالتك لعميلك بالسعر اللي تحدده وإحنا ننفذ بالكامل في الخلفية." },
        { q: "هل ينفع تعديل أي سيستم من الـ 40 ليناسب برنامج المحاسبة أو الـ CRM عندنا؟", a: "أكيد — كل الأنظمة معيارية ونقدر نربطها بـ Xero أو QuickBooks أو Odoo أو Zoho أو HubSpot أو Pipedrive أو Shopify أو HaloPSA خلال نفس الـ 48 ساعة." }
      ]
    }
  };

  var state = {
    lang: localStorage.getItem("ya_lang") || "en",
    theme: localStorage.getItem("ya_theme") || "dark",
    currency: localStorage.getItem("ya_curr") || "USD",
    cat: "all",
    tool: "all",
    region: "all",
    query: "",
    sort: "featured",
    bundle: [],
    matcherTools: ["Xero", "Slack"],
    quizOpen: false,
    activeSysId: null,
    activeModalTab: "graph",
    wlEnabled: false,
    wlAgencyName: "",
    wlMarkupPct: 30,
    slaTier: "none",
    simOutage: false,
    customPayloads: {},
    activeContactSubj: "",
    simTimer: null
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtMoney(usd) {
    var cfg = FX[state.currency] || FX.USD;
    var val = Math.round(Number(usd || 0) * cfg.rate);
    var numStr = val.toLocaleString("en-US");
    return cfg.after ? numStr + cfg.sym : cfg.sym + numStr;
  }

  function getSlaTierInfo(tier) {
    if (tier === "pro") {
      return {
        key: "pro",
        usd: 250,
        partnerUsd: 50,
        en: "Managed API Watch & Monthly Tuning (4h Response SLA)",
        ar: "باقة المتابعة الشهرية وصيانة الـ APIs (استجابة خلال 4 ساعات)"
      };
    }
    if (tier === "enterprise") {
      return {
        key: "enterprise",
        usd: 500,
        partnerUsd: 100,
        en: "24/7 Mission-Critical SLA & Unlimited Minor Tweaks (1h Response)",
        ar: "باقة الطوارئ الحرجة 24/7 وتعديلات شهرية مفتوحة (استجابة خلال ساعة)"
      };
    }
    return {
      key: "none",
      usd: 0,
      partnerUsd: 0,
      en: "14-Day Free Hypercare Included (Self-Managed Thereafter)",
      ar: "شامل 14 يوم ضمان ومتابعة مجانية بعد الإطلاق (إدارة ذاتية بعدها)"
    };
  }

  function t(key) {
    var pack = I18N[state.lang] || I18N.en;
    return pack[key] !== undefined ? pack[key] : I18N.en[key];
  }


  function matchRegion(item, reg) {
    if (!reg || reg === "all") return true;
    var blob = (item.id + " " + item.name_en + " " + item.summary_en + " " + item.industry_en + " " + (item.tools || []).join(" ")).toLowerCase();
    if (reg === "gcc") {
      return /fta|vat|ejari|rera|dewa|shams|det|customs|hs-code|talabat|careem|multi-currency|fx|kyc|solar|clinic|fit-out|odoo|property/.test(blob);
    }
    if (reg === "uk") {
      return /xero|hmrc|vat|fca|dscr|shopify|hubspot|stripe|msp|halopsa|riba|dunning|payroll|month-end|3-way|odoo/.test(blob);
    }
    return true;
  }

  function renderRegionPills() {
    var box = document.getElementById("region-pills");
    if (!box) return;
    var opts = state.lang === "ar"
      ? [
          { k: "all", l: "🌍 كل المناطق (UK • EU • GCC)" },
          { k: "gcc", l: "🇦🇪🇸🇦 توافق الإمارات والخليج (FTA VAT • إيجاري • جمارك • Shams)" },
          { k: "uk", l: "🇬🇧 توافق بريطانيا وأوروبا (HMRC MTD • FCA • Xero • MSP)" }
        ]
      : [
          { k: "all", l: "🌍 All Regions (UK • EU • GCC)" },
          { k: "gcc", l: "🇦🇪🇸🇦 GCC Compliance (UAE FTA VAT • Ejari • DEWA Shams • Customs)" },
          { k: "uk", l: "🇬🇧 UK & EU Compliance (HMRC MTD • FCA • Xero • MSP)" }
        ];
    box.innerHTML = opts.map(function (o) {
      return '<button type="button" class="tool-chip' + (state.region === o.k ? " active" : "") + '" data-region="' + o.k + '">' + esc(o.l) + "</button>";
    }).join("");
  }

  function showToast(msg) {
    var box = document.getElementById("toast-box");
    if (!box) return;
    box.textContent = msg;
    box.classList.add("show");
    clearTimeout(box._tid);
    box._tid = setTimeout(function () { box.classList.remove("show"); }, 2800);
  }

  function setTxt(id, val, isHtml) {
    var el = document.getElementById(id);
    if (!el) return;
    if (isHtml) el.innerHTML = val;
    else el.textContent = val;
  }

  function applyThemeAndLang() {
    var root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("lang", state.lang);
    root.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");

    setTxt("theme-btn", state.theme === "dark" ? "☀️ Light" : "🌙 Dark");
    setTxt("lang-btn", state.lang === "en" ? "🌐 عربي" : "🌐 English");

    setTxt("ribbon-text", t("ribbon"));
    setTxt("ribbon-cta-btn", t("ribbonBtn"));
    setTxt("lbl-cmdk", t("cmdk"));
    setTxt("nav-book-btn", t("bookNav"));
    setTxt("hero-eyebrow", t("eyebrow"));
    setTxt("hero-title", t("heroTitle"), true);
    setTxt("hero-sub", t("heroSub"));
    setTxt("cta-browse", t("ctaBrowse"));
    setTxt("cta-pilot", t("ctaPilot"));
    setTxt("cta-partner", t("ctaPartner"));
    setTxt("kpi-1", t("kpi1"));
    setTxt("kpi-2", t("kpi2"));
    setTxt("kpi-3", t("kpi3"));
    setTxt("kpi-4", t("kpi4"));
    setTxt("calc-sec-title", t("calcTitle"));
    setTxt("calc-sec-sub", t("calcSub"));
    setTxt("pilot-tag", t("pilotTag"));
    setTxt("pilot-heading", t("pilotHeading"));
    setTxt("pilot-desc", t("pilotDesc"));
    setTxt("roi-lbl-1", t("roiL1"));
    setTxt("roi-lbl-2", t("roiL2"));
    setTxt("roi-lbl-3", t("roiL3"));
    setTxt("roi-out-hrs-lbl", t("roiOutHrs"));
    setTxt("roi-out-mo-lbl", t("roiOutMo"));
    setTxt("roi-out-days-lbl", t("roiOutDays"));
    setTxt("btn-open-pilot-drawer", t("btnPilotDrawer"));
    setTxt("partner-tag", t("partnerTag"));
    setTxt("partner-heading", t("partnerHeading"));
    setTxt("partner-desc", t("partnerDesc"));
    setTxt("ag-lbl-1", t("agL1"));
    setTxt("ag-lbl-2", t("agL2"));
    setTxt("ag-lbl-3", t("agL3"));
    setTxt("ag-out-ref-lbl", t("agOutRef"));
    setTxt("ag-out-wl-lbl", t("agOutWl"));
    setTxt("ag-out-sla-lbl", t("agOutSla"));
    setTxt("btn-open-partner-drawer", t("btnPartnerDrawer"));
    setTxt("tl-title", t("tlTitle"));
    setTxt("tl-sub", t("tlSub"));
    setTxt("quiz-tag", state.lang === "ar" ? "🩺 تشخيص اختناقات شركتك في 30 ثانية" : "🩺 30-Second Bottleneck Diagnostic");
    setTxt("quiz-title", state.lang === "ar" ? "مش متأكد تبدأ بأي سيستم؟ شخّص أعلى أتمتة عائداً لشركتك فوراً" : "Not Sure Where to Start? Diagnose Your #1 High-ROI Workflow");
    setTxt("quiz-sub", state.lang === "ar" ? "اختر القسم، وأكبر مشكلة تشغيلية، وحجم العمليات الشهري للحصول على روشتة فورية بتكلفة الـ Pilot وفترة استردادها." : "Pick your department, #1 operational bottleneck, and monthly volume to get a custom 48h Pilot prescription & payback estimate.");
    setTxt("quiz-run-btn", state.lang === "ar" ? "⚡ رشّح أفضل سيستم لشركتي" : "⚡ Prescribe My Best System");
    var qd = document.getElementById("quiz-dept");
    if (qd) {
      var qdv = qd.value || "finance";
      qd.innerHTML = state.lang === "ar"
        ? '<option value="finance">💰 المالية والمحاسبة والضرائب</option><option value="revops">📈 المبيعات والـ CRM والوكالات</option><option value="supplychain">🚚 التجارة الإلكترونية والجمارك والمطاعم</option><option value="realestate">🏗️ العقارات والتصميم والطاقة الشمسية</option><option value="specialized">🏥 العيادات والمحاماة والمؤتمرات</option>'
        : '<option value="finance">💰 Finance, CFO &amp; Tax</option><option value="revops">📈 Sales, CRM &amp; Agencies</option><option value="supplychain">🚚 E-Commerce, Customs &amp; F&amp;B</option><option value="realestate">🏗️ Real Estate, Design &amp; Solar</option><option value="specialized">🏥 Clinics, Legal &amp; Events</option>';
      qd.value = qdv;
    }
    var qp = document.getElementById("quiz-pain");
    if (qp) {
      var qpv = qp.value || "reconcile";
      qp.innerHTML = state.lang === "ar"
        ? '<option value="reconcile">المطابقة اليدوية وأخطاء المراجعة</option><option value="speed">بطء الرد على العملاء والـ SLA</option><option value="approvals">نقص المستندات وتأخر الاعتمادات</option>'
        : '<option value="reconcile">Manual Reconciliation &amp; Audit Errors</option><option value="speed">Slow Lead / Client Response SLA</option><option value="approvals">Missing Docs, Revisions &amp; Sign-Offs</option>';
      qp.value = qpv;
    }
    var qs = document.getElementById("quiz-scale");
    if (qs) {
      var qsv = qs.value || "1.6";
      qs.innerHTML = state.lang === "ar"
        ? '<option value="1">📊 أقل من 500 عملية/شهر (فريق صغير)</option><option value="1.6">🚀 500–2,500 عملية/شهر (نمو متوسط)</option><option value="2.4">🏢 +2,500 عملية/شهر (شركة كبرى)</option>'
        : '<option value="1">📊 &lt;500 ops/mo (Lean Desk)</option><option value="1.6">🚀 500–2,500 ops/mo (Scaling Team)</option><option value="2.4">🏢 2,500+ ops/mo (Enterprise Volume)</option>';
      qs.value = qsv;
    }
    setTxt("matcher-tag", state.lang === "ar" ? "🎯 مرشّح الأنظمة الذكي في 15 ثانية" : "🎯 15-Second Stack Matcher");
    setTxt("matcher-title", state.lang === "ar" ? "اختر البرامج الموجودة في شركتك حالياً ← واعرف أفضل 3 أنظمة ليك فوراً" : "Select Your Current Tools → Get Your Top 3 Recommended Automations");
    setTxt("matcher-sub", state.lang === "ar" ? "اضغط على أداة أو أكتر من الأدوات اللي فريقك بيستخدمها عشان يظهرلك أعلى 3 أنظمة توفيراً للوقت." : "Click 1 or more apps your team already uses to generate an instant tailored roadmap.");
    setTxt("matcher-bundle-btn", state.lang === "ar" ? "📦 ضم الـ 3 أنظمة بخصم إضافي 10%" : "📦 Bundle Top 3 (-10% Extra)");
    setTxt("cat-sec-title", t("catTitle"));
    setTxt("cat-sec-sub", t("catSub"));
    setTxt("comp-title", t("compTitle"));
    setTxt("comp-sub", t("compSub"));
    setTxt("faq-title", t("faqTitle"));

    var sInput = document.getElementById("search-input");
    if (sInput) sInput.placeholder = t("searchPh");

    renderTimeline();
    renderMatcher();
    if (state.quizOpen) renderQuizPrescription();
    renderComparison();
    renderFaq();
    updateCalculators();
    renderFilters();
    renderGrid();
    renderBundleBar();
    if (state.activeSysId) renderSysModal(state.activeSysId);
  }

  function renderQuizPrescription() {
    var qDept = (document.getElementById("quiz-dept") || {}).value || "finance";
    var qPain = (document.getElementById("quiz-pain") || {}).value || "reconcile";
    var qScale = parseFloat((document.getElementById("quiz-scale") || {}).value || "1.6") || 1.6;
    var kw = qPain === "reconcile" ? ["reconcil", "match", "audit", "customs", "payout"] : qPain === "speed" ? ["lead", "sla", "triage", "vip", "waitlist"] : ["approval", "sign-off", "onboarding", "kyc", "variation"];
    var pool = CATALOG.filter(function (s) { return s.cat_key === qDept; });
    if (!pool.length) pool = CATALOG.slice();
    pool.sort(function (a, b) {
      var sa = kw.some(function (k) { return (a.name_en + " " + a.summary_en).toLowerCase().indexOf(k) !== -1; }) ? 100 : 0;
      var sb = kw.some(function (k) { return (b.name_en + " " + b.summary_en).toLowerCase().indexOf(k) !== -1; }) ? 100 : 0;
      return (sb + b.hrs_saved_mo) - (sa + a.hrs_saved_mo);
    });
    var best = pool[0];
    var qOut = document.getElementById("quiz-result");
    if (qOut && best) {
      var bName = state.lang === "ar" ? best.name_ar : best.name_en;
      var bSum = state.lang === "ar" ? best.summary_ar : best.summary_en;
      var savedHrs = Math.round(best.hrs_saved_mo * qScale);
      var savedUsdMo = Math.max(350, savedHrs * 35);
      var paybackDays = Math.max(4, Math.round((best.pilot_usd / savedUsdMo) * 30));
      var inBundle = state.bundle.indexOf(best.id) !== -1;
      qOut.innerHTML = '<div class="wf-node sim-active" style="flex-wrap:wrap;justify-content:space-between;gap:14px;">' +
        '<div style="flex:1;min-width:250px;"><span class="id-pill mono">' + esc(best.id) + '</span> <strong style="margin-inline-start:8px;font-size:1rem;">' + esc(bName) + '</strong>' +
        '<div style="font-size:0.83rem;color:var(--muted);margin-top:5px;">' + esc(bSum) + '</div>' +
        '<div style="font-size:0.84rem;margin-top:8px;display:flex;flex-wrap:wrap;gap:12px;">' +
        '<span>⏱ <strong>~' + savedHrs + (state.lang === "ar" ? " ساعة/شهر توفير" : " hrs/mo saved") + '</strong></span>' +
        '<span>💰 ' + (state.lang === "ar" ? "قيمة الوقت الموفر: " : "Est. Labor Saved: ") + '<strong style="color:var(--emerald);">' + esc(fmtMoney(savedUsdMo)) + '/mo</strong></span>' +
        '<span>⚡ ' + (state.lang === "ar" ? "استرداد التكلفة خلال: " : "Est. Payback: ") + '<strong>~' + paybackDays + (state.lang === "ar" ? " يوم" : " days") + '</strong></span>' +
        '<span>🏷️ ' + (state.lang === "ar" ? "تجربة 48 ساعة (خصم 20%): " : "48h Pilot (-20%): ") + '<strong style="color:var(--emerald);">' + esc(fmtMoney(best.pilot_usd)) + '</strong></span>' +
        '</div></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-open-sys="' + esc(best.id) + '">' + esc(t("inspectBtn")) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-toggle-bundle="' + esc(best.id) + '">' + esc(inBundle ? t("inBundle") : t("addBundle")) + '</button>' +
        '<button type="button" class="btn btn-emerald btn-sm" data-book-sys="' + esc(best.id) + '">' + (state.lang === "ar" ? "🚀 ابدأ تجربة 48 ساعة" : "🚀 Start 48h Pilot") + '</button></div></div>';
    }
  }

  function renderMatcher() {
    var pillsWrap = document.getElementById("matcher-pills");
    var outWrap = document.getElementById("matcher-output");
    var bBtn = document.getElementById("matcher-bundle-btn");
    if (!pillsWrap || !outWrap) return;

    var allStack = ["Xero", "QuickBooks", "Stripe", "HubSpot", "Shopify", "Slack", "Google Sheets", "OpenAI", "n8n"];
    pillsWrap.innerHTML = allStack.map(function (app) {
      var active = state.matcherTools.indexOf(app) !== -1;
      return '<button type="button" class="tool-chip' + (active ? " active" : "") + '" data-match-tool="' + esc(app) + '">' + (active ? "✓ " : "+ ") + esc(app) + "</button>";
    }).join("");

    if (!state.matcherTools.length) {
      if (bBtn) bBtn.style.display = "none";
      outWrap.innerHTML = '<div style="font-size:0.85rem;color:var(--muted);">' +
        esc(state.lang === "ar" ? "اختر أداة واحدة على الأقل بالأعلى لعرض أفضل 3 أنظمة مرشحة." : "Select at least 1 tool above to see your top 3 matched workflows.") + "</div>";
      return;
    }

    var scored = CATALOG.map(function (sys) {
      var overlap = 0;
      (sys.tools || []).forEach(function (tl) {
        if (state.matcherTools.indexOf(tl) !== -1) overlap += 2;
      });
      var txt = (sys.name_en + " " + sys.summary_en).toLowerCase();
      state.matcherTools.forEach(function (tl) {
        if (txt.indexOf(tl.toLowerCase()) !== -1) overlap += 1;
      });
      return { sys: sys, score: overlap * 100 + sys.hrs_saved_mo };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);

    var topIds = scored.map(function (x) { return x.sys.id; });
    if (bBtn) {
      bBtn.style.display = "inline-flex";
      bBtn.setAttribute("data-top3", topIds.join(","));
    }

    outWrap.innerHTML = scored.map(function (entry, i) {
      var s = entry.sys;
      var nm = state.lang === "ar" ? s.name_ar : s.name_en;
      return '<div class="step-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
        "<div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '<span class="id-pill mono">#' + (i + 1) + " • " + esc(s.id) + "</span>" +
            '<span class="hrs-pill">⏱ ' + s.hrs_saved_mo + "h/mo</span>" +
          "</div>" +
          '<strong style="font-size:0.94rem;display:block;margin-bottom:4px;">' + esc(nm) + "</strong>" +
        "</div>" +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-weight:800;color:var(--emerald);">' + esc(fmtMoney(s.pilot_usd)) + "</span>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-open-sys="' + esc(s.id) + '">' + esc(t("inspectBtn")) + "</button>" +
        "</div>" +
      "</div>";
    }).join("");
  }

  function renderTimeline() {
    var wrap = document.getElementById("timeline-container");
    if (!wrap) return;
    var steps = t("timeline") || [];
    wrap.innerHTML = steps.map(function (s) {
      return '<div class="step-card"><div class="step-hour">' + esc(s.hr) + '</div><h4>' + esc(s.t) + '</h4><p>' + esc(s.d) + '</p></div>';
    }).join("");
  }

  function renderComparison() {
    var wrap = document.getElementById("comp-container");
    if (!wrap) return;
    var rows = t("compRows") || [];
    if (!rows.length) return;
    var head = "<tr>" + rows[0].map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr>";
    var body = rows.slice(1).map(function (r) {
      return "<tr><td><strong>" + esc(r[0]) + "</strong></td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
    }).join("");
    wrap.innerHTML = '<table class="comp-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>";
  }

  function renderFaq() {
    var wrap = document.getElementById("faq-container");
    if (!wrap) return;
    var faqs = t("faqs") || [];
    wrap.innerHTML = faqs.map(function (f, i) {
      return '<div class="faq-item' + (i === 0 ? " open" : "") + '" data-faq-idx="' + i + '">' +
        '<button type="button" class="faq-q"><span>' + esc(f.q) + '</span><span>▾</span></button>' +
        '<div class="faq-a">' + esc(f.a) + "</div></div>";
    }).join("");
  }

  function updateCalculators() {
    var volEl = document.getElementById("roi-vol");
    var minEl = document.getElementById("roi-mins");
    var rateEl = document.getElementById("roi-rate");
    if (volEl && minEl && rateEl) {
      var vol = Number(volEl.value);
      var mins = Number(minEl.value);
      var hrRate = Number(rateEl.value);
      var hrs = Math.round((vol * mins) / 60);
      var monthlyUsd = Math.round((vol * mins / 60) * hrRate);
      var avgPilotUsd = 1200;
      var paybackDays = Math.max(3, Math.round((avgPilotUsd / Math.max(monthlyUsd, 1)) * 30));

      setTxt("roi-val-1", vol.toLocaleString("en-US"));
      setTxt("roi-val-2", mins + " min");
      setTxt("roi-val-3", fmtMoney(hrRate) + "/hr");
      setTxt("roi-out-hrs", hrs + " hrs");
      setTxt("roi-out-mo", fmtMoney(monthlyUsd));
      setTxt("roi-out-days", paybackDays + (state.lang === "ar" ? " يوم" : " days"));
    }

    var dEl = document.getElementById("ag-deals");
    var tEl = document.getElementById("ag-ticket");
    var mEl = document.getElementById("ag-markup");
    if (dEl && tEl && mEl) {
      var deals = Number(dEl.value);
      var ticket = Number(tEl.value);
      var markup = Number(mEl.value);
      var directRefUsd = Math.round(deals * ticket * 0.2);
      var wlProfitUsd = Math.round(deals * (ticket * (0.2 + markup / 100)));

      setTxt("ag-val-1", deals + (state.lang === "ar" ? " مشاريع" : " deals"));
      setTxt("ag-val-2", fmtMoney(ticket));
      setTxt("ag-val-3", "+" + markup + "%");
      setTxt("ag-out-ref", fmtMoney(directRefUsd));
      setTxt("ag-out-wl", fmtMoney(wlProfitUsd));
    }
  }

  function renderFilters() {
    var catWrap = document.getElementById("cat-tabs");
    var toolWrap = document.getElementById("tool-chips");
    if (!catWrap || !toolWrap) return;

    var catMap = {};
    CATALOG.forEach(function (s) {
      if (!catMap[s.cat_key]) {
        catMap[s.cat_key] = { key: s.cat_key, en: s.cat_en, ar: s.cat_ar, count: 0 };
      }
      catMap[s.cat_key].count++;
    });

    var cats = [{ key: "all", label: t("allCat") + " (" + CATALOG.length + ")" }];
    Object.keys(catMap).forEach(function (k) {
      var c = catMap[k];
      cats.push({ key: k, label: (state.lang === "ar" ? c.ar : c.en) + " (" + c.count + ")" });
    });

    catWrap.innerHTML = cats.map(function (c) {
      return '<button type="button" class="filter-tab' + (state.cat === c.key ? " active" : "") + '" data-cat="' + esc(c.key) + '">' + esc(c.label) + "</button>";
    }).join("");

    var topTools = ["Make.com", "n8n", "OpenAI", "Xero", "Stripe", "HubSpot", "Shopify", "Slack", "Google Sheets"];
    var tHtml = '<button type="button" class="tool-chip' + (state.tool === "all" ? " active" : "") + '" data-tool="all">' + esc(t("allTools")) + "</button>";
    topTools.forEach(function (tl) {
      tHtml += '<button type="button" class="tool-chip' + (state.tool === tl ? " active" : "") + '" data-tool="' + esc(tl) + '">' + esc(tl) + "</button>";
    });
    toolWrap.innerHTML = tHtml;
  }

  function getFilteredCatalog() {
    var q = state.query.trim().toLowerCase();
    var list = CATALOG.filter(function (item) {
      var okCat = state.cat === "all" || item.cat_key === state.cat;
      var okTool = state.tool === "all" || (item.tools || []).indexOf(state.tool) !== -1;
      if (!okCat || !okTool) return false;
      if (!q) return true;
      var hay = [
        item.id, item.name_en, item.name_ar, item.industry_en, item.industry_ar,
        item.summary_en, item.summary_ar, (item.tools || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    list.sort(function (a, b) {
      if (state.sort === "price-asc") return a.pilot_usd - b.pilot_usd;
      if (state.sort === "comm-desc") return b.agency_comm_usd - a.agency_comm_usd;
      if (state.sort === "hrs-desc") return b.hrs_saved_mo - a.hrs_saved_mo;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
    return list;
  }

  function renderGrid() {
    var grid = document.getElementById("systems-grid");
    var counter = document.getElementById("results-counter");
    if (!grid) return;
    var filtered = getFilteredCatalog();
    if (counter) {
      counter.textContent = state.lang === "ar"
        ? "عرض " + filtered.length + " من " + CATALOG.length + " سيستم"
        : "Showing " + filtered.length + " of " + CATALOG.length + " workflows";
    }

    if (!filtered.length) {
      grid.innerHTML = '<div class="glass-panel" style="grid-column:1/-1;text-align:center;">' +
        '<p style="margin-bottom:12px;">' + (state.lang === "ar" ? "لا توجد أنظمة مطابقة للبحث الحالي." : "No workflows match the current filter.") + '</p>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="reset-filters-btn">' + (state.lang === "ar" ? "إعادة ضبط الفلاتر" : "Reset Filters") + "</button></div>";
      return;
    }

    grid.innerHTML = filtered.map(function (item) {
      var title = state.lang === "ar" ? item.name_ar : item.name_en;
      var ind = state.lang === "ar" ? item.industry_ar : item.industry_en;
      var desc = state.lang === "ar" ? item.summary_ar : item.summary_en;
      var bundled = state.bundle.indexOf(item.id) !== -1;
      var toolsHtml = (item.tools || []).map(function (tl) {
        return '<span class="mini-tool">' + esc(tl) + "</span>";
      }).join("");

      return '<article class="sys-card' + (bundled ? " in-bundle" : "") + '" data-sys-card="' + esc(item.id) + '">' +
        "<div>" +
          '<div class="card-meta">' +
            '<span class="id-pill mono">' + esc(item.id) + "</span>" +
            '<span class="hrs-pill">⏱ ~' + item.hrs_saved_mo + (state.lang === "ar" ? " ساعة/شهر" : " hrs/mo saved") + "</span>" +
          "</div>" +
          '<div class="sys-ind">' + esc(ind) + "</div>" +
          '<h3 class="sys-title">' + esc(title) + "</h3>" +
          '<p class="sys-desc">' + esc(desc) + "</p>" +
          '<div class="mini-tools">' + toolsHtml + "</div>" +
        "</div>" +
        "<div>" +
          '<div class="card-pricing">' +
            "<div>" +
              '<span class="pilot-price">' + esc(fmtMoney(item.pilot_usd)) + "</span>" +
              '<span class="std-price">' + esc(fmtMoney(item.price_usd)) + "</span>" +
              '<div style="font-size:0.72rem;color:var(--muted);">' + esc(t("pilotNote")) + "</div>" +
            "</div>" +
            '<div style="text-align:end;">' +
              '<div style="font-size:0.76rem;color:#818cf8;font-weight:700;">🤝 ' + esc(t("partnerPayout")) + " " + esc(fmtMoney(item.agency_comm_usd)) + "</div>" +
            "</div>" +
          "</div>" +
          '<div class="card-actions">' +
            '<button type="button" class="btn btn-ghost btn-sm" data-open-sys="' + esc(item.id) + '">' + esc(t("inspectBtn")) + "</button>" +
            '<button type="button" class="btn ' + (bundled ? "btn-emerald" : "btn-ghost") + ' btn-sm" data-toggle-bundle="' + esc(item.id) + '">' + esc(bundled ? t("inBundle") : t("addBundle")) + "</button>" +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  function renderBundleBar() {
    var bar = document.getElementById("bundle-bar");
    var sum = document.getElementById("bundle-summary");
    var cmpBtn = document.getElementById("bundle-compare-btn");
    if (!bar || !sum) return;
    if (!state.bundle.length) {
      bar.classList.remove("visible");
      return;
    }
    var items = CATALOG.filter(function (x) { return state.bundle.indexOf(x.id) !== -1; });
    var totalPilot = items.reduce(function (acc, x) { return acc + x.pilot_usd; }, 0);
    var extraDisc = items.length >= 2 ? Math.round(totalPilot * 0.9) : totalPilot;
    if (cmpBtn) {
      cmpBtn.style.display = items.length >= 2 ? "inline-flex" : "none";
      cmpBtn.textContent = state.lang === "ar" ? "⚖️ قارن الأنظمة المختارة" : "⚖️ Compare Side-by-Side";
    }
    sum.textContent = state.lang === "ar"
      ? "📦 باقة مجمعة (" + items.length + " أنظمة) — الإجمالي المخفض: " + fmtMoney(extraDisc)
      : "📦 Custom Bundle (" + items.length + " workflows) — Pilot Total: " + fmtMoney(extraDisc) + (items.length >= 2 ? " (Extra 10% Multi-System Off!)" : "");
    bar.classList.add("visible");
  }

  function renderCompareModal() {
    var modal = document.getElementById("compare-modal");
    var body = document.getElementById("compare-modal-body");
    if (!modal || !body) return;
    var items = CATALOG.filter(function (x) { return state.bundle.indexOf(x.id) !== -1; });
    if (items.length < 2) return;

    var colsHead = "<th>" + (state.lang === "ar" ? "المعيار" : "Metric") + "</th>" +
      items.map(function (x) {
        return "<th><span class='id-pill mono'>" + esc(x.id) + "</span><div style='margin-top:5px;'>" + esc(state.lang === "ar" ? x.name_ar : x.name_en) + "</div></th>";
      }).join("");

    function makeRow(lbl, fn) {
      return "<tr><td><strong>" + esc(lbl) + "</strong></td>" + items.map(function (x) { return "<td>" + fn(x) + "</td>"; }).join("") + "</tr>";
    }

    var rowsHtml =
      makeRow(state.lang === "ar" ? "سعر تجربة الـ 48 ساعة (-20%)" : "20% Off Pilot Setup", function (x) { return "<strong style='color:var(--emerald);'>" + esc(fmtMoney(x.pilot_usd)) + "</strong>"; }) +
      makeRow(state.lang === "ar" ? "عمولة الوكالة الشريكة (20%)" : "20% Agency Partner Fee", function (x) { return esc(fmtMoney(x.agency_comm_usd)); }) +
      makeRow(state.lang === "ar" ? "الساعات الموفرة شهرياً" : "Est. Hours Saved / Month", function (x) { return "⏱ ~" + x.hrs_saved_mo + " hrs/mo"; }) +
      makeRow(state.lang === "ar" ? "الأدوات المربوطة" : "Integrated Stack", function (x) { return esc((x.tools || []).join(", ")); }) +
      makeRow(state.lang === "ar" ? "مراحل الحماية والـ Nodes" : "Validated Pipeline Stages", function (x) { return (x.nodes || []).length + " stages (BasicResume + Dedup)"; });

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
        "<h3>" + (state.lang === "ar" ? "⚖️ مقارنة معمارية ومالية جنباً إلى جنب" : "⚖️ Side-by-Side Workflow Architecture & ROI Comparison") + "</h3>" +
        '<button type="button" class="btn btn-ghost btn-sm" id="close-compare-modal">✕</button>' +
      "</div>" +
      '<div class="comp-table-wrap" style="margin-bottom:16px;"><table class="comp-table"><thead><tr>' + colsHead + "</tr></thead><tbody>" + rowsHtml + "</tbody></table></div>" +
      '<div style="display:flex;justify-content:flex-end;gap:10px;">' +
        '<button type="button" class="btn btn-emerald" id="compare-book-bundle">🚀 ' + (state.lang === "ar" ? "احجز الباقة المجمعة بخصم إضافي 10%" : "Book Combined Bundle (-10% Extra)") + "</button>" +
      "</div>";

    modal.classList.add("open");
  }

  function renderSysModal(sysId) {
    var item = null;
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].id === sysId) { item = CATALOG[i]; break; }
    }
    if (!item) return;
    state.activeSysId = sysId;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#sys=" + encodeURIComponent(sysId));
    }

    var modal = document.getElementById("sys-modal");
    var body = document.getElementById("sys-modal-body");
    if (!modal || !body) return;

    var title = state.lang === "ar" ? item.name_ar : item.name_en;
    var ind = state.lang === "ar" ? item.industry_ar : item.industry_en;
    var desc = state.lang === "ar" ? item.summary_ar : item.summary_en;

    var tabHtml =
      '<button type="button" class="filter-tab' + (state.activeModalTab === "graph" ? " active" : "") + '" data-mtab="graph">' + (state.lang === "ar" ? "🔗 مخطط الـ Nodes والمحاكاة الحية" : "🔗 Node Pipeline & Live Simulator") + "</button>" +
      '<button type="button" class="filter-tab' + (state.activeModalTab === "ledger" ? " active" : "") + '" data-mtab="ledger">' + (state.lang === "ar" ? "📊 هيكل شيت المراجعة والـ Payload" : "📊 Output Ledger & Test Payload") + "</button>" +
      '<button type="button" class="filter-tab' + (state.activeModalTab === "whitelabel" ? " active" : "") + '" data-mtab="whitelabel">' + (state.lang === "ar" ? "🏷️ وضع الوكالات (White-Label PDF)" : "🏷️ White-Label Agency PDF") + "</button>";

    var wholesaleUsd = item.pilot_usd;
    var retailUsd = Math.round(wholesaleUsd * (1 + (Number(state.wlMarkupPct) || 0) / 100));
    var netAgencyProfit = retailUsd - wholesaleUsd;
    var agencyBrand = (state.wlAgencyName || "").trim() || (state.lang === "ar" ? "اسم وكالتك الشريكة" : "Your Agency Partner");

    var innerPane = "";
    if (state.activeModalTab === "graph") {
      var nodes = item.nodes || [];
      var nodesHtml = nodes.map(function (n, idx) {
        var lbl = state.lang === "ar" ? n.ar : n.en;
        var arrow = idx < nodes.length - 1 ? '<div class="flow-arrow">↓</div>' : "";
        return '<div class="wf-node" id="sim-node-' + idx + '">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<span class="id-pill mono">' + (idx + 1) + "</span>" +
            "<strong>" + esc(lbl) + "</strong>" +
          "</div>" +
          '<span class="node-badge nb-' + esc(n.type) + '">' + esc(n.type) + "</span>" +
        "</div>" + arrow;
      }).join("");

      var initialPayloadStr = state.customPayloads[item.id] || JSON.stringify(item.sample_payload || {}, null, 2);
      innerPane =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:10px;" class="no-print">' +
          '<label style="font-size:0.82rem;color:var(--amber);font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">' +
            '<input type="checkbox" id="sim-outage-toggle"' + (state.simOutage ? " checked" : "") + " /> " +
            esc(state.lang === "ar" ? "⚡ محاكاة انقطاع API 502 لاختبار درع BasicResume" : "⚡ Simulate API 502 Outage (Test BasicResume Shield)") +
          "</label>" +
          '<button type="button" class="btn btn-emerald btn-sm" id="run-sim-btn">▶ ' + (state.lang === "ar" ? "تشغيل محاكاة حية الآن" : "Run Live Payload Simulation") + "</button>" +
        "</div>" +
        '<div class="glass-panel no-print" style="padding:10px 12px;margin-bottom:12px;border:1px solid var(--border);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">' +
            '<strong style="font-size:0.8rem;color:var(--text-soft);">🧪 ' + (state.lang === "ar" ? "محرر بيانات الـ Webhook الحي (عدّل قيم شركتك وجرّب المحاكاة):" : "Editable Live Webhook JSON Payload (Modify values & run):") + "</strong>" +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span id="sim-json-status" class="mono" style="font-size:0.75rem;color:var(--emerald);">' + (state.lang === "ar" ? "✓ صيغة JSON سليمة" : "✓ Valid JSON") + "</span>" +
              '<button type="button" class="btn btn-ghost btn-sm" id="sim-reset-payload-btn" style="padding:3px 9px;font-size:0.75rem;">↺ ' + (state.lang === "ar" ? "استعادة العينة" : "Reset Sample") + "</button>" +
            "</div>" +
          "</div>" +
          '<textarea id="sim-payload-editor" class="input-field mono" spellcheck="false" style="width:100%;min-height:92px;font-size:0.78rem;line-height:1.45;resize:vertical;">' + esc(initialPayloadStr) + "</textarea>" +
        "</div>" +
        '<div class="node-canvas">' + nodesHtml + "</div>" +
        '<div class="sim-console" id="sim-console">' +
          '<div class="sim-line"><span class="sim-ts">[READY]</span> Blueprint <strong>' + esc(item.id) + '</strong> loaded (' + nodes.length + ' validated stages). Edit the JSON payload or toggle "Simulate API 502 Outage" above and click Run!</div>' +
        "</div>";
    } else if (state.activeModalTab === "ledger") {
      var colsHtml = (item.ledger_columns || []).map(function (c) {
        return '<span class="tool-chip active mono">' + esc(c) + "</span>";
      }).join(" ");
      innerPane =
        '<h4 style="margin-bottom:8px;">' + (state.lang === "ar" ? "أعمدة سجل المراجعة التلقائي (Google Sheets / ERP Ledger):" : "Audit-Ready Output Ledger Columns:") + "</h4>" +
        '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:18px;">' + colsHtml + "</div>" +
        '<h4 style="margin-bottom:8px;">' + (state.lang === "ar" ? "عينة الـ JSON التجريبية (Sample Webhook Input):" : "Sanitized Sample Webhook Payload:") + "</h4>" +
        '<pre class="sim-console mono" style="margin-top:0;">' + esc(JSON.stringify(item.sample_payload || {}, null, 2)) + "</pre>";
    } else {
      var pNodes = (item.nodes || []).map(function (n, idx) {
        return '<div style="padding:6px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;font-size:0.84rem;"><strong>' + (idx + 1) + ".</strong> " + esc(state.lang === "ar" ? n.ar : n.en) + "</div>";
      }).join("");
      innerPane =
        '<div class="glass-panel partner-border no-print" style="padding:14px;margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
            '<strong>' + (state.lang === "ar" ? "🏷️ إعداد عرض فني باسم وكالتك (بدون اسم يوسف عمرو في الـ PDF)" : "🏷️ Generate Unbranded Client Proposal PDF Under Your Agency Name") + "</strong>" +
            '<label style="font-size:0.84rem;font-weight:700;color:var(--emerald);cursor:pointer;"><input type="checkbox" id="wl-enable-chk"' + (state.wlEnabled ? " checked" : "") + " /> " + (state.lang === "ar" ? "تفعيل وضع White-Label" : "Enable White-Label Mode") + "</label>" +
          "</div>" +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">' +
            '<input type="text" id="wl-agency-input" class="input-field" placeholder="' + (state.lang === "ar" ? "اكتب اسم وكالتك (مثال: Charle Agency)" : "Your Agency Name (e.g. Six & Flow)") + '" value="' + esc(state.wlAgencyName) + '" />' +
            '<select id="wl-markup-select" class="select-field">' +
              [20, 30, 40, 50].map(function (m) { return '<option value="' + m + '"' + (Number(state.wlMarkupPct) === m ? " selected" : "") + '>+' + m + '% Agency Markup</option>'; }).join("") +
            "</select>" +
            '<button type="button" class="btn btn-emerald btn-sm" id="wl-apply-print-btn">🖨️ ' + (state.lang === "ar" ? "معاينة وطباعة عرض العميل PDF" : "Apply & Print Client PDF") + "</button>" +
          "</div>" +
          '<div style="font-size:0.8rem;color:var(--muted);margin-top:8px;">' +
            (state.lang === "ar" ? "سعر الجملة للوكالة (-20%): " : "Your 20%-Off Wholesale Cost: ") + "<strong>" + esc(fmtMoney(wholesaleUsd)) + "</strong> • " +
            (state.lang === "ar" ? "سعر البيع لعميلك: " : "Client Quote Price: ") + "<strong>" + esc(fmtMoney(retailUsd)) + "</strong> • " +
            (state.lang === "ar" ? "صافي ربح وكالتك: " : "Your Net Agency Profit: ") + '<strong style="color:var(--emerald);">+' + esc(fmtMoney(netAgencyProfit)) + "</strong>" +
          "</div>" +
        "</div>" +
        '<h4 style="margin-bottom:8px;">' + (state.lang === "ar" ? "نطاق التسليم الفني للعميل (48h Live Proof):" : "Client-Facing Technical Architecture Scope (48h Live Proof):") + "</h4>" + pNodes;
    }

    var wlBannerHtml = state.wlEnabled
      ? '<div style="padding:10px 14px;border-radius:10px;border:1px solid var(--emerald);background:var(--emerald-soft);margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<strong>🏢 ' + (state.lang === "ar" ? "مُقدَّم حصرياً من: " : "Prepared Exclusively by: ") + esc(agencyBrand) + "</strong>" +
          '<span style="font-size:0.8rem;">' + (state.lang === "ar" ? "عرض فني وتجربة حية خلال 48 ساعة" : "Turnkey Architecture Scope & 48h Sandbox Proof") + "</span>" +
        "</div>"
      : "";

    var slaInfo = getSlaTierInfo(state.slaTier);
    var slaMonthlyBadge = slaInfo.usd > 0
      ? ' <span style="font-size:0.86rem;color:var(--emerald);font-weight:700;">+ ' + esc(fmtMoney(slaInfo.usd)) + (state.lang === "ar" ? "/شهر SLA" : "/mo SLA") + "</span>"
      : "";

    var slaBarHtml =
      '<div class="sla-estimator-bar no-print">' +
        '<div style="flex:1;min-width:220px;">' +
          '<div style="font-size:0.82rem;font-weight:800;color:var(--emerald);">🛡️ ' + (state.lang === "ar" ? "باقة الدعم والصيانة الشهرية بعد التسليم (اختياري):" : "Optional Post-Launch Managed Retainer & SLA Tier:") + "</div>" +
          '<div style="font-size:0.76rem;color:var(--muted);margin-top:2px;">' +
            (slaInfo.usd > 0
              ? (state.lang === "ar" ? "عمولة شهرية مستمرة للوكالة الشريكة (20%): " : "20% Recurring Monthly Agency Partner Share: ") + '<strong style="color:#818cf8;">+' + esc(fmtMoney(slaInfo.partnerUsd)) + (state.lang === "ar" ? "/شهر" : "/mo") + "</strong>"
              : (state.lang === "ar" ? "كل مشروع يشمل 14 يوم ضمان مجاني — أو اختر باقة صيانة ومراقبة شهرية." : "Every pilot includes 14-day free hypercare—or add ongoing API monitoring & SLA coverage.")) +
          "</div>" +
        "</div>" +
        '<select id="sla-tier-select" class="select-field" style="min-width:270px;" aria-label="Post-Launch Managed SLA Tier">' +
          '<option value="none"' + (state.slaTier === "none" ? " selected" : "") + ">" + esc(state.lang === "ar" ? "0$ / شهر — 14 يوم ضمان مجاني فقط" : "$0/mo — 14-Day Free Hypercare Only") + "</option>" +
          '<option value="pro"' + (state.slaTier === "pro" ? " selected" : "") + ">+" + esc(fmtMoney(250)) + esc(state.lang === "ar" ? "/شهر — مراقبة APIs واستجابة 4 ساعات" : "/mo — Managed API Watch & 4h SLA") + "</option>" +
          '<option value="enterprise"' + (state.slaTier === "enterprise" ? " selected" : "") + ">+" + esc(fmtMoney(500)) + esc(state.lang === "ar" ? "/شهر — طوارئ 24/7 واستجابة خلال ساعة" : "/mo — 24/7 Critical 1h SLA + Tweaks") + "</option>" +
        "</select>" +
      "</div>";

    var priceBlockHtml = state.wlEnabled
      ? '<div>' +
          '<span class="pilot-price">' + esc(fmtMoney(retailUsd)) + "</span>" + slaMonthlyBadge +
          '<div style="font-size:0.78rem;color:var(--muted);">' + (state.lang === "ar" ? "استثمار التأسيس الكامل (شامل تجربة 48 ساعة حية)" : "Turnkey Implementation Investment (Includes 48h Live Proof)") + "</div>" +
          '<div class="no-print" style="font-size:0.76rem;color:var(--emerald);font-weight:700;">🏷️ White-Label Active — Agency Net Profit: +' + esc(fmtMoney(netAgencyProfit)) + (slaInfo.usd > 0 ? " (+" + esc(fmtMoney(slaInfo.partnerUsd)) + "/mo recurring)" : "") + "</div>" +
        "</div>"
      : "<div>" +
          '<span class="pilot-price">' + esc(fmtMoney(item.pilot_usd)) + "</span>" +
          '<span class="std-price">' + esc(fmtMoney(item.price_usd)) + "</span>" + slaMonthlyBadge +
          '<div style="font-size:0.78rem;color:var(--muted);">20% Off Pilot • 🤝 20% Agency Fee: ' + esc(fmtMoney(item.agency_comm_usd)) + (slaInfo.usd > 0 ? " (+" + esc(fmtMoney(slaInfo.partnerUsd)) + "/mo)" : "") + "</div>" +
        "</div>";

    body.innerHTML =
      wlBannerHtml +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">' +
        "<div>" +
          '<span class="id-pill mono">' + esc(item.id) + "</span> " +
          '<span class="hrs-pill">' + esc(item.platform) + "</span>" +
          '<h2 id="sys-modal-title" style="margin-top:8px;font-size:1.35rem;">' + esc(title) + "</h2>" +
          '<div class="sys-ind" style="margin-top:3px;">' + esc(ind) + "</div>" +
        "</div>" +
        '<button type="button" class="btn btn-ghost btn-sm no-print" id="close-sys-modal">✕</button>' +
      "</div>" +
      '<p style="color:var(--text-soft);font-size:0.92rem;margin-top:10px;">' + esc(desc) + "</p>" +
      '<div class="modal-tabs no-print">' + tabHtml + "</div>" +
      innerPane +
      slaBarHtml +
      '<div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
        priceBlockHtml +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">' +
          '<button type="button" class="btn btn-ghost btn-sm" id="btn-copy-slack">💬 ' + (state.lang === "ar" ? "نسخ ملخص للمدير / Slack" : "Copy CEO / Slack Pitch") + '</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="btn-copy-deeplink">🔗 ' + (state.lang === "ar" ? "نسخ رابط السيستم" : "Copy System Link") + "</button>" +
          '<button type="button" class="btn btn-ghost btn-sm" id="btn-print-scope">📄 ' + (state.lang === "ar" ? "حفظ عرض فني PDF" : "Export PDF Scope") + "</button>" +
          '<button type="button" class="btn btn-primary btn-sm" data-book-sys="' + esc(item.id) + '">🚀 ' + (state.lang === "ar" ? "احجز تجربة 48 ساعة" : "Deploy 48h Pilot") + "</button>" +
        "</div>" +
      "</div>";

    modal.classList.add("open");
  }

  function runSimulation() {
    if (!state.activeSysId) return;
    var item = null;
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].id === state.activeSysId) { item = CATALOG[i]; break; }
    }
    if (!item) return;
    clearInterval(state.simTimer);
    var outChk = document.getElementById("sim-outage-toggle");
    if (outChk) state.simOutage = !!outChk.checked;
    var con = document.getElementById("sim-console");
    if (!con) return;

    var parsedPayload = item.sample_payload || {};
    var edEl = document.getElementById("sim-payload-editor");
    var stEl = document.getElementById("sim-json-status");
    if (edEl && edEl.value && edEl.value.trim()) {
      try {
        parsedPayload = JSON.parse(edEl.value);
        state.customPayloads[item.id] = edEl.value;
        if (stEl) {
          stEl.style.color = "var(--emerald)";
          stEl.textContent = state.lang === "ar" ? "✓ صيغة JSON سليمة" : "✓ Valid JSON";
        }
      } catch (err) {
        if (stEl) {
          stEl.style.color = "var(--amber)";
          stEl.textContent = state.lang === "ar" ? "⚠️ خطأ في صيغة JSON" : "⚠️ Invalid JSON";
        }
        con.innerHTML = '<div class="sim-line sim-warn-txt"><span class="sim-ts">[400 BAD_JSON]</span> ⚠️ ' +
          esc(state.lang === "ar" ? "خطأ في صيغة الـ JSON المعدلة — صحح الأقواس/الفواصل أو اضغط استعادة العينة: " : "Malformed JSON in payload editor — fix syntax or click Reset Sample: ") +
          esc(err.message) + "</div>";
        return;
      }
    }

    var previewSource = (parsedPayload && typeof parsedPayload.payload === "object" && parsedPayload.payload) ? parsedPayload.payload : parsedPayload;
    var previewPairs = Object.keys(previewSource || {}).slice(0, 3).map(function (k) {
      var v = previewSource[k];
      var vs = typeof v === "object" ? JSON.stringify(v) : String(v);
      return k + "=" + (vs.length > 32 ? vs.slice(0, 32) + "…" : vs);
    }).join(" • ");

    var nodes = item.nodes || [];
    nodes.forEach(function (_, idx) {
      var el = document.getElementById("sim-node-" + idx);
      if (el) { el.classList.remove("sim-active"); el.classList.remove("sim-warn"); }
    });

    con.innerHTML = '<div class="sim-line"><span class="sim-ts">[00:00.012]</span> Incoming webhook payload received for <strong>' + esc(item.id) + "</strong>" +
      (previewPairs ? ' <span class="mono" style="color:#818cf8;">[' + esc(previewPairs) + "]</span>" : "") + "...</div>";
    var step = 0;
    state.simTimer = setInterval(function () {
      if (step >= nodes.length) {
        clearInterval(state.simTimer);
        con.innerHTML += '<div class="sim-line sim-ok"><span class="sim-ts">[00:01.420]</span> ✅ HTTP 200 OK — Execution completed cleanly' +
          (previewPairs ? " for (" + esc(previewPairs) + ")" : "") + ". Zero duplicates, audit row committed!</div>";
        con.scrollTop = con.scrollHeight;
        return;
      }
      var n = nodes[step];
      nodes.forEach(function (_, idx) {
        var el = document.getElementById("sim-node-" + idx);
        if (!el) return;
        el.classList.remove("sim-active");
        el.classList.remove("sim-warn");
        if (idx === step) {
          if (state.simOutage && (n.type === "ai" || n.type === "shield")) el.classList.add("sim-warn");
          else el.classList.add("sim-active");
        }
      });
      var ms = (180 + step * 215).toString().padStart(3, "0");
      var msg = state.lang === "ar" ? n.ar : n.en;
      if (state.simOutage && n.type === "ai") {
        con.innerHTML += '<div class="sim-line sim-warn-txt"><span class="sim-ts">[00:00.' + ms + ']</span> ⚠️ Simulated HTTP 502 Timeout on external AI endpoint → Rerouting to BasicResume Shield...</div>';
      } else if (state.simOutage && n.type === "shield") {
        con.innerHTML += '<div class="sim-line sim-ok"><span class="sim-ts">[00:00.' + ms + ']</span> 🛡️ BasicResume + ifempty() Fallback Engaged — Transaction rescued with zero downtime!</div>';
      } else {
        con.innerHTML += '<div class="sim-line"><span class="sim-ts">[00:00.' + ms + ']</span> Stage ' + (step + 1) + ' (' + esc(n.type.toUpperCase()) + '): ' + esc(msg) + ' <span class="sim-ok">✓ PASS</span></div>';
      }
      con.scrollTop = con.scrollHeight;
      step++;
    }, 300);
  }

  function syncContactLinks() {
    var ta = document.getElementById("brief-textarea");
    var gm = document.getElementById("gmail-web-link");
    var mt = document.getElementById("default-mailto-link");
    if (!ta) return;
    var val = ta.value || "";
    var subj = state.activeContactSubj || "48-Hour Automation Pilot Inquiry";
    if (gm) gm.href = "https://mail.google.com/mail/?view=cm&fs=1&to=yosef.amr.mohamed1@gmail.com&su=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(val);
    if (mt) mt.href = "mailto:yosef.amr.mohamed1@gmail.com?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(val);
  }

  function openContactDrawer(mode, presetSysId) {
    var modal = document.getElementById("contact-modal");
    var body = document.getElementById("contact-modal-body");
    if (!modal || !body) return;

    var selectedIds = presetSysId ? [presetSysId] : (state.bundle.length ? state.bundle.slice() : ["fin-05"]);
    var selectedNames = CATALOG.filter(function (x) { return selectedIds.indexOf(x.id) !== -1; })
      .map(function (x) { return x.id + " (" + x.name_en + " — Pilot " + fmtMoney(x.pilot_usd) + ")"; });

    var isPartner = mode === "partner";
    state.activeContactSubj = isPartner
      ? "20% Agency Partner / White-Label Inquiry"
      : "48-Hour Risk-Free Pilot Request (" + selectedIds.join(", ") + ")";

    var slaChosen = getSlaTierInfo(state.slaTier);
    var slaBriefLine = slaChosen.usd > 0
      ? "\nPost-Launch Managed Support Plan: " + slaChosen.en + " (+" + fmtMoney(slaChosen.usd) + "/mo)"
      : "\nPost-Launch Support Plan: 14-Day Free Hypercare Included";

    var defaultBrief = isPartner
      ? "Hi Yosef,\n\nWe run a B2B/eCommerce/Accounting/MSP agency and want to explore your 20% Referral / White-Label Partner track across your 40 Make.com & n8n systems.\n\nAgency Website:\nPrimary Client Stack (Shopify / HubSpot / Xero / Odoo / HaloPSA):\n"
      : "Hi Yosef,\n\nWe would like to test the following workflow(s) under your 48-Hour Live Proof Pilot (20% Case-Study Discount, pay after verification):\n- " + selectedNames.join("\n- ") + slaBriefLine + "\n\nCompany Website:\nCurrent Tools (CRM / Accounting / Channels):\n";

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
        "<h3>" + esc(isPartner ? (state.lang === "ar" ? "🤝 تفعيل شراكة الوكالات (20% عمولة / White-Label)" : "🤝 20% Agency Partner & White-Label Onboarding") : (state.lang === "ar" ? "🚀 حجز تجربة الـ 48 ساعة (بدون مقدم)" : "🚀 Book Your 48-Hour Zero-Risk Pilot")) + "</h3>" +
        '<button type="button" class="btn btn-ghost btn-sm" id="close-contact-modal">✕</button>' +
      "</div>" +
      '<p style="font-size:0.86rem;color:var(--muted);margin-bottom:12px;">' +
        esc(state.lang === "ar" ? "عدّل الرسالة الجاهزة بالأسفل وابعتها بضغطة واحدة عبر Gmail Web أو انسخها أو تواصل مباشرة على LinkedIn:" : "Customize your pre-filled brief below and launch directly in Gmail Web, your mail app, or LinkedIn DM (links update live as you type):") +
      "</p>" +
      '<textarea id="brief-textarea" class="input-field" style="width:100%;min-height:155px;margin-bottom:14px;">' + esc(defaultBrief) + "</textarea>" +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;">' +
        '<a class="btn btn-primary" id="gmail-web-link" href="#" target="_blank" rel="noopener">✉️ Open in Gmail Web</a>' +
        '<button type="button" class="btn btn-emerald" id="copy-brief-btn">📋 Copy Brief + Email</button>' +
        '<a class="btn btn-ghost" id="default-mailto-link" href="#">📨 Open Default Mail App</a>' +
        '<a class="btn btn-ghost" href="https://www.linkedin.com/in/yosef-amr-447a37416/" target="_blank" rel="noopener">🔗 Message on LinkedIn</a>' +
      "</div>";

    var taEl = document.getElementById("brief-textarea");
    if (taEl) {
      taEl.value = defaultBrief;
      taEl.addEventListener("input", syncContactLinks);
    }
    syncContactLinks();

    modal.classList.add("open");
  }

  function renderCmdkList(q) {
    var box = document.getElementById("cmdk-results");
    if (!box) return;
    var clean = (q || "").trim().toLowerCase();
    var matches = CATALOG.filter(function (x) {
      if (!clean) return x.featured;
      return (x.id + " " + x.name_en + " " + x.name_ar + " " + x.industry_en + " " + (x.tools || []).join(" ")).toLowerCase().indexOf(clean) !== -1;
    }).slice(0, 10);

    box.innerHTML = matches.map(function (x) {
      var nm = state.lang === "ar" ? x.name_ar : x.name_en;
      return '<button type="button" class="wf-node" style="width:100%;cursor:pointer;text-align:start;" data-cmdk-pick="' + esc(x.id) + '">' +
        '<span><strong class="mono" style="color:#818cf8;">' + esc(x.id) + "</strong> — " + esc(nm) + "</span>" +
        '<span class="hrs-pill">' + esc(fmtMoney(x.pilot_usd)) + "</span>" +
      "</button>";
    }).join("");
  }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      var tEl = e.target;
      if (!tEl || !tEl.closest) return;

      var rChip = tEl.closest("[data-region]");
      if (rChip) {
        state.region = rChip.getAttribute("data-region") || "all";
        renderRegionPills();
        renderGrid();
        return;
      }

      if (tEl.id === "btn-copy-slack" || tEl.closest("#btn-copy-slack")) {
        var sItem = CATALOG.filter(function (x) { return x.id === state.activeSysId; })[0];
        if (sItem) {
          var sTitle = state.lang === "ar" ? sItem.name_ar : sItem.name_en;
          var snippet = state.lang === "ar"
            ? "⚡ *مقترح تجربة أوتوميشن 48 ساعة (بدون مقدم)*\n• *السيستم:* " + sTitle + " (`" + sItem.id + "`)\n• *العائد المتوقع:* توفير ~" + sItem.hrs_saved_mo + " ساعة/شهر (حماية منع التكرار + درع طوارئ API 502)\n• *التكلفة:* 0$ مقدم — تجربة حية خلال 48 ساعة ثم " + fmtMoney(sItem.pilot_usd) + " فقط بعد التحقق\n• *المعاينة الحية:* https://yosefamr-eng.github.io/#sys=" + sItem.id
            : "⚡ *48-Hour Zero-Risk Automation Pilot Proposal*\n• *System:* " + sTitle + " (`" + sItem.id + "`)\n• *Impact:* ~" + sItem.hrs_saved_mo + " hrs/mo saved (Idempotent Data Store Dedup + BasicResume 502 Shield)\n• *Commercials:* $0 upfront — pay " + fmtMoney(sItem.pilot_usd) + " (-20% Pilot) ONLY after verifying live sandbox proof\n• *Interactive Demo:* https://yosefamr-eng.github.io/#sys=" + sItem.id;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(snippet);
          showToast(state.lang === "ar" ? "✅ تم نسخ ملخص الموافقة السريع لـ Slack / WhatsApp!" : "✅ Copied 4-line CEO / Slack Approval Snippet!");
        }
        return;
      }

      var mTool = tEl.closest("[data-match-tool]");
      if (mTool) {
        var mt = mTool.getAttribute("data-match-tool");
        var mi = state.matcherTools.indexOf(mt);
        if (mi === -1) state.matcherTools.push(mt);
        else state.matcherTools.splice(mi, 1);
        renderMatcher();
        return;
      }

      if (tEl.id === "matcher-bundle-btn") {
        var top3 = (tEl.getAttribute("data-top3") || "").split(",").filter(Boolean);
        top3.forEach(function (id) {
          if (state.bundle.indexOf(id) === -1) state.bundle.push(id);
        });
        renderGrid();
        renderBundleBar();
        showToast(state.lang === "ar" ? "تمت إضافة أفضل 3 أنظمة للباقة!" : "Added Top 3 matched workflows to Bundle!");
        return;
      }

      if (tEl.id === "quiz-run-btn") {
        state.quizOpen = true;
        renderQuizPrescription();
        return;
      }

      var catBtn = tEl.closest("[data-cat]");
      if (catBtn) {
        state.cat = catBtn.getAttribute("data-cat");
        renderFilters();
        renderGrid();
        return;
      }

      var toolBtn = tEl.closest("[data-tool]");
      if (toolBtn) {
        state.tool = toolBtn.getAttribute("data-tool");
        renderFilters();
        renderGrid();
        return;
      }

      var openBtn = tEl.closest("[data-open-sys]");
      if (openBtn) {
        state.activeModalTab = "graph";
        renderSysModal(openBtn.getAttribute("data-open-sys"));
        return;
      }

      var mtab = tEl.closest("[data-mtab]");
      if (mtab && state.activeSysId) {
        state.activeModalTab = mtab.getAttribute("data-mtab");
        renderSysModal(state.activeSysId);
        return;
      }

      var bBtn = tEl.closest("[data-toggle-bundle]");
      if (bBtn) {
        var bid = bBtn.getAttribute("data-toggle-bundle");
        var ix = state.bundle.indexOf(bid);
        if (ix === -1) state.bundle.push(bid);
        else state.bundle.splice(ix, 1);
        renderGrid();
        renderBundleBar();
        return;
      }

      var bookSys = tEl.closest("[data-book-sys]");
      if (bookSys) {
        var sid = bookSys.getAttribute("data-book-sys");
        document.getElementById("sys-modal").classList.remove("open");
        openContactDrawer("pilot", sid);
        return;
      }

      var cmdkPick = tEl.closest("[data-cmdk-pick]");
      if (cmdkPick) {
        document.getElementById("cmdk-modal").classList.remove("open");
        state.activeModalTab = "graph";
        renderSysModal(cmdkPick.getAttribute("data-cmdk-pick"));
        return;
      }

      var faqBtn = tEl.closest(".faq-q");
      if (faqBtn) {
        var item = faqBtn.closest(".faq-item");
        if (item) item.classList.toggle("open");
        return;
      }

      if (tEl.id === "run-sim-btn") { runSimulation(); return; }
      if (tEl.id === "bundle-compare-btn") { renderCompareModal(); return; }
      if (tEl.id === "close-compare-modal" || tEl.id === "compare-modal") {
        document.getElementById("compare-modal").classList.remove("open");
        return;
      }
      if (tEl.id === "compare-book-bundle") {
        document.getElementById("compare-modal").classList.remove("open");
        openContactDrawer("pilot", null);
        return;
      }
      if (tEl.id === "close-sys-modal" || tEl.id === "sys-modal") {
        clearInterval(state.simTimer);
        state.activeSysId = null;
        document.getElementById("sys-modal").classList.remove("open");
        return;
      }
      if (tEl.id === "close-contact-modal" || tEl.id === "contact-modal") {
        document.getElementById("contact-modal").classList.remove("open");
        return;
      }
      if (tEl.id === "cmdk-btn") {
        document.getElementById("cmdk-modal").classList.add("open");
        renderCmdkList("");
        var ci = document.getElementById("cmdk-input");
        if (ci) { ci.value = ""; ci.focus(); }
        return;
      }
      if (tEl.id === "cmdk-close" || tEl.id === "cmdk-modal") {
        document.getElementById("cmdk-modal").classList.remove("open");
        return;
      }
      if (tEl.id === "lang-btn") {
        state.lang = state.lang === "en" ? "ar" : "en";
        localStorage.setItem("ya_lang", state.lang);
        applyThemeAndLang();
        return;
      }
      if (tEl.id === "theme-btn") {
        state.theme = state.theme === "dark" ? "light" : "dark";
        localStorage.setItem("ya_theme", state.theme);
        applyThemeAndLang();
        return;
      }
      if (tEl.id === "ribbon-cta-btn" || tEl.id === "nav-book-btn" || tEl.id === "cta-pilot" || tEl.id === "btn-open-pilot-drawer" || tEl.id === "bundle-review-btn") {
        openContactDrawer("pilot", null);
        return;
      }
      if (tEl.id === "btn-open-partner-drawer") {
        openContactDrawer("partner", null);
        return;
      }
      if (tEl.id === "bundle-clear-btn") {
        state.bundle = [];
        renderGrid();
        renderBundleBar();
        return;
      }
      if (tEl.id === "reset-filters-btn") {
        state.cat = "all"; state.tool = "all"; state.region = "all"; renderRegionPills(); state.query = "";
        var si = document.getElementById("search-input");
        if (si) si.value = "";
        renderFilters();
        renderGrid();
        return;
      }
      if (tEl.id === "btn-print-scope") {
        window.print();
        return;
      }
      if (tEl.id === "sim-reset-payload-btn" && state.activeSysId) {
        delete state.customPayloads[state.activeSysId];
        var sysObj = CATALOG.filter(function (x) { return x.id === state.activeSysId; })[0];
        var edReset = document.getElementById("sim-payload-editor");
        var stReset = document.getElementById("sim-json-status");
        if (edReset && sysObj) edReset.value = JSON.stringify(sysObj.sample_payload || {}, null, 2);
        if (stReset) {
          stReset.style.color = "var(--emerald)";
          stReset.textContent = state.lang === "ar" ? "✓ صيغة JSON سليمة" : "✓ Valid JSON";
        }
        return;
      }
      if (tEl.id === "wl-enable-chk") {
        var agIn = document.getElementById("wl-agency-input");
        var mkSel = document.getElementById("wl-markup-select");
        if (agIn) state.wlAgencyName = agIn.value || "";
        if (mkSel) state.wlMarkupPct = Number(mkSel.value) || 30;
        state.wlEnabled = !!tEl.checked;
        if (state.activeSysId) renderSysModal(state.activeSysId);
        return;
      }
      if (tEl.id === "wl-apply-print-btn") {
        var agIn2 = document.getElementById("wl-agency-input");
        var mkSel2 = document.getElementById("wl-markup-select");
        if (agIn2) state.wlAgencyName = agIn2.value || "";
        if (mkSel2) state.wlMarkupPct = Number(mkSel2.value) || 30;
        state.wlEnabled = true;
        if (state.activeSysId) renderSysModal(state.activeSysId);
        window.print();
        return;
      }
      if (tEl.id === "btn-copy-deeplink" && state.activeSysId) {
        var url = "https://yosefamr-eng.github.io/#sys=" + state.activeSysId;
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        showToast(state.lang === "ar" ? "تم نسخ الرابط المباشر للسيستم!" : "Copied direct system link!");
        return;
      }
      if (tEl.id === "copy-brief-btn") {
        var ta = document.getElementById("brief-textarea");
        var txt = "To: yosef.amr.mohamed1@gmail.com\n\n" + (ta ? ta.value : "");
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        showToast(state.lang === "ar" ? "تم نسخ الرسالة والإيميل بنجاح!" : "Copied brief + email to clipboard!");
        return;
      }
      if (tEl.id === "footer-copy-email") {
        if (navigator.clipboard) navigator.clipboard.writeText("yosef.amr.mohamed1@gmail.com");
        showToast("Copied: yosef.amr.mohamed1@gmail.com");
      }
    });

    document.addEventListener("change", function (e) {
      var target = e.target;
      if (target && target.id === "sla-tier-select") {
        state.slaTier = target.value || "none";
        if (state.activeSysId) renderSysModal(state.activeSysId);
      }
    });

    document.addEventListener("input", function (e) {
      var target = e.target;
      if (target && target.id === "sim-payload-editor") {
        var st = document.getElementById("sim-json-status");
        try {
          JSON.parse(target.value);
          if (state.activeSysId) state.customPayloads[state.activeSysId] = target.value;
          if (st) {
            st.style.color = "var(--emerald)";
            st.textContent = state.lang === "ar" ? "✓ صيغة JSON سليمة" : "✓ Valid JSON";
          }
        } catch (_) {
          if (st) {
            st.style.color = "var(--amber)";
            st.textContent = state.lang === "ar" ? "⚠️ خطأ في صيغة JSON" : "⚠️ Invalid JSON";
          }
        }
      }
    });

    var currSel = document.getElementById("currency-select");
    if (currSel) {
      currSel.value = state.currency;
      currSel.addEventListener("change", function (e) {
        state.currency = e.target.value;
        localStorage.setItem("ya_curr", state.currency);
        updateCalculators();
        renderMatcher();
        if (state.quizOpen) renderQuizPrescription();
        renderGrid();
        renderBundleBar();
        if (state.activeSysId) renderSysModal(state.activeSysId);
      });
    }

    var searchIn = document.getElementById("search-input");
    if (searchIn) {
      searchIn.addEventListener("input", function (e) {
        state.query = e.target.value || "";
        renderGrid();
      });
    }

    var sortSel = document.getElementById("sort-select");
    if (sortSel) {
      sortSel.addEventListener("change", function (e) {
        state.sort = e.target.value;
        renderGrid();
      });
    }

    ["roi-vol", "roi-mins", "roi-rate", "ag-deals", "ag-ticket", "ag-markup"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCalculators);
    });

    var cmdkIn = document.getElementById("cmdk-input");
    if (cmdkIn) {
      cmdkIn.addEventListener("input", function (e) { renderCmdkList(e.target.value); });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("cmdk-modal").classList.add("open");
        renderCmdkList("");
        var ci = document.getElementById("cmdk-input");
        if (ci) { ci.value = ""; ci.focus(); }
      } else if (e.key === "Escape") {
        clearInterval(state.simTimer);
        ["sys-modal", "contact-modal", "cmdk-modal"].forEach(function (mid) {
          var m = document.getElementById(mid);
          if (m) m.classList.remove("open");
        });
      }
    });
  }

  function handleInitialHash() {
    var h = window.location.hash || "";
    var m = h.match(/#sys=([A-Za-z0-9_-]+)/);
    if (m && m[1]) {
      renderSysModal(m[1]);
    }
  }

  applyThemeAndLang();
  bindEvents();
  handleInitialHash();
})();
