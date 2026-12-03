
// ============================================================
// UNIFIED VECTOR SVG ICON HELPERS (ONE SET, ONE STROKE, NEUTRAL CHROME)
// ============================================================
function getProductSvgIcon(name, category) {
  const n = (name || '').toLowerCase();
  const c = (category || '').toLowerCase();

  if (n.includes('kopi') || n.includes('coffee')) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`;
  } else if (n.includes('yogurt') || n.includes('bio')) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 12V7a5 5 0 0 1 10 0v5"/></svg>`;
  } else if (n.includes('biskuit') || n.includes('snack') || n.includes('keripik') || c.includes('camilan')) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="12" cy="15" r="1"/></svg>`;
  } else if (n.includes('susu') || n.includes('milk') || n.includes('uht')) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2h10l1 4H6l1-4Z"/><rect x="6" y="6" width="12" height="15" rx="2"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`;
  } else {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8v4H8z"/><path d="M6 6h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`;
  }
}

function getProductIconBg() {
  return 'var(--bg-subtle)';
}

function getNotifSvgIcon(title, tag) {
  const t = (title || '').toLowerCase();
  if (t.includes('camilan') || t.includes('scan') || tag === 'Kamera') {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>`;
  } else if (t.includes('pencapaian') || tag === 'Pencapaian' || tag === 'Disiplin Sehat') {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
  } else {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
  }
}

/**
 * SweetLimits - Main Application Controller
 * Handles Routing, State, Real-time calculations, and UI interactions
 */

const STORAGE_KEY = "sweetlimits_state_v1";

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getUnitShort(unit = appState.user.unit) {
  if (unit === "sdt") return "sdt";
  if (unit === "sdm") return "sdm";
  return "g";
}

function getUnitLong(unit = appState.user.unit) {
  if (unit === "sdt") return "sendok teh";
  if (unit === "sdm") return "sendok makan";
  return "gram";
}

function convertSugar(grams, unit = appState.user.unit) {
  const g = Number(grams || 0);
  if (unit === "sdt") return g / 4;
  if (unit === "sdm") return g / 12;
  return g;
}

function formatSugarValue(grams, unit = appState.user.unit) {
  return convertSugar(grams, unit).toFixed(1);
}

function formatSugar(grams, unit = appState.user.unit) {
  return `${formatSugarValue(grams, unit)} ${getUnitShort(unit)}`;
}

function createInitialAppState() {
  return {
    activeScreen: "screen-home",
    previousScreen: null,
    authMode: "login",
    user: { ...window.SWEET_LIMIT_DATA.user },
    todayStats: { ...window.SWEET_LIMIT_DATA.todayStats },
    historyItems: window.SWEET_LIMIT_DATA.historyItems.map(item => ({ ...item })),
    weeklyTrend: window.SWEET_LIMIT_DATA.weeklyTrend.map(item => ({ ...item })),
    monthlyTrend: window.SWEET_LIMIT_DATA.monthlyTrend.map(item => ({ ...item })),
    notifications: window.SWEET_LIMIT_DATA.notifications.map(item => ({ ...item })),
    schedules: window.SWEET_LIMIT_DATA.schedules.map(item => ({ ...item })),
    watchlist: [],
    scannedCatalog: [],
    currentScannedProduct:
      window.SWEET_LIMIT_DATA.productsCatalog.find(p => p.id === "prod-jasmine-tea") ||
      window.SWEET_LIMIT_DATA.productsCatalog[0],
    activeCategoryFilter: "all",
    activeTimeFilter: "week",
    trendPeriod: "week",
    selectedTrendIndex: 2
  };
}

let appState = createInitialAppState();

function persistState() {
  try {
    const payload = {
      user: appState.user,
      todayStats: appState.todayStats,
      historyItems: appState.historyItems,
      notifications: appState.notifications,
      schedules: appState.schedules,
      watchlist: appState.watchlist,
      scannedCatalog: appState.scannedCatalog
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {
    // Ignore storage quota or private-mode restrictions
  }
}

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;
    if (saved.user && typeof saved.user === "object") {
      appState.user = { ...appState.user, ...saved.user };
    }
    if (saved.todayStats && typeof saved.todayStats === "object") {
      appState.todayStats = { ...appState.todayStats, ...saved.todayStats };
    }
    if (Array.isArray(saved.historyItems)) appState.historyItems = saved.historyItems;
    if (Array.isArray(saved.notifications)) appState.notifications = saved.notifications;
    if (Array.isArray(saved.schedules)) appState.schedules = saved.schedules;
    if (Array.isArray(saved.watchlist)) appState.watchlist = saved.watchlist;
    if (Array.isArray(saved.scannedCatalog)) appState.scannedCatalog = saved.scannedCatalog;
    appState.todayStats.target = appState.user.dailyTarget || appState.todayStats.target || 30.0;
  } catch (_) {
    // Corrupted JSON falls back cleanly to initial state
  }
}

function findProductById(prodId) {
  const staticList = window.SWEET_LIMIT_DATA?.productsCatalog || [];
  const barcodeList = Object.values(window.SWEET_LIMIT_DATA?.barcodeDatabase || {});
  const dynamicList = Array.isArray(appState.scannedCatalog) ? appState.scannedCatalog : [];
  return [...dynamicList, ...staticList, ...barcodeList].find(p => p.id === prodId) || null;
}

function registerScannedProduct(prod) {
  if (!prod || !prod.id) return;
  if (!Array.isArray(appState.scannedCatalog)) appState.scannedCatalog = [];
  const existingIdx = appState.scannedCatalog.findIndex(p => p.id === prod.id);
  if (existingIdx >= 0) appState.scannedCatalog[existingIdx] = prod;
  else appState.scannedCatalog.unshift(prod);
  if (appState.scannedCatalog.length > 30) appState.scannedCatalog.pop();
  persistState();
}

function renderAllScreens() {
  recomputeTodayConsumed();
  updateScanResultUI(appState.currentScannedProduct);
  loadProductAnalysisScreen(appState.currentScannedProduct);
  renderHomeDashboard();
  renderHistoryScreen();
  renderTrendsScreen();
  renderNotificationsScreen();
  renderProfileScreen();
  updateCalculatorSimulation();
}

function resetDemoData() {
  openAppDialog({
    title: "Reset Data Prototipe",
    body: "Semua catatan manual, perubahan target, jadwal pengingat, dan daftar pantauan akan dikembalikan ke data awal.",
    confirmLabel: "Reset Sekarang",
    onConfirm: () => {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      const activeScreen = appState.activeScreen;
      appState = createInitialAppState();
      appState.activeScreen = activeScreen;
      renderAllScreens();
      showToast("Data prototipe dikembalikan ke kondisi awal.");
    }
  });
}

function getLiveWeeklyTrend() {
  const baselineToday = window.SWEET_LIMIT_DATA.todayStats.consumed || 20.5;
  const currentToday = recomputeTodayConsumed();
  const delta = Number((currentToday - baselineToday).toFixed(1));
  return appState.weeklyTrend.map((d, idx, arr) => {
    if (idx === arr.length - 1 && Math.abs(delta) > 0.01) {
      return {
        ...d,
        sugar: Number(Math.max(0, d.sugar + delta).toFixed(1))
      };
    }
    return { ...d };
  });
}

let lastFocusedElement = null;
let activeDialogConfirmHandler = null;

function showToast(message, variant = "success") {
  const container = document.getElementById("appToastContainer");
  if (!container) return;

  // Keep toast feedback crisp and non-stacking so it never covers controls
  container.innerHTML = "";

  const toast = document.createElement("div");
  toast.className = `app-toast ${variant === "warning" ? "toast-warning" : (variant === "danger" ? "toast-danger" : "")}`;
  const span = document.createElement("span");
  span.textContent = message;
  toast.appendChild(span);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.2s ease";
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function openModalElement(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.classList.add("active");
  const focusable = modal.querySelector("input, select, textarea, button:not([style*='display: none'])");
  if (focusable) focusable.focus();
}

function closeModalElement(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("active");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function openAppDialog({ title = "Informasi", body = "", confirmLabel = "", onConfirm = null } = {}) {
  const titleEl = document.getElementById("appDialogTitle");
  const bodyEl = document.getElementById("appDialogBody");
  const cancelBtn = document.getElementById("appDialogCancelBtn");
  const confirmBtn = document.getElementById("appDialogConfirmBtn");

  if (titleEl) titleEl.innerText = title;
  if (bodyEl) bodyEl.innerText = body;
  activeDialogConfirmHandler = typeof onConfirm === "function" ? onConfirm : null;

  if (confirmBtn && cancelBtn) {
    if (confirmLabel && activeDialogConfirmHandler) {
      confirmBtn.innerText = confirmLabel;
      confirmBtn.style.display = "flex";
      cancelBtn.innerText = "Batal";
      confirmBtn.onclick = () => {
        const cb = activeDialogConfirmHandler;
        closeAppDialog();
        if (cb) cb();
      };
    } else {
      confirmBtn.style.display = "none";
      cancelBtn.innerText = "Tutup";
      confirmBtn.onclick = null;
    }
  }

  openModalElement("appDialogModal");
}

function closeAppDialog() {
  activeDialogConfirmHandler = null;
  closeModalElement("appDialogModal");
}

function setFormError(errorId, message, inputIds = []) {
  const errEl = document.getElementById(errorId);
  if (errEl) {
    errEl.innerText = message || "";
    errEl.classList.toggle("visible", Boolean(message));
  }
  inputIds.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  });
}

function recomputeTodayConsumed() {
  const sum = appState.historyItems
    .filter(item => item.dayGroup === "Hari Ini")
    .reduce((acc, item) => acc + Number(item.sugar || 0), 0);
  appState.todayStats.consumed = Number(sum.toFixed(1));
  return appState.todayStats.consumed;
}

function updateHomeNotifDot() {
  const dot = document.getElementById("homeNotifDot");
  if (!dot) return;
  const hasUnread = appState.notifications.some(n => !n.read);
  dot.style.display = hasUnread ? "block" : "none";
}

// ============================================================
// 1. ROUTING & SCREEN NAVIGATION
// ============================================================
function navigateTo(screenId) {
  if (appState.activeScreen && appState.activeScreen !== screenId) {
    appState.previousScreen = appState.activeScreen;
  }

  const screens = document.querySelectorAll('.screen-view');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    appState.activeScreen = screenId;

    // Reset scroll of viewport
    const wrapper = document.getElementById('screensWrapper');
    if (wrapper) wrapper.scrollTop = 0;

    // Sync select dropdown in toolbar
    const select = document.getElementById('screenSelect');
    if (select && select.value !== screenId) {
      select.value = screenId;
    }

    // Manage bottom navigation bar visibility
    const bottomNav = document.getElementById('bottomNav');
    const immersiveScreens = ['screen-splash', 'screen-onboarding', 'screen-auth', 'screen-limit-settings', 'screen-smartscan', 'screen-product-analysis'];
    if (bottomNav) {
      if (immersiveScreens.includes(screenId)) {
        bottomNav.style.display = 'none';
      } else {
        bottomNav.style.display = 'grid';
      }
    }

    // Sync bottom navigation active icon
    updateBottomNavActive(screenId);

    // Trigger screen-specific initializers & camera lifecycle
    if (screenId !== 'screen-smartscan') {
      stopSmartScanCamera();
    } else {
      onEnterSmartScanScreen();
    }
    if (screenId === 'screen-home') renderHomeDashboard();
    if (screenId === 'screen-history') renderHistoryScreen();
    if (screenId === 'screen-trends') renderTrendsScreen();
    if (screenId === 'screen-notifications') renderNotificationsScreen();
    if (screenId === 'screen-profile') renderProfileScreen();
    if (screenId === 'screen-calculator') updateCalculatorSimulation();
    if (screenId === 'screen-limit-settings') syncLimitSettingsUI();
    if (screenId === 'screen-product-analysis') loadProductAnalysisScreen(appState.currentScannedProduct);
  }
}

function updateBottomNavActive(screenId) {
  const navItems = document.querySelectorAll('.nav5-item');
  navItems.forEach(item => item.classList.remove('active'));

  if (screenId === 'screen-home') {
    const el = document.getElementById('navHome');
    if (el) el.classList.add('active');
  } else if (screenId === 'screen-smartscan') {
    const el = document.getElementById('navScan');
    if (el) el.classList.add('active');
  } else if (screenId === 'screen-calculator') {
    const el = document.getElementById('navCalc');
    if (el) el.classList.add('active');
  } else if (screenId === 'screen-history' || screenId === 'screen-trends') {
    const el = document.getElementById('navHistory');
    if (el) el.classList.add('active');
  }
}

// ============================================================
// 3. ONBOARDING 3-SLIDE CAROUSEL & AUTH ACTIONS
// ============================================================
const ONBOARDING_SLIDES = [
  {
    badge: "SmartScan OCR",
    meta: "Kemasan Indonesia",
    cardTitle: "Informasi Nilai Gizi",
    cardSub: "Gula Total: 18.0 g",
    progress: 60,
    status: "Status Gizi Aman",
    foot: "Deteksi Cepat",
    note: "Mendukung standar label gizi BPOM RI",
    heading: "Pindai Label Kemasan Instan",
    desc: "Arahkan kamera ke tabel informasi nilai gizi. SmartScan membantu membaca kadar gula tanpa hitung manual."
  },
  {
    badge: "Target Personal",
    meta: "Kemenkes & WHO",
    cardTitle: "Batas Harian Personal",
    cardSub: "Rekomendasi: 30.0 g (~2.5 sdm)",
    progress: 75,
    status: "Disesuaikan IMT & Aktivitas",
    foot: "Kalkulasi Otomatis",
    note: "Mengacu pada batas gula Kemenkes RI (maks. 50g/hari)",
    heading: "Batas Gula Sesuai Tubuh Anda",
    desc: "Hitung kuota gula harian berdasarkan usia, IMT, aktivitas fisik, dan fokus pencegahan diabetes Anda."
  },
  {
    badge: "Riwayat & Tren",
    meta: "Evaluasi Mingguan",
    cardTitle: "Akumulasi 7 Hari Terakhir",
    cardSub: "Rata-rata: 20.6 g / hari",
    progress: 86,
    status: "6 dari 7 Hari Aman",
    foot: "Grafik Interaktif",
    note: "Pantau lonjakan gula harian dan pola minuman kemasan",
    heading: "Pantau Pola Gula Harian",
    desc: "Catat konsumsi, simulasi porsi minuman manis sebelum minum, dan evaluasi tren gula mingguan Anda."
  }
];

let currentOnboardingSlide = 0;

function goToOnboardingSlide(index) {
  currentOnboardingSlide = Math.max(0, Math.min(ONBOARDING_SLIDES.length - 1, index));
  const slide = ONBOARDING_SLIDES[currentOnboardingSlide];

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
  };

  setText('onbSlideBadge', slide.badge);
  setText('onbSlideMeta', slide.meta);
  setText('onbCardTitle', slide.cardTitle);
  setText('onbCardSub', slide.cardSub);
  setText('onbCardFoot', slide.foot);
  setText('onbHeading', slide.heading);
  setText('onbDesc', slide.desc);

  const prog = document.getElementById('onbCardProgress');
  if (prog) prog.style.width = `${slide.progress}%`;
  const statusEl = document.getElementById('onbCardStatus');
  if (statusEl) {
    statusEl.innerHTML = `<span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary);"></span> ${slide.status}`;
  }
  const noteSpan = document.querySelector('#onbSlideNote span');
  if (noteSpan) noteSpan.innerText = slide.note;

  ONBOARDING_SLIDES.forEach((_, idx) => {
    const dot = document.getElementById(`onbDot${idx}`);
    if (dot) {
      const isAct = idx === currentOnboardingSlide;
      dot.classList.toggle('active', isAct);
      dot.setAttribute('aria-selected', isAct ? 'true' : 'false');
    }
  });

  const nextBtn = document.getElementById('onbNextBtn');
  if (nextBtn) {
    nextBtn.innerText =
      currentOnboardingSlide < ONBOARDING_SLIDES.length - 1
        ? `Lanjut (${currentOnboardingSlide + 1}/${ONBOARDING_SLIDES.length})`
        : 'Mulai Masuk';
  }
}

function nextOnboardingSlide() {
  if (currentOnboardingSlide < ONBOARDING_SLIDES.length - 1) {
    goToOnboardingSlide(currentOnboardingSlide + 1);
  } else {
    navigateTo('screen-auth');
  }
}

