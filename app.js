var FIREBASE_DB_URL =
  'https://' +
  'ingles-familia-default-rtdb' +
  '.firebaseio.' +
  'com/family_english.json';
const STORAGE_KEY = 'family_english_pro_v3';
const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const DAILY_GOAL_EXERCISES = 25;
const DAILY_GOAL_XP = 150;
const AVATAR_OPTIONS = [
  {
    id: 'diojan',
    label: 'Ejecutivo',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#1e293b"/>' +
      '<circle cx="50" cy="38" r="18" ' +
      'fill="#f1c27d"/>' +
      '<path d="M32 34 Q50 14 68 34 Q65 20 ' +
      '50 20 Q35 20 32 34Z" fill="#0f172a"/>' +
      '<path d="M22 92 Q25 64 50 64 Q75 64 ' +
      '78 92Z" fill="#0284c7"/>' +
      '<polygon points="50,64 46,78 50,88 ' +
      '54,78" fill="#f8fafc"/></svg>'
  },
  {
    id: 'angie',
    label: 'Profesional',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#1e293b"/>' +
      '<path d="M26 42 Q26 16 50 16 Q74 16 ' +
      '74 42 L78 72 L22 72 Z" fill="#3b2f2f"/>' +
      '<circle cx="50" cy="40" r="17" ' +
      'fill="#f5cba7"/>' +
      '<path d="M24 92 Q28 65 50 65 Q72 65 ' +
      '76 92Z" fill="#ec4899"/></svg>'
  },
  {
    id: 'engel',
    label: 'Deportista',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#1e293b"/>' +
      '<circle cx="50" cy="40" r="17" ' +
      'fill="#e0ac69"/>' +
      '<path d="M33 32 L67 32 L63 22 ' +
      'L37 22 Z" fill="#2563eb"/>' +
      '<path d="M24 92 Q28 65 50 65 Q72 65 ' +
      '76 92Z" fill="#f8fafc"/>' +
      '<text x="50" y="84" font-size="14" ' +
      'font-weight="bold" fill="#1e3a8a" ' +
      'text-anchor="middle">22</text></svg>'
  },
  {
    id: 'dionangel',
    label: 'Estudiante',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#1e293b"/>' +
      '<circle cx="50" cy="40" r="17" ' +
      'fill="#d2996c"/>' +
      '<path d="M33 33 Q50 18 67 33 Q62 21 ' +
      '50 21 Q38 21 33 33Z" fill="#1e1b18"/>' +
      '<path d="M24 92 Q28 65 50 65 Q72 65 ' +
      '76 92Z" fill="#10b981"/>' +
      '<text x="50" y="84" font-size="14" ' +
      'font-weight="bold" fill="#ffffff" ' +
      'text-anchor="middle">22</text></svg>'
  },
  {
    id: 'astronaut',
    label: 'Explorador',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#0f172a"/>' +
      '<circle cx="50" cy="44" r="24" ' +
      'fill="#e2e8f0"/>' +
      '<rect x="34" y="34" width="32" ' +
      'height="18" rx="8" fill="#38bdf8"/>' +
      '<path d="M22 92 Q28 68 50 68 Q72 68 ' +
      '78 92Z" fill="#cbd5e1"/></svg>'
  },
  {
    id: 'coder',
    label: 'Tech',
    svg: '<svg viewBox="0 0 100 100">' +
      '<circle cx="50" cy="50" r="48" ' +
      'fill="#1e293b"/>' +
      '<circle cx="50" cy="40" r="17" ' +
      'fill="#f1c27d"/>' +
      '<rect x="36" y="36" width="11" ' +
      'height="7" rx="2" fill="#0f172a"/>' +
      '<rect x="53" y="36" width="11" ' +
      'height="7" rx="2" fill="#0f172a"/>' +
      '<path d="M24 92 Q28 65 50 65 Q72 65 ' +
      '76 92Z" fill="#6366f1"/></svg>'
  }
];
const UNIT_TITLES = [
  'Saludos y Presentaciones',
  'Números, Edad y Teléfonos',
  'Familia y Colores',
  'Días, Meses y La Hora',
  'Comidas y Bebidas Básicas',
  'La Casa y Habitaciones',
  'Clima y Ropa Diaria',
  'Cuerpo Humano y Emociones',
  'Animales y Naturaleza',
  'Verbos de Acción Cotidiana',
  'Compras y Precios Simples',
  'Proyecto Integrador Pre-A1',
  'Rutinas y Presente Simple',
  'Describir Personas y Carácter',
  'Direcciones y Transporte Urbano',
  'Habilidades y Permisos (Can)',
  'Acciones en Progreso (Present Continuous)',
  'Planes Futuros (Going to)',
  'Pasado de Ser/Estar (Was/Were)',
  'Pasado Simple: Verbos Regulares',
  'Pasado Simple: Verbos Irregulares',
  'Comparativos en la Vida Real',
  'En el Médico y Salud Básica',
  'Proyecto Integrador A1',
  'Experiencias de Vida (Present Perfect)',
  'Consejos y Obligaciones (Should/Must)',
  'Superlativos y Toma de Decisiones',
  'Narración de Historias (Past Continuous)',
  'Promesas y Predicciones (Will)',
  'Condicionales Reales (Zero & First)',
  'Restaurantes y Quejas Corteses',
  'Entrevistas de Trabajo Iniciales',
  'Tecnología y Comunicación Digital',
  'Viajes, Aeropuertos y Hoteles',
  'Phrasal Verbs Esenciales I',
  'Proyecto Integrador A2',
  'Hábitos Pasados y Adaptación (Used to)',
  'Situaciones Hipotéticas (Second Conditional)',
  'Voz Pasiva en Contexto Real',
  'Estilo Indirecto (Reported Speech)',
  'Cláusulas Relativas (Who, Which, That)',
  'Deducciones y Probabilidad (Modals)',
  'Argumentación y Conectores de Contraste',
  'Negociación y Acuerdos Laborales',
  'Medios, Noticias y Opinión Crítica',
  'Phrasal Verbs Avanzados II',
  'Cultura Global y Malentendidos',
  'Proyecto Integrador B1',
  'Arrepentimientos (Third Conditional)',
  'Condicionales Mixtos en Debate',
  'Inversión Gramatical para Énfasis',
  'Estructuras Causativas (Have/Get)',
  'Presentaciones Ejecutivas de Impacto',
  'Matices de Significado y Collocations',
  'Inglés Académico y Ensayos',
  'Resolución de Conflictos Complejos',
  'Humor, Ironía y Doble Sentido',
  'Idioms Nativos de Uso Diario',
  'Comprensión de Acentos Regionales',
  'Proyecto Integrador B2',
  'Retórica Persuasiva y Oratoria',
  'Subjuntivo y Estructuras Formales',
  'Liderazgo y Toma de Decisiones',
  'Análisis Crítico de Textos Complejos',
  'Registro Formal vs. Coloquial Nativo',
  'Sutilezas Diplomáticas y Tacto',
  'Debate Ético, Ciencia y Sociedad',
  'Redacción Profesional y Ejecutiva',
  'Phrasal Verbs de Nivel Superior',
  'Narrativa Avanzada y Storytelling',
  'Síntesis Auditiva de Alta Velocidad',
  'Proyecto Integrador C1',
  'Dominio Estilístico y Precisión Léxica',
  'Expresiones Culturales y Literarias',
  'Negociación Internacional Alto Nivel',
  'Humor Sutil y Juegos de Palabras',
  'Discurso Filosófico y Abstracto',
  'Interpretación y Paráfrasis',
  'Oratoria Improvisada sin Fricción',
  'Crítica de Arte, Cine y Literatura',
  'Dialectos y Variantes Globales',
  'Redacción Editorial y Ensayística',
  'Debate Socrático en Tiempo Real',
  'Maestría Total C2: Certificación'
];

