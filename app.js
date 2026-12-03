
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
      watchlist: appState.watchlist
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
    appState.todayStats.target = appState.user.dailyTarget || appState.todayStats.target || 30.0;
  } catch (_) {
    // Corrupted JSON falls back cleanly to initial state
  }
}

function renderAllScreens() {
  recomputeTodayConsumed();
  switchScanSample(appState.currentScannedProduct.id);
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

    // Trigger screen-specific initializers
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
                <div class="log-icon-thumb" style="background: var(--bg-subtle); color: var(--text-body); width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  ${svgIcon}
                </div>
                <div class="log-item-details">
                  <h5>${escapeHtml(item.name)}</h5>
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
// 6. SMARTSCAN & KAMERA OCR SIMULATION
// ============================================================
function switchScanSample(productId) {
  const prod = window.SWEET_LIMIT_DATA.productsCatalog.find(p => p.id === productId);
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

  if (ocrServing) ocrServing.innerText = `Takaran Saji: ${prod.servingSize}`;
  if (ocrSugar) {
    ocrSugar.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" style="display:inline-block; vertical-align:middle;"><polyline points="20 6 9 17 4 12"/></svg><span>Terbaca Jelas: Gula Total ${escapeHtml(formatSugar(prod.sugarPerServing))}</span>`;
  }
  if (prodName) prodName.innerText = prod.name;
  if (sugarVal) {
    sugarVal.innerText = `${formatSugar(prod.sugarPerServing)} Gula`;
    sugarVal.className = `pill-badge ${prod.sugarPerServing > 20 ? 'pill-danger' : (prod.sugarPerServing > 10 ? 'pill-warning' : 'pill-success')}`;
  }
  if (percentText) percentText.innerText = `${pct}% dari batas harian (${formatSugar(target)})`;
  if (servingText) servingText.innerText = prod.servingDetails;
}

function triggerScanSimulation() {
  const laser = document.querySelector('.scanner-laser');
  const overlay = document.getElementById('scanLoadingOverlay');
  const shutterBtn = document.getElementById('scanShutterBtn');

  if (laser) {
    laser.style.animation = 'none';
    void laser.offsetWidth;
    laser.style.animation = 'laserScan 1.1s ease-in-out';
  }
  if (overlay) overlay.classList.add('active');
  if (shutterBtn) {
    shutterBtn.disabled = true;
    shutterBtn.setAttribute('aria-busy', 'true');
  }

  setTimeout(() => {
    if (overlay) overlay.classList.remove('active');
    if (shutterBtn) {
      shutterBtn.disabled = false;
      shutterBtn.removeAttribute('aria-busy');
    }
    const prod = appState.currentScannedProduct;
    showToast(`Label gizi terbaca: ${prod ? prod.name : 'Produk'} (${formatSugar(prod ? prod.sugarPerServing : 18.0)} gula).`);
  }, 800);
}

function toggleFlashlight() {
  const vf = document.getElementById('cameraViewfinder');
  if (vf) {
    if (vf.style.filter === 'brightness(1.3)') {
      vf.style.filter = 'none';
    } else {
      vf.style.filter = 'brightness(1.3)';
    }
  }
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
  if (prod.id === 'prod-apple-tea') {
    return `<img src="assets/product_tea_apple.png" alt="${escapeHtml(prod.name)}" class="product-arch-img">`;
  }
  if (prod.id === 'prod-jasmine-tea') {
    return `<img src="assets/icon_tea.png" alt="${escapeHtml(prod.name)}" class="product-arch-img">`;
  }
  if (prod.id === 'prod-boba-brown') {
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

  // Nutrition Table (BPOM label shows grams; total sugar respects global unit with gram ref when needed)
  setText('tableServing', prod.servingDetails);
  setHtml('tableCalories', `${escapeHtml(prod.calories)} <span style="font-size: 11px; font-weight: 600;">kkal</span>`);
  setHtml('tableSodium', `${escapeHtml(prod.sodium)} <span style="font-size: 11px; font-weight: 600;">mg</span>`);
  setText('tableSugarTotal', formatSugar(prod.sugarPerServing));
  setText('tableSucrose', formatSugar(prod.sucrose));
  setText('tableGlucose', formatSugar(prod.naturalGlucose));

  // Alternatives list (XSS-safe)
  const altContainer = document.getElementById('prodAlternativesContainer');
  if (altContainer && Array.isArray(prod.alternatives)) {
    altContainer.innerHTML = prod.alternatives.map(alt => `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div class="log-icon-thumb" style="background: #ECFDF5; color: var(--primary); width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
          </div>
          <div>
            <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">${escapeHtml(alt.name)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${escapeHtml(alt.desc)}</div>
          </div>
        </div>
        <span class="pill-badge pill-success" style="font-size: 11px; font-weight: 700;">${escapeHtml(alt.sugar)}</span>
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
    return `
      <div style="margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span style="width: 7px; height: 7px; border-radius: 50%; background: ${groupName === 'Hari Ini' ? 'var(--primary)' : '#94A3B8'};"></span>
            <strong style="font-size: 13px; font-weight: 700; color: var(--text-main);">${escapeHtml(groupName)}</strong>
            <span style="font-size: 11px; color: var(--text-muted);">${escapeHtml(dateSubtext)}</span>
          </div>
          <span style="font-size: 11.5px; color: ${groupName === 'Hari Ini' ? 'var(--primary-dark)' : 'var(--text-muted)'}; font-weight: 700;">Total: ${formatSugar(totalSugar)}</span>
        </div>
        ${items.map(item => {
          const svgIcon = getProductSvgIcon(item.name, item.category);
          const badgeClass = item.level === 'Rendah' ? 'pill-success' : (item.level === 'Sedang' ? 'pill-warning' : 'pill-danger');
          return `
            <div class="log-item-card">
              <button type="button" class="log-item-main" onclick="inspectHistoryItem('${escapeHtml(item.id)}')" aria-label="Lihat detail ${escapeHtml(item.name)}">
                <div class="log-item-left">
                  <div class="log-icon-thumb" style="background: var(--bg-subtle); color: var(--text-body); width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    ${svgIcon}
                  </div>
                  <div class="log-item-details">
                    <h5>${escapeHtml(item.name)}</h5>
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
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 4px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="display: flex; align-items: center; color: ${iconColor};">${svgIcon}</span>
                <h5 style="font-family: var(--font-heading); font-size: 13px; font-weight: 600; color: var(--text-main);">${escapeHtml(n.title)}</h5>
                ${!n.read ? `<span aria-label="Belum dibaca" style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); flex-shrink: 0;"></span>` : ''}
              </div>
              <span style="font-size: 11px; color: var(--text-muted); white-space: nowrap;">${escapeHtml(n.time)}</span>
            </div>
            <p style="font-size: 12px; color: var(--text-body); line-height: 1.45; margin-bottom: 4px;">${escapeHtml(n.body || n.desc || "")}</p>
            <div class="notif-card-footer">
              <div><span class="pill-badge pill-neutral">${escapeHtml(n.tag)}</span></div>
              <div class="notif-card-actions">
                <button type="button" class="notif-action-btn notif-action-primary" onclick="handleNotificationAction('${escapeHtml(n.id)}')">${escapeHtml(n.actionText || 'Buka')}</button>
                ${!n.read ? `<button type="button" class="notif-action-btn notif-action-muted" onclick="markNotificationRead('${escapeHtml(n.id)}')">Tandai Dibaca</button>` : `<span style="color: var(--text-muted); font-size: 12px; font-weight: 500;">Sudah dibaca</span>`}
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
          <div style="font-size: 12.5px; font-weight: 600;">${escapeHtml(s.name)}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${escapeHtml(s.desc)}</div>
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
  const catalog = window.SWEET_LIMIT_DATA?.productsCatalog || [];
  const savedProducts = appState.watchlist
    .map(id => catalog.find(p => p.id === id))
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
          <div style="font-size: 12.5px; font-weight: 600; color: var(--text-main);">Belum ada produk dipantau</div>
          <div style="font-size: 11.5px; color: var(--text-muted);">Simpan produk dari Analisis Produk untuk membandingkan kadar gulanya.</div>
        </div>
        <button type="button" class="watchlist-empty-btn" onclick="navigateTo('screen-smartscan')">Pindai</button>
      </div>
    `;
    return;
  }

  container.innerHTML = savedProducts.map(prod => `
    <div class="watchlist-row">
      <button type="button" class="watchlist-open-btn" onclick="openWatchlistProduct('${escapeHtml(prod.id)}')" aria-label="Buka analisis ${escapeHtml(prod.name)}">
        <div style="min-width: 0;">
          <div style="font-size: 13px; font-weight: 600; color: var(--text-main); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(prod.name)}</div>
          <div style="font-size: 11.5px; color: var(--text-muted);">${escapeHtml(prod.servingSize)} • ${escapeHtml(formatSugar(prod.sugarPerServing))} gula</div>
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
  const prod = window.SWEET_LIMIT_DATA.productsCatalog.find(p => p.id === prodId);
  if (!prod) return;
  loadProductAnalysisScreen(prod);
  navigateTo('screen-product-analysis');
}

function removeFromWatchlist(prodId) {
  const prod = window.SWEET_LIMIT_DATA.productsCatalog.find(p => p.id === prodId);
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

  // Restore persisted state & initialize data across all screens
  loadPersistedState();
  renderAllScreens();
  if (typeof goToOnboardingSlide === 'function') {
    goToOnboardingSlide(0);
  }

  // Set default view
  navigateTo('screen-home');
});