function switchAuthTab(type) {
  appState.authMode = type;
  const tabMasuk = document.getElementById('tabMasuk');
  const tabDaftar = document.getElementById('tabDaftar');
  const titleEl = document.getElementById('authTitle');
  const subEl = document.getElementById('authSubtitle');
  const nameGroup = document.getElementById('authNameGroup');
  const submitText = document.getElementById('authSubmitText');

  if (type === 'login') {
    if (tabMasuk) tabMasuk.classList.add('active');
    if (tabDaftar) tabDaftar.classList.remove('active');
    if (titleEl) titleEl.innerText = 'Masuk ke SweetLimits';
    if (subEl) subEl.innerText = 'Lanjutkan pemantauan asupan gula harian Anda.';
    if (nameGroup) nameGroup.style.display = 'none';
    if (submitText) submitText.innerText = 'Masuk ke SweetLimits';
  } else {
    if (tabDaftar) tabDaftar.classList.add('active');
    if (tabMasuk) tabMasuk.classList.remove('active');
    if (titleEl) titleEl.innerText = 'Buat Akun SweetLimits';
    if (subEl) subEl.innerText = 'Mulai pantau asupan gula harian sesuai batas rekomendasi Kemenkes RI.';
    if (nameGroup) nameGroup.style.display = 'block';
    if (submitText) submitText.innerText = 'Daftar & Atur Batas Gula';
  }
}

function togglePasswordVisibility() {
  const input = document.getElementById('authPassword');
  if (input) {
    input.type = input.type === 'password' ? 'text' : 'password';
  }
}


function navigateBackFromLimitSettings() {
  if (appState.previousScreen && !['screen-auth', 'screen-splash', 'screen-onboarding'].includes(appState.previousScreen)) {
    navigateTo(appState.previousScreen);
  } else {
    navigateTo('screen-home');
  }
}

function savePersonalLimitAndGoHome() {
  const ageVal = parseFloat(document.getElementById('inputAge')?.value);
  const weightVal = parseFloat(document.getElementById('inputWeight')?.value);
  const heightVal = parseFloat(document.getElementById('inputHeight')?.value);

  if (Number.isNaN(ageVal) || ageVal < 10 || ageVal > 120) {
    setFormError('limitFormError', 'Masukkan usia yang valid antara 10 hingga 120 tahun.', ['inputAge']);
    return;
  }
  if (Number.isNaN(weightVal) || weightVal < 25 || weightVal > 250) {
    setFormError('limitFormError', 'Masukkan berat badan yang valid antara 25 hingga 250 kg.', ['inputWeight']);
    return;
  }
  if (Number.isNaN(heightVal) || heightVal < 100 || heightVal > 230) {
    setFormError('limitFormError', 'Masukkan tinggi badan yang valid antara 100 hingga 230 cm.', ['inputHeight']);
    return;
  }
  setFormError('limitFormError', '', ['inputAge', 'inputWeight', 'inputHeight']);

  appState.user.age = ageVal;
  appState.user.weight = weightVal;
  appState.user.height = heightVal;

  const limit = appState.user.calculatedLimit || 30.0;
  appState.user.dailyTarget = limit;
  appState.todayStats.target = limit;

  // Sync health focus title tag
  const focus = appState.user.healthFocus || 'diabetes_prevention';
  const focusTitles = {
    'diabetes_prevention': 'Pencegahan Diabetes',
    'pradiabetes': 'Target Khusus Pradiabetes',
    'low_calorie': 'Diet Rendah Kalori',
    'general_fitness': 'Umum & Kebugaran'
  };
  appState.user.title = focusTitles[focus] || 'Pola Sehat Rendah Gula';

  renderAllScreens();
  persistState();
  showToast(`Target batas gula harian diperbarui menjadi ${formatSugar(limit)}.`);
  navigateTo('screen-home');
}

function handleSocialAuth(provider) {
  const label = provider === 'apple' ? 'Apple ID' : 'Google';
  renderHomeDashboard();
  showToast(`Masuk dengan ${label} berhasil.`);
  navigateTo('screen-home');
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = (document.getElementById('authEmail')?.value || '').trim();
  const password = document.getElementById('authPassword')?.value || '';
  const fullName = (document.getElementById('authFullName')?.value || '').trim();

  setFormError('authFormError', '', ['authFullName', 'authEmail', 'authPassword']);

  if (appState.authMode === 'register' && fullName.length < 2) {
    setFormError('authFormError', 'Masukkan nama lengkap minimal 2 karakter.', ['authFullName']);
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFormError('authFormError', 'Masukkan alamat email yang valid.', ['authEmail']);
    return;
  }
  if (password.length < 6) {
    setFormError('authFormError', 'Kata sandi harus terdiri dari minimal 6 karakter.', ['authPassword']);
    return;
  }

  if (appState.authMode === 'register') {
    appState.user.name = fullName;
    persistState();
    showToast(`Akun ${fullName} dibuat. Lanjutkan atur target gula harian.`);
    navigateTo('screen-limit-settings');
    return;
  }

  renderHomeDashboard();
  showToast('Berhasil masuk ke SweetLimits.');
  navigateTo('screen-home');
}

function handleLogout() {
  openAppDialog({
    title: 'Keluar dari Akun',
    body: 'Apakah Anda yakin ingin keluar dari sesi SweetLimits saat ini?',
    confirmLabel: 'Keluar',
    onConfirm: () => {
      showToast('Anda telah keluar dari akun.');
      navigateTo('screen-auth');
    }
  });
}

// ============================================================
// 4. PERSONAL SUGAR LIMIT ALGORITHM
// ============================================================
function selectGender(gender) {
  appState.user.gender = gender;
  const btnMale = document.getElementById('btnGenderMale');
  const btnFemale = document.getElementById('btnGenderFemale');
  if (gender === 'pria') {
    if (btnMale) { btnMale.classList.add('active'); btnMale.setAttribute('aria-pressed', 'true'); }
    if (btnFemale) { btnFemale.classList.remove('active'); btnFemale.setAttribute('aria-pressed', 'false'); }
  } else {
    if (btnFemale) { btnFemale.classList.add('active'); btnFemale.setAttribute('aria-pressed', 'true'); }
    if (btnMale) { btnMale.classList.remove('active'); btnMale.setAttribute('aria-pressed', 'false'); }
  }
  calculatePersonalLimit();
}

function selectActivity(level) {
  appState.user.activityLevel = level;
  ['sedentari', 'ringan', 'sedang', 'aktif'].forEach(act => {
    const el = document.getElementById(`act-${act}`);
    if (el) {
      const isSelected = act === level;
      el.classList.toggle('active', isSelected);
      el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    }
  });
  calculatePersonalLimit();
}

function selectHealthFocus(focusId) {
  appState.user.healthFocus = focusId;
  const focuses = ['diabetes_prevention', 'pradiabetes', 'low_calorie', 'general_fitness'];
  focuses.forEach(f => {
    const el = document.getElementById(`focus-${f}`);
    if (el) {
      if (f === focusId) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    }
  });
  calculatePersonalLimit();
}

function syncLimitSettingsUI() {
  const user = appState.user;
  const ageEl = document.getElementById('inputAge');
  if (ageEl && user.age) ageEl.value = user.age;
  const weightEl = document.getElementById('inputWeight');
  if (weightEl && user.weight) weightEl.value = user.weight;
  const heightEl = document.getElementById('inputHeight');
  if (heightEl && user.height) heightEl.value = user.height;

  selectGender(user.gender || 'pria');
  selectActivity(user.activityLevel || 'sedang');
  selectHealthFocus(user.healthFocus || 'diabetes_prevention');
}

function calculatePersonalLimit() {
  const age = parseFloat(document.getElementById('inputAge')?.value) || 28;
  const weight = parseFloat(document.getElementById('inputWeight')?.value) || 64;
  const height = parseFloat(document.getElementById('inputHeight')?.value) || 172;

  // Calculate BMI = kg / (m^2)
  const heightM = height / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  const bmiBadge = document.getElementById('bmiBadge');
  const bmiVal = Number(bmi);
  let bmiCategory = "Normal";
  if (bmiVal < 18.5) bmiCategory = "Kurang";
  else if (bmiVal >= 23 && bmiVal < 25) bmiCategory = "Batas Atas Normal";
  else if (bmiVal >= 25) bmiCategory = "Kelebihan Berat";

  if (bmiBadge) {
    bmiBadge.innerText = `${bmi} (${bmiCategory})`;
  }

  // Sugar Calculation based on Kemenkes / WHO
  let baseLimit = 30.0;
  if (appState.user.gender === 'wanita') baseLimit -= 2.0;
  if (appState.user.activityLevel === 'aktif') baseLimit += 4.0;
  if (appState.user.activityLevel === 'sedentari') baseLimit -= 3.0;
  if (bmi >= 25) baseLimit -= 3.0;

  // Health focus adjustment
  const focus = appState.user.healthFocus || 'diabetes_prevention';
  if (focus === 'pradiabetes') {
    baseLimit -= 5.0; // Stricter threshold for prediabetes
  } else if (focus === 'low_calorie') {
    baseLimit -= 4.0; // Lower target for low calorie diet
  } else if (focus === 'general_fitness') {
    baseLimit += 2.0; // General fitness & active lifestyle
  }

  baseLimit = Math.max(18.0, Math.min(45.0, baseLimit));

  const numEl = document.getElementById('suggestedLimitNum');
  const personalLimitDisplay = document.getElementById('personalLimitDisplay');
  const spoonsEl = document.getElementById('suggestedSpoons');
  const personalLimitSpoons = document.getElementById('personalLimitSpoons');

  if (numEl) numEl.innerText = baseLimit.toFixed(1);
  if (personalLimitDisplay) personalLimitDisplay.innerText = baseLimit.toFixed(1);

  const spoons = (baseLimit / 12).toFixed(1);
  if (spoonsEl) spoonsEl.innerText = `~${spoons} sendok makan gula pasir`;
  if (personalLimitSpoons) personalLimitSpoons.innerText = `~${spoons} sdm gula`;

  appState.user.calculatedLimit = baseLimit;
}

// ============================================================
// 5. HOME DASHBOARD RENDERING & HISTORY CRUD HELPERS
// ============================================================
function inspectHistoryItem(itemId) {
  const item = appState.historyItems.find(entry => entry.id === itemId);
  if (!item) return;

  const target = appState.todayStats.target || 30.0;
  const pct = Math.round((item.sugar / target) * 100);
  const sdt = (item.sugar / 4).toFixed(1);
  const sdm = (item.sugar / 12).toFixed(1);
  const catNames = { minuman: 'Minuman Manis', camilan: 'Camilan & Kue', bumbu: 'Bumbu & Saus' };
  const catLabel = catNames[item.category] || item.category || 'Konsumsi';

  openAppDialog({
    title: item.name,
    body: `${catLabel} • ${item.serving} • ${item.dayGroup}, ${item.time}.\n\nKadar Gula: ${item.sugar.toFixed(1)} g (≈ ${sdt} sdt / ${sdm} sdm)\nKontribusi ke target harian (${target.toFixed(1)} g): ${pct}%\nTingkat gula: ${item.level}`
  });
}

function deleteHistoryItem(itemId) {
  const item = appState.historyItems.find(entry => entry.id === itemId);
  if (!item) return;

  openAppDialog({
    title: 'Hapus Catatan Konsumsi',
    body: `Hapus "${item.name}" (${formatSugar(item.sugar)}) dari riwayat ${item.dayGroup.toLowerCase()}?`,
    confirmLabel: 'Hapus',
    onConfirm: () => {
      appState.historyItems = appState.historyItems.filter(entry => entry.id !== itemId);
      persistState();
      renderAllScreens();
      showToast(`"${item.name}" dihapus dari riwayat.`);
    }
  });
}
function renderHomeDashboard() {
  const consumed = recomputeTodayConsumed();
  const target = appState.todayStats.target || 30.0;
  const rawPercent = Math.round((consumed / target) * 100);
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));

  // Text values (respects global measuring unit)
  const consumedEl = document.getElementById('sugarConsumedVal');
  const consumedUnitEl = document.getElementById('sugarConsumedUnit');
  const targetEl = document.getElementById('sugarTargetVal');
  const percentEl = document.getElementById('sugarPercentVal');
  const statusBadge = document.getElementById('sugarStatusBadge');

  if (consumedEl) consumedEl.innerText = formatSugarValue(consumed);
  if (consumedUnitEl) consumedUnitEl.innerText = getUnitShort();
  if (targetEl) targetEl.innerText = formatSugar(target);
  if (percentEl) percentEl.innerText = `${rawPercent}% Terpakai`;

  // Status Badge Logic
  if (statusBadge) {
    if (rawPercent < 75) {
      statusBadge.innerText = "Kondisi Aman";
      statusBadge.className = "pill-badge pill-success";
    } else if (rawPercent <= 100) {
      statusBadge.innerText = "Mendekati Batas";
      statusBadge.className = "pill-badge pill-warning";
    } else {
      statusBadge.innerText = "Melebihi Batas";
      statusBadge.className = "pill-badge pill-danger";
    }
  }

  // Circle Gauge SVG Stroke Dashoffset (r = 64 => circumference = 2 * PI * 64 = 402.12)
  const circleFill = document.getElementById('sugarCircleFill');
  if (circleFill) {
    const circumference = 2 * Math.PI * 64;
    const offset = circumference - (clampedPercent / 100) * circumference;
    circleFill.style.strokeDasharray = circumference.toFixed(1);
    circleFill.style.strokeDashoffset = offset.toFixed(1);
    circleFill.style.stroke = rawPercent > 100 ? 'var(--danger)' : (rawPercent >= 75 ? 'var(--warning)' : 'var(--primary)');
  }

  updateHomeNotifDot();

  // Render Today's Log (XSS-safe + global unit + empty state)
  const container = document.getElementById('homeRecentLogsContainer');
  if (container) {
    const todayLogs = appState.historyItems.filter(item => item.dayGroup === 'Hari Ini');
    if (todayLogs.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box" role="status">
          <div class="empty-state-title">Belum ada catatan konsumsi hari ini</div>
          <p class="empty-state-desc">Pindai label kemasan atau catat minuman/makanan Anda untuk memantau kuota gula harian.</p>
          <div class="empty-state-actions">
            <button type="button" class="btn-primary" onclick="navigateTo('screen-smartscan')">Pindai Label</button>
            <button type="button" class="btn-secondary" onclick="openManualLogModal()">Catat Manual</button>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = todayLogs.map(item => {
        const svgIcon = getProductSvgIcon(item.name, item.category);
        const badgeClass = item.level === 'Rendah' ? 'pill-success' : (item.level === 'Sedang' ? 'pill-warning' : 'pill-danger');
        const sugarColor = item.level === 'Tinggi' ? 'var(--danger)' : (item.level === 'Sedang' ? 'var(--warning)' : 'var(--text-main)');

        return `
          <div class="log-item-card">
            <button type="button" class="log-item-main" onclick="inspectHistoryItem('${escapeHtml(item.id)}')" aria-label="Lihat detail ${escapeHtml(item.name)}">
              <div class="log-item-left">
                <div class="log-icon-thumb">
                  ${svgIcon}
                </div>
                <div class="log-item-details">
                  <h3>${escapeHtml(item.name)}</h3>
                  <div class="log-item-meta">
                    <span>${escapeHtml(item.time)}</span>
                    <span>•</span>
                    <span class="pill-badge ${badgeClass}">${escapeHtml(item.level)}</span>
                  </div>
                </div>
              </div>
              <div class="log-sugar-amount">
                <span class="val" style="color: ${sugarColor};">${formatSugar(item.sugar)}</span>
                <span class="unit">gula</span>
              </div>
            </button>
            <button type="button" class="log-delete-btn" onclick="deleteHistoryItem('${escapeHtml(item.id)}')" aria-label="Hapus catatan ${escapeHtml(item.name)}" title="Hapus catatan">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        `;
      }).join('');
    }
  }
}

// ============================================================
// 6. SMARTSCAN REAL CAMERA, BARCODE/QR DECODER & BPOM OCR
// ============================================================
const smartScanState = {
  mode: 'barcode', // 'barcode' | 'bpom' | 'photo'
  stream: null,
  facingMode: 'environment',
  torchOn: false,
  detectTimer: null,
  barcodeDetector: null,
  zxingReader: null,
  isBusy: false,
  lastDetectedCode: '',
  lastDetectedAt: 0,
  capturedImageDataUrl: '',
  lastOcrParsed: null
};

const _loadedScripts = {};
function loadExternalScriptOnce(url) {
  if (_loadedScripts[url]) return _loadedScripts[url];
  _loadedScripts[url] = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${url}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      delete _loadedScripts[url];
      reject(new Error(`Gagal memuat modul ${url}`));
    };
    document.head.appendChild(script);
  });
  return _loadedScripts[url];
}

