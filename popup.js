const statusBadge = document.getElementById('statusBadge');
const feedbackToggleBtn = document.getElementById('feedbackToggleBtn');
const feedbackPanel = document.getElementById('feedbackPanel');
const feedbackNameInput = document.getElementById('feedbackNameInput');
const feedbackMsgInput = document.getElementById('feedbackMsgInput');
const sendFeedbackBtn = document.getElementById('sendFeedbackBtn');
const cancelFeedbackBtn = document.getElementById('cancelFeedbackBtn');
const feedbackStatus = document.getElementById('feedbackStatus');

const helpToggleBtn = document.getElementById('helpToggleBtn');
const helpPanel = document.getElementById('helpPanel');
const scheduleBar = document.getElementById('scheduleBar');
const clockStrip = document.getElementById('clockStrip');
const clockStatusText = document.getElementById('clockStatusText');
const recheckClockBtn = document.getElementById('recheckClockBtn');
const arpDateStrip = document.getElementById('arpDateStrip');
const arpDateText = document.getElementById('arpDateText');
const useArpDateBtn = document.getElementById('useArpDateBtn');

const updateBanner = document.getElementById('updateBanner');
const updateBannerText = document.getElementById('updateBannerText');
const reloadExtBtn = document.getElementById('reloadExtBtn');
const armAnywayBtn = document.getElementById('armAnywayBtn');
const alertBanner = document.getElementById('alertBanner');

const savedTripsSelect = document.getElementById('savedTripsSelect');
const openSaveBtn = document.getElementById('openSaveBtn');
const deleteTripBtn = document.getElementById('deleteTripBtn');
const savePanel = document.getElementById('savePanel');
const tripNameInput = document.getElementById('tripNameInput');
const confirmSaveBtn = document.getElementById('confirmSaveBtn');
const cancelSaveBtn = document.getElementById('cancelSaveBtn');

const modeSelect = document.getElementById('modeSelect');
const quotaSelect = document.getElementById('quotaSelect');
const fromInput = document.getElementById('fromInput');
const toInput = document.getElementById('toInput');
const dateInput = document.getElementById('dateInput');
const trainInput = document.getElementById('trainInput');
const classSelect = document.getElementById('classSelect');
const backupClassSelect = document.getElementById('backupClassSelect');
const backupClassHint = document.getElementById('backupClassHint');

const paymentMethodSelect = document.getElementById('paymentMethodSelect');
const netbankingBankWrap = document.getElementById('netbankingBankWrap');
const netbankingBankSelect = document.getElementById('netbankingBankSelect');
const paymentHint = document.getElementById('paymentHint');

const psgnSectionLabel = document.getElementById('psgnSectionLabel');
const psgnList = document.getElementById('psgnList');
const addPsgnBtn = document.getElementById('addPsgnBtn');
const reservationChoiceSelect = document.getElementById('reservationChoiceSelect');
const resChoiceHint = document.getElementById('resChoiceHint');

const copyTripBtn = document.getElementById('copyTripBtn');
const pasteTripBtn = document.getElementById('pasteTripBtn');
const pastePanel = document.getElementById('pastePanel');
const pasteTextarea = document.getElementById('pasteTextarea');
const applyPasteBtn = document.getElementById('applyPasteBtn');
const cancelPasteBtn = document.getElementById('cancelPasteBtn');

const armBtn = document.getElementById('armBtn');
const stopBtn = document.getElementById('stopBtn');
const feedbackEl = document.getElementById('feedback');

const REPO_RAW_BASE = 'https://raw.githubusercontent.com/nirmitbansal/Vande-Sisters-Extension/main';
const FEEDBACK_URL = 'https://formspree.io/f/mwlblkwl';

const ALL_CLASSES = ['SL', '3E', '3A', '2A', '1A', 'CC', 'EC', '2S'];
const NETBANKING_BANKS = [
  'City Union Bank',
  'Punjab National Bank',
  'IDFC First Bank',
  'Canara Bank',
  'Indian Bank',
  'Kotak Mahindra Bank',
  'Karur Vysya Bank',
  'State Bank of India'
];
const MAX_PASSENGERS_GENERAL = 6;
const MAX_PASSENGERS_TATKAL = 4;

const RESERVATION_CHOICES = {
  NONE: { value: '', label: 'None (No Preference)' },
  SAME_COACH: {
    value: 'Book, only if all berths are allotted in same coach.',
    label: 'Book, only if all berths are allotted in same coach.'
  },
  ONE_LOWER: {
    value: 'Book, only if at least 1 lower berth is allotted.',
    label: 'Book, only if at least 1 lower berth is allotted.'
  },
  TWO_LOWER: {
    value: 'Book, only if 2 lower berths are allotted.',
    label: 'Book, only if 2 lower berths are allotted.'
  }
};

let savedTrips = [];
let activeAlert = null;
let feedbackTimer = null;
let lastArpDateIso = '';
let istClockOffsetMs = 0;

function showFeedback(msg, isError = false, durationMs = 3400) {
  feedbackEl.textContent = msg;
  feedbackEl.className = isError ? 'feedback err' : 'feedback ok';
  if (feedbackTimer) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    feedbackEl.className = 'feedback';
    feedbackEl.textContent = '';
  }, durationMs);
}

function isTatkalSelected() {
  return quotaSelect.value.toUpperCase().includes('TATKAL');
}

function getMaxPassengersForQuota() {
  return isTatkalSelected() ? MAX_PASSENGERS_TATKAL : MAX_PASSENGERS_GENERAL;
}

