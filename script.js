// IdeaScore - Client-side analysis engine
// For production: replace generateAnalysis() with a call to Cloudflare Workers AI or OpenAI/Grok API

// PDF export uses the browser print engine so Arabic text renders correctly.

// ---------- Language support (simple toggle) ----------
let currentLang = 'ar';
const translations = {
  ar: {
    analyze: 'حلّل الفكرة مجانًا',
    loading: 'جاري إعداد تقييم أولي قائم على قواعد ثابتة...',
    scoreTitle: 'درجة قابلية البيع',
    q1: 'من أكثر شخص قد يشتري هذا المنتج؟',
    q2: 'ما المشكلة التي يحلها؟',
    q3: 'لماذا قد يدفع شخص مقابله؟',
    q4: 'ما البدائل الموجودة حاليًا؟',
    q5: 'ما الذي يمكن أن يجعل منتجي مختلفًا؟',
    q6: 'ما أكبر سبب قد يجعل الناس لا يشترونه؟',
    upsellTitle: 'هل تريد التحليل الكامل + خطة التنفيذ؟',
    freePdf: 'حمّل تقرير PDF مجاني (نسخة أساسية)',
    paidBtn: 'اشترِ التقرير المخصص — 18€',
  },
  fr: {
    analyze: 'Analyser l\'idée gratuitement',
    loading: 'Analyse de l\'idée en cours (expert market research)...',
    scoreTitle: 'Score de viabilité commerciale',
    q1: 'Qui est le plus susceptible d\'acheter ce produit ?',
    q2: 'Quel problème résout-il ?',
    q3: 'Pourquoi quelqu\'un paierait-il pour cela ?',
    q4: 'Quelles alternatives existent actuellement ?',
    q5: 'Qu\'est-ce qui pourrait rendre mon produit différent ?',
    q6: 'Quelle est la plus grande raison pour laquelle les gens ne l\'achèteraient pas ?',
    upsellTitle: 'Vous voulez l\'analyse complète + plan d\'exécution ?',
    freePdf: 'Télécharger le PDF gratuit (version basique)',
    paidBtn: 'Commander le rapport personnalisé — 18 €',
  }
};