function buildNormalizedProduct(raw) {
  const sugar = Math.max(0, Number(Number(raw.sugarPerServing || 0).toFixed(1)));
  const target = appState.todayStats.target || 30.0;
  const pct = Math.round((sugar / target) * 100);
  const grade = sugar === 0 ? 'BEBAS GULA' : (pct > 100 ? 'OVER LIMIT' : (sugar > 20 ? 'TINGGI GULA' : (sugar > 10 ? 'SEDANG' : 'RENDAH GULA')));
  const gradeColor = sugar > 20 || pct > 100 ? '#B91C1C' : (sugar > 10 ? '#B45309' : '#047857');
  const gradeBg = sugar > 20 || pct > 100 ? '#FEF2F2' : (sugar > 10 ? '#FFFBEB' : '#ECFDF5');

  const defaultAlts = sugar > 10
    ? [
        { name: 'Air Mineral / Teh Tawar Dingin', desc: 'Tanpa pemanis tambahan sama sekali', sugar: '0g Gula', tag: 'Pilihan Terbaik' },
        { name: 'Versi Less Sugar / Tanpa Gula', desc: 'Cek label BPOM dengan gula ≤ 5g per sajian', sugar: '≤ 5g Gula', tag: 'Lebih Aman' }
      ]
    : [
        { name: 'Tetap Jaga Porsi Harian', desc: 'Kadar gula produk ini tergolong rendah untuk 1 sajian', sugar: `${sugar.toFixed(1)}g Gula`, tag: 'Aman' }
      ];

  return {
    id: raw.id || `scan-${Date.now()}`,
    barcode: raw.barcode || '',
    bpomNumber: raw.bpomNumber || '',
    sourceLabel: raw.sourceLabel || 'Hasil Pindai Kamera',
    imageUrl: raw.imageUrl || '',
    name: raw.name || 'Produk Kemasan Terpindai',
    categoryName: raw.categoryName || 'Produk Kemasan BPOM',
    servingSize: raw.servingSize || '1 sajian',
    servingDetails: raw.servingDetails || raw.servingSize || '1 sajian',
    packaging: raw.packaging || 'Kemasan Siap Konsumsi',
    grade,
    gradeColor,
    gradeBg,
    sugarPerServing: sugar,
    calories: Math.max(0, Math.round(Number(raw.calories || 0))),
    sodium: Math.max(0, Math.round(Number(raw.sodium || 0))),
    sucrose: Number((raw.sucrose != null ? raw.sucrose : sugar * 0.85).toFixed(1)),
    naturalGlucose: Number((raw.naturalGlucose != null ? raw.naturalGlucose : sugar * 0.15).toFixed(1)),
    spoonEquiv: Number((sugar / 4).toFixed(1)),
    warningPercentage: pct,
    sugarIngredients: Array.isArray(raw.sugarIngredients) ? raw.sugarIngredients : [],
    sweeteners: Array.isArray(raw.sweeteners) ? raw.sweeteners : [],
    rawOcrText: raw.rawOcrText || '',
    alternatives: Array.isArray(raw.alternatives) && raw.alternatives.length ? raw.alternatives : defaultAlts
  };
}

function updateScanResultUI(prod) {
  if (!prod) return;
  appState.currentScannedProduct = prod;
  const target = appState.todayStats.target || 30.0;
  const pct = Math.round((prod.sugarPerServing / target) * 100);

  const ocrServing = document.getElementById('ocrTagServing');
  const ocrSugar = document.getElementById('ocrTagSugar');
  const prodName = document.getElementById('scanProductName');
  const sugarVal = document.getElementById('scanSugarValue');
  const percentText = document.getElementById('scanPercentageText');
  const servingText = document.getElementById('scanServingText');
  const sourceBadge = document.getElementById('scanSourceBadge');
  const ingStrip = document.getElementById('scanIngredientsStrip');
  const ingText = document.getElementById('scanIngredientsText');
  const editOcrBtn = document.getElementById('scanEditOcrBtn');

  if (ocrServing) {
    ocrServing.innerText = prod.bpomNumber
      ? `${prod.bpomNumber} • ${prod.servingSize}`
      : (prod.barcode ? `Barcode ${prod.barcode} • ${prod.servingSize}` : `Takaran Saji: ${prod.servingSize}`);
  }
  if (ocrSugar) {
    ocrSugar.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Terbaca Jelas: Gula Total ${escapeHtml(formatSugar(prod.sugarPerServing))}</span>`;
  }
  if (sourceBadge) {
    sourceBadge.innerText = prod.sourceLabel || 'Hasil Pindai Instan';
  }
  if (prodName) prodName.innerText = prod.name;
  if (sugarVal) {
    sugarVal.innerText = `${formatSugar(prod.sugarPerServing)} Gula`;
    sugarVal.className = `pill-badge ${prod.sugarPerServing > 20 ? 'pill-danger' : (prod.sugarPerServing > 10 ? 'pill-warning' : 'pill-success')}`;
  }
  if (percentText) percentText.innerText = `${pct}% dari batas harian (${formatSugar(target)})`;
  if (servingText) servingText.innerText = prod.servingDetails || prod.servingSize;

  const detectedAll = [
    ...(Array.isArray(prod.sugarIngredients) ? prod.sugarIngredients : []),
    ...(Array.isArray(prod.sweeteners) ? prod.sweeteners : [])
  ];
  if (ingStrip && ingText) {
    if (detectedAll.length > 0) {
      ingStrip.style.display = 'block';
      ingText.innerText = detectedAll.join(', ');
    } else {
      ingStrip.style.display = 'none';
      ingText.innerText = '';
    }
  }
  if (editOcrBtn) {
    const isOcr = Boolean(prod.rawOcrText || (prod.sourceLabel || '').includes('OCR') || (prod.sourceLabel || '').includes('Foto'));
    editOcrBtn.style.display = isOcr ? 'inline-flex' : 'none';
  }
}

function switchScanSample(productId) {
  const prod = window.SWEET_LIMIT_DATA.productsCatalog.find(p => p.id === productId);
  if (!prod) return;
  updateScanResultUI({ ...prod, sourceLabel: 'Katalog Referensi' });
}

function setScanLoading(active, title = 'Memproses Pemindaian...', sub = 'Membaca informasi produk kemasan') {
  const overlay = document.getElementById('scanLoadingOverlay');
  const titleEl = document.getElementById('scanLoadingTitle');
  const subEl = document.getElementById('scanLoadingSub');
  const shutterBtn = document.getElementById('scanShutterBtn');
  if (titleEl) titleEl.innerText = title;
  if (subEl) subEl.innerText = sub;
  if (overlay) overlay.classList.toggle('active', Boolean(active));
  if (shutterBtn) {
    shutterBtn.disabled = Boolean(active);
    if (active) shutterBtn.setAttribute('aria-busy', 'true');
    else shutterBtn.removeAttribute('aria-busy');
  }
}

function setCameraStatusUI(label, isLive = false, promptTitle = '', promptDesc = '') {
  const badge = document.getElementById('cameraStatusBadge');
  const prompt = document.getElementById('cameraStartPrompt');
  const pTitle = document.getElementById('cameraPromptTitle');
  const pDesc = document.getElementById('cameraPromptDesc');
  const laser = document.querySelector('.scanner-laser');

  if (badge) {
    badge.innerText = label;
    badge.classList.toggle('live', Boolean(isLive));
  }
  if (prompt) {
    const hidePrompt = Boolean(isLive) || smartScanState.mode === 'photo';
    prompt.classList.toggle('hidden', hidePrompt);
  }
  if (pTitle && promptTitle) pTitle.innerText = promptTitle;
  if (pDesc && promptDesc) pDesc.innerText = promptDesc;
  if (laser) {
    laser.classList.toggle('scanning-live', Boolean(isLive) && smartScanState.mode === 'barcode');
  }
}

function showCapturedPhotoPreview(dataUrl) {
  smartScanState.capturedImageDataUrl = dataUrl || '';
  const img = document.getElementById('smartScanPreviewImg');
  const previewBar = document.getElementById('scanPhotoPreviewBar');
  const emptyPrompt = document.getElementById('scanPhotoEmptyPrompt');
  const drawer = document.getElementById('scanPhotoDrawer');
  if (img) {
    if (dataUrl) {
      img.src = dataUrl;
      img.classList.add('visible');
    } else {
      img.removeAttribute('src');
      img.classList.remove('visible');
    }
  }
  if (emptyPrompt) {
    emptyPrompt.style.display = dataUrl ? 'none' : 'block';
  }
  if (drawer) {
    drawer.classList.toggle('compact', Boolean(dataUrl));
  }
  if (previewBar) {
    previewBar.style.display = dataUrl ? 'flex' : 'none';
  }
}

function clearCapturedPhotoPreview() {
  showCapturedPhotoPreview('');
  smartScanState.lastOcrParsed = null;
  if (smartScanState.mode === 'photo') {
    setCameraStatusUI('Mode Foto / Galeri', false);
  }
  showToast('Pratinjau foto dibersihkan. Silakan ambil foto atau impor gambar baru.');
}

function setSmartScanMode(mode) {
  smartScanState.mode = mode;
  const map = {
    barcode: 'scanModeBarcode',
    bpom: 'scanModeBpom',
    photo: 'scanModePhoto'
  };
  Object.entries(map).forEach(([key, id]) => {
    const btn = document.getElementById(id);
    if (btn) {
      const active = key === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    }
  });

  const photoDrawer = document.getElementById('scanPhotoDrawer');
  const guide = document.getElementById('scanGuideText');
  if (photoDrawer) {
    photoDrawer.style.display = mode === 'photo' ? 'block' : 'none';
  }
  if (guide) {
    if (mode === 'barcode') {
      guide.innerHTML = 'Arahkan kamera belakang ke <strong>barcode kemasan</strong> atau kode QR BPOM';
    } else if (mode === 'bpom') {
      guide.innerHTML = 'Arahkan kamera ke tabel <strong>Informasi Nilai Gizi</strong> atau <strong>Komposisi</strong>, lalu tekan pindai';
    } else {
      guide.innerHTML = 'Capture atau impor foto <strong>tabel nutrisi &amp; bahan gula</strong> kemasan';
    }
  }

  if (mode === 'photo') {
    stopSmartScanCamera();
    setCameraStatusUI(smartScanState.capturedImageDataUrl ? 'Foto Dimuat • Siap Analisis' : 'Mode Foto / Galeri', false);
  } else {
    showCapturedPhotoPreview('');
    const isLive = Boolean(smartScanState.stream);
    setCameraStatusUI(
      isLive ? (mode === 'barcode' ? 'Memindai Barcode...' : 'Kamera Aktif • Siap OCR') : 'Kamera Siap',
      isLive
    );
    if (isLive) {
      if (mode === 'barcode') startLiveBarcodeLoop();
      else stopLiveBarcodeLoop();
    }
  }
}

function onEnterSmartScanScreen() {
  updateScanResultUI(appState.currentScannedProduct);
  if (smartScanState.mode === 'photo') return;

  const isLocalOrHttps = window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setCameraStatusUI(
      'Mode Foto / Galeri',
      false,
      'Kamera Langsung Memerlukan HTTPS',
      'Browser membatasi live kamera pada halaman non-HTTPS. Gunakan tab Foto / Galeri untuk memotret tabel nutrisi langsung dari kamera HP atau impor dari galeri.'
    );
    return;
  }

  if (!isLocalOrHttps) {
    setCameraStatusUI(
      'Buka via HTTPS',
      false,
      'Aktifkan via HTTPS atau Foto Langsung',
      'Untuk live preview kamera smartphone, buka aplikasi lewat HTTPS (GitHub Pages / localhost). Anda tetap bisa memotret atau impor foto tabel nutrisi sekarang.'
    );
    return;
  }

  // Show clean ready state; if camera permission already granted, start automatically
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'camera' }).then(res => {
      if (res.state === 'granted' && appState.activeScreen === 'screen-smartscan' && smartScanState.mode !== 'photo') {
        startSmartScanCamera();
      } else {
        setCameraStatusUI('Kamera Siap', false);
      }
    }).catch(() => {
      setCameraStatusUI('Kamera Siap', false);
    });
  } else {
    setCameraStatusUI('Kamera Siap', false);
  }
}

async function startSmartScanCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setCameraStatusUI(
      'Kamera Tidak Tersedia',
      false,
      'Akses Kamera Langsung Tidak Tersedia',
      'Perangkat atau konteks browser ini tidak mendukung live stream kamera. Gunakan tombol Foto / Galeri (kamera bawaan HP) atau input Kode Barcode.'
    );
    showToast('Gunakan tombol Foto / Galeri untuk memotret kemasan dengan kamera HP.', 'warning');
    return;
  }

  stopSmartScanCamera();
  setCameraStatusUI('Meminta Izin Kamera...', false);

  try {
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: smartScanState.facingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
    } catch (_) {
      // Fallback to any available webcam / camera
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }

    smartScanState.stream = stream;
    const video = document.getElementById('smartScanVideo');
    if (video) {
      video.srcObject = stream;
      await video.play();
      video.classList.add('streaming');
    }

    const facingLabel = smartScanState.facingMode === 'environment' ? 'Belakang' : 'Depan';
    setCameraStatusUI(
      smartScanState.mode === 'barcode' ? `Kamera ${facingLabel} • Pindai Barcode` : `Kamera ${facingLabel} • Siap OCR`,
      true
    );
    showToast(`Kamera ${facingLabel.toLowerCase()} aktif. Arahkan ke barcode atau label gizi BPOM.`);

    if (smartScanState.mode === 'barcode') {
      startLiveBarcodeLoop();
    }
  } catch (err) {
    const denied = err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
    const notFound = err && (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError');
    const title = denied
      ? 'Izin Kamera Ditolak'
      : (notFound ? 'Kamera Tidak Ditemukan' : 'Gagal Mengakses Kamera');
    const desc = denied
      ? 'Aktifkan izin kamera pada pengaturan browser Anda, lalu ketuk Aktifkan Kamera lagi — atau gunakan tombol Foto / Galeri.'
      : (notFound
          ? 'Perangkat ini tidak memiliki kamera aktif. Gunakan tombol Foto / Galeri atau masukkan Kode Barcode manual.'
          : 'Pastikan aplikasi dibuka lewat HTTPS atau tidak sedang dipakai aplikasi kamera lain. Anda juga bisa pakai Foto / Galeri.');
    setCameraStatusUI('Kamera Nonaktif', false, title, desc);
    showToast(title, 'warning');
  }
}

function stopSmartScanCamera() {
  stopLiveBarcodeLoop();
  smartScanState.torchOn = false;
  const flashBtn = document.getElementById('scanFlashBtn');
  if (flashBtn) flashBtn.setAttribute('aria-pressed', 'false');

  if (smartScanState.stream) {
    smartScanState.stream.getTracks().forEach(track => {
      try { track.stop(); } catch (_) {}
    });
    smartScanState.stream = null;
  }
  const video = document.getElementById('smartScanVideo');
  if (video) {
    video.pause();
    video.srcObject = null;
    video.classList.remove('streaming');
  }
}

async function switchCameraFacing() {
  smartScanState.facingMode = smartScanState.facingMode === 'environment' ? 'user' : 'environment';
  if (smartScanState.stream) {
    await startSmartScanCamera();
  } else {
    showToast(`Preferensi kamera diubah ke kamera ${smartScanState.facingMode === 'environment' ? 'belakang' : 'depan'}.`);
  }
}

async function toggleFlashlight() {
  const flashBtn = document.getElementById('scanFlashBtn');
  const nextState = !smartScanState.torchOn;

  if (smartScanState.stream) {
    const track = smartScanState.stream.getVideoTracks()[0];
    if (track && typeof track.getCapabilities === 'function') {
      const caps = track.getCapabilities();
      if (caps && caps.torch) {
        try {
          await track.applyConstraints({ advanced: [{ torch: nextState }] });
          smartScanState.torchOn = nextState;
          if (flashBtn) flashBtn.setAttribute('aria-pressed', nextState ? 'true' : 'false');
          showToast(nextState ? 'Lampu kilat kamera dinyalakan.' : 'Lampu kilat kamera dimatikan.');
          return;
        } catch (_) {}
      }
    }
    showToast('Lampu kilat (torch) tidak didukung pada lensa/browser ini.', 'warning');
    return;
  }

  // Fallback brightness boost when camera stream is not active
  const vf = document.getElementById('cameraViewfinder');
  if (vf) {
    smartScanState.torchOn = nextState;
    vf.style.filter = nextState ? 'brightness(1.22)' : 'none';
    if (flashBtn) flashBtn.setAttribute('aria-pressed', nextState ? 'true' : 'false');
  }
}

function stopLiveBarcodeLoop() {
  if (smartScanState.detectTimer) {
    clearInterval(smartScanState.detectTimer);
    smartScanState.detectTimer = null;
  }
}

async function ensureBarcodeDetector() {
  if ('BarcodeDetector' in window) {
    if (!smartScanState.barcodeDetector) {
      const supported = typeof window.BarcodeDetector.getSupportedFormats === 'function'
        ? await window.BarcodeDetector.getSupportedFormats()
        : ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'];
      const wanted = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'qr_code'].filter(f => supported.includes(f));
      smartScanState.barcodeDetector = new window.BarcodeDetector({ formats: wanted.length ? wanted : supported });
    }
    return { type: 'native', detector: smartScanState.barcodeDetector };
  }

  // Fallback: lazy-load ZXing browser library for iOS Safari / Firefox
  try {
    await loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js');
    if (window.ZXing && !smartScanState.zxingReader) {
      smartScanState.zxingReader = new window.ZXing.BrowserMultiFormatReader();
    }
    if (smartScanState.zxingReader) {
      return { type: 'zxing', detector: smartScanState.zxingReader };
    }
  } catch (_) {}
  return null;
}

async function decodeBarcodeFromSource(sourceEl) {
  const engine = await ensureBarcodeDetector();
  if (!engine) return null;

  try {
    if (engine.type === 'native') {
      const results = await engine.detector.detect(sourceEl);
      if (results && results.length > 0 && results[0].rawValue) {
        return { code: results[0].rawValue.trim(), format: results[0].format || 'barcode' };
      }
      return null;
    }

    if (engine.type === 'zxing') {
      const canvas = document.getElementById('smartScanCanvas');
      if (!canvas) return null;
      const w = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width;
      const h = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height;
      if (!w || !h) return null;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(sourceEl, 0, 0, w, h);
      const img = new Image();
      img.src = canvas.toDataURL('image/png');
      await new Promise(res => { img.onload = res; img.onerror = res; });
      const result = await engine.detector.decodeFromImageElement(img);
      if (result && typeof result.getText === 'function') {
        return { code: result.getText().trim(), format: 'zxing' };
      }
    }
  } catch (_) {
    // No barcode in current frame — expected during live scanning
  }
  return null;
}

async function startLiveBarcodeLoop() {
  stopLiveBarcodeLoop();
  const engine = await ensureBarcodeDetector();
  if (!engine) {
    setCameraStatusUI('Kamera Aktif • Tekan Pindai', true);
    return;
  }

  smartScanState.detectTimer = setInterval(async () => {
    if (smartScanState.isBusy || smartScanState.mode !== 'barcode' || !smartScanState.stream) return;
    const video = document.getElementById('smartScanVideo');
    if (!video || video.readyState < 2) return;

    const hit = await decodeBarcodeFromSource(video);
    if (!hit || !hit.code) return;

    const now = Date.now();
    if (hit.code === smartScanState.lastDetectedCode && now - smartScanState.lastDetectedAt < 4000) {
      return;
    }
    smartScanState.lastDetectedCode = hit.code;
    smartScanState.lastDetectedAt = now;
    if (navigator.vibrate) navigator.vibrate(60);
    await lookupScannedBarcode(hit.code);
  }, 320);
}

function parseBpomRegistrationCode(rawInput) {
  const cleaned = String(rawInput || '').trim();
  const bpomRegex = /(?:BPOM\s*RI\s*)?(MD|ML|TR|TI|SD|SI|NA|P-?IRT)\s*[-:]?\s*([0-9]{6,16})/i;
  const m = cleaned.match(bpomRegex);
  if (!m) return null;
  const prefix = m[1].toUpperCase();
  const digits = m[2];
  return prefix.startsWith('P') ? `P-IRT ${digits}` : `BPOM RI ${prefix} ${digits}`;
}

async function lookupScannedBarcode(rawCode) {
  const cleaned = String(rawCode || '').trim();
  if (!cleaned) return false;

  smartScanState.isBusy = true;
  setScanLoading(true, 'Mencari Data Produk...', `Memeriksa kode ${cleaned} di database BPOM & Open Food Facts`);

  try {
    // 1. Check if code is a BPOM RI registration number or QR pointing to BPOM
    const bpomCode = parseBpomRegistrationCode(cleaned);
    const localDb = window.SWEET_LIMIT_DATA?.barcodeDatabase || {};

    if (bpomCode) {
      const normalizedDigits = bpomCode.replace(/\D/g, '');
      const localMatch = Object.values(localDb).find(item => (item.bpomNumber || '').replace(/\D/g, '') === normalizedDigits);
      if (localMatch) {
        const prod = buildNormalizedProduct(localMatch);
        registerScannedProduct(prod);
        updateScanResultUI(prod);
        showToast(`Produk BPOM ditemukan: ${prod.name} (${formatSugar(prod.sugarPerServing)} gula).`);
        return true;
      }

      // Unknown BPOM number -> allow direct verification at cekbpom.pom.go.id + OCR or manual sugar input
      openAppDialog({
        title: `Nomor Izin Terdeteksi: ${bpomCode}`,
        body: `Nomor registrasi ${bpomCode} berhasil terbaca dari kemasan. Anda dapat memindai tabel Informasi Nilai Gizi di mode Label BPOM untuk membaca kadar gulanya otomatis, atau mencatat manual sekarang.`,
        confirmLabel: 'Pindai Label Gizi',
        onConfirm: () => setSmartScanMode('bpom')
      });
      return true;
    }

    // 2. Check local curated Indonesian EAN-13 BPOM database (instant offline match)
    const numericBarcode = cleaned.replace(/\D/g, '');
    if (localDb[numericBarcode]) {
      const prod = buildNormalizedProduct(localDb[numericBarcode]);
      registerScannedProduct(prod);
      updateScanResultUI(prod);
      showToast(`Barcode ${numericBarcode} ditemukan: ${prod.name} (${formatSugar(prod.sugarPerServing)}).`);
      return true;
    }

    // 3. Query Open Food Facts API v2 live for any real supermarket barcode worldwide
    if (numericBarcode.length >= 8) {
      const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(numericBarcode)}.json?fields=product_name,product_name_id,brands,serving_size,serving_quantity,quantity,image_front_small_url,nutriments,categories,packaging`;
      const resp = await fetch(url);
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.status === 1 && json.product) {
          const p = json.product;
          const nutr = p.nutriments || {};
          const servingQty = parseFloat(p.serving_quantity) || 100;
          let sugarServing = nutr.sugars_serving;
          if (sugarServing == null && nutr.sugars_100g != null) {
            sugarServing = (Number(nutr.sugars_100g) * servingQty) / 100;
          }
          let kcalServing = nutr['energy-kcal_serving'];
          if (kcalServing == null && nutr['energy-kcal_100g'] != null) {
            kcalServing = (Number(nutr['energy-kcal_100g']) * servingQty) / 100;
          }
          let sodiumMg = nutr.sodium_serving != null
            ? Number(nutr.sodium_serving) * 1000
            : (nutr.sodium_100g != null ? (Number(nutr.sodium_100g) * servingQty * 10) : 0);

          const prodName = p.product_name_id || p.product_name || `Produk Barcode ${numericBarcode}`;
          const brandPrefix = p.brands ? `${p.brands.split(',')[0].trim()} — ` : '';
          const fullName = prodName.toLowerCase().includes((p.brands || '').split(',')[0].trim().toLowerCase())
            ? prodName
            : `${brandPrefix}${prodName}`;

          const prod = buildNormalizedProduct({
            id: `off-${numericBarcode}`,
            barcode: numericBarcode,
            sourceLabel: 'Live Open Food Facts',
            imageUrl: p.image_front_small_url || '',
            name: fullName,
            categoryName: (p.categories || 'Produk Kemasan').split(',')[0].trim(),
            servingSize: p.serving_size || p.quantity || `${servingQty} g/ml`,
            servingDetails: p.serving_size || `Basis ${servingQty} g/ml`,
            packaging: (p.packaging || 'Kemasan Pabrik').split(',')[0].trim(),
            sugarPerServing: Number(sugarServing || 0),
            calories: Number(kcalServing || 0),
            sodium: Number(sodiumMg || 0)
          });

          registerScannedProduct(prod);
          updateScanResultUI(prod);
          showToast(`Ditemukan via Open Food Facts: ${prod.name} (${formatSugar(prod.sugarPerServing)}).`);
          return true;
        }
      }
    }

    // 4. Not found in local DB or Open Food Facts -> helpful transition to BPOM Label OCR
    openAppDialog({
      title: `Barcode ${cleaned} Belum Terdaftar`,
      body: 'Produk dengan kode ini belum ada di database publik. Arahkan kamera ke tabel Informasi Nilai Gizi BPOM pada kemasan untuk membaca kadar gula secara otomatis dengan OCR.',
      confirmLabel: 'Pindai Label BPOM',
      onConfirm: () => setSmartScanMode('bpom')
    });
    return false;
  } catch (_) {
    showToast('Koneksi database produk gagal. Gunakan mode Label BPOM (OCR) atau catat manual.', 'warning');
    return false;
  } finally {
    smartScanState.isBusy = false;
    setScanLoading(false);
  }
}

