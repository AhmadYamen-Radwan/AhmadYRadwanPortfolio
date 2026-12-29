/* ========================================
   PORTFOLIO ADMIN — GitHub-backed content editor
   Writes data/portfolio.json through the GitHub Contents API.
   The token only ever lives in this browser.
   ======================================== */
const OWNER = 'AhmadYamen-Radwan';
const REPO = 'AhmadYRadwanPortfolio';
const BRANCH = 'main';
const DATA_PATH = 'data/portfolio.json';
const TOKEN_KEY = 'portfolio-admin-token';

/* GitHub OAuth (popup) sign-in. The client ID is public; the client secret lives only in the worker. */
const OAUTH_CLIENT_ID = 'Ov23lio2fbEqHgaa1163';
const OAUTH_PROXY_URL = 'https://portfolioworker.radwana423.workers.dev';
const OAUTH_CALLBACK_PAGE = 'oauth-callback.html';
const OAUTH_STATE_KEY = 'portfolio-admin-oauth-state';
const OAUTH_SCOPE = 'public_repo';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const connectPanel = $('#connect-panel');
const editor = $('#editor');
const connectForm = $('#connect-form');
const connectStatus = $('#connect-status');
const tokenInput = $('#token-input');
const rememberToken = $('#remember-token');
const connectBtn = $('#connect-btn');
const githubSigninBtn = $('#github-signin-btn');
const githubSigninHint = $('#github-signin-hint');
const githubSigninUnconfigured = $('#github-signin-unconfigured');
const disconnectBtn = $('#disconnect-btn');
const connectedAs = $('#connected-as');
const saveBtn = $('#save-btn');
const reloadBtn = $('#reload-btn');
const saveStatus = $('#save-status');
const tabButtons = $$('.tab');
const tabPanels = { projects: $('#tab-projects'), types: $('#tab-types'), skills: $('#tab-skills'), content: $('#tab-content') };
const contentForm = $('#content-form');
const projectList = $('#project-list');
const projectEmpty = $('#project-empty');
const projectCount = $('#project-count');
const projectSearch = $('#project-search');
const typeList = $('#type-list');
const typeEmpty = $('#type-empty');
const typeCount = $('#type-count');
const skillList = $('#skill-list');
const skillEmpty = $('#skill-empty');
const skillCount = $('#skill-count');
const addProjectBtn = $('#add-project-btn');
const addTypeBtn = $('#add-type-btn');
const addSkillBtn = $('#add-skill-btn');
const projectModal = $('#project-modal');
const typeModal = $('#type-modal');
const skillModal = $('#skill-modal');
const projectForm = $('#project-form');
const typeForm = $('#type-form');
const skillForm = $('#skill-form');
const projectModalTitle = $('#project-modal-title');
const typeModalTitle = $('#type-modal-title');
const skillModalTitle = $('#skill-modal-title');
const pImage = $('#p-image');
const pImageFile = $('#p-image-file');
const pImageStatus = $('#p-image-status');
const pImagePreviewWrap = $('#p-image-preview-wrap');
const pImagePreview = $('#p-image-preview');
const pKind = $('#p-kind');
const engineeringFields = $('#engineering-fields');
const webFields = $('#web-fields');
const toast = $('#toast');
const lockScreen = $('#lock-screen');
const adminShell = $('#admin-shell');
const lockForm = $('#lock-form');
const lockPassphrase = $('#lock-passphrase');
const lockConfirm = $('#lock-confirm');
const lockPassLabelText = $('#lock-pass-label-text');
const lockConfirmLabel = $('#lock-confirm-label');
const lockTitle = $('#lock-title');
const lockLede = $('#lock-lede');
const lockBtn = $('#lock-btn');
const lockStatus = $('#lock-status');
const resetLockBtn = $('#reset-lock-btn');
const lockNowBtn = $('#lock-now-btn');

const LOCK_KEY = 'portfolio-admin-lock';
const UNLOCK_KEY = 'portfolio-admin-unlocked';
const DEFAULT_TYPES = [
  { id: 'engineering', label: { en: 'Engineering', ar: 'هندسة' }, layout: 'engineering', builtin: 'projects' },
  { id: 'web', label: { en: 'Web', ar: 'ويب' }, layout: 'web', builtin: 'web' }
];

const CONTENT_SCHEMA = [
  {
    title: 'Branding images',
    fields: [
      { path: 'branding.logo', label: 'Website logo (header and footer)', type: 'image', uploadKind: 'logo' },
      { path: 'branding.favicon', label: 'Website icon (browser tab, PNG/ICO/SVG)', type: 'image', uploadKind: 'favicon' }
    ]
  },
  {
    title: 'Page metadata',
    fields: [
      { path: 'meta.title', label: 'Page title (browser tab and social shares)', type: 'bi' },
      { path: 'meta.description', label: 'Meta description', type: 'bi', multiline: true }
    ]
  },
  {
    title: 'Profile & links',
    fields: [
      { path: 'profile.firstName', label: 'First name', type: 'bi' },
      { path: 'profile.lastName', label: 'Last name', type: 'bi' },
      { path: 'profile.role', label: 'Hero subtitle (role)', type: 'bi' },
      { path: 'profile.status', label: 'Status line on the photo', type: 'bi' },
      { path: 'profile.hello', label: 'Greeting line', type: 'bi' },
      { path: 'profile.availability', label: 'Availability badge', type: 'bi' },
      { path: 'profile.image', label: 'Profile image', type: 'image', uploadKind: 'profile' },
      { path: 'profile.imageAlt', label: 'Profile image alt text', type: 'bi' },
      { path: 'profile.location', label: 'Location', type: 'bi' },
      { path: 'profile.disciplines', label: 'Disciplines', type: 'bi' },
      { path: 'profile.email', label: 'Email address', type: 'text' },
      { path: 'profile.cvUrl', label: 'CV link', type: 'text' },
      { path: 'profile.linkedinUrl', label: 'LinkedIn URL', type: 'text' },
      { path: 'profile.githubUrl', label: 'GitHub URL', type: 'text' }
    ]
  },
  {
    title: 'Hero',
    fields: [
      { path: 'hero.tags', label: 'Hero tags (separate with ·)', type: 'bi' },
      { path: 'hero.description', label: 'Hero description', type: 'bi', multiline: true },
      { path: 'hero.signalCaption', label: 'Signal path caption', type: 'bi' },
      { path: 'hero.focusKicker', label: 'Focus card kicker', type: 'bi' },
      { path: 'hero.focusHeading', label: 'Focus card heading', type: 'bi' }
    ],
    lists: [
      { path: 'hero.signal', title: 'Signal path steps', itemName: 'Step', fields: [{ path: '', label: 'Step text', type: 'bi' }] },
      { path: 'hero.focus', title: 'Focus rows', itemName: 'Focus row', fields: [{ path: '', label: 'Row text', type: 'bi' }] }
    ]
  },
  {
    title: 'Proof strip',
    lists: [
      {
        path: 'proof.stats', title: 'Proof stats', itemName: 'Stat',
        fields: [
          { path: 'value', label: 'Value', type: 'text' },
          { path: 'label', label: 'Label', type: 'bi', multiline: true }
        ]
      }
    ]
  },
  {
    title: 'About',
    fields: [
      { path: 'about.eyebrow', label: 'Eyebrow', type: 'bi' },
      { path: 'about.heading.main', label: 'Heading (first part)', type: 'bi' },
      { path: 'about.heading.accent', label: 'Heading accent (gradient part)', type: 'bi' },
      { path: 'about.lead', label: 'Lead paragraph', type: 'bi', multiline: true },
      { path: 'about.detail', label: 'Detail paragraph', type: 'bi', multiline: true }
    ],
    lists: [
      {
        path: 'about.education', title: 'Education cards', itemName: 'Card',
        fields: [
          { path: 'degree', label: 'Degree / title', type: 'bi' },
          { path: 'major', label: 'Major / details', type: 'bi' },
          { path: 'date', label: 'Date range', type: 'bi' },
          { path: 'icon', label: 'Icon (engineering or wordpress)', type: 'text' }
        ]
      }
    ]
  },
  {
    title: 'Background timeline',
    fields: [
      { path: 'journey.eyebrow', label: 'Eyebrow', type: 'bi' },
      { path: 'journey.heading.main', label: 'Heading (first part)', type: 'bi' },
      { path: 'journey.heading.accent', label: 'Heading accent (gradient part)', type: 'bi' }
    ],
    lists: [
      {
        path: 'journey.items', title: 'Timeline items', itemName: 'Item',
        fields: [
          { path: 'date', label: 'Date', type: 'bi' },
          { path: 'title', label: 'Title', type: 'bi' },
          { path: 'detail', label: 'Detail', type: 'bi' }
        ]
      }
    ]
  },
  {
    title: 'Section headings',
    fields: [
      { path: 'sections.projects.eyebrow', label: 'Engineering projects: eyebrow', type: 'bi' },
      { path: 'sections.projects.heading.main', label: 'Engineering projects: heading (first part)', type: 'bi' },
      { path: 'sections.projects.heading.accent', label: 'Engineering projects: heading accent (gradient part)', type: 'bi' },
      { path: 'sections.web.eyebrow', label: 'Web projects: eyebrow', type: 'bi' },
      { path: 'sections.web.heading.main', label: 'Web projects: heading (first part)', type: 'bi' },
      { path: 'sections.web.heading.accent', label: 'Web projects: heading accent (gradient part)', type: 'bi' },
      { path: 'sections.web.description', label: 'Web projects: description', type: 'bi', multiline: true },
      { path: 'sections.skills.eyebrow', label: 'Skills: eyebrow', type: 'bi' },
      { path: 'sections.skills.heading.main', label: 'Skills: heading (first part)', type: 'bi' },
      { path: 'sections.skills.heading.accent', label: 'Skills: heading accent (gradient part)', type: 'bi' }
    ]
  },
  {
    title: 'Contact',
    fields: [
      { path: 'contact.eyebrow', label: 'Eyebrow', type: 'bi' },
      { path: 'contact.heading.main', label: 'Heading (first part)', type: 'bi' },
      { path: 'contact.heading.accent', label: 'Heading accent (gradient part)', type: 'bi' },
      { path: 'contact.description', label: 'Description', type: 'bi', multiline: true }
    ]
  },
  {
    title: 'Footer',
    fields: [
      { path: 'footer.tagline', label: 'Footer tagline', type: 'bi' }
    ]
  }
];

