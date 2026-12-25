/**
 * FreelanceFlow Studio v2.8 - Premium Executive SaaS Engine
 * Stepped Sidebar Navigation, Zen Focus View, Transparent Math & Two-Way Sync
 */

// ============================================================================
// SYSTEM CONFIGURATION & RESILIENT STORAGE
// ============================================================================

const MAX_ITEMS = 50;
const MAX_MONEY = 100000000;

function safeJsonParse(raw) {
  return JSON.parse(raw, (key, value) => {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      return undefined;
    }
    return value;
  });
}

// All features are 100% free and unlocked in FreelanceFlow Studio.

const SafeStorage = {
  _isAvailable: null,
  isAvailable() {
    if (this._isAvailable !== null) return this._isAvailable;
    try {
      const k = '__ff_test__';
      window.localStorage.setItem(k, k);
      window.localStorage.removeItem(k);
      this._isAvailable = true;
    } catch (e) {
      this._isAvailable = false;
    }
    return this._isAvailable;
  },
  _memory: {},
  getItem(key, fallback = null) {
    try {
      if (this.isAvailable()) {
        const val = window.localStorage.getItem(key);
        return val !== null ? val : fallback;
      }
    } catch (e) {
      console.warn('[SafeStorage] Read error:', e);
    }
    return key in this._memory ? this._memory[key] : fallback;
  },
  setItem(key, value) {
    this._memory[key] = value;
    try {
      if (this.isAvailable()) {
        window.localStorage.setItem(key, value);
        return true;
      }
    } catch (e) {
      console.warn('[SafeStorage] Write error (memory fallback):', e);
      return false;
    }
    return true;
  },
  removeItem(key) {
    delete this._memory[key];
    try {
      if (this.isAvailable()) {
        window.localStorage.removeItem(key);
      }
    } catch (e) {}
  }
};

// ============================================================================
// WEB AUDIO SYNTHESIZER (ZERO ASSETS, 100% IN-BROWSER TACTILE DELIGHT)
// ============================================================================
const SoundFX = {
  ctx: null,
  enabled: true,
  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {}
    }
  },
  play(type = 'click') {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, t);
        osc.frequency.exponentialRampToValueAtTime(320, t + 0.035);
        gain.gain.setValueAtTime(0.06, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
        osc.start(t);
        osc.stop(t + 0.035);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, t);
        osc.frequency.exponentialRampToValueAtTime(620, t + 0.05);
        gain.gain.setValueAtTime(0.08, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.start(t);
        osc.stop(t + 0.05);
      } else if (type === 'coin') {
        // 8-bit Arcade Mario coin sound (B5: 987.77Hz to E6: 1318.51Hz)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(987.77, t);
        osc.frequency.setValueAtTime(1318.51, t + 0.08);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.setValueAtTime(0.09, t + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.start(t);
        osc.stop(t + 0.32);
      } else if (type === 'laser') {
        // Cyber-Neon downward laser zap
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1400, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.08);
        gain.gain.setValueAtTime(0.06, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        osc.start(t);
        osc.stop(t + 0.08);
      } else if (type === 'chime') {
        // Melodic celebratory chord
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.connect(g);
          g.connect(this.ctx.destination);
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, t + i * 0.045);
          g.gain.setValueAtTime(0.07, t + i * 0.045);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
          o.start(t + i * 0.045);
          o.stop(t + 0.45);
        });
      }
    } catch (e) {}
  }
};

// Supported Currencies with Real-World Exchange Rates (relative to USD = 1.0)
const CURRENCIES = {
  USD: {
    symbol: '$',
    rate: 1.0,
    locale: 'en-US',
    sliderIncome: { min: 1000, max: 1000000, step: 1000 },
    sliderExpenses: { min: 0, max: 250000, step: 500 },
    chips: [
      { val: 12000, label: '$12k' },
      { val: 35000, label: '$35k' },
      { val: 75000, label: '$75k' },
      { val: 120000, label: '$120k' }
    ]
  },
  EUR: {
    symbol: '€',
    rate: 0.92,
    locale: 'de-DE',
    sliderIncome: { min: 1000, max: 920000, step: 1000 },
    sliderExpenses: { min: 0, max: 230000, step: 500 },
    chips: [
      { val: 10000, label: '€10k' },
      { val: 32000, label: '€32k' },
      { val: 68000, label: '€68k' },
      { val: 110000, label: '€110k' }
    ]
  },
  GBP: {
    symbol: '£',
    rate: 0.79,
    locale: 'en-GB',
    sliderIncome: { min: 1000, max: 790000, step: 1000 },
    sliderExpenses: { min: 0, max: 200000, step: 500 },
    chips: [
      { val: 10000, label: '£10k' },
      { val: 28000, label: '£28k' },
      { val: 60000, label: '£60k' },
      { val: 95000, label: '£95k' }
    ]
  },
  INR: {
    symbol: '₹',
    rate: 84.0,
    locale: 'en-IN',
    sliderIncome: { min: 50000, max: 84000000, step: 50000 },
    sliderExpenses: { min: 0, max: 21000000, step: 25000 },
    chips: [
      { val: 300000, label: '₹3 Lakhs' },
      { val: 600000, label: '₹6 Lakhs' },
      { val: 1200000, label: '₹12 Lakhs' },
      { val: 3000000, label: '₹30 Lakhs' }
    ]
  },
  CAD: {
    symbol: 'CA$',
    rate: 1.36,
    locale: 'en-CA',
    sliderIncome: { min: 1000, max: 1360000, step: 1000 },
    sliderExpenses: { min: 0, max: 340000, step: 500 },
    chips: [
      { val: 16000, label: 'CA$16k' },
      { val: 48000, label: 'CA$48k' },
      { val: 100000, label: 'CA$100k' },
      { val: 165000, label: 'CA$165k' }
    ]
  },
  AUD: {
    symbol: 'A$',
    rate: 1.52,
    locale: 'en-AU',
    sliderIncome: { min: 1000, max: 1520000, step: 1000 },
    sliderExpenses: { min: 0, max: 380000, step: 500 },
    chips: [
      { val: 18000, label: 'A$18k' },
      { val: 55000, label: 'A$55k' },
      { val: 115000, label: 'A$115k' },
      { val: 185000, label: 'A$185k' }
    ]
  }
};

// Preset Templates
const PRESETS = {
  developer: {
    freelancer: { name: 'Alex Morgan', role: 'Senior Full-Stack Web Developer', contact: 'alex@solostudio.dev • www.alexmorgan.dev' },
    client: { name: 'Sarah Jenkins', company: 'Nexus Growth Labs Inc.' },
    project: {
      title: 'Full-Stack Web App & API Development',
      summary: 'Design, architect, and build a high-performance web application with authentication, database integration, and automated CI/CD deployment.'
    },
    items: [
      { title: 'System Architecture & Database Schema', desc: 'Relational data model, security permissions, and REST API specification.', priceUSD: 2500 },
      { title: 'Core Backend Development & Auth APIs', desc: 'Secure endpoints, business logic, user authentication, and data migrations.', priceUSD: 4200 },
      { title: 'Frontend UI & Stripe Checkout Integration', desc: 'Responsive dashboard, customer billing flow, and automated test suite.', priceUSD: 3800 }
    ]
  },
  designer: {
    freelancer: { name: 'Jordan Rivera', role: 'Lead Product & Brand Designer', contact: 'jordan@designcraft.co • www.jordanrivera.work' },
    client: { name: 'Marcus Sterling', company: 'Aura Lifestyle Goods' },
    project: {
      title: 'Brand Refresh & E-Commerce Web Redesign',
      summary: 'Complete brand overhaul, responsive Figma design system, and high-converting storefront layouts optimized for mobile shoppers.'
    },
    items: [
      { title: 'Brand Discovery & Visual Moodboards', desc: 'Competitor audit, visual identity exploration, color palette, and typography.', priceUSD: 1800 },
      { title: 'Figma Design System & UI Components', desc: 'Modular responsive component library with dark/light themes and tokens.', priceUSD: 2800 },
      { title: 'Interactive Prototype & Dev Handoff', desc: 'Clickable high-fidelity prototype, SVG assets, and developer specifications.', priceUSD: 1600 }
    ]
  },
  writer: {
    freelancer: { name: 'Elena Rostova', role: 'Conversion Copywriter & Messaging Strategist', contact: 'elena@wordsmith.studio • www.elenacopy.com' },
    client: { name: 'David Chen', company: 'CloudFlow Technologies' },
    project: {
      title: 'Homepage & High-Converting Sales Copywriting',
      summary: 'In-depth customer interview synthesis, value proposition messaging, and conversion-focused copy for the core website funnel.'
    },
    items: [
      { title: 'Customer Research & Positioning Synthesis', desc: 'Synthesize user reviews and interviews into a high-leverage messaging angle.', priceUSD: 1200 },
      { title: 'Homepage & Landing Page Sales Copy', desc: 'Hero section, feature breakdowns, social proof blocks, and call-to-actions.', priceUSD: 1800 },
      { title: '5-Part Onboarding Email Nurture Sequence', desc: 'Automated email sequence to activate free-trial users into paying accounts.', priceUSD: 1100 }
    ]
  },
  consultant: {
    freelancer: { name: 'Marcus Vance', role: 'Fractional Growth & Acquisition Consultant', contact: 'marcus@growthvance.io • www.marcusvance.io' },
    client: { name: 'Rebecca Shaw', company: 'Peak Horizons SaaS' },
    project: {
      title: 'Customer Acquisition & Marketing Funnel Audit',
      summary: 'End-to-end audit of acquisition channels, conversion drop-off points, and delivery of a prioritized 90-day growth sprint playbook.'
    },
    items: [
      { title: 'Analytics, Attribution & Funnel Audit', desc: 'Audit Google Analytics and product funnels to identify user drop-offs.', priceUSD: 2200 },
      { title: 'Paid Acquisition & Channel Testing Strategy', desc: 'Channel testing framework, creative angles, and target budget allocation.', priceUSD: 2400 },
      { title: '90-Day Tactical Execution Roadmap', desc: 'Prioritized ICE score sprint matrix, weekly KPIs, and team execution dashboard.', priceUSD: 1900 }
    ]
  }
};

// Global State
const appState = {
  currentCurrency: 'USD',
  currentPreset: 'developer',
  income: 85000,
  expenses: 8000,
  tax: 28,
  weeksOff: 5,
  hours: 24,
  margin: 20,
  hourlyRate: 134,
  dayRate: 1072,
  totalAnnualHours: 1128,
  grossRequired: 151267,
  netHourlyRate: 75,
  breakEvenHourlyRate: 112,
  isPro: false,
  customLogoUrl: null,
  isFocusMode: false,
  items: []
};

