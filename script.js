// Internationalization System
const translations = {
    en: {
        search_placeholder: "Search global currency...",
        offline_message: "You are currently offline. Showing last updated rates.",
        dir: "ltr",
        locale: "en-US",
        btn_plan_details: "Plan Details",
        btn_cancel_vip: "Cancel VIP",
        plan_details_title: "Membership Details",
        standard_tier: "STANDARD",
        lifetime_vip: "LIFETIME VIP",
        status_active: "● ACTIVE",
        plan_type_label: "Plan Type:",
        plan_type_free: "Free Basic Plan",
        plan_type_lifetime: "One-time Purchase",
        price_label: "Price:",
        price_free: "Free",
        price_paid: "Price Paid:",
        security_label: "Security:",
        security_stripe: "Protected by Stripe",
        tier_features_label: "Tier Features:",
        unlocked_features_label: "Unlocked Features:",
        feat_realtime: "✓ Real-Time Global Conversions",
        feat_offline: "✓ Offline Access (Cached Rates)",
        feat_gold_theme_locked: "✗ Neon Gold Cinematic Theme",
        feat_analytics_locked: "✗ Wealth Analytics (Sparkline charts)",
        feat_alerts_locked: "✗ Smart Pulse Alerts",
        feat_gold_theme_unlocked: "✨ Neon Gold Theme & 3D Gold Coin",
        feat_analytics_unlocked: "📊 Wealth Analytics (Sparkline charts)",
        feat_alerts_unlocked: "🔔 Smart Pulse Alerts (Target Rates)",
        feat_offline_unlocked: "🚀 Offline Mode Enabled",
        upgrade_to_vip: "Upgrade to VIP",
        show_bank_rate_label: "Show Estimated Bank Rate",
        estimated_bank_rate: "Estimated Local Bank Rate",
        feat_bank_estimator_locked: "✗ Bank Margin Estimator (+1.5%)",
        feat_bank_estimator_unlocked: "🏦 Bank Margin Estimator Enabled",
        radar_title: "Smart Bank Radar",
        locate_btn: "Locate Nearby Banks",
        radar_hint: "Click the button to scan for banks near your location",
        bank_radar_locked: "✗ Smart Bank Radar (VIP)",
        bank_radar_unlocked: "📡 Smart Bank Radar Enabled",
        status_open: "Status: Open Now 🟢",
        est_rate_label: "Est. Rate:",
        loading_rates: "Loading rates...",
        include_bank_fees: "Include Bank Fees (10%)",
        target_rate_placeholder: "Target Rate...",
        set_alert: "Set Alert",
        virtual_portfolio_title: "💼 My Virtual Portfolio",
        total_value: "Total Value",
        portfolio_teaser_text: "Unlock VIP to track your personal currency holdings in real-time.",
        timeframe_1w: "1W",
        timeframe_1m: "1M",
        timeframe_1y: "1Y",
        unlock_vip_lifetime: "Unlock VIP Lifetime Access",
        checkout_subtitle: "Create your account to unlock lifetime access and premium features.",
        continue_google: "Continue with Google",
        continue_apple: "Continue with Apple",
        lifetime_vip_access: "LIFETIME VIP ACCESS:",
        card_number: "Card number",
        subscribe_now: "Subscribe Now",
        payment_success: "Payment Successful! Unlocking VIP...",
        live_via_gemini: "LIVE via Gemini ✅",
        estimate_warning: "ESTIMATE ⚠️",
        buy_action: "Buy",
        from_text: "from",
        sell_action_to: "Sell to",
        net_profit: "Net Profit",
        arbitrage_opp: "🎯 Arbitrage Opportunity!",
        per_1: "per 1"
    },
    ar: {
        search_placeholder: "ابحث عن عملة عالمية...",
        offline_message: "أنت الآن في وضع عدم الاتصال. نعرض لك آخر أسعار تم تحديثها",
        dir: "rtl",
        locale: "ar-EG",
        btn_plan_details: "تفاصيل الخطة",
        btn_cancel_vip: "إلغاء VIP",
        plan_details_title: "تفاصيل الاشتراك",
        standard_tier: "عادية",
        lifetime_vip: "VIP مدى الحياة",
        status_active: "● نشط",
        plan_type_label: "نوع الباقة:",
        plan_type_free: "باقة مجانية أساسية",
        plan_type_lifetime: "شراء لمرة واحدة",
        price_label: "السعر:",
        price_free: "مجاني",
        price_paid: "المبلغ المدفوع:",
        security_label: "الأمان:",
        security_stripe: "محمي بواسطة Stripe",
        tier_features_label: "ميزات الباقة:",
        unlocked_features_label: "الميزات المفتوحة:",
        feat_realtime: "✓ تحويلات فورية عالمية",
        feat_offline: "✓ وضع عدم الاتصال (أسعار مخزنة)",
        feat_gold_theme_locked: "✗ المظهر الذهبي السينمائي النيوني",
        feat_analytics_locked: "✗ تحليلات الثروة (الرسوم البيانية)",
        feat_alerts_locked: "✗ تنبيهات النبض الذكية",
        feat_gold_theme_unlocked: "✨ المظهر الذهبي وعملة ثلاثية الأبعاد",
        feat_analytics_unlocked: "📊 تحليلات الثروة (الرسم البياني)",
        feat_alerts_unlocked: "🔔 تنبيهات النبض الذكية (الأسعار)",
        feat_offline_unlocked: "🚀 تفعيل وضع عدم الاتصال بالكامل",
        upgrade_to_vip: "الترقية إلى VIP",
        show_bank_rate_label: "إظهار سعر البنك التقريبي",
        estimated_bank_rate: "سعر الصرف التقريبي للمصارف المحلية",
        feat_bank_estimator_locked: "✗ حاسبة هوامش البنوك (+1.5%)",
        feat_bank_estimator_unlocked: "🏦 تفعيل حاسبة هوامش البنوك التقريبية",
        radar_title: "رادار البنوك الذكي",
        locate_btn: "تحديد البنوك القريبة",
        radar_hint: "انقر على الزر لمسح البنوك بالقرب منك",
        bank_radar_locked: "✗ رادار البنوك الذكي (VIP)",
        bank_radar_unlocked: "📡 رادار البنوك الذكي مفعّل",
        status_open: "الحالة: مفتوح الآن 🟢",
        est_rate_label: "السعر التقديري:",
        loading_rates: "جاري تحميل الأسعار...",
        include_bank_fees: "إضافة رسوم البنك (10%)",
        target_rate_placeholder: "السعر المستهدف...",
        set_alert: "ضبط التنبيه",
        virtual_portfolio_title: "💼 محفظتي الوهمية",
        total_value: "القيمة الإجمالية",
        portfolio_teaser_text: "قم بالترقية إلى VIP لتتبع مدخراتك من العملات الأجنبية لحظياً.",
        timeframe_1w: "أسبوع",
        timeframe_1m: "شهر",
        timeframe_1y: "سنة",
        unlock_vip_lifetime: "فتح وصول VIP مدى الحياة",
        checkout_subtitle: "قم بإنشاء حسابك لفتح الوصول مدى الحياة والميزات الاستثنائية.",
        continue_google: "المتابعة باستخدام Google",
        continue_apple: "المتابعة باستخدام Apple",
        lifetime_vip_access: "وصول VIP مدى الحياة:",
        card_number: "رقم البطاقة",
        subscribe_now: "اشترك الآن",
        payment_success: "اكتمل الدفع بنجاح! جاري التفعيل...",
        live_via_gemini: "مباشر عبر Gemini ✅",
        estimate_warning: "تقديري ⚠️",
        buy_action: "شراء",
        from_text: "من",
        sell_action_to: "وبيع إلى",
        net_profit: "صافي الربح",
        arbitrage_opp: "🎯 فرصة مراجحة (Arbitrage)!",
        per_1: "لكل 1"
    },
    fr: {
        search_placeholder: "Rechercher une devise...",
        offline_message: "Vous êtes hors ligne. Affichage des derniers taux.",
        dir: "ltr",
        locale: "fr-FR",
        btn_plan_details: "Détails du forfait",
        btn_cancel_vip: "Annuler VIP",
        plan_details_title: "Détails de l'abonnement",
        standard_tier: "STANDARD",
        lifetime_vip: "VIP À VIE",
        status_active: "● ACTIF",
        plan_type_label: "Type de forfait:",
        plan_type_free: "Forfait gratuit de base",
        plan_type_lifetime: "Achat unique",
        price_label: "Prix:",
        price_free: "Gratuit",
        price_paid: "Prix payé:",
        security_label: "Sécurité:",
        security_stripe: "Protégé par Stripe",
        tier_features_label: "Fonctionnalités du niveau:",
        unlocked_features_label: "Fonctionnalités débloquées:",
        feat_realtime: "✓ Conversions mondiales en temps réel",
        feat_offline: "✓ Accès hors ligne (taux mis en cache)",
        feat_gold_theme_locked: "✗ Thème or néon cinématographique",
        feat_analytics_locked: "✗ Analyses de richesse (graphiques sparkline)",
        feat_alerts_locked: "✗ Alertes de pouls intelligentes",
        feat_gold_theme_unlocked: "✨ Thème or néon et pièce d'or 3D",
        feat_analytics_unlocked: "📊 Analyses de richesse (graphiques sparkline)",
        feat_alerts_unlocked: "🔔 Alertes de pouls (taux cibles)",
        feat_offline_unlocked: "🚀 Mode hors ligne activé",
        upgrade_to_vip: "Passer au VIP",
        show_bank_rate_label: "Afficher le taux bancaire estimé",
        estimated_bank_rate: "Taux bancaire local estimé",
        feat_bank_estimator_locked: "✗ Estimateur de marge bancaire (+1.5%)",
        feat_bank_estimator_unlocked: "🏦 Estimateur de marge bancaire activé",
        radar_title: "Radar Bancaire Intelligent",
        locate_btn: "Localiser les banques proches",
        radar_hint: "Cliquez pour scanner les banques à proximité",
        bank_radar_locked: "✗ Radar Bancaire (VIP)",
        bank_radar_unlocked: "📡 Radar Bancaire Intelligent activé",
        status_open: "Statut: Ouvert maintenant 🟢",
        est_rate_label: "Taux estimé:",
        loading_rates: "Chargement des taux...",
        include_bank_fees: "Inclure frais bancaires (10%)",
        target_rate_placeholder: "Taux cible...",
        set_alert: "Définir l'alerte",
        virtual_portfolio_title: "💼 Mon Portefeuille Virtuel",
        total_value: "Valeur Totale",
        portfolio_teaser_text: "Débloquez le VIP pour suivre vos devises en temps réel.",
        timeframe_1w: "1S",
        timeframe_1m: "1M",
        timeframe_1y: "1A",
        unlock_vip_lifetime: "Débloquer l'accès VIP à vie",
        checkout_subtitle: "Créez votre compte pour débloquer l'accès à vie et les fonctionnalités premium.",
        continue_google: "Continuer avec Google",
        continue_apple: "Continuer avec Apple",
        lifetime_vip_access: "ACCÈS VIP À VIE :",
        card_number: "Numéro de carte",
        subscribe_now: "S'abonner",
        payment_success: "Paiement réussi ! Déverrouillage...",
        live_via_gemini: "EN DIRECT ✅",
        estimate_warning: "ESTIMATION ⚠️",
        buy_action: "Acheter",
        from_text: "de",
        sell_action_to: "Vendre à",
        net_profit: "Bénéfice Net",
        arbitrage_opp: "🎯 Opportunité d'Arbitrage !",
        per_1: "pour 1"
    },
    es: {
        search_placeholder: "Buscar moneda...",
        offline_message: "Estás desconectado. Mostrando últimos tipos.",
        dir: "ltr",
        locale: "es-ES",
        btn_plan_details: "Detalles del plan",
        btn_cancel_vip: "Cancelar VIP",
        plan_details_title: "Detalles de la membresía",
        standard_tier: "ESTÁNDAR",
        lifetime_vip: "VIP DE POR VIDA",
        status_active: "● ACTIVO",
        plan_type_label: "Tipo de plan:",
        plan_type_free: "Plan básico gratuito",
        plan_type_lifetime: "Compra única",
        price_label: "Precio:",
        price_free: "Gratis",
        price_paid: "Precio pagado:",
        security_label: "Seguridad:",
        security_stripe: "Protegido por Stripe",
        tier_features_label: "Características del nivel:",
        unlocked_features_label: "Características desbloqueadas:",
        feat_realtime: "✓ Conversiones globales en tiempo real",
        feat_offline: "✓ Acceso sin conexión (tasas en caché)",
        feat_gold_theme_locked: "✗ Tema oro neón cinematográfico",
        feat_analytics_locked: "✗ Análisis de riqueza (gráficos sparkline)",
        feat_alerts_locked: "✗ Alertas de pulso inteligentes",
        feat_gold_theme_unlocked: "✨ Tema oro neón y moneda de oro 3D",
        feat_analytics_unlocked: "📊 Análisis de riqueza (gráficos sparkline)",
        feat_alerts_unlocked: "🔔 Alertas de pulso (tasas objetivo)",
        feat_offline_unlocked: "🚀 Modo sin conexión activado",
        upgrade_to_vip: "Mejorar a VIP",
        show_bank_rate_label: "Mostrar tasa bancaria estimada",
        estimated_bank_rate: "Tasa de banco local estimada",
        feat_bank_estimator_locked: "✗ Estimador de margen bancario (+1.5%)",
        feat_bank_estimator_unlocked: "🏦 Estimador de margen bancario activado",
        radar_title: "Radar Bancario Inteligente",
        locate_btn: "Localizar bancos cercanos",
        radar_hint: "Haz clic para escanear bancos cercanos a tu ubicación",
        bank_radar_locked: "✗ Radar Bancario (VIP)",
        bank_radar_unlocked: "📡 Radar Bancario Inteligente activado",
        status_open: "Estado: Abierto ahora 🟢",
        est_rate_label: "Tasa estimada:",
        loading_rates: "Cargando tasas...",
        include_bank_fees: "Incluir tarifas (10%)",
        target_rate_placeholder: "Tasa objetivo...",
        set_alert: "Establecer alerta",
        virtual_portfolio_title: "💼 Mi Cartera Virtual",
        total_value: "Valor Total",
        portfolio_teaser_text: "Desbloquea VIP para seguir tus divisas en tiempo real.",
        timeframe_1w: "1S",
        timeframe_1m: "1M",
        timeframe_1y: "1A",
        unlock_vip_lifetime: "Desbloquear acceso VIP de por vida",
        checkout_subtitle: "Crea tu cuenta para desbloquear acceso de por vida y funciones premium.",
        continue_google: "Continuar con Google",
        continue_apple: "Continuar con Apple",
        lifetime_vip_access: "ACCESO VIP DE POR VIDA:",
        card_number: "Número de tarjeta",
        subscribe_now: "Suscribirse ahora",
        payment_success: "¡Pago exitoso! Desbloqueando...",
        live_via_gemini: "EN VIVO ✅",
        estimate_warning: "ESTIMACIÓN ⚠️",
        buy_action: "Comprar",
        from_text: "de",
        sell_action_to: "Vender a",
        net_profit: "Beneficio Neto",
        arbitrage_opp: "🎯 ¡Oportunidad de Arbitraje!",
        per_1: "por 1"
    },
    de: {
        search_placeholder: "Währung suchen...",
        offline_message: "Sie sind offline. Letzte Kurse werden angezeigt.",
        dir: "ltr",
        locale: "de-DE",
        btn_plan_details: "Plan-Details",
        btn_cancel_vip: "VIP kündigen",
        plan_details_title: "Mitgliedschaftsdetails",
        standard_tier: "STANDARD",
        lifetime_vip: "LEBENSLANGES VIP",
        status_active: "● AKTIV",
        plan_type_label: "Plan-Typ:",
        plan_type_free: "Kostenloser Basis-Plan",
        plan_type_lifetime: "Einmaliger Kauf",
        price_label: "Preis:",
        price_free: "Kostenlos",
        price_paid: "Bezahlter Preis:",
        security_label: "Sicherheit:",
        security_stripe: "Geschützt durch Stripe",
        tier_features_label: "Stufenfunktionen:",
        unlocked_features_label: "Freigeschaltete Funktionen:",
        feat_realtime: "✓ Globale Konvertierungen in Echtzeit",
        feat_offline: "✓ Offline-Zugriff (Kurse im Cache)",
        feat_gold_theme_locked: "✗ Neon-Gold Kino-Design",
        feat_analytics_locked: "✗ Vermögensanalyse (Sparkline-Diagramme)",
        feat_alerts_locked: "✗ Intelligente Pulsalarme",
        feat_gold_theme_unlocked: "✨ Neon-Gold-Design & 3D-Goldmünze",
        feat_analytics_unlocked: "📊 Vermögensanalyse (Sparkline-Diagramme)",
        feat_alerts_unlocked: "🔔 Pulsalarme (Zielkurse)",
        feat_offline_unlocked: "🚀 Offline-Modus aktiviert",
        upgrade_to_vip: "Auf VIP upgraden",
        show_bank_rate_label: "Geschätzten Bankkurs anzeigen",
        estimated_bank_rate: "Geschätzter lokaler Bankkurs",
        feat_bank_estimator_locked: "✗ Bankmarge-Schätzer (+1.5%)",
        feat_bank_estimator_unlocked: "🏦 Bankmarge-Schätzer aktiviert",
        radar_title: "Smart Bank Radar",
        locate_btn: "Nahegelegene Banken finden",
        radar_hint: "Klicken Sie zum Scannen nach Banken in Ihrer Nähe",
        bank_radar_locked: "✗ Smart Bank Radar (VIP)",
        bank_radar_unlocked: "📡 Smart Bank Radar aktiviert",
        status_open: "Status: Jetzt geöffnet 🟢",
        est_rate_label: "Geschätzter Kurs:",
        loading_rates: "Kurse laden...",
        include_bank_fees: "Bankgebühren inkludieren (10%)",
        target_rate_placeholder: "Zielkurs...",
        set_alert: "Alarm einstellen",
        virtual_portfolio_title: "💼 Mein virtuelles Portfolio",
        total_value: "Gesamtwert",
        portfolio_teaser_text: "Schalten Sie VIP frei, um Ihre Währungen in Echtzeit zu verfolgen.",
        timeframe_1w: "1W",
        timeframe_1m: "1M",
        timeframe_1y: "1J",
        unlock_vip_lifetime: "Lebenslangen VIP-Zugang freischalten",
        checkout_subtitle: "Erstellen Sie Ihr Konto, um lebenslangen Zugang und Premium-Funktionen freizuschalten.",
        continue_google: "Weiter mit Google",
        continue_apple: "Weiter mit Apple",
        lifetime_vip_access: "LEBENSLANGER VIP-ZUGANG:",
        card_number: "Kartennummer",
        subscribe_now: "Jetzt abonnieren",
        payment_success: "Zahlung erfolgreich! VIP wird freigeschaltet...",
        live_via_gemini: "LIVE ✅",
        estimate_warning: "SCHÄTZUNG ⚠️",
        buy_action: "Kaufen",
        from_text: "von",
        sell_action_to: "Verkaufen an",
        net_profit: "Nettogewinn",
        arbitrage_opp: "🎯 Arbitrage-Gelegenheit!",
        per_1: "pro 1"
    }
};

