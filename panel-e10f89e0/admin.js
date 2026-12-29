/* ========================================
   PORTFOLIO ADMIN â€” GitHub-backed content editor
   Writes data/portfolio.json through the GitHub Contents API.
   The token only ever lives in this browser.
   ======================================== */
const OWNER = 'AhmadYamen-Radwan';
const REPO = 'AhmadYRadwanPortfolio';
const BRANCH = 'main';
const DATA_PATH = 'data/portfolio.json';
const TOKEN_KEY = 'portfolio-admin-token';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const connectPanel = $('#connect-panel');
const editor = $('#editor');
const connectForm = $('#connect-form');
const connectStatus = $('#connect-status');
const tokenInput = $('#token-input');
const rememberToken = $('#remember-token');
const connectBtn = $('#connect-btn');
const disconnectBtn = $('#disconnect-btn');
const connectedAs = $('#connected-as');
const saveBtn = $('#save-btn');
const reloadBtn = $('#reload-btn');
const saveStatus = $('#save-status');
const tabButtons = $$('.tab');
const tabPanels = { projects: $('#tab-projects'), types: $('#tab-types'), skills: $('#tab-skills') };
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
  { id: 'engineering', label: { en: 'Engineering', ar: 'Ù‡Ù†Ø¯Ø³Ø©' }, layout: 'engineering', builtin: 'projects' },
  { id: 'web', label: { en: 'Web', ar: 'ÙˆÙŠØ¨' }, layout: 'web', builtin: 'web' }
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
    connectedAs.textContent = `CONNECTED AS ${String(user.login || '').toUpperCase()} Â· ${OWNER}/${REPO}`;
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
        message: 'Update portfolio projects and skills',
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