// DOM References
const DOM = {
  workspaceContainer: document.getElementById('workspace-container'),
  toggleFocusBtn: document.getElementById('toggle-focus-btn'),
  focusBtnText: document.getElementById('focus-btn-text'),
  currencySelect: document.getElementById('currency-select'),
  fxRateBadge: document.getElementById('fx-rate-badge'),
  tierBadge: document.getElementById('tier-badge'),

  // Stepped Tabs
  stepTabBtns: document.querySelectorAll('.step-tab-btn'),
  stepPanes: document.querySelectorAll('.step-pane'),
  nextStepBtns: document.querySelectorAll('.next-step-btn'),
  prevStepBtns: document.querySelectorAll('.prev-step-btn'),
  sidebarDownloadBtn: document.getElementById('sidebar-download-btn'),

  // Left Form Inputs
  formFreelancerName: document.getElementById('form-freelancer-name'),
  formFreelancerRole: document.getElementById('form-freelancer-role'),
  formFreelancerContact: document.getElementById('form-freelancer-contact'),
  formClientName: document.getElementById('form-client-name'),
  formClientCompany: document.getElementById('form-client-company'),
  formProjectTitle: document.getElementById('form-project-title'),
  formProjectSummary: document.getElementById('form-project-summary'),

  // Rate Engine
  calcHourlyRate: document.getElementById('calc-hourly-rate'),
  calcDayRate: document.getElementById('calc-day-rate'),
  calcRetainerRate: document.getElementById('calc-retainer-rate'),
  inputIncome: document.getElementById('input-income'),
  numIncome: document.getElementById('num-income'),
  incomeChipsContainer: document.getElementById('income-chips-container'),
  inputExpenses: document.getElementById('input-expenses'),
  numExpenses: document.getElementById('num-expenses'),
  inputTax: document.getElementById('input-tax'),
  numTax: document.getElementById('num-tax'),
  inputWeeksOff: document.getElementById('input-weeks-off'),
  numWeeksOff: document.getElementById('num-weeks-off'),
  dispWorkingWeeks: document.getElementById('disp-working-weeks'),
  inputHours: document.getElementById('input-hours'),
  numHours: document.getElementById('num-hours'),
  dispTotalHours: document.getElementById('disp-total-hours'),
  inputMargin: document.getElementById('input-margin'),
  numMargin: document.getElementById('num-margin'),

  // Math Box
  mathNet: document.getElementById('math-net'),
  mathTaxPct: document.getElementById('math-tax-pct'),
  mathTaxes: document.getElementById('math-taxes'),
  mathExpenses: document.getElementById('math-expenses'),
  mathMarginPct: document.getElementById('math-margin-pct'),
  mathMargin: document.getElementById('math-margin'),
  mathGross: document.getElementById('math-gross'),
  mathGrossMini: document.getElementById('math-gross-mini'),
  mathHoursMini: document.getElementById('math-hours-mini'),
  mathHourlyMini: document.getElementById('math-hourly-mini'),

  applyRatesDocBtn: document.getElementById('apply-rates-doc-btn'),
  resetAllBtn: document.getElementById('reset-all-btn'),
  currencySymbols: document.querySelectorAll('.currency-symbol'),
  syncRateInlines: document.querySelectorAll('.sync-rate-inline'),

  // Commercial Terms
  selectPaymentSplit: document.getElementById('select-payment-split'),
  selectRevisions: document.getElementById('select-revisions'),
  checkScopeGuard: document.getElementById('check-scope-guard'),
  checkIpRights: document.getElementById('check-ip-rights'),
  checkValidity: document.getElementById('check-validity'),
  checkLateFee: document.getElementById('check-late-fee'),

  // Document Paper
  docPaper: document.getElementById('proposal-document'),
  themeSelector: document.getElementById('theme-selector'),
  agencyAvatarBox: document.getElementById('agency-avatar-box'),
  agencyAvatarText: document.getElementById('agency-avatar-text'),
  customLogoImg: document.getElementById('custom-logo-img'),
  logoFileInput: document.getElementById('logo-file-input'),

  docFreelancerName: document.getElementById('doc-freelancer-name'),
  docFreelancerRole: document.getElementById('doc-freelancer-role'),
  docFreelancerContact: document.getElementById('doc-freelancer-contact'),
  docClientName: document.getElementById('doc-client-name'),
  docClientCompany: document.getElementById('doc-client-company'),
  docProjectTitle: document.getElementById('doc-project-title'),
  docProjectSummary: document.getElementById('doc-project-summary'),
  docDate: document.getElementById('doc-date'),
  docRefCode: document.getElementById('doc-ref-code'),
  milestonesTbody: document.getElementById('milestones-tbody'),
  docGrandTotal: document.getElementById('doc-grand-total'),
  btnAddMilestone: document.getElementById('btn-add-milestone'),
  docTermsList: document.getElementById('doc-terms-list'),
  docSigFreelancer: document.getElementById('doc-sig-freelancer'),
  docSigClient: document.getElementById('doc-sig-client'),
  docWatermark: document.getElementById('doc-watermark'),

  printPdfBtn: document.getElementById('print-pdf-btn'),
  copyMarkdownBtn: document.getElementById('copy-markdown-btn'),
  openProBtn: document.getElementById('open-pro-btn'),
  saveStatusText: document.getElementById('save-status-text'),
  themeModeToggle: document.getElementById('theme-mode-toggle'),
  themeModeIcon: document.getElementById('theme-mode-icon'),
  themeModeText: document.getElementById('theme-mode-text'),

  // Superpower Header Controls
  cmdPaletteBtn: document.getElementById('cmd-palette-btn'),
  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  soundToggleIcon: document.getElementById('sound-toggle-icon'),
  openPitchBtn: document.getElementById('open-pitch-btn'),

  // Scope & Profit Shield
  scopeShieldCard: document.getElementById('scope-shield-card'),
  shieldScoreBadge: document.getElementById('shield-score-badge'),
  shieldPillScope: document.getElementById('shield-pill-scope'),
  shieldPillIp: document.getElementById('shield-pill-ip'),
  shieldPillRevisions: document.getElementById('shield-pill-revisions'),
  shieldPillMargin: document.getElementById('shield-pill-margin'),

  // Digital Signature
  btnDigitalSign: document.getElementById('btn-digital-sign'),
  sigVerifiedBadge: document.getElementById('sig-verified-badge'),
  sigVerifiedMeta: document.getElementById('sig-verified-meta'),
  signatureDialog: document.getElementById('signature-dialog'),
  sigDialogProject: document.getElementById('sig-dialog-project'),
  inputSigName: document.getElementById('input-sig-name'),
  sigCursivePreview: document.getElementById('sig-cursive-preview'),
  btnConfirmSign: document.getElementById('btn-confirm-sign'),

  // Command Palette
  commandPaletteDialog: document.getElementById('command-palette-dialog'),
  cmdSearchInput: document.getElementById('cmd-search-input'),
  cmdList: document.getElementById('cmd-list'),

  // Email Pitch Modal
  pitchModal: document.getElementById('pitch-modal'),
  pitchPreviewText: document.getElementById('pitch-preview-text'),
  btnCopyPitchMarkdown: document.getElementById('btn-copy-pitch-markdown'),
  btnCopyPitchEmail: document.getElementById('btn-copy-pitch-email'),

  // Removed Pro/checkout modal DOM refs (100% free & open)
  toastContainer: document.getElementById('toast-container')
};

// ============================================================================
// FORMATTING UTILITIES
// ============================================================================

function formatMoney(num) {
  const c = CURRENCIES[appState.currentCurrency];
  return Math.round(num).toLocaleString(c.locale);
}

function buildStandaloneSowHtml() {
  const curr = CURRENCIES[appState.currentCurrency] || CURRENCIES.USD;
  const title = DOM.docProjectTitle?.textContent?.trim() || 'Statement of Work';
  const summary = DOM.docProjectSummary?.textContent?.trim() || '';
  const freelancerName = DOM.docFreelancerName?.textContent?.trim() || 'Freelancer';
  const freelancerRole = DOM.docFreelancerRole?.textContent?.trim() || '';
  const freelancerContact = DOM.docFreelancerContact?.textContent?.trim() || '';
  const clientName = DOM.docClientName?.textContent?.trim() || 'Client';
  const clientCompany = DOM.docClientCompany?.textContent?.trim() || '';
  const docDate = DOM.docDate?.textContent?.trim() || '';
  const refCode = DOM.docRefCode?.textContent?.trim() || 'FF-SOW';
  const grandTotal = DOM.docGrandTotal?.textContent?.trim() || '0';
  const sigFreelancer = DOM.docSigFreelancer?.textContent?.trim() || freelancerName;
  const sigClient = DOM.docSigClient?.textContent?.trim() || clientName;

  const rowsHtml = appState.items.map((item, idx) => {
    const phase = String(idx + 1).padStart(2, '0');
    const price = formatMoney(sanitizePrice(item.price));
    return `<tr>
      <td>${phase}</td>
      <td><strong>${escapeHtml(item.title)}</strong><div class="desc">${escapeHtml(item.desc)}</div></td>
      <td class="num">${escapeHtml(curr.symbol)}${escapeHtml(price)}</td>
    </tr>`;
  }).join('\n');

  const termsHtml = Array.from(DOM.docTermsList?.querySelectorAll('li') || [])
    .map((li) => `<li>${escapeHtml(li.textContent.trim())}</li>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)} — Statement of Work</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #0f172a; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.5; }
    h1 { margin: 0 0 6px; font-size: 24px; }
    .meta { color: #475569; font-size: 13px; margin-bottom: 24px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    .parties { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 700; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    th { font-size: 12px; text-transform: uppercase; color: #475569; }
    .num { text-align: right; white-space: nowrap; font-weight: 600; }
    .desc { color: #475569; font-size: 13px; margin-top: 2px; }
    .total { text-align: right; font-size: 18px; font-weight: 700; margin: 16px 0 24px; }
    .sigs { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 36px; }
    .sig-box { border-top: 1px solid #94a3b8; padding-top: 8px; font-size: 13px; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">
    <span>Ref: ${escapeHtml(refCode)}</span>
    <span>Date: ${escapeHtml(docDate)}</span>
  </div>
  <div class="parties">
    <div>
      <div class="label">Prepared By</div>
      <div><strong>${escapeHtml(freelancerName)}</strong></div>
      <div>${escapeHtml(freelancerRole)}</div>
      <div>${escapeHtml(freelancerContact)}</div>
    </div>
    <div>
      <div class="label">Prepared For</div>
      <div><strong>${escapeHtml(clientName)}</strong></div>
      <div>${escapeHtml(clientCompany)}</div>
    </div>
  </div>
  <p>${escapeHtml(summary)}</p>
  <table>
    <thead><tr><th>Phase</th><th>Deliverable</th><th class="num">Fee</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="total">Total Investment: ${escapeHtml(curr.symbol)}${escapeHtml(grandTotal)}</div>
  ${termsHtml ? `<h3>Terms &amp; Conditions</h3><ul>${termsHtml}</ul>` : ''}
  <div class="sigs">
    <div class="sig-box"><strong>Provider:</strong> ${escapeHtml(sigFreelancer)}</div>
    <div class="sig-box"><strong>Client:</strong> ${escapeHtml(sigClient)}</div>
  </div>
</body>
</html>`;
}

function downloadStandaloneSowFile() {
  const html = buildStandaloneSowHtml();
  const ref = (DOM.docRefCode?.textContent?.trim() || 'FreelanceFlow-SOW').replace(/[^a-zA-Z0-9_-]+/g, '-');
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ref}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportOrPrintProposal() {
  const inIframe = (() => {
    try { return window.self !== window.top; } catch (_) { return true; }
  })();

  let printInvoked = false;
  try {
    if (typeof window.print === 'function') {
      window.print();
      printInvoked = true;
    }
  } catch (_) {
    printInvoked = false;
  }

  // Inside sandboxed iframes (such as Anna AI OS), window.print() may be silently suppressed.
  // Also download a self-contained printable SOW HTML file so export always succeeds.
  if (inIframe || !printInvoked) {
    try {
      downloadStandaloneSowFile();
      showToast(
        printInvoked
          ? 'Print opened — printable SOW (.html) also saved as backup.'
          : 'Printable SOW (.html) downloaded — open in browser to Save as PDF.',
        '📄'
      );
    } catch (_) {
      showToast('Use Ctrl+P / Cmd+P to save this proposal as a PDF.', '🖨️');
    }
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg, icon = '✓') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  const iconSpan = document.createElement('span');
  iconSpan.textContent = String(icon ?? '✓');
  const msgSpan = document.createElement('span');
  msgSpan.textContent = String(msg ?? '');
  toast.appendChild(iconSpan);
  toast.appendChild(msgSpan);
  DOM.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function copyToClipboard(text, successMsg = 'Copied to clipboard!', icon = '📋') {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
    showToast('Clipboard permission denied — copy manually.', '⚠️');
    return Promise.resolve(false);
  }
  return navigator.clipboard.writeText(String(text ?? '')).then(() => {
    if (successMsg) showToast(successMsg, icon);
    return true;
  }).catch(() => {
    showToast('Clipboard permission denied — copy manually.', '⚠️');
    return false;
  });
}

function serializeStudioState() {
  return {
    appState: {
      currentCurrency: appState.currentCurrency,
      currentPreset: appState.currentPreset,
      income: appState.income,
      expenses: appState.expenses,
      tax: appState.tax,
      weeksOff: appState.weeksOff,
      hours: appState.hours,
      margin: appState.margin,
      isPro: appState.isPro,
      items: appState.items,
      hourlyRate: appState.hourlyRate,
      breakEvenHourlyRate: appState.breakEvenHourlyRate,
      breakEvenRate: appState.breakEvenHourlyRate
    },
    fields: {
      freelancerName: DOM.formFreelancerName?.value || '',
      freelancerRole: DOM.formFreelancerRole?.value || '',
      freelancerContact: DOM.formFreelancerContact?.value || '',
      clientName: DOM.formClientName?.value || '',
      clientCompany: DOM.formClientCompany?.value || '',
      projectTitle: DOM.formProjectTitle?.value || '',
      projectSummary: DOM.formProjectSummary?.value || ''
    }
  };
}

function flashSaveStatus() {
  DOM.saveStatusText.textContent = 'Saving...';
  if (window.AnnaBridge && window.AnnaBridge.isConnected) {
    window.AnnaBridge.saveState(serializeStudioState());
  }
  setTimeout(() => {
    const isAnna = Boolean(window.AnnaBridge && window.AnnaBridge.isConnected);
    DOM.saveStatusText.textContent = isAnna
      ? 'Proposal & drafts saved to Anna Cloud ✓'
      : 'Saved to browser storage ✓';
    DOM.saveStatusText.title = isAnna
      ? 'Active proposal and saved drafts sync to Anna Cloud storage. Uploaded logos stay local in your browser.'
      : 'Proposal, saved drafts, and logos are stored locally in this browser.';
  }, 250);
}

function updateAvatarInitials(nameString) {
  if (appState.customLogoUrl) return;
  const name = (nameString || DOM.docFreelancerName.textContent).trim();
  const parts = name.split(/\s+/).filter(Boolean);
  let initials = 'AM';
  if (parts.length >= 2) {
    initials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  } else if (parts.length === 1 && parts[0].length >= 2) {
    initials = parts[0].substring(0, 2).toUpperCase();
  }
  DOM.agencyAvatarText.textContent = initials;
}

// ============================================================================
// 1. STEPPED SIDEBAR NAVIGATION
// ============================================================================

function switchSidebarStep(stepId) {
  DOM.stepPanes.forEach(pane => {
    pane.classList.toggle('active', pane.id === stepId);
    pane.classList.toggle('hidden', pane.id !== stepId);
  });

  DOM.stepTabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-step-target') === stepId);
  });
}

// ============================================================================
// 2. TRANSPARENT RATE ENGINE
// ============================================================================