const ADDED_SUGAR_DICTIONARY = [
  { label: 'Sirup Jagung Tinggi Fruktosa (HFCS)', pattern: /(?:high\s*fructose\s*corn\s*syrup|sirup\s*jagung\s*tinggi\s*fruktosa|\bhfcs\b)/i },
  { label: 'Sirup Fruktosa', pattern: /(?:sirup\s*fruktosa|fructose\s*syrup)/i },
  { label: 'Sirup Glukosa', pattern: /(?:sirup\s*glukosa|glucose\s*syrup)/i },
  { label: 'Gula Pasir / Tebu', pattern: /(?:gula\s*pasir|gula\s*tebu|cane\s*sugar)/i },
  { label: 'Gula Aren / Merah / Kelapa', pattern: /(?:gula\s*(?:aren|merah|kelapa|jawa|palem)|palm\s*sugar|brown\s*sugar)/i },
  { label: 'Gula Cair / Invert', pattern: /(?:gula\s*(?:cair|invert)|invert\s*sugar|liquid\s*sugar)/i },
  { label: 'Sukrosa', pattern: /\b(?:sukrosa|sucrose)\b/i },
  { label: 'Fruktosa', pattern: /\b(?:fruktosa|fructose)\b/i },
  { label: 'Glukosa', pattern: /\b(?:glukosa|glucose)\b/i },
  { label: 'Dekstrosa', pattern: /\b(?:dekstrosa|dextrose)\b/i },
  { label: 'Maltodekstrin', pattern: /\b(?:maltodekstrin|maltodextrin)\b/i },
  { label: 'Maltosa', pattern: /\b(?:maltosa|maltose)\b/i },
  { label: 'Laktosa', pattern: /\b(?:laktosa|lactose)\b/i },
  { label: 'Susu / Krimer Kental Manis', pattern: /(?:susu|krimer)\s*kental\s*manis|condensed\s*milk/i },
  { label: 'Konsentrat Sari Buah', pattern: /(?:konsentrat\s*(?:sari|jus)\s*buah|fruit\s*juice\s*concentrate)/i },
  { label: 'Madu', pattern: /\b(?:madu|honey)\b/i },
  { label: 'Karamel / Molase', pattern: /\b(?:karamel|caramel|molase|molasses)\b/i },
  { label: 'Gula Tambahan', pattern: /\b(?:gula|sugar)\b/i }
];

const SWEETENER_DICTIONARY = [
  { label: 'Sukralosa (Pemanis Buatan)', pattern: /\b(?:sukralosa|sucralose)\b/i },
  { label: 'Aspartam (Pemanis Buatan)', pattern: /\b(?:aspartam|aspartame)\b/i },
  { label: 'Asesulfam-K (Pemanis Buatan)', pattern: /(?:asesulfam[\s\-]*k|acesulfame[\s\-]*k?)/i },
  { label: 'Sakarin (Pemanis Buatan)', pattern: /\b(?:sakarin|saccharin)\b/i },
  { label: 'Siklamat (Pemanis Buatan)', pattern: /\b(?:siklamat|cyclamate)\b/i },
  { label: 'Stevia / Glikosida Steviol', pattern: /(?:stevia|glikosida\s*steviol|steviol\s*glycoside)/i },
  { label: 'Gula Alkohol (Sorbitol/Xilitol/Eritritol)', pattern: /\b(?:sorbitol|xilitol|xylitol|eritritol|erythritol|maltitol)\b/i }
];

function extractSugarIngredients(rawText) {
  const text = String(rawText || '');
  const addedSugars = [];
  const sweeteners = [];

  // Prefer the Komposisi / Ingredients section when present to avoid matching "Gula Total" table header
  const compMatch = text.match(/(?:komposisi|ingredients?|bahan[\s\-]*bahan)\s*[:\-]?([\s\S]{0,700})/i);
  const scopeText = compMatch ? compMatch[1] : text;

  ADDED_SUGAR_DICTIONARY.forEach(entry => {
    if (entry.label === 'Fruktosa' && addedSugars.some(s => s.includes('Fruktosa'))) return;
    if (entry.label === 'Glukosa' && addedSugars.some(s => s.includes('Glukosa'))) return;
    if (entry.label === 'Gula Tambahan') {
      // Only add generic "Gula Tambahan" if it appears inside explicit Komposisi and no specific sugar was matched yet
      if (compMatch && addedSugars.length === 0 && entry.pattern.test(scopeText)) {
        addedSugars.push(entry.label);
      }
      return;
    }
    if (entry.pattern.test(scopeText) && !addedSugars.includes(entry.label)) {
      addedSugars.push(entry.label);
    }
  });

  SWEETENER_DICTIONARY.forEach(entry => {
    if (entry.pattern.test(text) && !sweeteners.includes(entry.label)) {
      sweeteners.push(entry.label);
    }
  });

  return { sugarIngredients: addedSugars, sweeteners };
}

function parseBpomNutritionText(rawText) {
  const text = String(rawText || '').replace(/\r/g, '\n');
  const normalized = text.replace(/,/g, '.');

  // Match Indonesian "Gula / Gula Total" or English "Sugars / Total Sugars" (single or multiline)
  const sugarPatterns = [
    /(?:gula\s*total|total\s*gula|total\s*sugars?)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*(?:g|gr|gram)\b/i,
    /(?:^|\n|\s)(?:gula|sugars?)\s*(?:\/\s*sugars?)?\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*(?:g|gr|gram)\b/i,
    /(?:gula\s*total|gula|sugars?)\s+[\r\n]?\s*(\d+(?:\.\d+)?)\s*(?:g|gr|9)\b/i
  ];
  let sugar = null;
  for (const rx of sugarPatterns) {
    const m = normalized.match(rx);
    if (m) {
      const val = parseFloat(m[1]);
      if (!Number.isNaN(val) && val >= 0 && val <= 150) {
        sugar = Number(val.toFixed(1));
        break;
      }
    }
  }

  const addedMatch = normalized.match(/(?:gula\s*tambahan|added\s*sugars?)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*(?:g|gr|gram)/i);
  const kcalMatch = normalized.match(/(?:energi\s*total|energi|energy|calories?)\s*[:\-]?\s*(\d{1,4})\s*(?:kkal|kcal|kal)/i);
  const sodiumMatch = normalized.match(/(?:natrium|garam|sodium)\s*[:\-]?\s*(\d{1,4})\s*mg/i);
  const servingMatch = normalized.match(/(?:takaran\s*saji|serving\s*size)\s*[:\-]?\s*([0-9.]+\s*(?:ml|g|gram|gr|botol|kotak|sachet|kaleng|keping)[^\n]{0,20})/i);
  const bpomNumber = parseBpomRegistrationCode(text) || '';
  const { sugarIngredients, sweeteners } = extractSugarIngredients(text);

  return {
    sugar,
    addedSugar: addedMatch ? Number(parseFloat(addedMatch[1]).toFixed(1)) : null,
    calories: kcalMatch ? parseInt(kcalMatch[1], 10) : 0,
    sodium: sodiumMatch ? parseInt(sodiumMatch[1], 10) : 0,
    servingSize: servingMatch ? servingMatch[1].trim() : '1 sajian (Label BPOM)',
    bpomNumber,
    sugarIngredients,
    sweeteners,
    rawText: text.trim()
  };
}

function preprocessCanvasForOcr(sourceCanvas) {
  const out = document.createElement('canvas');
  out.width = sourceCanvas.width;
  out.height = sourceCanvas.height;
  const ctx = out.getContext('2d');
  ctx.drawImage(sourceCanvas, 0, 0);

  try {
    const imgData = ctx.getImageData(0, 0, out.width, out.height);
    const data = imgData.data;
    let minL = 255;
    let maxL = 0;

    // Pass 1: grayscale luminance bounds
    for (let i = 0; i < data.length; i += 4) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      if (lum < minL) minL = lum;
      if (lum > maxL) maxL = lum;
    }

    // Pass 2: contrast stretch & mild sharpening curve for black-on-white nutrition tables
    const range = Math.max(20, maxL - minL);
    for (let i = 0; i < data.length; i += 4) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      let norm = ((lum - minL) / range) * 255;
      norm = Math.max(0, Math.min(255, (norm - 128) * 1.25 + 128));
      data[i] = norm;
      data[i + 1] = norm;
      data[i + 2] = norm;
    }
    ctx.putImageData(imgData, 0, 0);
  } catch (_) {
    // Fallback to raw canvas if pixel access fails
  }
  return out;
}