const UNIT_MEDIA_BANK = {
  1: {
    videoId: 'pKaq0HO5lDI',
    videoTitle: '5-Minute English Conversation',
    tip: 'Escucha a Kevin y Lily atentamente.',
    questions: [
      {
        question: 'Where do Kevin and Lily meet?',
        options: [
          'In line at a coffee shop',
          'At a train station',
          'In a library'
        ],
        answer: 0
      },
      {
        question: 'What is Lily’s job?',
        options: [
          'She is a doctor',
          'She is a teacher at a primary school',
          'She is a chef'
        ],
        answer: 1
      },
      {
        question: 'Where is Kevin from?',
        options: [
          'Los Angeles',
          'Toronto',
          'New York'
        ],
        answer: 2
      }
    ]
  }
};

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[.,!?;:'"¿¡]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeQuote(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;');
}

function getAvatarSvg(id) {
  const f = AVATAR_OPTIONS.find(a => a.id === id);
  return (f || AVATAR_OPTIONS[0]).svg;
}

function createDefaultUsers() {
  const list = [
    { id: 'diojan', name: 'Diojan', avatar: 'diojan' },
    { id: 'angie', name: 'Angie', avatar: 'angie' },
    { id: 'engel', name: 'Engel', avatar: 'engel' },
    { id: 'dionangel', name: 'Dionangel', avatar: 'dionangel' }
  ];
  const users = {};
  list.forEach(u => {
    users[u.id] = {
      id: u.id, name: u.name, avatar: u.avatar,
      level: null, diagnosed: false, xp: 0,
      streak: 0, lastActiveDate: null,
      todayExercises: 0, todayXp: 0,
      unlockedUpTo: 1, completedUnits: [],
      srsQueue: []
    };
  });
  return users;
}

let appState = {
  users: createDefaultUsers(),
  activeUserId: null,
  selectedBand: 'Pre-A1',
  view: 'profiles'
};
let currentSession = null;
let editingUserId = null;
let tempSelectedAvatar = null;
let draggedWordPos = null;
let examRun = null;

function loadFromLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.users) {
        Object.keys(appState.users).forEach(id => {
          if (p.users[id]) {
            appState.users[id] = {
              ...appState.users[id],
              ...p.users[id]
            };
          }
        });
      }
    }
  } catch (e) {}
}

function saveToLocal() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        users: appState.users,
        updatedAt: Date.now()
      })
    );
  } catch (e) {}
}

function updateSyncBadge(status, text) {
  const b = document.querySelector('.badge-save');
  if (!b) return;
  b.textContent = text;
  if (status === 'ok') {
    b.style.background = 'rgba(16,185,129,0.15)';
    b.style.borderColor = '#10b981';
    b.style.color = '#34d399';
  } else if (status === 'syncing') {
    b.style.background = 'rgba(56,189,248,0.15)';
    b.style.borderColor = '#38bdf8';
    b.style.color = '#7dd3fc';
  } else {
    b.style.background = 'rgba(245,158,11,0.15)';
    b.style.borderColor = '#f59e0b';
    b.style.color = '#fbbf24';
  }
}

async function syncFromCloud() {
  updateSyncBadge('syncing', '🔄 Sincronizando...');
  try {
    const res = await fetch(FIREBASE_DB_URL);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (data && data.users) {
      Object.keys(appState.users).forEach(id => {
        const lU = appState.users[id];
        const cU = data.users[id];
        if (cU) {
          const cS = (cU.xp || 0) +
            (cU.diagnosed ? 500 : 0) +
            ((cU.completedUnits || []).length * 100);
          const lS = (lU.xp || 0) +
            (lU.diagnosed ? 500 : 0) +
            ((lU.completedUnits || []).length * 100);
          if (cS >= lS) {
            appState.users[id] = { ...lU, ...cU };
          }
        }
      });
      saveToLocal();
      renderApp();
    } else {
      await pushToCloud();
    }
    updateSyncBadge('ok', '☁️ Nube sincronizada');
  } catch (err) {
    updateSyncBadge('offline', '💾 Guardado local');
  }
}

async function pushToCloud() {
  saveToLocal();
  updateSyncBadge('syncing', '🔄 Guardando...');
  try {
    const res = await fetch(FIREBASE_DB_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        users: appState.users,
        updatedAt: new Date().toISOString()
      })
    });
    if (!res.ok) throw new Error(res.status);
    updateSyncBadge('ok', '☁️ Nube sincronizada');
  } catch (err) {
    updateSyncBadge('offline', '💾 Guardado local');
  }
}
function checkDailyReset(user) {
  const today = getTodayStr();
  if (user.lastActiveDate !== today) {
    const yest = new Date(Date.now() - 86400000)
      .toISOString().split('T')[0];
    if (user.lastActiveDate &&
        user.lastActiveDate !== yest &&
        user.todayExercises > 0) {
      user.streak = 0;
    }
    user.todayExercises = 0;
    user.todayXp = 0;
  }
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () =>
    window.speechSynthesis.getVoices();
}

function getBestEnglishVoice(preferredGender = 'female') {
  const voices = window.speechSynthesis.getVoices();
  const enVoices = voices.filter(v => v.lang.startsWith('en'));

  // 1. Prioridad máxima: Voces neuronales de Edge/Windows 11 ("Natural") o Google Chrome ("Google")
  const naturalVoices = enVoices.filter(v =>
    v.name.includes('Natural') ||
    v.name.includes('Online') ||
    v.name.includes('Google') ||
    v.name.includes('Premium') ||
    v.name.includes('Enhanced')
  );

  const pool = naturalVoices.length > 0 ? naturalVoices : enVoices;

  if (preferredGender === 'male') {
    return (
      pool.find(v => /Guy|Andrew|Brian|Christopher|Roger|Daniel|Male|David/i.test(v.name)) ||
      pool[0]
    );
  }

  return (
    pool.find(v => /Aria|Jenny|Ava|Emma|Sonia|Libby|Samantha|Victoria|Zira|Female|Google US English/i.test(v.name)) ||
    pool[0]
  );
}

function speakText(text, rate = 0.92) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    const u = new SpeechSynthesisUtterance(String(text));
    const pool = getNaturalEnglishVoices();
    const v = pool.find(x => x.lang.includes('en-US')) ||
      pool[0];
    if (v) u.voice = v;
    u.lang = 'en-US';
    u.rate = rate;
    u.pitch = 1.02;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function playDialogueSequence(lines, rate = 0.92) {
  if (!('speechSynthesis' in window) ||
      !lines || !lines.length) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.resume();
  const pool = getNaturalEnglishVoices();
  const vA = pool[0] || null;
  const vB = pool[1] || vA;
  const spk = [...new Set(lines.map(l => l.speaker))];
  lines.forEach((line, idx) => {
    const u = new SpeechSynthesisUtterance(line.en);
    const is2 = spk.indexOf(line.speaker) === 1;
    if (vA) u.voice = is2 ? vB : vA;
    u.lang = 'en-US';
    u.rate = rate;
    u.pitch = is2 ? 0.98 : 1.08;
    setTimeout(
      () => window.speechSynthesis.speak(u),
      idx === 0 ? 60 : 0
    );
  });
}