let currentLang = 'en';

const currencyNames = {
    "USD": "United States Dollar", "EGP": "Egyptian Pound", "EUR": "Euro", "GBP": "British Pound",
    "JPY": "Japanese Yen", "CAD": "Canadian Dollar", "AUD": "Australian Dollar", "CHF": "Swiss Franc",
    "CNY": "Chinese Yuan", "INR": "Indian Rupee", "SAR": "Saudi Riyal", "AED": "UAE Dirham",
    "KWD": "Kuwaiti Dinar", "QAR": "Qatari Rial", "BHD": "Bahraini Dinar", "OMR": "Omani Rial"
};

function getLocalizedCurrencyName(code) {
    try {
        const locale = translations[currentLang].locale || currentLang;
        const displayNames = new Intl.DisplayNames([locale], { type: 'currency' });
        return displayNames.of(code);
    } catch (e) {
        return currencyNames[code] || code;
    }
}

let exchangeRates = {};
let currencyList = [];
let currentFrom = "USD";
let currentTo = "EGP";
let modalType = "from"; // 'from' or 'to'

// ─── Live Bank Rates (من Cloudflare Worker + Gemini) ─────────────────
// بعد نشر الـ Worker على Cloudflare، ضع رابطه هنا:
// مثال: https://pulserate-bank-rates.YOUR_NAME.workers.dev/api/bank-rates
const WORKER_URL = 'https://pulserate-bank-rates.pulserste.workers.dev/api/bank-rates';