function applyParsedOcrProduct(parsed, overrides = {}) {
  const sugarVal = overrides.sugar != null ? Number(overrides.sugar) : Number(parsed.sugar || 0);
  const serving = (overrides.servingSize || parsed.servingSize || '1 sajian (Label BPOM)').trim();
  const bpom = (overrides.bpomNumber != null ? overrides.bpomNumber : parsed.bpomNumber || '').trim();
  const defaultName = bpom
    ? `Produk Kemasan (${bpom})`
    : (parsed.sugarIngredients?.length ? `Kemasan (${parsed.sugarIngredients[0]})` : 'Produk Label Nutrisi Terpindai');
  const name = (overrides.name || defaultName).trim();

  const prod = buildNormalizedProduct({
    id: `ocr-${Date.now()}`,
    bpomNumber: bpom,
    sourceLabel: smartScanState.mode === 'photo' ? 'Foto / Galeri • OCR Gizi' : 'OCR Label Gizi BPOM',
    name,
    categoryName: 'Hasil Pindai Tabel Nutrisi & Komposisi',
    servingSize: serving,
    servingDetails: serving,
    packaging: 'Kemasan BPOM',
    sugarPerServing: sugarVal,
    calories: overrides.calories != null ? Number(overrides.calories) : Number(parsed.calories || 0),
    sodium: overrides.sodium != null ? Number(overrides.sodium) : Number(parsed.sodium || 0),
    sucrose: parsed.addedSugar != null ? parsed.addedSugar : Number((sugarVal * 0.85).toFixed(1)),
    naturalGlucose: parsed.addedSugar != null ? Math.max(0, Number((sugarVal - parsed.addedSugar).toFixed(1))) : Number((sugarVal * 0.15).toFixed(1)),
    sugarIngredients: parsed.sugarIngredients || [],
    sweeteners: parsed.sweeteners || [],
    rawOcrText: parsed.rawText || ''
  });

  registerScannedProduct(prod);
  updateScanResultUI(prod);
  return prod;
}

async function runBpomOcrOnCanvas(canvas) {
  smartScanState.isBusy = true;
  setScanLoading(true, 'Memuat Mesin OCR Label Gizi...', 'Menyiapkan pembaca tabel nutrisi & komposisi bahan gula');

  try {
    if (!window.Tesseract) {
      await loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
    }
    if (!window.Tesseract) throw new Error('Tesseract tidak tersedia');

    const enhancedCanvas = preprocessCanvasForOcr(canvas);
    setScanLoading(true, 'Membaca Tabel Nutrisi & Komposisi...', 'Menganalisis kadar gula, takaran saji & bahan pemanis');
    const result = await window.Tesseract.recognize(enhancedCanvas, 'ind+eng', {
      logger: info => {
        if (info && info.status === 'recognizing text' && typeof info.progress === 'number') {
          const pct = Math.round(info.progress * 100);
          setScanLoading(true, `Membaca Foto (${pct}%)...`, 'Mencari Gula Total, Takaran Saji & daftar Komposisi');
        }
      }
    });

    const parsed = parseBpomNutritionText(result?.data?.text || '');
    smartScanState.lastOcrParsed = parsed;

    if (parsed.sugar !== null) {
      const prod = applyParsedOcrProduct(parsed);
      const ingCount = parsed.sugarIngredients.length + parsed.sweeteners.length;
      showToast(
        ingCount > 0
          ? `Terbaca: Gula ${formatSugar(prod.sugarPerServing)} + ${ingCount} bahan pemanis di komposisi.`
          : `Tabel nutrisi terbaca: Gula Total ${formatSugar(prod.sugarPerServing)}.`
      );
      setCameraStatusUI('Foto Dianalisis • Siap Lihat Detail', false);
    } else {
      // Open editable OCR confirmation modal pre-filled with any detected ingredients, BPOM code, serving, and raw OCR text
      setCameraStatusUI('Perlu Konfirmasi Angka Gula', false);
      openOcrReviewModal(parsed);
    }
  } catch (_) {
    showToast('Gagal menjalankan OCR. Pastikan terhubung internet atau isi angka lewat form konfirmasi.', 'warning');
    openOcrReviewModal(smartScanState.lastOcrParsed || {
      sugar: null, calories: 0, sodium: 0, servingSize: '1 sajian', bpomNumber: '', sugarIngredients: [], sweeteners: [], rawText: ''
    });
  } finally {
    smartScanState.isBusy = false;
    setScanLoading(false);
  }
}

function captureVideoFrameToCanvas() {
  const video = document.getElementById('smartScanVideo');
  const canvas = document.getElementById('smartScanCanvas');
  if (!video || !canvas || !video.videoWidth || !video.videoHeight) return null;
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas;
}

async function handleSmartScanShutter() {
  if (smartScanState.mode === 'photo') {
    if (smartScanState.capturedImageDataUrl) {
      await reanalyzeCapturedPhoto();
    } else {
      triggerCameraCapture();
    }
    return;
  }

  // If camera stream isn't running yet, start real camera on tap!
  if (!smartScanState.stream) {
    await startSmartScanCamera();
    return;
  }

  const canvas = captureVideoFrameToCanvas();
  if (!canvas) {
    showToast('Kamera sedang menyiapkan frame. Coba lagi sebentar.', 'warning');
    return;
  }

  // Try barcode decode first in both live modes
  const barcodeHit = await decodeBarcodeFromSource(canvas);
  if (barcodeHit && barcodeHit.code) {
    if (navigator.vibrate) navigator.vibrate(60);
    await lookupScannedBarcode(barcodeHit.code);
    return;
  }

  if (smartScanState.mode === 'bpom') {
    await runBpomOcrOnCanvas(canvas);
  } else {
    showToast('Barcode belum terdeteksi di frame. Posisikan barcode di tengah kotak atau pindah ke mode Label BPOM / Foto.', 'warning');
  }
}

function triggerCameraCapture() {
  const input = document.getElementById('scanCameraCaptureInput');
  if (input) {
    input.value = '';
    input.click();
  }
}

function triggerGalleryImport() {
  const input = document.getElementById('scanGalleryInput');
  if (input) {
    input.value = '';
    input.click();
  }
}

function triggerPhotoInput() {
  triggerGalleryImport();
}

async function reanalyzeCapturedPhoto() {
  const canvas = document.getElementById('smartScanCanvas');
  if (!canvas || !canvas.width || !canvas.height) {
    triggerCameraCapture();
    return;
  }
  const hit = await decodeBarcodeFromSource(canvas);
  if (hit && hit.code) {
    await lookupScannedBarcode(hit.code);
    return;
  }
  await runBpomOcrOnCanvas(canvas);
}

async function handleScanPhotoUpload(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;

  // Switch cleanly into Foto / Galeri mode so user sees their captured/imported photo preview
  if (smartScanState.mode !== 'photo') {
    setSmartScanMode('photo');
  }

  setScanLoading(true, 'Memproses Foto Kemasan...', 'Memeriksa barcode, tabel Informasi Nilai Gizi & komposisi gula');
  try {
    const imgUrl = URL.createObjectURL(file);
    const img = new Image();
    img.src = imgUrl;
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    const canvas = document.getElementById('smartScanCanvas');
    const maxDim = 1500;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(imgUrl);

    // Show actual captured/imported photo preview inside the viewfinder
    showCapturedPhotoPreview(canvas.toDataURL('image/jpeg', 0.85));

    // 1. Try barcode detection on the captured photo first
    const hit = await decodeBarcodeFromSource(canvas);
    if (hit && hit.code) {
      setCameraStatusUI('Barcode Terbaca dari Foto', false);
      await lookupScannedBarcode(hit.code);
      return;
    }

    // 2. Otherwise run real BPOM Nutrition Table + Sugar Ingredients OCR
    await runBpomOcrOnCanvas(canvas);
  } catch (_) {
    setScanLoading(false);
    showToast('Foto tidak dapat dibaca. Coba ambil foto ulang atau pilih gambar lain yang lebih fokus.', 'warning');
  }
}

function openOcrReviewModal(parsedInput) {
  const current = appState.currentScannedProduct || {};
  const parsed = parsedInput || smartScanState.lastOcrParsed || {
    sugar: current.sugarPerServing != null ? current.sugarPerServing : null,
    calories: current.calories || 0,
    sodium: current.sodium || 0,
    servingSize: current.servingSize || '1 sajian',
    bpomNumber: current.bpomNumber || '',
    sugarIngredients: current.sugarIngredients || [],
    sweeteners: current.sweeteners || [],
    rawText: current.rawOcrText || ''
  };
  smartScanState.lastOcrParsed = parsed;

  setFormError('ocrReviewError', '', ['ocrReviewName', 'ocrReviewSugar']);

  const nameEl = document.getElementById('ocrReviewName');
  const sugarEl = document.getElementById('ocrReviewSugar');
  const servingEl = document.getElementById('ocrReviewServing');
  const calEl = document.getElementById('ocrReviewCalories');
  const sodEl = document.getElementById('ocrReviewSodium');
  const bpomEl = document.getElementById('ocrReviewBpom');
  const subEl = document.getElementById('ocrReviewSubtitle');
  const ingWrap = document.getElementById('ocrReviewIngredientsWrap');
  const ingList = document.getElementById('ocrReviewIngredientsList');
  const rawDetails = document.getElementById('ocrRawTextDetails');
  const rawPre = document.getElementById('ocrRawTextPre');

  const ingCount = (parsed.sugarIngredients?.length || 0) + (parsed.sweeteners?.length || 0);
  if (subEl) {
    if (parsed.sugar === null && ingCount > 0) {
      subEl.innerText = `Terdeteksi ${ingCount} bahan kandungan gula/pemanis dari foto komposisi Anda. Masukkan gram Gula Total dari tabel nilai gizi untuk analisis lengkap.`;
    } else if (parsed.sugar === null) {
      subEl.innerText = 'Angka gram gula belum terbaca otomatis karena teks kurang tajam. Lengkapi kadar gula di bawah atau foto ulang tabel Informasi Nilai Gizi lebih dekat.';
    } else {
      subEl.innerText = 'Periksa atau koreksi angka dari tabel Informasi Nilai Gizi & bahan pemanis yang terbaca dari foto Anda.';
    }
  }

  if (nameEl) {
    nameEl.value = (parsedInput ? '' : (current.name || '')) || (parsed.bpomNumber ? `Produk Kemasan (${parsed.bpomNumber})` : 'Produk Label Nutrisi');
  }
  if (sugarEl) sugarEl.value = parsed.sugar != null ? parsed.sugar : '';
  if (servingEl) servingEl.value = parsed.servingSize || '1 sajian';
  if (calEl) calEl.value = parsed.calories || '';
  if (sodEl) sodEl.value = parsed.sodium || '';
  if (bpomEl) bpomEl.value = parsed.bpomNumber || '';

  if (ingWrap && ingList) {
    if (ingCount > 0) {
      ingWrap.style.display = 'block';
      ingList.innerHTML = [
        ...(parsed.sugarIngredients || []).map(item => `<span class="pill-badge pill-danger">${escapeHtml(item)}</span>`),
        ...(parsed.sweeteners || []).map(item => `<span class="pill-badge pill-info">${escapeHtml(item)}</span>`)
      ].join('');
    } else {
      ingWrap.style.display = 'none';
      ingList.innerHTML = '';
    }
  }

  if (rawDetails && rawPre) {
    if (parsed.rawText) {
      rawDetails.style.display = 'block';
      rawPre.textContent = parsed.rawText.slice(0, 900);
    } else {
      rawDetails.style.display = 'none';
      rawPre.textContent = '';
    }
  }

  openModalElement('ocrReviewModal');
}

function closeOcrReviewModal() {
  closeModalElement('ocrReviewModal');
}

function handleOcrReviewSubmit(e) {
  e.preventDefault();
  const name = (document.getElementById('ocrReviewName')?.value || '').trim();
  const sugar = parseFloat(document.getElementById('ocrReviewSugar')?.value);
  const serving = (document.getElementById('ocrReviewServing')?.value || '').trim() || '1 sajian';
  const calories = parseInt(document.getElementById('ocrReviewCalories')?.value, 10) || 0;
  const sodium = parseInt(document.getElementById('ocrReviewSodium')?.value, 10) || 0;
  const bpom = (document.getElementById('ocrReviewBpom')?.value || '').trim();

  setFormError('ocrReviewError', '', ['ocrReviewName', 'ocrReviewSugar']);
  if (name.length < 2) {
    setFormError('ocrReviewError', 'Masukkan nama produk minimal 2 karakter.', ['ocrReviewName']);
    return;
  }
  if (Number.isNaN(sugar) || sugar < 0 || sugar > 200) {
    setFormError('ocrReviewError', 'Masukkan kadar gula total antara 0 hingga 200 gram.', ['ocrReviewSugar']);
    return;
  }

  const baseParsed = smartScanState.lastOcrParsed || {
    sugarIngredients: [],
    sweeteners: [],
    rawText: ''
  };
  const prod = applyParsedOcrProduct(baseParsed, {
    name,
    sugar: Number(sugar.toFixed(1)),
    servingSize: serving,
    calories,
    sodium,
    bpomNumber: bpom
  });

  closeOcrReviewModal();
  showToast(`Data nutrisi "${prod.name}" (${formatSugar(prod.sugarPerServing)}) siap dianalisis.`);
  viewScannedProductDetail();
}

function openBarcodeLookupModal() {
  setFormError('barcodeLookupError', '', ['barcodeLookupInput']);
  openModalElement('barcodeLookupModal');
}

function closeBarcodeLookupModal() {
  closeModalElement('barcodeLookupModal');
}

function fillAndLookupBarcode(code) {
  const input = document.getElementById('barcodeLookupInput');
  if (input) input.value = code;
  closeBarcodeLookupModal();
  lookupScannedBarcode(code);
}

async function handleBarcodeLookupSubmit(e) {
  e.preventDefault();
  const code = (document.getElementById('barcodeLookupInput')?.value || '').trim();
  setFormError('barcodeLookupError', '', ['barcodeLookupInput']);
  if (code.length < 6) {
    setFormError('barcodeLookupError', 'Masukkan minimal 6 karakter kode barcode atau nomor BPOM RI.', ['barcodeLookupInput']);
    return;
  }
  closeBarcodeLookupModal();
  await lookupScannedBarcode(code);
}

function triggerScanSimulation() {
  const laser = document.querySelector('.scanner-laser');
  if (laser) {
    laser.style.animation = 'none';
    void laser.offsetWidth;
    laser.style.animation = 'laserScan 1.1s ease-in-out';
  }
  setScanLoading(true, 'Membaca Tabel Informasi Nilai Gizi...', 'Mendeteksi takaran saji & total gula kemasan');

  setTimeout(() => {
    setScanLoading(false);
    const prod = appState.currentScannedProduct;
    showToast(`Label gizi terbaca: ${prod ? prod.name : 'Produk'} (${formatSugar(prod ? prod.sugarPerServing : 18.0)} gula).`);
  }, 750);
}

function viewScannedProductDetail() {
  loadProductAnalysisScreen(appState.currentScannedProduct);
  navigateTo('screen-product-analysis');
}

// ============================================================
// 7. PRODUCT ANALYSIS SCREEN
// ============================================================
function updateBookmarkUI(prodId) {
  const isSaved = appState.watchlist.includes(prodId);
  const icon = document.getElementById('prodBookmarkIcon');
  const label = document.getElementById('prodBookmarkLabel');
  const headerBtn = document.getElementById('prodBookmarkBtn');

  if (icon) {
    icon.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    icon.style.color = isSaved ? 'var(--primary)' : 'currentColor';
  }
  if (label) {
    label.innerText = isSaved ? 'Tersimpan di Daftar Pantauan' : 'Simpan ke Daftar Pantauan';
  }
  if (headerBtn) {
    headerBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
  }
}