function showProfiles() {
  appState.activeUserId = null;
  appState.view = 'profiles';
  const btn = document.getElementById('btn-switch-user');
  if (btn) btn.classList.add('hidden');
  renderApp();
}

function selectUser(userId) {
  appState.activeUserId = userId;
  const user = appState.users[userId];
  checkDailyReset(user);
  const btn = document.getElementById('btn-switch-user');
  if (btn) btn.classList.remove('hidden');
  if (!user.diagnosed || !user.level) {
    startDiagnosticForActiveProfile();
  } else {
    appState.selectedBand = user.level;
    appState.view = 'dashboard';
    renderApp();
  }
}
function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  if (appState.view === 'profiles') {
    const sorted = Object.values(appState.users)
      .sort((a, b) => b.xp - a.xp);
    const cards = Object.values(appState.users).map(u => {
      checkDailyReset(u);
      const lvl = u.diagnosed && u.level
        ? `Nivel ${u.level} · Unidad ${u.unlockedUpTo}`
        : 'Evaluar nivel inicial';
      return `<div class="profile-card"
        onclick="selectUser('${u.id}')">
        <div style="text-align:right;margin-bottom:-8px;">
          <button class="btn btn-outline"
            style="padding:4px 8px;font-size:0.75rem;"
            onclick="event.stopPropagation();
            openEditProfileModal('${u.id}')">✏️ Editar</button>
        </div>
        <div class="avatar-circle"
          style="background:none;border:none;width:82px;height:82px;">
          ${getAvatarSvg(u.avatar)}
        </div>
        <h3 style="margin:6px 0;">${u.name}</h3>
        <div class="pill" style="margin-bottom:8px;">${lvl}</div>
        <div style="font-size:0.88rem;color:var(--muted);">
          🔥 ${u.streak} días · ⭐ ${u.xp} XP
        </div>
      </div>`;
    }).join('');

    const board = sorted.map((u, idx) => `
      <div class="dialogue-line"
        style="display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:10px;">
          <strong>#${idx + 1}</strong>
          <div style="width:32px;height:32px;">
            ${getAvatarSvg(u.avatar)}
          </div>
          <span>${u.name}</span>
          <span class="pill">
            ${u.diagnosed && u.level ? u.level : 'Nuevo'}
          </span>
        </div>
        <div style="color:var(--gold);font-weight:700;">
          🔥 ${u.streak} | ⭐ ${u.xp} XP
        </div>
      </div>`).join('');

    root.innerHTML = `<div class="card">
        <h2 style="margin-top:0;">👨‍👩‍👦‍👦 Perfil Familiar</h2>
        <div class="profiles-grid">${cards}</div>
      </div>
      <div class="card">
        <h3 style="margin-top:0;">🏆 Clasificación</h3>
        ${board}
      </div>
      <div class="card" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
        <button class="btn btn-outline"
          onclick="syncFromCloud()">🔄 Sincronizar</button>
        <button class="btn btn-outline"
          onclick="exportProgressJSON()">⬇️ Exportar</button>
        <label class="btn btn-outline" style="cursor:pointer;margin:0;">
          ⬆️ Importar
          <input type="file" accept=".json"
            onchange="importProgressJSON(event)"
            style="display:none;">
        </label>
      </div>`;
  } else if (appState.view === 'dashboard') {
    const user = appState.users[appState.activeUserId];
    const pct = Math.min(100, Math.round(
      (user.todayExercises / DAILY_GOAL_EXERCISES) * 100
    ));
    const bandIdx = LEVELS.indexOf(appState.selectedBand);
    const start = bandIdx * 12 + 1;
    let unitsHtml = '';

    for (let uNum = start; uNum < start + 12; uNum++) {
      const done = user.completedUnits.includes(uNum);
      const unlocked = uNum <= user.unlockedUpTo;
      const curr = uNum === user.unlockedUpTo;
      const bSt = curr
        ? 'border:2px solid #38bdf8;'
        : done ? 'border:1px solid #10b981;' : '';
      const stTxt = done ? '✅ Completada'
        : curr ? '▶️ Actual'
        : unlocked ? '🔓 Libre' : '🔒 Bloqueada';
      const fn = unlocked
        ? `startUnitLesson(${uNum})`
        : `alert('Completa la Unidad #${user.unlockedUpTo}')`;
      const btnT = unlocked
        ? (done ? 'Repasar' : 'Iniciar') : 'Bloqueada';

      unitsHtml += `<div class="unit-box ${unlocked ? '' : 'locked'}" style="${bSt}">
        <div>
          <span class="pill">UNIDAD ${uNum} · ${appState.selectedBand}</span>
          <h4 style="margin:8px 0 4px;">
            ${UNIT_TITLES[uNum - 1] || 'Unidad ' + uNum}
          </h4>
          <div style="font-size:0.8rem;color:var(--muted);">
            ${stTxt}
          </div>
        </div>
        <button class="btn ${unlocked && curr ? '' : 'btn-outline'}"
          onclick="${fn}">${btnT}</button>
      </div>`;
    }

    const tabs = LEVELS.map(l =>
      `<button class="btn ${l === appState.selectedBand ? '' : 'btn-outline'}"
        onclick="appState.selectedBand='${l}';renderApp();">${l}</button>`
    ).join('');

    root.innerHTML = `<div class="card"
        style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="width:64px;height:64px;">
            ${getAvatarSvg(user.avatar)}
          </div>
          <div>
            <h2 style="margin:0;">
              ${user.name} <span class="pill">${user.level}</span>
            </h2>
            <p style="margin:4px 0 0;color:var(--muted);">
              Unidad #${user.unlockedUpTo} · 🔥 ${user.streak} · ⭐ ${user.xp} XP
            </p>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-gold" onclick="startSrsReview()">
            🧠 SRS (${(user.srsQueue || []).length})
          </button>
          <button class="btn btn-outline"
            onclick="startDiagnosticForActiveProfile()">🎯 Nivel</button>
        </div>
      </div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.9rem;">
          <strong>Meta Diaria</strong>
          <span>${user.todayExercises}/${DAILY_GOAL_EXERCISES} (${user.todayXp} XP)</span>
        </div>
        <div style="background:#0f172a;height:10px;border-radius:999px;overflow:hidden;">
          <div style="background:var(--success);height:100%;width:${pct}%;"></div>
        </div>
      </div>
      <div class="card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          ${tabs}
        </div>
        <div class="units-grid">${unitsHtml}</div>
      </div>`;
  }
}
function exportProgressJSON() {
  const a = document.createElement('a');
  a.href = 'data:text/json;charset=utf-8,' +
    encodeURIComponent(JSON.stringify(appState.users, null, 2));
  a.download = `family-english-${getTodayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function importProgressJSON(e) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = async (ev) => {
    try {
      const imp = JSON.parse(ev.target.result);
      Object.keys(appState.users).forEach(id => {
        if (imp[id]) {
          appState.users[id] = { ...appState.users[id], ...imp[id] };
        }
      });
      await pushToCloud();
      renderApp();
      alert('✅ Copia restaurada.');
    } catch {
      alert('❌ Archivo inválido.');
    }
  };
  r.readAsText(file);
}

function openEditProfileModal(userId) {
  editingUserId = userId;
  const user = appState.users[userId];
  tempSelectedAvatar = user.avatar;
  let m = document.getElementById('edit-profile-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'edit-profile-modal';
    m.style.cssText = 'position:fixed;inset:0;' +
      'background:rgba(11,19,43,0.88);display:flex;' +
      'align-items:center;justify-content:center;z-index:9999;padding:16px;';
    document.body.appendChild(m);
  }
  const avGrid = AVATAR_OPTIONS.map(av =>
    `<div onclick="tempSelectedAvatar='${av.id}';openEditProfileModal('${userId}');"
      style="cursor:pointer;padding:8px;border-radius:10px;border:2px solid ${av.id === tempSelectedAvatar ? '#38bdf8' : '#334155'};text-align:center;">
      <div style="width:48px;height:48px;margin:auto;">${av.svg}</div>
      <small>${av.label}</small>
    </div>`
  ).join('');

  m.innerHTML = `<div class="card" style="max-width:420px;width:100%;">
    <h3 style="margin-top:0;">Editar Perfil</h3>
    <input id="edit-user-name-input" type="text" value="${user.name}">
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0;">
      ${avGrid}
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn btn-outline"
        onclick="document.getElementById('edit-profile-modal').style.display='none'">Cancelar</button>
      <button class="btn" onclick="saveProfileChanges()">Guardar</button>
    </div>
  </div>`;
  m.style.display = 'flex';
}

async function saveProfileChanges() {
  const val = document.getElementById('edit-user-name-input')?.value.trim();
  if (val) appState.users[editingUserId].name = val;
  if (tempSelectedAvatar) appState.users[editingUserId].avatar = tempSelectedAvatar;
  document.getElementById('edit-profile-modal').style.display = 'none';
  renderApp();
  await pushToCloud();
}

function startDiagnosticForActiveProfile() {
  const user = appState.users[appState.activeUserId];
  const root = document.getElementById('app-root');
  if (!user || !root) return;
  const bank = (typeof EXAM_QUESTIONS !== 'undefined')
    ? EXAM_QUESTIONS : (window.EXAM_QUESTIONS || {});
  const bands = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    .filter(b => Array.isArray(bank[b]) && bank[b].length);
  if (!bands.length) {
    alert('⚠️ No se encontró exam.js.');
    return;
  }
  examRun = {
    bands, bandIdx: 0,
    qIdxByBand: { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 },
    mistakes: 0, totalAsked: 0, correct: 0,
    highestPassed: 'Pre-A1', currentQ: null
  };
  nextExamQuestion();
}

function nextExamQuestion() {
  const root = document.getElementById('app-root');
  const bank = (typeof EXAM_QUESTIONS !== 'undefined')
    ? EXAM_QUESTIONS : window.EXAM_QUESTIONS;
  if (examRun.mistakes >= 5 || examRun.totalAsked >= 35 ||
      examRun.bandIdx >= examRun.bands.length) {
    finishDiagnosticExam();
    return;
  }
  const band = examRun.bands[examRun.bandIdx];
  const qIdx = examRun.qIdxByBand[band];
  if (qIdx >= bank[band].length) {
    examRun.highestPassed = band;
    examRun.bandIdx++;
    nextExamQuestion();
    return;
  }
  const q = bank[band][qIdx];
  examRun.currentQ = { ...q, band };
  examRun.qIdxByBand[band]++;
  examRun.totalAsked++;
  if (q.audio) setTimeout(() => speakText(q.audio, 0.95), 250);

  const aHtml = q.audio
    ? `<div style="margin:10px 0;">
        <button class="btn" onclick="speakText('${escapeQuote(q.audio)}',0.95)">🔊 Escuchar</button>
        <button class="btn btn-outline" onclick="speakText('${escapeQuote(q.audio)}',0.45)">🐢 Lento</button>
      </div>` : '';
  const iHtml = q.type === 'dictation'
    ? `<input id="exam-dict-in" type="text" placeholder="Escribe en inglés...">
       <button id="exam-sub-btn" class="btn" style="width:100%;" onclick="gradeExamAnswer()">Verificar</button>`
    : q.opts.map((o, i) => `<button class="option-btn" onclick="gradeExamAnswer(${i})">${o}</button>`).join('');

  root.innerHTML = `<div class="card" style="max-width:680px;margin:auto;">
    <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
      <span class="pill">DIAGNÓSTICO · ${band}</span>
      <span style="color:#f87171;font-weight:700;">Fallos: ${examRun.mistakes}/5</span>
    </div>
    ${aHtml}<h3>${q.q}</h3>${iHtml}
    <div id="exam-fb" style="margin-top:12px;"></div>
    <div style="margin-top:12px;text-align:right;">
      <button class="btn btn-outline" style="font-size:0.8rem;"
        onclick="examRun.highestPassed='Pre-A1';finishDiagnosticExam();">Empezar desde Cero</button>
    </div>
  </div>`;
}

function gradeExamAnswer(choiceIdx) {
  const fb = document.getElementById('exam-fb');
  if (!fb || fb.dataset.done === '1') return;
  fb.dataset.done = '1';
  const q = examRun.currentQ;
  const ok = q.type === 'dictation'
    ? norm(document.getElementById('exam-dict-in')?.value) === norm(q.ans)
    : choiceIdx === q.ans;
  if (ok) { examRun.correct++; examRun.highestPassed = q.band; }
  else { examRun.mistakes++; }
  fb.innerHTML = `<div class="card"
    style="background:${ok ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'};border-color:${ok ? '#10b981' : '#ef4444'};">
    <strong>${ok ? '✅ ¡Correcto!' : '❌ Incorrecto'}</strong>
    <p style="margin:6px 0 10px;">${q.exp || ''}</p>
    <button class="btn" style="width:100%;" onclick="nextExamQuestion()">Siguiente →</button>
  </div>`;
}

async function finishDiagnosticExam() {
  const u = appState.users[appState.activeUserId];
  const root = document.getElementById('app-root');
  const lvl = examRun ? examRun.highestPassed : 'Pre-A1';
  const startU = Math.max(0, LEVELS.indexOf(lvl)) * 12 + 1;
  u.level = lvl; u.diagnosed = true; u.xp += 150;
  if (u.unlockedUpTo < startU) u.unlockedUpTo = startU;
  appState.selectedBand = lvl; appState.view = 'dashboard';
  await pushToCloud();
  if (root) {
    root.innerHTML = `<div class="card" style="max-width:520px;margin:auto;text-align:center;">
      <h2>📊 Reporte Diagnóstico</h2>
      <div style="font-size:2.4rem;font-weight:800;color:#38bdf8;margin:10px 0;">${lvl}</div>
      <p style="color:var(--muted);">Unidad #${startU} desbloqueada (+150 XP)</p>
      <button class="btn" style="width:100%;" onclick="renderApp()">Ir a Mi Ruta</button>
    </div>`;
  }
}
function getUnitData(unitNumber) {
  const bank = window.UNIT_CONTENT_BANK || {};
  const raw = bank[unitNumber] || bank[String(unitNumber)];
  const title = UNIT_TITLES[unitNumber - 1] || ('Unit ' + unitNumber);
  if (raw) {
    const n = { ...raw };
    if (!n.reading && raw.conversation) {
      n.reading = {
        title: raw.conversation.title || title,
        lines: raw.conversation.lines || [],
        questions: raw.conversation.question
          ? [{ question: raw.conversation.question, options: raw.conversation.options, answer: raw.conversation.answer }]
          : []
      };
    }
    if (raw.dictation && !raw.dictations) {
      n.dictations = raw.dictation.map(d => ({ en: d.text || d.en, es: d.translation || d.es }));
    }
    if (raw.cloze) {
      n.cloze = raw.cloze.map(cl =>
        (cl.dialogue !== undefined && typeof cl.answer === 'number')
          ? cl
          : { dialogue: cl.sentence || cl.dialogue, options: cl.options, answer: Math.max(0, (cl.options || []).indexOf(cl.answer)) }
      );
    }
    return n;
  }
  return {
    reading: {
      title,
      lines: [
        { speaker: 'Alex', en: `Hi! Today we practice ${title}.`, es: `¡Hola! Hoy practicamos ${title}.` },
        { speaker: 'Maya', en: 'Listening and speaking helps us learn.', es: 'Escuchar y hablar nos ayuda a aprender.' }
      ],
      questions: [{ question: 'Main topic?', options: [title, 'Cooking', 'Cars'], answer: 0 }]
    },
    chunks: [{ chunk: `Key phrase: ${title}`, meaning: title, example: `We use ${title} daily.`, options: [title, 'Other', 'Old'], answer: 0 }],
    builders: [{ prompt: 'Ordena:', target: 'Daily practice builds real fluency', translation: 'La práctica diaria construye fluidez' }],
    cloze: [{ dialogue: 'A: How do you improve?<br>B: I _____ every day.', options: ['practice', 'practicing', 'practiced'], answer: 0 }],
    dictations: [{ en: 'Speaking out loud builds confidence.', es: 'Hablar en voz alta construye confianza.' }],
    pronunciation: [{ en: 'Daily practice helps me speak English.', es: 'La práctica diaria me ayuda a hablar inglés.' }]
  };
}

function buildSessionExercises(unitNumber) {
  const data = getUnitData(unitNumber);
  const title = UNIT_TITLES[unitNumber - 1] || `Unit ${unitNumber}`;
  const media = UNIT_MEDIA_BANK[unitNumber] ||
    (data.video && data.video.videoId ? { videoId: data.video.videoId, videoTitle: data.video.title, tip: data.video.tip } : null);
  const steps = [];

  if (data.grammarTip) steps.push({ type: 'grammar_tip', unitNumber, ...data.grammarTip });
  else if (data.theory?.rules) steps.push({ type: 'grammar_tip', unitNumber, title: data.title || title, rules: data.theory.rules });

  if (data.reading?.lines) {
    steps.push({ type: 'reading_text', unitNumber, ...data.reading });
    (data.reading.questions || []).forEach(q => steps.push({ type: 'reading_q', unitNumber, ...q }));
  }
  (data.chunks || []).forEach(c => steps.push({ type: 'chunk', unitNumber, ...c }));
  (data.builders || []).forEach(b => steps.push({ type: 'builder', unitNumber, ...b }));
  (data.cloze || []).forEach(cl => steps.push({ type: 'cloze', unitNumber, ...cl }));
  (data.dictations || []).forEach(d => steps.push({ type: 'dictation', unitNumber, ...d }));
  (data.listening || []).forEach(l => steps.push({ type: 'listening', unitNumber, ...l }));
  (data.errorSpot || []).forEach(e => steps.push({ type: 'error_spot', unitNumber, ...e }));

  if (data.pronunciation?.length) {
    data.pronunciation.forEach(p => steps.push({ type: 'speaking', unitNumber, stepLabel: 'Pronunciación', target: p.en, translation: p.es }));
  } else {
    steps.push({ type: 'speaking', unitNumber, stepLabel: 'Chunk Clave', target: data.chunks?.[0]?.chunk || 'I am ready to speak English' });
  }
  (data.freeSpeaking || []).forEach(f => steps.push({ type: 'free_speaking', unitNumber, ...f }));

  if (media?.videoId) {
    steps.push({ type: 'video_lesson', unitNumber, title, videoId: media.videoId, videoTitle: media.videoTitle || title, tip: media.tip || '' });
    (media.questions || []).forEach(q => steps.push({ type: 'reading_q', unitNumber, ...q }));
  } else {
    const vid = data.video || { title: 'Video: ' + title, query: 'English conversation ' + title, tip: 'Escucha el diálogo real.' };
    steps.push({ type: 'video_search_fallback', unitNumber, ...vid });
  }
  return steps;
}

function startUnitLesson(unitNumber) {
  const u = appState.users[appState.activeUserId];
  const exercises = buildSessionExercises(unitNumber);
  let startIdx = 0, startCorrect = 0;
  if (u?.savedSession?.unitNumber === unitNumber && u.savedSession.index > 0 && u.savedSession.index < exercises.length) {
    startIdx = u.savedSession.index;
    startCorrect = u.savedSession.correctCount || 0;
  }
  currentSession = {
    mode: 'unit', unitNumber,
    title: `Unidad ${unitNumber}: ${UNIT_TITLES[unitNumber - 1] || ''}`,
    exercises, index: startIdx, correctCount: startCorrect, builderSelected: []
  };
  openLessonModal();
  renderCurrentExercise();
}

function startSrsReview() {
  const user = appState.users[appState.activeUserId];
  if (!user?.srsQueue?.length) { alert('¡No tienes repasos pendientes!'); return; }
  currentSession = {
    mode: 'srs', unitNumber: null, title: `Repaso SRS (${user.srsQueue.length})`,
    exercises: [...user.srsQueue], index: 0, correctCount: 0, builderSelected: []
  };
  openLessonModal();
  renderCurrentExercise();
}

function openLessonModal() {
  let m = document.getElementById('lesson-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'lesson-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(11,19,43,0.94);display:flex;align-items:center;justify-content:center;z-index:9998;padding:16px;overflow-y:auto;';
    document.body.appendChild(m);
  }
  m.style.display = 'flex';
}

function closeLessonModal() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  const m = document.getElementById('lesson-modal');
  if (m) m.style.display = 'none';
  currentSession = null;
  renderApp();
}

function nextExerciseStep() {
  if (!currentSession) return;
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  currentSession.index += 1;
  renderCurrentExercise();
}
function renderCurrentExercise() {
  const m = document.getElementById('lesson-modal');
  if (!m || !currentSession) return;
  const total = currentSession.exercises.length;
  const idx = currentSession.index;
  if (idx >= total) { finishSession(); return; }

  const ex = currentSession.exercises[idx];
  const pct = Math.round((idx / total) * 100);
  currentSession.builderSelected = [];
  const isErr = ex.type === 'chunk' && (
    String(ex.chunk || '').includes('Error Correction') ||
    String(ex.example || '').startsWith('Correcto:')
  );

  let html = '';
  if (ex.type === 'grammar_tip') {
    const rList = ex.rules.map(r =>
      `<li style="margin-bottom:8px;">${r}</li>`
    ).join('');
    html = `<span class="pill" style="color:#fbbf24;">
        📘 ${ex.title}
      </span>
      <ul style="background:#0f172a;padding:18px 20px;
        border-radius:12px;margin:12px 0;
        border:1px solid #334155;">${rList}</ul>
      <button type="button" class="btn"
        style="width:100%;"
        onclick="nextExerciseStep()">Entendido →</button>`;
  } else if (ex.type === 'reading_text') {
    const hasEs = ex.lines.some(l => l.es);
    const lHtml = ex.lines.map(l =>
      `<p style="margin:0 0 10px;">
        <strong>${l.speaker}:</strong> ${l.en}
      </p>`
    ).join('');
    const tHtml = ex.lines.map(l =>
      `<p style="margin:0 0 8px;">
        <strong>${l.speaker}:</strong> ${l.es || ''}
      </p>`
    ).join('');
    const trBtn = hasEs
      ? `<button type="button" class="btn btn-outline"
          onclick="const t=document.getElementById('tr-box');
          t.style.display=t.style.display==='none'?'block':'none';">
          🇪🇸 Traducción</button>` : '';
    const trBox = hasEs
      ? `<div id="tr-box" class="card"
          style="display:none;background:#1e293b;
          border-color:#38bdf8;">${tHtml}</div>` : '';

    html = `<span class="pill">LECTURA · ${ex.title}</span>
      <div class="card" style="background:#0f172a;margin:12px 0;">
        ${lHtml}
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline"
            onclick="playDialogueSequence(
              currentSession.exercises[currentSession.index].lines, 0.92
            )">🔊 Escuchar</button>
          <button type="button" class="btn btn-outline"
            onclick="playDialogueSequence(
              currentSession.exercises[currentSession.index].lines, 0.45
            )">🐢 Lento</button>
          ${trBtn}
        </div>
      </div>${trBox}
      <button type="button" class="btn" style="width:100%;"
        onclick="nextExerciseStep()">Continuar →</button>`;
  } else if (ex.type === 'reading_q') {
    const opts = ex.options.map((o, i) =>
      `<button class="option-btn"
        onclick="submitChoice(${i}, ${ex.answer})">${o}</button>`
    ).join('');
    html = `<span class="pill">COMPRENSIÓN</span>
      <p style="font-weight:600;margin:12px 0;">${ex.question}</p>
      ${opts}`;
  } else if (ex.type === 'chunk') {
    if (isErr) ex.explanation = ex.example;
    const opts = ex.options.map((o, i) =>
      `<button class="option-btn"
        onclick="submitChoice(${i}, ${ex.answer})">${o}</button>`
    ).join('');
    html = isErr
      ? `<span class="pill" style="color:#fbbf24;">🔍 CORRECCIÓN</span>
         <h3>${ex.chunk.replace(/^Error Correction:\s*/i, '')}</h3>
         ${opts}`
      : `<span class="pill">CHUNK</span>
         <h3>"${ex.chunk}"</h3>
         <p style="color:var(--muted);">"${ex.example}"</p>
         <div style="margin-bottom:12px;">
           <button class="btn btn-outline"
             onclick="speakText('${escapeQuote(ex.example)}', 0.92)">
             🔊 Normal</button>
           <button class="btn btn-outline"
             onclick="speakText('${escapeQuote(ex.example)}', 0.45)">
             🐢 Lento</button>
         </div>${opts}`;
  }
  else if (ex.type === 'builder') {
    const shuf = [...ex.target.split(' ')]
      .sort(() => Math.random() - 0.5);
    const chips = shuf.map((w, i) =>
      `<span id="bw-${i}" class="word-chip"
        onclick="toggleBWord(${i},'${escapeQuote(w)}')">
        ${w}</span>`
    ).join('');
    html = `<span class="pill">ORDENA LA FRASE</span>
      <p>${ex.prompt}</p>
      <div id="b-zone" style="min-height:48px;
        background:#0f172a;border:2px dashed #475569;
        border-radius:10px;padding:8px;margin-bottom:12px;
        display:flex;flex-wrap:wrap;gap:8px;"></div>
      <div style="margin-bottom:14px;">${chips}</div>
      <button class="btn" style="width:100%;"
        onclick="checkBuilder()">Comprobar</button>`;
  } else if (ex.type === 'cloze') {
    const opts = ex.options.map((o, i) =>
      `<button class="option-btn"
        onclick="submitChoice(${i},${ex.answer})">${o}</button>`
    ).join('');
    html = `<span class="pill">COMPLETA</span>
      <div style="background:#0f172a;padding:14px;
        border-radius:10px;margin:12px 0;">
        ${ex.dialogue}</div>${opts}`;
  } else if (ex.type === 'dictation') {
    html = `<span class="pill">DICTADO</span>
      <p>Escribe lo que escuchas:</p>
      <div style="margin-bottom:10px;">
        <button class="btn"
          onclick="speakText('${escapeQuote(ex.en)}',0.95)">
          🔊 Normal</button>
        <button class="btn btn-outline"
          onclick="speakText('${escapeQuote(ex.en)}',0.45)">
          🐢 Lento</button>
      </div>
      <input id="dict-in" type="text"
        placeholder="Escribe en inglés...">
      <button id="dict-btn" class="btn" style="width:100%;"
        onclick="checkDictation()">Verificar</button>`;
  } else if (ex.type === 'listening') {
    const opts = ex.options.map((o, i) =>
      `<button class="option-btn"
        onclick="submitChoice(${i},${ex.answer})">${o}</button>`
    ).join('');
    html = `<span class="pill">AUDIO</span>
      <div style="margin:10px 0;">
        <button class="btn"
          onclick="speakText('${escapeQuote(ex.audio)}',0.95)">
          🔊 Audio</button>
        <button class="btn btn-outline"
          onclick="speakText('${escapeQuote(ex.audio)}',0.45)">
          🐢 Lento</button>
      </div>
      <p><strong>${ex.question}</strong></p>${opts}`;
  } else if (ex.type === 'error_spot') {
    const opts = ex.options.map((o, i) =>
      `<button class="option-btn"
        onclick="submitChoice(${i},${ex.answer})">${o}</button>`
    ).join('');
    html = `<span class="pill" style="color:#f87171;">
        🔍 ERROR</span>
      <div style="background:#0f172a;padding:14px;
        border-radius:10px;margin:12px 0;
        border:1px solid #ef4444;">
        ❌ "${ex.wrongSentence}"</div>${opts}`;
  } else if (ex.type === 'free_speaking') {
    html = `<span class="pill" style="color:#34d399;">
        🎙️ PRODUCCIÓN</span>
      <div style="background:#0f172a;padding:16px;
        border-radius:12px;margin:12px 0;">
        <p style="font-weight:700;">${ex.promptEn}</p>
        <small>${ex.promptEs} (Ej: "${ex.sample}")</small>
      </div>
      <button class="btn" style="width:100%;"
        onclick="startSpeech('${escapeQuote(ex.sample)}')">
        🎙️ Hablar</button>
      <div id="sp-txt" style="margin-top:8px;
        text-align:center;"></div>`;
  } else if (ex.type === 'speaking') {
    const tr = ex.translation
      ? `<p style="color:var(--muted);">🇪🇸 ${ex.translation}</p>`
      : '';
    html = `<span class="pill">${ex.stepLabel || 'SPEAKING'}</span>
      <h3>"${ex.target}"</h3>${tr}
      <div style="margin-bottom:12px;">
        <button class="btn btn-outline"
          onclick="speakText('${escapeQuote(ex.target)}',0.95)">
          🔊 Normal</button>
        <button class="btn btn-outline"
          onclick="speakText('${escapeQuote(ex.target)}',0.45)">
          🐢 Lento</button>
      </div>
      <button class="btn" style="width:100%;"
        onclick="startSpeech('${escapeQuote(ex.target)}')">
        🎙️ Hablar</button>
      <div id="sp-txt" style="margin-top:8px;
        text-align:center;"></div>`;
  } else if (ex.type === 'video_lesson') {
        const ytDirect =
      'https://www.' + 'youtube.' +
      'com/watch?v=' + ex.videoId;
    const ytEmbed =
      'https://www.' + 'youtube.' +
      'com/embed/' + ex.videoId +
      '?fs=1&rel=0';
    const tip = ex.tip
      ? `<p style="color:#94a3b8;font-size:0.9rem;
          margin-bottom:12px;">${ex.tip}</p>` : '';
    html = `<span class="pill" style="color:#ef4444;">
        🎥 VIDEO DE CIERRE</span>
      <h3 style="margin:10px 0;">${ex.videoTitle}</h3>
      ${tip}
      <div style="position:relative;padding-bottom:56.25%;
        height:0;overflow:hidden;border-radius:12px;
        margin-bottom:12px;background:#000;">
        <iframe id="yt-lesson-frame" src="${ytEmbed}"
          title="${escapeQuote(ex.videoTitle)}"
          style="position:absolute;top:0;left:0;
            width:100%;height:100%;border:0;"
          allow="accelerometer; autoplay; clipboard-write;
            encrypted-media; gyroscope; picture-in-picture;
            fullscreen" allowfullscreen></iframe>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;
        margin-bottom:14px;">
        <button type="button" class="btn"
          style="background:#0284c7;"
          onclick="const f=document.getElementById('yt-lesson-frame');
          if(f.requestFullscreen)f.requestFullscreen();
          else if(f.webkitRequestFullscreen)
            f.webkitRequestFullscreen();">
          ⛶ Pantalla Completa</button>
        <a href="${ytDirect}" target="_blank"
          rel="noopener noreferrer" class="btn btn-outline"
          style="text-decoration:none;">↗ Abrir en YouTube</a>
      </div>
      <button type="button" class="btn" style="width:100%;"
        onclick="nextExerciseStep()">Ya vi el video →</button>`;
  } else if (ex.type === 'video_search_fallback') {
        const ytUrl =
      'https://www.' + 'youtube.' +
      'com/results?search_query=' +
      encodeURIComponent(ex.query || 'English');
    html = `<span class="pill" style="color:#ef4444;">
        🎥 VIDEO</span>
      <div style="background:#0f172a;padding:18px;
        border-radius:12px;margin:12px 0;">
        <h3>${ex.title}</h3>
        <p style="color:#94a3b8;">${ex.tip}</p>
        <a href="${ytUrl}" target="_blank"
          rel="noopener noreferrer" class="btn"
          style="background:#ef4444;">▶ Ver en YouTube ↗</a>
      </div>
      <button type="button" class="btn" style="width:100%;"
        onclick="nextExerciseStep()">Finalizar Unidad →</button>`;
  }

  const unitObj = getUnitData(
    ex.unitNumber || currentSession.unitNumber
  );
  const gTip = unitObj?.grammarTip ||
    (unitObj?.theory?.rules
      ? { title: 'Reglas Gramaticales', rules: unitObj.theory.rules }
      : null);
  const gBtn = (gTip && ex.type !== 'grammar_tip')
    ? `<div style="margin-bottom:10px;text-align:right;">
        <button type="button" class="btn btn-outline"
          style="padding:4px 10px;font-size:0.8rem;
          color:#fbbf24;border-color:#fbbf24;"
          onclick="const g=document.getElementById('gram-help-box');
          g.style.display=g.style.display==='none'?'block':'none';">
          📘 Gramática</button>
      </div>
      <div id="gram-help-box" style="display:none;
        background:#1e293b;border:1px solid #fbbf24;
        border-radius:10px;padding:12px;margin-bottom:12px;
        font-size:0.88rem;">
        <strong style="color:#fbbf24;">${gTip.title}</strong>
        <ul style="margin:6px 0 0;padding-left:20px;">
          ${gTip.rules.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>` : '';

  m.innerHTML = `<div class="card"
    style="max-width:660px;width:100%;">
    <div style="display:flex;justify-content:space-between;
      margin-bottom:10px;">
      <strong>${currentSession.title}</strong>
      <button class="btn btn-outline"
        style="padding:4px 10px;"
        onclick="closeLessonModal()">✕</button>
    </div>
    <div style="background:#0f172a;height:8px;
      border-radius:99px;margin-bottom:8px;">
      <div style="background:var(--accent);height:100%;
        width:${pct}%;border-radius:99px;"></div>
    </div>
    <small style="color:var(--muted);display:block;
      text-align:right;margin-bottom:12px;">
      Paso ${idx + 1} de ${total}</small>
    ${gBtn}${html}
    <div id="ex-fb" style="margin-top:14px;"></div>
  </div>`;

  const autoText = (ex.type === 'chunk' && !isErr)
    ? (ex.example || ex.chunk)
    : ex.type === 'speaking' ? ex.target
    : ex.type === 'dictation' ? ex.en
    : ex.type === 'listening' ? ex.audio : null;
  if (autoText) speakText(autoText, 0.95);
}
function renderBuilderAnswerZone() {
  const z = document.getElementById('b-zone');
  if (!z || !currentSession) return;
  z.innerHTML = currentSession.builderSelected.map((x, i) => {
    const lBtn = i > 0
      ? `<button type="button" onclick="moveBWord(${i},-1)"
          style="background:rgba(0,0,0,0.25);border:none;
          color:#fff;border-radius:4px;cursor:pointer;">◀</button>`
      : '';
    const rBtn = i < currentSession.builderSelected.length - 1
      ? `<button type="button" onclick="moveBWord(${i},1)"
          style="background:rgba(0,0,0,0.25);border:none;
          color:#fff;border-radius:4px;cursor:pointer;">▶</button>`
      : '';
    return `<span style="display:inline-flex;align-items:center;
      gap:6px;background:var(--accent);color:#fff;
      padding:6px 10px;border-radius:8px;font-weight:600;">
      ${lBtn}<span onclick="toggleBWord(${x.idx},'${escapeQuote(x.w)}')"
        style="cursor:pointer;">${x.w} ✕</span>${rBtn}
    </span>`;
  }).join('');
}