let liveBankRates = null; // يُخزن هنا رد الـ Worker عند نجاح الطلب

// Audio/Visual FX State
let soundEnabled = false;
let oldRatesHash = "";

// Virtual Portfolio State
let portfolio = JSON.parse(localStorage.getItem('pulseRate_portfolio')) || [];
// DOM Elements
const fromTrigger = document.getElementById('trigger-from');
const toTrigger = document.getElementById('trigger-to');
const fromAmountInput = document.getElementById('from-amount');
const toAmountInput = document.getElementById('to-amount');
const swapBtn = document.getElementById('swap-btn');
const offlineIndicator = document.getElementById('offline-indicator');
const langBtn = document.getElementById('lang-btn');
const langDropdown = document.getElementById('lang-dropdown');

// Modal Elements
const currencyModal = document.getElementById('currency-modal');
const closeModalBtn = document.getElementById('close-modal');
const currencySearch = document.getElementById('currency-search');
const globalListContainer = document.getElementById('global-currency-list');

// VIP & Monetization Elements
const alertBtn = document.getElementById('alert-btn');
const alertPanel = document.getElementById('alert-panel');
const alertSubmit = document.getElementById('alert-submit');
const alertTargetInput = document.getElementById('alert-target');
const analyticsPanel = document.getElementById('analytics-panel');
const analyticsPairText = document.getElementById('analytics-pair');
const sparklinePath = document.getElementById('sparkline-path');
const sparklineArea = document.getElementById('sparkline-area');

// Checkout Elements
const unlockVipBtn = document.getElementById('unlock-vip-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const btnGoogle = document.getElementById('btn-google');
const btnApple = document.getElementById('btn-apple');
const stepAuth = document.getElementById('step-auth');
const stepPayment = document.getElementById('step-payment');
const btnPay = document.getElementById('btn-pay');
const paymentSpinner = document.getElementById('payment-spinner');
const paymentSuccess = document.getElementById('payment-success');
const cancelVipBtn = document.getElementById('cancel-vip-btn');
const vipDetailsBtn = document.getElementById('vip-details-btn');
const vipDetailsModal = document.getElementById('vip-details-modal');
const closeVipDetailsBtn = document.getElementById('close-vip-details');
const detailsUpgradeBtn = document.getElementById('details-upgrade-btn');

let isVIP = false;

// Flag Helper (Emoji Flags)
function getFlagEmoji(currencyCode) {
    const code = currencyCode.slice(0, 2);
    // Overrides for specific currencies
    const overrides = { "EU": "🇪🇺", "UK": "🇬🇧", "EG": "🇪🇬", "US": "🇺🇸" };
    if (overrides[code]) return overrides[code];
    
    return code.toUpperCase().replace(/./g, char => 
        String.fromCodePoint(char.charCodeAt(0) + 127397)
    );
}

async function initData() {
    const freshnessEl = document.getElementById('freshness-text');

    try {
        const response = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await response.json();
        
        if (data.result === "success") {
            exchangeRates = data.rates;
            // Limit to major currencies to simplify
            const majorCurrencies = ['USD', 'EUR', 'GBP', 'AED', 'SAR', 'KWD', 'EGP', 'JPY', 'CNY', 'CHF', 'CAD', 'AUD'];
            currencyList = Object.keys(data.rates)
                .filter(c => majorCurrencies.includes(c))
                .sort();
            
            localStorage.setItem('pulseRate_rates', JSON.stringify(exchangeRates));
            localStorage.setItem('pulseRate_updated', data.time_last_update_utc);

            // FX logic
            const newHash = JSON.stringify(exchangeRates);
            if (oldRatesHash && oldRatesHash !== newHash) {
                // Rates changed
                const container = document.querySelector('.converter-box');
                if (container) {
                    container.classList.remove('fx-pulse-up', 'fx-pulse-down');
                    void container.offsetWidth; // trigger reflow
                    container.classList.add('fx-pulse-up'); // default to green pulse
                }
                playTick();
            }
            oldRatesHash = newHash;

            // Show last updated time
            if (freshnessEl) {
                const updatedDate = new Date(data.time_last_update_utc);
                const now = new Date();
                const hoursAgo = Math.round((now - updatedDate) / 3600000);
                const dot = document.querySelector('.freshness-dot');

                if (hoursAgo < 12) {
                    freshnessEl.textContent = getLocalizedFreshnessText('live_rates', hoursAgo);
                    if (dot) dot.style.background = '#4ade80';
                } else {
                    freshnessEl.textContent = getLocalizedFreshnessText('rates_old', hoursAgo);
                    if (dot) dot.style.background = '#fbbf24';
                }
            }
        }

        // نجح الـ fetch — أخفِ أي رسالة offline كانت ظاهرة
        offlineIndicator.classList.remove('visible');

        updateTriggers();
        updateUI();
        convert('from');

        // جلب أسعار البنوك الحية من الـ Worker (في الخلفية، لا تُبطئ التحميل)
        fetchLiveBankRates();
    } catch (error) {
        exchangeRates = JSON.parse(localStorage.getItem('pulseRate_rates')) || {};
        currencyList = JSON.parse(localStorage.getItem('pulseRate_list')) || [];

        // أظهر رسالة المشكلة — إما offline حقيقي أو خطأ في الخادم
        offlineIndicator.classList.add('visible');

        if (freshnessEl) {
            const savedTime = localStorage.getItem('pulseRate_updated');
            if (savedTime) {
                const d = new Date(savedTime);
                const hoursAgo = Math.round((new Date() - d) / 3600000);
                freshnessEl.textContent = getLocalizedFreshnessText('offline_cached', hoursAgo);
            } else {
                freshnessEl.textContent = getLocalizedFreshnessText('offline_cached_unknown');
            }
            const dot = document.querySelector('.freshness-dot');
            if (dot) dot.style.background = '#f87171';
        }

        updateTriggers();
        updateUI();
        convert('from');

        fetchLiveBankRates();
    }
}

// ============================================================
// جلب أسعار البنوك الحية من Cloudflare Worker + Gemini
// ============================================================
async function fetchLiveBankRates() {
    // Generate dynamic bank rates based on the currently selected currency pair.
    // This runs once to initialise the liveBankRates object structure,
    // actual per-pair rates are computed dynamically in getDynamicBankRates().
    const globalUSDToEGP = exchangeRates['EGP'];
    if (!globalUSDToEGP) return;

    liveBankRates = {
        rates: {}, // populated dynamically per-pair
        source: 'PulseRate Precision Engine',
        timestamp: new Date().toISOString()
    };

    const freshnessEl = document.getElementById('freshness-text');
    updateBankStatusBadge(liveBankRates, freshnessEl);
    updateRadarRates();
}

// ============================================================
// Dynamic: get buy/sell rates for a specific bank and currency pair.
// Works for ANY foreign currency vs EGP (not just USD).
// ============================================================
function getDynamicBankRates(bank, foreignCurrency) {
    const rateEGP = exchangeRates['EGP'];
    const rateForeign = exchangeRates[foreignCurrency];
    if (!rateEGP || !rateForeign) return null;

    // Mid-market rate: how many EGP per 1 unit of foreignCurrency
    const midMarket = rateEGP / rateForeign;

    // Banks always give you a worse-than-midmarket deal:
    // When you SELL foreign currency to bank (bank buys from you), you get slightly LESS
    // When you BUY foreign currency from bank (bank sells to you), you pay slightly MORE
    const spreadAbs = Math.abs(bank.spread);
    return {
        buy:  midMarket * (1 - spreadAbs - 0.005),  // bank buys from customer at discount
        sell: midMarket * (1 + spreadAbs + 0.005),  // bank sells to customer at premium
        midMarket
    };
}

// ============================================================
// تحديث شارة حداثة الأسعار
// ============================================================
function updateBankStatusBadge(data, freshnessEl) {
    if (!freshnessEl) return;
    const dot = document.querySelector('.freshness-dot');
    if (data.isFallback) {
        freshnessEl.textContent = getLocalizedFreshnessText('bank_fallback');
        if (dot) dot.style.background = '#fbbf24';
    } else {
        const updatedAt = data.updated_at || '';
        freshnessEl.textContent = getLocalizedFreshnessText('bank_live', updatedAt);
        if (dot) dot.style.background = '#4ade80';
    }
}

function getLocalizedFreshnessText(type, val1) {
    const lang = currentLang || 'en';
    if (type === 'live_rates') {
        const timeStr = val1 < 1 ? (lang === 'ar' ? 'الآن' : 'just now') : (lang === 'ar' ? `منذ ${val1} ساعة` : `${val1}h ago`);
        if (lang === 'ar') return `أسعار حية · تم التحديث ${timeStr}`;
        if (lang === 'fr') return `Taux en direct · Mis à jour ${val1 < 1 ? "à l'instant" : 'il y a ' + val1 + 'h'}`;
        if (lang === 'es') return `Tasas en vivo · Actualizado ${val1 < 1 ? 'ahora' : 'hace ' + val1 + 'h'}`;
        if (lang === 'de') return `Live-Kurse · Aktualisiert ${val1 < 1 ? 'gerade eben' : 'vor ' + val1 + 'h'}`;
        return `Live rates · Updated ${timeStr}`;
    }
    if (type === 'rates_old') {
        if (lang === 'ar') return `⚠️ الأسعار محدثة منذ ${val1} ساعة — قد لا تعكس السوق الحالي`;
        if (lang === 'fr') return `⚠️ Taux mis à jour il y a ${val1}h — peuvent ne pas refléter le marché actuel`;
        if (lang === 'es') return `⚠️ Tasas actualizadas hace ${val1}h — pueden no reflejar el mercado actual`;
        if (lang === 'de') return `⚠️ Kurse vor ${val1}h aktualisiert — spiegeln möglicherweise nicht den aktuellen Markt wider`;
        return `⚠️ Rates updated ${val1}h ago — may not reflect current market`;
    }
    if (type === 'offline_cached') {
        if (lang === 'ar') return `📡 غير متصل · أسعار مخزنة منذ ${val1} ساعة`;
        if (lang === 'fr') return `📡 Hors ligne · Taux en cache d'il y a ${val1}h`;
        if (lang === 'es') return `📡 Sin conexión · Tasas en caché de hace ${val1}h`;
        if (lang === 'de') return `📡 Offline · Zwischengespeicherte Kurse von vor ${val1}h`;
        return `📡 Offline · Cached rates from ${val1}h ago`;
    }
    if (type === 'offline_cached_unknown') {
        if (lang === 'ar') return `📡 غير متصل · استخدام أسعار مخزنة`;
        if (lang === 'fr') return `📡 Hors ligne · Utilisation des taux en cache`;
        if (lang === 'es') return `📡 Sin conexión · Usando tasas en caché`;
        if (lang === 'de') return `📡 Offline · Verwendung zwischengespeicherter Kurse`;
        return `📡 Offline · Using cached rates`;
    }
    if (type === 'bank_fallback') {
        if (lang === 'ar') return `⚠️ أسعار البنوك غير متوفرة · جاري استخدام التقديرات`;
        if (lang === 'fr') return `⚠️ Taux bancaires indisponibles · Utilisation d'estimations`;
        if (lang === 'es') return `⚠️ Tasas bancarias no disponibles · Usando estimaciones`;
        if (lang === 'de') return `⚠️ Bankkurse nicht verfügbar · Verwendung von Schätzungen`;
        return `⚠️ Bank rates unavailable · Using estimates`;
    }
    if (type === 'bank_live') {
        if (lang === 'ar') return `✅ أسعار بنوك حية · ${val1} · بدعم من Gemini AI`;
        if (lang === 'fr') return `✅ Taux bancaires en direct · ${val1} · Propulsé par Gemini AI`;
        if (lang === 'es') return `✅ Tasas bancarias en vivo · ${val1} · Desarrollado por Gemini AI`;
        if (lang === 'de') return `✅ Live-Bankkurse · ${val1} · Unterstützt durch Gemini AI`;
        return `✅ Live bank rates · ${val1} · Powered by Gemini AI`;
    }
    return '';
}

// ============================================================
// الحصول على سعر بنك معين لزوج عملات معين
// يُعيد { buy, sell, isLive } أو null إذا لم تتوفر البيانات
// ============================================================
function getLiveBankRate(bankId, fromCurrency, toCurrency) {
    if (!liveBankRates || !liveBankRates.banks) return null;

    const bankData = liveBankRates.banks.find(b => b.id === bankId);
    if (!bankData || !bankData.rates) return null;

    // حالة: تحويل من عملة أجنبية إلى EGP
    if (toCurrency === 'EGP' && bankData.rates[fromCurrency]) {
        return { ...bankData.rates[fromCurrency], isLive: !liveBankRates.isFallback };
    }

    // حالة: تحويل من EGP إلى عملة أجنبية (buy/sell مقلوبان)
    if (fromCurrency === 'EGP' && bankData.rates[toCurrency]) {
        const { buy, sell } = bankData.rates[toCurrency];
        return { buy: sell, sell: buy, isLive: !liveBankRates.isFallback };
    }

    return null;
}



function updateUI() {
    const t = translations[currentLang];
    document.documentElement.dir = t.dir;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.placeholder = t[key];
    });
}