function getProductHeroMarkup(prod) {
  if (!prod) return '';
  if (prod.imageUrl && /^https?:\/\//i.test(prod.imageUrl)) {
    return `<img src="${escapeHtml(prod.imageUrl)}" alt="${escapeHtml(prod.name)}" class="product-arch-img">`;
  }
  if (prod.id === 'prod-apple-tea' || prod.barcode === '8992761111014') {
    return `<img src="assets/product_tea_apple.png" alt="${escapeHtml(prod.name)}" class="product-arch-img">`;
  }
  const pkg = (prod.packaging || '').toLowerCase();
  if (prod.id === 'prod-boba-brown' || pkg.includes('cup')) {
    return `
      <div class="product-arch-svg-wrap" role="img" aria-label="Ilustrasi ${escapeHtml(prod.name)}">
        <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="var(--text-main)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M36 6l-4 14" stroke="var(--primary)" stroke-width="3"/>
          <path d="M18 20h28l-4 34a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4L18 20z" fill="#FFFFFF"/>
          <path d="M15 20h34" stroke-width="2.5"/>
          <path d="M21 36h22" stroke="var(--warning)" stroke-dasharray="3 3"/>
          <circle cx="27" cy="49" r="2.5" fill="var(--text-main)"/>
          <circle cx="33" cy="51" r="2.5" fill="var(--text-main)"/>
          <circle cx="38" cy="48" r="2.5" fill="var(--text-main)"/>
          <circle cx="31" cy="45" r="2.2" fill="var(--text-main)"/>
        </svg>
      </div>
    `;
  }
  if (pkg.includes('kotak') || pkg.includes('tetra') || prod.id === 'prod-jasmine-tea') {
    return `
      <div class="product-arch-svg-wrap" role="img" aria-label="Ilustrasi ${escapeHtml(prod.name)}">
        <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="var(--text-main)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 18l4-8h12l4 8" fill="#FFFFFF"/>
          <rect x="20" y="18" width="24" height="36" rx="4" fill="#FFFFFF"/>
          <path d="M20 28h24" stroke="var(--primary)"/>
          <path d="M32 34c-3.5 3.5-5 5.6-5 8a5 5 0 0 0 10 0c0-2.4-1.5-4.5-5-8z" stroke="var(--primary)" fill="var(--primary-soft)"/>
        </svg>
      </div>
    `;
  }
  if (pkg.includes('botol') || pkg.includes('pet')) {
    return `
      <div class="product-arch-svg-wrap" role="img" aria-label="Ilustrasi ${escapeHtml(prod.name)}">
        <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="var(--text-main)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="27" y="8" width="10" height="5" rx="1.5" fill="var(--primary-soft)" stroke="var(--primary)"/>
          <path d="M28 13v5l-6 7v26a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V25l-6-7v-5" fill="#FFFFFF"/>
          <rect x="22" y="30" width="20" height="14" fill="var(--primary-soft)" stroke="var(--primary)"/>
          <line x1="27" y1="37" x2="37" y2="37" stroke="var(--primary)"/>
        </svg>
      </div>
    `;
  }
  return `
    <div class="product-arch-svg-wrap" role="img" aria-label="Ilustrasi ${escapeHtml(prod.name)}">
      <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="var(--text-main)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="20" y="14" width="24" height="40" rx="5" fill="#FFFFFF"/>
        <path d="M24 14l2-4h12l2 4"/>
        <path d="M20 26h24" stroke="var(--danger)"/>
        <path d="M20 40h24" stroke="var(--danger)"/>
        <circle cx="32" cy="33" r="4" stroke="var(--danger)" fill="var(--danger-bg)"/>
      </svg>
    </div>
  `;
}

function bookmarkProduct() {
  const prod = appState.currentScannedProduct || window.SWEET_LIMIT_DATA.productsCatalog[0];
  if (!prod) return;
  const idx = appState.watchlist.indexOf(prod.id);
  if (idx >= 0) {
    appState.watchlist.splice(idx, 1);
    showToast(`"${prod.name}" dihapus dari daftar pantauan.`);
  } else {
    appState.watchlist.push(prod.id);
    showToast(`"${prod.name}" disimpan ke daftar pantauan.`);
  }
  persistState();
  updateBookmarkUI(prod.id);
  renderProfileWatchlist();
}

function loadProductAnalysisScreen(prod) {
  if (!prod) prod = window.SWEET_LIMIT_DATA.productsCatalog[0];
  appState.currentScannedProduct = prod;

  const heroVisual = document.getElementById('prodHeroVisual');
  if (heroVisual) {
    heroVisual.innerHTML = getProductHeroMarkup(prod);
  }

  const target = appState.todayStats.target || 30.0;
  const pct = Math.round((prod.sugarPerServing / target) * 100);
  const clampedPct = Math.min(100, pct);
  const remainingFromTarget = Math.max(0, target - prod.sugarPerServing);
  const spoons = (prod.sugarPerServing / 4).toFixed(1);
  const isHigh = pct >= 70;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };
  const setHtml = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = val;
  };

  setText('prodAnalysisCat', prod.categoryName);
  setText('prodAnalysisTitle', prod.name);
  setText('prodAnalysisServing', `Takaran saji: ${prod.servingSize}`);
  const bpomRow = document.getElementById('prodBpomRow');
  const bpomBadge = document.getElementById('prodBpomBadge');
  if (bpomRow && bpomBadge) {
    if (prod.bpomNumber) {
      bpomRow.style.display = 'flex';
      bpomBadge.innerText = prod.bpomNumber;
    } else if (prod.barcode) {
      bpomRow.style.display = 'flex';
      bpomBadge.innerText = `EAN ${prod.barcode}`;
    } else {
      bpomRow.style.display = 'none';
    }
  }
  setText('prodPackagingLabel', prod.packaging);
  setText('prodGradeText', prod.grade);
  setText('prodSugarText', `${formatSugar(prod.sugarPerServing)} / sajian`);
  setText('prodTargetSub', `Batas Harian Anda: ${formatSugar(target)}`);
  setText('prodWarningPercent', `${pct}%`);
  setText('prodSugarImpactLabel', `Produk ini: ${formatSugar(prod.sugarPerServing)}`);
  setText(
    'prodRemainingAfterLabel',
    pct > 100
      ? `Melebihi target ${formatSugar(prod.sugarPerServing - target)}`
      : `Sisa dari target: ${formatSugar(remainingFromTarget)}`
  );
  setHtml(
    'prodWarningDesc',
    `Mengandung <strong>${pct}% dari batas harian Anda (${escapeHtml(formatSugar(target))})</strong>. ${
      pct > 100
        ? 'Satu sajian sudah melewati batas gula harian Anda.'
        : pct >= 70
          ? 'Mengonsumsi produk ini menyisakan sedikit ruang untuk makanan/minuman manis lainnya hari ini.'
          : 'Masih dapat masuk ke alokasi harian bila konsumsi lain tetap rendah gula.'
    }`
  );
  setText('prodSpoonDesc', `Setara dengan ${spoons} sendok teh gula pasir`);

  const gradeBadge = document.getElementById('prodGradeBadge');
  if (gradeBadge) {
    gradeBadge.className = `pill-badge ${isHigh ? 'pill-danger' : (pct >= 40 ? 'pill-warning' : 'pill-success')}`;
  }
  const progressFill = document.getElementById('prodWarningProgressFill');
  if (progressFill) {
    progressFill.style.width = `${clampedPct}%`;
    progressFill.style.background = isHigh ? 'var(--danger)' : (pct >= 40 ? 'var(--warning)' : 'var(--primary)');
  }
  const pctEl = document.getElementById('prodWarningPercent');
  if (pctEl) {
    pctEl.style.color = isHigh ? 'var(--danger)' : (pct >= 40 ? 'var(--warning)' : 'var(--primary)');
  }
  const impactLabelEl = document.getElementById('prodSugarImpactLabel');
  if (impactLabelEl) {
    impactLabelEl.style.color = isHigh ? 'var(--danger)' : (pct >= 40 ? 'var(--warning)' : 'var(--primary-dark)');
  }
  const warnDescEl = document.getElementById('prodWarningDesc');
  if (warnDescEl) {
    warnDescEl.style.background = isHigh ? 'var(--danger-bg)' : (pct >= 40 ? 'var(--warning-bg)' : 'var(--primary-soft)');
    warnDescEl.style.borderColor = isHigh ? 'var(--danger-border)' : (pct >= 40 ? 'var(--warning-border)' : 'var(--primary-border)');
  }

  // Nutrition Table (BPOM label shows grams; total sugar respects global unit with gram ref when needed)
  setText('tableServing', prod.servingDetails);
  setHtml('tableCalories', `${escapeHtml(prod.calories)} <span style="font-size: 11px; font-weight: 600;">kkal</span>`);
  setHtml('tableSodium', `${escapeHtml(prod.sodium)} <span style="font-size: 11px; font-weight: 600;">mg</span>`);
  setText('tableSugarTotal', formatSugar(prod.sugarPerServing));
  setText('tableSucrose', formatSugar(prod.sucrose));
  setText('tableGlucose', formatSugar(prod.naturalGlucose));

  // Detected Sugar & Sweetener Ingredients Card (from Nutrition/Komposisi OCR)
  const ingCard = document.getElementById('prodIngredientsCard');
  const ingList = document.getElementById('prodIngredientsList');
  const ingBadge = document.getElementById('prodIngredientsCountBadge');
  const ingNote = document.getElementById('prodIngredientsNote');
  const sugarIngs = Array.isArray(prod.sugarIngredients) ? prod.sugarIngredients : [];
  const sweetIngs = Array.isArray(prod.sweeteners) ? prod.sweeteners : [];
  const totalIngs = sugarIngs.length + sweetIngs.length;

  if (ingCard && ingList) {
    if (totalIngs > 0) {
      ingCard.style.display = 'block';
      if (ingBadge) {
        ingBadge.innerText = `${totalIngs} Bahan`;
        ingBadge.className = `pill-badge ${sugarIngs.length >= 2 ? 'pill-danger' : (sugarIngs.length >= 1 ? 'pill-warning' : 'pill-info')}`;
      }
      ingList.innerHTML = [
        ...sugarIngs.map(item => `<span class="pill-badge pill-danger">${escapeHtml(item)}</span>`),
        ...sweetIngs.map(item => `<span class="pill-badge pill-info">${escapeHtml(item)}</span>`)
      ].join('');
      if (ingNote) {
        ingNote.innerText = sugarIngs.length > 0
          ? 'Bahan berlabel merah merupakan sumber gula tambahan yang berkontribusi langsung pada beban gula harian Anda.'
          : 'Pemanis non-kalori terdeteksi pada komposisi; tetap perhatikan takaran saji harian.';
      }
    } else {
      ingCard.style.display = 'none';
      ingList.innerHTML = '';
    }
  }

  // Alternatives list (XSS-safe)
  const altContainer = document.getElementById('prodAlternativesContainer');
  if (altContainer && Array.isArray(prod.alternatives)) {
    altContainer.innerHTML = prod.alternatives.map(alt => `
      <div class="alt-item-row">
        <div class="alt-item-left">
          <div class="alt-item-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
          </div>
          <div>
            <div class="alt-item-title">${escapeHtml(alt.name)}</div>
            <div class="alt-item-desc">${escapeHtml(alt.desc)}</div>
          </div>
        </div>
        <span class="pill-badge pill-success">${escapeHtml(alt.sugar)}</span>
      </div>
    `).join('');
  }

  updateBookmarkUI(prod.id);
}

function addProductToDailyLog() {
  addCurrentProductToTodayLog();
}

function addCurrentProductToTodayLog() {
  const prod = appState.currentScannedProduct || window.SWEET_LIMIT_DATA.productsCatalog[0];
  const newLog = {
    id: `log-${Date.now()}`,
    name: prod.name,
    brand: prod.categoryName,
    time: "Baru Saja",
    date: "2024-05-24",
    dayGroup: "Hari Ini",
    category: "minuman",
    sugar: prod.sugarPerServing,
    serving: prod.servingSize,
    level: prod.sugarPerServing > 20 ? "Tinggi" : (prod.sugarPerServing > 10 ? "Sedang" : "Rendah"),
    color: prod.gradeColor
  };

  appState.historyItems.unshift(newLog);
  persistState();
  renderAllScreens();
  showToast(`"${prod.name}" (+${formatSugar(prod.sugarPerServing)} gula) ditambahkan ke catatan hari ini.`);
  navigateTo('screen-home');
}

// ============================================================
// 8. INTERACTIVE SUGAR CALCULATOR
// ============================================================
const CALC_RECIPES = {
  boba: { name: "Teh Susu Boba Sedang", baseSugar: 18.0, baseMl: 250 },
  kopi: { name: "Kopi Susu Gula Aren", baseSugar: 16.0, baseMl: 250 },
  soda: { name: "Minuman Soda Cola", baseSugar: 26.0, baseMl: 250 },
  donut: { name: "Donat Cokelat Tabur Gula", baseSugar: 14.0, baseMl: 100 },
  jus: { name: "Jus Jeruk Kotak Kemasan", baseSugar: 20.0, baseMl: 250 }
};

function updateCalculatorSimulation() {
  const consumed = recomputeTodayConsumed();
  const target = appState.todayStats.target || 30.0;
  const remainingQuota = Math.max(0, target - consumed);
  const consumedPct = Math.round((consumed / target) * 100);
  const clampedUsedPct = Math.min(100, consumedPct);
  const unitShort = getUnitShort();
  const unitLong = getUnitLong();

  // Sync top summary metrics with live todayStats & global unit
  const targetValEl = document.getElementById('calcTargetVal');
  const consumedValEl = document.getElementById('calcConsumedVal');
  const consumedPctEl = document.getElementById('calcConsumedPct');
  const remainingValEl = document.getElementById('calcRemainingVal');
  const usedBarEl = document.getElementById('calcUsedBar');
  const remainBarEl = document.getElementById('calcRemainBar');
  const targetMaxEl = document.getElementById('calcTargetMaxLabel');

  if (targetValEl) targetValEl.innerHTML = `${formatSugarValue(target)}<span style="font-size: 12px;">${unitShort}</span>`;
  if (consumedValEl) consumedValEl.innerHTML = `${formatSugarValue(consumed)}<span style="font-size: 12px;">${unitShort}</span>`;
  if (consumedPctEl) consumedPctEl.innerText = `${consumedPct}% Batas`;
  if (remainingValEl) remainingValEl.innerHTML = `${formatSugarValue(remainingQuota)}<span style="font-size: 12px;">${unitShort}</span>`;
  if (usedBarEl) usedBarEl.style.width = `${clampedUsedPct}%`;
  if (remainBarEl) remainBarEl.style.width = `${Math.max(0, 100 - clampedUsedPct)}%`;
  if (targetMaxEl) targetMaxEl.innerText = formatSugar(target);

  const prodKey = document.getElementById('calcProductSelect')?.value || 'boba';
  const portion = parseFloat(document.getElementById('portionRangeSlider')?.value) || 1.5;
  const recipe = CALC_RECIPES[prodKey] || CALC_RECIPES.boba;

  const totalSugarNum = Number((recipe.baseSugar * portion).toFixed(1));
  const totalMl = Math.round(recipe.baseMl * portion);
  const spoons = (totalSugarNum / 4).toFixed(1);
  const walkMinutes = Math.max(5, Math.round((totalSugarNum * 4) / 3.2));
  const halfSugarNum = totalSugarNum / 2;

  // Update labels
  const portionText = document.getElementById('portionValueText');
  if (portionText) portionText.innerText = `${portion} porsi (${totalMl}${prodKey === 'donut' ? 'g' : 'ml'})`;
  const portionBadge = document.getElementById('calcPortionMlBadge');
  if (portionBadge) portionBadge.innerText = `Ukuran: ${totalMl} ${prodKey === 'donut' ? 'g' : 'ml'}`;

  const sugarNum = document.getElementById('calcEstimatedSugar');
  if (sugarNum) sugarNum.innerHTML = `${formatSugarValue(totalSugarNum)} <span style="font-size: 18px;">${unitLong}</span>`;

  const spoonEq = document.getElementById('calcSpoonEquivalent');
  if (spoonEq) {
    spoonEq.innerText = appState.user.unit === 'g'
      ? `Setara ~${spoons} sendok teh gula pasir`
      : `Setara ${totalSugarNum.toFixed(1)} gram gula (~${spoons} sdt)`;
  }

  const burnEl = document.getElementById('calcBurnAdvice');
  if (burnEl) {
    burnEl.innerHTML = `<strong>Estimasi Aktivitas:</strong> Setara jalan santai ~${walkMinutes} menit (~${Math.round(totalSugarNum * 4)} kkal dari gula).`;
  }
  const altEl = document.getElementById('calcAltAdvice');
  if (altEl) {
    altEl.innerHTML = `<strong>Saran Alternatif:</strong> Pilih opsi 50% lebih sedikit gula (~${escapeHtml(formatSugar(halfSugarNum))} gula).`;
  }

  // Warning thresholds (numeric comparison)
  const isOver = totalSugarNum > remainingQuota;
  const overAmount = Math.max(0, totalSugarNum - remainingQuota);

  const container = document.getElementById('calcResultContainer');
  const pill = document.getElementById('calcWarningPill');
  const msg = document.getElementById('calcOverLimitMsg');
  const ring = document.getElementById('calcOverBadgeRing');
  const ringText = document.getElementById('calcOverBadgeText');

  if (isOver) {
    if (container) {
      container.style.borderColor = 'var(--danger-border)';
      container.style.background = 'var(--danger-bg)';
    }
    if (sugarNum) sugarNum.style.color = 'var(--danger)';
    if (pill) {
      pill.innerText = "Melebihi Batas";
      pill.className = "pill-badge pill-danger";
    }
    if (ring) {
      ring.style.borderColor = 'var(--danger)';
      ring.style.color = 'var(--danger)';
    }
    if (ringText) ringText.innerText = "LEBIH";
    if (msg) {
      msg.style.color = 'var(--danger)';
      msg.innerHTML = `<strong>Melebihi Jatah Aman Harian.</strong> Melebihi sisa kuota hari ini (${escapeHtml(formatSugar(remainingQuota))}) sebesar ${escapeHtml(formatSugar(overAmount))}.`;
    }
  } else {
    if (container) {
      container.style.borderColor = 'var(--primary-border)';
      container.style.background = 'var(--primary-soft)';
    }
    if (sugarNum) sugarNum.style.color = 'var(--primary-dark)';
    if (pill) {
      pill.innerText = "Dalam Batas Aman";
      pill.className = "pill-badge pill-success";
    }
    if (ring) {
      ring.style.borderColor = 'var(--primary)';
      ring.style.color = 'var(--primary-dark)';
    }
    if (ringText) ringText.innerText = "AMAN";
    if (msg) {
      msg.style.color = 'var(--primary-dark)';
      msg.innerHTML = `<strong>Masih Dalam Batas Aman.</strong> Tersisa ${escapeHtml(formatSugar(remainingQuota - totalSugarNum))} dari kuota harian Anda setelah konsumsi ini.`;
    }
  }
}