/* ---------- rendering ---------- */
function renderAll() {
  ensureTypes();
  renderProjectList();
  renderTypeList();
  renderSkillList();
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
        <div class="admin-item-sub" dir="auto">${escapeHtml(subParts.join(' Â· '))}</div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-id="${escapeHtml(project.id)}" ${index === 0 ? 'disabled' : ''} aria-label="Move project up">â†‘</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-id="${escapeHtml(project.id)}" ${index === projects.length - 1 ? 'disabled' : ''} aria-label="Move project down">â†“</button>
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
    const builtin = isBuiltInType(type) ? ' Â· built-in section' : '';
    return `<div class="admin-item">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(labelEn)} <span class="badge ${type.layout === 'web' ? 'badge-web' : ''}">${escapeHtml(type.id)}</span></div>
        <div class="admin-item-sub" dir="auto">${labelAr ? escapeHtml(labelAr) + ' Â· ' : ''}${escapeHtml(layout)}${builtin} Â· ${count} project${count === 1 ? '' : 's'}</div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-index="${index}" ${index === 0 ? 'disabled' : ''} aria-label="Move project type up">â†‘</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-index="${index}" ${index === types.length - 1 ? 'disabled' : ''} aria-label="Move project type down">â†“</button>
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
      return `<span class="skill-chip">${escapeHtml(en || ar)}${ar && ar !== en ? `<span class="skill-chip-ar" dir="rtl">${escapeHtml(ar)}</span>` : ''}<button type="button" data-action="remove-item" data-group="${groupIndex}" data-item="${itemIndex}" aria-label="${escapeHtml(aria)}">Ã—</button></span>`;
    }).join('');
    return `<div class="admin-item">
      <div class="admin-item-info">
        <div class="skill-admin-summary">
          <div class="skill-admin-title">${escapeHtml(titleEn || titleAr || 'Untitled group')}${titleAr && titleAr !== titleEn ? `<span class="ar" dir="rtl">${escapeHtml(titleAr)}</span>` : ''} <span class="badge">${items.length} item${items.length === 1 ? '' : 's'}</span></div>
          <div class="skill-admin-items">${chips || '<span class="hint">No skill items yet.</span>'}</div>
        </div>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="up" data-index="${groupIndex}" ${groupIndex === 0 ? 'disabled' : ''} aria-label="Move skill group up">â†‘</button>
        <button class="btn btn-ghost btn-small order-btn" type="button" data-action="down" data-index="${groupIndex}" ${groupIndex === groups.length - 1 ? 'disabled' : ''} aria-label="Move skill group down">â†“</button>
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
      i­r‡^Ñ˜€¡Ñ½¹”¤¹½‘”¹Ñ½¹”€ôÑ½¹”ì(€€€€€¹½‘•Ì¹ÁÕÍ ¡¹½‘”¤ì(€€€ô(€€€¥˜€¡¹½‘•Ì¹±•¹Ñ ¤É½ÝÌ¹ÁÕÍ ¡¹½‘•Ì¤ì(€ô(€É•ÑÕÉ¸É½ÝÌì)ô()™Õ¹Ñ¥½¸¡…¹‘±•AÉ½©•ÑMÕ‰µ¥Ð¡•Ù•¹Ð¤ì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€¥˜€ …‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐÙ…±Õ”€ô€¡Í•±•Ñ½È¤€ôøMÑÉ¥¹œ  ¡Í•±•Ñ½È¤€˜˜€¡Í•±•Ñ½È¤¹Ù…±Õ”¤ñð€œœ¤¹ÑÉ¥´ ¤ì(€½¹ÍÐÍ•±•Ñ•‘QåÁ”€ôÁÉ½©•ÑQåÁ”¡Ù…±Õ” œÀµ­¥¹œ¤¤ñð€¡‘…Ñ„¹ÑåÁ•Ì€˜˜‘…Ñ„¹ÑåÁ•ÍlÁt¤ñðU1Q}QeAMlÁtì(€½¹ÍÐ­¥¹€ôÍ•±•Ñ•‘QåÁ”¹¥ì(€½¹ÍÐ±…å½ÕÐ€ôÍ•±•Ñ•‘QåÁ”¹±…å½ÕÐ€ôôô€Ý•ˆœ€ü€Ý•ˆœ€è€•¹¥¹••É¥¹œœì(€½¹ÍÐÑåÁ•1…‰•±¸€ô™¥•±‘Q•áÐ¡Í•±•Ñ•‘QåÁ”¹±…‰•°°€•¸œ¤ñðÍ•±•Ñ•‘QåÁ”¹¥ì(€½¹ÍÐÑåÁ•1…‰•±È€ô™¥•±‘Q•áÐ¡Í•±•Ñ•‘QåÁ”¹±…‰•°°€…Èœ¤ñðÑåÁ•1…‰•±¸ì(€½¹ÍÐÑ¥Ñ±•¸€ôÙ…±Õ” œÀµÑ¥Ñ±”µ•¸œ¤ì(€½¹ÍÐÑ¥Ñ±•È€ôÙ…±Õ” œÀµÑ¥Ñ±”µ…Èœ¤ì(€½¹ÍÐ‘•Í¸€ôÙ…±Õ” œÀµ‘•ÍŒµ•¸œ¤ì(€½¹ÍÐ‘•ÍÈ€ôÙ…±Õ” œÀµ‘•ÍŒµ…Èœ¤ì(€¥˜€ …Ñ¥Ñ±•¸ñð€…‘•Í¸¤É•ÑÕÉ¸ì((€½¹ÍÐÑ…¹1¥ÍÐ€ôÁ…ÉÍ•1¥ÍÐ¡Ù…±Õ” œÀµÑ…Ìµ•¸œ¤¤ì(€½¹ÍÐÑ…É1¥ÍÐ€ôÁ…ÉÍ•1¥ÍÐ¡Ù…±Õ” œÀµÑ…Ìµ…Èœ¤¤ì(€½¹ÍÐÑ…Ì€ôÑ…¹1¥ÍÐ¹µ…À ¡•¸°¥¹‘•à¤€ôø€¡ì•¸°…ÈèÑ…É1¥ÍÑm¥¹‘•átñð•¸ô¤¤ì(€½¹ÍÐ±¥¹­Ì€ômtì(€½¹ÍÐ¥Ñ¡Õ‰UÉ°€ôÙ…±Õ” œÀµ¥Ñ¡Õˆœ¤ì(€½¹ÍÐ‘•µ½UÉ°€ôÙ…±Õ” œÀµ‘•µ¼œ¤ì(€¥˜€¡¥Ñ¡Õ‰UÉ°€˜˜€…¥Í!ÑÑÁUÉ°¡¥Ñ¡Õ‰UÉ°¤¤ì(€€€Í¡½ÝQ½…ÍÐ ¥Ñ!ÕˆUI0µÕÍÐÍÑ…ÉÐÝ¥Ñ ¡ÑÑÀè¼¼½È¡ÑÑÁÌè¼¼œ°ÑÉÕ”¤ì(€€€€ œÀµ¥Ñ¡Õˆœ¤¹™½ÕÌ ¤ì(€€€É•ÑÕÉ¸ì(€ô(€¥˜€¡‘•µ½UÉ°€˜˜€…¥Í!ÑÑÁUÉ°¡‘•µ½UÉ°¤¤ì(€€€Í¡½ÝQ½…ÍÐ •µ¼UI0µÕÍÐÍÑ…ÉÐÝ¥Ñ ¡ÑÑÀè¼¼½È¡ÑÑÁÌè¼¼œ°ÑÉÕ”¤ì(€€€€ œÀµ‘•µ¼œ¤¹™½ÕÌ ¤ì(€€€É•ÑÕÉ¸ì(€ô(€¥˜€¡¥Ñ¡Õ‰UÉ°¤±¥¹­Ì¹ÁÕÍ ¡ìÑåÁ”è€¥Ñ¡Õˆœ°ÕÉ°è¥Ñ¡Õ‰UÉ°ô¤ì(€¥˜€¡‘•µ½UÉ°¤±¥¹­Ì¹ÁÕÍ ¡ìÑåÁ”è€‘•µ¼œ°ÕÉ°è‘•µ½UÉ°ô¤ì((€±•Ð¥€ô•‘¥Ñ¥¹AÉ½©•Ñ%ì(€¥˜€ …¥¤ì(€€€½¹ÍÐ•á¥ÍÑ¥¹%‘Ì€ô‘…Ñ„¹ÁÉ½©•ÑÌ¹µ…À ¡ÁÉ½©•Ð¤€ôøÁÉ½©•Ð¹¥¤ì(€€€¥€ôÕ¹¥ÅÕ•%¡Í±Õ¥™ä¡Ñ¥Ñ±•¸¤°•á¥ÍÑ¥¹%‘Ì¤ì(€ô((€½¹ÍÐÁÉ½©•Ð€ôì(€€€¥°(€€€­¥¹°(€€€Ñ¥Ñ±”è‰¤¡Ñ¥Ñ±•¸°Ñ¥Ñ±•È¤°(€€€‘•ÍÉ¥ÁÑ¥½¸è‰¤¡‘•Í¸°‘•ÍÈ¤°(€€€Ñ…Ì°(€€€¥µ…”èÙ…±Õ” œÀµ¥µ…”œ¤°(€€€¥µ…•±Ðè‰¤¡Ù…±Õ” œÀµ…±Ðµ•¸œ¤°Ù…±Õ” œÀµ…±Ðµ…Èœ¤¤°(€€€±¥¹­Ì(€ôì((€¥˜€¡±…å½ÕÐ€ôôô€•¹¥¹••É¥¹œœ¤ì(€€€ÁÉ½©•Ð¹Ù¥ÍÕ…±1…‰•°€ô‰¤¡Ù…±Õ” œÀµ±…‰•°µ•¸œ¤°Ù…±Õ” œÀµ±…‰•°µ…Èœ¤¤ì(€€€ÁÉ½©•Ð¹µ•Ñ„€ô‰¤¡Ù…±Õ” œÀµµ•Ñ„µ•¸œ¤°Ù…±Õ” œÀµµ•Ñ„µ…Èœ¤¤ì(€€€½¹ÍÐÁ¥±±¸€ôÙ…±Õ” œÀµÁ¥±°µ•¸œ¤ì(€€€½¹ÍÐÁ¥±±È€ôÙ…±Õ” œÀµÁ¥±°µ…Èœ¤ì(€€€¥˜€¡Á¥±±¸ñðÁ¥±±È¤ÁÉ½©•Ð¹Á¥±°€ô‰¤¡Á¥±±¸°Á¥±±È¤ì(€€€½¹ÍÐÉ½ÝÌ€ôÁ…ÉÍ•É¡¥Ñ•ÑÕÉ”¡Ù…±Õ” œÀµ…É µ•¸œ¤°Ù…±Õ” œÀµ…É µ…Èœ¤¤ì(€€€¥˜€¡É½ÝÌ¹±•¹Ñ ¤ì(€€€€€ÁÉ½©•Ð¹…É €ôì(€€€€€€€…ÁÑ¥½¸èì(€€€€€€€€€•¸è€MåÍÑ•´…É¡¥Ñ•ÑÕÉ”œ°(€€€€€€€€€…Èè€Ÿb£ff+b¤ƒbŸffbãbŸfœ(€€€€€€€ô°(€€€€€€€É½ÝÌ(€€€€€ôì(€€€ô(€€€½¹ÍÐ‘•Ñ…¥±Í¸€ôÙ…±Õ” œÀµ‘•Ñ…¥±Ìµ•¸œ¤ì(€€€½¹ÍÐ‘•Ñ…¥±ÍÈ€ôÙ…±Õ” œÀµ‘•Ñ…¥±Ìµ…Èœ¤ì(€€€¥˜€¡‘•Ñ…¥±Í¸ñð‘•Ñ…¥±ÍÈ¤ÁÉ½©•Ð¹‘•Ñ…¥±Ì€ô‰¤¡‘•Ñ…¥±Í¸°‘•Ñ…¥±ÍÈ¤ì(€ô•±Í”ì(€€€½¹ÍÐ‰…‘•…±±‰…­¸€ô­¥¹€ôôô€Ý•ˆœ€ü€]½É‘AÉ•ÍÌAÉ½©•Ðœ€èÑåÁ•1…‰•±¸ì(€€€½¹ÍÐ‰…‘•…±±‰…­È€ô­¥¹€ôôô€Ý•ˆœ€ü€ŸfbÓbÇf#bäƒf#f#bÇb¿b£bÇf+bÌœ€èÑåÁ•1…‰•±Èì(€€€½¹ÍÐ…Ñ•½Éå…±±‰…­¸€ô­¥¹€ôôô€Ý•ˆœ€ü€]	M%QY1=A59Pœ€èÑåÁ•1…‰•±¸¹Ñ½UÁÁ•É…Í” ¤ì(€€€½¹ÍÐ…Ñ•½Éå…±±‰…­È€ô­¥¹€ôôô€Ý•ˆœ€ü€Ÿb«bßf#f+bÄƒbŸfff#bŸfbäœ€èÑåÁ•1…‰•±Èì(€€€ÁÉ½©•Ð¹‰…‘”€ô‰¤¡Ù…±Õ” œÀµ‰…‘”µ•¸œ¤ñð‰…‘•…±±‰…­¸°Ù…±Õ” œÀµ‰…‘”µ…Èœ¤ñð‰…‘•…±±‰…­È¤ì(€€€ÁÉ½©•Ð¹…Ñ•½Éä€ô‰¤¡Ù…±Õ” œÀµ…Ñ•½Éäµ•¸œ¤ñð…Ñ•½Éå…±±‰…­¸°Ù…±Õ” œÀµ…Ñ•½Éäµ…Èœ¤ñð…Ñ•½Éå…±±‰…­È¤ì(€ô((€¥˜€¡•‘¥Ñ¥¹AÉ½©•Ñ%¤ì(€€€½¹ÍÐ¥¹‘•à€ô‘…Ñ„¹ÁÉ½©•ÑÌ¹™¥¹‘%¹‘•à ¡¥Ñ•´¤€ôø¥Ñ•´¹¥€ôôô•‘¥Ñ¥¹AÉ½©•Ñ%¤ì(€€€¥˜€¡¥¹‘•à€„ôô€´Ä¤‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át€ôÁÉ½©•Ðì(€ô•±Í”ì(€€€‘…Ñ„¹ÁÉ½©•ÑÌ¹ÁÕÍ ¡ÁÉ½©•Ð¤ì(€ô(€•‘¥Ñ¥¹AÉ½©•Ñ%€ô¹Õ±°ì(€±½Í•5½‘…°¡ÁÉ½©•Ñ5½‘…°¤ì(€µ…É­¥ÉÑä ¤ì(€É•¹‘•É±° ¤ì(€Í¡½ÝQ½…ÍÐ AÉ½©•ÐÍ…Ù•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì)ô((¼¨€´´´´´´´´´´¥µ…”ÕÁ±½…€¬ÁÉ½©•ÐÑåÁ”µ½‘…°€´´´´´´´´´´€¨¼)™Õ¹Ñ¥½¸‰åÑ•ÍQ½	…Í”ØÑ¡Õ¹­•¡‰åÑ•Ì¤ì(€±•Ð‰¥¹…Éä€ô€œœì(€½¹ÍÐ¡Õ¹­M¥é”€ô€ÁààÀÀÀì(€™½È€¡±•Ð¥¹‘•à€ô€Àì¥¹‘•à€ð‰åÑ•Ì¹±•¹Ñ ì¥¹‘•à€¬ô¡Õ¹­M¥é”¤ì(€€€‰¥¹…Éä€¬ôMÑÉ¥¹œ¹™É½µ¡…É½‘” ¸¸¹‰åÑ•Ì¹ÍÕ‰…ÉÉ…ä¡¥¹‘•à°¥¹‘•à€¬¡Õ¹­M¥é”¤¤ì(€ô(€É•ÑÕÉ¸‰Ñ½„¡‰¥¹…Éä¤ì)ô()…Íå¹Œ™Õ¹Ñ¥½¸ÕÁ±½…‘AÉ½©•Ñ%µ…”¡™¥±”¤ì(€¥˜€ …™¥±”¤É•ÑÕÉ¸ì(€¥˜€ …Ñ½­•¸ñð€…‘…Ñ„¤ì(€€€Í¡½ÝQ½…ÍÐ ½¹¹•ÐÑ¼¥Ñ!Õˆ‰•™½É”ÕÁ±½…‘¥¹œ…¸¥µ…”¸œ°ÑÉÕ”¤ì(€€€É•ÑÕÉ¸ì(€ô(€½¹ÍÐ…±±½Ý•€ôì€¥µ…”½Á¹œœè€Á¹œœ°€¥µ…”½©Á•œœè€©Áœœ°€¥µ…”½Ý•‰Àœè€Ý•‰Àœ°€¥µ…”½¥˜œè€¥˜œ°€¥µ…”½…Ù¥˜œè€…Ù¥˜œôì(€¥˜€ ……±±½Ý•‘m™¥±”¹ÑåÁ•t¤ì(€€€Í¡½ÝQ½…ÍÐ UÍ”„A9°)A°]•‰@°%°½ÈY%¥µ…”¸œ°ÑÉÕ”¤ì(€€€É•ÑÕÉ¸ì(€ô(€¥˜€¡™¥±”¹Í¥é”€ø€Ô€¨€ÄÀÈÐ€¨€ÄÀÈÐ¤ì(€€€Í¡½ÝQ½…ÍÐ %µ…”¥ÌÑ½¼±…É”¸-••ÀÕÁ±½…‘ÌÕ¹‘•È€Ô5¸œ°ÑÉÕ”¤ì(€€€É•ÑÕÉ¸ì(€ô(€Á%µ…•MÑ…ÑÕÌ¹±…ÍÍ1¥ÍÐ¹É•µ½Ù” ¥Ìµ•ÉÉ½Èœ¤ì(€Á%µ…•MÑ…ÑÕÌ¹Ñ•áÑ½¹Ñ•¹Ð€ôUÁ±½…‘¥¹œ€‘í™¥±”¹¹…µ•ôÑ¼¥Ñ!Õˆ¸¸¹€ì(€¥˜€¡Á%µ…•¥±”¤Á%µ…•¥±”¹‘¥Í…‰±•€ôÑÉÕ”ì(€ÑÉäì(€€€½¹ÍÐÑ¥Ñ±”€ôMÑÉ¥¹œ   œÀµÑ¥Ñ±”µ•¸œ¤€˜˜€ œÀµÑ¥Ñ±”µ•¸œ¤¹Ù…±Õ”¤ñð€ÁÉ½©•Ðœ¤¹ÑÉ¥´ ¤ì(€€€½¹ÍÐ™¥±•¹…µ”€ô€‘íÍ±Õ¥™ä¡Ñ¥Ñ±”¥ô´‘í…Ñ”¹¹½Ü ¥ô¸‘í…±±½Ý•‘m™¥±”¹ÑåÁ•uõ€ì(€€€½¹ÍÐÁ…Ñ €ô…ÍÍ•ÑÌ½¥µ…•Ì½ÕÁ±½…‘Ì¼‘í™¥±•¹…µ•õ€ì(€€€½¹ÍÐ‰åÑ•Ì€ô¹•ÜU¥¹ÐáÉÉ…ä¡…Ý…¥Ð™¥±”¹…ÉÉ…å	Õ™™•È ¤¤ì(€€€½¹ÍÐ•¹½‘•‘A…Ñ €ôÁ…Ñ ¹ÍÁ±¥Ð œ¼œ¤¹µ…À¡•¹½‘•UI%½µÁ½¹•¹Ð¤¹©½¥¸ œ¼œ¤ì(€€€½¹ÍÐÉ•ÍÁ½¹Í”€ô…Ý…¥Ð…Á¥•Ñ ¡€½É•Á½Ì¼‘í=]9Iô¼‘íIA=ô½½¹Ñ•¹ÑÌ¼‘í•¹½‘•‘A…Ñ¡õ€°ì(€€€€€µ•Ñ¡½è€AUPœ°(€€€€€‰½‘äè)M=8¹ÍÑÉ¥¹¥™ä¡ì(€€€€€€€µ•ÍÍ…”èUÁ±½…ÁÉ½©•Ð¥µ…”€‘í™¥±•¹…µ•õ€°(€€€€€€€½¹Ñ•¹Ðè‰åÑ•ÍQ½	…Í”ØÑ¡Õ¹­•¡‰åÑ•Ì¤°(€€€€€€€‰É…¹ è	I9 (€€€€€ô¤(€€€ô¤ì(€€€½¹ÍÐÍ…Ù•‘A…Ñ €ôÉ•ÍÁ½¹Í”€˜˜É•ÍÁ½¹Í”¹½¹Ñ•¹Ð€˜˜É•ÍÁ½¹Í”¹½¹Ñ•¹Ð¹Á…Ñ €üÉ•ÍÁ½¹Í”¹½¹Ñ•¹Ð¹Á…Ñ €èÁ…Ñ ì(€€€¥˜€¡Á%µ…”¤Á%µ…”¹Ù…±Õ”€ôÍ…Ù•‘A…Ñ ì(€€€ÕÁ‘…Ñ•%µ…•AÉ•Ù¥•Ü ¤ì(€€€Á%µ…•MÑ…ÑÕÌ¹Ñ•áÑ½¹Ñ•¹Ð€ôUÁ±½…‘•Ñ¼€‘íÍ…Ù•‘A…Ñ¡ô¸M…Ù”Ñ¡”ÁÉ½©•ÐÑ¼ÕÍ”¥Ð¹€ì(€€€Í¡½ÝQ½…ÍÐ %µ…”ÕÁ±½…‘•Ñ¼¥Ñ!Õˆ¸M…Ù”Ñ¡”ÁÉ½©•ÐÑ¼ÁÕ‰±¥Í ¥Ð¸œ¤ì(€ô…Ñ €¡•ÉÉ½È¤ì(€€€Á%µ…•MÑ…ÑÕÌ¹Ñ•áÑ½¹Ñ•¹Ð€ô™É¥•¹‘±åÉÉ½È¡•ÉÉ½È°€ÕÁ±½…‘¥¹œÑ¡”¥µ…”œ¤ì(€€€Á%µ…•MÑ…ÑÕÌ¹±…ÍÍ1¥ÍÐ¹…‘ ¥Ìµ•ÉÉ½Èœ¤ì(€€€Í¡½ÝQ½…ÍÐ¡™É¥•¹‘±åÉÉ½È¡•ÉÉ½È°€ÕÁ±½…‘¥¹œÑ¡”¥µ…”œ¤°ÑÉÕ”¤ì(€ô™¥¹…±±äì(€€€¥˜€¡Á%µ…•¥±”¤Á%µ…•¥±”¹‘¥Í…‰±•€ô™…±Í”ì(€ô)ô()™Õ¹Ñ¥½¸½Á•¹QåÁ•5½‘…°¡¥¹‘•à¤ì(€•‘¥Ñ¥¹QåÁ•%¹‘•à€ôÑåÁ•½˜¥¹‘•à€ôôô€¹Õµ‰•Èœ€ü¥¹‘•à€è¹Õ±°ì(€ÑåÁ•½É´¹É•Í•Ð ¤ì(€½¹ÍÐÑåÁ”€ô•‘¥Ñ¥¹QåÁ•%¹‘•à€„ôô¹Õ±°€˜˜‘…Ñ„¹ÑåÁ•Ím•‘¥Ñ¥¹QåÁ•%¹‘•át€ü‘…Ñ„¹ÑåÁ•Ím•‘¥Ñ¥¹QåÁ•%¹‘•át€è¹Õ±°ì(€½¹ÍÐ±…å½ÕÑM•±•Ð€ô€ œÐµ±…å½ÕÐœ¤ì(€±…å½ÕÑM•±•Ð¹‘¥Í…‰±•€ô™…±Í”ì(€¥˜€¡ÑåÁ”¤ì(€€€Í•ÑY…±Õ” œÐµ±…‰•°µ•¸œ°™¥•±‘Q•áÐ¡ÑåÁ”¹±…‰•°°€•¸œ¤¤ì(€€€Í•ÑY…±Õ” œÐµ±…‰•°µ…Èœ°™¥•±‘Q•áÐ¡ÑåÁ”¹±…‰•°°€…Èœ¤¤ì(€€€±…å½ÕÑM•±•Ð¹Ù…±Õ”€ôÑåÁ”¹±…å½ÕÐ€ôôô€Ý•ˆœ€ü€Ý•ˆœ€è€•¹¥¹••É¥¹œœì(€€€Í•ÑY…±Õ” œÐµ•å•‰É½Üµ•¸œ°™¥•±‘Q•áÐ¡ÑåÁ”¹•å•‰É½Ü°€•¸œ¤¤ì(€€€Í•ÑY…±Õ” œÐµ•å•‰É½Üµ…Èœ°™¥•±‘Q•áÐ¡ÑåÁ”¹•å•‰É½Ü°€…Èœ¤¤ì(€€€Í•ÑY…±Õ” œÐµ¡•…‘¥¹œµ•¸œ°™¥•±‘Q•áÐ¡ÑåÁ”¹¡•…‘¥¹œ°€•¸œ¤¤ì(€€€Í•ÑY…±Õ” œÐµ¡•…‘¥¹œµ…Èœ°™¥•±‘Q•áÐ¡ÑåÁ”¹¡•…‘¥¹œ°€…Èœ¤¤ì(€€€Í•ÑY…±Õ” œÐµ‘•ÍŒµ•¸œ°™¥•±‘Q•áÐ¡ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸°€•¸œ¤¤ì(€€€Í•ÑY…±Õ” œÐµ‘•ÍŒµ…Èœ°™¥•±‘Q•áÐ¡ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸°€…Èœ¤¤ì(€€€¥˜€¡¥Í	Õ¥±Ñ%¹QåÁ”¡ÑåÁ”¤¤±…å½ÕÑM•±•Ð¹‘¥Í…‰±•€ôÑÉÕ”ì(€ô(€ÑåÁ•5½‘…±Q¥Ñ±”¹Ñ•áÑ½¹Ñ•¹Ð€ôÑåÁ”€ü€‘¥ÐÁÉ½©•ÐÑåÁ”œ€è€‘ÁÉ½©•ÐÑåÁ”œì(€ÑåÁ•5½‘…°¹¡¥‘‘•¸€ô™…±Í”ì(€‘½Õµ•¹Ð¹‰½‘ä¹±…ÍÍ1¥ÍÐ¹…‘ µ½‘…°µ½Á•¸œ¤ì(€½¹ÍÐ±…‰•±¥•±€ô€ œÐµ±…‰•°µ•¸œ¤ì(€¥˜€¡±…‰•±¥•±¤±…‰•±¥•±¹™½ÕÌ ¤ì)ô()™Õ¹Ñ¥½¸¡…¹‘±•QåÁ•MÕ‰µ¥Ð¡•Ù•¹Ð¤ì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€¥˜€ …‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐÙ…±Õ”€ô€¡Í•±•Ñ½È¤€ôøMÑÉ¥¹œ  ¡Í•±•Ñ½È¤€˜˜€¡Í•±•Ñ½È¤¹Ù…±Õ”¤ñð€œœ¤¹ÑÉ¥´ ¤ì(€½¹ÍÐ±…‰•±¸€ôÙ…±Õ” œÐµ±…‰•°µ•¸œ¤ì(€½¹ÍÐ±…‰•±È€ôÙ…±Õ” œÐµ±…‰•°µ…Èœ¤ì(€¥˜€ …±…‰•±¸¤É•ÑÕÉ¸ì(€¥˜€¡•‘¥Ñ¥¹QåÁ•%¹‘•à€„ôô¹Õ±°€˜˜‘…Ñ„¹ÑåÁ•Ím•‘¥Ñ¥¹QåÁ•%¹‘•át¤ì(€€€½¹ÍÐÑåÁ”€ô‘…Ñ„¹ÑåÁ•Ím•‘¥Ñ¥¹QåÁ•%¹‘•átì(€€€ÑåÁ”¹±…‰•°€ô‰¤¡±…‰•±¸°±…‰•±È¤ì(€€€¥˜€ …¥Í	Õ¥±Ñ%¹QåÁ”¡ÑåÁ”¤¤ì(€€€€€ÑåÁ”¹±…å½ÕÐ€ôÙ…±Õ” œÐµ±…å½ÕÐœ¤€ôôô€Ý•ˆœ€ü€Ý•ˆœ€è€•¹¥¹••É¥¹œœì(€€€€€¥˜€¡Ù…±Õ” œÐµ•å•‰É½Üµ•¸œ¤ñðÙ…±Õ” œÐµ•å•‰É½Üµ…Èœ¤¤ÑåÁ”¹•å•‰É½Ü€ô‰¤¡Ù…±Õ” œÐµ•å•‰É½Üµ•¸œ¤°Ù…±Õ” œÐµ•å•‰É½Üµ…Èœ¤¤ì(€€€€€•±Í”‘•±•Ñ”ÑåÁ”¹•å•‰É½Üì(€€€€€¥˜€¡Ù…±Õ” œÐµ¡•…‘¥¹œµ•¸œ¤ñðÙ…±Õ” œÐµ¡•…‘¥¹œµ…Èœ¤¤ÑåÁ”¹¡•…‘¥¹œ€ô‰¤¡Ù…±Õ” œÐµ¡•…‘¥¹œµ•¸œ¤°Ù…±Õ” œÐµ¡•…‘¥¹œµ…Èœ¤¤ì(€€€€€•±Í”‘•±•Ñ”ÑåÁ”¹¡•…‘¥¹œì(€€€€€¥˜€¡Ù…±Õ” œÐµ‘•ÍŒµ•¸œ¤ñðÙ…±Õ” œÐµ‘•ÍŒµ…Èœ¤¤ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸€ô‰¤¡Ù…±Õ” œÐµ‘•ÍŒµ•¸œ¤°Ù…±Õ” œÐµ‘•ÍŒµ…Èœ¤¤ì(€€€€€•±Í”‘•±•Ñ”ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸ì(€€€ô(€ô•±Í”ì(€€€½¹ÍÐ•á¥ÍÑ¥¹%‘Ì€ô‘…Ñ„¹ÑåÁ•Ì¹µ…À ¡ÑåÁ”¤€ôøÑåÁ”¹¥¤ì(€€€½¹ÍÐ¥€ôÕ¹¥ÅÕ•%¡Í±Õ¥™ä¡±…‰•±¸¤°•á¥ÍÑ¥¹%‘Ì¤ì(€€€½¹ÍÐÑåÁ”€ôì¥°±…‰•°è‰¤¡±…‰•±¸°±…‰•±È¤°±…å½ÕÐèÙ…±Õ” œÐµ±…å½ÕÐœ¤€ôôô€Ý•ˆœ€ü€Ý•ˆœ€è€•¹¥¹••É¥¹œœôì(€€€¥˜€¡Ù…±Õ” œÐµ•å•‰É½Üµ•¸œ¤ñðÙ…±Õ” œÐµ•å•‰É½Üµ…Èœ¤¤ÑåÁ”¹•å•‰É½Ü€ô‰¤¡Ù…±Õ” œÐµ•å•‰É½Üµ•¸œ¤°Ù…±Õ” œÐµ•å•‰É½Üµ…Èœ¤¤ì(€€€¥˜€¡Ù…±Õ” œÐµ¡•…‘¥¹œµ•¸œ¤ñðÙ…±Õ” œÐµ¡•…‘¥¹œµ…Èœ¤¤ÑåÁ”¹¡•…‘¥¹œ€ô‰¤¡Ù…±Õ” œÐµ¡•…‘¥¹œµ•¸œ¤°Ù…±Õ” œÐµ¡•…‘¥¹œµ…Èœ¤¤ì(€€€¥˜€¡Ù…±Õ” œÐµ‘•ÍŒµ•¸œ¤ñðÙ…±Õ” œÐµ‘•ÍŒµ…Èœ¤¤ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸€ô‰¤¡Ù…±Õ” œÐµ‘•ÍŒµ•¸œ¤°Ù…±Õ” œÐµ‘•ÍŒµ…Èœ¤¤ì(€€€‘…Ñ„¹ÑåÁ•Ì¹ÁÕÍ ¡ÑåÁ”¤ì(€ô(€•‘¥Ñ¥¹QåÁ•%¹‘•à€ô¹Õ±°ì(€±½Í•5½‘…°¡ÑåÁ•5½‘…°¤ì(€µ…É­¥ÉÑä ¤ì(€É•¹‘•É±° ¤ì(€Í¡½ÝQ½…ÍÐ AÉ½©•ÐÑåÁ”Í…Ù•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì)ô((¼¨€´´´´´´´´´´Í­¥±°µ½‘…°€´´´´´´´´´´€¨¼)™Õ¹Ñ¥½¸½Á•¹M­¥±±5½‘…°¡É½ÕÁ%¹‘•à¤ì(€•‘¥Ñ¥¹M­¥±±%¹‘•à€ôÑåÁ•½˜É½ÕÁ%¹‘•à€ôôô€¹Õµ‰•Èœ€üÉ½ÕÁ%¹‘•à€è¹Õ±°ì(€Í­¥±±½É´¹É•Í•Ð ¤ì(€¥˜€¡•‘¥Ñ¥¹M­¥±±%¹‘•à€„ôô¹Õ±°¤ì(€€€½¹ÍÐÉ½ÕÀ€ô‘…Ñ„¹Í­¥±±Ím•‘¥Ñ¥¹M­¥±±%¹‘•átì(€€€¥˜€¡É½ÕÀ¤ì(€€€€€Í•ÑY…±Õ” œÌµÑ¥Ñ±”µ•¸œ°™¥•±‘Q•áÐ¡É½ÕÀ¹Ñ¥Ñ±”°€•¸œ¤¤ì(€€€€€Í•ÑY…±Õ” œÌµÑ¥Ñ±”µ…Èœ°™¥•±‘Q•áÐ¡É½ÕÀ¹Ñ¥Ñ±”°€…Èœ¤¤ì(€€€€€½¹ÍÐ¥Ñ•µÌ€ôÉÉ…ä¹¥ÍÉÉ…ä¡É½ÕÀ¹¥Ñ•µÌ¤€üÉ½ÕÀ¹¥Ñ•µÌ€èmtì(€€€€€Í•ÑY…±Õ” œÌµ¥Ñ•µÌµ•¸œ°¥Ñ•µÌ¹µ…À ¡¥Ñ•´¤€ôø™¥•±‘Q•áÐ¡¥Ñ•´°€•¸œ¤¤¹©½¥¸ q¸œ¤¤ì(€€€€€Í•ÑY…±Õ” œÌµ¥Ñ•µÌµ…Èœ°¥Ñ•µÌ¹µ…À ¡¥Ñ•´¤€ôø™¥•±‘Q•áÐ¡¥Ñ•´°€…Èœ¤¤¹©½¥¸ q¸œ¤¤ì(€€€ô(€ô(€Í­¥±±5½‘…±Q¥Ñ±”¹Ñ•áÑ½¹Ñ•¹Ð€ô•‘¥Ñ¥¹M­¥±±%¹‘•à€„ôô¹Õ±°€ü€‘¥ÐÍ­¥±°É½ÕÀœ€è€‘Í­¥±°É½ÕÀœì(€Í­¥±±5½‘…°¹¡¥‘‘•¸€ô™…±Í”ì(€‘½Õµ•¹Ð¹‰½‘ä¹±…ÍÍ1¥ÍÐ¹…‘ µ½‘…°µ½Á•¸œ¤ì(€½¹ÍÐÑ¥Ñ±•¥•±€ô€ œÌµÑ¥Ñ±”µ•¸œ¤ì(€¥˜€¡Ñ¥Ñ±•¥•±¤Ñ¥Ñ±•¥•±¹™½ÕÌ ¤ì)ô()™Õ¹Ñ¥½¸¡…¹‘±•M­¥±±MÕ‰µ¥Ð¡•Ù•¹Ð¤ì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€¥˜€ …‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐÙ…±Õ”€ô€¡Í•±•Ñ½È¤€ôøMÑÉ¥¹œ  ¡Í•±•Ñ½È¤€˜˜€¡Í•±•Ñ½È¤¹Ù…±Õ”¤ñð€œœ¤¹ÑÉ¥´ ¤ì(€½¹ÍÐÑ¥Ñ±•¸€ôÙ…±Õ” œÌµÑ¥Ñ±”µ•¸œ¤ì(€½¹ÍÐÑ¥Ñ±•È€ôÙ…±Õ” œÌµÑ¥Ñ±”µ…Èœ¤ì(€½¹ÍÐ¥Ñ•µÍ¸€ôÁ…ÉÍ•1¥¹•Ì¡Ù…±Õ” œÌµ¥Ñ•µÌµ•¸œ¤¤ì(€½¹ÍÐ¥Ñ•µÍÈ€ôÁ…ÉÍ•1¥¹•Ì¡Ù…±Õ” œÌµ¥Ñ•µÌµ…Èœ¤¤ì(€¥˜€ …Ñ¥Ñ±•¸ñð€…¥Ñ•µÍ¸¹±•¹Ñ ¤É•ÑÕÉ¸ì(€½¹ÍÐ½Õ¹Ð€ô5…Ñ ¹µ…à¡¥Ñ•µÍ¸¹±•¹Ñ °¥Ñ•µÍÈ¹±•¹Ñ ¤ì(€½¹ÍÐ¥Ñ•µÌ€ômtì(€™½È€¡±•Ð¥¹‘•à€ô€Àì¥¹‘•à€ð½Õ¹Ðì¥¹‘•à€¬ô€Ä¤ì(€€€½¹ÍÐ•¸€ô¥Ñ•µÍ¹m¥¹‘•átñð¥Ñ•µÍÉm¥¹‘•átì(€€€½¹ÍÐ…È€ô¥Ñ•µÍÉm¥¹‘•átñð•¸ì(€€€¥Ñ•µÌ¹ÁÕÍ ¡‰¤¡•¸°…È¤¤ì(€ô(€±•ÐÉ½ÕÀì(€¥˜€¡•‘¥Ñ¥¹M­¥±±%¹‘•à€„ôô¹Õ±°€˜˜‘…Ñ„¹Í­¥±±Ím•‘¥Ñ¥¹M­¥±±%¹‘•át¤ì(€€€É½ÕÀ€ô‘…Ñ„¹Í­¥±±Ím•‘¥Ñ¥¹M­¥±±%¹‘•átì(€€€É½ÕÀ¹Ñ¥Ñ±”€ô‰¤¡Ñ¥Ñ±•¸°Ñ¥Ñ±•È¤ì(€€€É½ÕÀ¹¥Ñ•µÌ€ô¥Ñ•µÌì(€€€¥˜€ …É½ÕÀ¹¥¤É½ÕÀ¹¥€ôÕ¹¥ÅÕ•%¡Í±Õ¥™ä¡Ñ¥Ñ±•¸¤°‘…Ñ„¹Í­¥±±Ì¹µ…À ¡¥Ñ•´¤€ôø¥Ñ•´¹¥¤¹™¥±Ñ•È¡	½½±•…¸¤¤ì(€ô•±Í”ì(€€€½¹ÍÐ•á¥ÍÑ¥¹%‘Ì€ô‘…Ñ„¹Í­¥±±Ì¹µ…À ¡¥Ñ•´¤€ôø¥Ñ•´¹¥¤¹™¥±Ñ•È¡	½½±•…¸¤ì(€€€É½ÕÀ€ôì¥èÕ¹¥ÅÕ•%¡Í±Õ¥™ä¡Ñ¥Ñ±•¸¤°•á¥ÍÑ¥¹%‘Ì¤°Ñ¥Ñ±”è‰¤¡Ñ¥Ñ±•¸°Ñ¥Ñ±•È¤°¥Ñ•µÌôì(€€€‘…Ñ„¹Í­¥±±Ì¹ÁÕÍ ¡É½ÕÀ¤ì(€ô(€•‘¥Ñ¥¹M­¥±±%¹‘•à€ô¹Õ±°ì(€±½Í•5½‘…°¡Í­¥±±5½‘…°¤ì(€µ…É­¥ÉÑä ¤ì(€É•¹‘•É±° ¤ì(€Í¡½ÝQ½…ÍÐ M­¥±°É½ÕÀÍ…Ù•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì)ô((¼¨€´´´´´´´´´´µ½‘…°ÕÑ¥±¥Ñ¥•Ì€´´´´´´´´´´€¨¼)™Õ¹Ñ¥½¸±½Í•5½‘…°¡µ½‘…°¤ì(€¥˜€ …µ½‘…°¤É•ÑÕÉ¸ì(€µ½‘…°¹¡¥‘‘•¸€ôÑÉÕ”ì(€¥˜€¡ÁÉ½©•Ñ5½‘…°¹¡¥‘‘•¸€˜˜ÑåÁ•5½‘…°¹¡¥‘‘•¸€˜˜Í­¥±±5½‘…°¹¡¥‘‘•¸¤‘½Õµ•¹Ð¹‰½‘ä¹±…ÍÍ1¥ÍÐ¹É•µ½Ù” µ½‘…°µ½Á•¸œ¤ì)ô((¼¨€´´´´´´´´´´•Ù•¹Ð±¥ÍÑ•¹•ÉÌ€´´´´´´´´´´€¨¼)±½­½É´¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ÍÕ‰µ¥Ðœ°…Íå¹Œ€¡•Ù•¹Ð¤€ôøì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€½¹ÍÐÁ…ÍÍÁ¡É…Í”€ô±½­A…ÍÍÁ¡É…Í”¹Ù…±Õ”ì(€½¹ÍÐ¡…Í1½¬€ô	½½±•…¸¡É•…‘1½­I•½É ¤¤ì(€±½­	Ñ¸¹‘¥Í…‰±•€ôÑÉÕ”ì(€¥˜€ …¡…Í1½¬¤ì(€€€¥˜€¡Á…ÍÍÁ¡É…Í”¹±•¹Ñ €ð€à¤ì(€€€€€Í•Ñ1½­MÑ…ÑÕÌ UÍ”…Ð±•…ÍÐ€à¡…É…Ñ•ÉÌ™½ÈÑ¡”Á…ÍÍÁ¡É…Í”¸œ°€•ÉÉ½Èœ¤ì(€€€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€€€É•ÑÕÉ¸ì(€€€ô(€€€¥˜€¡Á…ÍÍÁ¡É…Í”€„ôô±½­½¹™¥É´¹Ù…±Õ”¤ì(€€€€€Í•Ñ1½­MÑ…ÑÕÌ Q¡”Á…ÍÍÁ¡É…Í•Ì‘¼¹½Ðµ…Ñ ¸œ°€•ÉÉ½Èœ¤ì(€€€€€±½­½¹™¥É´¹Ù…±Õ”€ô€œœì(€€€€€±½­½¹™¥É´¹™½ÕÌ ¤ì(€€€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€€€É•ÑÕÉ¸ì(€€€ô(€€€Í•Ñ1½­MÑ…ÑÕÌ M…Ù¥¹œÁ…ÍÍÁ¡É…Í”±½¬¸¸¸œ¤ì(€€€ÑÉäì(€€€€€…Ý…¥ÐÉ•…Ñ•1½¬¡Á…ÍÍÁ¡É…Í”¤ì(€€€ô…Ñ €¡•ÉÉ½È¤ì(€€€€€Í•Ñ1½­MÑ…ÑÕÌ¡•ÉÉ½È€˜˜•ÉÉ½È¹µ•ÍÍ…”€ü•ÉÉ½È¹µ•ÍÍ…”€è€½Õ±¹½ÐÍ…Ù”Ñ¡”Á…ÍÍÁ¡É…Í”±½¬¸œ°€•ÉÉ½Èœ¤ì(€€€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€€€É•ÑÕÉ¸ì(€€€ô(€€€Í•ÑM•ÍÍ¥½¹U¹±½­•¡ÑÉÕ”¤ì(€€€Í•Ñ1½­MÑ…ÑÕÌ œœ¤ì(€€€…Ý…¥ÐÍ¡½Ý‘µ¥¹M¡•±° ¤ì(€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€É•ÑÕÉ¸ì(€ô(€Í•Ñ1½­MÑ…ÑÕÌ ¡•­¥¹œÁ…ÍÍÁ¡É…Í”¸¸¸œ¤ì(€ÑÉäì(€€€½¹ÍÐÙ…±¥€ô…Ý…¥Ð¡•­A…ÍÍÁ¡É…Í”¡Á…ÍÍÁ¡É…Í”¤ì(€€€¥˜€ …Ù…±¥¤ì(€€€€€Í•Ñ1½­MÑ…ÑÕÌ Q¡…ÐÁ…ÍÍÁ¡É…Í”¥Ì¹½Ð½ÉÉ•Ð¸œ°€•ÉÉ½Èœ¤ì(€€€€€±½­A…ÍÍÁ¡É…Í”¹Ù…±Õ”€ô€œœì(€€€€€±½­A…ÍÍÁ¡É…Í”¹™½ÕÌ ¤ì(€€€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€€€É•ÑÕÉ¸ì(€€€ô(€ô…Ñ €¡•ÉÉ½È¤ì(€€€Í•Ñ1½­MÑ…ÑÕÌ¡•ÉÉ½È€˜˜•ÉÉ½È¹µ•ÍÍ…”€ü•ÉÉ½È¹µ•ÍÍ…”€è€½Õ±¹½Ð¡•¬Ñ¡”Á…ÍÍÁ¡É…Í”¸œ°€•ÉÉ½Èœ¤ì(€€€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì(€€€É•ÑÕÉ¸ì(€ô(€Í•ÑM•ÍÍ¥½¹U¹±½­•¡ÑÉÕ”¤ì(€Í•Ñ1½­MÑ…ÑÕÌ œœ¤ì(€…Ý…¥ÐÍ¡½Ý‘µ¥¹M¡•±° ¤ì(€±½­	Ñ¸¹‘¥Í…‰±•€ô™…±Í”ì)ô¤ì()±½­9½Ý	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôøì(€¥˜€¡‘¥ÉÑä€˜˜€…Ý¥¹‘½Ü¹½¹™¥É´ ¥Í…ÉÕ¹Í…Ù•¡…¹•Ì…¹±½¬Ñ¡”•‘¥Ñ½Èüœ¤¤É•ÑÕÉ¸ì(€Ñ½­•¸€ô€œœì(€‘…Ñ„€ô¹Õ±°ì(€™¥±•M¡„€ô€œœì(€‘¥ÉÑä€ô™…±Í”ì(€•‘¥Ñ¥¹AÉ½©•Ñ%€ô¹Õ±°ì(€•‘¥Ñ¥¹QåÁ•%¹‘•à€ô¹Õ±°ì(€•‘¥Ñ¥¹M­¥±±%¹‘•à€ô¹Õ±°ì(€Í•ÑM•ÍÍ¥½¹U¹±½­•¡™…±Í”¤ì(€Í¡½Ý1½­MÉ••¸ ¤ì)ô¤ì()É•Í•Ñ1½­	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôøì(€¥˜€ …Ý¥¹‘½Ü¹½¹™¥É´ I•Í•ÐÑ¡”…‘µ¥¸Á…ÍÍÁ¡É…Í”½¸Ñ¡¥Ì‘•Ù¥”üQ¡”Í…Ù•¥Ñ!ÕˆÑ½­•¸Ý¥±°…±Í¼‰”É•µ½Ù•™É½´Ñ¡¥Ì‰É½ÝÍ•È¸œ¤¤É•ÑÕÉ¸ì(€Í•ÑM•ÍÍ¥½¹U¹±½­•¡™…±Í”¤ì(€ÍÑ½É•Q½­•¸ œœ°™…±Í”¤ì(€ÑÉäì±½…±MÑ½É…”¹É•µ½Ù•%Ñ•´¡1=-}-d¤ìô…Ñ €¡•ÉÉ½È¤ì€¼¨ÍÑ½É…”Õ¹…Ù…¥±…‰±”€¨¼ô(€Ñ½­•¸€ô€œœì(€‘…Ñ„€ô¹Õ±°ì(€™¥±•M¡„€ô€œœì(€‘¥ÉÑä€ô™…±Í”ì(€•‘¥Ñ¥¹AÉ½©•Ñ%€ô¹Õ±°ì(€•‘¥Ñ¥¹QåÁ•%¹‘•à€ô¹Õ±°ì(€•‘¥Ñ¥¹M­¥±±%¹‘•à€ô¹Õ±°ì(€Í¡½Ý1½­MÉ••¸ ¤ì)ô¤ì()½¹¹•Ñ½É´¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ÍÕ‰µ¥Ðœ°€¡•Ù•¹Ð¤€ôøì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€½¹¹•Ñ]¥Ñ¡Q½­•¸¡Ñ½­•¹%¹ÁÕÐ¹Ù…±Õ”¹ÑÉ¥´ ¤°É•µ•µ‰•ÉQ½­•¸¹¡•­•¤ì)ô¤ì()‘¥Í½¹¹•Ñ	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôøì(€¥˜€¡‘¥ÉÑä€˜˜€…Ý¥¹‘½Ü¹½¹™¥É´ ¥Í…ÉÕ¹Í…Ù•¡…¹•Ì…¹‘¥Í½¹¹•Ðüœ¤¤É•ÑÕÉ¸ì(€Ñ½­•¸€ô€œœì(€ÍÑ½É•Q½­•¸ œœ°™…±Í”¤ì(€‘…Ñ„€ô¹Õ±°ì(€™¥±•M¡„€ô€œœì(€‘¥ÉÑä€ô™…±Í”ì(€•‘¥Ñ¥¹AÉ½©•Ñ%€ô¹Õ±°ì(€•‘¥Ñ¥¹QåÁ•%¹‘•à€ô¹Õ±°ì(€•‘¥Ñ¥¹M­¥±±%¹‘•à€ô¹Õ±°ì(€Ñ½­•¹%¹ÁÕÐ¹Ù…±Õ”€ô€œœì(€Í•Ñ½¹¹•ÑMÑ…ÑÕÌ ¥Í½¹¹•Ñ•¸œ¤ì(€½¹¹•ÑA…¹•°¹¡¥‘‘•¸€ô™…±Í”ì(€•‘¥Ñ½È¹¡¥‘‘•¸€ôÑÉÕ”ì(€‘¥Í½¹¹•Ñ	Ñ¸¹¡¥‘‘•¸€ôÑÉÕ”ì(€ÕÁ‘…Ñ•M…Ù•U¤ ¤ì)ô¤ì()Í…Ù•	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°Í…Ù•…Ñ…Q½¥Ñ¡Õˆ¤ì)É•±½…‘	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°…Íå¹Œ€ ¤€ôøì(€¥˜€¡‘¥ÉÑä€˜˜€…Ý¥¹‘½Ü¹½¹™¥É´ ¥Í…ÉÕ¹Í…Ù•¡…¹•Ì…¹É•±½…™É½´¥Ñ!Õˆüœ¤¤É•ÑÕÉ¸ì(€ÑÉäì(€€€…Ý…¥Ð±½…‘…Ñ…É½µ¥Ñ¡Õˆ ¤ì(€€€‘¥ÉÑä€ô™…±Í”ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ I•±½…‘•™É½´¥Ñ!Õˆ¸œ¤ì(€ô…Ñ €¡•ÉÉ½È¤ì(€€€Í¡½ÝQ½…ÍÐ¡™É¥•¹‘±åÉÉ½È¡•ÉÉ½È°€É•±½…‘¥¹œœ¤°ÑÉÕ”¤ì(€ô)ô¤ì()Ñ…‰	ÕÑÑ½¹Ì¹™½É…  ¡‰ÕÑÑ½¸¤€ôøì(€‰ÕÑÑ½¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôøÍ•ÑÑ¥Ù•Q…ˆ¡‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹Ñ…ˆ¤¤ì)ô¤ì()…‘‘AÉ½©•Ñ	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø½Á•¹AÉ½©•Ñ5½‘…°¡¹Õ±°¤¤ì)…‘‘QåÁ•	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø½Á•¹QåÁ•5½‘…°¡¹Õ±°¤¤ì)…‘‘M­¥±±	Ñ¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø½Á•¹M­¥±±5½‘…°¡¹Õ±°¤¤ì()Á-¥¹¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ¡…¹”œ°Íå¹-¥¹‘¥•±‘Ì¤ì)Á%µ…”¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ¥¹ÁÕÐœ°ÕÁ‘…Ñ•%µ…•AÉ•Ù¥•Ü¤ì)Á%µ…•¥±”¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ¡…¹”œ°€ ¤€ôøì(€½¹ÍÐ™¥±”€ôÁ%µ…•¥±”¹™¥±•Ì€˜˜Á%µ…•¥±”¹™¥±•ÍlÁtì(€¥˜€¡™¥±”¤ÕÁ±½…‘AÉ½©•Ñ%µ…”¡™¥±”¤ì)ô¤ì)¥˜€¡ÁÉ½©•ÑM•…É ¤ì(€ÁÉ½©•ÑM•…É ¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ¥¹ÁÕÐœ°€ ¤€ôøì(€€€ÁÉ½©•ÑEÕ•Éä€ôÁÉ½©•ÑM•…É ¹Ù…±Õ”ì(€€€É•¹‘•ÉAÉ½©•Ñ1¥ÍÐ ¤ì(€ô¤ì)ô()ÁÉ½©•Ñ½É´¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ÍÕ‰µ¥Ðœ°¡…¹‘±•AÉ½©•ÑMÕ‰µ¥Ð¤ì)ÑåÁ•½É´¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ÍÕ‰µ¥Ðœ°¡…¹‘±•QåÁ•MÕ‰µ¥Ð¤ì)Í­¥±±½É´¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ÍÕ‰µ¥Ðœ°¡…¹‘±•M­¥±±MÕ‰µ¥Ð¤ì(( œ±½Í”µÁÉ½©•Ðµµ½‘…°œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡ÁÉ½©•Ñ5½‘…°¤¤ì( œ…¹•°µÁÉ½©•Ðµ‰Ñ¸œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡ÁÉ½©•Ñ5½‘…°¤¤ì( œ±½Í”µÑåÁ”µµ½‘…°œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡ÑåÁ•5½‘…°¤¤ì( œ…¹•°µÑåÁ”µ‰Ñ¸œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡ÑåÁ•5½‘…°¤¤ì( œ±½Í”µÍ­¥±°µµ½‘…°œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡Í­¥±±5½‘…°¤¤ì( œ…¹•°µÍ­¥±°µ‰Ñ¸œ¤¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€ ¤€ôø±½Í•5½‘…°¡Í­¥±±5½‘…°¤¤ì()mÁÉ½©•Ñ5½‘…°°ÑåÁ•5½‘…°°Í­¥±±5½‘…±t¹™½É…  ¡µ½‘…°¤€ôøì(€µ½‘…°¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€¡•Ù•¹Ð¤€ôøì(€€€¥˜€¡•Ù•¹Ð¹Ñ…É•Ð€ôôôµ½‘…°¤±½Í•5½‘…°¡µ½‘…°¤ì(€ô¤ì)ô¤ì()‘½Õµ•¹Ð¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ­•å‘½Ý¸œ°€¡•Ù•¹Ð¤€ôøì(€¥˜€¡•Ù•¹Ð¹­•ä€„ôô€Í…Á”œ¤É•ÑÕÉ¸ì(€¥˜€ …ÁÉ½©•Ñ5½‘…°¹¡¥‘‘•¸¤±½Í•5½‘…°¡ÁÉ½©•Ñ5½‘…°¤ì(€¥˜€ …ÑåÁ•5½‘…°¹¡¥‘‘•¸¤±½Í•5½‘…°¡ÑåÁ•5½‘…°¤ì(€¥˜€ …Í­¥±±5½‘…°¹¡¥‘‘•¸¤±½Í•5½‘…°¡Í­¥±±5½‘…°¤ì)ô¤ì()ÁÉ½©•Ñ1¥ÍÐ¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€¡•Ù•¹Ð¤€ôøì(€½¹ÍÐ‰ÕÑÑ½¸€ô•Ù•¹Ð¹Ñ…É•Ð¹±½Í•ÍÐ ‰ÕÑÑ½¹m‘…Ñ„µ…Ñ¥½¹tœ¤ì(€¥˜€ …‰ÕÑÑ½¸ñð€…‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐ…Ñ¥½¸€ô‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹…Ñ¥½¸ì(€½¹ÍÐ¥€ô‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹¥ì(€½¹ÍÐ¥¹‘•à€ô‘…Ñ„¹ÁÉ½©•ÑÌ¹™¥¹‘%¹‘•à ¡ÁÉ½©•Ð¤€ôøÁÉ½©•Ð¹¥€ôôô¥¤ì(€¥˜€¡¥¹‘•à€ôôô€´Ä¤É•ÑÕÉ¸ì(€¥˜€¡…Ñ¥½¸€ôôô€•‘¥Ðœ¤ì(€€€½Á•¹AÉ½©•Ñ5½‘…°¡‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘ÕÁ±¥…Ñ”œ¤ì(€€€½¹ÍÐÍ½ÕÉ”€ô‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•átì(€€€½¹ÍÐ½Áä€ô)M=8¹Á…ÉÍ”¡)M=8¹ÍÑÉ¥¹¥™ä¡Í½ÕÉ”¤¤ì(€€€½¹ÍÐ•á¥ÍÑ¥¹%‘Ì€ô‘…Ñ„¹ÁÉ½©•ÑÌ¹µ…À ¡ÁÉ½©•Ð¤€ôøÁÉ½©•Ð¹¥¤ì(€€€½Áä¹¥€ôÕ¹¥ÅÕ•%¡€‘íÍ½ÕÉ”¹¥‘ôµ½Áå€°•á¥ÍÑ¥¹%‘Ì¤ì(€€€¥˜€¡½Áä¹Ñ¥Ñ±”¤ì(€€€€€½¹ÍÐ½Áå¸€ô™¥•±‘Q•áÐ¡Í½ÕÉ”¹Ñ¥Ñ±”°€•¸œ¤ì(€€€€€½¹ÍÐ½ÁåÈ€ô™¥•±‘Q•áÐ¡Í½ÕÉ”¹Ñ¥Ñ±”°€…Èœ¤ì(€€€€€½Áä¹Ñ¥Ñ±”€ô‰¤¡½Áå¸€ü€‘í½Áå¹ô€¡½Áä¥€€è€œœ°½ÁåÈ€ü€‘í½ÁåÉô€£fbÏb»b¤¥€€è€œœ¤ì(€€€ô(€€€‘…Ñ„¹ÁÉ½©•ÑÌ¹ÍÁ±¥”¡¥¹‘•à€¬€Ä°€À°½Áä¤ì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ AÉ½©•Ð‘ÕÁ±¥…Ñ•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘•±•Ñ”œ¤ì(€€€½¹ÍÐÑ¥Ñ±”€ô™¥•±‘Q•áÐ¡‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át¹Ñ¥Ñ±”°€•¸œ¤ñð™¥•±‘Q•áÐ¡‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át¹Ñ¥Ñ±”°€…Èœ¤ñð€Ñ¡¥ÌÁÉ½©•Ðœì(€€€¥˜€ …Ý¥¹‘½Ü¹½¹™¥É´¡•±•Ñ”€ˆ‘íÑ¥Ñ±•ôˆüQ¡¥ÌÉ•µ½Ù•Ì¥Ð™É½´Ñ¡”ÁÕ‰±¥ŒÁ½ÉÑ™½±¥¼…™Ñ•ÈÍ…Ù¥¹œ¹€¤¤É•ÑÕÉ¸ì(€€€‘…Ñ„¹ÁÉ½©•ÑÌ¹ÍÁ±¥”¡¥¹‘•à°€Ä¤ì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ AÉ½©•Ð‘•±•Ñ•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€ÕÀœ€˜˜¥¹‘•à€ø€À¤ì(€€€m‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•à€´€Åt°‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•áut€ôm‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át°‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•à€´€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘½Ý¸œ€˜˜¥¹‘•à€ð‘…Ñ„¹ÁÉ½©•ÑÌ¹±•¹Ñ €´€Ä¤ì(€€€m‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•à€¬€Åt°‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•áut€ôm‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•át°‘…Ñ„¹ÁÉ½©•ÑÍm¥¹‘•à€¬€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô)ô¤ì()ÑåÁ•1¥ÍÐ¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€¡•Ù•¹Ð¤€ôøì(€½¹ÍÐ‰ÕÑÑ½¸€ô•Ù•¹Ð¹Ñ…É•Ð¹±½Í•ÍÐ ‰ÕÑÑ½¹m‘…Ñ„µ…Ñ¥½¹tœ¤ì(€¥˜€ …‰ÕÑÑ½¸ñð€…‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐ¥¹‘•à€ô9Õµ‰•È¡‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹¥¹‘•à¤ì(€¥˜€ …9Õµ‰•È¹¥Í%¹Ñ••È¡¥¹‘•à¤ñð€…‘…Ñ„¹ÑåÁ•Ím¥¹‘•át¤É•ÑÕÉ¸ì(€½¹ÍÐ…Ñ¥½¸€ô‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹…Ñ¥½¸ì(€¥˜€¡…Ñ¥½¸€ôôô€•‘¥Ðœ¤ì(€€€½Á•¹QåÁ•5½‘…°¡¥¹‘•à¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘•±•Ñ”œ¤ì(€€€½¹ÍÐÑåÁ”€ô‘…Ñ„¹ÑåÁ•Ím¥¹‘•átì(€€€¥˜€¡¥Í	Õ¥±Ñ%¹QåÁ”¡ÑåÁ”¤¤É•ÑÕÉ¸ì(€€€½¹ÍÐ…ÍÍ¥¹•€ô‘…Ñ„¹ÁÉ½©•ÑÌ¹™¥±Ñ•È ¡ÁÉ½©•Ð¤€ôøÁÉ½©•Ð¹­¥¹€ôôôÑåÁ”¹¥¤ì(€€€¥˜€¡…ÍÍ¥¹•¹±•¹Ñ ¤ì(€€€€€Í¡½ÝQ½…ÍÐ¡5½Ù”½È‘•±•Ñ”Ñ¡”€‘í…ÍÍ¥¹•¹±•¹Ñ¡ôÁÉ½©•Ð‘í…ÍÍ¥¹•¹±•¹Ñ €ôôô€Ä€ü€œœ€è€Ìô¥¸Ñ¡¥ÌÑåÁ”™¥ÉÍÐ¹€°ÑÉÕ”¤ì(€€€€€É•ÑÕÉ¸ì(€€€ô(€€€½¹ÍÐ±…‰•°€ô™¥•±‘Q•áÐ¡ÑåÁ”¹±…‰•°°€•¸œ¤ñð™¥•±‘Q•áÐ¡ÑåÁ”¹±…‰•°°€…Èœ¤ñðÑåÁ”¹¥ì(€€€¥˜€ …Ý¥¹‘½Ü¹½¹™¥É´¡•±•Ñ”Ñ¡”€ˆ‘í±…‰•±ôˆÁÉ½©•ÐÑåÁ”ý€¤¤É•ÑÕÉ¸ì(€€€‘…Ñ„¹ÑåÁ•Ì¹ÍÁ±¥”¡¥¹‘•à°€Ä¤ì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ AÉ½©•ÐÑåÁ”‘•±•Ñ•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€ÕÀœ€˜˜¥¹‘•à€ø€À¤ì(€€€m‘…Ñ„¹ÑåÁ•Ím¥¹‘•à€´€Åt°‘…Ñ„¹ÑåÁ•Ím¥¹‘•áut€ôm‘…Ñ„¹ÑåÁ•Ím¥¹‘•át°‘…Ñ„¹ÑåÁ•Ím¥¹‘•à€´€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘½Ý¸œ€˜˜¥¹‘•à€ð‘…Ñ„¹ÑåÁ•Ì¹±•¹Ñ €´€Ä¤ì(€€€m‘…Ñ„¹ÑåÁ•Ím¥¹‘•à€¬€Åt°‘…Ñ„¹ÑåÁ•Ím¥¹‘•áut€ôm‘…Ñ„¹ÑåÁ•Ím¥¹‘•át°‘…Ñ„¹ÑåÁ•Ím¥¹‘•à€¬€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô)ô¤ì()Í­¥±±1¥ÍÐ¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°€¡•Ù•¹Ð¤€ôøì(€½¹ÍÐ‰ÕÑÑ½¸€ô•Ù•¹Ð¹Ñ…É•Ð¹±½Í•ÍÐ ‰ÕÑÑ½¹m‘…Ñ„µ…Ñ¥½¹tœ¤ì(€¥˜€ …‰ÕÑÑ½¸ñð€…‘…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍÐ…Ñ¥½¸€ô‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹…Ñ¥½¸ì(€¥˜€¡…Ñ¥½¸€ôôô€É•µ½Ù”µ¥Ñ•´œ¤ì(€€€½¹ÍÐÉ½ÕÁ%¹‘•à€ô9Õµ‰•È¡‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹É½ÕÀ¤ì(€€€½¹ÍÐ¥Ñ•µ%¹‘•à€ô9Õµ‰•È¡‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹¥Ñ•´¤ì(€€€½¹ÍÐÉ½ÕÀ€ô‘…Ñ„¹Í­¥±±ÍmÉ½ÕÁ%¹‘•átì(€€€¥˜€ …É½ÕÀñð€…ÉÉ…ä¹¥ÍÉÉ…ä¡É½ÕÀ¹¥Ñ•µÌ¤ñð€…É½ÕÀ¹¥Ñ•µÍm¥Ñ•µ%¹‘•át¤É•ÑÕÉ¸ì(€€€½¹ÍÐ±…‰•°€ô™¥•±‘Q•áÐ¡É½ÕÀ¹¥Ñ•µÍm¥Ñ•µ%¹‘•át°€•¸œ¤ñð™¥•±‘Q•áÐ¡É½ÕÀ¹¥Ñ•µÍm¥Ñ•µ%¹‘•át°€…Èœ¤ñð€Ñ¡¥Ì¥Ñ•´œì(€€€¥˜€ …Ý¥¹‘½Ü¹½¹™¥É´¡I•µ½Ù”€ˆ‘í±…‰•±ôˆ™É½´Ñ¡¥ÌÍ­¥±°É½ÕÀý€¤¤É•ÑÕÉ¸ì(€€€É½ÕÀ¹¥Ñ•µÌ¹ÍÁ±¥”¡¥Ñ•µ%¹‘•à°€Ä¤ì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ M­¥±°É•µ½Ù•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì(€€€É•ÑÕÉ¸ì(€ô(€½¹ÍÐ¥¹‘•à€ô9Õµ‰•È¡‰ÕÑÑ½¸¹‘…Ñ…Í•Ð¹¥¹‘•à¤ì(€¥˜€ …9Õµ‰•È¹¥Í%¹Ñ••È¡¥¹‘•à¤ñð€…‘…Ñ„¹Í­¥±±Ím¥¹‘•át¤É•ÑÕÉ¸ì(€¥˜€¡…Ñ¥½¸€ôôô€•‘¥Ðœ¤ì(€€€½Á•¹M­¥±±5½‘…°¡¥¹‘•à¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘•±•Ñ”œ¤ì(€€€½¹ÍÐÑ¥Ñ±”€ô™¥•±‘Q•áÐ¡‘…Ñ„¹Í­¥±±Ím¥¹‘•át¹Ñ¥Ñ±”°€•¸œ¤ñð™¥•±‘Q•áÐ¡‘…Ñ„¹Í­¥±±Ím¥¹‘•át¹Ñ¥Ñ±”°€…Èœ¤ñð€Ñ¡¥ÌÍ­¥±°É½ÕÀœì(€€€¥˜€ …Ý¥¹‘½Ü¹½¹™¥É´¡•±•Ñ”Ñ¡”€ˆ‘íÑ¥Ñ±•ôˆÍ­¥±°É½ÕÀý€¤¤É•ÑÕÉ¸ì(€€€‘…Ñ„¹Í­¥±±Ì¹ÍÁ±¥”¡¥¹‘•à°€Ä¤ì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€€€Í¡½ÝQ½…ÍÐ M­¥±°É½ÕÀ‘•±•Ñ•±½…±±ä¸±¥¬M…Ù”Ñ¼¥Ñ!ÕˆÑ¼ÁÕ‰±¥Í ¸œ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€ÕÀœ€˜˜¥¹‘•à€ø€À¤ì(€€€m‘…Ñ„¹Í­¥±±Ím¥¹‘•à€´€Åt°‘…Ñ„¹Í­¥±±Ím¥¹‘•áut€ôm‘…Ñ„¹Í­¥±±Ím¥¹‘•át°‘…Ñ„¹Í­¥±±Ím¥¹‘•à€´€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô•±Í”¥˜€¡…Ñ¥½¸€ôôô€‘½Ý¸œ€˜˜¥¹‘•à€ð‘…Ñ„¹Í­¥±±Ì¹±•¹Ñ €´€Ä¤ì(€€€m‘…Ñ„¹Í­¥±±Ím¥¹‘•à€¬€Åt°‘…Ñ„¹Í­¥±±Ím¥¹‘•áut€ôm‘…Ñ„¹Í­¥±±Ím¥¹‘•át°‘…Ñ„¹Í­¥±±Ím¥¹‘•à€¬€Åutì(€€€µ…É­¥ÉÑä ¤ì(€€€É•¹‘•É±° ¤ì(€ô)ô¤ì()Ý¥¹‘½Ü¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ‰•™½É•Õ¹±½…œ°€¡•Ù•¹Ð¤€ôøì(€¥˜€ …‘¥ÉÑä¤É•ÑÕÉ¸ì(€•Ù•¹Ð¹ÁÉ•Ù•¹Ñ•™…Õ±Ð ¤ì(€•Ù•¹Ð¹É•ÑÕÉ¹Y…±Õ”€ô€œœì)ô¤ì((¼¨€´´´´´´´´´´‰½½Ð€´´´´´´´´´´€¨¼)ÕÁ‘…Ñ•M…Ù•U¤ ¤ì)¥˜€¡¥ÍM•ÍÍ¥½¹U¹±½­• ¤¤ì(€Í¡½Ý‘µ¥¹M¡•±° ¤ì)ô•±Í”ì(€Í¡½Ý1½­MÉ••¸ ¤ì)ô(LbµÊ{