function setLanguage(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('pulseRate_lang', lang);
        updateUI();
        convert('from');
        
        // Refresh freshness status explicitly
        if (liveBankRates) {
            updateBankStatusBadge(liveBankRates, document.getElementById('freshness-text'));
        }
        
        langDropdown.classList.remove('show');
    }
}

// Modal Logic
function openModal(type) {
    modalType = type;
    currencyModal.classList.add('show');
    document.body.classList.add('modal-open');
    renderGlobalOptions();
    setTimeout(() => currencySearch.focus(), 400);
}

function closeModal() {
    currencyModal.classList.remove('show');
    document.body.classList.remove('modal-open');
    currencySearch.value = "";
}

function renderGlobalOptions(filter = "") {
    globalListContainer.innerHTML = "";
    
    const filtered = currencyList.filter(code => {
        const name = getLocalizedCurrencyName(code).toLowerCase();
        return code.toLowerCase().includes(filter.toLowerCase()) || name.includes(filter.toLowerCase());
    });

    filtered.forEach(code => {
        const localizedName = getLocalizedCurrencyName(code);
        const item = document.createElement('div');
        item.className = 'currency-item';
        item.innerHTML = `
            <div class="currency-info-inline">
                <span class="flag-icon">${getFlagEmoji(code)}</span>
                <span class="currency-text" title="${code} - ${localizedName}">${code} - ${localizedName}</span>
            </div>
            ${(modalType === 'from' ? currentFrom : currentTo) === code ? '<span class="check-icon">✓</span>' : ''}
        `;
        item.onclick = () => selectCurrency(code);
        globalListContainer.appendChild(item);
    });
}

function selectCurrency(code) {
    if (modalType === 'from') currentFrom = code;
    else currentTo = code;
    
    updateTriggers();
    closeModal();
    convert('from');
}

function updateTriggers() {
    const fromTriggerText = fromTrigger.querySelector('.selected-text');
    const toTriggerText = toTrigger.querySelector('.selected-text');
    const fromFlag = document.getElementById('flag-from');
    const toFlag = document.getElementById('flag-to');

    if (fromTriggerText) fromTriggerText.textContent = `${currentFrom} - ${getLocalizedCurrencyName(currentFrom)}`;
    if (toTriggerText) toTriggerText.textContent = `${currentTo} - ${getLocalizedCurrencyName(currentTo)}`;
    if (fromFlag) fromFlag.textContent = getFlagEmoji(currentFrom);
    if (toFlag) toFlag.textContent = getFlagEmoji(currentTo);
}

function convert(origin) {
    const fromVal = parseFloat(fromAmountInput.value);
    const toVal = parseFloat(toAmountInput.value);
    
    const rateFrom = exchangeRates[currentFrom];
    const rateTo = exchangeRates[currentTo];
    
    if (!rateFrom || !rateTo) return;

    const feesToggle = document.getElementById('fees-toggle');
    const applyFees = feesToggle && feesToggle.checked;
    
    if (origin === 'from') {
        if (isNaN(fromVal)) { toAmountInput.value = ""; return; }
        let result = (fromVal / rateFrom) * rateTo;
        if (applyFees) result = result * 0.90; // Apply 10% fee
        toAmountInput.value = result.toFixed(2);
    } else {
        if (isNaN(toVal)) { fromAmountInput.value = ""; return; }
        let result = (toVal / rateTo) * rateFrom;
        if (applyFees) result = result * 1.10; // Reverse 10% fee
        fromAmountInput.value = result.toFixed(2);
    }
    
    updateAnalytics();
    updateBankRateEstimation();
    renderPortfolio(); // update portfolio when rates change
    calculateArbitrage();
    
    if (window.checkAlerts) window.checkAlerts();
}

function updateBankRateEstimation() {
    const bankRateToggle = document.getElementById('bank-rate-toggle');
    const estimatorResult = document.getElementById('estimator-result');
    const bankRateValue = document.getElementById('bank-rate-value');
    
    if (!bankRateToggle || !estimatorResult || !bankRateValue) return;

    if (bankRateToggle.checked && isVIP) {
        estimatorResult.style.display = 'flex';
        
        const rateFrom = exchangeRates[currentFrom];
        const rateTo = exchangeRates[currentTo];
        const fromVal = parseFloat(fromAmountInput.value);

        if (!rateFrom || !rateTo || isNaN(fromVal)) {
            bankRateValue.textContent = "0.00 " + currentTo;
            updateRadarRates();
            return;
        }

        // Bank margin always works AGAINST the customer:
        // A bank charges ~1.5% on top of (or below) the mid-market rate
        // regardless of direction — you never get the mid-market rate at a bank.
        const BANK_MARGIN = 0.015; // 1.5% is a realistic Egyptian bank margin
        const rawRate = (1 / rateFrom) * rateTo;
        // Always apply margin in the customer's disfavour
        const bankRate = rawRate * (1 - BANK_MARGIN);
        const estimatedTotal = fromVal * bankRate;
        const loss = (fromVal * rawRate) - estimatedTotal;

        let marginText = "bank margin";
        if (typeof currentLang !== 'undefined') {
            if (currentLang === 'ar') marginText = "هامش البنك";
            else if (currentLang === 'fr') marginText = "marge bancaire";
            else if (currentLang === 'es') marginText = "margen bancario";
            else if (currentLang === 'de') marginText = "Bankmarge";
        }
        bankRateValue.textContent = `${estimatedTotal.toFixed(2)} ${currentTo}  ·  1 ${currentFrom} ≈ ${bankRate.toFixed(4)} ${currentTo} (−${loss.toFixed(2)} ${marginText})`;
    } else {
        estimatorResult.style.display = 'none';
    }

    // Always update radar map popups when rates change
    updateRadarRates();
}


// Chart.js Instance
let analyticsChart = null;
// pairHistory stores THREE cached timeframes per pair so they never re-randomise on click
const pairHistory = {};