function logCalculatorResult() {
  const prodKey = document.getElementById('calcProductSelect')?.value || 'boba';
  const portion = parseFloat(document.getElementById('portionRangeSlider')?.value) || 1.5;
  const recipe = CALC_RECIPES[prodKey];
  const sugar = parseFloat((recipe.baseSugar * portion).toFixed(1));

  const newLog = {
    id: `log-${Date.now()}`,
    name: `${recipe.name} (${portion} porsi)`,
    brand: "Kalkulator Asupan",
    time: "Baru Saja",
    date: "2024-05-24",
    dayGroup: "Hari Ini",
    category: prodKey === 'donut' ? "camilan" : "minuman",
    sugar: sugar,
    serving: `${portion} porsi`,
    level: sugar > 20 ? "Tinggi" : (sugar > 10 ? "Sedang" : "Rendah"),
    color: sugar > 20 ? "#B91C1C" : (sugar > 10 ? "#D97706" : "#047857")
  };

  appState.historyItems.unshift(newLog);
  persistState();
  renderAllScreens();
  showToast(`"${newLog.name}" (+${formatSugar(sugar)} gula) dicatat ke riwayat konsumsi.`);
  navigateTo('screen-history');
}

function resetCalculator() {
  const slider = document.getElementById('portionRangeSlider');
  if (slider) slider.value = 1.0;
  updateCalculatorSimulation();
}

// ============================================================
// 9. HISTORY SCREEN
// ============================================================
function filterHistoryByCategory(category, btn) {
  appState.activeCategoryFilter = category;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderHistoryScreen();
}

function filterHistoryByTime(period) {
  appState.activeTimeFilter = period;
  ['today', 'week', 'month'].forEach(t => {
    const el = document.getElementById(`tabHist${t.charAt(0).toUpperCase() + t.slice(1)}`);
    if (el) {
      if (t === period) el.classList.add('active');
      else el.classList.remove('active');
    }
  });
  renderHistoryScreen();
}

function filterHistoryLogs() {
  renderHistoryScreen();
}

function resetHistoryFilters() {
  appState.activeCategoryFilter = 'all';
  appState.activeTimeFilter = 'month';
  const searchEl = document.getElementById('historySearchInput');
  if (searchEl) searchEl.value = '';
  document.querySelectorAll('.cat-pill').forEach((p, idx) => p.classList.toggle('active', idx === 0));
  filterHistoryByTime('month');
}

function renderHistoryScreen() {
  // Reconcile weekly summary card from live weekly trend & daily target
  const target = appState.todayStats.target || 30.0;
  const weeklyData = getLiveWeeklyTrend();
  const weeklyTotal = weeklyData.reduce((acc, d) => acc + d.sugar, 0);
  const weeklyAvg = weeklyTotal / weeklyData.length;
  const safeDaysCount = weeklyData.filter(d => d.sugar <= target).length;
  const weeklyBudget = target * weeklyData.length;
  const weeklyPct = Math.min(100, Math.round((weeklyTotal / weeklyBudget) * 100));
  const pctBelowTarget = Math.round(((target - weeklyAvg) / target) * 100);

  const wTotalEl = document.getElementById('historyWeeklyTotal');
  const wUnitEl = document.getElementById('historyWeeklyUnit');
  const wAvgEl = document.getElementById('historyWeeklyAvg');
  const wTargetEl = document.getElementById('historyWeeklyTarget');
  const wProgEl = document.getElementById('historyWeeklyProgress');
  const wStatusEl = document.getElementById('historyWeeklyStatusBadge');
  const wDaysEl = document.getElementById('historyWeeklyDays');
  const insightEl = document.getElementById('historyInsightBanner');

  if (wTotalEl) wTotalEl.innerText = formatSugarValue(weeklyTotal);
  if (wUnitEl) wUnitEl.innerText = getUnitLong();
  if (wAvgEl) wAvgEl.innerText = `${formatSugar(weeklyAvg)} / hari`;
  if (wTargetEl) wTargetEl.innerText = `${formatSugar(target)} / hari`;
  if (wProgEl) wProgEl.style.width = `${weeklyPct}%`;
  if (wStatusEl) {
    wStatusEl.innerText = `${safeDaysCount}/${weeklyData.length} Hari Aman`;
    wStatusEl.className = `pill-badge ${safeDaysCount >= 5 ? 'pill-success' : 'pill-warning'}`;
  }
  if (wDaysEl) {
    wDaysEl.innerHTML = weeklyData.map(d => {
      const over = d.sugar > target;
      return `<div style="${over ? 'color: var(--danger); font-weight: 700;' : ''}"><div>${escapeHtml(d.day)}</div><span style="font-size: 11px;">${formatSugarValue(d.sugar)}${getUnitShort()}</span></div>`;
    }).join('');
  }
  if (insightEl) {
    insightEl.innerText = pctBelowTarget >= 0
      ? `Rata-rata harian Anda minggu ini (${formatSugar(weeklyAvg)}) berada ${pctBelowTarget}% di bawah batas harian ${formatSugar(target)}.`
      : `Rata-rata harian Anda minggu ini (${formatSugar(weeklyAvg)}) melampaui batas harian ${formatSugar(target)} sebesar ${Math.abs(pctBelowTarget)}%.`;
  }

  const container = document.getElementById('historyLogsListContainer');
  if (!container) return;

  const searchQuery = (document.getElementById('historySearchInput')?.value || '').toLowerCase();
  
  let filtered = appState.historyItems.filter(item => {
    const matchesCat = appState.activeCategoryFilter === 'all' || item.category === appState.activeCategoryFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery) || item.brand.toLowerCase().includes(searchQuery);
    let matchesTime = true;
    if (appState.activeTimeFilter === 'today') {
      matchesTime = item.dayGroup === 'Hari Ini';
    } else if (appState.activeTimeFilter === 'week') {
      matchesTime = ['Hari Ini', 'Kemarin', 'Minggu Ini'].includes(item.dayGroup);
    }
    return matchesCat && matchesSearch && matchesTime;
  });

  // Group by dayGroup
  const groups = {};
  filtered.forEach(item => {
    if (!groups[item.dayGroup]) groups[item.dayGroup] = [];
    groups[item.dayGroup].push(item);
  });

  if (Object.keys(groups).length === 0) {
    container.innerHTML = `
      <div class="empty-state-box" role="status">
        <div class="empty-state-title">Tidak ada catatan yang cocok</div>
        <p class="empty-state-desc">Ubah kata kunci pencarian, kategori, atau rentang waktu untuk melihat riwayat konsumsi Anda.</p>
        <div class="empty-state-actions">
          <button type="button" class="btn-secondary" onclick="resetHistoryFilters()">Reset Filter</button>
          <button type="button" class="btn-primary" onclick="openManualLogModal()">Catat Manual</button>
        </div>
      </div>
    `;
    return;
  }

  const groupDates = {
    'Hari Ini': '24 Mei 2024',
    'Kemarin': '23 Mei 2024',
    'Minggu Ini': '19 Mei 2024',
    'Awal Bulan': '9 Mei 2024'
  };

  container.innerHTML = Object.entries(groups).map(([groupName, items]) => {
    const totalSugar = items.reduce((acc, cur) => acc + cur.sugar, 0);
    const dateSubtext = groupDates[groupName] || items[0]?.date || '';
    const isToday = groupName === 'Hari Ini';
    return `
      <div class="history-group-block">
        <div class="history-group-header">
          <div class="history-group-title-wrap">
            <span class="history-group-dot ${isToday ? 'is-today' : ''}"></span>
            <h2 class="history-group-title">${escapeHtml(groupName)}</h2>
            <span class="history-group-date">${escapeHtml(dateSubtext)}</span>
          </div>
          <span class="history-group-total ${isToday ? 'is-today' : ''}">Total: ${formatSugar(totalSugar)}</span>
        </div>
        ${items.map(item => {
          const svgIcon = getProductSvgIcon(item.name, item.category);
          const badgeClass = item.level === 'Rendah' ? 'pill-success' : (item.level === 'Sedang' ? 'pill-warning' : 'pill-danger');
          return `
            <div class="log-item-card">
              <button type="button" class="log-item-main" onclick="inspectHistoryItem('${escapeHtml(item.id)}')" aria-label="Lihat detail ${escapeHtml(item.name)}">
                <div class="log-item-left">
                  <div class="log-icon-thumb">
                    ${svgIcon}
                  </div>
                  <div class="log-item-details">
                    <h3>${escapeHtml(item.name)}</h3>
                    <div class="log-item-meta">
                      <span>${escapeHtml(item.serving)}</span>
                      <span>•</span>
                      <span>${escapeHtml(item.time)}</span>
                    </div>
                  </div>
                </div>
                <div class="log-sugar-amount">
                  <span class="val" style="color: ${item.level === 'Tinggi' ? 'var(--danger)' : (item.level === 'Sedang' ? 'var(--warning)' : 'var(--text-main)')};">${formatSugar(item.sugar)}</span>
                  <span class="pill-badge ${badgeClass}" style="margin-top: 4px;">${escapeHtml(item.level)}</span>
                </div>
              </button>
              <button type="button" class="log-delete-btn" onclick="deleteHistoryItem('${escapeHtml(item.id)}')" aria-label="Hapus catatan ${escapeHtml(item.name)}" title="Hapus catatan">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }).join('');
}

// ============================================================
// 10. TRENDS SCREEN
// ============================================================
function switchTrendPeriod(period) {
  appState.trendPeriod = period;
  appState.selectedTrendIndex = period === 'week' ? 2 : 2;
  const btnWeek = document.getElementById('tabTrendWeek');
  const btnMonth = document.getElementById('tabTrendMonth');
  if (period === 'week') {
    if (btnWeek) btnWeek.classList.add('active');
    if (btnMonth) btnMonth.classList.remove('active');
  } else {
    if (btnMonth) btnMonth.classList.add('active');
    if (btnWeek) btnWeek.classList.remove('active');
  }
  renderTrendsScreen();
}

function selectTrendBar(index) {
  appState.selectedTrendIndex = index;
  renderTrendsScreen();
}

function renderTrendsScreen() {
  const target = appState.todayStats.target || 30.0;
  const isWeek = appState.trendPeriod === 'week';
  const unitShort = getUnitShort();
  const avgEl = document.getElementById('trendAvgVal');
  const deltaEl = document.getElementById('trendDeltaBadge');
  const discEl = document.getElementById('trendDisciplineVal');
  const discTargetNoteEl = document.getElementById('trendDisciplineTargetNote');
  const headingEl = document.getElementById('trendChartHeading');
  const tooltipEl = document.getElementById('trendTooltipBanner');
  const barsContainer = document.getElementById('trendBarsContainer');

  if (!barsContainer) return;

  if (discTargetNoteEl) {
    discTargetNoteEl.innerText = `Di bawah target ${formatSugar(target)}`;
  }

  // Dynamic category & advice insights derived from appState.historyItems
  const catTotals = { minuman: 0, camilan: 0, bumbu: 0 };
  appState.historyItems.forEach(item => {
    const key = catTotals[item.category] !== undefined ? item.category : 'minuman';
    catTotals[key] += Number(item.sugar || 0);
  });
  const totalLoggedSugar = Object.values(catTotals).reduce((a, b) => a + b, 0);
  const catLabels = { minuman: 'Minuman Manis', camilan: 'Camilan & Kue', bumbu: 'Bumbu & Saus' };
  const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const [topCatKey, topCatSugar] = sortedCats[0] || ['minuman', 0];
  const topCatPct = totalLoggedSugar > 0 ? Math.round((topCatSugar / totalLoggedSugar) * 100) : 0;

  const topCatPctEl = document.getElementById('trendTopCategoryPct');
  const topCatDescEl = document.getElementById('trendTopCategoryDesc');
  const adviceBadgeEl = document.getElementById('trendAdviceBadge');
  const adviceDescEl = document.getElementById('trendAdviceDesc');

  if (topCatPctEl) {
    topCatPctEl.innerText = `${topCatPct}% Total`;
    topCatPctEl.className = `pill-badge ${topCatPct >= 60 ? 'pill-danger' : (topCatPct >= 40 ? 'pill-warning' : 'pill-success')}`;
  }
  if (topCatDescEl) {
    topCatDescEl.innerText = totalLoggedSugar > 0
      ? `Kategori ${catLabels[topCatKey]} menyumbang ${formatSugar(topCatSugar)} (${topCatPct}%) dari total ${formatSugar(totalLoggedSugar)} yang tercatat.`
      : 'Belum ada riwayat konsumsi yang tercatat untuk dianalisis per kategori.';
  }

  const highestItem = [...appState.historyItems].sort((a, b) => b.sugar - a.sugar)[0];
  if (adviceBadgeEl && adviceDescEl) {
    if (highestItem && highestItem.sugar > 0) {
      const potentialSave = Number((highestItem.sugar * 0.5).toFixed(1));
      adviceBadgeEl.innerText = `Hemat ~${formatSugar(potentialSave)}/sajian`;
      adviceDescEl.innerText = `Memilih versi setengah gula atau tanpa pemanis tambahan untuk "${highestItem.name}" dapat memangkas sekitar ${formatSugar(potentialSave)} sekali konsumsi.`;
    } else {
      adviceBadgeEl.innerText = 'Pola Terjaga';
      adviceDescEl.innerText = 'Pertahankan konsumsi minuman rendah gula dan cek label gizi BPOM sebelum membeli.';
    }
  }

  const maxScale = Math.max(40, target + 10);
  const maxBarPx = 112;
  const thresholdBottomPx = Math.round((target / maxScale) * maxBarPx) + 28;

  if (isWeek) {
    const data = getLiveWeeklyTrend();
    const total = data.reduce((acc, d) => acc + d.sugar, 0);
    const avg = total / data.length;
    const safeDays = data.filter(d => d.sugar <= target).length;
    const pctBelow = Math.round(((target - avg) / target) * 100);
    const activeIdx = Math.min(appState.selectedTrendIndex, data.length - 1);
    const selected = data[activeIdx] || data[0];

    if (avgEl) avgEl.innerHTML = `${formatSugarValue(avg)} <span style="font-size: 12px; color: var(--text-muted);">${unitShort}/hari</span>`;
    if (deltaEl) {
      deltaEl.innerText = pctBelow >= 0 ? `${pctBelow}% di bawah batas` : `${Math.abs(pctBelow)}% di atas batas`;
      deltaEl.className = `pill-badge ${pctBelow >= 0 ? 'pill-success' : 'pill-danger'}`;
    }
    if (discEl) discEl.innerHTML = `${safeDays} <span style="font-size: 13px; color: var(--text-muted);">/ ${data.length} Hari</span>`;
    if (headingEl) headingEl.innerText = 'Distribusi Mingguan (16–22 Mei)';

    if (tooltipEl && selected) {
      const diff = selected.sugar - target;
      const diffText = diff > 0
        ? `(+${formatSugar(diff)} di atas batas ${formatSugar(target)})`
        : `(${formatSugar(Math.abs(diff))} di bawah batas ${formatSugar(target)})`;
      tooltipEl.innerText = `${selected.day}, ${selected.date}: ${formatSugar(selected.sugar)} ${diffText}`;
    }

    barsContainer.innerHTML = `
      <div class="chart-threshold-dash" style="bottom: ${thresholdBottomPx}px;"></div>
      <span style="position: absolute; right: 0; bottom: ${thresholdBottomPx + 4}px; font-size: 11px; color: var(--danger); font-weight: 700; z-index: 6;">Batas ${formatSugar(target)}</span>
      ${data.map((d, idx) => {
        const barH = Math.max(12, Math.round((Math.min(d.sugar, maxScale) / maxScale) * maxBarPx));
        const isOver = d.sugar > target;
        const isSel = idx === activeIdx;
        return `
          <button type="button" class="chart-bar-column ${isSel ? 'selected' : ''}" onclick="selectTrendBar(${idx})" aria-label="${escapeHtml(d.day)} ${escapeHtml(d.date)}: ${escapeHtml(formatSugar(d.sugar))}">
            <div class="chart-bar-stem ${isOver ? 'stem-over' : ''}" style="height: ${barH}px;"></div>
            <span style="font-size: 11px; color: ${isOver ? 'var(--danger)' : 'var(--text-muted)'}; font-weight: ${isOver || isSel ? '700' : '500'};">${escapeHtml(d.day)}</span>
          </button>
        `;
      }).join('')}
    `;
  } else {
    const data = appState.monthlyTrend;
    const totalDays = data.reduce((acc, w) => acc + w.totalDays, 0);
    const totalSugar = data.reduce((acc, w) => acc + w.totalSugar, 0);
    const avg = totalSugar / totalDays;
    const safeDays = data.reduce((acc, w) => acc + w.safeDays, 0);
    const pctBelow = Math.round(((target - avg) / target) * 100);
    const activeIdx = Math.min(appState.selectedTrendIndex, data.length - 1);
    const selected = data[activeIdx] || data[0];

    if (avgEl) avgEl.innerHTML = `${formatSugarValue(avg)} <span style="font-size: 12px; color: var(--text-muted);">${unitShort}/hari</span>`;
    if (deltaEl) {
      deltaEl.innerText = pctBelow >= 0 ? `${pctBelow}% di bawah batas` : `${Math.abs(pctBelow)}% di atas batas`;
      deltaEl.className = `pill-badge ${pctBelow >= 0 ? 'pill-success' : 'pill-danger'}`;
    }
    if (discEl) discEl.innerHTML = `${safeDays} <span style="font-size: 13px; color: var(--text-muted);">/ ${totalDays} Hari</span>`;
    if (headingEl) headingEl.innerText = 'Rata-rata Harian Bulanan (Mei 2024)';

    if (tooltipEl && selected) {
      tooltipEl.innerText = `${selected.date}: rata-rata ${formatSugar(selected.avgDaily)}/hari (${selected.safeDays}/${selected.totalDays} hari aman)`;
    }

    barsContainer.innerHTML = `
      <div class="chart-threshold-dash" style="bottom: ${thresholdBottomPx}px;"></div>
      <span style="position: absolute; right: 0; bottom: ${thresholdBottomPx + 4}px; font-size: 11px; color: var(--danger); font-weight: 700; z-index: 6;">Batas ${formatSugar(target)}</span>
      ${data.map((w, idx) => {
        const barH = Math.max(12, Math.round((Math.min(w.avgDaily, maxScale) / maxScale) * maxBarPx));
        const isOver = w.avgDaily > target;
        const isSel = idx === activeIdx;
        return `
          <button type="button" class="chart-bar-column ${isSel ? 'selected' : ''}" onclick="selectTrendBar(${idx})" aria-label="${escapeHtml(w.date)}: rata-rata ${escapeHtml(formatSugar(w.avgDaily))} per hari">
            <div class="chart-bar-stem ${isOver ? 'stem-over' : ''}" style="height: ${barH}px; width: 32px;"></div>
            <span style="font-size: 11px; color: ${isOver ? 'var(--danger)' : 'var(--text-muted)'}; font-weight: ${isOver || isSel ? '700' : '500'};">${escapeHtml(w.day)}</span>
          </button>
        `;
      }).join('')}
    `;
  }
}