let token = '';
let fileSha = '';
let data = null;
let dirty = false;
let activeTab = 'projects';
let editingProjectId = null;
let editingTypeIndex = null;
let editingSkillIndex = null;
let projectQuery = '';
let toastTimer = null;

/* ---------- small helpers ---------- */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

function fieldText(field, language) {
  if (field === undefined || field === null) return '';
  if (typeof field === 'string') return field;
  return field[language] || field.en || field.ar || '';
}

function slugify(text) {
  return String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'item';
}

function uniqueId(base, existingIds) {
  let id = base;
  let suffix = 2;
  while (existingIds.includes(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  return id;
}

function bi(en, ar) {
  return { en: en || ar || '', ar: ar || en || '' };
}

function parseList(text) {
  return String(text || '').split(',').map((part) => part.trim()).filter(Boolean);
}

function parseLines(text) {
  return String(text || '').split('\n').map((part) => part.trim()).filter(Boolean);
}

function assetUrl(path) {
  const value = String(path || '');
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return `../${value.replace(/^\.?\//, '')}`;
}

function ensureTypes() {
  if (!data) return;
  if (!Array.isArray(data.types) || !data.types.length) {
    data.types = DEFAULT_TYPES.map((type) => JSON.parse(JSON.stringify(type)));
  }
  data.types = data.types.filter((type) => type && typeof type.id === 'string' && type.id.trim());
  DEFAULT_TYPES.forEach((fallback) => {
    if (!data.types.some((type) => type.id === fallback.id || type.builtin === fallback.builtin)) {
      data.types.push(JSON.parse(JSON.stringify(fallback)));
    }
  });
  data.types.forEach((type) => {
    type.id = String(type.id).trim();
    type.label = typeof type.label === 'object' && type.label ? type.label : bi(String(type.label || type.id), '');
    type.layout = type.layout === 'web' ? 'web' : 'engineering';
  });
  if (!Array.isArray(data.projects)) data.projects = [];
  const fallbackId = data.types[0].id;
  data.projects.forEach((project) => {
    if (!project) return;
    if (!project.kind || !data.types.some((type) => type.id === project.kind)) project.kind = fallbackId;
  });
}

function projectType(typeId) {
  return (data && Array.isArray(data.types) ? data.types : DEFAULT_TYPES).find((type) => type.id === typeId) || null;
}

function isBuiltInType(type) {
  return Boolean(type && (type.builtin === 'projects' || type.builtin === 'web'));
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
}

function setConnectStatus(message, type) {
  if (!connectStatus) return;
  connectStatus.textContent = message || '';
  connectStatus.classList.toggle('is-error', type === 'error');
  connectStatus.classList.toggle('is-success', type === 'success');
}

function showToast(message, isError) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle('is-error', Boolean(isError));
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3800);
}

function friendlyError(error, action) {
  const status = error && error.status;
  if (status === 401) return 'GitHub rejected the token (401). Check that it is correct and not expired.';
  if (status === 403) return `GitHub denied ${action || 'this action'} (403). The token needs Contents: Read and write on ${OWNER}/${REPO}.`;
  if (status === 404) return `GitHub could not find ${REPO} or ${DATA_PATH} (404). Check that the token has access to this repository.`;
  if (status === 409) return 'The file changed on GitHub since you loaded it (409). Reload from GitHub before saving again.';
  if (status === 422) return 'GitHub rejected the update (422). Check the repository branch and try again.';
  return (error && error.message) || 'Something went wrong while talking to GitHub.';
}

/* ---------- local passphrase lock ---------- */
function bytesToBase64(bytes) {
  let binary = '';
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(String(value || ''));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function readLockRecord() {
  try {
    const raw = localStorage.getItem(LOCK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.salt || !parsed.hash) return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

async function derivePassphrase(passphrase, salt, iterations) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('This browser cannot use the local passphrase lock. Open this page over HTTPS in a modern browser.');
  }
  const material = await window.crypto.subtle.importKey(
    'raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await window.crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, material, 256
  );
  return new Uint8Array(bits);
}

function timingSafeEqual(first, second) {
  if (!first || !second || first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index += 1) difference |= first[index] ^ second[index];
  return difference === 0;
}

async function createLock(passphrase) {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iterations = 210000;
  const hash = await derivePassphrase(passphrase, salt, iterations);
  const record = { v: 1, iterations, salt: bytesToBase64(salt), hash: bytesToBase64(hash) };
  localStorage.setItem(LOCK_KEY, JSON.stringify(record));
}

async function checkPassphrase(passphrase) {
  const record = readLockRecord();
  if (!record) return false;
  const salt = base64ToBytes(record.salt);
  const expected = base64ToBytes(record.hash);
  const iterations = Number(record.iterations) || 210000;
  const actual = await derivePassphrase(passphrase, salt, iterations);
  return timingSafeEqual(actual, expected);
}

function isSessionUnlocked() {
  try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch (error) { return false; }
}

function setSessionUnlocked(value) {
  try {
    if (value) sessionStorage.setItem(UNLOCK_KEY, '1');
    else sessionStorage.removeItem(UNLOCK_KEY);
  } catch (error) { /* storage unavailable */ }
}

function setLockStatus(message, type) {
  if (!lockStatus) return;
  lockStatus.textContent = message || '';
  lockStatus.classList.toggle('is-error', type === 'error');
  lockStatus.classList.toggle('is-success', type === 'success');
}

function showLockScreen() {
  const hasLock = Boolean(readLockRecord());
  const setup = !hasLock;
  lockScreen.hidden = false;
  adminShell.hidden = true;
  lockNowBtn.hidden = true;
  disconnectBtn.hidden = true;
  editor.hidden = true;
  lockConfirmLabel.hidden = !setup;
  lockConfirm.required = setup;
  lockTitle.innerHTML = setup ? 'Create <span class="gradient-text">passphrase.</span>' : 'Enter <span class="gradient-text">passphrase.</span>';
  lockLede.textContent = setup
    ? 'First visit on this browser. Create a passphrase for the admin editor. It stays on this device and is never sent anywhere.'
    : 'This editor is locked on this browser. The passphrase is checked locally; it is never sent anywhere or saved in the repository.';
  lockPassLabelText.textContent = setup ? 'New admin passphrase' : 'Admin passphrase';
  lockBtn.textContent = setup ? 'Set passphrase' : 'Unlock';
  resetLockBtn.hidden = setup;
  lockPassphrase.value = '';
  lockConfirm.value = '';
  setLockStatus('');
  window.setTimeout(() => lockPassphrase.focus(), 0);
}

async function startAdmin() {
  token = '';
  data = null;
  fileSha = '';
  dirty = false;
  editingProjectId = null;
  editingTypeIndex = null;
  editingSkillIndex = null;
  updateSaveUi();
  const storedToken = readStoredToken();
  if (storedToken) {
    rememberToken.checked = Boolean(localStorage.getItem(TOKEN_KEY));
    tokenInput.value = storedToken;
    connectPanel.hidden = true;
    editor.hidden = true;
    await connectWithToken(storedToken, rememberToken.checked);
  } else {
    rememberToken.checked = true;
    connectPanel.hidden = false;
    editor.hidden = true;
    disconnectBtn.hidden = true;
  }
}

async function showAdminShell() {
  lockScreen.hidden = true;
  adminShell.hidden = false;
  lockNowBtn.hidden = false;
  await startAdmin();
}

/* ---------- GitHub OAuth popup sign-in ---------- */
function oauthConfigured() {
  return Boolean(OAUTH_CLIENT_ID && OAUTH_PROXY_URL);
}

function oauthRedirectUri() {
  return new URL(OAUTH_CALLBACK_PAGE, window.location.href).href;
}

function base64UrlFromBytes(bytes) {
  let binary = '';
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomUrlSafeString(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlFromBytes(bytes);
}

async function pkceChallenge(verifier) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return base64UrlFromBytes(new Uint8Array(digest));
}

function setupOAuthUi() {
  if (!githubSigninBtn) return;
  if (oauthConfigured()) return;
  githubSigninBtn.disabled = true;
  if (githubSigninHint) githubSigninHint.hidden = true;
  if (githubSigninUnconfigured) githubSigninUnconfigured.hidden = false;
}

async function startGithubSignIn() {
  if (!oauthConfigured()) {
    setConnectStatus('GitHub sign-in is not configured on this deployment yet. Use a personal access token below.', 'error');
    return;
  }
  githubSigninBtn.disabled = true;
  try {
    const verifier = randomUrlSafeString(48);
    const state = randomUrlSafeString(24);
    const challenge = await pkceChallenge(verifier);
    try {
      sessionStorage.setItem(OAUTH_STATE_KEY, JSON.stringify({ state, verifier }));
    } catch (error) { /* storage unavailable */ }
    const url = new URL('https://github.com/login/oauth/authorize');
    url.search = new URLSearchParams({
      client_id: OAUTH_CLIENT_ID,
      redirect_uri: oauthRedirectUri(),
      scope: OAUTH_SCOPE,
      state,
      code_challenge: challenge,
      code_challenge_method: 'S256'
    }).toString();
    const width = 720;
    const height = 820;
    const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2));
    const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2));
    const popup = window.open(url.toString(), 'portfolio-github-signin', `popup=yes,width=${width},height=${height},left=${left},top=${top}`);
    if (!popup) {
      setConnectStatus('The sign-in popup was blocked. Allow popups for this page and try again.', 'error');
      return;
    }
    popup.focus();
    setConnectStatus('Waiting for you to approve access on GitHub...');
  } catch (error) {
    setConnectStatus('Could not start GitHub sign-in.', 'error');
  } finally {
    githubSigninBtn.disabled = false;
  }
}