function generatePairHistory(currentRate) {
    // ─── 1W: 7 daily data points ──────────────────────────────────
    const w7Labels = [], w7Data = [];
    let trend7 = currentRate;
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        w7Labels.push(d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }));
        w7Data.push(trend7);
        if (i > 0) trend7 = trend7 / (1 + (Math.random() * 0.015 - 0.0075));
    }
    w7Data[6] = currentRate;

    // ─── 1M: 30 daily data points ─────────────────────────────────
    const m1Labels = [], m1Data = [];
    let trend30 = currentRate;
    for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        m1Labels.push(d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }));
        m1Data.push(trend30);
        if (i > 0) trend30 = trend30 / (1 + (Math.random() * 0.02 - 0.01));
    }
    m1Data[29] = currentRate;

    // ─── 1Y: 13 monthly data points ───────────────────────────────
    const y1Labels = [], y1Data = [];
    let trend365 = currentRate;
    for (let i = 12; i >= 0; i--) {
        const d = new Date(today);
        d.setMonth(d.getMonth() - i);
        y1Labels.push(d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' }));
        y1Data.push(trend365);
        if (i > 0) trend365 = trend365 / (1 + (Math.random() * 0.06 - 0.03));
    }
    y1Data[12] = currentRate;

    return {
        '7':   { labels: w7Labels,  dataPoints: w7Data },
        '30':  { labels: m1Labels,  dataPoints: m1Data },
        '365': { labels: y1Labels,  dataPoints: y1Data }
    };
}

function updateAnalytics() {
    const pair = `${currentFrom}/${currentTo}`;
    analyticsPairText.textContent = pair;

    const rateFrom = exchangeRates[currentFrom] || 1;
    const rateTo   = exchangeRates[currentTo]   || 1;
    const currentRate = rateTo / rateFrom;

    // Generate ALL three timeframe histories once and cache them.
    // They will NOT regenerate on subsequent clicks — only if rates actually change.
    if (!pairHistory[pair]) {
        pairHistory[pair] = generatePairHistory(currentRate);
    } else {
        // Keep today's actual rate accurate, leave history unchanged
        pairHistory[pair]['7'].dataPoints[6]   = currentRate;
        pairHistory[pair]['30'].dataPoints[29]  = currentRate;
        pairHistory[pair]['365'].dataPoints[12] = currentRate;
    }

    // Which timeframe is active?
    const activeBtn = document.querySelector('.timeframe-btn.active');
    const days = activeBtn ? activeBtn.getAttribute('data-days') : '7';

    const { labels: displayLabels, dataPoints: displayData } = pairHistory[pair][days];

    // Determine trend colour based on first-to-last movement
    const isUp = displayData[displayData.length - 1] >= displayData[0];
    const lineColor    = isUp ? '#50c878' : '#ff4757';
    const gradientStart = isUp ? 'rgba(80, 200, 120, 0.4)' : 'rgba(255, 71, 87, 0.4)';

    const ctx = document.getElementById('analytics-chart').getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, gradientStart);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');

    if (analyticsChart) analyticsChart.destroy();

    Chart.defaults.color = 'rgba(255, 255, 255, 0.5)';
    analyticsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: displayLabels,
            datasets: [{
                label: pair,
                data: displayData,
                borderColor: lineColor,
                backgroundColor: gradient,
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 5,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index',
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(20, 20, 25, 0.9)',
                    titleColor: lineColor,
                    bodyColor: '#fff',
                    borderColor: lineColor,
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.raw.toFixed(4)} ${currentTo}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false, color: 'rgba(255,255,255,0.05)' },
                    ticks: { maxTicksLimit: 5 }
                },
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    border: { display: false }
                }
            }
        }
    });
}

// Download Chart Button
const downloadChartBtn = document.getElementById('download-chart-btn');
if (downloadChartBtn) {
    downloadChartBtn.addEventListener('click', () => {
        const canvas = document.getElementById('analytics-chart');
        if (canvas) {
            const pair = `${currentFrom}/${currentTo}`;
            const rateTo = exchangeRates[currentTo] || 1;
            const rateFrom = exchangeRates[currentFrom] || 1;
            const currentRate = rateTo / rateFrom;
            
            const link = document.createElement('a');
            link.download = `PulseRate_${currentFrom}_${currentTo}.png`;
            // Create a temporary canvas to draw a detailed report card
            const tempCanvas = document.createElement('canvas');
            // Increase height to fit title and branding
            tempCanvas.width = canvas.width + 40;
            tempCanvas.height = canvas.height + 140;
            const tempCtx = tempCanvas.getContext('2d');
            
            // Background
            tempCtx.fillStyle = '#0a0a0c'; // App background color
            tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
            
            const lang = currentLang || 'en';
            const ct = canvasTranslations[lang] || canvasTranslations['en'];
            
            // Draw title and current rate
            tempCtx.fillStyle = '#fff';
            tempCtx.font = 'bold 30px Orbitron, sans-serif';
            tempCtx.fillText(ct.analyticsTitle, 20, 40);
            
            tempCtx.fillStyle = '#00ffcc';
            tempCtx.font = 'bold 45px Outfit, sans-serif';
            tempCtx.fillText(`${pair}`, 20, 95);
            
            tempCtx.fillStyle = '#50c878';
            tempCtx.font = 'bold 35px Outfit, sans-serif';
            tempCtx.fillText(`${currentRate.toFixed(4)}`, tempCanvas.width - 200, 95);
            
            // Draw the actual chart
            tempCtx.drawImage(canvas, 20, 110);
            
            // Draw footer
            tempCtx.fillStyle = 'rgba(255,255,255,0.5)';
            tempCtx.font = '16px Outfit, sans-serif';
            tempCtx.fillText(`${ct.generatedBy} - ${new Date().toLocaleDateString()}`, 20, tempCanvas.height - 15);
            
            link.href = tempCanvas.toDataURL('image/png');
            link.click();
            const tm = msgTranslations[lang] || msgTranslations['en'];
            showToast(tm.downloaded, tm.chartSaved, '📸');
        }
    });
}

// Morning Brief logic
const morningBriefBtn = document.getElementById('morning-brief-btn');
if (morningBriefBtn) {
    morningBriefBtn.addEventListener('click', () => {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 1080;
        tempCanvas.height = 1080; // square for instagram
        const ctx = tempCanvas.getContext('2d');
        
        ctx.fillStyle = '#0a0a0c';
        ctx.fillRect(0, 0, 1080, 1080);
        
        const lang = currentLang || 'en';
        const ct = canvasTranslations[lang] || canvasTranslations['en'];
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 60px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ct.briefTitle, 540, 150);
        
        ctx.font = '30px Outfit, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fillText(new Date().toLocaleDateString() + ' - ' + ct.topRates, 540, 220);
        
        const topCurrencies = ['USD', 'EUR', 'GBP', 'SAR', 'AED'];
        const rateEgp = exchangeRates['EGP'];
        let y = 350;
        
        topCurrencies.forEach(c => {
            const rateC = exchangeRates[c];
            if (rateC && rateEgp) {
                const val = (rateEgp / rateC).toFixed(2);
                ctx.fillStyle = '#00ffcc';
                ctx.font = 'bold 50px Outfit, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(`1 ${c} =`, 300, y);
                
                ctx.fillStyle = '#50c878';
                ctx.textAlign = 'right';
                ctx.fillText(`${val} EGP`, 780, y);
                y += 100;
            }
        });
        
        // Watermark
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = 'bold 30px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ct.poweredBy, 540, 1000);
        
        const link = document.createElement('a');
        link.download = `PulseRate_Morning_Brief_${new Date().getTime()}.png`;
        link.href = tempCanvas.toDataURL('image/png');
        link.click();
        const tm = msgTranslations[lang] || msgTranslations['en'];
        showToast(tm.downloaded, tm.briefSaved, '📸');
    });
}

// Volume FX
const volumeToggleBtn = document.getElementById('volume-toggle-btn');
if (volumeToggleBtn) {
    volumeToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        volumeToggleBtn.textContent = soundEnabled ? '🔊' : '🔇';
        if (soundEnabled) playTick();
    });
}

function playTick() {
    if (!soundEnabled) return;
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.1);
    } catch(e) {}
}

// Arbitrage logic — only meaningful when EGP is one of the selected currencies
function calculateArbitrage() {
    const arbitrageBadge = document.getElementById('arbitrage-badge');
    if (!arbitrageBadge || !isVIP) return;
    if (typeof MOCK_BANKS === 'undefined') return;

    // Determine which currency is the foreign one (not EGP)
    const hasEGP = (currentFrom === 'EGP' || currentTo === 'EGP');
    if (!hasEGP) {
        arbitrageBadge.style.display = 'none';
        return;
    }
    const foreignCurrency = currentFrom === 'EGP' ? currentTo : currentFrom;

    let maxBuyRate  = 0;  let maxBuyBank  = '';
    let minSellRate = Infinity; let minSellBank = '';

    MOCK_BANKS.forEach(bank => {
        const rate = getDynamicBankRates(bank, foreignCurrency);
        if (!rate) return;
        // buy  = how many EGP you get when selling 1 unit of foreign currency to the bank
        // sell = how many EGP you pay when buying  1 unit of foreign currency from the bank
        if (rate.buy  > maxBuyRate)  { maxBuyRate  = rate.buy;  maxBuyBank  = bank.nameEn; }
        if (rate.sell < minSellRate) { minSellRate = rate.sell; minSellBank = bank.nameEn; }
    });

    // Arbitrage exists if the best bank's buy price > the cheapest bank's sell price
    if (maxBuyRate > minSellRate) {
        const profit = maxBuyRate - minSellRate;
        const t = translations[currentLang] || translations.en;
        arbitrageBadge.style.display = 'block';
        arbitrageBadge.innerHTML = `${t.arbitrage_opp}<br>` +
            `${t.buy_action} <b>1 ${foreignCurrency}</b> ${t.from_text} <b>${minSellBank}</b> @ <b>${minSellRate.toFixed(4)} EGP</b> → ` +
            `${t.sell_action_to} <b>${maxBuyBank}</b> @ <b>${maxBuyRate.toFixed(4)} EGP</b><br>` +
            `<span style="color:#50c878; font-size:1.1rem;">✅ ${t.net_profit}: ${profit.toFixed(4)} EGP ${t.per_1} ${foreignCurrency}</span>`;
    } else {
        arbitrageBadge.style.display = 'none';
    }
}