function toggleBWord(idx, w) {
  const el = document.getElementById(`bw-${idx}`);
  if (!el || !currentSession) return;
  const pos = currentSession.builderSelected
    .findIndex(x => x.idx === idx);
  if (pos >= 0) {
    currentSession.builderSelected.splice(pos, 1);
    el.style.opacity = '1';
  } else {
    currentSession.builderSelected.push({ idx, w });
    el.style.opacity = '0.35';
  }
  renderBuilderAnswerZone();
}

function moveBWord(pos, dir) {
  const arr = currentSession.builderSelected;
  const t = pos + dir;
  if (t >= 0 && t < arr.length) {
    [arr[pos], arr[t]] = [arr[t], arr[pos]];
    renderBuilderAnswerZone();
  }
}

function explainMistake(ex, userAnswer) {
  if (ex.explanation) return ex.explanation;
  if (ex.type === 'builder') {
    return `Orden: <strong>"${ex.target}"</strong> ` +
      `(<em>${ex.translation}</em>).`;
  }
  if (ex.type === 'dictation') {
    return `Exacto: <strong>"${ex.en}"</strong> ` +
      `(<em>${ex.es}</em>).`;
  }
  if (ex.type === 'cloze') {
    return `Correcto: <strong>"${ex.options[ex.answer]}"</strong>.`;
  }
  if (ex.type === 'chunk') {
    return `<strong>"${ex.chunk}"</strong> = ` +
      `<em>"${ex.options[ex.answer]}"</em>.`;
  }
  return `Correcto: <strong>"${ex.options ? ex.options[ex.answer] : ''}"</strong>.`;
}