// ---------- Smart analysis engine (template + heuristics) ----------
function generateAnalysis(idea) {
  const text = idea.toLowerCase().trim();
  const len = text.length;

  // Keyword detection for better personalization
  const isSaaS = /saas|logiciel|app|application|outil|tool|plateforme|platform|dashboard|crm|erp/.test(text);
  const isCourse = /cours|formation|course|ebook|guide|template|checklist|pdf|video/.test(text);
  const isMarketplace = /marketplace|marché|place de marché|annonces|freelance/.test(text);
  const isLocal = /maroc|morocco|casablanca|rabat|tanger|france|paris|algérie|tunisie|arabe|darija/.test(text);
  const isB2B = /entreprise|business|b2b|pme|startup|freelance|consultant/.test(text);
  const isAi = /ia|ai|intelligence artificielle|chatgpt|llm|automatique|auto/.test(text);

  // Score base (heuristic)
  let score = 6;
  if (len > 80) score += 1;
  if (isLocal) score += 0.5;
  if (isAi) score += 0.5;
  if (isSaaS || isCourse) score += 0.5;
  if (text.includes('payhip') || text.includes('pdf') || text.includes('rapport')) score += 0.5;
  score = Math.min(9.5, Math.max(4, Math.round(score * 2) / 2));

  // Audience
  let audience = "رواد الأعمال المبتدئون وأصحاب المشاريع الجانبية الذين لديهم فكرة منتج رقمي لكنهم غير متأكدين من جدواها.";
  if (isB2B) audience = "أصحاب الشركات الصغيرة والمتوسطة، المستقلون، والاستشاريون الذين يبحثون عن أدوات توفر الوقت والمال.";
  if (isCourse) audience = "الأشخاص الذين يريدون تعلم مهارة جديدة أو حل مشكلة محددة بسرعة، خاصة في الأسواق الناطقة بالعربية أو الفرنسية.";
  if (isLocal) audience = "رواد الأعمال في المغرب وفرنسا (والمغرب العربي) الذين يفضلون حلولاً محلية أو باللغة العربية/الفرنسية.";

  // Problem
  let problem = "غياب طريقة سريعة وموضوعية لتقييم جدوى فكرة منتج رقمي قبل استثمار الوقت أو المال في تطويرها.";
  if (isSaaS) problem = "صعوبة معرفة ما إذا كانت الأداة ستحل فعلاً مشكلة حقيقية لدى العملاء المستهدفين، أم أنها مجرد فكرة جميلة.";
  if (isCourse) problem = "إنتاج محتوى تعليمي أو رقمي دون التأكد من وجود طلب حقيقي أو استعداد للدفع.";

  // Why pay
  let whyPay = "لتوفير الوقت، تجنب بناء منتج فاشل، والحصول على تحليل منظم بدل التخمين أو استشارة مكلفة.";
  if (isAi) whyPay = "لأن التحليل الآلي السريع يوفر ساعات من البحث اليدوي ويعطي نظرة موضوعية قبل الإطلاق.";

  // Alternatives
  let alternatives = "سؤال ChatGPT أو Claude مباشرة (بدون تنسيق جاهز)، استشاريو أعمال (مكلفون)، أو التجربة المباشرة بدون تحليل مسبق، أو أدوات مثل ScoreApp و IdeaBrowse (غالباً بالإنجليزية وغير مخصصة للسوق المحلي).";

  // Differentiation
  let diff = "واجهة جاهزة وسريعة (بدل كتابة برومبت)، تقرير PDF قابل للتحميل والمشاركة، وتخصيص محتمل للسوق المغربي/الفرنسي (أمثلة وبيانات محلية).";
  if (isLocal) diff = "التركيز على السوق المغربي/الفرنسي/العربي مع أمثلة محلية، أسعار بالدرهم واليورو، ودعم اللغة العربية الفصحى والدارجة.";

  // Biggest reason not to buy
  let notBuy = "الناس قد يعتقدون أنهم يستطيعون الحصول على نفس التحليل مجانًا من ChatGPT، لذلك يجب أن يقدم التقرير المدفوع قيمة واضحة تفوق مجرد الإجابة (خطة تنفيذ ملموسة، أولويات، ونصائح تسويق جاهزة).";

  // Score reason
  let scoreReason = `الفكرة قابلة للتنفيذ بسرعة وبميزانية منخفضة، وتعتمد على حاجة حقيقية. النقطة الضعيفة الرئيسية هي المنافسة مع الأدوات المجانية (ChatGPT). النجاح يعتمد على جودة التقرير المدفوع وسهولة الاكتشاف (SEO + محتوى مجاني).`;
  if (score >= 8) scoreReason = "فكرة قوية جدًا: حاجة واضحة، جمهور محدد، وفرصة تمييز جيدة في السوق المحلي. ركز على التسويق والقيمة المضافة للتقرير الكامل.";
  if (score < 6) scoreReason = "الفكرة تحتاج إلى توضيح أكبر للجمهور والمشكلة. حسّن الوصف وأضف دليلاً على الطلب قبل الاستثمار.";

  return {
    score,
    scoreReason,
    answers: [
      { q: translations[currentLang].q1, a: audience },
      { q: translations[currentLang].q2, a: problem },
      { q: translations[currentLang].q3, a: whyPay },
      { q: translations[currentLang].q4, a: alternatives },
      { q: translations[currentLang].q5, a: diff },
      { q: translations[currentLang].q6, a: notBuy },
    ],
    idea: idea
  };
}