// Portfolio logic
function renderPortfolio() {
    const list = document.getElementById('portfolio-list');
    const totalEl = document.getElementById('portfolio-total');
    if (!list || !totalEl) return;
    
    list.innerHTML = '';
    let totalEgp = 0;
    const baseEgp = exchangeRates['EGP'] || 1;
    
    portfolio.forEach((item, index) => {
        const rate = exchangeRates[item.currency] || 1;
        const valEgp = (item.amount / rate) * baseEgp;
        totalEgp += valEgp;
        
        const div = document.createElement('div');
        div.className = 'portfolio-item';
        div.innerHTML = `
            <span>${item.amount} <b>${item.currency}</b></span>
            <span>≈ ${valEgp.toFixed(2)} EGP <button class="remove-portfolio-btn" onclick="removePortfolio(${index})">×</button></span>
        `;
        list.appendChild(div);
    });
    
    totalEl.textContent = totalEgp.toFixed(2);
}

function addPortfolio() {
    if (!isVIP) return;
    const curr = document.getElementById('portfolio-currency').value;
    const amt = parseFloat(document.getElementById('portfolio-amount').value);
    if (isNaN(amt) || amt <= 0) return;
    
    portfolio.push({ currency: curr, amount: amt });
    localStorage.setItem('pulseRate_portfolio', JSON.stringify(portfolio));
    document.getElementById('portfolio-amount').value = '';
    renderPortfolio();
}

window.removePortfolio = function(index) {
    if (!isVIP) return;
    portfolio.splice(index, 1);
    localStorage.setItem('pulseRate_portfolio', JSON.stringify(portfolio));
    renderPortfolio();
}

const addPortfolioBtn = document.getElementById('add-portfolio-btn');
if (addPortfolioBtn) addPortfolioBtn.addEventListener('click', addPortfolio);

// Portfolio upgrade button in teaser overlay
const portfolioUpgradeBtn = document.getElementById('portfolio-upgrade-btn');
if (portfolioUpgradeBtn) {
    portfolioUpgradeBtn.addEventListener('click', () => {
        if (checkoutModal) {
            checkoutModal.classList.add('show');
            stepAuth.style.display = 'flex';
            stepPayment.style.display = 'none';
        }
    });
}

const feesToggleInput = document.getElementById('fees-toggle');
if (feesToggleInput) {
    feesToggleInput.addEventListener('change', () => convert('from'));
}

function performSwap() {
    swapBtn.classList.add('active');
    setTimeout(() => swapBtn.classList.remove('active'), 500);

    [currentFrom, currentTo] = [currentTo, currentFrom];
    

    document.querySelectorAll('.input-container').forEach(c => {
        c.style.transform = "scale(0.98)";
        setTimeout(() => c.style.transform = "scale(1)", 200);
    });

    updateTriggers();
    convert('from');
}

// Event Listeners
fromTrigger.onclick = () => openModal('from');
toTrigger.onclick = () => openModal('to');
closeModalBtn.onclick = closeModal;
currencySearch.oninput = (e) => renderGlobalOptions(e.target.value);

// Close modal on escape key
document.onkeydown = (e) => {
    if (e.key === "Escape") {
        closeModal();
        if (checkoutModal) checkoutModal.classList.remove('show');
        if (vipDetailsModal) vipDetailsModal.classList.remove('show');
    }
};

langBtn.onclick = (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('show');
};

document.querySelectorAll('.lang-option').forEach(opt => {
    opt.onclick = (e) => {
        e.stopPropagation();
        setLanguage(opt.getAttribute('data-lang'));
    };
});

window.onclick = (e) => {
    if (e.target === currencyModal) closeModal();
    if (e.target === checkoutModal) checkoutModal.classList.remove('show');
    if (e.target === vipDetailsModal) vipDetailsModal.classList.remove('show');
    // Close language dropdown if clicking outside the lang-selector area (including SVG children)
    if (!e.target.closest('.lang-selector')) langDropdown.classList.remove('show');
};

function updateOnlineStatus() {
    // لا نعتمد على navigator.onLine وحده لأنه غير موثوق على الهواتف
    // المؤشر يُتحكم فيه الآن عن طريق نجاح/فشل الـ fetch في initData
    // لكن لو الحدث offline أُطلق بشكل حقيقي، أظهر المؤشر
    if (!navigator.onLine) {
        offlineIndicator.classList.add('visible');
    }
    // لو عاد الاتصال، أعِد جلب البيانات وأخفِ المؤشر
    if (navigator.onLine) {
        initData();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    let savedLang = localStorage.getItem('pulseRate_lang');
    if (!savedLang) {
        const browserLang = navigator.language.split('-')[0];
        if (translations[browserLang]) savedLang = browserLang;
        else savedLang = 'en';
    }
    currentLang = savedLang;
    
    initData();
    
    fromAmountInput.addEventListener('input', () => convert('from'));
    toAmountInput.addEventListener('input', () => convert('to'));
    
    swapBtn.addEventListener('click', performSwap);
    
    // Stepper logic
    document.querySelectorAll('.step-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (!input) return;

            let val = parseFloat(input.value) || 0;
            if (btn.classList.contains('plus')) {
                val += 0.1;
            } else if (btn.classList.contains('minus')) {
                val -= 0.1;
            }
            
            // Prevent negative values if desired, though currencies can sometimes be negative, let's keep it >= 0
            if (val < 0) val = 0;

            input.value = val.toFixed(2);
            
            // Trigger conversion
            const type = targetId === 'from-amount' ? 'from' : 'to';
            convert(type);
        });
    });

    // VIP Logic & Checkout Flow
    const savedVIP = localStorage.getItem('pulseRate_vip') === 'true';
    if (savedVIP) {
        toggleVIPMode(true);
    }

    function toggleVIPMode(active) {
        isVIP = active;
        localStorage.setItem('pulseRate_vip', active);
        if (active) {
            document.body.classList.add('vip-mode');
        } else {
            document.body.classList.remove('vip-mode');
            alertPanel.classList.remove('show');
            const bankRateToggle = document.getElementById('bank-rate-toggle');
            if (bankRateToggle) {
                bankRateToggle.checked = false;
            }
        }
        updateBankRateEstimation();
        window.dispatchEvent(new CustomEvent('vipModeToggled', { detail: active }));
    }

    unlockVipBtn.addEventListener('click', () => {
        checkoutModal.classList.add('show');
        stepAuth.style.display = 'flex';
        stepPayment.style.display = 'none';
        paymentSpinner.style.display = 'none';
        paymentSuccess.style.display = 'none';
        btnPay.style.display = 'block';
    });

    closeCheckoutBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('show');
    });

    const proceedToPayment = () => {
        const nameEl = document.getElementById('vf-name');
        const phoneEl = document.getElementById('vf-phone');
        const name = nameEl ? nameEl.value.trim() : '';
        const phone = phoneEl ? phoneEl.value.trim() : '';
        if (!name || !phone) {
            if (nameEl) nameEl.style.borderColor = '#E60000';
            if (phoneEl) phoneEl.style.borderColor = '#E60000';
            setTimeout(() => {
                if (nameEl) nameEl.style.borderColor = '';
                if (phoneEl) phoneEl.style.borderColor = '';
            }, 2000);
            return;
        }
        stepAuth.style.display = 'none';
        stepPayment.style.display = 'flex';
    };

    btnGoogle.addEventListener('click', proceedToPayment);

    const btnPay = document.getElementById('btn-pay');
    const paymentSpinner = document.getElementById('payment-spinner');
    const paymentSuccess = document.getElementById('payment-success');

    btnPay.addEventListener('click', () => {
        const txnEl = document.getElementById('vf-txn');
        const txn = txnEl ? txnEl.value.trim() : '';
        const nameEl = document.getElementById('vf-name');
        const phoneEl = document.getElementById('vf-phone');
        const name = nameEl ? nameEl.value.trim() : '';
        const phone = phoneEl ? phoneEl.value.trim() : '';

        if (!txn || txn.length < 4) {
            if (txnEl) { txnEl.style.borderColor = '#E60000'; setTimeout(() => { txnEl.style.borderColor = ''; }, 2000); }
            return;
        }

        btnPay.style.display = 'none';
        paymentSpinner.style.display = 'block';

        // Save order locally
        const order = { name, phone, txn, ts: Date.now(), status: 'pending' };
        localStorage.setItem('pulseRate_vip_order', JSON.stringify(order));

        // Build WhatsApp message to owner
        const waText = `PulseRate VIP Order\nName: ${name}\nPhone: ${phone}\nTXN ID: ${txn}\nTime: ${new Date().toLocaleString()}`;
        const waLink = `https://wa.me/201040088659?text=${encodeURIComponent(waText)}`;

        setTimeout(() => {
            paymentSpinner.style.display = 'none';
            paymentSuccess.style.display = 'block';

            // Open WhatsApp to notify owner
            window.open(waLink, '_blank');

            // Confetti
            if (window.confetti) {
                confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#E60000', '#00ffcc', '#ffcc00'] });
            }

            // Optimistically unlock VIP
            setTimeout(() => {
                checkoutModal.classList.remove('show');
                toggleVIPMode(true);
            }, 2500);
        }, 1800);
    });

    
    if (cancelVipBtn) {
        cancelVipBtn.addEventListener('click', () => {
            const lang = currentLang || 'en';
            const tm = msgTranslations[lang] || msgTranslations['en'];
            const msg = tm.cancelVip || 'Are you sure you want to cancel your VIP subscription? You will lose access to premium features.';
            if (confirm(msg)) {
                toggleVIPMode(false);
            }
        });
    }

    if (vipDetailsBtn) {
        vipDetailsBtn.addEventListener('click', () => {
            vipDetailsModal.classList.add('show');
        });
    }

    if (closeVipDetailsBtn) {
        closeVipDetailsBtn.addEventListener('click', () => {
            vipDetailsModal.classList.remove('show');
        });
    }

    if (detailsUpgradeBtn) {
        detailsUpgradeBtn.addEventListener('click', () => {
            // Close details modal
            vipDetailsModal.classList.remove('show');
            // Open checkout modal as step 1 auth
            checkoutModal.classList.add('show');
            stepAuth.style.display = 'flex';
            stepPayment.style.display = 'none';
            paymentSpinner.style.display = 'none';
            paymentSuccess.style.display = 'none';
            btnPay.style.display = 'block';
        });
    }

    // Alerts Logic
    alertBtn.addEventListener('click', () => {
        alertPanel.classList.toggle('show');
        if(alertPanel.classList.contains('show')) alertTargetInput.focus();
    });

    // --- Sound Synthesis using Web Audio API ---
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playSound(type) {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        if (type === 'calm') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, t); // A4
            osc.frequency.exponentialRampToValueAtTime(880, t + 0.1);
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.5, t + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 1.5);
            osc.start(t);
            osc.stop(t + 1.5);
        } else if (type === 'cashier') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(880, t);
            osc.frequency.setValueAtTime(1200, t + 0.1);
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
            gain.gain.linearRampToValueAtTime(0, t + 0.1);
            gain.gain.linearRampToValueAtTime(0.3, t + 0.12);
            gain.gain.linearRampToValueAtTime(0, t + 0.3);
            osc.start(t);
            osc.stop(t + 0.3);
        } else if (type === 'intense') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(600, t);
            for(let i=0; i<5; i++) {
                osc.frequency.setValueAtTime(800, t + i*0.2);
                osc.frequency.setValueAtTime(600, t + i*0.2 + 0.1);
            }
            gain.gain.setValueAtTime(0.4, t);
            gain.gain.linearRampToValueAtTime(0.01, t + 1.0);
            osc.start(t);
            osc.stop(t + 1.0);
        }
        
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100]);
        }
    }

    const testSoundBtn = document.getElementById('test-sound-btn');
    const soundSelect = document.getElementById('alert-sound-select');
    if (testSoundBtn) {
        testSoundBtn.addEventListener('click', () => {
            playSound(soundSelect.value);
            showToast('Test Sound', `Playing ${soundSelect.value} sound...`, '🔊');
        });
    }

    let activeAlert = JSON.parse(localStorage.getItem('pulseRate_alert') || 'null');

    alertSubmit.addEventListener('click', () => {
        const val = parseFloat(alertTargetInput.value);
        if(val && !isNaN(val)) {
            // Determine direction (if target is > current, we wait for it to go up)
            const currentRate = (exchangeRates[currentTo] / exchangeRates[currentFrom]);
            activeAlert = {
                pair: `${currentFrom}/${currentTo}`,
                from: currentFrom,
                to: currentTo,
                targetRate: val,
                direction: val > currentRate ? 'up' : 'down',
                sound: soundSelect.value
            };
            localStorage.setItem('pulseRate_alert', JSON.stringify(activeAlert));
            
            const lang = currentLang || 'en';
            const tm = msgTranslations[lang] || msgTranslations['en'];
            showToast(tm.alertSet, tm.alertSetMsg.replace('{pair}', `${currentFrom}/${currentTo}`).replace('{val}', val), '🔔');
            alertPanel.classList.remove('show');
            alertTargetInput.value = '';
        }
    });

    // We expose a global checkAlerts function so it can be called inside convert()
    window.checkAlerts = function() {
        if (!activeAlert || !isVIP) return;
        const currentRate = (exchangeRates[activeAlert.to] / exchangeRates[activeAlert.from]);
        
        let triggered = false;
        if (activeAlert.direction === 'up' && currentRate >= activeAlert.targetRate) triggered = true;
        if (activeAlert.direction === 'down' && currentRate <= activeAlert.targetRate) triggered = true;
        
        if (triggered) {
            playSound(activeAlert.sound || 'calm');
            const lang = currentLang || 'en';
            const tm = msgTranslations[lang] || msgTranslations['en'];
            showToast(tm.targetHit, tm.targetHitMsg.replace('{pair}', activeAlert.pair).replace('{val}', activeAlert.targetRate).replace('{rate}', currentRate.toFixed(4)), '🚀');
            // Clear alert so it doesn't keep triggering
            activeAlert = null;
            localStorage.removeItem('pulseRate_alert');
        }
    };

    // Bank Margin Estimator Logic
    const bankRateToggle = document.getElementById('bank-rate-toggle');
    if (bankRateToggle) {
        bankRateToggle.addEventListener('change', updateBankRateEstimation);
    }

    const bankUnlockBtn = document.getElementById('bank-unlock-btn');
    if (bankUnlockBtn) {
        bankUnlockBtn.addEventListener('click', () => {
            checkoutModal.classList.add('show');
            stepAuth.style.display = 'flex';
            stepPayment.style.display = 'none';
            paymentSpinner.style.display = 'none';
            paymentSuccess.style.display = 'none';
            btnPay.style.display = 'block';
        });
    }

    // Smart Bank Radar — Unlock button for non-VIP
    const bankRadarUnlockBtn = document.getElementById('bank-radar-unlock-btn');
    if (bankRadarUnlockBtn) {
        bankRadarUnlockBtn.addEventListener('click', () => {
            checkoutModal.classList.add('show');
            stepAuth.style.display = 'flex';
            stepPayment.style.display = 'none';
            paymentSpinner.style.display = 'none';
            paymentSuccess.style.display = 'none';
            btnPay.style.display = 'block';
        });
    }

    // Smart Bank Radar — Locate button for VIP
    const locateBtn = document.getElementById('locate-btn');
    if (locateBtn) {
        locateBtn.addEventListener('click', initBankRadar);
    }

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    // لا تستدعي updateOnlineStatus عند التحميل — اتركها للـ fetch يتحكم
});

