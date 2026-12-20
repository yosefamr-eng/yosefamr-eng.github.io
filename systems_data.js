window.SYSTEMS_CATALOG = [
  {
    "id": "fin-01",
    "featured": false,
    "name_en": "Smart Client Onboarding & KYC/KYB Document Intake",
    "name_ar": "سيستم استقبال العملاء الجدد وفحص مستندات KYC/KYB تلقائياً",
    "industry_en": "Finance & Accounting",
    "industry_ar": "مكاتب المحاسبة والشركات المالية",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 600,
    "pilot_usd": 480,
    "agency_comm_usd": 120,
    "hrs_saved_mo": 24,
    "summary_en": "Automates KYC/KYB intake, compliance tracking, and folder provisioning for accounting & fintech firms",
    "summary_ar": "بيستقبل بيانات ومستندات العميل الجديد (السجل التجاري، البطاقة الضريبية، الهوية)، بيتأكد إن العميل مش متسجل مرتين، بيكريت فولدر خاص بيه على Google Drive، ويسجله في شيت المتابعة ويبعت تنبيه لفريق المراجعة لو فيه مستند ناقص.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "kyc_ref",
      "legal_entity_name",
      "entity_type",
      "country",
      "tax_id",
      "risk_tier",
      "risk_score",
      "status"
    ],
    "sample_payload": {
      "case": "edd_high_revenue_spv",
      "expected_route": "EDD_REVIEW",
      "payload": {
        "client_name": "Meridian Capital Partners",
        "legal_entity_name": "Meridian Offshore SPV Ltd",
        "entity_type": "Trust/SPV",
        "country": "Cayman Islands",
        "registration_no": "CY-88412",
        "tax_id": "TIN-992014",
        "annual_revenue_usd": 4500000,
        "contact_email": "compliance@meridiancap.example",
        "contact_name": "Tariq Mansour"
      }
    }
  },
  {
    "id": "fin-02",
    "featured": false,
    "name_en": "Automated Daily FX & Multi-Currency Treasury Rate Sync",
    "name_ar": "سيستم تحديث أسعار الصرف اليومية للخزينة متعددة العملات",
    "industry_en": "Finance & Treasury",
    "industry_ar": "إدارات الخزينة والاستيراد والتصدير",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Data Store",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 650,
    "pilot_usd": 520,
    "agency_comm_usd": 130,
    "hrs_saved_mo": 25,
    "summary_en": "Syncs daily multi-currency FX rates into treasury ledgers with audit trail",
    "summary_ar": "بيسحب أسعار العملات اليومية (USD, EUR, GBP, AED, SAR, EGP) من API رسمي كل صباح، ويسجلها في دفتر الخزينة مع حماية ضد وقوع الـ API، ويبعت تنبيه لو عملة اتحركت بأكتر من نسبة معينة.",
    "nodes": [
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "rate_date",
      "base_currency",
      "usd_eur",
      "usd_gbp",
      "usd_aed",
      "usd_sar",
      "eur_delta_pct",
      "audit_timestamp"
    ],
    "sample_payload": {
      "case": "normal_fx_day",
      "prev_usd_eur": 0.921,
      "expected_volatility_alert": false,
      "api_response": {
        "amount": 1.0,
        "base": "USD",
        "date": "2026-11-14",
        "rates": {
          "EUR": 0.9245,
          "GBP": 0.7862,
          "AED": 3.6725,
          "SAR": 3.75
        }
      }
    }
  },
  {
    "id": "fin-03",
    "featured": false,
    "name_en": "Failed Subscription Payment & Dunning Recovery Engine",
    "name_ar": "سيستم استرداد المدفوعات الفاشلة واشتراكات العملاء (Dunning Recovery)",
    "industry_en": "SaaS & Recurring Billing",
    "industry_ar": "شركات الـ SaaS والاشتراكات الشهرية",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Stripe",
      "HubSpot",
      "Data Store",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 750,
    "pilot_usd": 600,
    "agency_comm_usd": 150,
    "hrs_saved_mo": 29,
    "summary_en": "Recovers failed Stripe subscription payments automatically with smart dunning escalation",
    "summary_ar": "لما كارت عميل يفشل في الدفع على Stripe، السيستم بيلقط الحدث فوراً، يصنف سبب الفشل، يبعت رسالة مهذبة بلينك تحديث الكارت، ويتابع معاه على مراحل، ولو المبلغ كبير ينبه فريق المبيعات فوراً.",
    "nodes": [
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "invoice_id",
      "customer_email",
      "amount_major",
      "attempt_count",
      "failure_reason",
      "status",
      "hosted_url"
    ],
    "sample_payload": {
      "case": "attempt_1_soft_decline",
      "expected_route": "FRIENDLY_REMINDER",
      "event": {
        "data": {
          "object": {
            "id": "in_test_001",
            "amount_due": 29900,
            "attempt_count": 1,
            "customer_email": "billing@smallfund.example",
            "hosted_invoice_url": "https://invoice.stripe.com/i/test_001",
            "last_finalization_error": {
              "code": "insufficient_funds"
            }
          }
        }
      }
    }
  },
  {
    "id": "fin-04",
    "featured": false,
    "name_en": "Automated Receipt & Petty Cash OCR Capture with Slack Approval",
    "name_ar": "سيستم قراءة إيصالات المصروفات النثرية بالـ AI واعتمادها من Slack",
    "industry_en": "Finance & Operations",
    "industry_ar": "المصروفات النثرية والعهد في الشركات",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 800,
    "pilot_usd": 640,
    "agency_comm_usd": 160,
    "hrs_saved_mo": 31,
    "summary_en": "Extracts receipt totals via OCR, maps Chart of Accounts, and routes approvals in Slack",
    "summary_ar": "الموظف يصور فاتورة أو إيصال مصروفات؛ السيستم يقرأ اسم المورد والمبلغ والضريبة بالـ OCR/AI، يربطه بشجرة الحسابات (Chart of Accounts)، ويبعت طلب موافقة في Slack للمدير المباشر.",
    "nodes": [
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "gl_code",
      "gl_name",
      "category",
      "auto_approve_limit_usd",
      "requires_receipt"
    ],
    "sample_payload": {
      "case": "auto_approve_under_500_high_conf",
      "expected_status": "AUTO_APPROVED",
      "ocr": {
        "merchant": "Delta Airlines",
        "receipt_date": "2026-11-14",
        "currency": "USD",
        "subtotal": 410.0,
        "tax_amount": 35.0,
        "total_amount": 445.0,
        "suggested_gl_code": "6100-Travel",
        "confidence": 0.94
      }
    }
  },
  {
    "id": "fin-05",
    "featured": true,
    "name_en": "AI Accounts Payable Invoice Extraction, Duplicate Guard & 3-Way Match",
    "name_ar": "سيستم فحص فواتير الموردين بالـ AI ومنع التكرار والمطابقة الثلاثية (3-Way Match)",
    "industry_en": "Finance & Accounts Payable",
    "industry_ar": "حسابات الموردين والمشتريات",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "QuickBooks",
      "OpenAI",
      "Data Store",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1200,
    "pilot_usd": 960,
    "agency_comm_usd": 240,
    "hrs_saved_mo": 46,
    "summary_en": "Prevents duplicate vendor payments and automates 3-way PO/invoice matching",
    "summary_ar": "بيقرأ فواتير الموردين، يمنع دفع أي فاتورة مرتين (Duplicate Guard)، ويطابق مبلغ الفاتورة مع أمر الشراء (PO) وإذن الاستلام؛ لو مطابق يجهزها للدفع، ولو فيه فرق يحولها لسجل الاستثناءات.",
    "nodes": [
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "vendor_name",
      "invoice_number",
      "total_amount",
      "exception_reason",
      "reference_or_hash",
      "pdf_url"
    ],
    "sample_payload": {
      "case": "clean_3way_match",
      "expected_outcome": "POSTED_TO_ERP",
      "invoice": {
        "vendor_name": "Refinitiv Data Corp",
        "vendor_tax_id": "US-94-3310291",
        "invoice_number": "INV-8821",
        "po_number": "PO-2026-101",
        "total_amount": 2520.0,
        "currency": "USD"
      }
    }
  },
  {
    "id": "fin-06",
    "featured": false,
    "name_en": "Automated Accounts Receivable Aging & Smart Collections Escalation",
    "name_ar": "سيستم متابعة مديونيات العملاء وتحصيل الفواتير المتأخرة ذكياً (AR Collections)",
    "industry_en": "Finance & B2B Collections",
    "industry_ar": "تحصيل مديونيات الشركات B2B",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Xero",
      "HubSpot",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1300,
    "pilot_usd": 1040,
    "agency_comm_usd": 260,
    "hrs_saved_mo": 50,
    "summary_en": "Automates overdue invoice follow-ups with dispute overrides and call queues",
    "summary_ar": "بيراجع أعمار الفواتير المتأخرة يومياً (7 أيام، 15 يوم، 30+ يوم)، يستثني الفواتير اللي عليها نزاع مفتوح (Dispute Override) عشان ميبعتش إيميل غلط لعميل معترض، ويبعت تذكيرات متدرجة ويجدول مكالمات التحصيل.",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "invoice_number",
      "customer_name",
      "dispute_status",
      "notes"
    ],
    "sample_payload": {
      "invoice_number": "INV-AR-501",
      "customer": "Horizon Capital",
      "amount_due": 1200,
      "days_overdue": 10,
      "expected_action": "TIER_1_FRIENDLY"
    }
  },
  {
    "id": "fin-07",
    "featured": true,
    "name_en": "Stripe Payout & Bank Clearing Account Reconciliation Engine",
    "name_ar": "سيستم تسوية تحويلات بوابات الدفع (Stripe) مع الحساب البنكي والعمولات",
    "industry_en": "FinTech & E-Commerce Finance",
    "industry_ar": "التجارة الإلكترونية وشركات المحاسبة السحابية",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Xero",
      "Stripe",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1450,
    "pilot_usd": 1160,
    "agency_comm_usd": 290,
    "hrs_saved_mo": 56,
    "summary_en": "Reconciles Stripe payouts, fees, and refunds against clearing ledgers with variance flags",
    "summary_ar": "بيحل صداع المحاسبين في تسوية مبالغ Stripe/PayPal الصافية مع إجمالي المبيعات بعد خصم العمولات والمرتجعات، ويكتشف أي فرق (Variance) بقرش واحد ويفصله في جدول مراجعة.",
    "nodes": [
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "payout_id",
      "payout_bank_amt",
      "computed_net",
      "variance_abs",
      "status"
    ],
    "sample_payload": {
      "case": "balanced_payout_zero_out",
      "payout_id": "po_balanced_001",
      "payout_bank_amount_cents": 958000,
      "expected_status": "RECONCILED_ZERO_OUT",
      "balance_transactions": [
        {
          "id": "txn_1",
          "type": "charge",
          "amount": 1000000,
          "fee": 29000,
          "net": 971000
        },
        {
          "id": "txn_2",
          "type": "refund",
          "amount": -13000,
          "fee": 0,
          "net": -13000
        },
        {
          "id": "txn_3",
          "type": "payout",
          "amount": -958000,
          "fee": 0,
          "net": -958000
        }
      ]
    }
  },
  {
    "id": "fin-08",
    "featured": false,
    "name_en": "Real-Time Anomaly, Split-Transaction & Fraud Guardrail Monitor",
    "name_ar": "سيستم كشف التلاعب وتقسيم المعاملات المالية المشبوهة لحظياً (Fraud Guardrail)",
    "industry_en": "FinTech & Risk/Compliance",
    "industry_ar": "إدارات المخاطر والرقابة المالية",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1550,
    "pilot_usd": 1240,
    "agency_comm_usd": 310,
    "hrs_saved_mo": 60,
    "summary_en": "Detects split transactions and policy violations in real time with instant Slack/email alerts",
    "summary_ar": "بيراقب حركات كروت الشركات والمصروفات لحظياً، ويكتشف لو موظف قسّم فاتورة كبيرة على كذا حركة صغيرة في نفس اليوم عشان يهرب من سقف الموافقة (Split-Transaction Fraud) ويبعت إنذار فوري.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "txn_id",
      "beneficiary",
      "amount_num",
      "currency",
      "country",
      "risk_score",
      "recommendation"
    ],
    "sample_payload": {
      "case": "split_structuring_critical_hold",
      "expected_action": "HOLD_FOR_REVIEW",
      "txn": {
        "txn_id": "TXN-9910",
        "amount": 4950.0,
        "currency": "USD",
        "beneficiary": "Shell Consulting FZE",
        "country": "CY",
        "is_weekend": true,
        "prior_24h_count": 2
      }
    }
  },
  {
    "id": "fin-09",
    "featured": false,
    "name_en": "Automated Loan Underwriting & DSCR Credit Scoring Ecosystem",
    "name_ar": "منظومة التقييم الائتماني وحساب قدرة سداد القروض للشركات (DSCR Underwriting)",
    "industry_en": "Lending & Commercial Finance",
    "industry_ar": "شركات التمويل والائتمان والبنوك",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store"
    ],
    "price_usd": 2200,
    "pilot_usd": 1760,
    "agency_comm_usd": 440,
    "hrs_saved_mo": 85,
    "summary_en": "Cuts loan underwriting & DSCR scoring from hours to minutes with automated intake and decision routing",
    "summary_ar": "منظومة من سيناريوهين (09A + 09B): الأول بيستقبل طلب التمويل ويحسب نسبة تغطية خدمة الدين (DSCR) والتصنيف الائتماني تلقائياً، والتاني بيدير قرار لجنة الائتمان ويبعت عرض التمويل أو الاعتذار الرسمي.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Webhook / Live Event Trigger",
        "ar": "استقبال البيانات لحظياً (Webhook)"
      },
      {
        "type": "dedup",
        "en": "Store-First Idempotency Guard",
        "ar": "تسجيل فوري ومنع تكرار العمليات"
      },
      {
        "type": "ai",
        "en": "AI Classification & Business Rules",
        "ar": "تحليل البيانات وتطبيق القواعد الذكية"
      },
      {
        "type": "shield",
        "en": "BasicResume API Timeout Protection",
        "ar": "حماية تلقائية ضد انقطاع الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Tier Priority Router",
        "ar": "توجيه المسارات حسب الأهمية والميزانية"
      },
      {
        "type": "alert",
        "en": "Automated Client Email & Slack Sync",
        "ar": "إخطار العميل وفريق العمليات لحظياً"
      }
    ],
    "ledger_columns": [
      "application_id",
      "business_name",
      "requested_amount",
      "dscr",
      "net_margin_pct",
      "runway_months",
      "nsf_count",
      "decision"
    ],
    "sample_payload": {
      "case": "strong_dscr_auto_approve",
      "expected_decision": "AUTO_APPROVED",
      "application": {
        "application_id": "APP-2026-01",
        "business_name": "MedTech Diagnostics LLC",
        "requested_amount": 250000,
        "proposed_monthly_payment": 7500,
        "monthly_revenue": 140000,
        "operating_cash_flow": 22000,
        "existing_debt_service": 4500,
        "ending_cash_balance": 85000,
        "nsf_count": 0
      }
    }
  },
  {
    "id": "fin-10",
    "featured": false,
    "name_en": "Multi-Entity Month-End Close Orchestrator & CFO Board Pack Engine",
    "name_ar": "منظومة تقفيل الحسابات الشهرية وإصدار تقرير مجلس الإدارة المالي (Month-End Close & CFO Pack)",
    "industry_en": "Fractional CFO & Holding Groups",
    "industry_ar": "مكاتب الـ CFO الخارجي والشركات القابضة",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 2400,
    "pilot_usd": 1920,
    "agency_comm_usd": 480,
    "hrs_saved_mo": 92,
    "summary_en": "Compresses month-end close timelines and auto-generates executive CFO board reports",
    "summary_ar": "منظومة من سيناريوهين (10A + 10B): بتتابع مهام تقفيل الشهر المالي خطوة بخطوة وتنبه المتأخرين، وأول ما التقفيل يكمل بتجمع أرقام الأرباح والخسائر مقارنة بالموازنة وتطلع ملخص تنفيذي جاهز للمدير المالي ومجلس الإدارة.",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "close_period",
      "actual_rev",
      "budget_rev",
      "rev_variance_pct",
      "gross_margin_pct",
      "ebitda_net",
      "ending_cash",
      "runway_months"
    ],
    "sample_payload": {
      "close_period": "2026-10",
      "tasks_incomplete": [
        {
          "task_id": "CLS-01",
          "status": "DONE"
        },
        {
          "task_id": "CLS-02",
          "status": "PENDING"
        }
      ],
      "tasks_complete": [
        {
          "task_id": "CLS-01",
          "status": "DONE"
        },
        {
          "task_id": "CLS-02",
          "status": "DONE"
        },
        {
          "task_id": "CLS-03",
          "status": "DONE"
        }
      ],
      "entities": [
        {
          "entity": "US HoldCo",
          "actual_revenue": 420000,
          "budget_revenue": 400000,
          "cogs": 95000,
          "opex": 210000,
          "ending_cash": 1450000
        },
        {
          "entity": "MENA Fintech",
          "actual_revenue": 185000,
          "budget_revenue": 175000,
          "cogs": 42000,
          "opex": 115000,
          "ending_cash": 620000
        }
      ]
    }
  },
  {
    "id": "fin-11",
    "featured": false,
    "name_en": "Automated Payroll Compliance, Commission Splits & Clawback Audit",
    "name_ar": "منظومة حساب عمولات المبيعات واسترداد العمولات ومراجعة الرواتب قبل الصرف",
    "industry_en": "Payroll & Sales Commissions",
    "industry_ar": "إدارات الموارد البشرية والرواتب والمبيعات",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Stripe",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 2300,
    "pilot_usd": 1840,
    "agency_comm_usd": 460,
    "hrs_saved_mo": 88,
    "summary_en": "Eliminates commission disputes and audits pre-payroll exceptions automatically",
    "summary_ar": "منظومة من سيناريوهين (11A + 11B): بتحسب عمولات السيلز حسب الشرائح (Tiers)، ولو عميل لغى عقده بتخصم العمولة تلقائياً (Clawback)، وبتراجع كشف الرواتب قبل الصرف لاكتشاف أي خطأ.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "date",
      "deal_id",
      "rep_id",
      "rep_name",
      "event_type",
      "signed_deal_amount",
      "effective_rate",
      "commission_usd"
    ],
    "sample_payload": {
      "case": "accelerator_verified_rep",
      "deal_id": "DL-101",
      "rep_id": "REP-01",
      "event_type": "closed_won",
      "deal_amount": 50000,
      "expected_commission": 6000.0,
      "expected_status": "PENDING_PAYROLL"
    }
  },
  {
    "id": "fin-12",
    "featured": true,
    "name_en": "Enterprise Tax Audit Readiness, VAT/GST Reconciliation & Compliance Vault",
    "name_ar": "منظومة خزنة الفواتير الضريبية ومطابقة ضريبة القيمة المضافة والاستعداد للفحص الضريبي (VAT Vault)",
    "industry_en": "Tax & Audit Advisory",
    "industry_ar": "مكاتب المحاسبة والضرائب، الإمارات والسعودية وبريطانيا",
    "cat_key": "finance",
    "cat_en": "Finance, CFO & Tax",
    "cat_ar": "المالية والمحاسبة والضرائب",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Data Store",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 2800,
    "pilot_usd": 2240,
    "agency_comm_usd": 560,
    "hrs_saved_mo": 95,
    "summary_en": "Continuously reconciles VAT/GST evidence and chases missing tax receipts before deadlines",
    "summary_ar": "أقوى منظومة محاسبية عندك (3 سيناريوهات 12A + 12B + 12C): بتأرشف كل حركة مالية بمستندها الضريبي، تطابق إقرار ضريبة القيمة المضافة ربع السنوي، وتطارد تلقائياً أي فاتورة ضريبية ناقصة قبل موعد الفحص الضريبي (FTA / ZATCA / HMRC).",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "tax_quarter",
      "txn_id",
      "direction",
      "jurisdiction",
      "counterparty_name",
      "counterparty_email",
      "net_amount",
      "recorded_vat"
    ],
    "sample_payload": {
      "tax_quarter": "2026-Q4",
      "txn_id": "TAX-001",
      "direction": "OUTPUT_SALES",
      "jurisdiction": "UAE-5%",
      "counterparty_name": "Emirates Retail PJSC",
      "counterparty_email": "ap@emiratesretail.example",
      "net_amount": 100000.0,
      "expected_vat_rate": 0.05,
      "recorded_vat": 5000.0,
      "counterparty_tax_id": "TRN-10099112233",
      "receipt_pdf_url": "https://drive.google.com/file/d/tax001",
      "expected_evidence_status": "COMPLETE"
    }
  },
  {
    "id": "core-01",
    "featured": false,
    "name_en": "Real Estate Lead Qualification & Instant Hot-Lead Routing",
    "name_ar": "سيستم تأهيل عملاء العقارات وتوجيه المشترين الجاهزين لحظياً",
    "industry_en": "Real Estate Brokerage",
    "industry_ar": "شركات التسويق والتطوير العقاري",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Google Sheets",
      "Router",
      "Gmail",
      "Real Estate CRM"
    ],
    "price_usd": 650,
    "pilot_usd": 520,
    "agency_comm_usd": 130,
    "hrs_saved_mo": 25,
    "summary_en": "Qualifies property leads by budget tier, sends tailored brochures, and escalates VIP buyers in seconds",
    "summary_ar": "بيستقبل بيانات عملاء العقارات، يقسمهم تلقائياً حسب الميزانية (أقل من 50 ألف، فوق 50 ألف، أو فوق 500 ألف كاش VIP)، يبعت كتالوج مخصص باسم العميل، وينبه مدير المبيعات فوراً على العميل الـ VIP.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Webhook / Live Event Trigger",
        "ar": "استقبال البيانات لحظياً (Webhook)"
      },
      {
        "type": "dedup",
        "en": "Store-First Idempotency Guard",
        "ar": "تسجيل فوري ومنع تكرار العمليات"
      },
      {
        "type": "ai",
        "en": "AI Classification & Business Rules",
        "ar": "تحليل البيانات وتطبيق القواعد الذكية"
      },
      {
        "type": "shield",
        "en": "BasicResume API Timeout Protection",
        "ar": "حماية تلقائية ضد انقطاع الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Tier Priority Router",
        "ar": "توجيه المسارات حسب الأهمية والميزانية"
      },
      {
        "type": "alert",
        "en": "Automated Client Email & Slack Sync",
        "ar": "إخطار العميل وفريق العمليات لحظياً"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "record_id",
      "entity_name",
      "ai_classification",
      "amount_or_score",
      "sla_status",
      "assigned_owner"
    ],
    "sample_payload": {
      "event_id": "EVT-CORE-01-904",
      "company": "Gulf & UK Enterprise Corp",
      "priority_check": "AUTO_EVALUATE",
      "value_usd": 1300
    }
  },
  {
    "id": "core-02",
    "featured": false,
    "name_en": "B2B SaaS Demo Qualification & Synchronous Webhook Routing API",
    "name_ar": "سيستم تأهيل طلبات الـ Demo للشركات والرد اللحظي عبر Webhook API",
    "industry_en": "B2B SaaS",
    "industry_ar": "شركات البرمجيات وخدمات الشركات (B2B SaaS)",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Webhooks",
      "Google Sheets",
      "HubSpot",
      "REST API"
    ],
    "price_usd": 750,
    "pilot_usd": 600,
    "agency_comm_usd": 150,
    "hrs_saved_mo": 29,
    "summary_en": "Store-First CRM logging with instant Enterprise vs Self-Serve routing and real-time HTTP 200 JSON responses",
    "summary_ar": "بيستقبل طلبات حجز الـ Demo عبر Webhook، يسجلها أولاً في قاعدة البيانات (Store-First) لمنع ضياع أي عميل، يصنف حجم الشركة، ويرد على الموقع في نفس الثانية بـ HTTP 200 JSON.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Webhook / Live Event Trigger",
        "ar": "استقبال البيانات لحظياً (Webhook)"
      },
      {
        "type": "dedup",
        "en": "Store-First Idempotency Guard",
        "ar": "تسجيل فوري ومنع تكرار العمليات"
      },
      {
        "type": "ai",
        "en": "AI Classification & Business Rules",
        "ar": "تحليل البيانات وتطبيق القواعد الذكية"
      },
      {
        "type": "shield",
        "en": "BasicResume API Timeout Protection",
        "ar": "حماية تلقائية ضد انقطاع الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Tier Priority Router",
        "ar": "توجيه المسارات حسب الأهمية والميزانية"
      },
      {
        "type": "alert",
        "en": "Automated Client Email & Slack Sync",
        "ar": "إخطار العميل وفريق العمليات لحظياً"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "record_id",
      "entity_name",
      "ai_classification",
      "amount_or_score",
      "sla_status",
      "assigned_owner"
    ],
    "sample_payload": {
      "event_id": "EVT-CORE-02-904",
      "company": "Gulf & UK Enterprise Corp",
      "priority_check": "AUTO_EVALUATE",
      "value_usd": 1500
    }
  },
  {
    "id": "core-03",
    "featured": false,
    "name_en": "Fault-Tolerant Multi-Currency Order Invoice & Live FX Engine",
    "name_ar": "سيستم تجميع الفواتير متعددة العملات مع حماية ضد أعطال الـ API",
    "industry_en": "E-Commerce & Cross-Border Trade",
    "industry_ar": "التجارة الإلكترونية والشحن الدولي",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Webhooks",
      "FX API",
      "BasicResume",
      "Gmail"
    ],
    "price_usd": 700,
    "pilot_usd": 560,
    "agency_comm_usd": 140,
    "hrs_saved_mo": 27,
    "summary_en": "Aggregates multi-line orders with live USD/EGP/EUR FX APIs and Resume error-handling fallbacks",
    "summary_ar": "بيفك أصناف الأوردر بـ Iterator، يجمع الإجمالي بـ Numeric Aggregator، يسحب سعر الصرف الحي (USD/EUR/AED/GBP) مع حماية BasicResume التلقائية، ويصدر الفاتورة النهائية بدون توقف.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Webhook / Live Event Trigger",
        "ar": "استقبال البيانات لحظياً (Webhook)"
      },
      {
        "type": "dedup",
        "en": "Store-First Idempotency Guard",
        "ar": "تسجيل فوري ومنع تكرار العمليات"
      },
      {
        "type": "ai",
        "en": "AI Classification & Business Rules",
        "ar": "تحليل البيانات وتطبيق القواعد الذكية"
      },
      {
        "type": "shield",
        "en": "BasicResume API Timeout Protection",
        "ar": "حماية تلقائية ضد انقطاع الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Tier Priority Router",
        "ar": "توجيه المسارات حسب الأهمية والميزانية"
      },
      {
        "type": "alert",
        "en": "Automated Client Email & Slack Sync",
        "ar": "إخطار العميل وفريق العمليات لحظياً"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "record_id",
      "entity_name",
      "ai_classification",
      "amount_or_score",
      "sla_status",
      "assigned_owner"
    ],
    "sample_payload": {
      "event_id": "EVT-CORE-03-904",
      "company": "Gulf & UK Enterprise Corp",
      "priority_check": "AUTO_EVALUATE",
      "value_usd": 1400
    }
  },
  {
    "id": "core-04",
    "featured": true,
    "name_en": "AI Content Factory & Human-in-the-Loop Approval Pipeline + WhatsApp Extraction",
    "name_ar": "مصنع المحتوى ثنائي اللغة بالـ AI مع موافقة بشرية وتعليق صوتي عربي",
    "industry_en": "EdTech, Media & WhatsApp Operations",
    "industry_ar": "منصات التعليم الإلكتروني وصناعة المحتوى للشركات",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "n8n & Python",
    "tools": [
      "n8n",
      "Python",
      "OpenAI",
      "ElevenLabs TTS",
      "Human-in-the-Loop"
    ],
    "price_usd": 950,
    "pilot_usd": 760,
    "agency_comm_usd": 190,
    "hrs_saved_mo": 37,
    "summary_en": "Automates 30-day AI content calendars, Arabic TTS voiceovers, and custom WhatsApp keyword/OCR extraction",
    "summary_ar": "منظومة هجينة على n8n و Python: بتولّد خطط وسيناريوهات محتوى عربي/إنجليزي بالـ AI، توقف التنفيذ لحين ضغطة الموافقة البشرية (Approve/Edit)، وبعدها تحول النص لصوت عربي احترافي عبر ElevenLabs TTS.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Webhook / Live Event Trigger",
        "ar": "استقبال البيانات لحظياً (Webhook)"
      },
      {
        "type": "dedup",
        "en": "Store-First Idempotency Guard",
        "ar": "تسجيل فوري ومنع تكرار العمليات"
      },
      {
        "type": "ai",
        "en": "AI Classification & Business Rules",
        "ar": "تحليل البيانات وتطبيق القواعد الذكية"
      },
      {
        "type": "shield",
        "en": "BasicResume API Timeout Protection",
        "ar": "حماية تلقائية ضد انقطاع الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Tier Priority Router",
        "ar": "توجيه المسارات حسب الأهمية والميزانية"
      },
      {
        "type": "alert",
        "en": "Automated Client Email & Slack Sync",
        "ar": "إخطار العميل وفريق العمليات لحظياً"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "record_id",
      "entity_name",
      "ai_classification",
      "amount_or_score",
      "sla_status",
      "assigned_owner"
    ],
    "sample_payload": {
      "event_id": "EVT-CORE-04-904",
      "company": "Gulf & UK Enterprise Corp",
      "priority_check": "AUTO_EVALUATE",
      "value_usd": 1900
    }
  },
  {
    "id": "ind-20261124-01",
    "featured": true,
    "name_en": "AI Patient Intake, Urgency Triage & No-Show Waitlist Recovery Engine",
    "name_ar": "سيستم العيادات الذكي: فرز الحالات العاجلة بالـ AI وتعويض الحجوزات الملغاة من قائمة الانتظار",
    "industry_en": "Healthcare & Private Clinics",
    "industry_ar": "العيادات والمراكز الطبية والمستشفيات الخاصة",
    "cat_key": "specialized",
    "cat_en": "Healthcare, Legal & Events",
    "cat_ar": "القطاع الطبي والقانوني والمؤتمرات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1400,
    "pilot_usd": 1120,
    "agency_comm_usd": 280,
    "hrs_saved_mo": 54,
    "summary_en": "Automates patient intake triage, insurance pre-check logging, urgent clinical escalation, and automatic waitlist backfill when cancellations occur.",
    "summary_ar": "بيستقبل حجوزات أو إلغاءات المرضى من الموقع أو واتساب، يمنع تكرار الحجز، يصنف خطورة الحالة بالـ AI (حالة طارئة، حجز عادي، أو إلغاء حجز)، ولو مريض لغى معاده بيدور فوراً في قائمة الانتظار (Waitlist) ويبعت لأول 3 مرضى عرض بحجز الموعد الفاضي عشان العيادة متخسرش الكشف!",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "Timestamp",
      "Full_Name",
      "Phone",
      "Email",
      "Insurance_Provider",
      "Preferred_Date",
      "Urgency",
      "Department"
    ],
    "sample_payload": {
      "full_name": "Omar Hassan",
      "phone": "+971504445566",
      "email": "omar.h@example.com",
      "insurance_provider": "Bupa Global",
      "preferred_date": "2026-11-25 14:30",
      "request_type": "BOOKING",
      "symptoms": "Severe tooth pain and swelling since last night"
    }
  },
  {
    "id": "ind-20261124-02",
    "featured": false,
    "name_en": "Multi-Carrier Shipment Delay Radar & Proactive Client Alert System",
    "name_ar": "رادار تتبع الشحنات والتأخيرات الجمركية وإخطار العملاء تلقائياً وإصدار الفاتورة فور التسليم",
    "industry_en": "Logistics, Freight & Supply Chain",
    "industry_ar": "شركات الشحن الدولي والتخليص الجمركي واللوجستيات",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1650,
    "pilot_usd": 1320,
    "agency_comm_usd": 330,
    "hrs_saved_mo": 63,
    "summary_en": "Polls active freight shipments across carrier APIs, flags customs holds or ETA slips automatically, alerts account managers, and updates clients before they call asking 'Where is my cargo?'",
    "summary_ar": "بيراقب الشحنات النشطة عبر شركات الشحن، يكتشف فوراً لو شحنة اتعطلت في الجمارك أو اتأخرت عن موعد الوصول (ETA)، ينبه مدير العمليات ويبعت إيميل استباقي للعميل قبل ما العميل يتصل يسأل، وأول ما الشحنة تتسلم (POD Delivered) يبعت الفاتورة فوراً لتسريع التحصيل.",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "Tracking_Number",
      "Client_Name",
      "Client_Email",
      "Billing_Email",
      "Origin",
      "Destination",
      "Status",
      "Delivered_At"
    ],
    "sample_payload": {
      "tracking_number": "DXB-992814",
      "status": "CUSTOMS_HOLD",
      "new_eta": "2026-11-28",
      "reason": "Missing commercial invoice attestation"
    }
  },
  {
    "id": "ind-20261124-03",
    "featured": false,
    "name_en": "AI CV Screening, Role-Fit Scoring & Automated Interview Scheduler",
    "name_ar": "سيستم شركات التوظيف: فرز وتقييم الـ CV بالذكاء الاصطناعي وحجز المقابلات تلقائياً لأفضل المرشحين",
    "industry_en": "Recruiting, Staffing & HR Agencies",
    "industry_ar": "شركات التوظيف والـ HR",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1250,
    "pilot_usd": 1000,
    "agency_comm_usd": 250,
    "hrs_saved_mo": 48,
    "summary_en": "Deduplicates incoming applicants, scores CVs against job rubrics in structured JSON via AI, auto-invites top 20% candidates to interview calendars, and updates the ATS tracker in seconds.",
    "summary_ar": "بيستقبل المتقدمين للوظائف، يمنع تكرار نفس المرشح، يقيّم الـ CV بالـ AI من 100 درجة بناءً على متطلبات الوظيفة، يسجل التقييم في شيت الـ ATS، ولو المرشح جايب 80+ يبعتله فوراً لينك حجز مقابلة، ولو بين 60 و79 يحطه في قائمة المراجعة، ولو أقل يبعت إيميل اعتذار مهذب.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "Timestamp",
      "Role_ID",
      "Candidate_Name",
      "Candidate_Email",
      "Fit_Score",
      "Tier",
      "Strengths"
    ],
    "sample_payload": {
      "role_id": "ENG-402",
      "role_title": "Senior Backend Engineer (Python/AWS)",
      "candidate_name": "Nadia Al-Harbi",
      "candidate_email": "nadia.dev@example.com",
      "resume_text": "6 years Python, FastAPI, PostgreSQL, AWS Lambda, led microservices migration for fintech platform."
    }
  },
  {
    "id": "ind-20261125-01",
    "featured": false,
    "name_en": "Multi-Channel Ad Spend Pacing, ROAS Anomaly Guard & Automated Client Report Engine",
    "name_ar": "سيستم وكالات التسويق الرقمي: مراقبة ميزانيات الإعلانات وعائد الـ ROAS لحظياً وإصدار تقارير العملاء تلقائياً",
    "industry_en": "Digital Marketing & Performance Agencies",
    "industry_ar": "وكالات التسويق الرقمي وإعلانات الميديا",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1500,
    "pilot_usd": 1200,
    "agency_comm_usd": 300,
    "hrs_saved_mo": 58,
    "summary_en": "Monitors daily Google Ads & Meta spend pacing against monthly caps, catches ROAS drops before ad spend bleeds, flags scaling winners, and sends automated executive client performance digests.",
    "summary_ar": "بيسحب أداء حملات العملاء اليومي من Google Ads و Meta Ads، يقارن الصرف الفعلي بالميزانية الشهرية وعائد الـ ROAS المستهدف، ولو حملة بتنزف ميزانية وعائدها وقع بيبعت إنذار فوري للميديا باير على Slack، ولو محققة نتائج عالية يقترح زيادة الميزانية، ويبعت تقرير أسبوعي احترافي للعميل تلقائياً.",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿client_id",
      "client_name",
      "contact_first_name",
      "client_email",
      "monthly_budget_gbp",
      "target_roas",
      "send_digest",
      "status"
    ],
    "sample_payload": {
      "client_id": "CL-101",
      "client_name": "Wanderlust Jewellery D2C",
      "spend_mtd": 14950,
      "pacing_pct": 121,
      "roas_7d": 2.6,
      "target_roas": 4.2,
      "send_digest": "YES"
    }
  },
  {
    "id": "ind-20261125-02",
    "featured": false,
    "name_en": "Automated Legal Matter Intake, Conflict-of-Interest Check & Retainer Onboarding Engine",
    "name_ar": "سيستم مكاتب المحاماة والاستشارات القانونية: فحص تعارض المصالح تلقائياً وتأهيل القضايا وإصدار عقود الأتعاب",
    "industry_en": "Law Firms & Legal Operations",
    "industry_ar": "مكاتب المحاماة والاستشارات القانونية",
    "cat_key": "specialized",
    "cat_en": "Healthcare, Legal & Events",
    "cat_ar": "القطاع الطبي والقانوني والمؤتمرات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1850,
    "pilot_usd": 1480,
    "agency_comm_usd": 370,
    "hrs_saved_mo": 71,
    "summary_en": "Screens incoming legal inquiries against historical client/opposing-party conflict registries in seconds, walls off ethical conflicts, auto-provisions matter folders, and dispatches engagement letters.",
    "summary_ar": "بيستقبل طلبات القضايا والاستشارات الجديدة، ويفحص فوراً اسم الخصم والشركات التابعة في سجل العملاء السابقين والحاليين لكشف أي تعارض مصالح (Conflict of Interest) قبل الاطلاع على تفاصيل سرية؛ لو فيه تعارض يوقف الإجراء وينبه الشريك المدير، ولو سليم يفتح فولدر القضية على Drive ويبعت عقد الأتعاب أو رابط حجز الاستشارة.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "﻿record_id",
      "entity_name",
      "role_type",
      "matter_ref",
      "practice_group",
      "active_status"
    ],
    "sample_payload": {
      "prospect_name": "Tariq Al Mansoori",
      "prospect_email": "t.mansoori@example-enterprise.ae",
      "company_name": "Emirates Ventures Group",
      "opposing_party": "Meridian Logistics FZE",
      "matter_summary": "Cross-border share purchase agreement and DIFC shareholder governance advisory."
    }
  },
  {
    "id": "ind-20261125-03",
    "featured": false,
    "name_en": "Smart Guest Pre-Arrival KYC, Housekeeping Turnover Sync & Late-Checkout Upsell Engine",
    "name_ar": "سيستم الفنادق وبيوت العطلات (Holiday Homes): توثيق هويات النزلاء وجدولة فرق النظافة وبيع الترقية والخروج المتأخر تلقائياً",
    "industry_en": "Hospitality, Hotels & Short-Term Rentals",
    "industry_ar": "الفنادق وإدارة بيوت العطلات Airbnb",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1450,
    "pilot_usd": 1160,
    "agency_comm_usd": 290,
    "hrs_saved_mo": 56,
    "summary_en": "Automates passport/ID pre-arrival collection (DET/DTCM compliance), dispatches urgent same-day housekeeping turnovers, and auto-pitches paid early check-in / late-checkout upsells when calendar gaps exist.",
    "summary_ar": "بيستقبل حجوزات Airbnb / Booking / PMS، يتابع رفع جوازات السفر لتصاريح السياحة (DET/DTCM)، يفحص جدول الشقة لو فاضية بعد خروج النزيل عشان يعرض عليه Late Checkout مدفوع يزود أرباح الشركة، ولو فيه تسليم واستلام في نفس اليوم يبعت تنبيه عاجل لفريق النظافة والصيانة.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "reservation_id",
      "unit_code",
      "guest_name",
      "kyc_passport_status",
      "turnover_priority"
    ],
    "sample_payload": {
      "reservation_id": "RES-8841",
      "event_type": "PRE_ARRIVAL_24H",
      "unit_code": "MARINA-2402",
      "unit_name": "Marina Gate Tower 2 - 2BR Sea View",
      "guest_name": "Oliver Bennett",
      "guest_email": "oliver.bennett@example.co.uk",
      "kyc_passport_status": "VERIFIED",
      "lock_pin": "4829#"
    }
  },
  {
    "id": "ind-20261126-01",
    "featured": true,
    "name_en": "Smart E-Commerce Return-to-Exchange Retention, WISMO Deflection & VIP Support Router",
    "name_ar": "سيستم المتاجر الإلكترونية (Shopify/D2C): تحويل المرتجعات لاستبدال أو رصيد شرائي والرد التلقائي على تتبع الشحنات",
    "industry_en": "E-Commerce Retention, Returns & Support",
    "industry_ar": "المتاجر الإلكترونية وخدمة عملاء Shopify",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Shopify",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets"
    ],
    "price_usd": 1350,
    "pilot_usd": 1080,
    "agency_comm_usd": 270,
    "hrs_saved_mo": 52,
    "summary_en": "Deflects 65% of repetitive 'Where is my order?' tickets automatically, pitches bonus store-credit/size-exchange offers before processing cash refunds, and escalates damaged-item VIP claims instantly.",
    "summary_ar": "بيستقبل رسائل وطلبات الإرجاع من عملاء المتجر الإلكتروني، لو العميل بيسأل 'أوردرى فين؟' بيسحب حالة الشحنة ويرد عليه فوراً في ثواني، ولو طالب استرجاع مقاس أو هدية بيعرض عليه استبدال فوري أو رصيد إضافي +15% بدل استرداد الفلوس عشان المتجر يحافظ على مبيعاته، ولو المنتج تالف ينبه خدمة العملاء فوراً.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "order_number",
      "customer_email",
      "classified_intent",
      "order_total_gbp",
      "fulfillment_status"
    ],
    "sample_payload": {
      "order_number": "WL-40921",
      "ticket_type": "RETURN_PORTAL",
      "customer_name": "Sophie Harper",
      "customer_email": "sophie.harper@example.co.uk",
      "customer_message": "Hi, I bought the gold chain necklace as a gift—can I swap it for the longer 18-inch length?"
    }
  },
  {
    "id": "ind-20261126-02",
    "featured": false,
    "name_en": "Automated Property Maintenance Triage, Vendor Dispatch & 90-Day Lease/Ejari Renewal Engine",
    "name_ar": "سيستم شركات إدارة العقارات والأملاك: فرز بلاغات الصيانة الطارئة وإرسال الفنيين وتجديد عقود الإيجار (Ejari) قبل 90 يوم",
    "industry_en": "Real Estate Property Management & Leasing",
    "industry_ar": "إدارة الأملاك والعقارات وتجديد العقود",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1600,
    "pilot_usd": 1280,
    "agency_comm_usd": 320,
    "hrs_saved_mo": 62,
    "summary_en": "Triages tenant AC/plumbing emergencies vs routine maintenance, enforces landlord cost-approval caps automatically, and triggers 90-day RERA/Ejari lease renewal notices so units never sit vacant.",
    "summary_ar": "بيستقبل بلاغات الصيانة من المستأجرين وطلبات تجديد العقود، يصنف العطل بالـ AI (طوارئ تكييف/سباكة أو صيانة عادية)، لو التكلفة التقديرية تحت السقف المسموح يبعت أمر شغل فوري للفني المختص، ولو أعلى يبعت طلب موافقة للمالك الأول، وكمان بيتابع عقود الإيجار ويبعت إخطارات التجديد القانونية (قبل 90 يوم لقوانين RERA/Ejari في دبي).",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "unit_id",
      "tenant_name",
      "category",
      "estimated_aed",
      "landlord_email"
    ],
    "sample_payload": {
      "unit_id": "DT-1804",
      "building_name": "Crystal Tower Business Bay",
      "request_type": "MAINTENANCE",
      "tenant_name": "Karim Nabil",
      "tenant_email": "k.nabil@example.ae",
      "tenant_phone": "+971501234567",
      "landlord_email": "owner@example-investor.ae",
      "description": "AC chiller water leak in master bedroom ceiling, urgent inspection needed."
    }
  },
  {
    "id": "ind-20261126-03",
    "featured": false,
    "name_en": "Turnkey Construction & Fit-Out Subcontractor RFQ, Compliance Guard & Variation Order Engine",
    "name_ar": "سيستم شركات المقاولات والتشطيبات (Fit-Out): مقارنة عروض أسعار المقاولين وفحص التراخيص واعتماد أوامر التغيير (Variation Orders)",
    "industry_en": "Construction, Contracting & Procurement",
    "industry_ar": "شركات المقاولات والتشطيبات والمشتريات الهندسية",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1950,
    "pilot_usd": 1560,
    "agency_comm_usd": 390,
    "hrs_saved_mo": 75,
    "summary_en": "Blocks unapproved scope creep by routing site Variation Orders for written client sign-off before execution, validates subcontractor trade license/insurance expiry, and logs BOQ bid variances automatically.",
    "summary_ar": "بيحمي شركات المقاولات والـ Fit-Out من خسارة الفلوس في التعديلات الإضافية في الموقع (Variation Orders) من غير موافقة مكتوبة من العميل، وكمان بيفحص عروض أسعار مقاولي الباطن والموردين ويتأكد إن رخصهم وتأمينهم ساري قبل الترسية ويسجل كل بند في جدول الكميات BOQ.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "project_code",
      "submission_type",
      "scope_description",
      "quoted_aed",
      "variance_pct"
    ],
    "sample_payload": {
      "project_code": "DH-VILLA-42",
      "submission_ref": "VO-2026-019",
      "submission_type": "VARIATION_ORDER",
      "vendor_id": "VND-JOINERY-01",
      "client_name": "Faisal Al Gurg",
      "client_email": "f.algurg@example.ae",
      "scope_description": "Custom acoustic walnut wall paneling upgrade in Majlis",
      "quoted_aed": 28500,
      "boq_allowance_aed": 25000,
      "days_impact": 4
    }
  },
  {
    "id": "ind-20261127-01",
    "featured": false,
    "name_en": "Automated Insurance Claims FNOL Triage, Missing-Docs Chaser & 60-Day Policy Renewal Engine",
    "name_ar": "سيستم شركات وساطة التأمين: فرز بلاغات التعويضات (FNOL) ومطاردة المستندات الناقصة وتجديد الوثائق قبل 60 يوم",
    "industry_en": "Insurance Brokerage & Claims Processing",
    "industry_ar": "شركات الوساطة التأمينية وإدارة التعويضات",
    "cat_key": "specialized",
    "cat_en": "Healthcare, Legal & Events",
    "cat_ar": "القطاع الطبي والقانوني والمؤتمرات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1650,
    "pilot_usd": 1320,
    "agency_comm_usd": 330,
    "hrs_saved_mo": 63,
    "summary_en": "Validates First Notice of Loss (FNOL) motor/medical claim packs automatically, chases missing police reports or medical invoices in seconds, escalates high-value corporate claims, and triggers 60-day Group Medical/Fleet renewal quotes.",
    "summary_ar": "بيستقبل مطالبات التعويض التأمينية (سيارات، طبي جماعي، ممتلكات)، يتأكد إن المستندات الأساسية كاملة (تقرير الشرطة، الفاتورة الطبية، رقم الوثيقة)، ولو فيه مستند ناقص يبعت للعميل فوراً قائمة بالنواقص بدل ما الملف يترفض من شركة التأمين، وكمان بيتابع تجديد عقود التأمين الجماعي قبل انتهائها بـ 60 يوم.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "policy_number",
      "client_company",
      "policy_line",
      "pack_status",
      "claimed_amount_aed"
    ],
    "sample_payload": {
      "submission_type": "CLAIM_FNOL",
      "claim_or_renewal_ref": "CLM-2026-441",
      "policy_number": "POL-MOT-7740",
      "policy_line": "Commercial Motor Fleet",
      "client_company": "Gulf Distribution FZE",
      "contact_name": "Rami Haddad",
      "client_email": "r.haddad@example.ae",
      "attachments_list": "Emirates ID, Mulkiya registration (Police green/red report missing)",
      "claimed_amount_aed": 32000
    }
  },
  {
    "id": "ind-20261127-02",
    "featured": false,
    "name_en": "Smart Automotive Service Bay Booking, Digital Estimate Sign-Off & 10,000-KM Recall Engine",
    "name_ar": "سيستم مراكز صيانة ومعارض السيارات: حجز الصيانة واعتماد مقايسة الإصلاح إلكترونياً وتذكير الصيانة الدورية (10,000 كم)",
    "industry_en": "Automotive Dealerships & Service Centers",
    "industry_ar": "مراكز صيانة السيارات الفاخرة والتوكيلات",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1400,
    "pilot_usd": 1120,
    "agency_comm_usd": 280,
    "hrs_saved_mo": 54,
    "summary_en": "Turns technician diagnostic notes into clear customer estimate sign-off emails so cars don't sit idle on lifts waiting for phone calls, and automates 6-month / 10,000-KM periodic service recalls.",
    "summary_ar": "بيحل أكبر مشكلة في مراكز صيانة السيارات: العربية بتفضل مرفوعة على الـ Lift مستنية موافقة العميل بالتليفون على قطع الغيار! السيستم بيحول تقرير الفحص لإيميل مقايسة واضح بضغطة موافقة، يبلّغ قطع الغيار فور الاعتماد، وبعد 6 شهور (أو 10,000 كم) يبعت تذكير تلقائي للعميل بموعد الصيانة الدورية الجاية.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "job_card_no",
      "vehicle_make_model",
      "plate_number",
      "stage",
      "estimate_total_aed"
    ],
    "sample_payload": {
      "job_card_no": "JC-8812",
      "stage": "ESTIMATE_READY",
      "bay_no": "Bay 3",
      "vehicle_make_model": "Porsche Cayenne GTS",
      "plate_number": "DXB-R-44219",
      "owner_name": "Omar Al Suwaidi",
      "owner_email": "o.suwaidi@example.ae",
      "tech_notes": "Front brake pads at 15%, front rotors lipped, minor coolant thermostat housing seep, AC gas recharge recommended.",
      "estimate_total_aed": 4850
    }
  },
  {
    "id": "ind-20261127-03",
    "featured": false,
    "name_en": "High-Ticket Dental & Aesthetic Consultation Nurture, Deposit Guard & 6-Month Hygiene Recall Engine",
    "name_ar": "سيستم عيادات الأسنان والتجميل: متابعة خطط العلاج التجميلي (Veneers/Invisalign) وتأكيد العربون وتذكير المتابعة الدورية",
    "industry_en": "Dental & Aesthetic Medical Clinics",
    "industry_ar": "عيادات تجميل الأسنان والجلدية والليزر",
    "cat_key": "specialized",
    "cat_en": "Healthcare, Legal & Events",
    "cat_ar": "القطاع الطبي والقانوني والمؤتمرات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1500,
    "pilot_usd": 1200,
    "agency_comm_usd": 300,
    "hrs_saved_mo": 58,
    "summary_en": "Converts undecided Veneers/Invisalign/Implant consultations with personalized post-consult follow-ups, secures chair-time deposits for 2+ hour cosmetic procedures, and automates 6-month hygiene/touch-up recalls.",
    "summary_ar": "مخصص لعيادات تجميل الأسنان والليزر: بيركز على المرضى اللي عملوا كشف Veneers أو Invisalign أو زراعة أسنان ولسه مقررش يبدأوا خطة العلاج، فبيبعتلهم ملخص خطة العلاج وخيارات التقسيط تلقائياً، يتابع دفع العربون لحماية وقت كرسي الدكتور في الجلسات الطويلة، ويبعت تذكير التنظيف أو جلسة الـ Touch-up كل 6 شهور.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "patient_id",
      "patient_name",
      "treatment_type",
      "plan_value_aed",
      "stage"
    ],
    "sample_payload": {
      "patient_id": "PT-3310",
      "patient_name": "Layla Al Hashimi",
      "patient_email": "layla.h@example.ae",
      "doctor_name": "Kareem",
      "treatment_type": "Porcelain Veneers (10 Units)",
      "plan_value_aed": 22000,
      "stage": "CONSULT_PENDING_DECISION"
    }
  },
  {
    "id": "ind-20261128-01",
    "featured": true,
    "name_en": "B2B CRM Lead Enrichment, ICP Fit Scoring & 5-Minute Speed-to-Lead SLA Escalation Engine",
    "name_ar": "سيستم فرق المبيعات والـ CRM للشركات: إثراء بيانات العملاء المحتملين وتقييمهم بالـ AI ومراقبة سرعة الرد (5 دقايق SLA)",
    "industry_en": "B2B Sales, CRM & Outbound Operations",
    "industry_ar": "إدارات مبيعات الشركات وأنظمة الـ CRM",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1550,
    "pilot_usd": 1240,
    "agency_comm_usd": 310,
    "hrs_saved_mo": 60,
    "summary_en": "Enriches inbound B2B leads by domain, scores ICP fit (0-100) via AI, routes SQLs to Account Executives in under 15 seconds, and escalates unworked hot leads if untouched after 5 minutes.",
    "summary_ar": "بيستقبل العملاء الجدد في الـ CRM، يسحب بيانات شركتهم وعدد الموظفين من الدومين تلقائياً، يقيّم مدى مناسبتهم بالـ AI من 100 درجة، يوجه العملاء الكبار فوراً لمندوب المبيعات على Slack مع إيميل ترحيبي لحجز ميتنج، ولو المندوب متواصلش خلال 5 دقايق يصعّد تنبيه لمدير المبيعات.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "company_name",
      "work_email",
      "employees",
      "icp_score",
      "segment"
    ],
    "sample_payload": {
      "full_name": "James Whitaker",
      "first_name": "James",
      "work_email": "james@apexfreight.co.uk",
      "company_name": "Apex Freight Tech Ltd",
      "company_domain": "apexfreight.co.uk",
      "inquiry_note": "Looking to automate multi-rep HubSpot pipeline handoffs across 25 sales reps."
    }
  },
  {
    "id": "ind-20261128-02",
    "featured": false,
    "name_en": "SaaS Customer Onboarding Milestone Tracker, Usage-Drop Health Radar & Proactive Churn Rescue Engine",
    "name_ar": "سيستم شركات الـ SaaS: متابعة خطوات تفعيل العميل الجديد واكتشاف خطر إلغاء الاشتراك (Churn Radar) مبكراً",
    "industry_en": "SaaS Customer Onboarding & Churn Prevention",
    "industry_ar": "شركات البرمجيات ونجاح العملاء Customer Success",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1750,
    "pilot_usd": 1400,
    "agency_comm_usd": 350,
    "hrs_saved_mo": 67,
    "summary_en": "Monitors SaaS workspace onboarding completion and 14-day usage drops daily, nudges stalled users with targeted setup guides, and alerts CSMs weeks before an at-risk enterprise account cancels.",
    "summary_ar": "بيفحص نشاط حسابات العملاء في شركات الـ SaaS يومياً: لو عميل جديد اشترك ومكملش خطوات الإعداد الأساسية يبعتله فيديو مساعدة مخصص للخطوة اللي واقف عندها، ولو عميل قديم استخدامه قل فجأة بأكتر من 50% (علامة إنه هيلغي الاشتراك) ينبه فريق Customer Success فوراً عشان ينقذوا الحساب قبل ما يلغي!",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿workspace_id",
      "account_name",
      "champion_name",
      "champion_email",
      "mrr_usd",
      "subscription_status"
    ],
    "sample_payload": {
      "workspace_id": "WS-501",
      "account_name": "NorthStar Logistics UK",
      "mrr_usd": 890,
      "onboarding_pct": 45,
      "active_seats_delta_pct": -52,
      "health_state": "CHURN_RISK"
    }
  },
  {
    "id": "ind-20261128-03",
    "featured": false,
    "name_en": "Automated Student Admissions Triage, Document Verification & Tuition Installment Reminder Engine",
    "name_ar": "سيستم الأكاديميات والجامعات ومنصات التدريب: فرز طلبات القبول ومراجعة أوراق الطلاب ومتابعة أقساط المصروفات تلقائياً",
    "industry_en": "Education, Online Academies & Student Admissions",
    "industry_ar": "الأكاديميات التعليمية والمراكز التدريبية",
    "cat_key": "revops",
    "cat_en": "SaaS, CRM & Agencies",
    "cat_ar": "المبيعات والوكالات والـ SaaS",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1350,
    "pilot_usd": 1080,
    "agency_comm_usd": 270,
    "hrs_saved_mo": 52,
    "summary_en": "Evaluates student cohort applications instantly, chases missing ID/transcript documents automatically, provisions LMS onboarding once deposit clears, and automates tuition installment reminders.",
    "summary_ar": "بينظم دورة قبول الطلاب في الأكاديميات والمراكز التدريبية: بيستقبل استمارة التقديم، يراجع الشروط والأوراق بالـ AI، لو ناقصة يبعت للطالب يكملها، ولو مقبول يبعتله رابط دفع القسط الأول أو مقابلة القبول، ويتابع مواعيد الأقساط الشهرية عشان الإدارة متضيعش وقتها في الملاحقة اليدوية.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "student_name",
      "applicant_email",
      "program_name",
      "event_stage",
      "installment_due_usd"
    ],
    "sample_payload": {
      "student_name": "Nadia Al Mansoor",
      "applicant_email": "nadia.m@example.ae",
      "program_name": "Executive Data & AI Diploma",
      "cohort_code": "COHORT-JAN-2027",
      "docs_status": "COMPLETE",
      "event_stage": "NEW_APPLICATION_QUALIFIED",
      "installment_due_usd": 650
    }
  },
  {
    "id": "ind-20261129-01",
    "featured": false,
    "name_en": "B2B Conference VIP Registration, QR Badge Provisioning & Exhibitor Deliverable Engine",
    "name_ar": "سيستم شركات تنظيم المؤتمرات والمعارض: تأهيل حضور الـ VIP وإصدار بطاقات الدخول QR ومتابعة رعاة المعرض تلقائياً",
    "industry_en": "Event Management & Conference Operations",
    "industry_ar": "شركات تنظيم المؤتمرات والمعارض والفعاليات",
    "cat_key": "specialized",
    "cat_en": "Healthcare, Legal & Events",
    "cat_ar": "القطاع الطبي والقانوني والمؤتمرات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1600,
    "pilot_usd": 1280,
    "agency_comm_usd": 320,
    "hrs_saved_mo": 62,
    "summary_en": "Classifies C-Suite/VIP conference registrants automatically, dispatches instant QR e-badges, chases missing exhibitor booth artwork/AV deliverables before print deadlines, and alerts VIP protocol hosts.",
    "summary_ar": "بينظم عمليات المؤتمرات والمعارض الكبرى: بيستقبل تسجيلات الحضور والعارضين، يكتشف تلقائياً كبار الشخصيات والمديرين التنفيذيين (VIP / C-Suite) عشان يبعتلهم دعوة صالة كبار الزوار وبطاقة QR فورية، وكمان بيتابع الشركات الراعية والعارضة لاستلام شعاراتهم وتصميمات الأجنحة قبل موعد الطباعة.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "event_code",
      "full_name",
      "organization",
      "badge_tier",
      "booth_assets_status"
    ],
    "sample_payload": {
      "event_code": "DXB-SUMMIT-27",
      "event_name": "MENA Future Trade & AI Summit",
      "full_name": "Saeed Al Falasi",
      "delegate_email": "s.alfalasi@example.ae",
      "job_title": "Chief Executive Officer",
      "organization": "Emirates FinTech Group",
      "reg_type": "EXECUTIVE",
      "stand_no": "H4-B12",
      "booth_assets_status": "N/A"
    }
  },
  {
    "id": "ind-20261129-02",
    "featured": false,
    "name_en": "Smart Factory Raw-Material Reorder Point Radar, Lead-Time Buffer & Automated Supplier PO Engine",
    "name_ar": "سيستم المصانع وخطوط الإنتاج: مراقبة الحد الأدنى لخامات التصنيع وإصدار أوامر الشراء التلقائية قبل توقف الإنتاج",
    "industry_en": "Manufacturing & Inventory Replenishment",
    "industry_ar": "المصانع وتخطيط الخامات وإدارة المخازن",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "BasicResume",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1850,
    "pilot_usd": 1480,
    "agency_comm_usd": 370,
    "hrs_saved_mo": 71,
    "summary_en": "Audits raw-material & packaging stock against daily production burn rate and supplier lead times, auto-dispatches draft/approved Purchase Orders before stockouts occur, and flags critical line-stoppage risks.",
    "summary_ar": "بيراقب أرصدة المواد الخام ومواد التعبئة في مخازن المصنع يومياً مقارنة بمعدل السحب اليومي ومدة توريد المورد (Lead Time)؛ أول ما الصنف يقرب من حد الأمان بيجهز ويبعت أمر شراء (PO) تلقائياً للمورد المعتمد، ولو الرصيد يكفي أقل من 5 أيام إنتاج بيبعت إنذار عاجل لمدير المصنع والمشتريات.",
    "nodes": [
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "﻿sku_code",
      "sku_name",
      "on_hand_qty",
      "reorder_point_qty",
      "daily_burn_qty",
      "lead_time_days",
      "moq_qty",
      "preferred_supplier"
    ],
    "sample_payload": {
      "sku_code": "RM-PET-402",
      "sku_name": "Food-Grade PET Preform 28mm",
      "on_hand_qty": 12000,
      "reorder_point_qty": 20000,
      "daily_burn_qty": 3000,
      "lead_time_days": 7,
      "moq_qty": 25000,
      "preferred_supplier": "Gulf Polymer Packaging",
      "supplier_email": "orders@example-supplier.ae"
    }
  },
  {
    "id": "ind-20261129-03",
    "featured": true,
    "name_en": "Cross-Border Import/Export Commercial Invoice, Packing List & Customs HS-Code Pre-Clearance Engine",
    "name_ar": "سيستم شركات الاستيراد والتصدير: مطابقة الفاتورة التجارية وبيان العبوة وأكواد الجمارك (HS Code) لمنع غرامات الأرضيات",
    "industry_en": "Import / Export & Customs Documentation",
    "industry_ar": "الاستيراد والتصدير ومستندات التخليص الجمركي",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1900,
    "pilot_usd": 1520,
    "agency_comm_usd": 380,
    "hrs_saved_mo": 73,
    "summary_en": "Cross-checks Commercial Invoices, Packing Lists, Bill of Lading weights, and 8-digit HS Codes before vessel arrival—preventing port customs holds and expensive container demurrage fees.",
    "summary_ar": "بيفحص مستندات الشحنة الدولية قبل وصول المركب أو الطيارة للميناء: بيطابق الوزن الإجمالي وعدد الطرود وقيمة البضاعة وأكواد التعريفة الجمركية (HS Codes) وشهادة المنشأ بين الفاتورة التجارية وبيان العبوة والبوليصة؛ لو فيه أي اختلاف ينبه المورد فوراً لتعديله قبل التقديم للجمارك عشان الشركة متدفعش غرامات أرضيات (Demurrage)، ولو سليم يبعت الملف جاهز للمخلص الجمركي.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "alert",
        "en": "Instant Slack Team SLA Alert",
        "ar": "تنبيه فوري لفريق العمل على Slack"
      }
    ],
    "ledger_columns": [
      "﻿timestamp",
      "bl_awb_number",
      "port_of_discharge",
      "hs_code",
      "audit_status",
      "discrepancy_note"
    ],
    "sample_payload": {
      "bl_awb_number": "MAEU-99284710",
      "port_of_discharge": "Jebel Ali Port",
      "hs_code": "8471.30.00",
      "invoice_gross_kg": 14820,
      "packing_list_gross_kg": 14962,
      "coo_attached": "YES",
      "shipper_email": "docs@example-exporter.de",
      "customs_broker_email": "clearance@example-broker.ae"
    }
  },
  {
    "id": "ind-20261130-01",
    "featured": false,
    "name_en": "Commercial Solar & EPC Site Survey Triage, Inverter Fault Telemetry & Grid-Permit SLA Engine",
    "name_ar": "سيستم شركات الطاقة الشمسية والـ EPC: تأهيل معاينات الأسطح ومراقبة تصاريح ربط الشبكة وأعطال الإنفرتر لحظياً",
    "industry_en": "Solar, Renewable Energy & Field Services",
    "industry_ar": "شركات الطاقة الشمسية والطاقة المتجددة والخدمات الميدانية",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1750,
    "pilot_usd": 1400,
    "agency_comm_usd": 350,
    "hrs_saved_mo": 67,
    "summary_en": "Calculates commercial rooftop kWp capacity and payback automatically to fast-track 100kWp+ EPC surveys, chases stalled utility grid-connection permits (DEWA Shams / DNO G99), and dispatches O&M field engineers on live inverter fault alerts.",
    "summary_ar": "بيدير دورة مشاريع الطاقة الشمسية التجارية والصناعية (C&I Solar EPC): بيحسب القدرة التقديرية بالكيلووات (kWp) وفترة استرداد التكلفة تلقائياً من مساحة السطح وفاتورة الكهرباء عشان يسرّع حجز المعاينة الهندسية للمصانع والمخازن، وبيتابع تصاريح ربط الشبكة، وكمان بيرصد أعطال الإنفرتر لحظياً ويبعت مهندس الصيانة قبل ما العميل يشتكي من ضعف التوليد.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "site_id",
      "client_company",
      "roof_area_sqm",
      "estimated_kwp",
      "event_classification",
      "grid_permit_status",
      "assigned_action"
    ],
    "sample_payload": {
      "site_id": "SOL-DXB-401",
      "event_type": "NEW_COMMERCIAL_SURVEY",
      "client_company": "Al Quoz Cold Storage LLC",
      "contact_name": "Tariq Al Mansoori",
      "contact_email": "facilities@example-coldstorage.ae",
      "roof_area_sqm": 3800,
      "monthly_electricity_bill_aed": 68000,
      "grid_utility": "DEWA Shams Dubai",
      "inverter_fault_code": "",
      "permit_days_pending": 0
    }
  },
  {
    "id": "ind-20261130-02",
    "featured": false,
    "name_en": "Multi-Brand Restaurant & Cloud Kitchen Delivery Aggregator Payout Reconciler & Food-Cost Waste Guard",
    "name_ar": "سيستم المطاعم والـ Cloud Kitchens: تسوية عمولات تطبيقات التوصيل وكشف خصومات المرتجعات وانحراف تكلفة الخامات",
    "industry_en": "Restaurants, Cloud Kitchens & Franchise Ops",
    "industry_ar": "سلاسل المطاعم والـ Cloud Kitchens وإدارة الفرنشايز",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية والشحن والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1500,
    "pilot_usd": 1200,
    "agency_comm_usd": 300,
    "hrs_saved_mo": 58,
    "summary_en": "Reconciles Talabat, Deliveroo, Careem, and UberEats weekly payouts against POS gross sales, auto-flags unfair order-rejection/refund deductions before the 7-day dispute window closes, and alerts kitchen ops when branch food-cost variance exceeds 3%.",
    "summary_ar": "بيحمي هوامش ربح المطاعم والـ Cloud Kitchens من تسريب الفلوس في اتجاهين: أولاً بيراجع كشوف تحويلات تطبيقات التوصيل (Talabat / Deliveroo / Careem / UberEats) مقارنة بمبيعات الـ POS ويكتشف أي خصومات مرتجعات غير مبررة أو عمولات زيادة عشان يجهز ملف اعتراض رسمي قبل قفل مهلة الـ 7 أيام، وثانياً بيكشف أي فرع زادت فيه نسبة هدر الخامات (Food Cost Variance) عن 3% يومياً.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "branch_code",
      "brand_name",
      "aggregator",
      "pos_gross_sales",
      "net_payout_received",
      "disputed_deductions",
      "cogs_variance_pct"
    ],
    "sample_payload": {
      "branch_code": "DXB-JLT-K1",
      "settlement_date": "2026-11-30",
      "brand_name": "Smash & Sear Burgers",
      "platform": "Deliveroo",
      "pos_gross_sales": 48200,
      "contracted_commission_pct": 27.0,
      "actual_deducted_fees_and_refunds": 16250,
      "unverified_customer_refunds": 2180,
      "theoretical_vs_actual_cogs_variance_pct": 1.8,
      "finance_ops_email": "finance@example-kitchens.ae"
    }
  },
  {
    "id": "ind-20261130-03",
    "featured": false,
    "name_en": "Architecture & Interior Design Stage-Gate Sign-Off, Revision Cap Guard & Milestone Billing Engine",
    "name_ar": "سيستم مكاتب العمارة والتصميم الداخلي: اعتماد مراحل التصميم ومنع التعديلات المفتوحة وإصدار فواتير الدفعات تلقائياً",
    "industry_en": "Architecture, Interior Design & Project Billing",
    "industry_ar": "مكاتب العمارة والتصميم الداخلي وفوترة مراحل المشاريع",
    "cat_key": "realestate",
    "cat_en": "Real Estate, Design & EPC",
    "cat_ar": "العقارات والمقاولات والطاقة",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Data Store",
      "BasicResume",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1800,
    "pilot_usd": 1440,
    "agency_comm_usd": 360,
    "hrs_saved_mo": 69,
    "summary_en": "Automates RIBA/Concept/3D/IFC client design sign-offs, triggers stage-gate milestone invoices the instant a deliverable is approved, and blocks unpaid endless design revisions when clients exceed contracted revision caps.",
    "summary_ar": "بيحمي وقت وأرباح مكاتب الاستشارات المعمارية والتصميم الداخلي: أول ما العميل يعتمد مرحلة تصميم (Concept أو 3D Renders أو رسومات تنفيذية IFC) بيبعت فاتورة دفعة المرحلة التالية فوراً ويفتح المرحلة الجديدة للفريق، ولو العميل طلب تعديلات أكتر من العدد المتفق عليه في العقد (مثلاً بعد التعديل الثاني) بيوقف استنزاف ساعات المهندسين ويبعت عرض رسمي باعتماد رسوم التعديل الإضافي الأول.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Real-Time Webhook / Event Trigger",
        "ar": "استقبال الحدث لحظياً (Webhook Trigger)"
      },
      {
        "type": "dedup",
        "en": "Idempotency Data Store Guard",
        "ar": "فحص عدم التكرار (Data Store Dedup)"
      },
      {
        "type": "ai",
        "en": "AI / API Structured JSON Evaluator",
        "ar": "تحليل وتصنيف ذكي بالـ AI بصيغة JSON"
      },
      {
        "type": "shield",
        "en": "BasicResume Fault-Tolerant Fallback",
        "ar": "درع الحماية التلقائي ضد أعطال الـ API"
      },
      {
        "type": "ledger",
        "en": "Audit-Ready ERP / Sheets Ledger",
        "ar": "توثيق فوري في سجل المراجعة المالي/التشغيلي"
      },
      {
        "type": "router",
        "en": "Multi-Branch Conditional SLA Router",
        "ar": "موزّع المسارات الذكي حسب الأولوية (Router)"
      },
      {
        "type": "action",
        "en": "Automated Branded HTML Email Dispatch",
        "ar": "إرسال إيميل رسمي مخصص تلقائياً"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "project_code",
      "client_name",
      "design_stage",
      "revision_no",
      "included_revisions_cap",
      "milestone_fee_usd",
      "routing_decision"
    ],
    "sample_payload": {
      "project_code": "ARC-DIFC-09",
      "client_name": "Vela Hospitality Group",
      "client_email": "development@example-hospitality.ae",
      "design_stage": "Stage 2 — 3D Visualization & Moodboards",
      "client_response": "APPROVED",
      "revision_no": 2,
      "included_revisions_cap": 2,
      "next_milestone_amount": "AED 65,000",
      "additional_revision_rate": "AED 4,500"
    }
  },
  {
    "id": "ind-20261211-01",
    "featured": true,
    "name_en": "MSP Critical P1 Incident SLA Triage, Out-of-Scope Billable Work Guard & Xero Overage Billing Engine",
    "name_ar": "سيستم شركات إدارة الـ IT والأمن السيبراني (MSP): فرز بلاغات الطوارئ P1 خلال ثوانٍ ومنع الساعات المجانية خارج العقد وفوترتها على Xero",
    "industry_en": "IT Managed Services (MSP) & Cybersecurity Ops",
    "industry_ar": "شركات إدارة الـ IT والدعم الفني والأمن السيبراني (MSP)",
    "cat_key": "revops",
    "cat_en": "Sales, CRM & Agencies",
    "cat_ar": "المبيعات والـ CRM والوكالات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "OpenAI",
      "Xero",
      "Data Store",
      "Google Sheets",
      "Slack",
      "Gmail"
    ],
    "price_usd": 1750,
    "pilot_usd": 1400,
    "agency_comm_usd": 350,
    "hrs_saved_mo": 42,
    "summary_en": "Pages L3 engineers within 15-min SLA on P1 security/tenant outages while catching out-of-scope project tickets before unbilled MSP hours are lost—auto-sending Xero overage quotes.",
    "summary_ar": "بيفرز تذاكر الدعم الفني لشركات الـ MSP لحظياً: يصعّد طوارئ الاختراقات وتوقف السيرفرات (P1) لمهندس L3 في ثوانٍ لحماية الـ SLA، ويكشف الطلبات والمشاريع اللي خارج عقد الصيانة الشهري قبل ما تتنفذ مجاناً ويبعت تسعيرة Xero لاعتماد العميل تلقائياً.",
    "nodes": [
      {
        "type": "trigger",
        "en": "PSA Ticket Webhook (HaloPSA / ConnectWise / Jira SM)",
        "ar": "استقبال تذكرة الدعم لحظياً (HaloPSA / ConnectWise / Jira)"
      },
      {
        "type": "shield",
        "en": "Idempotent Data Store Ticket + Tenant Dedup Lock",
        "ar": "قفل منع تكرار التذكرة في Data Store"
      },
      {
        "type": "ai",
        "en": "AI P1 Severity & Contract Scope Classifier (BasicResume Protected)",
        "ar": "تصنيف خطورة البلاغ وفحص نطاق العقد بالـ AI مع حماية BasicResume"
      },
      {
        "type": "ledger",
        "en": "Store-First MSP SLA & Billable Overage Recovery Ledger",
        "ar": "تسجيل فوري في سجل الـ SLA واسترداد الساعات القابلة للفوترة"
      },
      {
        "type": "router",
        "en": "3-Way SLA Router (P1 Outage / Out-of-Scope Xero Quote / BAU L1)",
        "ar": "موزّع المسارات (طوارئ P1 / تسعيرة Xero خارج العقد / دعم اعتيادي)"
      },
      {
        "type": "alert",
        "en": "Instant #msp-p1-noc Slack Escalation & Revenue Recovery Alert",
        "ar": "تنبيه فوري لفريق الطوارئ وحسابات العقود على Slack"
      },
      {
        "type": "action",
        "en": "Automated P1 SLA Confirmation or 1-Click Xero Quote Approval Email",
        "ar": "إرسال تأكيد طوارئ P1 أو إيميل اعتماد تسعيرة Xero تلقائياً"
      }
    ],
    "ledger_columns": [
      "timestamp",
      "psa_ticket_id",
      "client_name",
      "contract_tier",
      "classification",
      "sla_target_mins",
      "est_billable_hours",
      "overage_quote_usd"
    ],
    "sample_payload": {
      "case": "out_of_scope_weekend_azure_migration",
      "expected_route": "OUT_OF_SCOPE_BILLABLE",
      "payload": {
        "psa_ticket_id": "MSP-9412",
        "tenant_domain": "mayfairlegal.co.uk",
        "client_name": "Mayfair Legal Partners LLP",
        "contract_tier": "BAU_Helpdesk_Only",
        "requester_name": " Oliver Grant",
        "requester_email": "it-poc@mayfairlegal.example",
        "subject": "Weekend migration of 45 mailboxes + new Azure Virtual Desktop host pool",
        "description": "Hi team, please set up a new Azure Virtual Desktop pool and migrate 45 finance & partner users this Sunday before 8 AM Monday."
      }
    }
  },
  {
    "id": "ind-20261213-01",
    "featured": true,
    "name_en": "Odoo ERP, Shopify & Xero Bi-Directional Order, Stock Reserve & Multi-Tax Reconciliation Engine",
    "name_ar": "سيستم ربط Odoo ERP مع Shopify و Xero: مزامنة الطلبات وحجز المخزون وتسوية الضرائب متعددة العملات تلقائياً",
    "industry_en": "Odoo ERP, Wholesale & Omnichannel E-Commerce",
    "industry_ar": "شركات Odoo ERP والتجارة متعددة القنوات والمخازن",
    "cat_key": "supplychain",
    "cat_en": "Supply Chain, E-Com & F&B",
    "cat_ar": "التجارة الإلكترونية، التوريد والمطاعم",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "Odoo",
      "Shopify",
      "Xero",
      "OpenAI",
      "Data Store",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1850,
    "pilot_usd": 1480,
    "agency_comm_usd": 370,
    "hrs_saved_mo": 46,
    "summary_en": "Syncs Shopify Plus & B2B orders bi-directionally with Odoo ERP & Xero—reserving warehouse stock instantly, blocking duplicate sale.order webhooks via Data Store, and catching VAT/FTA rounding variances.",
    "summary_ar": "يربط متاجر Shopify Plus وطلبات الجملة مباشرةً مع Odoo ERP و Xero: يحجز المخزون لحظياً، ويمنع تكرار أوامر البيع عبر Data Store، ويكتشف فروقات الضرائب وتعدد العملات محمياً بدرع BasicResume.",
    "nodes": [
      {
        "type": "trigger",
        "en": "Shopify Plus / B2B Order & Payment Webhook",
        "ar": "استقبال طلب الشراء والدفع لحظياً (Shopify / B2B Webhook)"
      },
      {
        "type": "dedup",
        "en": "Idempotent Data Store Order Lock (order_id + channel)",
        "ar": "قفل Data Store لمنع تكرار أوامر البيع أو خصم المخزون مرتين"
      },
      {
        "type": "ai",
        "en": "AI SKU, Multi-Warehouse & UK VAT / UAE FTA Tax Validator",
        "ar": "محرك الذكاء الاصطناعي لمطابقة الأصناف والمخزن وكود الضريبة (VAT/FTA)"
      },
      {
        "type": "shield",
        "en": "BasicResume Odoo JSON-RPC / API 502 Outage Shield",
        "ar": "درع BasicResume لحماية الطلبات عند صيانة Odoo أو بطء الـ API"
      },
      {
        "type": "ledger",
        "en": "Store-First CFO Multi-Currency Reconciliation Ledger",
        "ar": "تسجيل فوري في دفتر المراجعة المالي قبل الترحيل"
      },
      {
        "type": "action",
        "en": "Odoo sale.order Stock Reserve + Xero Invoice + Slack Alert",
        "ar": "إنشاء أمر بيع وحجز مخزون في Odoo + فاتورة Xero + تنبيه Slack"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "order_id",
      "source_channel",
      "customer_company",
      "currency",
      "gross_total",
      "tax_code",
      "warehouse_id",
      "odoo_so_ref",
      "xero_invoice_status",
      "variance_flag"
    ],
    "sample_payload": {
      "order_id": "SHP-99412",
      "source_channel": "Shopify_Plus_UK",
      "customer_company": "Mayfair Home Retail Ltd",
      "currency": "GBP",
      "gross_total": 4280.0,
      "tax_amount": 713.33,
      "skus": [
        {
          "sku": "OD-SKU-410",
          "qty": 12,
          "warehouse": "WH_LONDON_01"
        }
      ],
      "country_code": "GB"
    }
  },
  {
    "id": "ind-20261220-01",
    "featured": true,
    "name_en": "HubSpot Closed-Won Quote-to-Cash, Xero Multi-Currency Retainer Invoicing & Client Onboarding Engine",
    "name_ar": "سيستم ربط HubSpot مع Xero و Stripe: أتمتة إغلاق الصفقات (Quote-to-Cash) وفوترة العقود وتجهيز غرفة العميل تلقائياً",
    "industry_en": "B2B RevOps, Consulting & HubSpot Quote-to-Cash",
    "industry_ar": "عمليات الإيرادات (RevOps) وشركاء HubSpot والوكالات الاستشارية",
    "cat_key": "revops",
    "cat_en": "Sales, CRM & Agencies",
    "cat_ar": "المبيعات والـ CRM والوكالات",
    "platform": "Make.com",
    "tools": [
      "Make.com",
      "HubSpot",
      "Xero",
      "Stripe",
      "OpenAI",
      "Data Store",
      "Google Sheets",
      "Slack"
    ],
    "price_usd": 1750,
    "pilot_usd": 1400,
    "agency_comm_usd": 350,
    "hrs_saved_mo": 48,
    "summary_en": "Audits signed MSA/PO & UK VAT / UAE FTA tax IDs the moment a HubSpot deal hits Closed-Won, blocks duplicate or unverified billing, issues multi-currency Xero deposit/retainer invoices + Stripe Payment Links, and launches client onboarding.",
    "summary_ar": "يربط صفقات HubSpot المغلقة (Closed-Won) مباشرةً مع Xero و Stripe: يتحقق من العقد الموقع والرقم الضريبي (UK VAT / UAE FTA 5%) قبل إصدار الفاتورة، يمنع تكرار الفواتير عبر Data Store، ويجهز رابط الدفع وغرفة استلام العميل لحظياً.",
    "nodes": [
      {
        "type": "trigger",
        "en": "HubSpot Deal Stage Closed-Won Webhook",
        "ar": "استقبال إغلاق الصفقة لحظياً من HubSpot (Closed-Won)"
      },
      {
        "type": "dedup",
        "en": "Idempotent Data Store Deal-Stage Lock (deal_id + stage)",
        "ar": "قفل Data Store لمنع إصدار فاتورتين عند تكرار إشعار الصفقة"
      },
      {
        "type": "ai",
        "en": "AI Signed-MSA, PO & UK VAT / UAE FTA Tax Mapper",
        "ar": "مراجعة العقد الموقع وتحديد كود الضريبة والعملة بالـ AI"
      },
      {
        "type": "shield",
        "en": "BasicResume API 502 Outage Shield",
        "ar": "درع BasicResume لحماية بيانات الصفقة عند بطء الـ APIs"
      },
      {
        "type": "ledger",
        "en": "Store-First CFO Quote-to-Cash Audit Ledger",
        "ar": "توثيق فوري في سجل مراجعة العقود والإيرادات للمدير المالي"
      },
      {
        "type": "router",
        "en": "Compliance Router (Approved Xero/Stripe Billing vs Finance Hold)",
        "ar": "موزّع المسارات (فوترة فورية مكتملة أو تعليق لاستكمال العقد)"
      },
      {
        "type": "action",
        "en": "Xero Multi-Currency Invoice + Stripe Link + #revops-closed-won Kickoff",
        "ar": "إصدار فاتورة Xero + رابط دفع Stripe + تفعيل فريق التنفيذ على Slack"
      }
    ],
    "ledger_columns": [
      "timestamp_utc",
      "hubspot_deal_id",
      "client_company",
      "billing_model",
      "currency",
      "deal_amount",
      "xero_tax_code",
      "upfront_invoice_amount",
      "compliance_gate",
      "account_exec_email"
    ],
    "sample_payload": {
      "hubspot_deal_id": "HS-DEAL-88410",
      "deal_stage": "closedwon",
      "client_company": "Kensington B2B Growth Ltd",
      "billing_contact_email": "ap@kensingtongrowth.co.uk",
      "account_exec_email": "oliver.ae@partneragency.co.uk",
      "country_code": "GB",
      "tax_id": "GB394817260",
      "currency": "GBP",
      "billing_model": "Setup_Plus_Monthly_Retainer",
      "deal_amount": 6800.0,
      "upfront_setup_fee": 3800.0,
      "monthly_retainer_fee": 3000.0,
      "signed_msa_attached": true
    }
  }
];