// ---------- UI ----------
const ideaInput = document.getElementById('ideaInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const analysisCards = document.getElementById('analysisCards');
const scoreValue = document.getElementById('scoreValue');
const scoreReason = document.getElementById('scoreReason');
const generatePdfBtn = document.getElementById('generatePdfBtn');
const langToggle = document.getElementById('langToggle');

// Add the real Payhip product URL after publishing the paid PDF.
const PAYHIP_PRODUCT_URL = '';
const payhipLink = document.getElementById('payhipLink');
const payhipStatus = document.getElementById('payhipStatus');
if (PAYHIP_PRODUCT_URL && /^https:\/\/payhip\.com\/b\/[A-Za-z0-9]+$/.test(PAYHIP_PRODUCT_URL)) {
  payhipLink.href = PAYHIP_PRODUCT_URL;
  payhipLink.hidden = false;
  payhipStatus.textContent = 'بعد الشراء على Payhip، يتم تسليم الملف الرقمي وفق إعدادات المنتج.';
}

let lastAnalysis = null;

analyzeBtn.addEventListener('click', () => {
  const idea = ideaInput.value.trim();
  if (idea.length < 20) {
    alert(currentLang === 'ar' ? 'الرجاء كتابة وصف أوضح للفكرة (20 حرفًا على الأقل)' : 'Please write a clearer description (at least 20 characters)');
    return;
  }

  results.classList.add('hidden');
  loading.classList.remove('hidden');

  // Simulate thinking time for better UX
  setTimeout(() => {
    lastAnalysis = generateAnalysis(idea);
    renderResults(lastAnalysis);
    loading.classList.add('hidden');
    results.classList.remove('hidden');
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1400);
});

function renderResults(data) {
  // Score circle
  const circle = document.querySelector('.score-circle');
  circle.style.setProperty('--score', data.score * 10);
  scoreValue.textContent = data.score;
  scoreReason.textContent = data.scoreReason;

  // Cards
  analysisCards.innerHTML = data.answers.map((item, i) => `
    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div class="flex items-start gap-3">
        <span class="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-sm">${i + 1}</span>
        <div>
          <h3 class="font-semibold text-slate-900 mb-1.5">${item.q}</h3>
          <p class="text-slate-600 text-sm leading-relaxed">${item.a}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// ---------- Accessible PDF export (browser print, Arabic-safe) ----------
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

generatePdfBtn.addEventListener('click', () => {
  if (!lastAnalysis) return;

  const reportWindow = window.open('', '_blank');
  if (!reportWindow) {
    alert(currentLang === 'ar'
      ? 'يرجى السماح بالنوافذ المنبثقة لتنزيل التقرير.'
      : 'Please allow pop-ups to print or save your report.');
    return;
  }

  const isArabic = currentLang === 'ar';
  const direction = isArabic ? 'rtl' : 'ltr';
  const title = isArabic ? 'تقرير تقييم الفكرة — IdeaScore' : 'IdeaScore — Rapport d’évaluation';
  const scoreLabel = isArabic ? 'درجة قابلية البيع' : 'Score de viabilité commerciale';
  const ideaLabel = isArabic ? 'الفكرة التي تم تحليلها' : 'Idée analysée';
  const disclaimer = isArabic
    ? 'هذا التقييم آلي واستدلالي، وليس دراسة سوق ميدانية أو ضمانًا للنجاح التجاري.'
    : 'Cette évaluation est heuristique et automatisée ; elle ne remplace pas une étude de marché ni ne garantit le succès commercial.';

  const cards = lastAnalysis.answers.map((item, i) => `
    <section class="answer">
      <h2>${i + 1}. ${escapeHtml(item.q)}</h2>
      <p>${escapeHtml(item.a)}</p>
    </section>`).join('');

  reportWindow.document.write(`<!doctype html>
<html lang="${isArabic ? 'ar' : 'fr'}" dir="${direction}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{font-family:'IBM Plex Sans Arabic',Inter,Arial,sans-serif;color:#1e293b;max-width:820px;margin:0 auto;padding:36px;line-height:1.8}
header{background:#075985;color:white;padding:24px;border-radius:14px;margin-bottom:24px}h1{margin:0 0 8px;font-size:25px}
.score{font-size:22px;font-weight:700;color:#0369a1;margin:20px 0}.idea{white-space:pre-wrap;background:#f1f5f9;padding:16px;border-radius:10px}
.answer{border-bottom:1px solid #e2e8f0;padding:12px 0;break-inside:avoid}.answer h2{font-size:16px;color:#0369a1;margin:0 0 5px}.answer p{margin:0}
footer{margin-top:30px;padding-top:14px;border-top:1px solid #cbd5e1;color:#64748b;font-size:12px}
@media print{body{padding:0}header{print-color-adjust:exact;-webkit-print-color-adjust:exact}.answer{break-inside:avoid}}
</style></head><body>
<header><h1>${escapeHtml(title)}</h1><div>${escapeHtml(scoreLabel)}: ${escapeHtml(lastAnalysis.score)}/10</div></header>
<h2>${escapeHtml(ideaLabel)}</h2><div class="idea">${escapeHtml(lastAnalysis.idea)}</div>
<div class="score">${escapeHtml(scoreLabel)}: ${escapeHtml(lastAnalysis.score)}/10</div>
${cards}
<footer>${escapeHtml(disclaimer)}<br>IdeaScore</footer>
<script>window.addEventListener('load',()=>window.print());<\/script>
</body></html>`);
  reportWindow.document.close();
});

// Language toggle (basic)
langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'ar' ? 'fr' : 'ar';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  // Simple text updates (for full i18n you'd expand this)
  analyzeBtn.querySelector('span').textContent = translations[currentLang].analyze;
  langToggle.textContent = currentLang === 'ar' ? 'FR / EN' : 'AR';
});