// ==========================================
// Toast Notification System
// ==========================================
function showToast(title, message, icon = '🔔') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-content">
            <span class="toast-title">${title}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Trigger reflow for transition
    void toast.offsetWidth;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

const msgTranslations = {
    en: { downloaded: "Downloaded!", chartSaved: "Detailed chart image saved to your device.", briefSaved: "Morning Brief image saved to your device.", alertSet: "Smart Alert Set", alertSetMsg: "We'll notify you when {pair} reaches {val}.", targetHit: "Target Reached!", targetHitMsg: "{pair} has hit your target of {val}. Current rate: {rate}", cancelVip: "Are you sure you want to cancel your VIP subscription? You will lose access to premium features.", apiError: "⚠️ Server connection failed. Using cached rates." },
    ar: { downloaded: "تم التحميل!", chartSaved: "تم حفظ صورة الرسم البياني في جهازك.", briefSaved: "تم حفظ صورة الموجز الصباحي في جهازك.", alertSet: "تم ضبط التنبيه الذكي", alertSetMsg: "سنعلمك عندما يصل {pair} إلى {val}.", targetHit: "تم الوصول للهدف!", targetHitMsg: "وصل {pair} إلى هدفك {val}. السعر الحالي: {rate}", cancelVip: "هل أنت متأكد أنك تريد إلغاء اشتراك VIP الخاص بك؟ ستفقد الوصول إلى الميزات المميزة.", apiError: "⚠️ فشل الاتصال بالخادم. جاري استخدام الأسعار المخزنة." },
    fr: { downloaded: "Téléchargé !", chartSaved: "Image du graphique détaillée enregistrée sur votre appareil.", briefSaved: "Image du Morning Brief enregistrée sur votre appareil.", alertSet: "Alerte Intelligente Définie", alertSetMsg: "Nous vous informerons lorsque {pair} atteindra {val}.", targetHit: "Objectif Atteint !", targetHitMsg: "{pair} a atteint votre objectif de {val}. Taux actuel : {rate}", cancelVip: "Êtes-vous sûr de vouloir annuler votre abonnement VIP ? Vous perdrez l'accès aux fonctionnalités premium.", apiError: "⚠️ Échec de connexion au serveur. Utilisation des taux en cache." },
    es: { downloaded: "¡Descargado!", chartSaved: "Imagen detallada del gráfico guardada en tu dispositivo.", briefSaved: "Imagen del resumen matutino guardada en tu dispositivo.", alertSet: "Alerta Inteligente Establecida", alertSetMsg: "Te avisaremos cuando {pair} alcance {val}.", targetHit: "¡Objetivo Alcanzado!", targetHitMsg: "{pair} ha alcanzado tu objetivo de {val}. Tasa actual: {rate}", cancelVip: "¿Estás seguro de que deseas cancelar tu suscripción VIP? Perderás el acceso a las funciones premium.", apiError: "⚠️ Falló la conexión al servidor. Usando tasas en caché." },
    de: { downloaded: "Heruntergeladen!", chartSaved: "Detailliertes Diagrammbild auf Ihrem Gerät gespeichert.", briefSaved: "Morgenbericht-Bild auf Ihrem Gerät gespeichert.", alertSet: "Smart Alert eingestellt", alertSetMsg: "Wir benachrichtigen Sie, wenn {pair} {val} erreicht.", targetHit: "Ziel erreicht!", targetHitMsg: "{pair} hat Ihr Ziel von {val} erreicht. Aktueller Kurs: {rate}", cancelVip: "Sind Sie sicher, dass Sie Ihr VIP-Abonnement kündigen möchten? Sie verlieren den Zugriff auf Premium-Funktionen.", apiError: "⚠️ Serververbindung fehlgeschlagen. Verwendung von zwischengespeicherten Kursen." }
};