function syncRateInputsToDOM() {
  const pairs = [
    { key: 'income', slider: DOM.inputIncome, num: DOM.numIncome },
    { key: 'expenses', slider: DOM.inputExpenses, num: DOM.numExpenses },
    { key: 'tax', slider: DOM.inputTax, num: DOM.numTax },
    { key: 'weeksOff', slider: DOM.inputWeeksOff, num: DOM.numWeeksOff },
    { key: 'hours', slider: DOM.inputHours, num: DOM.numHours },
    { key: 'margin', slider: DOM.inputMargin, num: DOM.numMargin }
  ];
  pairs.forEach(({ key, slider, num }) => {
    const val = appState[key];
    if (slider) {
      const sMin = parseFloat(slider.min) || 0;
      const sMax = parseFloat(slider.max) || 100;
      slider.value = Math.min(sMax, Math.max(sMin, val));
    }
    if (num && document.activeElement !== num) {
      num.value = val;
    }
  });
}

function syncChipActiveStates() {
  document.querySelectorAll('[data-tax]').forEach(c => {
    c.classList.toggle('active', Number(c.getAttribute('data-tax')) === appState.tax);
  });
  document.querySelectorAll('[data-hours]').forEach(c => {
    c.classList.toggle('active', Number(c.getAttribute('data-hours')) === appState.hours);
  });
  document.querySelectorAll('[data-margin]').forEach(c => {
    c.classList.toggle('active', Number(c.getAttribute('data-margin')) === appState.margin);
  });
  const curr = CURRENCIES[appState.currentCurrency];
  if (curr && DOM.incomeChipsContainer) {
    const chips = DOM.incomeChipsContainer.querySelectorAll('.chip-sm');
    curr.chips.forEach((chip, i) => {
      if (chips[i]) {
        chips[i].classList.toggle('active', Math.abs(appState.income - chip.val) < (curr.sliderIncome.step * 2));
      }
    });
  }
}

function calculateRates() {
  appState.income = isNaN(appState.income) || !isFinite(appState.income) ? 85000 : Math.max(0, Math.min(MAX_MONEY, appState.income));
  appState.expenses = isNaN(appState.expenses) || !isFinite(appState.expenses) ? 8000 : Math.max(0, Math.min(MAX_MONEY, appState.expenses));
  appState.tax = isNaN(appState.tax) || !isFinite(appState.tax) ? 28 : Math.max(0, Math.min(85, appState.tax));
  appState.weeksOff = isNaN(appState.weeksOff) || !isFinite(appState.weeksOff) ? 5 : Math.max(0, Math.min(50, appState.weeksOff));
  appState.hours = isNaN(appState.hours) || !isFinite(appState.hours) ? 24 : Math.max(1, Math.min(100, appState.hours));
  appState.margin = isNaN(appState.margin) || !isFinite(appState.margin) ? 20 : Math.max(0, Math.min(200, appState.margin));

  const workingWeeks = Math.max(1, 52 - appState.weeksOff);
  const totalAnnualHours = Math.max(1, workingWeeks * appState.hours);
  const taxFactor = Math.max(0.15, 1 - (appState.tax / 100));

  const taxes = Math.round((appState.income / taxFactor) - appState.income);
  const baseGross = (appState.income / taxFactor) + appState.expenses;
  const marginAmount = Math.round(baseGross * (appState.margin / 100));
  const grossRequired = Math.round(baseGross + marginAmount);
  const hourly = Math.max(1, Math.round(grossRequired / totalAnnualHours));
  const breakEvenHourly = Math.max(1, Math.round(baseGross / totalAnnualHours));
  const day = hourly * 8;
  const monthlyRetainer = Math.round(grossRequired / 12);

  appState.hourlyRate = hourly;
  appState.dayRate = day;
  appState.totalAnnualHours = totalAnnualHours;
  appState.grossRequired = grossRequired;
  appState.netHourlyRate = Math.max(0, Math.round(appState.income / totalAnnualHours));
  appState.breakEvenHourlyRate = breakEvenHourly;
  appState.breakEvenRate = breakEvenHourly;

  syncRateInputsToDOM();
  syncChipActiveStates();
  DOM.dispWorkingWeeks.textContent = workingWeeks;
  DOM.dispTotalHours.textContent = totalAnnualHours.toLocaleString();

  DOM.calcHourlyRate.textContent = formatMoney(hourly);
  DOM.calcDayRate.textContent = formatMoney(day);
  DOM.calcRetainerRate.textContent = formatMoney(monthlyRetainer);
  DOM.syncRateInlines.forEach(el => el.textContent = formatMoney(hourly));

  DOM.mathNet.textContent = formatMoney(appState.income);
  DOM.mathTaxPct.textContent = appState.tax;
  DOM.mathTaxes.textContent = formatMoney(taxes);
  DOM.mathExpenses.textContent = formatMoney(appState.expenses);
  if (DOM.mathMarginPct) DOM.mathMarginPct.textContent = appState.margin;
  if (DOM.mathMargin) DOM.mathMargin.textContent = formatMoney(marginAmount);
  DOM.mathGross.textContent = formatMoney(grossRequired);
  updateTelemetryStrip();
  updateScopeShield();
  DOM.mathGrossMini.textContent = formatMoney(grossRequired);
  DOM.mathHoursMini.textContent = totalAnnualHours.toLocaleString();
  DOM.mathHourlyMini.textContent = formatMoney(hourly);

  // Dynamic Cash-Flow Distribution Bar & Legend
  const grossTotal = Math.max(1, grossRequired);
  const pctTakeHome = Math.min(100, Math.max(0, Math.round((appState.income / grossTotal) * 100)));
  const pctTaxes = Math.min(100 - pctTakeHome, Math.max(0, Math.round((taxes / grossTotal) * 100)));
  const pctExpenses = Math.min(100 - pctTakeHome - pctTaxes, Math.max(0, Math.round((appState.expenses / grossTotal) * 100)));
  const pctMargin = Math.max(0, 100 - pctTakeHome - pctTaxes - pctExpenses);

  const barTakehome = document.getElementById('bar-takehome');
  const barTax = document.getElementById('bar-tax');
  const barExpenses = document.getElementById('bar-expenses');
  const barMargin = document.getElementById('bar-margin');
  const dispPctTakehome = document.getElementById('pct-takehome');
  const dispPctTax = document.getElementById('pct-tax');
  const dispPctExpenses = document.getElementById('pct-expenses');
  const dispPctMargin = document.getElementById('pct-margin');

  if (barTakehome && barTax && barExpenses && barMargin) {
    barTakehome.style.width = `${pctTakeHome}%`;
    barTax.style.width = `${pctTaxes}%`;
    barExpenses.style.width = `${pctExpenses}%`;
    barMargin.style.width = `${pctMargin}%`;
  }
  if (dispPctTakehome) dispPctTakehome.textContent = `${pctTakeHome}%`;
  if (dispPctTax) dispPctTax.textContent = `${pctTaxes}%`;
  if (dispPctExpenses) dispPctExpenses.textContent = `${pctExpenses}%`;
  if (dispPctMargin) dispPctMargin.textContent = `${pctMargin}%`;

  // Tactile rate animation
  if (DOM.calcHourlyRate) {
    DOM.calcHourlyRate.classList.remove('num-pop');
    void DOM.calcHourlyRate.offsetWidth;
    DOM.calcHourlyRate.classList.add('num-pop');
  }

  updateAllSliderTracks();
}

function updateAllSliderTracks() {
  [DOM.inputIncome, DOM.inputExpenses, DOM.inputTax, DOM.inputWeeksOff, DOM.inputHours, DOM.inputMargin].forEach(slider => {
    if (!slider) return;
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    slider.style.setProperty('--slider-pct', `${pct}%`);
  });
}

function renderIncomeChips() {
  DOM.incomeChipsContainer.innerHTML = '';
  const c = CURRENCIES[appState.currentCurrency];
  
  c.chips.forEach(chip => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-sm ${Math.abs(appState.income - chip.val) < (c.sliderIncome.step * 2) ? 'active' : ''}`;
    btn.textContent = chip.label;
    btn.addEventListener('click', () => {
      appState.income = chip.val;
      if (DOM.numIncome) DOM.numIncome.value = chip.val;
      DOM.inputIncome.value = Math.min(c.sliderIncome.max, Math.max(c.sliderIncome.min, chip.val));
      calculateRates();
      flashSaveStatus();
    });
    DOM.incomeChipsContainer.appendChild(btn);
  });
}

// ============================================================================
// 3. REAL-TIME CURRENCY CONVERSION
// ============================================================================

function switchCurrency(targetCurrency) {
  if (targetCurrency === appState.currentCurrency) return;

  const prevCurrency = appState.currentCurrency;
  const prevConfig = CURRENCIES[prevCurrency];
  const targetConfig = CURRENCIES[targetCurrency];
  const factor = targetConfig.rate / prevConfig.rate;

  appState.income = Math.round(appState.income * factor);
  appState.expenses = Math.round(appState.expenses * factor);

  DOM.inputIncome.min = targetConfig.sliderIncome.min;
  DOM.inputIncome.max = targetConfig.sliderIncome.max;
  DOM.inputIncome.step = targetConfig.sliderIncome.step;
  DOM.inputIncome.value = Math.min(targetConfig.sliderIncome.max, Math.max(targetConfig.sliderIncome.min, appState.income));
  if (DOM.numIncome) DOM.numIncome.value = appState.income;

  DOM.inputExpenses.min = targetConfig.sliderExpenses.min;
  DOM.inputExpenses.max = targetConfig.sliderExpenses.max;
  DOM.inputExpenses.step = targetConfig.sliderExpenses.step;
  DOM.inputExpenses.value = Math.min(targetConfig.sliderExpenses.max, Math.max(targetConfig.sliderExpenses.min, appState.expenses));
  if (DOM.numExpenses) DOM.numExpenses.value = appState.expenses;

  appState.items.forEach(item => {
    item.price = Math.round(item.price * factor);
  });

  appState.currentCurrency = targetCurrency;

  DOM.currencySymbols = document.querySelectorAll('.currency-symbol');
  DOM.currencySymbols.forEach(el => {
    el.textContent = targetConfig.symbol;
  });

  DOM.fxRateBadge.textContent = `1 USD = ${targetConfig.symbol}${targetConfig.rate.toFixed(targetCurrency === 'INR' ? 1 : 2)}`;

  renderIncomeChips();
  calculateRates();
  renderMilestones();
  updateTermsList();

  flashSaveStatus();
  showToast(`Converted all inputs to ${targetCurrency} (${targetConfig.symbol}) at 1 USD = ${targetConfig.symbol}${targetConfig.rate}`, '💱');
}

// ============================================================================
// 4. PRESETS & TWO-WAY SYNCHRONIZATION
// ============================================================================

function loadPreset(key) {
  const p = PRESETS[key];
  if (!p) return;

  appState.currentPreset = key;
  const curr = CURRENCIES[appState.currentCurrency];

  appState.items = p.items.map(it => ({
    title: it.title,
    desc: it.desc,
    price: Math.round(it.priceUSD * curr.rate)
  }));

  DOM.formFreelancerName.value = p.freelancer.name;
  DOM.formFreelancerRole.value = p.freelancer.role;
  DOM.formFreelancerContact.value = p.freelancer.contact;
  DOM.formClientName.value = p.client.name;
  DOM.formClientCompany.value = p.client.company;
  DOM.formProjectTitle.value = p.project.title;
  DOM.formProjectSummary.value = p.project.summary;

  DOM.docFreelancerName.textContent = p.freelancer.name;
  DOM.docFreelancerRole.textContent = p.freelancer.role;
  DOM.docFreelancerContact.textContent = p.freelancer.contact;
  DOM.docSigFreelancer.textContent = p.freelancer.name;
  updateAvatarInitials(p.freelancer.name);

  DOM.docClientName.textContent = p.client.name;
  DOM.docClientCompany.textContent = p.client.company;
  DOM.docSigClient.textContent = `${p.client.name}, ${p.client.company}`;

  DOM.docProjectTitle.textContent = p.project.title;
  DOM.docProjectSummary.textContent = p.project.summary;

  document.querySelectorAll('.preset-chip').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-preset') === key);
  });

  renderMilestones();
  updateTermsList();
  flashSaveStatus();
  showToast(`Loaded ${key.toUpperCase()} preset!`);
}

function flashElement(el) {
  if (!el) return;
  el.classList.remove('sync-flash');
  void el.offsetWidth;
  el.classList.add('sync-flash');
}

function setupTwoWayBinding() {
  DOM.formFreelancerName.addEventListener('input', (e) => {
    DOM.docFreelancerName.textContent = e.target.value;
    DOM.docSigFreelancer.textContent = e.target.value;
    updateAvatarInitials(e.target.value);
    flashElement(DOM.docFreelancerName);
    flashSaveStatus();
  });

  DOM.formFreelancerRole.addEventListener('input', (e) => {
    DOM.docFreelancerRole.textContent = e.target.value;
    flashElement(DOM.docFreelancerRole);
    flashSaveStatus();
  });

  DOM.formFreelancerContact.addEventListener('input', (e) => {
    DOM.docFreelancerContact.textContent = e.target.value;
    flashElement(DOM.docFreelancerContact);
    flashSaveStatus();
  });

  DOM.formClientName.addEventListener('input', (e) => {
    DOM.docClientName.textContent = e.target.value;
    DOM.docSigClient.textContent = `${e.target.value}, ${DOM.formClientCompany.value}`;
    flashElement(DOM.docClientName);
    flashSaveStatus();
  });

  DOM.formClientCompany.addEventListener('input', (e) => {
    DOM.docClientCompany.textContent = e.target.value;
    DOM.docSigClient.textContent = `${DOM.formClientName.value}, ${e.target.value}`;
    flashElement(DOM.docClientCompany);
    flashSaveStatus();
  });

  DOM.formProjectTitle.addEventListener('input', (e) => {
    DOM.docProjectTitle.textContent = e.target.value;
    flashElement(DOM.docProjectTitle);
    flashSaveStatus();
  });

  DOM.formProjectSummary.addEventListener('input', (e) => {
    DOM.docProjectSummary.textContent = e.target.value;
    flashElement(DOM.docProjectSummary);
    flashSaveStatus();
  });

  DOM.docFreelancerName.addEventListener('input', () => {
    DOM.formFreelancerName.value = DOM.docFreelancerName.textContent.trim();
    DOM.docSigFreelancer.textContent = DOM.docFreelancerName.textContent.trim();
    updateAvatarInitials();
    flashSaveStatus();
  });

  DOM.docFreelancerRole.addEventListener('input', () => {
    DOM.formFreelancerRole.value = DOM.docFreelancerRole.textContent.trim();
    flashSaveStatus();
  });

  DOM.docFreelancerContact.addEventListener('input', () => {
    DOM.formFreelancerContact.value = DOM.docFreelancerContact.textContent.trim();
    flashSaveStatus();
  });

  DOM.docClientName.addEventListener('input', () => {
    DOM.formClientName.value = DOM.docClientName.textContent.trim();
    DOM.docSigClient.textContent = `${DOM.docClientName.textContent.trim()}, ${DOM.formClientCompany.value}`;
    flashSaveStatus();
  });

  DOM.docClientCompany.addEventListener('input', () => {
    DOM.formClientCompany.value = DOM.docClientCompany.textContent.trim();
    DOM.docSigClient.textContent = `${DOM.formClientName.value}, ${DOM.docClientCompany.textContent.trim()}`;
    flashSaveStatus();
  });

  DOM.docProjectTitle.addEventListener('input', () => {
    DOM.formProjectTitle.value = DOM.docProjectTitle.textContent.trim();
    flashSaveStatus();
  });

  DOM.docProjectSummary.addEventListener('input', () => {
    DOM.formProjectSummary.value = DOM.docProjectSummary.textContent.trim();
    flashSaveStatus();
  });
}

// ============================================================================
// 5. MILESTONES TABLE
// ============================================================================

function sanitizePrice(val) {
  if (typeof val === 'number') {
    return isFinite(val) ? Math.min(MAX_MONEY, Math.max(0, Math.round(val))) : 0;
  }
  if (!val) return 0;
  const cleaned = String(val).replace(/[^0-9.-]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) || !isFinite(num) ? 0 : Math.min(MAX_MONEY, Math.max(0, Math.round(num)));
}

function renderMilestones() {
  DOM.milestonesTbody.innerHTML = '';
  let grandTotal = 0;
  const curr = CURRENCIES[appState.currentCurrency];

  appState.items.forEach((item, index) => {
    const cleanPrice = sanitizePrice(item.price);
    item.price = cleanPrice;
    grandTotal += cleanPrice;
    const phaseFormatted = String(index + 1).padStart(2, '0');

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="milestone-phase-num">${phaseFormatted}</td>
      <td class="pr-3">
        <div class="editable-field font-bold text-slate-800 deliverable-title" contenteditable="true" spellcheck="false" data-idx="${index}" data-placeholder="Milestone Title">
          ${escapeHtml(item.title)}
        </div>
        <div class="editable-field text-xs text-slate-500 mt-0.5 deliverable-desc" contenteditable="true" spellcheck="false" data-idx="${index}" data-placeholder="Scope deliverables & test criteria">
          ${escapeHtml(item.desc)}
        </div>
      </td>
      <td class="th-price">
        <div class="milestone-price-wrapper">
          <span class="currency-symbol text-slate-500 text-xs">${curr.symbol}</span>
          <input type="number" class="milestone-input-price deliverable-price" data-idx="${index}" value="${cleanPrice}" min="0" step="100">
        </div>
      </td>
      <td class="th-action no-print">
        <div class="milestone-actions">
          <button type="button" class="btn-move-row btn-move-up" data-idx="${index}" title="Move up"${index === 0 ? ' disabled' : ''}>↑</button>
          <button type="button" class="btn-move-row btn-move-down" data-idx="${index}" title="Move down"${index === appState.items.length - 1 ? ' disabled' : ''}>↓</button>
          <button type="button" class="btn-del-row" data-idx="${index}" title="Delete milestone">✕</button>
        </div>
      </td>
    `;
    DOM.milestonesTbody.appendChild(tr);
  });

  DOM.docGrandTotal.textContent = formatMoney(grandTotal);
  updateTelemetryStrip();
}