async function handleOAuthMessage(event) {
  if (event.origin !== window.location.origin) return;
  const payload = event.data;
  if (!payload || payload.type !== 'portfolio-oauth') return;
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(OAUTH_STATE_KEY) || 'null'); } catch (error) { saved = null; }
  try { sessionStorage.removeItem(OAUTH_STATE_KEY); } catch (error) { /* storage unavailable */ }
  if (!saved || !payload.state || payload.state !== saved.state) {
    setConnectStatus('Sign-in could not be verified. Please try again.', 'error');
    return;
  }
  if (payload.error) {
    setConnectStatus(payload.error === 'access_denied' ? 'GitHub sign-in was cancelled.' : `GitHub sign-in failed: ${payload.error}`, 'error');
    return;
  }
  if (!payload.code) {
    setConnectStatus('GitHub did not send an authorization code.', 'error');
    return;
  }
  setConnectStatus('Finishing sign-in...');
  try {
    const endpoint = `${String(OAUTH_PROXY_URL).replace(/\/+$/, '')}/exchange`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: payload.code, code_verifier: saved.verifier, redirect_uri: oauthRedirectUri() })
    });
    let result = null;
    try { result = await response.json(); } catch (error) { result = null; }
    if (!response.ok || !result || !result.access_token) {
      const detail = result && (result.error_description || result.error) ? ` (${result.error_description || result.error})` : '';
      throw new Error(`Sign-in exchange failed${detail}`);
    }
    tokenInput.value = '';
    await connectWithToken(result.access_token, rememberToken.checked);
  } catch (error) {
    setConnectStatus(error && error.message ? error.message : 'GitHub sign-in failed.', 'error');
  }
}

/* ---------- token storage + API ---------- */
function readStoredToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
  } catch (error) { return ''; }
}

function storeToken(value, remember) {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
    if (!value) return;
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, value);
  } catch (error) { /* storage unavailable */ }
}