// ============================================================
// 11. NOTIFICATIONS & REMINDERS SCREEN
// ============================================================
function renderNotificationsScreen() {
  const activeCount = appState.schedules.filter(s => s.active).length;
  const activeCountEl = document.getElementById('activeSchedulesCount');
  const activeBadgeEl = document.getElementById('activeSchedulesStatusBadge');
  if (activeCountEl) activeCountEl.innerText = `${activeCount} Jadwal Aktif`;
  if (activeBadgeEl) {
    activeBadgeEl.innerText = activeCount > 0 ? 'Aktif' : 'Nonaktif';
    activeBadgeEl.className = `pill-badge ${activeCount > 0 ? 'pill-success' : 'pill-neutral'}`;
  }

  const notifContainer = document.getElementById('notificationsListContainer');
  if (notifContainer) {
    if (appState.notifications.length === 0) {
      notifContainer.innerHTML = `
        <div class="empty-state-box" role="status">
          <div class="empty-state-title">Tidak ada notifikasi baru</div>
          <p class="empty-state-desc">Pengingat asupan dan ringkasan harian Anda akan muncul di sini sesuai jadwal aktif.</p>
        </div>
      `;
    } else {
      notifContainer.innerHTML = appState.notifications.map(n => {
        const svgIcon = getNotifSvgIcon(n.title, n.tag);
        const iconColor = n.title.includes('Peringatan') ? 'var(--warning)' : 'var(--text-body)';

        return `
          <div class="notif-item-card" style="opacity: ${n.read ? '0.78' : '1'};">
            <div class="notif-header-row">
              <div class="notif-title-wrap">
                <span style="display: flex; align-items: center; color: ${iconColor};">${svgIcon}</span>
                <h3 class="notif-title">${escapeHtml(n.title)}</h3>
                ${!n.read ? `<span aria-label="Belum dibaca" class="notif-unread-dot"></span>` : ''}
              </div>
              <span class="notif-time">${escapeHtml(n.time)}</span>
            </div>
            <p class="notif-body">${escapeHtml(n.body || n.desc || "")}</p>
            <div class="notif-card-footer">
              <div><span class="pill-badge pill-neutral">${escapeHtml(n.tag)}</span></div>
              <div class="notif-card-actions">
                <button type="button" class="notif-action-btn notif-action-primary" onclick="handleNotificationAction('${escapeHtml(n.id)}')">${escapeHtml(n.actionText || 'Buka')}</button>
                ${!n.read ? `<button type="button" class="notif-action-btn notif-action-muted" onclick="markNotificationRead('${escapeHtml(n.id)}')">Tandai Dibaca</button>` : `<span class="notif-read-label">Sudah dibaca</span>`}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  const schContainer = document.getElementById('schedulesListContainer');
  if (schContainer) {
    schContainer.innerHTML = appState.schedules.map(s => `
      <div class="setting-list-row" style="padding: 10px 0;">
        <div>
          <div class="schedule-row-title">${escapeHtml(s.name)}</div>
          <div class="schedule-row-desc">${escapeHtml(s.desc)}</div>
        </div>
        <label class="toggle-switch-ios">
          <input type="checkbox" aria-label="${escapeHtml(s.name)}" ${s.active ? 'checked' : ''} onchange="toggleSchedule('${escapeHtml(s.id)}', this.checked)">
          <span class="toggle-track"></span>
        </label>
      </div>
    `).join('');
  }

  updateHomeNotifDot();
}

function toggleSchedule(id, active) {
  const item = appState.schedules.find(s => s.id === id);
  if (item) item.active = active;
  persistState();
  renderNotificationsScreen();
  renderProfileScreen();
}

function markNotificationRead(id) {
  const notif = appState.notifications.find(n => n.id === id);
  if (notif) notif.read = true;
  persistState();
  renderNotificationsScreen();
}

function markAllNotificationsRead() {
  appState.notifications.forEach(n => n.read = true);
  persistState();
  renderNotificationsScreen();
}

function handleNotificationAction(notifId) {
  markNotificationRead(notifId);
  if (notifId === 'notif-2') {
    navigateTo('screen-smartscan');
  } else if (notifId === 'notif-3') {
    navigateTo('screen-trends');
  } else {
    navigateTo('screen-home');
  }
}

// ============================================================
// 12. PROFILE & SETTINGS
// ============================================================
function renderProfileScreen() {
  const consumed = recomputeTodayConsumed();
  const target = appState.user.dailyTarget || appState.todayStats.target || 30.0;
  const loadPct = Math.round((consumed / target) * 100);
  const spoons = (target / 12).toFixed(1);
  const weight = appState.user.weight || 64;
  const height = appState.user.height || 172;
  const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
  const bmiVal = Number(bmi);
  const bmiLabel = bmiVal < 18.5 ? 'Kurang' : (bmiVal < 23 ? 'Normal' : (bmiVal < 25 ? 'Batas Atas' : 'Berlebih'));
  const activeSchedules = appState.schedules.filter(s => s.active).length;

  const sugarLoadEl = document.getElementById('profileSugarLoadVal');
  if (sugarLoadEl) {
    sugarLoadEl.innerText = `${loadPct}%`;
    sugarLoadEl.style.color = loadPct > 100 ? 'var(--danger)' : (loadPct >= 75 ? 'var(--warning)' : 'var(--primary)');
  }

  const weightEl = document.getElementById('profileWeightVal');
  if (weightEl) weightEl.innerHTML = `${weight} <small style="font-size: 11px; font-weight: 600; color: #64748B;">kg</small>`;

  const heightEl = document.getElementById('profileHeightVal');
  if (heightEl) heightEl.innerHTML = `${height} <small style="font-size: 11px; font-weight: 600; color: #64748B;">cm</small>`;

  const targetText = document.getElementById('profileDailyTargetText');
  if (targetText) targetText.innerText = formatSugarValue(target);

  const targetUnit = document.getElementById('profileDailyTargetUnit');
  if (targetUnit) targetUnit.innerText = `${getUnitLong()} / hari`;

  const targetSpoons = document.getElementById('profileDailyTargetSpoons');
  if (targetSpoons) {
    targetSpoons.innerText = appState.user.unit === 'g'
      ? `≈ ${spoons} sdm`
      : `= ${target.toFixed(1)} gram`;
  }

  const bioEl = document.getElementById('profileBiometricSummary');
  if (bioEl) bioEl.innerText = `BB: ${weight} kg, TB: ${height} cm (IMT: ${bmi} ${bmiLabel})`;

  const notifSumEl = document.getElementById('profileNotifSummary');
  if (notifSumEl) notifSumEl.innerText = `${activeSchedules} jadwal pengingat aktif`;

  const unitBadge = document.getElementById('profileUnitBadge');
  if (unitBadge) {
    unitBadge.innerText = appState.user.unit === 'g' ? 'Gram (g)' : (appState.user.unit === 'sdt' ? 'Sendok Teh (sdt)' : 'Sendok Makan (sdm)');
  }

  const tagEl = document.getElementById('profileHealthTagText');
  if (tagEl && appState.user.title) {
    tagEl.innerText = appState.user.title;
  }

  renderProfileWatchlist();
}

function renderProfileWatchlist() {
  const container = document.getElementById('profileWatchlistContainer');
  const countBadge = document.getElementById('profileWatchlistCount');
  const savedProducts = appState.watchlist
    .map(id => findProductById(id))
    .filter(Boolean);

  if (countBadge) {
    countBadge.innerText = `${savedProducts.length} Tersimpan`;
    countBadge.className = `pill-badge ${savedProducts.length > 0 ? 'pill-success' : 'pill-neutral'}`;
  }

  if (!container) return;

  if (savedProducts.length === 0) {
    container.innerHTML = `
      <div class="watchlist-empty">
        <div>
          <div class="watchlist-item-title">Belum ada produk dipantau</div>
          <div class="watchlist-item-sub">Simpan produk dari Analisis Produk untuk membandingkan kadar gulanya.</div>
        </div>
        <button type="button" class="watchlist-empty-btn" onclick="navigateTo('screen-smartscan')">Pindai</button>
      </div>
    `;
    return;
  }

  container.innerHTML = savedProducts.map(prod => `
    <div class="watchlist-row">
      <button type="button" class="watchlist-open-btn" onclick="openWatchlistProduct('${escapeHtml(prod.id)}')" aria-label="Buka analisis ${escapeHtml(prod.name)}">
        <div class="profile-row-body">
          <div class="watchlist-item-title">${escapeHtml(prod.name)}</div>
          <div class="watchlist-item-sub">${escapeHtml(prod.servingSize)} • ${escapeHtml(formatSugar(prod.sugarPerServing))} gula</div>
        </div>
        <span class="pill-badge ${prod.sugarPerServing > 20 ? 'pill-danger' : (prod.sugarPerServing > 10 ? 'pill-warning' : 'pill-success')}">${escapeHtml(formatSugar(prod.sugarPerServing))}</span>
      </button>
      <button type="button" class="log-delete-btn" onclick="removeFromWatchlist('${escapeHtml(prod.id)}')" aria-label="Hapus ${escapeHtml(prod.name)} dari daftar pantauan" title="Hapus dari daftar pantauan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  `).join('');
}

function openWatchlistProduct(prodId) {
  const prod = findProductById(prodId);
  if (!prod) return;
  loadProductAnalysisScreen(prod);
  navigateTo('screen-product-analysis');
}

function removeFromWatchlist(prodId) {
  const prod = findProductById(prodId);
  appState.watchlist = appState.watchlist.filter(id => id !== prodId);
  persistState();
  renderProfileWatchlist();
  if (appState.currentScannedProduct && appState.currentScannedProduct.id === prodId) {
    updateBookmarkUI(prodId);
  }
  showToast(`"${prod ? prod.name : 'Produk'}" dihapus dari daftar pantauan.`);
}

function cycleMeasuringUnit() {
  if (appState.user.unit === 'g') appState.user.unit = 'sdt';
  else if (appState.user.unit === 'sdt') appState.user.unit = 'sdm';
  else appState.user.unit = 'g';
  persistState();
  renderAllScreens();
  const unitLabel = appState.user.unit === 'g' ? 'Gram (g)' : (appState.user.unit === 'sdt' ? 'Sendok Teh (sdt)' : 'Sendok Makan (sdm)');
  showToast(`Satuan ukur diubah ke ${unitLabel}.`);
}

// ============================================================
// 13. MODALS (MANUAL LOG, REMINDER, FIGMA COMPARE)
// ============================================================
function openManualLogModal() {
  setFormError('manualLogError', '', ['manualLogName', 'manualLogSugar']);
  openModalElement('manualLogModal');
}

function closeManualLogModal() {
  closeModalElement('manualLogModal');
}

function handleManualLogSubmit(e) {
  e.preventDefault();
  const name = (document.getElementById('manualLogName')?.value || '').trim();
  const sugar = parseFloat(document.getElementById('manualLogSugar')?.value);
  const cat = document.getElementById('manualLogCategory')?.value || 'minuman';
  const time = (document.getElementById('manualLogTime')?.value || '').trim() || "Baru Saja";

  setFormError('manualLogError', '', ['manualLogName', 'manualLogSugar']);
  if (name.length < 2) {
    setFormError('manualLogError', 'Masukkan nama makanan atau minuman minimal 2 karakter.', ['manualLogName']);
    return;
  }
  if (Number.isNaN(sugar) || sugar < 0 || sugar > 200) {
    setFormError('manualLogError', 'Masukkan kadar gula antara 0 hingga 200 gram.', ['manualLogSugar']);
    return;
  }

  const newLog = {
    id: `log-${Date.now()}`,
    name: name,
    brand: "Catatan Manual",
    time: time,
    date: "2024-05-24",
    dayGroup: "Hari Ini",
    category: cat,
    sugar: Number(sugar.toFixed(1)),
    serving: "1 porsi",
    level: sugar > 20 ? "Tinggi" : (sugar > 10 ? "Sedang" : "Rendah"),
    color: sugar > 20 ? "#DC2626" : (sugar > 10 ? "#D97706" : "#059669")
  };

  appState.historyItems.unshift(newLog);
  persistState();

  const form = document.getElementById('manualLogForm');
  if (form) form.reset();
  closeManualLogModal();
  renderAllScreens();
  showToast(`"${name}" (+${formatSugar(newLog.sugar)} gula) dicatat ke hari ini.`);
  navigateTo('screen-home');
}

function openAddReminderModal() {
  setFormError('addReminderError', '', ['reminderTitle', 'reminderTime']);
  openModalElement('addReminderModal');
}

function closeAddReminderModal() {
  closeModalElement('addReminderModal');
}

function handleAddReminderSubmit(e) {
  e.preventDefault();
  const title = (document.getElementById('reminderTitle')?.value || '').trim();
  const time = (document.getElementById('reminderTime')?.value || '').trim();

  setFormError('addReminderError', '', ['reminderTitle', 'reminderTime']);
  if (title.length < 2) {
    setFormError('addReminderError', 'Masukkan judul pengingat minimal 2 karakter.', ['reminderTitle']);
    return;
  }
  if (!time) {
    setFormError('addReminderError', 'Pilih waktu pengingat yang valid.', ['reminderTime']);
    return;
  }

  appState.schedules.push({
    id: `sch-${Date.now()}`,
    name: title,
    desc: `Jadwal otomatis ${time} WIB`,
    active: true
  });
  persistState();

  const form = document.getElementById('addReminderForm');
  if (form) form.reset();
  closeAddReminderModal();
  renderNotificationsScreen();
  renderProfileScreen();
  showToast(`Pengingat "${title}" (${time} WIB) diaktifkan.`);
}

// ============================================================
// 14. APP INITIALIZATION ON DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Keyboard Escape & backdrop click close for all modals (WCAG / R-32)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => {
        closeModalElement(modal.id);
      });
    }
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModalElement(modal.id);
      }
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopSmartScanCamera();
    }
  });

  // Restore persisted state & initialize data across all screens
  loadPersistedState();
  renderAllScreens();
  if (typeof goToOnboardingSlide === 'function') {
    goToOnboardingSlide(0);
  }

  // Set default view
  navigateTo('screen-home');
});