function checkBuilder() {
  const ex = currentSession.exercises[currentSession.index];
  const uStr = currentSession.builderSelected
    .map(x => x.w).join(' ');
  const ok = norm(uStr) === norm(ex.target);
  if (ok) speakText(ex.target, 0.95);
  showFb(
    ok,
    ok ? `✅ <strong>¡Correcto!</strong> "${ex.target}"`
       : explainMistake(ex, uStr)
  );
}

function submitChoice(sel, ans) {
  const ex = currentSession.exercises[currentSession.index];
  const ok = Number(sel) === Number(ans);
  if (ex.type === 'cloze' && ok) {
    const w = ex.options[ans];
    const fullHtml = ex.dialogue.replace(
      /_{2,}/g, `<strong style="color:#38bdf8;">${w}</strong>`
    );
    const speech = ex.dialogue.replace(/_{2,}/g, w)
      .replace(/<[^>]*>/g, '. ')
      .replace(/\b[AB]:\s*/g, '').trim();
    speakText(speech, 0.95);
    showFb(
      true,
      `<div style="margin-bottom:8px;">${fullHtml}</div>
       <button type="button" class="btn btn-outline"
         onclick="speakText('${escapeQuote(speech)}',0.95)">
         🔊 Repetir</button>`
    );
  } else {
    showFb(
      ok,
      ok ? '¡Excelente!'
         : explainMistake(ex, ex.options ? ex.options[sel] : '')
    );
  }
}