async function apiFetch(path, options = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body) headers['Content-Type'] = 'application/json';
  const response = await fetch(`https://api.github.com${path}`, { ...options, headers });
  let payload = null;
  try { payload = await response.json(); } catch (error) { payload = null; }
  if (!response.ok) {
    const message = payload && payload.message ? payload.message : `GitHub request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}

function decodeBase64(content) {
  const binary = atob(String(content || '').replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  return btoa(binary);
}

/* ---------- connect / load / save ---------- */
async function connectWithToken(candidate, remember) {
  if (!candidate) {
    setConnectStatus('Paste a GitHub fine-grained token first.', 'error');
    return false;
  }
  connectBtn.disabled = true;
  setConnectStatus('Checking token with GitHub...');
  token = candidate;
  try {
    const user = await apiFetch('/user');
    await apiFetch(`/repos/${OWNER}/${REPO}`);
    await loadDataFromGithub();
    storeToken(token, remember);
    setConnectStatus(`Connected as ${user.login}.`, 'success');
    connectedAs.textContent = `CONNECTED AS ${String(user.login || '').toUpperCase()} · ${OWNER}/${REPO}`;
    connectPanel.hidden = true;
    editor.hidden = false;
    disconnectBtn.hidden = false;
    dirty = false;
    renderAll();
    return true;
  } catch (error) {
    token = '';
    storeToken('', false);
    setConnectStatus(friendlyError(error, 'reading the repository'), 'error');
    connectPanel.hidden = false;
    editor.hidden = true;
    disconnectBtn.hidden = true;
    return false;
  } finally {
    connectBtn.disabled = false;
  }
}

async function loadDataFromGithub() {
  const file = await apiFetch(`/repos/${OWNER}/${REPO}/contents/${DATA_PATH}?ref=${encodeURIComponent(BRANCH)}`);
  if (!file || typeof file.content !== 'string') throw new Error('The portfolio data file has no content.');
  const parsed = JSON.parse(decodeBase64(file.content));
  if (!parsed || !Array.isArray(parsed.projects) || !Array.isArray(parsed.skills)) {
    throw new Error('The portfolio data file is missing projects or skills arrays.');
  }
  data = parsed;
  if (!data.schema) data.schema = 2;
  ensureTypes();
  ensureContent();
  fileSha = file.sha;
}

async function saveDataToGithub() {
  if (!data) return;
  saveBtn.disabled = true;
  saveStatus.textContent = 'Saving to GitHub...';
  try {
    const content = `${JSON.stringify(data, null, 2)}\n`;
    const response = await apiFetch(`/repos/${OWNER}/${REPO}/contents/${DATA_PATH}`, {
      method: 'PUT',
      body: JSON.stringify({
        message: 'Update portfolio content',
        content: encodeBase64(content),
        sha: fileSha,
        branch: BRANCH
      })
    });
    if (response && response.content && response.content.sha) fileSha = response.content.sha;
    dirty = false;
    updateSaveUi();
    showToast('Saved to GitHub. GitHub Pages will rebuild in about a minute.');
  } catch (error) {
    updateSaveUi();
    showToast(friendlyError(error, 'saving'), true);
  }
}

function updateSaveUi() {
  if (!saveBtn || !saveStatus) return;
  saveBtn.disabled = !dirty || !data;
  saveStatus.textContent = dirty ? 'Unsaved changes. Click Save to GitHub to publish.' : 'All changes saved';
  saveStatus.classList.toggle('is-dirty', dirty);
}

function markDirty() {
  dirty = true;
  updateSaveUi();
}

/* ---------- page content editor ---------- */
function getByPath(root, path) {
  if (!root) return undefined;
  return String(path || '').split('.').filter(Boolean).reduce((node, key) => (
    node && typeof node === 'object' ? node[key] : undefined
  ), root);
}

function setByPath(root, path, value) {
  const keys = String(path || '').split('.').filter(Boolean);
  if (!keys.length) return;
  let node = root;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      node[key] = value;
      return;
    }
    if (!node[key] || typeof node[key] !== 'object') node[key] = {};
    node = node[key];
  });
}

function ensureContent() {
  if (!data) return;
  if (!data.content || typeof data.content !== 'object' || Array.isArray(data.content)) data.content = {};
  const branding = data.content.branding;
  if (!branding || typeof branding !== 'object' || Array.isArray(branding)) data.content.branding = {};
  if (data.content.branding.logo === undefined || data.content.branding.logo === null) data.content.branding.logo = 'assets/images/ay-logo.svg';
  if (data.content.branding.favicon === undefined || data.content.branding.favicon === null) data.content.branding.favicon = 'assets/images/ay-logo.svg';
}

function findContentList(path) {
  for (const group of CONTENT_SCHEMA) {
    const list = (group.lists || []).find((entry) => entry.path === path);
    if (list) return list;
  }
  return null;
}

function blankContentItem(list) {
  if (list.fields.length === 1 && !list.fields[0].path) return { en: '', ar: '' };
  const item = {};
  list.fields.forEach((field) => {
    if (!field.path) return;
    item[field.path] = field.type === 'bi' ? { en: '', ar: '' } : '';
  });
  if (list.path === 'about.education') item.icon = 'engineering';
  return item;
}

function renderContentField(field, value, path) {
  const attribute = escapeHtml(path);
  if (field.type === 'bi') {
    const source = value && typeof value === 'object' ? value : {};
    const en = source.en === undefined || source.en === null ? '' : String(source.en);
    const ar = source.ar === undefined || source.ar === null ? '' : String(source.ar);
    const inputs = field.multiline
      ? `<label>English <textarea data-content-path="${attribute}" data-content-lang="en" rows="2">${escapeHtml(en)}</textarea></label>
         <label>Arabic <textarea data-content-path="${attribute}" data-content-lang="ar" dir="auto" rows="2">${escapeHtml(ar)}</textarea></label>`
      : `<label>English <input data-content-path="${attribute}" data-content-lang="en" type="text" value="${escapeHtml(en)}"/></label>
         <label>Arabic <input data-content-path="${attribute}" data-content-lang="ar" dir="auto" type="text" value="${escapeHtml(ar)}"/></label>`;
    return `<div class="field full content-bi"><span class="content-label">${escapeHtml(field.label)}</span><div class="content-bi-grid">${inputs}</div></div>`;
  }
  const text = value === undefined || value === null ? '' : String(value);
  if (field.type === 'image') {
    const preview = text
      ? `<img alt="" class="content-image-preview" src="${escapeHtml(assetUrl(text))}"/>`
      : '<span class="content-image-preview is-empty">No image</span>';
    return `<div class="field full content-image" data-content-image-field="" data-upload-kind="${escapeHtml(field.uploadKind || 'image')}">
      <span class="content-label">${escapeHtml(field.label)}</span>
      <div class="content-image-row">
        ${preview}
        <div class="content-image-controls">
          <input aria-label="${escapeHtml(field.label)} path" data-content-path="${attribute}" data-content-type="text" type="text" value="${escapeHtml(text)}"/>
          <div class="content-image-actions">
            <label class="btn btn-ghost btn-small upload-label">Upload image<input accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml,image/x-icon" data-content-image-file="" type="file" hidden=""/></label>
            <span class="content-image-status status" role="status"></span>
          </div>
        </div>
      </div>
    </div>`;
  }
  return `<label class="field full">${escapeHtml(field.label)}<input data-content-path="${attribute}" data-content-type="text" type="text" value="${escapeHtml(text)}"/></label>`;
}

function renderContentList(list) {
  const raw = getByPath(data && data.content, list.path);
  const items = Array.isArray(raw) ? raw : [];
  const itemName = list.itemName.toLowerCase();
  const itemsHtml = items.map((item, index) => {
    const fieldsHtml = list.fields.map((field) => {
      const path = `${list.path}.${index}${field.path ? `.${field.path}` : ''}`;
      const value = field.path ? getByPath(item, field.path) : item;
      return renderContentField(field, value, path);
    }).join('');
    return `<div class="content-list-item">
      <div class="content-list-head">
        <strong>${escapeHtml(list.itemName)} ${index + 1}</strong>
        <div class="content-list-actions">
          <button class="btn btn-ghost btn-small order-btn" type="button" data-content-move="-1" data-content-list-path="${escapeHtml(list.path)}" data-index="${index}" ${index === 0 ? 'disabled' : ''} aria-label="Move ${escapeHtml(itemName)} up">↑</button>
          <button class="btn btn-ghost btn-small order-btn" type="button" data-content-move="1" data-content-list-path="${escapeHtml(list.path)}" data-index="${index}" ${index === items.length - 1 ? 'disabled' : ''} aria-label="Move ${escapeHtml(itemName)} down">↓</button>
          <button class="btn btn-danger btn-small" type="button" data-content-remove="${escapeHtml(list.path)}" data-index="${index}" aria-label="Remove ${escapeHtml(itemName)} ${index + 1}">Remove</button>
        </div>
      </div>
      <div class="form-grid">${fieldsHtml}</div>
    </div>`;
  }).join('');
  return `<div class="content-list">
    <div class="content-list-title">
      <h4>${escapeHtml(list.title)}</h4>
      <button class="btn btn-ghost btn-small" type="button" data-content-add="${escapeHtml(list.path)}">+ Add ${escapeHtml(itemName)}</button>
    </div>
    ${itemsHtml || '<p class="empty">No items yet.</p>'}
  </div>`;
}

function renderContentForm() {
  if (!contentForm) return;
  if (!data) {
    contentForm.innerHTML = '';
    return;
  }
  ensureContent();
  contentForm.innerHTML = CONTENT_SCHEMA.map((group) => {
    const fieldsHtml = (group.fields || []).map((field) => renderContentField(field, getByPath(data.content, field.path), field.path)).join('');
    const listsHtml = (group.lists || []).map((list) => renderContentList(list)).join('');
    return `<section class="content-group">
      <h3>${escapeHtml(group.title)}</h3>
      ${fieldsHtml ? `<div class="form-grid">${fieldsHtml}</div>` : ''}
      ${listsHtml}
    </section>`;
  }).join('');
}

function handleContentInput(event) {
  const field = event.target.closest('[data-content-path]');
  if (!field || !data) return;
  ensureContent();
  const path = field.dataset.contentPath;
  if (field.dataset.contentLang) {
    let target = getByPath(data.content, path);
    if (!target || typeof target !== 'object' || Array.isArray(target)) {
      target = { en: '', ar: '' };
      setByPath(data.content, path, target);
    }
    target[field.dataset.contentLang] = field.value;
  } else {
    setByPath(data.content, path, field.value);
  }
  markDirty();
}

function handleContentClick(event) {
  if (!data) return;
  ensureContent();
  const addButton = event.target.closest('[data-content-add]');
  if (addButton) {
    const list = findContentList(addButton.dataset.contentAdd);
    if (!list) return;
    let items = getByPath(data.content, list.path);
    if (!Array.isArray(items)) {
      items = [];
      setByPath(data.content, list.path, items);
    }
    items.push(blankContentItem(list));
    renderContentForm();
    markDirty();
    return;
  }
  const removeButton = event.target.closest('[data-content-remove]');
  if (removeButton) {
    const items = getByPath(data.content, removeButton.dataset.contentRemove);
    if (Array.isArray(items)) items.splice(Number(removeButton.dataset.index), 1);
    renderContentForm();
    markDirty();
    return;
  }
  const moveButton = event.target.closest('[data-content-move]');
  if (moveButton) {
    const items = getByPath(data.content, moveButton.dataset.contentListPath);
    if (!Array.isArray(items)) return;
    const index = Number(moveButton.dataset.index);
    const delta = Number(moveButton.dataset.contentMove);
    const swapIndex = index + delta;
    if (swapIndex < 0 || swapIndex >= items.length) return;
    const moved = items[index];
    items[index] = items[swapIndex];
    items[swapIndex] = moved;
    renderContentForm();
    markDirty();
  }
}

/* ---------- rendering ---------- */
function renderAll() {
  ensureTypes();
  ensureContent();
  renderProjectList();
  renderTypeList();
  renderSkillList();
  if (activeTab === 'content') renderContentForm();
  updateSaveUi();
}

function projectSearchText(project, type) {
  if (!project) return '';
  const labels = [
    fieldText(project.title, 'en'), fieldText(project.title, 'ar'),
    fieldText(project.description, 'en'), fieldText(project.description, 'ar'),
    fieldText(type && type.label, 'en'), fieldText(type && type.label, 'ar'),
    ...(Array.isArray(project.tags) ? project.tags.flatMap((tag) => [fieldText(tag, 'en'), fieldText(tag, 'ar')]) : [])
  ];
  return labels.join(' ').toLowerCase();
}

function renderProjectList() {
  const projects = Array.isArray(data && data.projects) ? data.projects : [];
  if (projectCount) projectCount.textContent = String(projects.length);
  if (!projectList) return;
  const query = projectQuery.trim().toLowerCase();
  const visible = projects.map((project, index) => ({ project, index })).filter(({ project }) => {
    if (!query) return true;
    return projectSearchText(project, projectType(project.kind)).includes(query);
  });
  if (projectEmpty) {
    projectEmpty.hidden = visible.length !== 0;
    projectEmpty.textContent = projects.length === 0 ? 'No projects yet. Add your first one.' : 'No projects match your search.';
  }
  projectList.innerHTML = visible.map(({ project, index }) => {
    const titleEn = fieldText(project.title, 'en');
    const titleAr = fieldText(project.title, 'ar');
    const description = fieldText(project.description, 'en') || fieldText(project.description, 'ar');
    const title = titleEn || titleAr || 'Untitled project';
    const type = projectType(project.kind);
    const label = fieldText(type && type.label, 'en') || project.kind || 'Project';
    const layout = type && type.layout === 'web' ? 'web' : 'engineering';
    const subParts = [];
    if (titleAr && titleAr !== titleEn) subParts.push(titleAr);
    if (description) subParts.push(description);
    return `<div class="admin-item">
      <div class="admin-item-thumb"><img alt="" loading="lazy" src="${escapeHtml(assetUrl(project.image))}"/></div>
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(title)} <span class="badge ${layout === 'web' ? 'badge-web' : ''}">${escapeHtml(label)}</span></div>
        <div class="admin-item-sub" dir="auto">${escapeHtml(subParts.join(' · '))}</div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-id="${escapeHtml(project.id)}" ${index === 0 ? 'disabled' : ''} aria-label="Move project up">↑</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-id="${escapeHtml(project.id)}" ${index === projects.length - 1 ? 'disabled' : ''} aria-label="Move project down">↓</button>
        <button class="btn btn-ghost btn-small" type="button" data-action="duplicate" data-id="${escapeHtml(project.id)}">Duplicate</button>
        <button class="btn btn-ghost btn-small" type="button" data-action="edit" data-id="${escapeHtml(project.id)}">Edit</button>
        <button class="btn btn-danger btn-small" type="button" data-action="delete" data-id="${escapeHtml(project.id)}">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function renderTypeList() {
  const types = Array.isArray(data && data.types) ? data.types : [];
  if (typeCount) typeCount.textContent = String(types.length);
  if (typeEmpty) typeEmpty.hidden = types.length !== 0;
  if (!typeList) return;
  typeList.innerHTML = types.map((type, index) => {
    const labelEn = fieldText(type.label, 'en') || type.id;
    const labelAr = fieldText(type.label, 'ar');
    const count = (data.projects || []).filter((project) => project.kind === type.id).length;
    const layout = type.layout === 'web' ? 'Web-style card' : 'Engineering-style card';
    const builtin = isBuiltInType(type) ? ' · built-in section' : '';
    return `<div class="admin-item">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(labelEn)} <span class="badge ${type.layout === 'web' ? 'badge-web' : ''}">${escapeHtml(type.id)}</span></div>
        <div class="admin-item-sub" dir="auto">${labelAr ? escapeHtml(labelAr) + ' · ' : ''}${escapeHtml(layout)}${builtin} · ${count} project${count === 1 ? '' : 's'}</div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-index="${index}" ${index === 0 ? 'disabled' : ''} aria-label="Move project type up">↑</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-index="${index}" ${index === types.length - 1 ? 'disabled' : ''} aria-label="Move project type down">↓</button>
        <button class="btn btn-ghost btn-small" type="button" data-action="edit" data-index="${index}">Edit</button>
        <button class="btn btn-danger btn-small" type="button" data-action="delete" data-index="${index}" ${isBuiltInType(type) ? 'disabled title="Built-in types cannot be deleted"' : ''}>Delete</button>
      </div>
    </div>`;
  }).join('');
}