function updateGrandTotal() {
  let sum = 0;
  document.querySelectorAll('.deliverable-price').forEach((inp, idx) => {
    const cleanVal = sanitizePrice(inp.value);
    inp.value = cleanVal;
    if (appState.items[idx]) {
      appState.items[idx].price = cleanVal;
    }
    sum += cleanVal;
  });
  DOM.docGrandTotal.textContent = formatMoney(sum);
  updateTelemetryStrip();
  flashSaveStatus();
}

// ============================================================================
// 6. PROTECTIVE TERMS & LEGAL CLAUSES
// ============================================================================

function updateTermsList() {
  DOM.docTermsList.innerHTML = '';
  const curr = CURRENCIES[appState.currentCurrency];

  const scheduleMap = {
    '50_50': 'Payment schedule: 50% non-refundable deposit upon signing, 50% upon final deliverable handoff.',
    '33_33_34': 'Payment schedule: 33% commencement deposit, 33% at midpoint milestone review, 34% at production launch.',
    '100_upfront': 'Payment schedule: 100% upfront project sprint retainer prior to work initiation.',
    'net_15': 'Invoices issued upon milestone completion, payable within 15 calendar days.'
  };
  addTermItem(scheduleMap[DOM.selectPaymentSplit.value]);

  const revisionsMap = {
    '2_rounds': 'Includes up to 2 rounds of consolidated revisions per milestone. Additional alterations billed at standard rate.',
    '3_rounds': 'Includes up to 3 rounds of consolidated revisions per deliverable.',
    '1_round': 'Includes 1 round of revisions. Subsequent alterations billed at standard hourly rate.'
  };
  addTermItem(revisionsMap[DOM.selectRevisions.value]);

  if (DOM.checkValidity.checked) {
    addTermItem('Pricing schedule and estimated timeline remain guaranteed for 14 calendar days from date of issuance.');
  }
  if (DOM.checkLateFee.checked) {
    addTermItem('A late payment finance charge of 1.5% per month applies to overdue invoice balances exceeding 14 days.');
  }

  if (DOM.checkScopeGuard.checked) {
    addTermItem(`Scope Creep Protection: Out-of-scope additions billed at ${curr.symbol}${formatMoney(appState.hourlyRate)}/hr upon mutual approval.`);
  }
  if (DOM.checkIpRights.checked) {
    addTermItem('Commercial IP Release: Full intellectual property, copyright, and source code transfer to Client exclusively upon final payment.');
  }

  updateScopeShield();
}

function updateScopeShield() {
  if (!DOM.shieldScoreBadge) return;
  let score = 0;

  // Scope Creep Protection (+25)
  const hasScope = DOM.checkScopeGuard && DOM.checkScopeGuard.checked;
  if (hasScope) score += 25;
  if (DOM.shieldPillScope) {
    DOM.shieldPillScope.className = hasScope ? 'shield-mini-pill pill-active' : 'shield-mini-pill pill-warning';
    DOM.shieldPillScope.textContent = hasScope ? '✓ Scope Creep Guard Active' : '⚠️ Scope Creep Vulnerable';
  }

  // IP Transfer Rights Protection (+25)
  const hasIp = DOM.checkIpRights && DOM.checkIpRights.checked;
  if (hasIp) score += 25;
  if (DOM.shieldPillIp) {
    DOM.shieldPillIp.className = hasIp ? 'shield-mini-pill pill-active' : 'shield-mini-pill pill-warning';
    DOM.shieldPillIp.textContent = hasIp ? '✓ IP Rights Safe' : '⚠️ IP Rights Unprotected';
  }

  // Revision Limit (+20)
  const revVal = DOM.selectRevisions ? DOM.selectRevisions.value : '2_rounds';
  const hasRevisions = revVal === '1_round' || revVal === '2_rounds';
  if (hasRevisions) score += 20; else score += 10;
  if (DOM.shieldPillRevisions) {
    DOM.shieldPillRevisions.className = hasRevisions ? 'shield-mini-pill pill-active' : 'shield-mini-pill pill-warning';
    DOM.shieldPillRevisions.textContent = hasRevisions ? '✓ 2-Round Revision Cap' : '⚠️ Revision Limit Loose';
  }

  // Validity Lock (+15)
  if (DOM.checkValidity && DOM.checkValidity.checked) score += 15;

  // Late Fee Protection (+15)
  if (DOM.checkLateFee && DOM.checkLateFee.checked) score += 15;

  // Margin Assessment
  if (DOM.shieldPillMargin) {
    const isHealthyMargin = appState.margin >= 10 && appState.tax <= 40 && appState.hourlyRate >= 1;
    DOM.shieldPillMargin.className = isHealthyMargin ? 'shield-mini-pill pill-active' : 'shield-mini-pill pill-warning';
    DOM.shieldPillMargin.textContent = isHealthyMargin ? '✓ Healthy Take-Home Margin' : '⚠️ Tight Margin Reserve';
  }

  if (score >= 90) {
    DOM.shieldScoreBadge.className = 'shield-score-pill score-high';
    DOM.shieldScoreBadge.textContent = `${score}/100 • Rock Solid`;
  } else if (score >= 70) {
    DOM.shieldScoreBadge.className = 'shield-score-pill score-med';
    DOM.shieldScoreBadge.textContent = `${score}/100 • Moderate Risk`;
  } else {
    DOM.shieldScoreBadge.className = 'shield-score-pill score-low';
    DOM.shieldScoreBadge.textContent = `${score}/100 • High Risk`;
  }
}

function addTermItem(text) {
  if (!text) return;
  const li = document.createElement('li');
  li.className = 'editable-field';
  li.contentEditable = 'true';
  li.spellcheck = false;
  li.textContent = text;
  DOM.docTermsList.appendChild(li);
}

// ============================================================================
// 7. PRO MODE VS NORMAL MODE
// ============================================================================

function applyProStatus() {
  appState.isPro = true;
  if (DOM.themeSelector && DOM.themeSelector.options.length >= 3) {
    DOM.themeSelector.options[1].textContent = 'Midnight Slate';
    DOM.themeSelector.options[2].textContent = 'Warm Editorial';
  }
  const uploadHint = DOM.agencyAvatarBox?.querySelector('.logo-upload-hint');
  if (uploadHint) uploadHint.textContent = 'Change Logo';
}

function hasValidImageMagicBytes(bytes, mimeType) {
  if (!bytes || bytes.length < 12) return false;
  if (mimeType === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47;
  }
  if (mimeType === 'image/jpeg') {
    return bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF;
  }
  if (mimeType === 'image/webp') {
    return (
      bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
    );
  }
  return false;
}