function isoToDdMmYyyy(iso) {
  const m = (iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

function anyDateToIso(dateStr) {
  const parts = (dateStr || '').trim().split(/[\/\-]/);
  if (parts.length !== 3) return '';
  let y, m, d;
  if (parts[0].length === 4) {
    [y, m, d] = parts;
  } else {
    [d, m, y] = parts;
  }
  const day = parseInt(d, 10);
  const mon = parseInt(m, 10);
  const yr = parseInt(y, 10);
  if (!day || !mon || !yr || day > 31 || mon > 12 || yr < 2020) return '';
  return `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function normalizePaymentMethod(raw) {
  const s = (raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!s) return 'QR_SCAN';
  if (s.includes('netbank') || s.includes('nb')) return 'NETBANKING';
  if (s.includes('credit') || s.includes('card') || s.includes('ipay')) return 'CREDIT_CARD';
  if (s.includes('wallet')) return 'E_WALLET';
  if (s.includes('qr') || s.includes('upi') || s.includes('paytm')) return 'QR_SCAN';
  return 'QR_SCAN';
}

function normalizeNetbankingBank(raw) {
  const clean = (raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return '';
  const match = NETBANKING_BANKS.find((b) => {
    const bc = b.toLowerCase().replace(/[^a-z0-9]/g, '');
    return bc === clean || bc.includes(clean) || clean.includes(bc);
  });
  return match || '';
}

function updatePaymentUI() {
  const method = paymentMethodSelect.value;
  const isNetbanking = method === 'NETBANKING';
  netbankingBankWrap.classList.toggle('hidden', !isNetbanking);

  paymentHint.className = 'hint';
  if (method === 'QR_SCAN') {
    paymentHint.textContent = 'Selects BHIM/UPI -> Multiple Payment Service -> Paytm QR.';
  } else if (method === 'CREDIT_CARD') {
    paymentHint.textContent = 'Selects Cards/Wallets -> IRCTC iPay -> IRCTC iPay New -> Pay & Book.';
  } else if (method === 'NETBANKING') {
    paymentHint.textContent = 'Selects Cards/Wallets -> Netbanking -> your chosen bank -> Pay & Book.';
  } else if (method === 'E_WALLET') {
    paymentHint.className = 'hint ewallet-note';
    paymentHint.textContent = 'Uses IRCTC e-Wallet. If balance is insufficient, it automatically routes to Credit Card (IRCTC iPay).';
  }
}

// --- 60-Day ARP Date Calculation (IST) ---
function computeTodayArpDate() {
  const nowIstMs = Date.now() + istClockOffsetMs;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date(nowIstMs));

  const y = parseInt(parts.find((p) => p.type === 'year').value, 10);
  const m = parseInt(parts.find((p) => p.type === 'month').value, 10);
  const d = parseInt(parts.find((p) => p.type === 'day').value, 10);

  const targetUtc = new Date(Date.UTC(y, m - 1, d + 60));
  const ty = targetUtc.getUTCFullYear();
  const tm = String(targetUtc.getUTCMonth() + 1).padStart(2, '0');
  const td = String(targetUtc.getUTCDate()).padStart(2, '0');

  return { iso: `${ty}-${tm}-${td}`, formatted: `${td}/${tm}/${ty}` };
}

function updateArpDateStrip() {
  const showArp = !isTatkalSelected() && modeSelect.value.toUpperCase() === 'ARP';
  if (!showArp) {
    arpDateStrip.classList.add('hidden');
    return;
  }
  const arp = computeTodayArpDate();
  lastArpDateIso = arp.iso;
  arpDateText.textContent = `Today's 60-Day ARP Date: ${arp.formatted}`;
  arpDateStrip.classList.remove('hidden');
}

// --- Live IST Clock Check ---
async function fetchServerUtcMs() {
  try {
    const t0 = Date.now();
    const resp = await fetch(`https://www.irctc.co.in/?_t=${t0}`, { method: 'HEAD', cache: 'no-store' });
    const t1 = Date.now();
    const dateHdr = resp.headers.get('date');
    if (dateHdr) {
      const parsed = Date.parse(dateHdr);
      if (!Number.isNaN(parsed)) {
        return { serverMs: parsed + 500, localMidMs: (t0 + t1) / 2, source: 'IRCTC', coarse: true };
      }
    }
  } catch (_) {}

  try {
    const t0 = Date.now();
    const resp = await fetch('https://timeapi.io/api/time/current/zone?timeZone=Asia/Kolkata', { cache: 'no-store' });
    const t1 = Date.now();
    if (resp.ok) {
      const data = await resp.json();
      if (data && data.dateTime) {
        const parsed = Date.parse(`${data.dateTime.split('.')[0]}+05:30`);
        if (!Number.isNaN(parsed)) {
          return { serverMs: parsed, localMidMs: (t0 + t1) / 2, source: 'IST', coarse: false };
        }
      }
    }
  } catch (_) {}

  try {
    const t0 = Date.now();
    const resp = await fetch('https://worldtimeapi.org/api/timezone/Asia/Kolkata', { cache: 'no-store' });
    const t1 = Date.now();
    if (resp.ok) {
      const data = await resp.json();
      if (data && typeof data.unixtime === 'number') {
        return { serverMs: data.unixtime * 1000, localMidMs: (t0 + t1) / 2, source: 'IST', coarse: false };
      }
    }
  } catch (_) {}

  return null;
}

async function checkIstClockSync() {
  clockStrip.className = 'info-strip';
  clockStatusText.textContent = 'Checking IST clock sync...';

  const res = await fetchServerUtcMs();
  if (!res) {
    clockStrip.className = 'info-strip';
    clockStatusText.textContent = 'IST clock check unavailable (offline)';
    return;
  }

  const driftMs = res.localMidMs - res.serverMs;
  istClockOffsetMs = -driftMs;
  const absSec = Math.abs(driftMs) / 1000;
  const warnThresholdSec = res.coarse ? 2.5 : 2.0;

  if (absSec < warnThresholdSec) {
    clockStrip.className = 'info-strip ok';
    clockStatusText.textContent = `Clock synced with ${res.source} (±${absSec.toFixed(1)}s)`;
  } else {
    const dir = driftMs > 0 ? 'FAST' : 'SLOW';
    clockStrip.className = 'info-strip warn';
    clockStatusText.textContent = `Clock is ${absSec.toFixed(1)}s ${dir} vs ${res.source} — sync laptop time!`;
  }

  updateArpDateStrip();
}

// --- Version Check & Emergency Arm Anyway Support ---
function getLocalVersion() {
  return String(chrome.runtime.getManifest().version || '').replace(/^v/i, '').trim();
}

function isNewerVersion(remoteVer, localVer) {
  const r = String(remoteVer || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const l = String(localVer || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(r.length, l.length);
  for (let i = 0; i < len; i++) {
    if ((r[i] || 0) > (l[i] || 0)) return true;
    if ((r[i] || 0) < (l[i] || 0)) return false;
  }
  return false;
}

async function fetchRemoteManifestVersion(timeoutMs = 1500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(`${REPO_RAW_BASE}/manifest.json?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data && data.version ? String(data.version).replace(/^v/i, '').trim() : null;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function showUpdateBanner(remoteVer, localVer, isBlockingArm = false) {
  if (!updateBanner || !updateBannerText) return;
  if (isBlockingArm) {
    updateBannerText.textContent =
      `Newer v${remoteVer} is out (you have v${localVer}). Double-click "Update-Vande-Sisters" on Desktop & click Reload — or use Arm Anyway if booking opens right now.`;
    updateBanner.classList.add('open', 'urgent');
    armAnywayBtn.classList.remove('hidden');
    updateBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    updateBannerText.textContent =
      `Update v${remoteVer} available (installed: v${localVer}). Double-click "Update-Vande-Sisters" on your Desktop, then click Reload.`;
    updateBanner.classList.remove('urgent');
    updateBanner.classList.add('open');
    armAnywayBtn.classList.add('hidden');
  }
}

async function checkForExtensionUpdateOnLoad() {
  const localVer = getLocalVersion();
  const remoteVer = await fetchRemoteManifestVersion(2500);
  if (remoteVer && isNewerVersion(remoteVer, localVer)) {
    showUpdateBanner(remoteVer, localVer, false);
  } else if (updateBanner) {
    updateBanner.classList.remove('open', 'urgent');
  }
}

reloadExtBtn.addEventListener('click', async () => {
  await chrome.storage.local.set({ bookingPlan: readFormAsPlan() });
  chrome.runtime.reload();
});

// --- In-Popup User Feedback ---
function setFeedbackPanelStatus(msg, isError = false) {
  if (!feedbackStatus) return;
  if (!msg) {
    feedbackStatus.className = 'feedback-status';
    feedbackStatus.textContent = '';
    return;
  }
  feedbackStatus.textContent = msg;
  feedbackStatus.className = isError ? 'feedback-status err' : 'feedback-status ok';
}

feedbackToggleBtn.addEventListener('click', () => {
  helpPanel.classList.remove('open');
  feedbackPanel.classList.toggle('open');
  setFeedbackPanelStatus('');
  if (feedbackPanel.classList.contains('open')) {
    feedbackMsgInput.focus();
  }
});

cancelFeedbackBtn.addEventListener('click', () => {
  feedbackPanel.classList.remove('open');
  setFeedbackPanelStatus('');
});

sendFeedbackBtn.addEventListener('click', async () => {
  const message = feedbackMsgInput.value.trim();
  const name = feedbackNameInput.value.trim();

  if (!message) {
    setFeedbackPanelStatus('Please write your feedback before clicking Send.', true);
    feedbackMsgInput.focus();
    return;
  }

  sendFeedbackBtn.disabled = true;
  sendFeedbackBtn.textContent = 'Sending...';
  setFeedbackPanelStatus('');

  if (name) {
    chrome.storage.local.set({ feedbackSenderName: name });
  }

  const plan = readFormAsPlan();
  const routeSummary =
    plan.fromStation || plan.toStation || plan.trainNumber
      ? `${plan.fromStation || '?'} -> ${plan.toStation || '?'} (Train: ${plan.trainNumber || '?'}, Quota: ${plan.quota})`
      : 'No trip entered';
  const platform =
    (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || 'Unknown OS';
  const version = `v${getLocalVersion()}`;

  try {
    const formData = new FormData();
    formData.append('name', name || 'Family Member');
    formData.append('message', message);
    formData.append('version', version);
    formData.append('platform', platform);
    formData.append('route_context', routeSummary);

    const resp = await fetch(FEEDBACK_URL, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData
    });

    if (resp && resp.ok) {
      feedbackMsgInput.value = '';
      setFeedbackPanelStatus('Thank you! Your feedback has been sent.');
      setTimeout(() => {
        feedbackPanel.classList.remove('open');
        setFeedbackPanelStatus('');
      }, 1800);
    } else {
      let errMsg = 'Could not send right now. Please check internet and try again.';
      try {
        const errData = await resp.json();
        if (errData && Array.isArray(errData.errors) && errData.errors[0] && errData.errors[0].message) {
          errMsg = errData.errors[0].message;
        }
      } catch (_) {}
      setFeedbackPanelStatus(errMsg, true);
    }
  } catch (_) {
    setFeedbackPanelStatus('Network error while sending feedback. Try again in a moment.', true);
  } finally {
    sendFeedbackBtn.disabled = false;
    sendFeedbackBtn.textContent = 'Send Feedback';
  }
});

// --- Backup Class Sync (ARP & Normal only, excludes Main Class, disabled in Tatkal) ---
function syncBackupClassOptions(preferredBackup = null) {
  const mainClass = classSelect.value.toUpperCase();
  const prevBackup = (preferredBackup !== null ? preferredBackup : backupClassSelect.value || '').toUpperCase();

  backupClassSelect.replaceChildren();

  if (isTatkalSelected()) {
    const disabledOpt = document.createElement('option');
    disabledOpt.value = '';
    disabledOpt.textContent = 'Not available in Tatkal';
    backupClassSelect.appendChild(disabledOpt);
    backupClassSelect.value = '';
    backupClassSelect.disabled = true;
    backupClassHint.textContent = 'Backup class is disabled in Tatkal (AC opens 10 AM, Sleeper 11 AM).';
    return;
  }

  backupClassSelect.disabled = false;
  const noneOpt = document.createElement('option');
  noneOpt.value = '';
  noneOpt.textContent = 'None';
  backupClassSelect.appendChild(noneOpt);

  const allowedBackups = ALL_CLASSES.filter((c) => c !== mainClass);
  for (const cls of allowedBackups) {
    const opt = document.createElement('option');
    opt.value = cls;
    opt.textContent = cls;
    backupClassSelect.appendChild(opt);
  }

  backupClassSelect.value = allowedBackups.includes(prevBackup) ? prevBackup : '';
  backupClassHint.textContent =
    modeSelect.value === 'ARP'
      ? 'ARP backup: automatically tried if Main Class hits REGRET / Not Available.'
      : 'Optional: tried automatically if Main Class is unavailable.';
}

// --- Reservation Choice Sync ---
function normalizeReservationChoiceValue(raw) {
  const s = (raw || '').trim().toLowerCase();
  if (!s || s === 'none' || s === 'default' || s === 'reservation choice') return '';
  if (s.includes('same coach')) return RESERVATION_CHOICES.SAME_COACH.value;
  if (s.includes('2 lower') || s.includes('two lower')) return RESERVATION_CHOICES.TWO_LOWER.value;
  if (s.includes('1 lower') || s.includes('at least 1') || s.includes('one lower')) {
    return RESERVATION_CHOICES.ONE_LOWER.value;
  }
  return '';
}

function getFilledPassengerCount() {
  return Array.from(psgnList.querySelectorAll('input'))
    .map((inp) => parsePassengerLine(inp.value))
    .filter(Boolean).length;
}

function syncReservationChoiceOptions(preferredValue = null) {
  const count = getFilledPassengerCount();
  const prevValue =
    preferredValue !== null ? normalizeReservationChoiceValue(preferredValue) : reservationChoiceSelect.value;

  const allowedOptions =
    count > 1
      ? [
          RESERVATION_CHOICES.NONE,
          RESERVATION_CHOICES.SAME_COACH,
          RESERVATION_CHOICES.ONE_LOWER,
          RESERVATION_CHOICES.TWO_LOWER
        ]
      : [RESERVATION_CHOICES.NONE, RESERVATION_CHOICES.ONE_LOWER];

  reservationChoiceSelect.replaceChildren();
  for (const optDef of allowedOptions) {
    const opt = document.createElement('option');
    opt.value = optDef.value;
    opt.textContent = optDef.label;
    reservationChoiceSelect.appendChild(opt);
  }

  reservationChoiceSelect.value = allowedOptions.some((o) => o.value === prevValue) ? prevValue : '';
  resChoiceHint.textContent =
    count > 1
      ? `${count} passengers entered — all reservation choices available.`
      : 'Single passenger — add 2+ names to unlock same-coach & 2-lower-berth choices.';
}

// --- Passengers List & Tatkal Max 4 / ARP Max 6 Enforcement ---
function updatePassengerHeaderLabel() {
  const max = getMaxPassengersForQuota();
  const count = psgnList.children.length;
  const tag = isTatkalSelected() ? 'Tatkal Max 4' : 'Max 6';
  psgnSectionLabel.textContent = `Passengers (${count}/${max} · ${tag})`;
}

function enforcePassengerLimit(showWarningIfTrimmed = false) {
  const max = getMaxPassengersForQuota();
  let trimmed = false;
  while (psgnList.children.length > max) {
    psgnList.lastElementChild.remove();
    trimmed = true;
  }
  refreshPassengerPlaceholders();
  syncReservationChoiceOptions();

  if (trimmed && showWarningIfTrimmed) {
    showFeedback(
      'In Tatkal, a maximum of 4 passengers can be added on a single PNR. Extra passengers were removed.',
      true,
      4500
    );
  }
}

function formatPassengerInput(p) {
  if (!p) return '';
  if (typeof p === 'string') return p;
  return [p.name, p.age, p.gender, p.berth].filter(Boolean).join(', ');
}

function parsePassengerLine(raw) {
  const parts = (raw || '').split(',').map((s) => s.trim());
  if (!parts[0]) return null;
  return {
    name: parts[0],
    age: parts[1] || '',
    gender: parts[2] || '',
    berth: parts[3] || ''
  };
}

function addPassengerRow(value = '', skipSync = false) {
  const max = getMaxPassengersForQuota();
  if (psgnList.children.length >= max) {
    if (!skipSync) {
      const msg = isTatkalSelected()
        ? 'In Tatkal, a maximum of 4 passengers can be added on a single PNR.'
        : 'Maximum 6 passengers can be added on a single PNR.';
      showFeedback(msg, true, 4000);
    }
    return false;
  }

  const row = document.createElement('div');
  row.className = 'psgn-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = `Passenger ${psgnList.children.length + 1} name`;
  input.value = value;
  input.addEventListener('input', () => {
    syncReservationChoiceOptions();
    autoSaveDraft();
  });

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-sm btn-light';
  removeBtn.textContent = '×';
  removeBtn.title = 'Remove passenger';
  removeBtn.addEventListener('click', () => {
    if (psgnList.children.length > 1) {
      row.remove();
      refreshPassengerPlaceholders();
    } else {
      input.value = '';
    }
    syncReservationChoiceOptions();
    autoSaveDraft();
  });

  row.append(input, removeBtn);
  psgnList.appendChild(row);
  refreshPassengerPlaceholders();
  if (!skipSync) syncReservationChoiceOptions();
  return true;
}

function refreshPassengerPlaceholders() {
  Array.from(psgnList.querySelectorAll('input')).forEach((inp, idx) => {
    inp.placeholder = `Passenger ${idx + 1} name`;
  });
  updatePassengerHeaderLabel();
}

// --- Alerts & Status UI ---
function renderAlertBanner(alertObj) {
  activeAlert = alertObj && alertObj.message ? alertObj : null;
  if (activeAlert) {
    alertBanner.textContent = activeAlert.message;
    alertBanner.classList.add('open');
    armBtn.textContent = 'Confirm & Start Booking';
    armBtn.classList.add('confirm-mode');
  } else {
    alertBanner.textContent = '';
    alertBanner.classList.remove('open');
    armBtn.textContent = 'Arm Agent';
    armBtn.classList.remove('confirm-mode');
  }
}

function setStatusUI(armed) {
  if (armed) {
    statusBadge.textContent = 'ARMED';
    statusBadge.className = 'badge armed';
    armAnywayBtn.classList.add('hidden');
    updateBanner.classList.remove('urgent');
  } else if (activeAlert) {
    statusBadge.textContent = 'CHECK DETAILS';
    statusBadge.className = 'badge attention';
  } else {
    statusBadge.textContent = 'STOPPED';
    statusBadge.className = 'badge stopped';
  }
  armBtn.disabled = armed;
  stopBtn.disabled = !armed;
}

function updateScheduleBanner() {
  const quota = quotaSelect.value.toUpperCase();
  const mode = modeSelect.value.toUpperCase();
  const cls = classSelect.value.toUpperCase();

  if (quota.includes('TATKAL')) {
    const isNonAc = cls === 'SL' || cls === '2S' || cls === 'FC';
    scheduleBar.textContent = isNonAc
      ? 'Tatkal 11:00 AM - Non-AC (Device Clock)'
      : 'Tatkal 10:00 AM - AC (Device Clock)';
    scheduleBar.className = 'schedule-bar tatkal';
    modeSelect.disabled = true;
  } else {
    modeSelect.disabled = false;
    if (mode === 'ARP') {
      scheduleBar.textContent = 'ARP 08:00 AM - All Classes (Device Clock)';
      scheduleBar.className = 'schedule-bar arp';
    } else {
      scheduleBar.textContent = 'NORMAL - Immediate Booking';
      scheduleBar.className = 'schedule-bar';
    }
  }

  updateArpDateStrip();
}

function setSelectValueSafe(selectEl, value, fallback) {
  const upper = (value || '').trim().toUpperCase();
  const match = Array.from(selectEl.options).find((o) => o.value.toUpperCase() === upper);
  selectEl.value = match ? match.value : fallback;
}

function readFormAsPlan() {
  const maxPsgn = getMaxPassengersForQuota();
  const passengers = Array.from(psgnList.querySelectorAll('input'))
    .map((inp) => parsePassengerLine(inp.value))
    .filter(Boolean)
    .slice(0, maxPsgn);

  const mainClass = classSelect.value.toUpperCase();
  const rawBackup = isTatkalSelected() ? '' : (backupClassSelect.value || '').toUpperCase();
  const backupClass = rawBackup && rawBackup !== mainClass ? rawBackup : '';
  const paymentMethod = normalizePaymentMethod(paymentMethodSelect.value);
  const netbankingBank = paymentMethod === 'NETBANKING' ? netbankingBankSelect.value : '';

  return {
    mode: modeSelect.value === 'ARP' ? 'ARP' : 'NORMAL',
    fromStation: fromInput.value.trim().toUpperCase(),
    toStation: toInput.value.trim().toUpperCase(),
    travelDate: isoToDdMmYyyy(dateInput.value),
    trainNumber: trainInput.value.trim(),
    travelClass: mainClass,
    backupClass,
    quota: quotaSelect.value.toUpperCase(),
    paymentMethod,
    netbankingBank,
    reservationChoice: reservationChoiceSelect.value || '',
    passengers
  };
}

function validatePlan(plan) {
  const missing = [];
  if (!plan.fromStation) missing.push('From Station');
  if (!plan.toStation) missing.push('To Station');
  if (!plan.travelDate) missing.push('Journey Date');
  if (!plan.trainNumber) missing.push('Train No.');
  if (!plan.travelClass) missing.push('Main Class');
  if (plan.paymentMethod === 'NETBANKING' && !plan.netbankingBank) missing.push('Netbanking Bank');
  if (!plan.passengers || plan.passengers.length === 0) missing.push('at least 1 Passenger');
  return missing;
}

function isUnchangedFromFailedAlert(plan, alertObj) {
  if (!alertObj || !alertObj.failedPlan) return false;
  const f = alertObj.failedPlan;
  return (
    (f.mode || 'NORMAL') === plan.mode &&
    (f.quota || 'GENERAL') === plan.quota &&
    (f.fromStation || '') === plan.fromStation &&
    (f.toStation || '') === plan.toStation &&
    (f.travelDate || '') === plan.travelDate &&
    (f.trainNumber || '') === plan.trainNumber &&
    (f.travelClass || '') === plan.travelClass &&
    (f.backupClass || '') === (plan.backupClass || '')
  );
}

function fillFormFromPlan(plan, warnIfTrimmed = false) {
  if (!plan) return;
  setSelectValueSafe(modeSelect, plan.mode, 'NORMAL');
  setSelectValueSafe(quotaSelect, plan.quota, 'GENERAL');
  fromInput.value = (plan.fromStation || '').toUpperCase();
  toInput.value = (plan.toStation || '').toUpperCase();
  dateInput.value = anyDateToIso(plan.travelDate);
  trainInput.value = plan.trainNumber || '';
  setSelectValueSafe(classSelect, plan.travelClass, 'SL');

  syncBackupClassOptions(plan.backupClass || '');

  paymentMethodSelect.value = normalizePaymentMethod(plan.paymentMethod);
  netbankingBankSelect.value = normalizeNetbankingBank(plan.netbankingBank);
  updatePaymentUI();

  const maxPsgn = getMaxPassengersForQuota();
  const rawList = Array.isArray(plan.passengers) && plan.passengers.length > 0 ? plan.passengers : [''];
  const hadExtra = rawList.length > maxPsgn;

  psgnList.replaceChildren();
  rawList.slice(0, maxPsgn).forEach((p) => addPassengerRow(formatPassengerInput(p), true));

  syncReservationChoiceOptions(plan.reservationChoice || '');
  updateScheduleBanner();
  updatePassengerHeaderLabel();

  if (hadExtra && warnIfTrimmed && isTatkalSelected()) {
    showFeedback(
      'In Tatkal, a maximum of 4 passengers can be added on a single PNR. Only the first 4 were kept.',
      true,
      4500
    );
  }
}

function autoSaveDraft() {
  updateScheduleBanner();
  updatePaymentUI();
  chrome.storage.local.set({ bookingPlan: readFormAsPlan() });
}

// --- Saved Trips ---
function renderSavedTripsDropdown(selectedId = '') {
  savedTripsSelect.replaceChildren();
  const defaultOpt = document.createElement('option');
  defaultOpt.value = '';
  defaultOpt.textContent = savedTrips.length > 0 ? '-- Select a saved trip --' : '-- No saved trips yet --';
  savedTripsSelect.appendChild(defaultOpt);

  for (const trip of savedTrips) {
    const opt = document.createElement('option');
    opt.value = trip.id;
    opt.textContent = `${trip.name} (${trip.plan.fromStation}-${trip.plan.toStation} ${trip.plan.trainNumber})`;
    savedTripsSelect.appendChild(opt);
  }

  savedTripsSelect.value = selectedId || '';
  deleteTripBtn.disabled = !savedTripsSelect.value;
}

savedTripsSelect.addEventListener('change', () => {
  const id = savedTripsSelect.value;
  deleteTripBtn.disabled = !id;
  if (!id) return;
  const found = savedTrips.find((t) => t.id === id);
  if (found) {
    fillFormFromPlan(found.plan, true);
    chrome.storage.local.set({ bookingPlan: readFormAsPlan(), lastSelectedTripId: id });
    showFeedback(`Loaded "${found.name}" — check date & Arm!`);
  }
});

openSaveBtn.addEventListener('click', () => {
  const selected = savedTrips.find((t) => t.id === savedTripsSelect.value);
  const plan = readFormAsPlan();
  const suggested =
    (selected && selected.name) ||
    (plan.fromStation && plan.toStation ? `${plan.fromStation} to ${plan.toStation}` : '');
  tripNameInput.value = suggested;
  savePanel.classList.add('open');
  tripNameInput.focus();
  tripNameInput.select();
});

cancelSaveBtn.addEventListener('click', () => savePanel.classList.remove('open'));

confirmSaveBtn.addEventListener('click', async () => {
  const name = tripNameInput.value.trim();
  if (!name) {
    showFeedback('Enter a name for this trip.', true);
    tripNameInput.focus();
    return;
  }

  const plan = readFormAsPlan();
  const existingIdx = savedTrips.findIndex((t) => t.name.toLowerCase() === name.toLowerCase());
  let tripId;

  if (existingIdx !== -1) {
    tripId = savedTrips[existingIdx].id;
    savedTrips[existingIdx] = { id: tripId, name, plan };
  } else {
    tripId = `trip_${Date.now()}`;
    savedTrips.push({ id: tripId, name, plan });
  }

  await chrome.storage.local.set({ savedTrips, lastSelectedTripId: tripId, bookingPlan: plan });
  renderSavedTripsDropdown(tripId);
  savePanel.classList.remove('open');
  showFeedback(`Saved trip "${name}"!`);
});

deleteTripBtn.addEventListener('click', async () => {
  const id = savedTripsSelect.value;
  if (!id) return;
  const target = savedTrips.find((t) => t.id === id);
  savedTrips = savedTrips.filter((t) => t.id !== id);
  await chrome.storage.local.set({ savedTrips, lastSelectedTripId: '' });
  renderSavedTripsDropdown('');
  showFeedback(`Deleted "${target ? target.name : 'trip'}".`);
});

// --- WhatsApp Copy & Paste ---
function formatPlanForWhatsApp(plan) {
  const paymentLabels = {
    QR_SCAN: 'QR-Scan',
    CREDIT_CARD: 'Credit Card',
    NETBANKING: 'Netbanking',
    E_WALLET: 'E-Wallet'
  };

  const lines = [
    `MODE = ${plan.mode}`,
    `FROM = ${plan.fromStation}`,
    `TO = ${plan.toStation}`,
    `DATE = ${plan.travelDate}`,
    `TRAIN = ${plan.trainNumber}`,
    `CLASS = ${plan.travelClass}`
  ];
  if (plan.backupClass && !plan.quota.includes('TATKAL')) {
    lines.push(`BACKUP_CLASS = ${plan.backupClass}`);
  }
  lines.push(`QUOTA = ${plan.quota}`);
  lines.push(`PAYMENT = ${paymentLabels[plan.paymentMethod] || 'QR-Scan'}`);
  if (plan.paymentMethod === 'NETBANKING' && plan.netbankingBank) {
    lines.push(`BANK = ${plan.netbankingBank}`);
  }
  if (plan.reservationChoice) {
    lines.push(`RESERVATION_CHOICE = ${plan.reservationChoice}`);
  }
  for (const p of plan.passengers) {
    lines.push(`PASSENGER = ${formatPassengerInput(p)}`);
  }
  return lines.join('\n');
}

function parseSharedText(rawText) {
  const plan = {
    mode: 'NORMAL',
    fromStation: '',
    toStation: '',
    travelDate: '',
    trainNumber: '',
    travelClass: 'SL',
    backupClass: '',
    quota: 'GENERAL',
    paymentMethod: 'QR_SCAN',
    netbankingBank: '',
    reservationChoice: '',
    passengers: []
  };

  let matchedFields = 0;
  for (const rawLine of (rawText || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    let sepIdx = line.indexOf('=');
    if (sepIdx === -1) sepIdx = line.indexOf(':');
    if (sepIdx === -1) continue;

    const key = line.slice(0, sepIdx).trim().toUpperCase().replace(/\s+/g, '_');
    const val = line.slice(sepIdx + 1).trim();
    if (!val) continue;

    if (key === 'MODE' || key === 'BOOKING_MODE') {
      plan.mode = val.toUpperCase() === 'ARP' ? 'ARP' : 'NORMAL';
      matchedFields++;
    } else if (key === 'FROM' || key === 'FROM_STATION' || key === 'ORIGIN') {
      plan.fromStation = val.toUpperCase();
      matchedFields++;
    } else if (key === 'TO' || key === 'TO_STATION' || key === 'DESTINATION') {
      plan.toStation = val.toUpperCase();
      matchedFields++;
    } else if (key === 'DATE' || key === 'TRAVEL_DATE' || key === 'JOURNEY_DATE') {
      const iso = anyDateToIso(val);
      plan.travelDate = iso ? isoToDdMmYyyy(iso) : val;
      matchedFields++;
    } else if (key === 'TRAIN' || key === 'TRAIN_NO' || key === 'TRAIN_NUMBER') {
      plan.trainNumber = val;
      matchedFields++;
    } else if (key === 'CLASS' || key === 'TRAVEL_CLASS' || key === 'MAIN_CLASS') {
      plan.travelClass = val.toUpperCase();
      matchedFields++;
    } else if (key === 'BACKUP_CLASS' || key === 'BACKUP') {
      plan.backupClass = val.toUpperCase();
      matchedFields++;
    } else if (key === 'QUOTA') {
      plan.quota = val.toUpperCase();
      matchedFields++;
    } else if (key === 'PAYMENT' || key === 'PAYMENT_METHOD' || key === 'PAYMENT_PREFERENCE') {
      plan.paymentMethod = normalizePaymentMethod(val);
      matchedFields++;
    } else if (key === 'BANK' || key === 'NETBANKING_BANK') {
      plan.netbankingBank = normalizeNetbankingBank(val);
      matchedFields++;
    } else if (key === 'RESERVATION_CHOICE' || key === 'RES_CHOICE' || key === 'CHOICE') {
      plan.reservationChoice = normalizeReservationChoiceValue(val);
      matchedFields++;
    } else if (/^PASSENGERS?_?\d*$/.test(key)) {
      const parsed = parsePassengerLine(val);
      if (parsed) {
        plan.passengers.push(parsed);
        matchedFields++;
      }
    }
  }

  return matchedFields >= 2 ? plan : null;
}

copyTripBtn.addEventListener('click', async () => {
  const plan = readFormAsPlan();
  const missing = validatePlan(plan);
  if (missing.length > 0) {
    showFeedback(`Fill ${missing.join(', ')} before copying.`, true);
    return;
  }

  const text = formatPlanForWhatsApp(plan);
  try {
    await navigator.clipboard.writeText(text);
    showFeedback('Copied! Paste and send on WhatsApp.');
  } catch (_) {
    pasteTextarea.value = text;
    pastePanel.classList.add('open');
    pasteTextarea.focus();
    pasteTextarea.select();
    showFeedback('Press Ctrl+C to copy the trip text.');
  }
});

pasteTripBtn.addEventListener('click', async () => {
  try {
    const clipText = await navigator.clipboard.readText();
    const parsed = parseSharedText(clipText);
    if (parsed) {
      const wasTrimmed = parsed.quota.includes('TATKAL') && parsed.passengers.length > MAX_PASSENGERS_TATKAL;
      fillFormFromPlan(parsed, true);
      savedTripsSelect.value = '';
      deleteTripBtn.disabled = true;
      autoSaveDraft();
      pastePanel.classList.remove('open');
      if (!wasTrimmed) showFeedback('Trip pasted and filled!');
      return;
    }
  } catch (_) {}

  pasteTextarea.value = '';
  pastePanel.classList.add('open');
  pasteTextarea.focus();
});

applyPasteBtn.addEventListener('click', () => {
  const parsed = parseSharedText(pasteTextarea.value);
  if (!parsed) {
    showFeedback('Could not find trip details in pasted text.', true);
    return;
  }
  const wasTrimmed = parsed.quota.includes('TATKAL') && parsed.passengers.length > MAX_PASSENGERS_TATKAL;
  fillFormFromPlan(parsed, true);
  savedTripsSelect.value = '';
  deleteTripBtn.disabled = true;
  autoSaveDraft();
  pastePanel.classList.remove('open');
  if (!wasTrimmed) showFeedback('Trip filled from message!');
});

cancelPasteBtn.addEventListener('click', () => pastePanel.classList.remove('open'));

// --- Help, Clock, ARP Date, and Form Events ---
helpToggleBtn.addEventListener('click', () => {
  feedbackPanel.classList.remove('open');
  helpPanel.classList.toggle('open');
});

recheckClockBtn.addEventListener('click', () => checkIstClockSync());

useArpDateBtn.addEventListener('click', () => {
  if (!lastArpDateIso) return;
  dateInput.value = lastArpDateIso;
  autoSaveDraft();
  showFeedback(`Journey Date set to ${isoToDdMmYyyy(lastArpDateIso)} (60-Day ARP).`);
});

quotaSelect.addEventListener('change', () => {
  enforcePassengerLimit(true);
  syncBackupClassOptions();
  autoSaveDraft();
});

classSelect.addEventListener('change', () => {
  syncBackupClassOptions();
  autoSaveDraft();
});

modeSelect.addEventListener('change', () => {
  syncBackupClassOptions();
  autoSaveDraft();
});

paymentMethodSelect.addEventListener('change', () => {
  updatePaymentUI();
  autoSaveDraft();
});

[fromInput, toInput, dateInput, trainInput, backupClassSelect, netbankingBankSelect, reservationChoiceSelect].forEach(
  (el) => {
    el.addEventListener('input', autoSaveDraft);
    el.addEventListener('change', autoSaveDraft);
  }
);

addPsgnBtn.addEventListener('click', () => addPassengerRow(''));

// --- Arming Logic with Pre-Flight Version Check & Emergency Arm Anyway ---
function validateBeforeArming(plan) {
  const missing = validatePlan(plan);
  if (missing.length > 0) {
    showFeedback(`Please fill: ${missing.join(', ')}`, true);
    if (plan.paymentMethod === 'NETBANKING' && !plan.netbankingBank) netbankingBankSelect.focus();
    return false;
  }

  if (isTatkalSelected() && plan.passengers.length > MAX_PASSENGERS_TATKAL) {
    showFeedback('In Tatkal, a maximum of 4 passengers can be added on a single PNR.', true, 4000);
    return false;
  }

  if (activeAlert && isUnchangedFromFailedAlert(plan, activeAlert)) {
    showFeedback('Please change your Date, Class, Backup Class, Train, Station, Quota, or Mode first.', true);
    classSelect.focus();
    return false;
  }

  return true;
}

async function executeArmAgent(plan) {
  const wasAlertConfirmation = Boolean(activeAlert);
  renderAlertBanner(null);

  await chrome.storage.local.set({
    bookingPlan: plan,
    armed: true,
    paymentStarted: false,
    agentAlert: null,
    needsReSearch: true
  });
  setStatusUI(true);
  showFeedback(
    wasAlertConfirmation
      ? 'Details confirmed — updating & starting booking!'
      : 'Agent ARMED — open IRCTC and log in.'
  );
}

armBtn.addEventListener('click', async () => {
  const plan = readFormAsPlan();
  if (!validateBeforeArming(plan)) return;

  const prevText = armBtn.textContent;
  armBtn.disabled = true;
  armBtn.textContent = 'Checking version...';

  const localVer = getLocalVersion();
  const remoteVer = await fetchRemoteManifestVersion(1500);

  armBtn.textContent = prevText;
  armBtn.disabled = false;

  if (remoteVer && isNewerVersion(remoteVer, localVer)) {
    showUpdateBanner(remoteVer, localVer, true);
    showFeedback(`Update v${remoteVer} available! Update above or click "Arm Anyway".`, true, 5000);
    return;
  }

  if (updateBanner) {
    updateBanner.classList.remove('open', 'urgent');
  }

  await executeArmAgent(plan);
});

armAnywayBtn.addEventListener('click', async () => {
  const plan = readFormAsPlan();
  if (!validateBeforeArming(plan)) return;
  await executeArmAgent(plan);
});

stopBtn.addEventListener('click', async () => {
  renderAlertBanner(null);
  await chrome.storage.local.set({
    armed: false,
    paymentStarted: false,
    agentAlert: null,
    needsReSearch: false
  });
  setStatusUI(false);
  showFeedback('Agent STOPPED.');
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.agentAlert) {
    renderAlertBanner(changes.agentAlert.newValue || null);
  }
  if (changes.armed || changes.agentAlert) {
    chrome.storage.local.get(['armed'], (d) => setStatusUI(!!d.armed));
  }
});

// --- Initialize on Popup Open ---
chrome.storage.local.get(
  ['bookingPlan', 'savedTrips', 'lastSelectedTripId', 'armed', 'agentAlert', 'feedbackSenderName'],
  (data) => {
    savedTrips = Array.isArray(data.savedTrips) ? data.savedTrips : [];
    renderSavedTripsDropdown(data.lastSelectedTripId || '');

    if (data.feedbackSenderName && feedbackNameInput) {
      feedbackNameInput.value = data.feedbackSenderName;
    }

    if (data.bookingPlan) {
      fillFormFromPlan(data.bookingPlan, false);
    } else {
      syncBackupClassOptions('');
      updatePaymentUI();
      addPassengerRow('', true);
      syncReservationChoiceOptions('');
      updateScheduleBanner();
      updatePassengerHeaderLabel();
    }

    renderAlertBanner(data.agentAlert || null);
    setStatusUI(!!data.armed);
    checkIstClockSync();
    checkForExtensionUpdateOnLoad();
  }
);