function renderSkillList() {
  const groups = Array.isArray(data && data.skills) ? data.skills : [];
  if (skillCount) skillCount.textContent = String(groups.length);
  if (skillEmpty) skillEmpty.hidden = groups.length !== 0;
  if (!skillList) return;
  skillList.innerHTML = groups.map((group, groupIndex) => {
    const titleEn = fieldText(group.title, 'en');
    const titleAr = fieldText(group.title, 'ar');
    const items = Array.isArray(group.items) ? group.items : [];
    const chips = items.map((item, itemIndex) => {
      const en = fieldText(item, 'en');
      const ar = fieldText(item, 'ar');
      const aria = `Remove ${en || ar || 'item'} from ${titleEn || titleAr || 'this group'}`;
      return `<span class="skill-chip">${escapeHtml(en || ar)}${ar && ar !== en ? `<span class="skill-chip-ar" dir="rtl">${escapeHtml(ar)}</span>` : ''}<button type="button" data-action="remove-item" data-group="${groupIndex}" data-item="${itemIndex}" aria-label="${escapeHtml(aria)}">×</button></span>`;
    }).join('');
    return `<div class="admin-item">
      <div class="admin-item-info">
        <div class="skill-admin-summary">
          <div class="skill-admin-title">${escapeHtml(titleEn || titleAr || 'Untitled group')}${titleAr && titleAr !== titleEn ? `<span class="ar" dir="rtl">${escapeHtml(titleAr)}</span>` : ''} <span class="badge">${items.length} item${items.length === 1 ? '' : 's'}</span></div>
          <div class="skill-admin-items">${chips || '<span class="hint">No skill items yet.</span>'}</div>
        </div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-index="${groupIndex}" ${groupIndex === 0 ? 'disabled' : ''} aria-label="Move skill group up">↑</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-index="${groupIndex}" ${groupIndex === groups.length - 1 ? 'disabled' : ''} aria-label="Move skill group down">↓</button>
        <button class="btn btn-ghost btn-small" type="button" data-action="edit" data-index="${groupIndex}">Edit</button>
        <button class="btn btn-danger btn-small" type="button" data-action="delete" data-index="${groupIndex}">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function setActiveTab(name) {
  activeTab = name;
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === name;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });
  Object.entries(tabPanels).forEach(([key, panel]) => {
    if (panel) panel.hidden = key !== name;
  });
  if (name === 'content') renderContentForm();
}

/* ---------- project modal ---------- */
function setValue(selector, value) {
  const field = $(selector);
  if (field) field.value = value === undefined || value === null ? '' : value;
}

function architectureToText(rows, language) {
  return (Array.isArray(rows) ? rows : []).map((row) => (Array.isArray(row) ? row : []).map((node) => {
    const label = typeof node === 'string' ? node : fieldText(node.label, language);
    const tone = node && node.tone ? `${node.tone}:` : '';
    return `${tone}${label}`;
  }).join(' | ')).join('\n');
}

function populateProjectTypeOptions(selectedId) {
  const types = Array.isArray(data && data.types) ? data.types : [];
  pKind.innerHTML = types.map((type) => `<option value="${escapeHtml(type.id)}">${escapeHtml(fieldText(type.label, 'en') || type.id)}${fieldText(type.label, 'ar') ? ` / ${escapeHtml(fieldText(type.label, 'ar'))}` : ''}</option>`).join('');
  if (types.some((type) => type.id === selectedId)) pKind.value = selectedId;
}

function syncKindFields() {
  const type = projectType(pKind.value);
  const layout = type && type.layout === 'web' ? 'web' : 'engineering';
  if (engineeringFields) engineeringFields.hidden = layout !== 'engineering';
  if (webFields) webFields.hidden = layout !== 'web';
}

function updateImagePreview() {
  const value = pImage ? pImage.value.trim() : '';
  if (!pImagePreviewWrap || !pImagePreview) return;
  if (!value) {
    pImagePreviewWrap.hidden = true;
    pImagePreview.removeAttribute('src');
    return;
  }
  pImagePreview.src = assetUrl(value);
  pImagePreviewWrap.hidden = false;
}

function resetImageUi() {
  if (pImageFile) pImageFile.value = '';
  if (pImageStatus) pImageStatus.textContent = '';
  updateImagePreview();
}

function openProjectModal(project) {
  editingProjectId = project ? project.id : null;
  projectForm.reset();
  const defaultKind = project && project.kind ? project.kind : (data && data.types && data.types[0] ? data.types[0].id : 'engineering');
  populateProjectTypeOptions(defaultKind);
  resetImageUi();
  if (project) {
    setValue('#p-image', project.image);
    setValue('#p-alt-en', fieldText(project.imageAlt, 'en'));
    setValue('#p-alt-ar', fieldText(project.imageAlt, 'ar'));
    setValue('#p-title-en', fieldText(project.title, 'en'));
    setValue('#p-title-ar', fieldText(project.title, 'ar'));
    setValue('#p-desc-en', fieldText(project.description, 'en'));
    setValue('#p-desc-ar', fieldText(project.description, 'ar'));
    const tags = Array.isArray(project.tags) ? project.tags : [];
    setValue('#p-tags-en', tags.map((tag) => fieldText(tag, 'en')).join(', '));
    setValue('#p-tags-ar', tags.map((tag) => fieldText(tag, 'ar')).join(', '));
    setValue('#p-label-en', fieldText(project.visualLabel, 'en'));
    setValue('#p-label-ar', fieldText(project.visualLabel, 'ar'));
    setValue('#p-meta-en', fieldText(project.meta, 'en'));
    setValue('#p-meta-ar', fieldText(project.meta, 'ar'));
    setValue('#p-pill-en', fieldText(project.pill, 'en'));
    setValue('#p-pill-ar', fieldText(project.pill, 'ar'));
    const rows = project.arch && Array.isArray(project.arch.rows) ? project.arch.rows : [];
    setValue('#p-arch-en', architectureToText(rows, 'en'));
    setValue('#p-arch-ar', architectureToText(rows, 'ar'));
    setValue('#p-details-en', fieldText(project.details, 'en'));
    setValue('#p-details-ar', fieldText(project.details, 'ar'));
    setValue('#p-badge-en', fieldText(project.badge, 'en'));
    setValue('#p-badge-ar', fieldText(project.badge, 'ar'));
    setValue('#p-category-en', fieldText(project.category, 'en'));
    setValue('#p-category-ar', fieldText(project.category, 'ar'));
    const links = Array.isArray(project.links) ? project.links : [];
    const github = links.find((link) => link.type === 'github');
    const demo = links.find((link) => link.type === 'demo');
    setValue('#p-github', github ? github.url : '');
    setValue('#p-demo', demo ? demo.url : '');
  }
  updateImagePreview();
  syncKindFields();
  projectModalTitle.textContent = project ? 'Edit project' : 'Add project';
  projectModal.hidden = false;
  document.body.classList.add('modal-open');
  const titleField = $('#p-title-en');
  if (titleField) titleField.focus();
}

function parseArchRow(line) {
  return line.split('|').map((part) => part.trim()).filter(Boolean).map((raw) => {
    const match = raw.match(/^(vis|hw):\s*(.+)$/i);
    if (match) return { label: match[2].trim(), tone: match[1].toLowerCase() };
    return { label: raw, tone: '' };
  });
}

function parseArchitecture(enText, arText) {
  const enRows = parseLines(enText).map(parseArchRow);
  const arRows = parseLines(arText).map(parseArchRow);
  const rowCount = Math.max(enRows.length, arRows.length);
  const rows = [];
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const enRow = enRows[rowIndex] || [];
    const arRow = arRows[rowIndex] || [];
    const nodeCount = Math.max(enRow.length, arRow.length);
    const nodes = [];
    for (let nodeIndex = 0; nodeIndex < nodeCount; nodeIndex += 1) {
      const enNode = enRow[nodeIndex] || arRow[nodeIndex];
      const arNode = arRow[nodeIndex] || enNode;
      if (!enNode || !arNode) continue;
      const node = { label: bi(enNode.label, arNode.label) };
      const tone = enNode.tone || arNode.tone;
      if (tone) node.tone = tone;
      nodes.push(node);
    }
    if (nodes.length) rows.push(nodes);
  }
  return rows;
}

function handleProjectSubmit(event) {
  event.preventDefault();
  if (!data) return;
  const value = (selector) => String(($(selector) && $(selector).value) || '').trim();
  const selectedType = projectType(value('#p-kind')) || (data.types && data.types[0]) || DEFAULT_TYPES[0];
  const kind = selectedType.id;
  const layout = selectedType.layout === 'web' ? 'web' : 'engineering';
  const typeLabelEn = fieldText(selectedType.label, 'en') || selectedType.id;
  const typeLabelAr = fieldText(selectedType.label, 'ar') || typeLabelEn;
  const titleEn = value('#p-title-en');
  const titleAr = value('#p-title-ar');
  const descEn = value('#p-desc-en');
  const descAr = value('#p-desc-ar');
  if (!titleEn || !descEn) return;

  const tagEnList = parseList(value('#p-tags-en'));
  const tagArList = parseList(value('#p-tags-ar'));
  const tags = tagEnList.map((en, index) => ({ en, ar: tagArList[index] || en }));
  const links = [];
  const githubUrl = value('#p-github');
  const demoUrl = value('#p-demo');
  if (githubUrl && !isHttpUrl(githubUrl)) {
    showToast('GitHub URL must start with http:// or https://', true);
    $('#p-github').focus();
    return;
  }
  if (demoUrl && !isHttpUrl(demoUrl)) {
    showToast('Demo URL must start with http:// or https://', true);
    $('#p-demo').focus();
    return;
  }
  if (githubUrl) links.push({ type: 'github', url: githubUrl });
  if (demoUrl) links.push({ type: 'demo', url: demoUrl });

  let id = editingProjectId;
  if (!id) {
    const existingIds = data.projects.map((project) => project.id);
    id = uniqueId(slugify(titleEn), existingIds);
  }

  const project = {
    id,
    kind,
    title: bi(titleEn, titleAr),
    description: bi(descEn, descAr),
    tags,
    image: value('#p-image'),
    imageAlt: bi(value('#p-alt-en'), value('#p-alt-ar')),
    links
  };

  if (layout === 'engineering') {
    project.visualLabel = bi(value('#p-label-en'), value('#p-label-ar'));
    project.meta = bi(value('#p-meta-en'), value('#p-meta-ar'));
    const pillEn = value('#p-pill-en');
    const pillAr = value('#p-pill-ar');
    if (pillEn || pillAr) project.pill = bi(pillEn, pillAr);
    const rows = parseArchitecture(value('#p-arch-en'), value('#p-arch-ar'));
    if (rows.length) {
      project.arch = {
        caption: {
          en: 'System architecture',
          ar: 'بنية النظام'
        },
        rows
      };
    }
    const detailsEn = value('#p-details-en');
    const detailsAr = value('#p-details-ar');
    if (detailsEn || detailsAr) project.details = bi(detailsEn, detailsAr);
  } else {
    const badgeFallbackEn = kind === 'web' ? 'WordPress Project' : typeLabelEn;
    const badgeFallbackAr = kind === 'web' ? 'مشروع ووردبريس' : typeLabelAr;
    const categoryFallbackEn = kind === 'web' ? 'WEBSITE DEVELOPMENT' : typeLabelEn.toUpperCase();
    const categoryFallbackAr = kind === 'web' ? 'تطوير المواقع' : typeLabelAr;
    project.badge = bi(value('#p-badge-en') || badgeFallbackEn, value('#p-badge-ar') || badgeFallbackAr);
    project.category = bi(value('#p-category-en') || categoryFallbackEn, value('#p-category-ar') || categoryFallbackAr);
  }

  if (editingProjectId) {
    const index = data.projects.findIndex((item) => item.id === editingProjectId);
    if (index !== -1) data.projects[index] = project;
  } else {
    data.projects.push(project);
  }
  editingProjectId = null;
  closeModal(projectModal);
  markDirty();
  renderAll();
  showToast('Project saved locally. Click Save to GitHub to publish.');
}

/* ---------- image upload + project type modal ---------- */
function bytesToBase64Chunked(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  return btoa(binary);
}

async function uploadProjectImage(file) {
  if (!file) return;
  if (!token || !data) {
    showToast('Connect to GitHub before uploading an image.', true);
    return;
  }
  const allowed = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' };
  if (!allowed[file.type]) {
    showToast('Use a PNG, JPEG, WebP, GIF, or AVIF image.', true);
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('Image is too large. Keep uploads under 5 MB.', true);
    return;
  }
  pImageStatus.classList.remove('is-error');
  pImageStatus.textContent = `Uploading ${file.name} to GitHub...`;
  if (pImageFile) pImageFile.disabled = true;
  try {
    const title = String(($('#p-title-en') && $('#p-title-en').value) || 'project').trim();
    const filename = `${slugify(title)}-${Date.now()}.${allowed[file.type]}`;
    const path = `assets/images/uploads/${filename}`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const encodedPath = path.split('/').map(encodeURIComponent).join('/');
    const response = await apiFetch(`/repos/${OWNER}/${REPO}/contents/${encodedPath}`, {
      method: 'PUT',
      body: JSON.stringify({
        message: `Upload project image ${filename}`,
        content: bytesToBase64Chunked(bytes),
        branch: BRANCH
      })
    });
    const savedPath = response && response.content && response.content.path ? response.content.path : path;
    if (pImage) pImage.value = savedPath;
    updateImagePreview();
    pImageStatus.textContent = `Uploaded to ${savedPath}. Save the project to use it.`;
    showToast('Image uploaded to GitHub. Save the project to publish it.');
  } catch (error) {
    pImageStatus.textContent = friendlyError(error, 'uploading the image');
    pImageStatus.classList.add('is-error');
    showToast(friendlyError(error, 'uploading the image'), true);
  } finally {
    if (pImageFile) pImageFile.disabled = false;
  }
}

const CONTENT_IMAGE_TYPES = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
  'image/x-icon': 'ico',
  'image/vnd.microsoft.icon': 'ico'
};

async function uploadContentImage(input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const wrapper = input.closest('[data-content-image-field]');
  const status = wrapper && wrapper.querySelector('.content-image-status');
  const pathInput = wrapper && wrapper.querySelector('[data-content-path]');
  const setStatus = (message, isError) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-error', Boolean(isError));
  };
  if (!token || !data || !wrapper || !pathInput) {
    showToast('Connect to GitHub before uploading an image.', true);
    input.value = '';
    return;
  }
  const ext = CONTENT_IMAGE_TYPES[file.type];
  if (!ext) {
    setStatus('Use a PNG, JPEG, WebP, GIF, AVIF, SVG, or ICO image.', true);
    input.value = '';
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    setStatus('Image is too large. Keep uploads under 5 MB.', true);
    input.value = '';
    return;
  }
  const kind = wrapper.dataset.uploadKind || 'image';
  setStatus(`Uploading ${file.name} to GitHub...`);
  input.disabled = true;
  try {
    const filename = `${kind}-${Date.now()}.${ext}`;
    const path = `assets/images/uploads/${filename}`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const encodedPath = path.split('/').map(encodeURIComponent).join('/');
    const response = await apiFetch(`/repos/${OWNER}/${REPO}/contents/${encodedPath}`, {
      method: 'PUT',
      body: JSON.stringify({
        message: `Upload ${kind} image ${filename}`,
        content: bytesToBase64Chunked(bytes),
        branch: BRANCH
      })
    });
    const savedPath = response && response.content && response.content.path ? response.content.path : path;
    setByPath(data.content, pathInput.dataset.contentPath, savedPath);
    pathInput.value = savedPath;
    const preview = wrapper.querySelector('.content-image-preview');
    if (preview && preview.tagName === 'IMG') {
      preview.src = assetUrl(savedPath);
    } else if (preview) {
      const image = document.createElement('img');
      image.alt = '';
      image.className = 'content-image-preview';
      image.src = assetUrl(savedPath);
      preview.replaceWith(image);
    }
    markDirty();
    setStatus(`Uploaded ${savedPath}. Click Save changes to publish.`);
    showToast('Image uploaded to GitHub. Click Save changes to publish it.');
  } catch (error) {
    setStatus(friendlyError(error, 'uploading the image'), true);
    showToast(friendlyError(error, 'uploading the image'), true);
  } finally {
    input.disabled = false;
    input.value = '';
  }
}

function openTypeModal(index) {
  editingTypeIndex = typeof index === 'number' ? index : null;
  typeForm.reset();
  const type = editingTypeIndex !== null && data.types[editingTypeIndex] ? data.types[editingTypeIndex] : null;
  const layoutSelect = $('#t-layout');
  layoutSelect.disabled = false;
  if (type) {
    setValue('#t-label-en', fieldText(type.label, 'en'));
    setValue('#t-label-ar', fieldText(type.label, 'ar'));
    layoutSelect.value = type.layout === 'web' ? 'web' : 'engineering';
    setValue('#t-eyebrow-en', fieldText(type.eyebrow, 'en'));
    setValue('#t-eyebrow-ar', fieldText(type.eyebrow, 'ar'));
    setValue('#t-heading-en', fieldText(type.heading, 'en'));
    setValue('#t-heading-ar', fieldText(type.heading, 'ar'));
    setValue('#t-desc-en', fieldText(type.description, 'en'));
    setValue('#t-desc-ar', fieldText(type.description, 'ar'));
    if (isBuiltInType(type)) layoutSelect.disabled = true;
  }
  typeModalTitle.textContent = type ? 'Edit project type' : 'Add project type';
  typeModal.hidden = false;
  document.body.classList.add('modal-open');
  const labelField = $('#t-label-en');
  if (labelField) labelField.focus();
}

function handleTypeSubmit(event) {
  event.preventDefault();
  if (!data) return;
  const value = (selector) => String(($(selector) && $(selector).value) || '').trim();
  const labelEn = value('#t-label-en');
  const labelAr = value('#t-label-ar');
  if (!labelEn) return;
  if (editingTypeIndex !== null && data.types[editingTypeIndex]) {
    const type = data.types[editingTypeIndex];
    type.label = bi(labelEn, labelAr);
    if (!isBuiltInType(type)) {
      type.layout = value('#t-layout') === 'web' ? 'web' : 'engineering';
      if (value('#t-eyebrow-en') || value('#t-eyebrow-ar')) type.eyebrow = bi(value('#t-eyebrow-en'), value('#t-eyebrow-ar'));
      else delete type.eyebrow;
      if (value('#t-heading-en') || value('#t-heading-ar')) type.heading = bi(value('#t-heading-en'), value('#t-heading-ar'));
      else delete type.heading;
      if (value('#t-desc-en') || value('#t-desc-ar')) type.description = bi(value('#t-desc-en'), value('#t-desc-ar'));
      else delete type.description;
    }
  } else {
    const existingIds = data.types.map((type) => type.id);
    const id = uniqueId(slugify(labelEn), existingIds);
    const type = { id, label: bi(labelEn, labelAr), layout: value('#t-layout') === 'web' ? 'web' : 'engineering' };
    if (value('#t-eyebrow-en') || value('#t-eyebrow-ar')) type.eyebrow = bi(value('#t-eyebrow-en'), value('#t-eyebrow-ar'));
    if (value('#t-heading-en') || value('#t-heading-ar')) type.heading = bi(value('#t-heading-en'), value('#t-heading-ar'));
    if (value('#t-desc-en') || value('#t-desc-ar')) type.description = bi(value('#t-desc-en'), value('#t-desc-ar'));
    data.types.push(type);
  }
  editingTypeIndex = null;
  closeModal(typeModal);
  markDirty();
  renderAll();
  showToast('Project type saved locally. Click Save to GitHub to publish.');
}

/* ---------- skill modal ---------- */
function openSkillModal(groupIndex) {
  editingSkillIndex = typeof groupIndex === 'number' ? groupIndex : null;
  skillForm.reset();
  if (editingSkillIndex !== null) {
    const group = data.skills[editingSkillIndex];
    if (group) {
      setValue('#s-title-en', fieldText(group.title, 'en'));
      setValue('#s-title-ar', fieldText(group.title, 'ar'));
      const items = Array.isArray(group.items) ? group.items : [];
      setValue('#s-items-en', items.map((item) => fieldText(item, 'en')).join('\n'));
      setValue('#s-items-ar', items.map((item) => fieldText(item, 'ar')).join('\n'));
    }
  }
  skillModalTitle.textContent = editingSkillIndex !== null ? 'Edit skill group' : 'Add skill group';
  skillModal.hidden = false;
  document.body.classList.add('modal-open');
  const titleField = $('#s-title-en');
  if (titleField) titleField.focus();
}

function handleSkillSubmit(event) {
  event.preventDefault();
  if (!data) return;
  const value = (selector) => String(($(selector) && $(selector).value) || '').trim();
  const titleEn = value('#s-title-en');
  const titleAr = value('#s-title-ar');
  const itemsEn = parseLines(value('#s-items-en'));
  const itemsAr = parseLines(value('#s-items-ar'));
  if (!titleEn || !itemsEn.length) return;
  const count = Math.max(itemsEn.length, itemsAr.length);
  const items = [];
  for (let index = 0; index < count; index += 1) {
    const en = itemsEn[index] || itemsAr[index];
    const ar = itemsAr[index] || en;
    items.push(bi(en, ar));
  }
  let group;
  if (editingSkillIndex !== null && data.skills[editingSkillIndex]) {
    group = data.skills[editingSkillIndex];
    group.title = bi(titleEn, titleAr);
    group.items = items;
    if (!group.id) group.id = uniqueId(slugify(titleEn), data.skills.map((item) => item.id).filter(Boolean));
  } else {
    const existingIds = data.skills.map((item) => item.id).filter(Boolean);
    group = { id: uniqueId(slugify(titleEn), existingIds), title: bi(titleEn, titleAr), items };
    data.skills.push(group);
  }
  editingSkillIndex = null;
  closeModal(skillModal);
  markDirty();
  renderAll();
  showToast('Skill group saved locally. Click Save to GitHub to publish.');
}

/* ---------- modal utilities ---------- */
function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  if (projectModal.hidden && typeModal.hidden && skillModal.hidden) document.body.classList.remove('modal-open');
}

/* ---------- event listeners ---------- */
lockForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const passphrase = lockPassphrase.value;
  const hasLock = Boolean(readLockRecord());
  lockBtn.disabled = true;
  if (!hasLock) {
    if (passphrase.length < 8) {
      setLockStatus('Use at least 8 characters for the passphrase.', 'error');
      lockBtn.disabled = false;
      return;
    }
    if (passphrase !== lockConfirm.value) {
      setLockStatus('The passphrases do not match.', 'error');
      lockConfirm.value = '';
      lockConfirm.focus();
      lockBtn.disabled = false;
      return;
    }
    setLockStatus('Saving passphrase lock...');
    try {
      await createLock(passphrase);
    } catch (error) {
      setLockStatus(error && error.message ? error.message : 'Could not save the passphrase lock.', 'error');
      lockBtn.disabled = false;
      return;
    }
    setSessionUnlocked(true);
    setLockStatus('');
    await showAdminShell();
    lockBtn.disabled = false;
    return;
  }
  setLockStatus('Checking passphrase...');
  try {
    const valid = await checkPassphrase(passphrase);
    if (!valid) {
      setLockStatus('That passphrase is not correct.', 'error');
      lockPassphrase.value = '';
      lockPassphrase.focus();
      lockBtn.disabled = false;
      return;
    }
  } catch (error) {
    setLockStatus(error && error.message ? error.message : 'Could not check the passphrase.', 'error');
    lockBtn.disabled = false;
    return;
  }
  setSessionUnlocked(true);
  setLockStatus('');
  await showAdminShell();
  lockBtn.disabled = false;
});

lockNowBtn.addEventListener('click', () => {
  if (dirty && !window.confirm('Discard unsaved changes and lock the editor?')) return;
  token = '';
  data = null;
  fileSha = '';
  dirty = false;
  editingProjectId = null;
  editingTypeIndex = null;
  editingSkillIndex = null;
  setSessionUnlocked(false);
  showLockScreen();
});

resetLockBtn.addEventListener('click', () => {
  if (!window.confirm('Reset the admin passphrase on this device? The saved GitHub token will also be removed from this browser.')) return;
  setSessionUnlocked(false);
  storeToken('', false);
  try { localStorage.removeItem(LOCK_KEY); } catch (error) { /* storage unavailable */ }
  token = '';
  data = null;
  fileSha = '';
  dirty = false;
  editingProjectId = null;
  editingTypeIndex = null;
  editingSkillIndex = null;
  showLockScreen();
});

connectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  connectWithToken(tokenInput.value.trim(), rememberToken.checked);
});

githubSigninBtn.addEventListener('click', () => {
  startGithubSignIn();
});

window.addEventListener('message', (event) => {
  handleOAuthMessage(event);
});

disconnectBtn.addEventListener('click', () => {
  if (dirty && !window.confirm('Discard unsaved changes and disconnect?')) return;
  token = '';
  storeToken('', false);
  data = null;
  fileSha = '';
  dirty = false;
  editingProjectId = null;
  editingTypeIndex = null;
  editingSkillIndex = null;
  tokenInput.value = '';
  setConnectStatus('Disconnected.');
  connectPanel.hidden = false;
  editor.hidden = true;
  disconnectBtn.hidden = true;
  updateSaveUi();
});

saveBtn.addEventListener('click', saveDataToGithub);
reloadBtn.addEventListener('click', async () => {
  if (dirty && !window.confirm('Discard unsaved changes and reload from GitHub?')) return;
  try {
    await loadDataFromGithub();
    dirty = false;
    renderAll();
    showToast('Reloaded from GitHub.');
  } catch (error) {
    showToast(friendlyError(error, 'reloading'), true);
  }
});

tabButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveTab(button.dataset.tab));
});

if (contentForm) {
  contentForm.addEventListener('input', handleContentInput);
  contentForm.addEventListener('click', handleContentClick);
  contentForm.addEventListener('change', (event) => {
    const target = event.target;
    const fileInput = target && target.closest ? target.closest('[data-content-image-file]') : null;
    if (fileInput) uploadContentImage(fileInput);
  });
}

addProjectBtn.addEventListener('click', () => openProjectModal(null));
addTypeBtn.addEventListener('click', () => openTypeModal(null));
addSkillBtn.addEventListener('click', () => openSkillModal(null));

pKind.addEventListener('change', syncKindFields);
pImage.addEventListener('input', updateImagePreview);
pImageFile.addEventListener('change', () => {
  const file = pImageFile.files && pImageFile.files[0];
  if (file) uploadProjectImage(file);
});
if (projectSearch) {
  projectSearch.addEventListener('input', () => {
    projectQuery = projectSearch.value;
    renderProjectList();
  });
}

projectForm.addEventListener('submit', handleProjectSubmit);
typeForm.addEventListener('submit', handleTypeSubmit);
skillForm.addEventListener('submit', handleSkillSubmit);

$('#close-project-modal').addEventListener('click', () => closeModal(projectModal));
$('#cancel-project-btn').addEventListener('click', () => closeModal(projectModal));
$('#close-type-modal').addEventListener('click', () => closeModal(typeModal));
$('#cancel-type-btn').addEventListener('click', () => closeModal(typeModal));
$('#close-skill-modal').addEventListener('click', () => closeModal(skillModal));
$('#cancel-skill-btn').addEventListener('click', () => closeModal(skillModal));

[projectModal, typeModal, skillModal].forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!projectModal.hidden) closeModal(projectModal);
  if (!typeModal.hidden) closeModal(typeModal);
  if (!skillModal.hidden) closeModal(skillModal);
});

projectList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || !data) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const index = data.projects.findIndex((project) => project.id === id);
  if (index === -1) return;
  if (action === 'edit') {
    openProjectModal(data.projects[index]);
  } else if (action === 'duplicate') {
    const source = data.projects[index];
    const copy = JSON.parse(JSON.stringify(source));
    const existingIds = data.projects.map((project) => project.id);
    copy.id = uniqueId(`${source.id}-copy`, existingIds);
    if (copy.title) {
      const copyEn = fieldText(source.title, 'en');
      const copyAr = fieldText(source.title, 'ar');
      copy.title = bi(copyEn ? `${copyEn} (copy)` : '', copyAr ? `${copyAr} (نسخة)` : '');
    }
    data.projects.splice(index + 1, 0, copy);
    markDirty();
    renderAll();
    showToast('Project duplicated locally. Click Save to GitHub to publish.');
  } else if (action === 'delete') {
    const title = fieldText(data.projects[index].title, 'en') || fieldText(data.projects[index].title, 'ar') || 'this project';
    if (!window.confirm(`Delete "${title}"? This removes it from the public portfolio after saving.`)) return;
    data.projects.splice(index, 1);
    markDirty();
    renderAll();
    showToast('Project deleted locally. Click Save to GitHub to publish.');
  } else if (action === 'up' && index > 0) {
    [data.projects[index - 1], data.projects[index]] = [data.projects[index], data.projects[index - 1]];
    markDirty();
    renderAll();
  } else if (action === 'down' && index < data.projects.length - 1) {
    [data.projects[index + 1], data.projects[index]] = [data.projects[index], data.projects[index + 1]];
    markDirty();
    renderAll();
  }
});

typeList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || !data) return;
  const index = Number(button.dataset.index);
  if (!Number.isInteger(index) || !data.types[index]) return;
  const action = button.dataset.action;
  if (action === 'edit') {
    openTypeModal(index);
  } else if (action === 'delete') {
    const type = data.types[index];
    if (isBuiltInType(type)) return;
    const assigned = data.projects.filter((project) => project.kind === type.id);
    if (assigned.length) {
      showToast(`Move or delete the ${assigned.length} project${assigned.length === 1 ? '' : 's'} in this type first.`, true);
      return;
    }
    const label = fieldText(type.label, 'en') || fieldText(type.label, 'ar') || type.id;
    if (!window.confirm(`Delete the "${label}" project type?`)) return;
    data.types.splice(index, 1);
    markDirty();
    renderAll();
    showToast('Project type deleted locally. Click Save to GitHub to publish.');
  } else if (action === 'up' && index > 0) {
    [data.types[index - 1], data.types[index]] = [data.types[index], data.types[index - 1]];
    markDirty();
    renderAll();
  } else if (action === 'down' && index < data.types.length - 1) {
    [data.types[index + 1], data.types[index]] = [data.types[index], data.types[index + 1]];
    markDirty();
    renderAll();
  }
});

skillList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || !data) return;
  const action = button.dataset.action;
  if (action === 'remove-item') {
    const groupIndex = Number(button.dataset.group);
    const itemIndex = Number(button.dataset.item);
    const group = data.skills[groupIndex];
    if (!group || !Array.isArray(group.items) || !group.items[itemIndex]) return;
    const label = fieldText(group.items[itemIndex], 'en') || fieldText(group.items[itemIndex], 'ar') || 'this item';
    if (!window.confirm(`Remove "${label}" from this skill group?`)) return;
    group.items.splice(itemIndex, 1);
    markDirty();
    renderAll();
    showToast('Skill removed locally. Click Save to GitHub to publish.');
    return;
  }
  const index = Number(button.dataset.index);
  if (!Number.isInteger(index) || !data.skills[index]) return;
  if (action === 'edit') {
    openSkillModal(index);
  } else if (action === 'delete') {
    const title = fieldText(data.skills[index].title, 'en') || fieldText(data.skills[index].title, 'ar') || 'this skill group';
    if (!window.confirm(`Delete the "${title}" skill group?`)) return;
    data.skills.splice(index, 1);
    markDirty();
    renderAll();
    showToast('Skill group deleted locally. Click Save to GitHub to publish.');
  } else if (action === 'up' && index > 0) {
    [data.skills[index - 1], data.skills[index]] = [data.skills[index], data.skills[index - 1]];
    markDirty();
    renderAll();
  } else if (action === 'down' && index < data.skills.length - 1) {
    [data.skills[index + 1], data.skills[index]] = [data.skills[index], data.skills[index + 1]];
    markDirty();
    renderAll();
  }
});

window.addEventListener('beforeunload', (event) => {
  if (!dirty) return;
  event.preventDefault();
  event.returnValue = '';
});

/* ---------- boot ---------- */
setupOAuthUi();
updateSaveUi();
if (isSessionUnlocked()) {
  showAdminShell();
} else {
  showLockScreen();
}