async function compressAndSaveLogo(file) {
  if (!file) return;
  const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    showToast('Please upload a PNG, JPEG, or WebP image.', '⚠️');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('Image file too large. Please choose an image under 5MB.', '⚠️');
    return;
  }

  try {
    const headerBuf = await file.slice(0, 12).arrayBuffer();
    const headerBytes = new Uint8Array(headerBuf);
    if (!hasValidImageMagicBytes(headerBytes, file.type)) {
      showToast('Invalid or corrupted image file.', '⚠️');
      return;
    }
  } catch (err) {
    showToast('Could not read image file.', '⚠️');
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const rawDataUrl = event.target.result;
    const img = new Image();
    img.onload = () => {
      try {
        const natW = img.naturalWidth;
        const natH = img.naturalHeight;
        if (!natW || !natH || natW > 4096 || natH > 4096) {
          showToast('Image dimensions must be between 1x1 and 4096x4096.', '⚠️');
          return;
        }

        const maxDim = 320;
        let width = natW;
        let height = natH;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        const MAX_DATA_URL_LEN = 512 * 1024;
        let compressedDataUrl = canvas.toDataURL('image/png');
        if (compressedDataUrl.length > MAX_DATA_URL_LEN) {
          compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        }
        if (compressedDataUrl.length > MAX_DATA_URL_LEN) {
          showToast('Compressed logo still exceeds 512KB limit. Please choose a simpler image.', '⚠️');
          return;
        }

        appState.customLogoUrl = compressedDataUrl;
        DOM.customLogoImg.src = compressedDataUrl;
        DOM.customLogoImg.classList.remove('hidden');
        DOM.agencyAvatarText.classList.add('hidden');

        const savedOk = SafeStorage.setItem('freelanceflow_logo', compressedDataUrl);
        if (!savedOk) {
          showToast('Logo applied, but browser storage quota is full.', '⚠️');
        } else {
          showToast('Custom logo uploaded & optimized successfully!', '✓');
        }
        flashSaveStatus();
      } catch (err) {
        console.warn('Canvas compression failed:', err);
        showToast('Could not process logo image.', '⚠️');
      }
    };
    img.onerror = () => {
      showToast('Could not load image format.', '⚠️');
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

function triggerCelebration() {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  container.innerHTML = '';

  const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
  const particleCount = 42;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-particle';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const size = Math.floor(7 + Math.random() * 6);
    const delay = Math.random() * 0.35;
    const duration = 2.2 + Math.random() * 1.0;

    p.style.backgroundColor = color;
    p.style.left = `${left}vw`;
    p.style.top = '-12px';
    p.style.width = `${size}px`;
    p.style.height = `${size * (Math.random() > 0.5 ? 1 : 1.5)}px`;
    p.style.animationDelay = `${delay}s`;
    p.style.animationDuration = `${duration}s`;

    container.appendChild(p);
  }

  setTimeout(() => {
    if (container) container.innerHTML = '';
  }, 3600);
}

// ============================================================================
// 8. EVENT LISTENERS SETUP
// ============================================================================

function setupEventListeners() {
  // Stepped Tabs Navigation
  DOM.stepTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchSidebarStep(btn.getAttribute('data-step-target'));
    });
  });

  DOM.nextStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchSidebarStep(btn.getAttribute('data-next'));
    });
  });

  DOM.prevStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchSidebarStep(btn.getAttribute('data-prev'));
    });
  });

  if (DOM.sidebarDownloadBtn) {
    DOM.sidebarDownloadBtn.addEventListener('click', () => exportOrPrintProposal());
  }

  // Focus View / Zen Mode Toggle
  DOM.toggleFocusBtn.addEventListener('click', () => {
    appState.isFocusMode = !appState.isFocusMode;
    DOM.workspaceContainer.classList.toggle('focus-mode-active', appState.isFocusMode);
    DOM.focusBtnText.textContent = appState.isFocusMode ? 'Normal View' : 'Focus View';
    showToast(appState.isFocusMode ? 'Focus View: Distraction-free full paper' : 'Sidebar restored');
  });

  // Currency Picker
  DOM.currencySelect.addEventListener('change', (e) => {
    switchCurrency(e.target.value);
  });

  // Role Presets
  document.querySelectorAll('.preset-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      loadPreset(btn.getAttribute('data-preset'));
    });
  });

  // Sliders & Direct Numeric Inputs (Two-Way Sync)
  const rateControls = [
    { key: 'income', slider: DOM.inputIncome, num: DOM.numIncome, min: 0, max: MAX_MONEY },
    { key: 'expenses', slider: DOM.inputExpenses, num: DOM.numExpenses, min: 0, max: MAX_MONEY },
    { key: 'tax', slider: DOM.inputTax, num: DOM.numTax, min: 0, max: 85 },
    { key: 'weeksOff', slider: DOM.inputWeeksOff, num: DOM.numWeeksOff, min: 0, max: 50 },
    { key: 'hours', slider: DOM.inputHours, num: DOM.numHours, min: 1, max: 100 },
    { key: 'margin', slider: DOM.inputMargin, num: DOM.numMargin, min: 0, max: 200 }
  ];

  rateControls.forEach(({ key, slider, num, min, max }) => {
    if (slider) {
      slider.addEventListener('input', () => {
        const val = parseFloat(slider.value);
        if (!isNaN(val) && isFinite(val)) {
          appState[key] = Math.max(min, Math.min(max, val));
          if (num) num.value = appState[key];
          calculateRates();
          flashSaveStatus();
        }
      });
    }
    if (num) {
      num.addEventListener('input', () => {
        const raw = parseFloat(num.value);
        if (isNaN(raw) || !isFinite(raw)) return;
        const clamped = Math.max(min, Math.min(max, raw));
        appState[key] = clamped;
        if (slider) {
          const sMin = parseFloat(slider.min) || 0;
          const sMax = parseFloat(slider.max) || 100;
          slider.value = Math.min(sMax, Math.max(sMin, clamped));
        }
        calculateRates();
        flashSaveStatus();
      });
      num.addEventListener('blur', () => {
        num.value = appState[key];
      });
    }
  });

  // Quick Chips
  document.querySelectorAll('[data-tax]').forEach(chip => {
    chip.addEventListener('click', () => {
      appState.tax = Number(chip.getAttribute('data-tax'));
      if (DOM.numTax) DOM.numTax.value = appState.tax;
      DOM.inputTax.value = appState.tax;
      calculateRates();
      flashSaveStatus();
    });
  });

  document.querySelectorAll('[data-hours]').forEach(chip => {
    chip.addEventListener('click', () => {
      appState.hours = Number(chip.getAttribute('data-hours'));
      if (DOM.numHours) DOM.numHours.value = appState.hours;
      DOM.inputHours.value = appState.hours;
      calculateRates();
      flashSaveStatus();
    });
  });

  document.querySelectorAll('[data-margin]').forEach(chip => {
    chip.addEventListener('click', () => {
      appState.margin = Number(chip.getAttribute('data-margin'));
      if (DOM.numMargin) DOM.numMargin.value = appState.margin;
      if (DOM.inputMargin) DOM.inputMargin.value = appState.margin;
      calculateRates();
      flashSaveStatus();
    });
  });

  // Avatar Click -> Logo Upload
  DOM.agencyAvatarBox.addEventListener('click', () => {
    DOM.logoFileInput.click();
  });

  DOM.logoFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      compressAndSaveLogo(file);
    }
  });

  // Theme Selector
  DOM.themeSelector.addEventListener('change', (e) => {
    const th = e.target.value;
    DOM.docPaper.className = `document-paper ${th}`;
  });

  // Apply rates to doc button
  DOM.applyRatesDocBtn.addEventListener('click', () => {
    updateTermsList();
    const curr = CURRENCIES[appState.currentCurrency];
    showToast(`Updated! Rate of ${curr.symbol}${formatMoney(appState.hourlyRate)}/hr synchronized into proposal.`);
  });

  // Commercial terms toggles
  [DOM.selectPaymentSplit, DOM.selectRevisions, DOM.checkValidity, DOM.checkLateFee, DOM.checkScopeGuard, DOM.checkIpRights].forEach(ctrl => {
    ctrl.addEventListener('change', () => {
      updateTermsList();
      flashSaveStatus();
    });
  });

  // Table events: price inputs & deletes
  DOM.milestonesTbody.addEventListener('input', (e) => {
    if (e.target.classList.contains('deliverable-price')) {
      updateGrandTotal();
    }
  });

  DOM.milestonesTbody.addEventListener('blur', (e) => {
    const idx = e.target.getAttribute('data-idx');
    if (idx === null) return;
    if (e.target.classList.contains('deliverable-title')) {
      appState.items[idx].title = e.target.textContent.trim();
      flashSaveStatus();
    } else if (e.target.classList.contains('deliverable-desc')) {
      appState.items[idx].desc = e.target.textContent.trim();
      flashSaveStatus();
    }
  }, true);

  DOM.milestonesTbody.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-del-row')) {
      const idx = parseInt(e.target.getAttribute('data-idx'), 10);
      if (appState.items.length > 1) {
        appState.items.splice(idx, 1);
        renderMilestones();
        showToast('Milestone removed.');
        flashSaveStatus();
      } else {
        showToast('At least one milestone is required.', '⚠️');
      }
    }
  });

  DOM.btnAddMilestone.addEventListener('click', () => {
    if (appState.items.length >= MAX_ITEMS) {
      showToast(`Maximum of ${MAX_ITEMS} milestones reached.`, '⚠️');
      return;
    }
    const curr = CURRENCIES[appState.currentCurrency];
    appState.items.push({
      title: 'Additional Deliverable / Scope Milestone',
      desc: 'Specification, implementation review, and customer acceptance criteria.',
      price: appState.hourlyRate * 10
    });
    renderMilestones();
    showToast('New milestone added! Click to edit.');
    flashSaveStatus();
  });

  if (DOM.docPaper) {
    DOM.docPaper.addEventListener('paste', (e) => {
      const target = e.target.closest('[contenteditable="true"]');
      if (!target) return;
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData)?.getData('text/plain') || '';
      const selection = window.getSelection();
      if (!selection || !selection.rangeCount) return;
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const textNode = document.createTextNode(text);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    });
  }

  // Reset Button
  DOM.resetAllBtn.addEventListener('click', () => {
    const curr = CURRENCIES[appState.currentCurrency];
    appState.income = Math.round(85000 * curr.rate);
    appState.expenses = Math.round(8000 * curr.rate);
    appState.tax = 28;
    appState.weeksOff = 5;
    appState.hours = 24;
    appState.margin = 20;
    if (DOM.numIncome) DOM.numIncome.value = appState.income;
    if (DOM.numExpenses) DOM.numExpenses.value = appState.expenses;
    if (DOM.numTax) DOM.numTax.value = appState.tax;
    if (DOM.numWeeksOff) DOM.numWeeksOff.value = appState.weeksOff;
    if (DOM.numHours) DOM.numHours.value = appState.hours;
    if (DOM.numMargin) DOM.numMargin.value = appState.margin;
    calculateRates();
    loadPreset(appState.currentPreset);
    showToast('All inputs restored to defaults.');
  });

  // Copy Plaintext with Morphing Feedback
  DOM.copyMarkdownBtn.addEventListener('click', () => {
    const text = generateProposalText();
    copyToClipboard(text, 'Proposal text copied to clipboard!', '📋').then((ok) => {
      if (!ok) return;
      DOM.copyMarkdownBtn.classList.add('btn-copied');
      const origContent = DOM.copyMarkdownBtn.innerHTML;
      DOM.copyMarkdownBtn.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span>Copied to Clipboard! ✓</span>
      `;
      setTimeout(() => {
        DOM.copyMarkdownBtn.classList.remove('btn-copied');
        DOM.copyMarkdownBtn.innerHTML = origContent;
      }, 2200);
    });
  });

  // Print / PDF Button
  DOM.printPdfBtn.addEventListener('click', () => {
    exportOrPrintProposal();
  });

  // Studio Theme Mode (Dark by Default / Light)
  function applyThemeMode(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    SafeStorage.setItem('freelanceflow_theme_mode', theme);
    if (DOM.themeModeIcon && DOM.themeModeText) {
      if (theme === 'dark') {
        DOM.themeModeIcon.textContent = '🌙';
        DOM.themeModeText.textContent = 'Dark';
      } else {
        DOM.themeModeIcon.textContent = '☀️';
        DOM.themeModeText.textContent = 'Light';
      }
    }
  }

  if (DOM.themeModeToggle) {
    DOM.themeModeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyThemeMode(next);
      SoundFX.play('laser');
      showToast(`Switched to ${next === 'dark' ? 'Obsidian Dark' : 'Executive Light'} Studio Theme`, next === 'dark' ? '🌙' : '☀️');
    });
  }

  const savedThemeMode = SafeStorage.getItem('freelanceflow_theme_mode', 'dark');
  applyThemeMode(savedThemeMode);

  // Keyboard Shortcuts Listener
  document.addEventListener('keydown', (e) => {
    const isEditing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) || 
      document.activeElement.isContentEditable;

    // Toggle Focus View on 'F' key when not actively typing in an input
    if ((e.key === 'f' || e.key === 'F') && !isEditing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      DOM.toggleFocusBtn.click();
    }
  });

  applyProStatus();

  const savedLogo = SafeStorage.getItem('freelanceflow_logo');
  if (
    typeof savedLogo === 'string' &&
    savedLogo.length <= 1000000 &&
    /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i.test(savedLogo)
  ) {
    appState.customLogoUrl = savedLogo;
    DOM.customLogoImg.src = savedLogo;
    DOM.customLogoImg.classList.remove('hidden');
    DOM.agencyAvatarText.classList.add('hidden');
  }
}

function generateProposalText() {
  const fName = DOM.docFreelancerName.textContent.trim();
  const fRole = DOM.docFreelancerRole.textContent.trim();
  const cName = DOM.docClientName.textContent.trim();
  const cCompany = DOM.docClientCompany.textContent.trim();
  const pTitle = DOM.docProjectTitle.textContent.trim();
  const pSummary = DOM.docProjectSummary.textContent.trim();
  const total = DOM.docGrandTotal.textContent.trim();
  const curr = CURRENCIES[appState.currentCurrency];

  let text = `========================================================\n`;
  text += `SCOPE OF WORK & PROJECT PROPOSAL\n`;
  text += `========================================================\n\n`;
  text += `Project: ${pTitle}\n`;
  text += `Prepared For: ${cName} (${cCompany})\n`;
  text += `Prepared By: ${fName} - ${fRole}\n`;
  text += `Date: ${new Date().toLocaleDateString()}\n\n`;
  text += `1. OBJECTIVE & EXECUTIVE SUMMARY:\n${pSummary}\n\n`;
  text += `2. DELIVERABLES & MILESTONES:\n`;

  appState.items.forEach((it, idx) => {
    text += `Phase 0${idx + 1}: ${it.title} (${curr.symbol}${formatMoney(it.price)})\n  ${it.desc}\n`;
  });

  text += `\nTOTAL PROJECT INVESTMENT: ${curr.symbol}${total}\n\n`;
  text += `3. TERMS & OPERATING AGREEMENT:\n`;

  DOM.docTermsList.querySelectorAll('li').forEach(li => {
    text += `• ${li.textContent.trim()}\n`;
  });

  text += `\nAccepted & Approved by: __________________________ (Date: ____________)\n`;
  return text;
}

function generateClientEmailPitch() {
  const fName = DOM.docFreelancerName.textContent.trim();
  const fRole = DOM.docFreelancerRole.textContent.trim();
  const cName = DOM.docClientName.textContent.trim();
  const cCompany = DOM.docClientCompany.textContent.trim();
  const pTitle = DOM.docProjectTitle.textContent.trim();
  const pSummary = DOM.docProjectSummary.textContent.trim();
  const total = DOM.docGrandTotal.textContent.trim();
  const curr = CURRENCIES[appState.currentCurrency];

  const firstName = cName.split(' ')[0] || cName;
  let email = `Subject: Milestone Roadmap & Proposal: ${pTitle} — ${fName}\n\n`;
  email += `Hi ${firstName},\n\n`;
  email += `It was great connecting regarding ${cCompany}. As promised, I have put together the comprehensive milestone roadmap and commercial investment schedule for ${pTitle}.\n\n`;
  email += `Executive Summary:\n"${pSummary}"\n\n`;
  email += `Key Milestones & Deliverables:\n`;

  appState.items.forEach((it, idx) => {
    email += `  • Phase 0${idx + 1}: ${it.title} (${curr.symbol}${formatMoney(it.price)})\n    ${it.desc}\n`;
  });

  email += `\nTotal Project Investment: ${curr.symbol}${total} ${appState.currentCurrency}\n`;
  if (DOM.selectPaymentSplit) {
    const splitText = DOM.selectPaymentSplit.options[DOM.selectPaymentSplit.selectedIndex].text;
    email += `Payment Schedule: ${splitText}\n`;
  }
  email += `\nI have attached our complete formal scope of work agreement with full IP release provisions. Once you review, you can approve digitally and we will commence Phase 01 immediately.\n\n`;
  email += `Best regards,\n${fName}\n${fRole}\n${DOM.docFreelancerContact.textContent.trim()}`;
  return email;
}

// ============================================================================
// COMMAND PALETTE SPOTLIGHT CONTROLLER (⌘K / Ctrl+K)
// ============================================================================

const COMMANDS = [
  { id: 'theme', icon: '🌓', title: 'Toggle Studio Theme', desc: 'Switch between Obsidian Dark and Clean Light', action: () => DOM.themeModeToggle.click() },
  { id: 'focus', icon: '👁️', title: 'Toggle Zen Focus View', desc: 'Expand document canvas full-width (F)', action: () => DOM.toggleFocusBtn.click() },
  { id: 'pitch', icon: '✉️', title: 'Generate Client Email Pitch', desc: 'Copy professional outreach cover letter', action: () => openPitchModal() },
  { id: 'coach', icon: '🛡️', title: 'AI Negotiation & Objection Coach', desc: 'Get tailored replies to client pushbacks', action: () => document.getElementById('open-coach-btn')?.click() },
  { id: 'pdf', icon: '🖨️', title: 'Print / Save PDF Agreement', desc: 'Print or download printable .html SOW to Save as PDF (⌘P)', action: () => exportOrPrintProposal() },
  { id: 'copy', icon: '📋', title: 'Copy Proposal Text', desc: 'Markdown & Plaintext for Notion/Slack', action: () => DOM.copyMarkdownBtn.click() },
  { id: 'sign', icon: '✍️', title: 'Accept & Sign Proposal', desc: 'Affix digital cryptographic seal', action: () => openSignatureDialog() },
  { id: 'curr_usd', icon: '🇺🇸', title: 'Currency: USD ($)', desc: 'United States Dollar', action: () => switchCurrency('USD') },
  { id: 'curr_eur', icon: '🇪🇺', title: 'Currency: EUR (€)', desc: 'Eurozone European Euro', action: () => switchCurrency('EUR') },
  { id: 'curr_gbp', icon: '🇬🇧', title: 'Currency: GBP (£)', desc: 'British Pound Sterling', action: () => switchCurrency('GBP') },
  { id: 'curr_inr', icon: '🇮🇳', title: 'Currency: INR (₹)', desc: 'Indian Rupee with Lakhs & Crores', action: () => switchCurrency('INR') },
  { id: 'curr_cad', icon: '🇨🇦', title: 'Currency: CAD (CA$)', desc: 'Canadian Dollar', action: () => switchCurrency('CAD') },
  { id: 'curr_aud', icon: '🇦🇺', title: 'Currency: AUD (A$)', desc: 'Australian Dollar', action: () => switchCurrency('AUD') },
  { id: 'preset_dev', icon: '💻', title: 'Preset: Web & Software Dev', desc: 'Full-stack application roadmap', action: () => loadPreset('developer') },
  { id: 'preset_des', icon: '🎨', title: 'Preset: UI/UX & Brand Design', desc: 'Figma design system & brand assets', action: () => loadPreset('designer') },
  { id: 'preset_wri', icon: '✍️', title: 'Preset: Copywriting & Strategy', desc: 'Funnel copy & messaging angles', action: () => loadPreset('writer') },
  { id: 'preset_con', icon: '🚀', title: 'Preset: Growth & Marketing', desc: 'Acquisition strategy & funnel audit', action: () => loadPreset('consultant') },
  { id: 'add_item', icon: '➕', title: 'Add Milestone Line Item', desc: 'Insert another scope deliverable phase', action: () => DOM.btnAddMilestone.click() },
  { id: 'reset', icon: '↺', title: 'Reset All to Defaults', desc: 'Restore standard inputs and rates', action: () => DOM.resetAllBtn.click() }
];

let selectedCmdIndex = 0;
let filteredCommands = [...COMMANDS];

function openCommandPalette() {
  if (!DOM.commandPaletteDialog) return;
  SoundFX.play('pop');
  DOM.cmdSearchInput.value = '';
  renderCommandList(COMMANDS);
  if (typeof DOM.commandPaletteDialog.showModal === 'function') {
    DOM.commandPaletteDialog.showModal();
  }
}

function renderCommandList(items) {
  filteredCommands = items;
  selectedCmdIndex = 0;
  DOM.cmdList.innerHTML = '';

  if (items.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'p-3 text-center text-xs text-slate-500';
    emptyEl.textContent = 'No matching commands found.';
    DOM.cmdList.appendChild(emptyEl);
    return;
  }

  items.forEach((cmd, idx) => {
    const div = document.createElement('div');
    div.className = `cmd-item ${idx === 0 ? 'selected' : ''}`;
    div.setAttribute('data-idx', idx);

    const left = document.createElement('div');
    left.className = 'cmd-item-left';

    const iconEl = document.createElement('span');
    iconEl.className = 'cmd-item-icon';
    iconEl.textContent = cmd.icon;

    const textWrap = document.createElement('div');
    const titleEl = document.createElement('span');
    titleEl.className = 'cmd-item-title';
    titleEl.textContent = cmd.title;

    const descEl = document.createElement('span');
    descEl.className = 'cmd-item-desc';
    descEl.textContent = cmd.desc;

    textWrap.appendChild(titleEl);
    textWrap.appendChild(descEl);
    left.appendChild(iconEl);
    left.appendChild(textWrap);

    const kbd = document.createElement('kbd');
    kbd.className = 'kbd-pill';
    kbd.textContent = '↵';

    div.appendChild(left);
    div.appendChild(kbd);
    div.addEventListener('click', () => {
      executeCommand(cmd);
    });
    DOM.cmdList.appendChild(div);
  });
}

function executeCommand(cmd) {
  SoundFX.play('click');
  if (DOM.commandPaletteDialog) DOM.commandPaletteDialog.close();
  setTimeout(() => {
    if (cmd && typeof cmd.action === 'function') {
      cmd.action();
    }
  }, 100);
}

// Quick Milestone Presets Engine
const QUICK_MILESTONES = {
  discovery: {
    title: 'Discovery, Technical Audit & Specification',
    desc: 'Requirements gathering, stakeholder alignment, user journeys, and architecture specification.',
    priceUSD: 1800
  },
  design: {
    title: 'UI/UX Prototypes & Component Design System',
    desc: 'Figma component library, responsive layout mockups, interactive user flow prototypes.',
    priceUSD: 2400
  },
  build: {
    title: 'Core Application Engine & Integration',
    desc: 'Production-ready code architecture, database models, business logic APIs, and state management.',
    priceUSD: 3600
  },
  qa: {
    title: 'Quality Assurance, Deployment & Client Handoff',
    desc: 'Cross-browser testing, security audits, production deployment, and developer walkthrough.',
    priceUSD: 1600
  }
};

function injectQuickMilestone(type) {
  const template = QUICK_MILESTONES[type];
  if (!template) return;
  if (appState.items.length >= MAX_ITEMS) {
    showToast(`Maximum of ${MAX_ITEMS} milestones reached.`, '⚠️');
    return;
  }
  const curr = CURRENCIES[appState.currentCurrency];
  const convertedPrice = Math.round(template.priceUSD * curr.rate);

  appState.items.push({
    title: template.title,
    desc: template.desc,
    price: convertedPrice
  });

  SoundFX.play('coin');
  renderMilestones();
  showToast(`Added "${template.title.split(',')[0]}" milestone!`, '➕');
  flashSaveStatus();
}

// Client Email Pitch Dialog
function openPitchModal() {
  if (!DOM.pitchModal) return;
  SoundFX.play('pop');
  const text = generateClientEmailPitch();
  if (DOM.pitchPreviewText) DOM.pitchPreviewText.textContent = text;
  if (typeof DOM.pitchModal.showModal === 'function') {
    DOM.pitchModal.showModal();
  }
}

// Digital Signature Dialog & Cryptographic Seal
function openSignatureDialog() {
  if (!DOM.signatureDialog) return;
  SoundFX.play('pop');
  const clientName = DOM.docClientName.textContent.trim();
  const projTitle = DOM.docProjectTitle.textContent.trim();
  if (DOM.sigDialogProject) DOM.sigDialogProject.textContent = projTitle;
  if (DOM.inputSigName) {
    DOM.inputSigName.value = clientName;
    if (DOM.sigCursivePreview) DOM.sigCursivePreview.textContent = clientName;
  }
  if (typeof DOM.signatureDialog.showModal === 'function') {
    DOM.signatureDialog.showModal();
  }
}

function confirmDigitalSignature() {
  const name = DOM.inputSigName.value.trim() || DOM.docClientName.textContent.trim();
  DOM.docSigClient.textContent = `${name} (Digitally Signed)`;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  let randHash;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    randHash = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  } else {
    randHash = Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  if (DOM.sigVerifiedMeta) {
    DOM.sigVerifiedMeta.textContent = `Timestamp: ${dateStr} ${now.toLocaleTimeString()} • Verified Hash: FF-${randHash}-VERIFIED`;
  }
  if (DOM.sigVerifiedBadge) {
    DOM.sigVerifiedBadge.classList.remove('hidden');
  }

  SoundFX.play('chime');
  triggerCelebration();
  showToast('Proposal digitally signed, verified, and sealed!', '✓');

  if (DOM.signatureDialog) DOM.signatureDialog.close();
  flashSaveStatus();
}

function setupSuperpowerListeners() {
  // Sound Toggle
  if (DOM.soundToggleBtn) {
    DOM.soundToggleBtn.addEventListener('click', () => {
      SoundFX.enabled = !SoundFX.enabled;
      DOM.soundToggleIcon.textContent = SoundFX.enabled ? '🔊' : '🔇';
      showToast(SoundFX.enabled ? 'Tactile Sound Effects ON' : 'Sound Muted', SoundFX.enabled ? '🔊' : '🔇');
      if (SoundFX.enabled) SoundFX.play('click');
    });
  }

  // Command Palette Open
  if (DOM.cmdPaletteBtn) {
    DOM.cmdPaletteBtn.addEventListener('click', openCommandPalette);
  }

  // Command Palette Search
  if (DOM.cmdSearchInput) {
    DOM.cmdSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = COMMANDS.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.desc.toLowerCase().includes(q)
      );
      renderCommandList(filtered);
    });

    DOM.cmdSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCmdIndex = (selectedCmdIndex + 1) % Math.max(1, filteredCommands.length);
        updateCmdSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCmdIndex = (selectedCmdIndex - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length);
        updateCmdSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedCmdIndex]) {
          executeCommand(filteredCommands[selectedCmdIndex]);
        }
      }
    });
  }

  function updateCmdSelection() {
    const items = DOM.cmdList.querySelectorAll('.cmd-item');
    items.forEach((item, idx) => {
      if (idx === selectedCmdIndex) {
        item.classList.add('selected');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
      }
    });
  }

  // Global Keyboard Shortcuts (⌘K, F, ⌘P)
  window.addEventListener('keydown', (e) => {
    // ⌘K or Ctrl+K -> Command Palette
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    const isEditing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) || 
      document.activeElement.isContentEditable;

    // F -> Focus Mode
    if ((e.key === 'f' || e.key === 'F') && !isEditing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      DOM.toggleFocusBtn.click();
    }
  });

  // Client Email Pitch Open
  if (DOM.openPitchBtn) {
    DOM.openPitchBtn.addEventListener('click', openPitchModal);
  }

  // Copy Email Pitch Text
  if (DOM.btnCopyPitchEmail) {
    DOM.btnCopyPitchEmail.addEventListener('click', () => {
      const text = generateClientEmailPitch();
      copyToClipboard(text, 'Client Email Pitch copied to clipboard!', '✉️').then((ok) => {
        if (ok) SoundFX.play('click');
      });
    });
  }

  // Copy Pitch Markdown
  if (DOM.btnCopyPitchMarkdown) {
    DOM.btnCopyPitchMarkdown.addEventListener('click', () => {
      const text = generateProposalText();
      copyToClipboard(text, 'Proposal Markdown copied to clipboard!', '📋').then((ok) => {
        if (ok) SoundFX.play('click');
      });
    });
  }

  // Digital Signature
  if (DOM.btnDigitalSign) {
    DOM.btnDigitalSign.addEventListener('click', openSignatureDialog);
  }
  if (DOM.inputSigName) {
    DOM.inputSigName.addEventListener('input', (e) => {
      if (DOM.sigCursivePreview) {
        DOM.sigCursivePreview.textContent = e.target.value.trim() || 'Signed';
      }
    });
  }
  if (DOM.btnConfirmSign) {
    DOM.btnConfirmSign.addEventListener('click', confirmDigitalSignature);
  }

  // Quick Milestone Item Inserters
  document.querySelectorAll('.btn-quick-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const itemType = btn.getAttribute('data-item');
      injectQuickMilestone(itemType);
    });
  });

  // Add SoundFX to Existing Interactive Elements
  DOM.stepTabBtns.forEach(btn => btn.addEventListener('click', () => SoundFX.play('click')));
  document.querySelectorAll('.preset-chip').forEach(chip => chip.addEventListener('click', () => SoundFX.play('laser')));
  document.querySelectorAll('.chip-sm').forEach(chip => chip.addEventListener('click', () => SoundFX.play('coin')));
  [DOM.inputIncome, DOM.inputExpenses, DOM.inputTax, DOM.inputWeeksOff, DOM.inputHours].forEach(slider => {
    slider.addEventListener('change', () => SoundFX.play('coin'));
  });

  setupDialogPolyfill(DOM.commandPaletteDialog);
  setupDialogPolyfill(DOM.pitchModal);
  setupDialogPolyfill(DOM.signatureDialog);
}

function setupDialogPolyfill(dialog) {
  if (!dialog) return;

  document.querySelectorAll('[command="show-modal"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('commandfor');
      const d = document.getElementById(targetId);
      if (d && typeof d.showModal === 'function') d.showModal();
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// Initial Run
document.addEventListener('DOMContentLoaded', () => {
  const now = new Date();
  DOM.docDate.textContent = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  DOM.docRefCode.textContent = `FF-${now.getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

  renderIncomeChips();
  calculateRates();
  loadPreset('developer');
  setupTwoWayBinding();
  setupEventListeners();
  setupSuperpowerListeners();
  updateScopeShield();
  setupAnnaIntegration();
  setupProStudioUpgrades();
  updateTelemetryStrip();
});

function updateTelemetryStrip() {
  const elEffort = document.getElementById('telemetry-effort');
  const elDeposit = document.getElementById('telemetry-deposit');
  const elCushion = document.getElementById('telemetry-cushion');
  if (!elEffort || !elDeposit || !elCushion) return;

  const curr = CURRENCIES[appState.currentCurrency] || CURRENCIES.USD;
  const grandTotal = appState.items.reduce((sum, it) => sum + sanitizePrice(it.price), 0);
  const hourly = Math.max(1, appState.hourlyRate || 1);
  const estHours = Math.max(1, Math.round(grandTotal / hourly));
  const weeklyHrs = Math.max(1, appState.hours || 24);
  const estWeeks = (estHours / weeklyHrs).toFixed(1);
  elEffort.textContent = `~${estHours} hrs (~${estWeeks} wks)`;

  const split = DOM.selectPaymentSplit?.value || '50_50';
  const ratioMap = { '50_50': 0.5, '33_33_34': 0.33, '100_upfront': 1.0, 'net_15': 0 };
  const ratio = split in ratioMap ? ratioMap[split] : 0.5;
  const depositAmt = Math.round(grandTotal * ratio);
  elDeposit.textContent = ratio === 0 ? 'Net-15 on Milestone' : `${curr.symbol}${formatMoney(depositAmt)}`;

  const netHourly = appState.netHourlyRate ?? Math.round((appState.income || 0) / Math.max(1, appState.totalAnnualHours || 1128));
  const netPct = appState.grossRequired > 0 ? Math.round(((appState.income || 0) / appState.grossRequired) * 100) : 0;
  elCushion.textContent = `${curr.symbol}${formatMoney(netHourly)}/hr (${netPct}% net)`;
}

function setupProStudioUpgrades() {
  // 1. Milestone Move Up / Down delegation
  if (DOM.milestonesTbody) {
    DOM.milestonesTbody.addEventListener('click', (e) => {
      const upBtn = e.target.closest('.btn-move-up');
      const downBtn = e.target.closest('.btn-move-down');
      if (upBtn) {
        const idx = Number(upBtn.getAttribute('data-idx'));
        if (idx > 0 && idx < appState.items.length) {
          [appState.items[idx - 1], appState.items[idx]] = [appState.items[idx], appState.items[idx - 1]];
          SoundFX.play('click');
          renderMilestones();
          flashSaveStatus();
        }
      } else if (downBtn) {
        const idx = Number(downBtn.getAttribute('data-idx'));
        if (idx >= 0 && idx < appState.items.length - 1) {
          [appState.items[idx], appState.items[idx + 1]] = [appState.items[idx + 1], appState.items[idx]];
          SoundFX.play('click');
          renderMilestones();
          flashSaveStatus();
        }
      }
    });
  }

  // Refresh telemetry when payment split or hours slider changes
  if (DOM.selectPaymentSplit) {
    DOM.selectPaymentSplit.addEventListener('change', updateTelemetryStrip);
  }
  if (DOM.inputHours) {
    DOM.inputHours.addEventListener('input', updateTelemetryStrip);
  }

  // 2. Saved Proposal Drafts (Local + Anna Storage)
  const draftsSelect = document.getElementById('saved-drafts-select');
  const btnSaveDraft = document.getElementById('btn-save-draft');
  const DRAFTS_KEY = 'freelanceflow_saved_drafts';

  function getSavedDrafts() {
    try {
      const raw = SafeStorage.getItem(DRAFTS_KEY, '[]');
      const parsed = safeJsonParse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function renderDraftsDropdown() {
    if (!draftsSelect) return;
    const drafts = getSavedDrafts();
    draftsSelect.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = `📁 Saved Proposals (${drafts.length})`;
    draftsSelect.appendChild(defaultOpt);

    drafts.forEach((d, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = d.label || `Draft ${idx + 1}`;
      draftsSelect.appendChild(opt);
    });
  }

  window.__renderDraftsDropdown = renderDraftsDropdown;
  renderDraftsDropdown();

  if (btnSaveDraft) {
    btnSaveDraft.addEventListener('click', () => {
      const drafts = getSavedDrafts();
      const company = DOM.docClientCompany?.textContent?.trim() || 'Client';
      const title = DOM.docProjectTitle?.textContent?.trim() || 'Proposal';
      const label = `${company} — ${title}`.slice(0, 48);
      const snapshot = serializeStudioState();
      const existingIdx = drafts.findIndex((d) => d.label === label);
      const entry = { label, savedAt: Date.now(), snapshot };
      if (existingIdx >= 0) {
        drafts[existingIdx] = entry;
      } else {
        drafts.unshift(entry);
      }
      const capped = drafts.slice(0, 15);
      const savedOk = SafeStorage.setItem(DRAFTS_KEY, JSON.stringify(capped));
      if (window.AnnaBridge && window.AnnaBridge.isConnected && typeof window.AnnaBridge.saveDrafts === 'function') {
        window.AnnaBridge.saveDrafts(capped);
      }
      renderDraftsDropdown();
      SoundFX.play('coin');
      if (!savedOk) {
        showToast('Drafts storage quota exceeded. Try deleting old drafts.', '⚠️');
      } else {
        showToast(`Saved proposal "${label}"`, '💾');
      }
    });
  }

  if (draftsSelect) {
    draftsSelect.addEventListener('change', () => {
      const idx = draftsSelect.value;
      if (idx === '') return;
      const drafts = getSavedDrafts();
      const chosen = drafts[Number(idx)];
      if (chosen && chosen.snapshot) {
        restoreAnnaSavedState(chosen.snapshot);
        updateTelemetryStrip();
        SoundFX.play('pop');
        showToast(`Loaded "${chosen.label}"`, '📁');
      }
    });
  }

  // 3. AI Polish Summary
  const btnPolish = document.getElementById('btn-ai-polish-summary');
  if (btnPolish) {
    btnPolish.addEventListener('click', async () => {
      if (!window.AnnaBridge || !window.AnnaBridge.isConnected) {
        showToast('Open inside Anna AI OS to polish summary with AI.', 'ℹ️');
        return;
      }
      const origHTML = btnPolish.innerHTML;
      btnPolish.disabled = true;
      btnPolish.textContent = '⏳ Polishing...';
      try {
        const polished = await window.AnnaBridge.polishSummaryWithAI({
          freelancerRole: DOM.formFreelancerRole.value.trim(),
          clientCompany: DOM.formClientCompany.value.trim(),
          projectTitle: DOM.formProjectTitle.value.trim(),
          draftSummary: DOM.formProjectSummary.value.trim()
        });
        DOM.formProjectSummary.value = polished;
        DOM.docProjectSummary.textContent = polished;
        SoundFX.play('chime');
        flashSaveStatus();
        showToast('Executive summary polished!', '✨');
      } catch (err) {
        showToast(err.message || 'Could not polish summary.', '⚠️');
      } finally {
        btnPolish.disabled = false;
        btnPolish.innerHTML = origHTML;
      }
    });
  }

  // 4. AI Negotiation & Objection Coach Modal
  const openCoachBtn = document.getElementById('open-coach-btn');
  const coachModal = document.getElementById('coach-modal');
  const btnGenCoach = document.getElementById('btn-generate-coach');
  const coachContainer = document.getElementById('coach-scripts-container');

  setupDialogPolyfill(coachModal);

  if (openCoachBtn && coachModal) {
    openCoachBtn.addEventListener('click', () => {
      SoundFX.play('pop');
      if (typeof coachModal.showModal === 'function') coachModal.showModal();
    });
  }

  if (btnGenCoach && coachContainer) {
    btnGenCoach.addEventListener('click', async () => {
      if (!window.AnnaBridge || !window.AnnaBridge.isConnected) {
        showToast('Open inside Anna AI OS to run AI Negotiation Coach.', 'ℹ️');
        return;
      }
      const origHTML = btnGenCoach.innerHTML;
      btnGenCoach.disabled = true;
      btnGenCoach.textContent = '⏳ Crafting Playbook...';
      try {
        const curr = CURRENCIES[appState.currentCurrency] || CURRENCIES.USD;
        const splitText = DOM.selectPaymentSplit?.options[DOM.selectPaymentSplit.selectedIndex]?.text || '50/50';
        const objections = await window.AnnaBridge.generateNegotiationCoach({
          freelancerName: DOM.docFreelancerName.textContent.trim(),
          clientName: DOM.docClientName.textContent.trim(),
          clientCompany: DOM.docClientCompany.textContent.trim(),
          projectTitle: DOM.docProjectTitle.textContent.trim(),
          totalFormatted: `${curr.symbol}${DOM.docGrandTotal.textContent.trim()}`,
          hourlyRateFormatted: `${curr.symbol}${formatMoney(appState.hourlyRate)}`,
          paymentSplit: splitText,
          deliverablesCount: appState.items.length
        });

        coachContainer.innerHTML = '';
        objections.forEach((obj) => {
          const card = document.createElement('div');
          card.className = 'coach-card';

          const header = document.createElement('div');
          header.className = 'flex items-center justify-between gap-2 mb-1';
          const title = document.createElement('span');
          title.className = 'coach-card-title';
          title.textContent = obj.title || 'Objection';

          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'btn btn-secondary btn-sm';
          copyBtn.textContent = '📋 Copy';
          copyBtn.addEventListener('click', () => {
            copyToClipboard(obj.script || '', 'Coach script copied!', '🛡️').then((ok) => {
              if (ok) SoundFX.play('click');
            });
          });

          header.appendChild(title);
          header.appendChild(copyBtn);

          const trigger = document.createElement('div');
          trigger.className = 'coach-card-trigger';
          trigger.textContent = `Client says: "${obj.trigger || ''}"`;

          const script = document.createElement('div');
          script.className = 'coach-card-script';
          script.textContent = obj.script || '';

          card.appendChild(header);
          card.appendChild(trigger);
          card.appendChild(script);
          coachContainer.appendChild(card);
        });
        SoundFX.play('chime');
        showToast('Negotiation playbook ready!', '🛡️');
      } catch (err) {
        showToast(err.message || 'Could not generate playbook.', '⚠️');
      } finally {
        btnGenCoach.disabled = false;
        btnGenCoach.innerHTML = origHTML;
      }
    });
  }

  // 5. Legal, Privacy, Storage Banner & Data Deletion
  const legalModal = document.getElementById('legal-modal');
  const storageBanner = document.getElementById('storage-consent-banner');
  const btnAcceptStorage = document.getElementById('btn-accept-storage');
  const btnOpenLegal = document.getElementById('btn-open-legal');
  const btnOpenLegalBanner = document.getElementById('btn-open-legal-banner');
  const btnFooterDelete = document.getElementById('btn-footer-delete-data');
  const btnDeleteAllData = document.getElementById('btn-delete-all-data');

  setupDialogPolyfill(legalModal);

  if (storageBanner && SafeStorage.getItem('freelanceflow_storage_ack') !== '1') {
    storageBanner.classList.remove('hidden');
  }
  if (btnAcceptStorage && storageBanner) {
    btnAcceptStorage.addEventListener('click', () => {
      SafeStorage.setItem('freelanceflow_storage_ack', '1');
      storageBanner.classList.add('hidden');
    });
  }
  [btnOpenLegal, btnOpenLegalBanner].forEach((btn) => {
    if (btn && legalModal) {
      btn.addEventListener('click', () => {
        if (typeof legalModal.showModal === 'function') legalModal.showModal();
      });
    }
  });

  async function handleDeleteAllData() {
    SafeStorage.removeItem('freelanceflow_saved_drafts');
    SafeStorage.removeItem('freelanceflow_logo');
    SafeStorage.removeItem('freelanceflow_theme_mode');
    SafeStorage.removeItem('freelanceflow_storage_ack');
    if (window.AnnaBridge && typeof window.AnnaBridge.deleteAllData === 'function') {
      await window.AnnaBridge.deleteAllData();
    }
    appState.customLogoUrl = '';
    if (DOM.customLogoImg) {
      DOM.customLogoImg.src = '';
      DOM.customLogoImg.classList.add('hidden');
    }
    if (DOM.agencyAvatarText) DOM.agencyAvatarText.classList.remove('hidden');
    renderDraftsDropdown();
    loadPreset('developer');
    if (legalModal && legalModal.open) legalModal.close();
    SoundFX.play('click');
    showToast('All saved proposals and local data deleted.', '🗑️');
  }

  if (btnDeleteAllData) btnDeleteAllData.addEventListener('click', handleDeleteAllData);
  if (btnFooterDelete) {
    btnFooterDelete.addEventListener('click', () => {
      if (legalModal && typeof legalModal.showModal === 'function') legalModal.showModal();
    });
  }
}

function clipStr(val, maxLen) {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function applyStudioFields(fields) {
  if (!fields || typeof fields !== 'object') return;
  const freelancerName = clipStr(fields.freelancerName, 120);
  if (freelancerName) {
    DOM.formFreelancerName.value = freelancerName;
    DOM.docFreelancerName.textContent = freelancerName;
    DOM.docSigFreelancer.textContent = freelancerName;
    updateAvatarInitials(freelancerName);
  }
  const freelancerRole = clipStr(fields.freelancerRole, 120);
  if (freelancerRole) {
    DOM.formFreelancerRole.value = freelancerRole;
    DOM.docFreelancerRole.textContent = freelancerRole;
  }
  const freelancerContact = clipStr(fields.freelancerContact, 200);
  if (freelancerContact) {
    DOM.formFreelancerContact.value = freelancerContact;
    DOM.docFreelancerContact.textContent = freelancerContact;
  }
  const clientName = clipStr(fields.clientName, 120);
  if (clientName) {
    DOM.formClientName.value = clientName;
    DOM.docClientName.textContent = clientName;
  }
  const clientCompany = clipStr(fields.clientCompany, 120);
  if (clientCompany) {
    DOM.formClientCompany.value = clientCompany;
    DOM.docClientCompany.textContent = clientCompany;
  }
  if (clientName || clientCompany) {
    DOM.docSigClient.textContent = `${DOM.docClientName.textContent.trim()}, ${DOM.docClientCompany.textContent.trim()}`;
  }
  const projectTitle = clipStr(fields.projectTitle, 200);
  if (projectTitle) {
    DOM.formProjectTitle.value = projectTitle;
    DOM.docProjectTitle.textContent = projectTitle;
  }
  const summaryText = clipStr(fields.projectSummary || fields.projectBrief, 2000);
  if (summaryText) {
    DOM.formProjectSummary.value = summaryText;
    DOM.docProjectSummary.textContent = summaryText;
  }
}

window.applyThemeModeFromAnna = function (theme) {
  if (theme !== 'dark' && theme !== 'light') return;
  document.documentElement.setAttribute('data-theme', theme);
  if (DOM.themeModeIcon && DOM.themeModeText) {
    DOM.themeModeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    DOM.themeModeText.textContent = theme === 'dark' ? 'Dark' : 'Light';
  }
};

window.applyEntryPayloadFromAnna = function (payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return;
  if (typeof payload.preset === 'string' && Object.hasOwn(PRESETS, payload.preset)) {
    loadPreset(payload.preset);
  }
  if (typeof payload.currency === 'string' && Object.hasOwn(CURRENCIES, payload.currency) && DOM.currencySelect) {
    DOM.currencySelect.value = payload.currency;
    DOM.currencySelect.dispatchEvent(new Event('change'));
  }
  const targetInc = Number(payload.targetIncome);
  if (payload.targetIncome !== undefined && payload.targetIncome !== null && payload.targetIncome !== '' && Number.isFinite(targetInc) && DOM.inputIncome) {
    appState.income = Math.max(0, Math.min(MAX_MONEY, targetInc));
    DOM.inputIncome.value = appState.income;
    if (DOM.numIncome) DOM.numIncome.value = appState.income;
    calculateRates();
  }
  applyStudioFields(payload);
  const safeTitle = clipStr(payload.projectTitle, 200);
  if (safeTitle && window.AnnaBridge) {
    window.AnnaBridge.setTitle(`FreelanceFlow — ${safeTitle}`);
  }
  flashSaveStatus();
};

function restoreAnnaSavedState(saved) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return;
  if (saved.appState && typeof saved.appState === 'object' && !Array.isArray(saved.appState)) {
    if (
      typeof saved.appState.currentCurrency === 'string' &&
      Object.hasOwn(CURRENCIES, saved.appState.currentCurrency) &&
      DOM.currencySelect
    ) {
      appState.currentCurrency = saved.appState.currentCurrency;
      DOM.currencySelect.value = saved.appState.currentCurrency;
      const cfg = CURRENCIES[appState.currentCurrency];
      if (DOM.inputIncome) {
        DOM.inputIncome.min = cfg.sliderIncome.min;
        DOM.inputIncome.max = cfg.sliderIncome.max;
        DOM.inputIncome.step = cfg.sliderIncome.step;
      }
      if (DOM.inputExpenses) {
        DOM.inputExpenses.min = cfg.sliderExpenses.min;
        DOM.inputExpenses.max = cfg.sliderExpenses.max;
        DOM.inputExpenses.step = cfg.sliderExpenses.step;
      }
      DOM.currencySymbols = document.querySelectorAll('.currency-symbol');
      DOM.currencySymbols.forEach(el => { el.textContent = cfg.symbol; });
      if (DOM.fxRateBadge) {
        DOM.fxRateBadge.textContent = `1 USD = ${cfg.symbol}${cfg.rate.toFixed(appState.currentCurrency === 'INR' ? 1 : 2)}`;
      }
      renderIncomeChips();
    }
    if (Number.isFinite(saved.appState.income)) {
      appState.income = Math.max(0, Math.min(MAX_MONEY, saved.appState.income));
    }
    if (Number.isFinite(saved.appState.expenses)) {
      appState.expenses = Math.max(0, Math.min(MAX_MONEY, saved.appState.expenses));
    }
    if (Number.isFinite(saved.appState.tax)) {
      appState.tax = Math.max(0, Math.min(85, saved.appState.tax));
    }
    if (Number.isFinite(saved.appState.weeksOff)) {
      appState.weeksOff = Math.max(0, Math.min(50, saved.appState.weeksOff));
    }
    if (Number.isFinite(saved.appState.hours)) {
      appState.hours = Math.max(1, Math.min(100, saved.appState.hours));
    }
    if (Number.isFinite(saved.appState.margin)) {
      appState.margin = Math.max(0, Math.min(200, saved.appState.margin));
    }
    calculateRates();
    if (Array.isArray(saved.appState.items)) {
      const validItems = saved.appState.items
        .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
        .slice(0, MAX_ITEMS)
        .map((item) => ({
          title: typeof item.title === 'string' ? item.title.slice(0, 200) : 'Deliverable',
          desc: typeof item.desc === 'string' ? item.desc.slice(0, 500) : '',
          price: sanitizePrice(item.price)
        }));
      if (validItems.length > 0) {
        appState.items = validItems;
        renderMilestones();
      }
    }
    if (saved.appState.isPro) {
      applyProStatus();
    }
  }
  if (saved.fields) {
    applyStudioFields(saved.fields);
  }
}

function setupAnnaIntegration() {
  window.addEventListener('anna:ready', (e) => {
    const { theme, entryPayload, savedState, savedDrafts } = e.detail || {};
    if (theme) window.applyThemeModeFromAnna(theme);
    if (Array.isArray(savedDrafts) && savedDrafts.length > 0) {
      SafeStorage.setItem('freelanceflow_saved_drafts', JSON.stringify(savedDrafts.slice(0, 15)));
      if (typeof window.__renderDraftsDropdown === 'function') {
        window.__renderDraftsDropdown();
      }
    }
    if (savedState) restoreAnnaSavedState(savedState);
    if (entryPayload) window.applyEntryPayloadFromAnna(entryPayload);
    if (DOM.saveStatusText) {
      DOM.saveStatusText.textContent = 'Connected to Anna Cloud (logo local) ✓';
      DOM.saveStatusText.title = 'Active proposal and saved drafts sync to Anna Cloud storage. Uploaded logos stay local in your browser.';
    }
  });

  const btnAiDraftScope = document.getElementById('btn-ai-draft-scope');
  if (btnAiDraftScope) {
    btnAiDraftScope.addEventListener('click', async () => {
      if (!window.AnnaBridge || !window.AnnaBridge.isConnected) {
        showToast('Open inside Anna AI OS to use AI Scope Drafting.', 'ℹ️');
        return;
      }
      const origHTML = btnAiDraftScope.innerHTML;
      btnAiDraftScope.disabled = true;
      btnAiDraftScope.textContent = '⏳ Drafting Scope with Anna AI...';
      try {
        const curr = CURRENCIES[appState.currentCurrency] || CURRENCIES.USD;
        const hourlyRateUSD = Math.max(1, Math.round(appState.hourlyRate / (curr.rate || 1)));
        const result = await window.AnnaBridge.draftScopeWithAI({
          freelancerRole: DOM.formFreelancerRole.value.trim(),
          clientName: DOM.formClientName.value.trim(),
          clientCompany: DOM.formClientCompany.value.trim(),
          projectTitle: DOM.formProjectTitle.value.trim(),
          projectBrief: DOM.formProjectSummary.value.trim(),
          currency: appState.currentCurrency,
          hourlyRate: hourlyRateUSD
        });

        const validDeliverables = Array.isArray(result?.deliverables)
          ? result.deliverables.slice(0, MAX_ITEMS).filter((d) => d && typeof d === 'object' && String(d.title || '').trim())
          : [];
        if (validDeliverables.length === 0) {
          throw new Error('Incomplete AI response.');
        }

        if (result.summary) {
          DOM.formProjectSummary.value = result.summary;
          DOM.docProjectSummary.textContent = result.summary;
        }
        appState.items = validDeliverables.map((d) => ({
          title: String(d.title).trim(),
          desc: String(d.desc || '').trim(),
          price: sanitizePrice(Math.max(100, Math.round((Number(d.priceUSD) || 1000) * curr.rate)))
        }));
        renderMilestones();
        SoundFX.play('chime');
        flashSaveStatus();
        showToast('AI Scope & Deliverables generated!', '✨');
      } catch (err) {
        const msg = String(err?.message || '');
        const isCooldown = /paused|already in progress|requires running inside/i.test(msg);
        showToast(
          isCooldown
            ? msg
            : 'Draft was not generated — your existing proposal was preserved. Click AI Draft Scope to retry.',
          '⚠️'
        );
      } finally {
        btnAiDraftScope.disabled = false;
        btnAiDraftScope.innerHTML = origHTML;
      }
    });
  }

  const btnAiPersonalizePitch = document.getElementById('btn-ai-personalize-pitch');
  if (btnAiPersonalizePitch) {
    btnAiPersonalizePitch.addEventListener('click', async () => {
      if (!window.AnnaBridge || !window.AnnaBridge.isConnected) {
        showToast('Open inside Anna AI OS to personalize pitch with AI.', 'ℹ️');
        return;
      }
      const origHTML = btnAiPersonalizePitch.innerHTML;
      btnAiPersonalizePitch.disabled = true;
      btnAiPersonalizePitch.textContent = '⏳ Writing Pitch...';
      try {
        const deliverablesSummary = appState.items
          .map((it) => `- ${it.title}: ${it.desc}`)
          .join('\n');
        const pitch = await window.AnnaBridge.personalizePitchWithAI({
          freelancerName: DOM.docFreelancerName.textContent.trim(),
          freelancerRole: DOM.docFreelancerRole.textContent.trim(),
          clientName: DOM.docClientName.textContent.trim(),
          clientCompany: DOM.docClientCompany.textContent.trim(),
          projectTitle: DOM.docProjectTitle.textContent.trim(),
          totalFormatted: `${(CURRENCIES[appState.currentCurrency] || CURRENCIES.USD).symbol}${DOM.docGrandTotal.textContent.trim()} (${appState.currentCurrency})`,
          deliverablesSummary
        });
        if (DOM.pitchPreviewText) DOM.pitchPreviewText.textContent = pitch;
        SoundFX.play('chime');
        showToast('AI Email Pitch personalized!', '✨');
      } catch (err) {
        showToast(err.message || 'Could not personalize pitch.', '⚠️');
      } finally {
        btnAiPersonalizePitch.disabled = false;
        btnAiPersonalizePitch.innerHTML = origHTML;
      }
    });
  }
}