function cleanDictation(str) {
  return String(str).toLowerCase()
    .replace(/[-–]/g, ' ')
    .replace(/[.,!?;:'"¿¡]/g, '')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\bit's\b/g, 'it is')
    .replace(/\bdon't\b/g, 'do not')
    .replace(/\s+/g, ' ').trim();
}

function checkDictation() {
  const ex = currentSession.exercises[currentSession.index];
  const inp = document.getElementById('dict-in');
  const btn = document.getElementById('dict-btn');
  if (!inp) return;
  if (btn) btn.disabled = true;
  const uW = cleanDictation(inp.value).split(' ').filter(Boolean);
  const tW = cleanDictation(ex.en).split(' ').filter(Boolean);
  const matched = tW.filter(w => uW.includes(w)).length;
  const acc = Math.round((matched / Math.max(1, tW.length)) * 100);
  const ok = acc >= 70;
  const diff = ex.en.split(' ').map(o =>
    `<span style="color:${uW.includes(cleanDictation(o)) ? '#34d399' : '#f87171'};">${o}</span>`
  ).join(' ');
  showFb(
    ok,
    `<div>Precisión: <strong>${acc}%</strong></div>
     <div>🇬🇧 ${diff}</div>
     <div style="color:#fde68a;">🇪🇸 "${ex.es}"</div>`
  );
}

function startSpeech(target) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const txt = document.getElementById('sp-txt');
  if (!SR) {
    setTimeout(() => showFb(true, 'Práctica oral completada.'), 700);
    return;
  }
  const rec = new SR();
  rec.lang = 'en-US';
  if (txt) txt.textContent = '🎙️ Escuchando...';
  rec.onresult = (e) => {
    const sp = e.results[0][0].transcript;
    const tw = norm(target).split(' ');
    const sw = norm(sp).split(' ');
    const ok = (tw.filter(w => sw.includes(w)).length / Math.max(1, tw.length)) >= 0.6;
    showFb(ok, ok ? `¡Bien! Dijiste: "${sp}"` : `Intenta: "${target}"`);
  };
  rec.onerror = () => showFb(true, 'Práctica oral completada.');
  rec.start();
}

function showFb(ok, detail) {
  const fb = document.getElementById('ex-fb');
  if (!fb || fb.dataset.done === '1') return;
  fb.dataset.done = '1';
  const u = appState.users[appState.activeUserId];
  const ex = currentSession.exercises[currentSession.index];
  const prev = u.todayExercises;
  checkDailyReset(u);
  u.todayExercises += 1;
  u.lastActiveDate = getTodayStr();
  if (ok) {
    currentSession.correctCount += 1;
    u.xp += 6;
    u.todayXp += 6;
    if (currentSession.mode === 'srs') u.srsQueue.splice(currentSession.index, 1);
  } else if (!u.srsQueue.some(i => JSON.stringify(i) === JSON.stringify(ex))) {
    u.srsQueue.push(ex);
  }
  if (prev < DAILY_GOAL_EXERCISES && u.todayExercises >= DAILY_GOAL_EXERCISES) {
    u.streak += 1;
  }
  if (currentSession.mode === 'unit') {
    u.savedSession = {
      unitNumber: currentSession.unitNumber,
      index: currentSession.index + 1,
      correctCount: currentSession.correctCount
    };
  }
  pushToCloud();
  fb.innerHTML = `<div class="card"
    style="background:${ok ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'};
    border-color:${ok ? '#10b981' : '#ef4444'};">
    <strong>${ok ? '✅ ¡Correcto! +6 XP' : '❌ Guardado en SRS'}</strong>
    <p style="margin:6px 0 12px;">${detail}</p>
    <button class="btn" style="width:100%;"
      onclick="nextExerciseStep()">Continuar →</button>
  </div>`;
}

async function finishSession() {
  const u = appState.users[appState.activeUserId];
  const un = currentSession.unitNumber;
  delete u.savedSession;
  if (currentSession.mode === 'unit' && un) {
    if (!u.completedUnits.includes(un)) {
      u.completedUnits.push(un);
      u.xp += 30;
      u.todayXp += 30;
    }
    if (un === u.unlockedUpTo && u.unlockedUpTo < 84) {
      u.unlockedUpTo = un + 1;
    }
  }
  await pushToCloud();
  const m = document.getElementById('lesson-modal');
  if (m) {
    m.innerHTML = `<div class="card"
      style="max-width:440px;width:100%;text-align:center;">
      <h2>🎉 ¡Sesión Completada!</h2>
      <p>Aciertos: ${currentSession.correctCount}/${currentSession.exercises.length}</p>
      <button class="btn" style="width:100%;"
        onclick="closeLessonModal()">Volver a Mi Ruta</button>
    </div>`;
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key !== 'Enter') return;
  const lm = document.getElementById('lesson-modal');
  if (!lm || lm.style.display === 'none') return;
  const fbBtn = lm.querySelector('#ex-fb button');
  if (fbBtn) { e.preventDefault(); fbBtn.click(); return; }
  const dIn = document.getElementById('dict-in');
  if (dIn && document.activeElement === dIn) {
    e.preventDefault();
    const b = document.getElementById('dict-btn');
    if (b && !b.disabled) b.click();
    return;
  }
  const nBtn = lm.querySelector(
    'button.btn[onclick*="nextExerciseStep"], button.btn[onclick*="checkBuilder"]'
  );
  if (nBtn) { e.preventDefault(); nBtn.click(); }
});

window.addEventListener('DOMContentLoaded', () => {
  loadFromLocal();
  renderApp();
  syncFromCloud();
});