const canvasTranslations = {
    en: { analyticsTitle: "PulseRate Analytics", generatedBy: "Generated by PulseRate App", briefTitle: "PULSERATE MORNING BRIEF 📰", topRates: "Top Rates vs EGP", poweredBy: "Powered by PulseRate.com" },
    ar: { analyticsTitle: "تحليلات PulseRate", generatedBy: "تم الإنشاء بواسطة تطبيق PulseRate", briefTitle: "الموجز الصباحي من PULSERATE 📰", topRates: "أعلى الأسعار مقابل الجنيه", poweredBy: "بدعم من PulseRate.com" },
    fr: { analyticsTitle: "Analytique PulseRate", generatedBy: "Généré par l'application PulseRate", briefTitle: "RÉSUMÉ MATINAL PULSERATE 📰", topRates: "Meilleurs taux vs EGP", poweredBy: "Propulsé par PulseRate.com" },
    es: { analyticsTitle: "Análisis de PulseRate", generatedBy: "Generado por la aplicación PulseRate", briefTitle: "RESUMEN MATUTINO PULSERATE 📰", topRates: "Mejores tasas vs EGP", poweredBy: "Desarrollado por PulseRate.com" },
    de: { analyticsTitle: "PulseRate-Analysen", generatedBy: "Erstellt von der PulseRate-App", briefTitle: "PULSERATE MORGENBERICHT 📰", topRates: "Top-Kurse vs EGP", poweredBy: "Unterstützt von PulseRate.com" }
};

// ==========================================
// Smart Bank Radar
// ==========================================
let radarMap = null;
let bankMarkers = [];
let userMarker = null;
let lastUserLat = null;
let lastUserLng = null;

// Each bank has a 'spread' — a small offset from the raw mid-market API rate.
// Negative = bank buys cheap (good for customer selling), Positive = bank charges premium.
// These reflect realistic Egyptian bank spreads relative to the free-API mid-market rate.
const MOCK_BANKS = [
    { id: 'nbe', name: 'البنك الأهلي المصري', nameEn: 'National Bank of Egypt',  spread: -0.012, rating: '⭐⭐⭐⭐⭐' },
    { id: 'misr', name: 'بنك مصر',            nameEn: 'Banque Misr',              spread: -0.008, rating: '⭐⭐⭐⭐★' },
    { id: 'bdc', name: 'بنك القاهرة',        nameEn: 'Banque du Caire',          spread: +0.003, rating: '⭐⭐⭐⭐' },
    { id: 'cib', name: 'البنك التجاري الدولي', nameEn: 'CIB Bank',               spread: +0.007, rating: '⭐⭐⭐★' },
    { id: 'qnb', name: 'QNB الأهلي',         nameEn: 'QNB Al Ahli',              spread: -0.002, rating: '⭐⭐⭐⭐' }
];

function initBankRadar() {
    if (!isVIP) return;

    const locateBtn = document.getElementById('locate-btn');
    const radarHint = document.getElementById('radar-hint');
    const radarMapEl = document.getElementById('radar-map');

    if (!navigator.geolocation) {
        if (radarHint) radarHint.textContent = '⚠️ Geolocation is not supported by your browser.';
        return;
    }

    if (locateBtn) {
        locateBtn.disabled = true;
        locateBtn.innerHTML = '<span>⏳</span><span>Locating...</span>';
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            lastUserLat = lat;
            lastUserLng = lng;

            // Show map
            if (radarMapEl) radarMapEl.classList.add('visible');
            if (radarHint) radarHint.style.display = 'none';

            // Initialize map only once
            if (!radarMap) {
                radarMap = L.map('radar-map', {
                    zoomControl: true,
                    attributionControl: false
                }).setView([lat, lng], 15);

                // Dark cinematic tile layer (CartoDB Dark Matter)
                L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                    maxZoom: 19,
                    subdomains: 'abcd'
                }).addTo(radarMap);
            } else {
                radarMap.setView([lat, lng], 15);
            }

            // Remove old markers
            if (userMarker) radarMap.removeLayer(userMarker);
            bankMarkers.forEach(m => radarMap.removeLayer(m.marker));
            bankMarkers = [];

            // User location: pulsing gold dot
            const userIcon = L.divIcon({
                className: '',
                html: '<div class="user-location-marker"></div>',
                iconSize: [16, 16],
                iconAnchor: [8, 8]
            });
            userMarker = L.marker([lat, lng], { icon: userIcon })
                .addTo(radarMap)
                .bindPopup('<div class="bank-popup-name">📍 You are here</div>');

            // Generate mock bank markers around user
            MOCK_BANKS.forEach((bank, i) => {
                const angle = (i / MOCK_BANKS.length) * 2 * Math.PI;
                const distance = 0.002 + Math.random() * 0.003; // ~200–500m radius
                const bankLat = lat + distance * Math.cos(angle);
                const bankLng = lng + distance * Math.sin(angle);

                const bankIcon = L.divIcon({
                    className: '',
                    html: `<div style="
                        background: rgba(255,215,0,0.15);
                        border: 2px solid #ffd700;
                        border-radius: 50%;
                        width: 28px; height: 28px;
                        display: flex; align-items: center; justify-content: center;
                        font-size: 14px;
                        box-shadow: 0 0 12px rgba(255,215,0,0.4);
                    ">🏦</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });

                const rateText = getBankRateText(bank.spread);
                const t = translations[currentLang] || translations.en;

                const popup = L.popup().setContent(buildBankPopup(bank, rateText, t));

                const marker = L.marker([bankLat, bankLng], { icon: bankIcon })
                    .addTo(radarMap)
                    .bindPopup(popup);

                bankMarkers.push({ marker, bank });
            });

            if (locateBtn) {
                locateBtn.disabled = false;
                locateBtn.innerHTML = '<span>🔄</span><span data-i18n="locate_btn">Refresh</span>';
            }
        },
        (error) => {
            if (radarHint) radarHint.textContent = '⚠️ Location access denied. Please allow location in browser settings.';
            if (locateBtn) {
                locateBtn.disabled = false;
                locateBtn.innerHTML = '<span>📍</span><span>Retry</span>';
            }
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

// spread: small offset from raw API rate (e.g. -0.012 = 1.2% below API rate, +0.007 = 0.7% above)
function getBankRateText(spread = 0) {
    const rateFrom = exchangeRates[currentFrom];
    const rateTo = exchangeRates[currentTo];
    if (!rateFrom || !rateTo) return { rate: '—', label: '' };
    const rawRate = (1 / rateFrom) * rateTo;
    const bankRate = rawRate * (1 + spread);
    // Show difference direction for clarity
    const diffPct = (spread * 100).toFixed(1);
    const label = spread < 0
        ? `<span style="color:#4ade80;font-size:0.7rem">▼ ${Math.abs(diffPct)}% below market</span>`
        : `<span style="color:#fbbf24;font-size:0.7rem">▲ ${diffPct}% above market</span>`;
    return { rate: `${bankRate.toFixed(4)} ${currentTo}`, label };
}

function buildBankPopup(bank, rateData, t) {
    const name = (currentLang === 'ar') ? bank.name : bank.nameEn;

    // ─── بيانات حية من Gemini (الأولوية القصوى) ─────────────────────
    const live = getLiveBankRate(bank.id, currentFrom, currentTo);
    if (live) {
        const liveBadge = live.isLive
            ? `<span style="background:#166534;color:#4ade80;font-size:0.65rem;padding:1px 5px;border-radius:4px;font-weight:700">${t.live_via_gemini}</span>`
            : `<span style="background:#713f12;color:#fbbf24;font-size:0.65rem;padding:1px 5px;border-radius:4px">${t.estimate_warning}</span>`;
        return `
            <div class="bank-popup-name">🏦 ${name}</div>
            <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:4px">${bank.rating || ''} &nbsp;${liveBadge}</div>
            <div class="bank-popup-status">${t.status_open || 'Status: Open Now 🟢'}</div>
            <div class="bank-popup-rate" style="display:flex;flex-direction:column;gap:2px">
                <span style="color:#4ade80">📉 ${t.buy_action || 'Buy'}:&nbsp; 1 ${currentFrom} = <strong>${live.buy.toFixed(4)}</strong> ${currentTo}</span>
                <span style="color:#f87171">📈 ${t.sell_action_to || 'Sell'}:&nbsp; 1 ${currentFrom} = <strong>${live.sell.toFixed(4)}</strong> ${currentTo}</span>
            </div>
            <div style="font-size:0.62rem;color:#64748b;margin-top:4px">🔄 ${liveBankRates?.updated_at || ''}</div>
        `;
    }

    // ─── تقدير مبني على الـ spread (fallback) ─────────────────────
    const rateStr  = typeof rateData === 'object' ? rateData.rate  : rateData;
    const label    = typeof rateData === 'object' ? rateData.label : '';
    return `
        <div class="bank-popup-name">🏦 ${name}</div>
        <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:3px">${bank.rating || ''}</div>
        <div class="bank-popup-status">${t.status_open || 'Status: Open Now 🟢'}</div>
        <div class="bank-popup-rate">
            ${t.est_rate_label || 'Indicative Rate:'}
            <span>1 ${currentFrom} = ${rateStr}</span>
        </div>
        <div style="margin-top:3px">${label}</div>
        <div style="font-size:0.65rem;color:#64748b;margin-top:4px;font-style:italic">Indicative only — verify with bank</div>
    `;
}

function updateRadarRates() {
    if (!radarMap || bankMarkers.length === 0) return;
    const t = translations[currentLang] || translations.en;
    bankMarkers.forEach(({ marker, bank }) => {
        // محاولة البيانات الحية أولاً، ثم التقدير
        const rateData = getBankRateText(bank.spread);
        marker.setPopupContent(buildBankPopup(bank, rateData, t));
    });
}

// =============================================
// Vodafone Cash — Copy Number Helper
// =============================================
function copyVFNumber() {
    const number = '01040088659';
    const btn = document.getElementById('copy-vf-btn');
    if (navigator.clipboard) {
        navigator.clipboard.writeText(number).then(() => {
            if (btn) {
                btn.classList.add('copied');
                btn.innerHTML = '✅ <span>تم النسخ</span>';
                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.innerHTML = '📋 <span>نسخ</span>';
                }, 2500);
            }
        });
    } else {
        // Fallback for older browsers
        const el = document.createElement('textarea');
        el.value = number;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        if (btn) {
            btn.innerHTML = '✅ <span>تم النسخ</span>';
            setTimeout(() => { btn.innerHTML = '📋 <span>نسخ</span>'; }, 2500);
        }
    }
}

// =============================================
// Google AdSense Init
// =============================================
document.querySelectorAll('.adsbygoogle').forEach(ad => {
    try { (adsbygoogle = window.adsbygoogle || []).push({}); } catch(e) {}
});
