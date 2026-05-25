// ============================================================
// ✅ FIX: Timeframe Button Click Listeners
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            updateAnalytics();
        });
    });
});

// ============================================================
// 🎓 Interactive Feature Tour System
// ============================================================
const tourTranslations = {
    en: {
        skip: "Skip",
        back: "← Back",
        next: "Next →",
        done: "✅ Done!",
        toastTitle: "Tour Complete! 🎉",
        toastBody: "You now know all the features of PulseRate!",
        steps: [
            { title: '💱 Currency Selector', body: 'Tap here to choose your <b>source currency</b>. You can search from 12 major world currencies.' },
            { title: '✏️ Enter Amount', body: 'Type any amount here to instantly convert it. Use the <b>+ / −</b> buttons for fine adjustments.' },
            { title: '🔄 Swap Currencies', body: 'Tap this button to <b>instantly reverse</b> the conversion direction.' },
            { title: '🔔 Smart Price Alerts', body: 'Set a <b>target rate</b> and we\'ll notify you (with sound!) the moment the exchange rate hits it. <span style="color:#fbbf24">⭐ VIP feature.</span>' },
            { title: '💸 Bank Fees Simulator', body: 'Toggle this to simulate a realistic <b>10% bank fee</b> so you see what you actually receive after exchange.' },
            { title: '🏦 Bank Rate Estimator', body: 'See the real bank rate with the <b>1.5% hidden margin</b> deducted. Know exactly what the bank takes before you go. <span style="color:#fbbf24">⭐ VIP feature.</span>' },
            { title: '📡 Smart Bank Radar', body: 'Locates the <b>nearest banks</b> to you on a live map, showing each bank\'s exact buy/sell rates for your chosen currency. <span style="color:#fbbf24">⭐ VIP feature.</span>' },
            { title: '💼 Virtual Portfolio', body: 'Add all your foreign currency holdings here. The app calculates their <b>live total value in EGP</b> automatically. <span style="color:#fbbf24">⭐ VIP feature.</span>' },
            { title: '📊 Wealth Analytics Chart', body: 'See the <b>historical trend</b> of your chosen currency pair over 1 Week, 1 Month, or 1 Year. Download as a branded image. <span style="color:#fbbf24">⭐ VIP feature.</span>' }
        ]
    },
    ar: {
        skip: "تخطي",
        back: "← رجوع",
        next: "التالي →",
        done: "✅ انتهى!",
        toastTitle: "اكتملت الجولة! 🎉",
        toastBody: "أنت الآن تعرف جميع ميزات PulseRate!",
        steps: [
            { title: '💱 اختيار العملة', body: 'اضغط هنا لاختيار <b>العملة الأساسية</b>. يمكنك البحث بين 12 عملة عالمية رئيسية.' },
            { title: '✏️ إدخال المبلغ', body: 'اكتب أي مبلغ هنا لتحويله فوراً. استخدم أزرار <b>+ / −</b> للتعديل الدقيق.' },
            { title: '🔄 تبديل العملات', body: 'اضغط على هذا الزر <b>لعكس اتجاه</b> التحويل فوراً.' },
            { title: '🔔 تنبيهات الأسعار الذكية', body: 'حدد <b>سعراً مستهدفاً</b> وسنرسل لك إشعاراً بمجرد وصول السعر إليه. <span style="color:#fbbf24">⭐ ميزة VIP.</span>' },
            { title: '💸 محاكي رسوم البنوك', body: 'قم بتفعيل هذا لمحاكاة <b>رسوم بنكية بنسبة 10%</b> لترى ما ستحصل عليه فعلياً بعد التحويل.' },
            { title: '🏦 حاسبة أسعار البنوك', body: 'شاهد السعر البنكي الحقيقي بعد خصم <b>الهامش المخفي 1.5%</b>. <span style="color:#fbbf24">⭐ ميزة VIP.</span>' },
            { title: '📡 رادار البنوك الذكي', body: 'يحدد <b>أقرب البنوك</b> إليك على خريطة حية، ويعرض أسعار البيع/الشراء لكل بنك. <span style="color:#fbbf24">⭐ ميزة VIP.</span>' },
            { title: '💼 المحفظة الوهمية', body: 'أضف جميع مدخراتك من العملات الأجنبية هنا. التطبيق يحسب <b>قيمتها الإجمالية الحية بالجنيه</b> تلقائياً. <span style="color:#fbbf24">⭐ ميزة VIP.</span>' },
            { title: '📊 رسم تحليلات الثروة', body: 'شاهد <b>الاتجاه التاريخي</b> لزوج العملات المختار على مدار أسبوع، شهر، أو سنة. <span style="color:#fbbf24">⭐ ميزة VIP.</span>' }
        ]
    },
    fr: {
        skip: "Passer",
        back: "← Retour",
        next: "Suivant →",
        done: "✅ Terminé !",
        toastTitle: "Visite Terminée ! 🎉",
        toastBody: "Vous connaissez maintenant toutes les fonctionnalités de PulseRate !",
        steps: [
            { title: '💱 Sélecteur de Devise', body: 'Appuyez ici pour choisir votre <b>devise source</b>. Vous pouvez rechercher parmi 12 grandes devises.' },
            { title: '✏️ Entrer le Montant', body: 'Tapez un montant ici pour le convertir instantanément. Utilisez les boutons <b>+ / −</b> pour des ajustements précis.' },
            { title: '🔄 Échanger les Devises', body: 'Appuyez sur ce bouton pour <b>inverser instantanément</b> le sens de la conversion.' },
            { title: '🔔 Alertes de Prix', body: 'Fixez un <b>taux cible</b> et nous vous informerons dès que le taux de change l\'atteindra. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💸 Simulateur de Frais', body: 'Activez ceci pour simuler des <b>frais bancaires de 10%</b>.' },
            { title: '🏦 Estimateur de Taux', body: 'Voyez le vrai taux bancaire avec la <b>marge cachée de 1,5%</b> déduite. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📡 Radar Bancaire', body: 'Localise les <b>banques les plus proches</b> de vous sur une carte en direct. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💼 Portefeuille Virtuel', body: 'Ajoutez ici tous vos avoirs en devises. L\'application calcule leur <b>valeur totale en direct</b>. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📊 Graphique d\'Analyse', body: 'Consultez la <b>tendance historique</b> sur 1 Semaine, 1 Mois ou 1 An. <span style="color:#fbbf24">⭐ VIP.</span>' }
        ]
    },
    es: {
        skip: "Saltar",
        back: "← Volver",
        next: "Siguiente →",
        done: "✅ ¡Listo!",
        toastTitle: "¡Recorrido Completado! 🎉",
        toastBody: "¡Ahora conoces todas las funciones de PulseRate!",
        steps: [
            { title: '💱 Selector de Divisas', body: 'Toca aquí para elegir tu <b>moneda de origen</b>. Puedes buscar entre 12 monedas principales.' },
            { title: '✏️ Ingresar Monto', body: 'Escribe cualquier cantidad aquí para convertirla al instante. Usa los botones <b>+ / −</b> para ajustes precisos.' },
            { title: '🔄 Intercambiar Divisas', body: 'Toca este botón para <b>invertir instantáneamente</b> la dirección de conversión.' },
            { title: '🔔 Alertas de Precio', body: 'Establece una <b>tasa objetivo</b> y te avisaremos en cuanto el tipo de cambio la alcance. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💸 Simulador de Tarifas', body: 'Activa esto para simular una <b>tarifa bancaria realista del 10%</b>.' },
            { title: '🏦 Estimador de Tasa', body: 'Ve la tasa bancaria real con el <b>margen oculto del 1.5%</b> deducido. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📡 Radar Bancario', body: 'Localiza los <b>bancos más cercanos</b> a ti en un mapa en vivo. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💼 Cartera Virtual', body: 'Añade aquí tus ahorros en divisas. La app calcula su <b>valor total en vivo</b> automáticamente. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📊 Gráfico de Análisis', body: 'Ve la <b>tendencia histórica</b> de tu par de divisas en 1 Semana, 1 Mes o 1 Año. <span style="color:#fbbf24">⭐ VIP.</span>' }
        ]
    },
    de: {
        skip: "Überspringen",
        back: "← Zurück",
        next: "Weiter →",
        done: "✅ Fertig!",
        toastTitle: "Tour abgeschlossen! 🎉",
        toastBody: "Sie kennen nun alle Funktionen von PulseRate!",
        steps: [
            { title: '💱 Währungsauswahl', body: 'Tippen Sie hier, um Ihre <b>Ausgangswährung</b> zu wählen.' },
            { title: '✏️ Betrag eingeben', body: 'Geben Sie hier einen Betrag ein, um ihn sofort umzurechnen. Nutzen Sie die <b>+ / −</b> Tasten.' },
            { title: '🔄 Währungen tauschen', body: 'Tippen Sie hier, um die <b>Umrechnungsrichtung sofort umzukehren</b>.' },
            { title: '🔔 Intelligente Preisalarme', body: 'Setzen Sie einen <b>Zielkurs</b>, und wir benachrichtigen Sie sobald dieser erreicht ist. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💸 Bankgebühren-Simulator', body: 'Aktivieren Sie dies, um realistische <b>10% Bankgebühren</b> zu simulieren.' },
            { title: '🏦 Bankkurs-Schätzer', body: 'Sehen Sie den echten Bankkurs abzüglich der <b>1,5% versteckten Marge</b>. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📡 Smart Bank Radar', body: 'Findet die <b>nächstgelegenen Banken</b> auf einer Live-Karte. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '💼 Virtuelles Portfolio', body: 'Fügen Sie hier alle Ihre Fremdwährungsbestände hinzu. Die App berechnet automatisch den <b>Live-Gesamtwert</b>. <span style="color:#fbbf24">⭐ VIP.</span>' },
            { title: '📊 Vermögensanalyse-Diagramm', body: 'Sehen Sie den <b>historischen Trend</b> Ihres Währungspaares über 1 Woche, 1 Monat oder 1 Jahr. <span style="color:#fbbf24">⭐ VIP.</span>' }
        ]
    }
};

const TOUR_TARGETS = [
    { targetId: 'trigger-from', position: 'bottom' },
    { targetId: 'from-amount', position: 'bottom' },
    { targetId: 'swap-btn', position: 'right' },
    { targetId: 'alert-btn', position: 'left' },
    { targetId: 'fees-toggle', position: 'top' },
    { targetId: 'bank-estimator-panel', position: 'top' },
    { targetId: 'bank-radar-panel', position: 'top' },
    { targetId: 'portfolio-panel', position: 'top' },
    { targetId: 'analytics-panel', position: 'top' }
];

let tourStep = 0;
let tourOverlay = null;
let tourBox = null;
let tourHighlight = null;

function startTour() {
    if (tourOverlay) return;

    tourOverlay = document.createElement('div');
    tourOverlay.id = 'tour-overlay';
    tourOverlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9997;
        pointer-events: none;
    `;
    document.body.appendChild(tourOverlay);

    tourHighlight = document.createElement('div');
    tourHighlight.id = 'tour-highlight';
    tourHighlight.style.cssText = `
        position: fixed; z-index: 9998; border-radius: 12px;
        box-shadow: 0 0 0 9999px rgba(0,0,0,0.75), 0 0 0 3px #00ffcc, 0 0 24px rgba(0,255,204,0.5);
        transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
        pointer-events: none;
    `;
    document.body.appendChild(tourHighlight);

    tourBox = document.createElement('div');
    tourBox.id = 'tour-box';
    tourBox.style.cssText = `
        position: fixed; z-index: 9999; width: 300px;
        background: linear-gradient(135deg, rgba(18,18,28,0.99), rgba(8,8,18,0.99));
        border: 1px solid rgba(0,255,204,0.35);
        border-radius: 16px; padding: 20px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.7), 0 0 24px rgba(0,255,204,0.1);
        font-family: 'Outfit', sans-serif;
        color: white;
        transition: top 0.3s ease, left 0.3s ease;
    `;
    document.body.appendChild(tourBox);

    showTourStep(0);
}

function showTourStep(index) {
    tourStep = index;
    const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';
    const t = tourTranslations[lang] || tourTranslations['en'];
    
    const stepTarget = TOUR_TARGETS[index];
    const total = TOUR_TARGETS.length;
    const target = document.getElementById(stepTarget.targetId);
    
    const step = t.steps[index];

    if (!target) { nextTourStep(); return; }

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
        const rect = target.getBoundingClientRect();
        const pad = 8;
        const vw = window.innerWidth, vh = window.innerHeight;
        const boxW = 300, boxH = 200;

        tourHighlight.style.left   = (rect.left - pad) + 'px';
        tourHighlight.style.top    = (rect.top - pad) + 'px';
        tourHighlight.style.width  = (rect.width + pad * 2) + 'px';
        tourHighlight.style.height = (rect.height + pad * 2) + 'px';

        let boxTop, boxLeft;
        if (stepTarget.position === 'bottom' && rect.bottom + boxH + 20 < vh) {
            boxTop  = rect.bottom + pad + 10;
            boxLeft = Math.min(Math.max(rect.left, 10), vw - boxW - 10);
        } else if (stepTarget.position === 'top' && rect.top - boxH - 20 > 0) {
            boxTop  = rect.top - boxH - 10;
            boxLeft = Math.min(Math.max(rect.left, 10), vw - boxW - 10);
        } else if (stepTarget.position === 'right' && rect.right + boxW + 20 < vw) {
            boxTop  = Math.min(Math.max(rect.top, 10), vh - boxH - 10);
            boxLeft = rect.right + 10;
        } else {
            boxTop  = Math.min(rect.bottom + 10, vh - boxH - 10);
            boxLeft = Math.max((vw - boxW) / 2, 10);
        }

        tourBox.style.top  = Math.max(10, boxTop) + 'px';
        tourBox.style.left = boxLeft + 'px';

        tourBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-direction: ${lang === 'ar' ? 'row-reverse' : 'row'};">
                <span style="color:#00ffcc; font-weight:700; font-size:1rem;">${step.title}</span>
                <span style="color:rgba(255,255,255,0.35); font-size:0.75rem;">${index + 1} / ${total}</span>
            </div>
            <p style="color:rgba(255,255,255,0.85); font-size:0.88rem; line-height:1.55; margin:0 0 16px; text-align: ${lang === 'ar' ? 'right' : 'left'};">${step.body}</p>
            <div style="background:rgba(255,255,255,0.04); height:3px; border-radius:2px; margin-bottom:14px;">
                <div style="background:#00ffcc; height:3px; border-radius:2px; width:${((index+1)/total)*100}%; transition:width 0.35s ease; ${lang === 'ar' ? 'margin-left:auto;' : ''}"></div>
            </div>
            <div style="display:flex; gap:8px; align-items:center; justify-content: ${lang === 'ar' ? 'flex-start' : 'flex-end'}; flex-direction: ${lang === 'ar' ? 'row-reverse' : 'row'};">
                <button id="tour-skip" style="
                    background:transparent; border:1px solid rgba(255,255,255,0.12);
                    color:rgba(255,255,255,0.45); padding:7px 14px; border-radius:8px;
                    cursor:pointer; font-size:0.78rem; font-family:inherit; flex-shrink:0;
                ">${t.skip}</button>
                ${index > 0 ? `<button id="tour-prev" style="
                    background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.15);
                    color:white; padding:7px 14px; border-radius:8px;
                    cursor:pointer; font-size:0.82rem; font-family:inherit;
                ">${t.back}</button>` : ''}
                <button id="tour-next" style="
                    background: linear-gradient(135deg, #00ffcc, #00c48c);
                    border:none; color:#000; padding:7px 20px; border-radius:8px;
                    cursor:pointer; font-size:0.85rem; font-weight:700; font-family:inherit;
                    box-shadow: 0 0 12px rgba(0,255,204,0.3);
                ">${index === total - 1 ? t.done : t.next}</button>
            </div>
        `;

        document.getElementById('tour-next').onclick = nextTourStep;
        document.getElementById('tour-skip').onclick = endTour;
        const prevBtn = document.getElementById('tour-prev');
        if (prevBtn) prevBtn.onclick = () => showTourStep(index - 1);

    }, 380);
}

function nextTourStep() {
    if (tourStep < TOUR_TARGETS.length - 1) {
        showTourStep(tourStep + 1);
    } else {
        endTour();
    }
}

function endTour() {
    [tourOverlay, tourHighlight, tourBox].forEach(el => { if (el) el.remove(); });
    tourOverlay = tourHighlight = tourBox = null;
    const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';
    const t = tourTranslations[lang] || tourTranslations['en'];
    showToast(t.toastTitle, t.toastBody, '🎓');
}

window.startTour = startTour;
