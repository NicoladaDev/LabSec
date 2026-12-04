(function () {
  'use strict';

  const STORAGE_KEY = 'netsec_lab_platform_v1';
  const MAX_IMPORT_BYTES = 256 * 1024; // 256 KB limit against DoS imports
  const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,80}$/;
  const EXAM_DURATION_MS = 15 * 60 * 1000; // 15 minutes per attempt
  const EXAM_COOLDOWN_MS = 15 * 60 * 1000; // 15 minutes wait after failing

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function sanitizeEpochMs(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return null;
    // Allow reasonable epoch timestamps (2020..2100)
    if (n < 1577836800000 || n > 4102444800000) return null;
    return Math.trunc(n);
  }

  function clampNum(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function clampInt(val, min, max, fallback) {
    const n = Math.trunc(Number(val));
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function sanitizeIsoDate(val) {
    if (typeof val !== 'string' || val.length > 40) return null;
    const d = Date.parse(val);
    return Number.isFinite(d) ? new Date(d).toISOString() : null;
  }

  const NetSecPlatform = {
    phases: [],
    modules: [],
    visuals: {},
    activePhaseId: null,
    activeModuleId: null,
    activeView: 'dashboard',
    activeLabId: null,
    activeLabFilter: 'all',
    activeExamInterval: null,
    activeExamLockModId: null,
    state: null,

    isExamLocked() {
      return Boolean(this.activeExamLockModId);
    },

    syncExamLockUi() {
      const locked = this.isExamLocked();
      const sidebar = document.getElementById('sidebar');
      if (sidebar && sidebar.classList) {
        sidebar.classList.toggle('exam-locked', locked);
      }
      if (document.body && document.body.classList) {
        document.body.classList.toggle('exam-locked', locked);
      }
    },

    clearExamTimers() {
      if (this.activeExamInterval) {
        clearInterval(this.activeExamInterval);
        this.activeExamInterval = null;
      }
    },

    getExamVariants(mod) {
      const variants = [];
      if (mod && mod.exam && Array.isArray(mod.exam.questions) && mod.exam.questions.length > 0) {
        variants.push(mod.exam.questions);
      }
      if (mod && mod.exam && Array.isArray(mod.exam.questionsAlt) && mod.exam.questionsAlt.length > 0) {
        variants.push(mod.exam.questionsAlt);
      }
      return variants;
    },

    getOrderedExamQuestions(mod, exam) {
      const variants = this.getExamVariants(mod);
      if (variants.length === 0) return [];
      const vIdx = clampInt(exam.variantIndex, 0, variants.length - 1, 0);
      const pool = variants[vIdx];

      if (!Array.isArray(exam.questionOrder) || exam.questionOrder.length !== pool.length) {
        return pool;
      }
      const map = {};
      pool.forEach(q => { map[q.id] = q; });
      const ordered = exam.questionOrder.map(id => map[id]).filter(Boolean);
      return ordered.length === pool.length ? ordered : pool;
    },

    getQuestionOptionOrder(exam, q) {
      const optLen = q.options.length;
      const saved = exam.optionOrders && exam.optionOrders[q.id];
      if (Array.isArray(saved) && saved.length === optLen) {
        return saved;
      }
      return q.options.map((_, i) => i);
    },

    startNewExamAttempt(mod, exam) {
      const variants = this.getExamVariants(mod);
      let nextVariant = 0;
      if (variants.length > 1) {
        if (exam.lastVariantIndex !== null && exam.lastVariantIndex !== undefined) {
          nextVariant = (clampInt(exam.lastVariantIndex, 0, variants.length - 1, 0) + 1) % variants.length;
        } else {
          nextVariant = Math.floor(Math.random() * variants.length);
        }
      }

      const pool = variants[nextVariant] || [];
      const shuffledIds = shuffleArray(pool.map(q => q.id));
      const optionOrders = {};
      pool.forEach(q => {
        optionOrders[q.id] = shuffleArray(q.options.map((_, i) => i));
      });

      const now = Date.now();
      exam.started = true;
      exam.submitted = false;
      exam.timedOut = false;
      exam.variantIndex = nextVariant;
      exam.questionOrder = shuffledIds;
      exam.optionOrders = optionOrders;
      exam.answers = {};
      exam.startedAt = now;
      exam.expiresAt = now + EXAM_DURATION_MS;
      exam.retryAvailableAt = null;
      this.activeExamLockModId = mod.id;
      this.syncExamLockUi();
      this.saveState();
    },

    abortExamAttempt(mod, exam) {
      this.clearExamTimers();
      this.activeExamLockModId = null;
      this.syncExamLockUi();

      exam.started = false;
      exam.submitted = false;
      exam.timedOut = false;
      exam.lastVariantIndex = exam.variantIndex;
      exam.questionOrder = [];
      exam.optionOrders = {};
      exam.answers = {};
      exam.startedAt = null;
      exam.expiresAt = null;
      this.saveState();
    },

    finalizeExam(mod, exam, timedOut) {
      this.clearExamTimers();
      this.activeExamLockModId = null;
      this.syncExamLockUi();

      const questions = this.getOrderedExamQuestions(mod, exam);
      const passingScore = mod.exam?.passingScore ?? 7.0;

      let ok = 0;
      questions.forEach(q => {
        if (exam.answers[q.id] === q.correctIndex) ok += 1;
      });

      const now = Date.now();
      exam.correctCount = ok;
      exam.totalQuestions = questions.length;
      exam.score = questions.length > 0 ? Number(((ok / questions.length) * 10).toFixed(1)) : 0;
      exam.submitted = true;
      exam.started = false;
      exam.timedOut = Boolean(timedOut);
      exam.lastVariantIndex = exam.variantIndex;
      exam.completedAt = new Date(now).toISOString();
      exam.retryAvailableAt = exam.score < passingScore ? (now + EXAM_COOLDOWN_MS) : null;
      this.saveState();
    },

    escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    registerPhase(phaseDef) {
      if (!phaseDef || !phaseDef.id) return;
      if (!this.phases.some(p => p.id === phaseDef.id)) {
        this.phases.push(phaseDef);
      }
    },

    registerVisuals(visualsMap) {
      if (!visualsMap || typeof visualsMap !== 'object') return;
      Object.keys(visualsMap).forEach(modId => {
        if (SAFE_ID_RE.test(modId) && Array.isArray(visualsMap[modId])) {
          this.visuals[modId] = visualsMap[modId];
        }
      });
    },

    getVisuals(mod) {
      if (Array.isArray(mod.visuals) && mod.visuals.length > 0) {
        return mod.visuals;
      }
      if (this.visuals[mod.id]) {
        return this.visuals[mod.id];
      }
      if (window.NetSecVisuals && Array.isArray(window.NetSecVisuals[mod.id])) {
        return window.NetSecVisuals[mod.id];
      }
      return [];
    },

    registerModule(moduleDef) {
      if (!moduleDef || !moduleDef.id) return;
      if (!moduleDef.phaseId) {
        moduleDef.phaseId = 'fase-01';
      }
      this.modules.push(moduleDef);
    },

    getPhaseModules(phaseId) {
      return this.modules.filter(m => (m.phaseId || 'fase-01') === phaseId);
    },

    isPhaseAvailable(phaseId) {
      return this.getPhaseModules(phaseId).length > 0;
    },

    getActivePhase() {
      return this.phases.find(p => p.id === this.activePhaseId) || this.phases[0] || {
        id: 'fase-01',
        code: 'FASE 01',
        shortTitle: 'Fase 1',
        title: 'Fase 1'
      };
    },

    getModuleScopeLabel(mod) {
      return mod.unitScope || '';
    },

    init() {
      if (this.phases.length === 0) {
        this.registerPhase({
          id: 'fase-01',
          code: 'FASE 01',
          shortTitle: 'Fase 1',
          title: 'Fase 1 — Plano de Estudos'
        });
      }

      this.loadState();
      if (this.modules.length === 0) return;

      const savedPhase = this.state.activePhaseId;
      if (savedPhase && this.isPhaseAvailable(savedPhase)) {
        this.activePhaseId = savedPhase;
      } else {
        const firstAvailable = this.phases.find(p => this.isPhaseAvailable(p.id));
        this.activePhaseId = firstAvailable ? firstAvailable.id : (this.modules[0].phaseId || 'fase-01');
      }

      const phaseMods = this.getPhaseModules(this.activePhaseId);
      if (!this.activeModuleId || !phaseMods.some(m => m.id === this.activeModuleId) || !this.isModuleUnlocked(this.activeModuleId)) {
        this.activeModuleId = phaseMods.length > 0 ? phaseMods[0].id : this.modules[0].id;
      }

      this.bindGlobalEvents();
      this.renderPhaseSelector();
      this.renderModuleSelector();
      this.updateSidebarStats();
      this.renderView('dashboard');
    },

    isModuleUnlocked(moduleId) {
      const mod = this.modules.find(m => m.id === moduleId);
      if (!mod) return false;
      const phaseMods = this.getPhaseModules(mod.phaseId);
      const idx = phaseMods.findIndex(m => m.id === moduleId);
      if (idx <= 0) return true;
      const prevMod = phaseMods[idx - 1];
      const prevState = this.getModuleState(prevMod.id);
      const cut = prevMod.exam?.passingScore ?? 7.0;
      return Boolean(prevState.exam && prevState.exam.submitted && prevState.exam.score >= cut);
    },

    getUnlockRequirement(moduleId) {
      const mod = this.modules.find(m => m.id === moduleId);
      if (!mod) return null;
      const phaseMods = this.getPhaseModules(mod.phaseId);
      const idx = phaseMods.findIndex(m => m.id === moduleId);
      if (idx <= 0) return null;
      const prevMod = phaseMods[idx - 1];
      return {
        prevMod,
        passingScore: prevMod.exam?.passingScore ?? 7.0
      };
    },

    getNextModule(moduleId) {
      const mod = this.modules.find(m => m.id === moduleId);
      if (!mod) return null;
      const phaseMods = this.getPhaseModules(mod.phaseId);
      const idx = phaseMods.findIndex(m => m.id === moduleId);
      if (idx < 0 || idx >= phaseMods.length - 1) return null;
      return phaseMods[idx + 1];
    },

    getDefaultState() {
      return {
        activePhaseId: null,
        modules: {}
      };
    },

    sanitizeState(raw) {
      const clean = this.getDefaultState();
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return clean;
      }

      if (typeof raw.activePhaseId === 'string' && SAFE_ID_RE.test(raw.activePhaseId)) {
        clean.activePhaseId = raw.activePhaseId;
      }

      if (!raw.modules || typeof raw.modules !== 'object' || Array.isArray(raw.modules)) {
        return clean;
      }

      Object.keys(raw.modules).forEach(modId => {
        if (!SAFE_ID_RE.test(modId)) return;
        const rawMod = raw.modules[modId];
        if (!rawMod || typeof rawMod !== 'object' || Array.isArray(rawMod)) return;

        const cleanLabs = {};
        if (rawMod.labs && typeof rawMod.labs === 'object' && !Array.isArray(rawMod.labs)) {
          Object.keys(rawMod.labs).forEach(labId => {
            if (!SAFE_ID_RE.test(labId)) return;
            const rl = rawMod.labs[labId];
            if (!rl || typeof rl !== 'object' || Array.isArray(rl)) return;
            const sanitizeSavedSolution = (val, depth = 0) => {
              if (val === null || val === undefined || depth > 4) return null;
              if (typeof val === 'string') return val.slice(0, 250);
              if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
              if (typeof val === 'boolean') return val;
              if (Array.isArray(val)) {
                return val.slice(0, 60).map(item => sanitizeSavedSolution(item, depth + 1));
              }
              if (typeof val === 'object') {
                const out = {};
                Object.keys(val).slice(0, 60).forEach(k => {
                  if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
                  if (typeof k === 'string' && k.length <= 80) {
                    out[k] = sanitizeSavedSolution(val[k], depth + 1);
                  }
                });
                return out;
              }
              return null;
            };
            cleanLabs[labId] = {
              completed: Boolean(rl.completed),
              score: clampNum(rl.score, 0, 10, 0),
              bestScore: clampNum(rl.bestScore, 0, 10, 0),
              attempts: clampInt(rl.attempts, 0, 10000, 0),
              hintsRevealed: clampInt(rl.hintsRevealed, 0, 10, 0),
              completedAt: sanitizeIsoDate(rl.completedAt),
              savedSolution: rl.savedSolution ? sanitizeSavedSolution(rl.savedSolution) : null
            };
          });
        }

        const rawExam = (rawMod.exam && typeof rawMod.exam === 'object' && !Array.isArray(rawMod.exam))
          ? rawMod.exam
          : {};
        const cleanAnswers = {};
        if (rawExam.answers && typeof rawExam.answers === 'object' && !Array.isArray(rawExam.answers)) {
          Object.keys(rawExam.answers).forEach(qId => {
            if (!SAFE_ID_RE.test(qId)) return;
            const optIdx = clampInt(rawExam.answers[qId], 0, 20, -1);
            if (optIdx >= 0) {
              cleanAnswers[qId] = optIdx;
            }
          });
        }

        const cleanQuestionOrder = [];
        if (Array.isArray(rawExam.questionOrder)) {
          rawExam.questionOrder.slice(0, 100).forEach(qId => {
            if (typeof qId === 'string' && SAFE_ID_RE.test(qId)) {
              cleanQuestionOrder.push(qId);
            }
          });
        }

        const cleanOptionOrders = {};
        if (rawExam.optionOrders && typeof rawExam.optionOrders === 'object' && !Array.isArray(rawExam.optionOrders)) {
          Object.keys(rawExam.optionOrders).slice(0, 100).forEach(qId => {
            if (!SAFE_ID_RE.test(qId)) return;
            const arr = rawExam.optionOrders[qId];
            if (Array.isArray(arr) && arr.length <= 10) {
              cleanOptionOrders[qId] = arr.map(v => clampInt(v, 0, 10, 0));
            }
          });
        }

        const submitted = Boolean(rawExam.submitted);
        clean.modules[modId] = {
          labs: cleanLabs,
          exam: {
            // In-progress attempts are never restored after reload/exit (anti-cheat rule)
            started: false,
            submitted,
            variantIndex: submitted ? clampInt(rawExam.variantIndex, 0, 10, 0) : 0,
            lastVariantIndex: rawExam.lastVariantIndex !== null && rawExam.lastVariantIndex !== undefined
              ? clampInt(rawExam.lastVariantIndex, 0, 10, 0)
              : null,
            questionOrder: submitted ? cleanQuestionOrder : [],
            optionOrders: submitted ? cleanOptionOrders : {},
            answers: submitted ? cleanAnswers : {},
            startedAt: null,
            expiresAt: null,
            retryAvailableAt: sanitizeEpochMs(rawExam.retryAvailableAt),
            timedOut: submitted ? Boolean(rawExam.timedOut) : false,
            score: submitted && rawExam.score !== null && rawExam.score !== undefined
              ? clampNum(rawExam.score, 0, 10, 0)
              : null,
            correctCount: submitted ? clampInt(rawExam.correctCount, 0, 500, 0) : 0,
            totalQuestions: submitted ? clampInt(rawExam.totalQuestions, 0, 500, 0) : 0,
            completedAt: submitted ? sanitizeIsoDate(rawExam.completedAt) : null
          }
        };
      });

      return clean;
    },

    loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        this.state = raw ? this.sanitizeState(JSON.parse(raw)) : this.getDefaultState();
      } catch (e) {
        this.state = this.getDefaultState();
      }
    },

    saveState() {
      try {
        this.state.activePhaseId = this.activePhaseId;
        // Strip active (unsubmitted) exam attempts before persisting so leaving/reloading resets them
        const persistable = {
          activePhaseId: this.state.activePhaseId,
          modules: {}
        };
        Object.keys(this.state.modules || {}).forEach(modId => {
          const m = this.state.modules[modId];
          const ex = m.exam || {};
          if (ex.started && !ex.submitted) {
            persistable.modules[modId] = {
              labs: m.labs || {},
              exam: {
                started: false,
                submitted: false,
                variantIndex: 0,
                lastVariantIndex: ex.variantIndex ?? ex.lastVariantIndex ?? null,
                questionOrder: [],
                optionOrders: {},
                answers: {},
                startedAt: null,
                expiresAt: null,
                retryAvailableAt: ex.retryAvailableAt || null,
                timedOut: false,
                score: null,
                correctCount: 0,
                totalQuestions: 0,
                completedAt: null
              }
            };
          } else {
            persistable.modules[modId] = m;
          }
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
      } catch (e) {
        // Ignore storage quota errors in restricted environments
      }
      this.updateSidebarStats();
    },

    getModuleState(moduleId) {
      if (!this.state.modules[moduleId]) {
        this.state.modules[moduleId] = {
          labs: {},
          exam: {
            started: false,
            submitted: false,
            variantIndex: 0,
            lastVariantIndex: null,
            questionOrder: [],
            optionOrders: {},
            answers: {},
            startedAt: null,
            expiresAt: null,
            retryAvailableAt: null,
            timedOut: false,
            score: null,
            correctCount: 0,
            totalQuestions: 0,
            completedAt: null
          }
        };
      }
      return this.state.modules[moduleId];
    },

    getLabState(moduleId, labId) {
      const mState = this.getModuleState(moduleId);
      if (!mState.labs[labId]) {
        mState.labs[labId] = {
          completed: false,
          score: 0,
          bestScore: 0,
          attempts: 0,
          hintsRevealed: 0,
          completedAt: null,
          savedSolution: null
        };
      }
      return mState.labs[labId];
    },

    getActiveModule() {
      return this.modules.find(m => m.id === this.activeModuleId) || this.modules[0];
    },

    calculateScoreFromHints(hintsRevealed) {
      const safeHints = clampInt(hintsRevealed, 0, 10, 0);
      const map = { 0: 10.0, 1: 8.5, 2: 7.0, 3: 5.5 };
      return map[Math.min(safeHints, 3)] ?? 5.5;
    },

    recordLabSuccess(moduleId, labId, savedSolution = null) {
      const lState = this.getLabState(moduleId, labId);
      const wasCompleted = Boolean(lState.completed);
      lState.attempts += 1;

      if (!wasCompleted) {
        const earned = this.calculateScoreFromHints(lState.hintsRevealed);
        lState.completed = true;
        lState.score = earned;
        lState.bestScore = earned;
        lState.completedAt = new Date().toISOString();
      }

      if (savedSolution !== null && savedSolution !== undefined) {
        lState.savedSolution = savedSolution;
      }

      this.saveState();
      return lState.bestScore;
    },

    recordLabFailure(moduleId, labId) {
      const lState = this.getLabState(moduleId, labId);
      lState.attempts += 1;
      this.saveState();
    },

    revealNextHint(moduleId, labId, maxHints) {
      const lState = this.getLabState(moduleId, labId);
      if (lState.hintsRevealed < maxHints) {
        lState.hintsRevealed += 1;
        this.saveState();
      }
      return lState.hintsRevealed;
    },

    resetLabProgress(moduleId, labId) {
      const mState = this.getModuleState(moduleId);
      mState.labs[labId] = {
        completed: false,
        score: 0,
        bestScore: mState.labs[labId]?.bestScore || 0,
        attempts: 0,
        hintsRevealed: 0,
        completedAt: null
      };
      this.saveState();
    },

    getModuleMetrics(mod) {
      const mState = this.getModuleState(mod.id);
      const totalLabs = mod.labs.length;
      let completedLabs = 0;
      let sumLabScores = 0;

      mod.labs.forEach(lab => {
        const ls = mState.labs[lab.id];
        if (ls && ls.completed) {
          completedLabs += 1;
          sumLabScores += ls.bestScore || ls.score || 0;
        }
      });

      const labsAvg = totalLabs > 0 ? sumLabScores / totalLabs : 0;
      const examScore = mState.exam && mState.exam.submitted ? mState.exam.score : null;
      const finalGrade = examScore !== null
        ? (labsAvg * 0.4) + (examScore * 0.6)
        : (labsAvg * 0.4);

      const totalSteps = totalLabs + 1;
      const doneSteps = completedLabs + (examScore !== null ? 1 : 0);
      const progressPct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

      return {
        totalLabs,
        completedLabs,
        labsAvg,
        examScore,
        finalGrade,
        progressPct
      };
    },

    toast(message) {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = message;
      container.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    },

    bindGlobalEvents() {
      window.addEventListener('beforeunload', (ev) => {
        if (this.isExamLocked()) {
          ev.preventDefault();
          ev.returnValue = '';
        }
      });

      document.querySelectorAll('#main-nav .nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const view = btn.getAttribute('data-view');
          if (this.isExamLocked() && view !== 'exam') {
            this.toast('🔒 Modo Prova ativo! Finalize a prova ou clique em "Sair e Cancelar Prova".');
            return;
          }
          this.activeLabId = null;
          this.renderView(view);
          document.getElementById('sidebar').classList.remove('open');
        });
      });

      const mobileBtn = document.getElementById('mobile-menu-btn');
      if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
          document.getElementById('sidebar').classList.toggle('open');
        });
      }

      document.getElementById('btn-export-progress').addEventListener('click', () => {
        if (this.isExamLocked()) {
          this.toast('🔒 Exportação bloqueada durante a prova.');
          return;
        }
        const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'labsec-progresso.json';
        a.click();
        URL.revokeObjectURL(url);
        this.toast('Progresso exportado em JSON.');
      });

      const fileInput = document.getElementById('import-file-input');
      document.getElementById('btn-import-progress').addEventListener('click', () => {
        if (this.isExamLocked()) {
          this.toast('🔒 Importação bloqueada durante a prova.');
          return;
        }
        fileInput.click();
      });
      fileInput.addEventListener('change', (ev) => {
        const file = ev.target.files[0];
        if (!file) return;
        if (file.size > MAX_IMPORT_BYTES) {
          this.toast('Arquivo muito grande. Limite máximo: 256 KB.');
          fileInput.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.modules) {
              this.state = this.sanitizeState(parsed);
              if (this.state.activePhaseId && this.isPhaseAvailable(this.state.activePhaseId)) {
                this.activePhaseId = this.state.activePhaseId;
              }
              const phaseMods = this.getPhaseModules(this.activePhaseId);
              if (!phaseMods.some(m => m.id === this.activeModuleId) || !this.isModuleUnlocked(this.activeModuleId)) {
                this.activeModuleId = phaseMods.length > 0 ? phaseMods[0].id : this.modules[0].id;
              }
              this.saveState();
              this.renderPhaseSelector();
              this.renderModuleSelector();
              this.renderView(this.activeView);
              this.toast('Progresso validado e importado com sucesso.');
            } else {
              this.toast('Estrutura de arquivo JSON inválida.');
            }
          } catch (err) {
            this.toast('Falha ao ler arquivo JSON.');
          }
        };
        reader.readAsText(file);
        fileInput.value = '';
      });

      document.getElementById('btn-reset-progress').addEventListener('click', () => {
        if (this.isExamLocked()) {
          this.toast('🔒 Reset bloqueado durante a prova.');
          return;
        }
        const mod = this.getActiveModule();
        if (confirm(`Deseja apagar todo o progresso salvo do ${mod.code}?`)) {
          delete this.state.modules[mod.id];
          const phaseMods = this.getPhaseModules(this.activePhaseId);
          if (!this.isModuleUnlocked(this.activeModuleId)) {
            this.activeModuleId = phaseMods.length > 0 ? phaseMods[0].id : this.modules[0].id;
          }
          this.saveState();
          this.activeLabId = null;
          this.renderModuleSelector();
          this.renderView('dashboard');
          this.toast('Progresso do módulo resetado.');
        }
      });
    },

    renderPhaseSelector() {
      const container = document.getElementById('phase-selector-list');
      if (!container) return;
      container.innerHTML = '';

      this.phases.forEach(phase => {
        const mods = this.getPhaseModules(phase.id);
        const available = mods.length > 0;
        const isActive = phase.id === this.activePhaseId;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `phase-item-btn ${isActive ? 'active' : ''} ${available ? '' : 'coming-soon'}`;

        const codeSpan = document.createElement('span');
        codeSpan.className = 'phase-item-code';
        codeSpan.textContent = phase.code;

        const subSpan = document.createElement('span');
        subSpan.className = 'phase-item-sub';
        subSpan.textContent = available ? `${mods.length} módulo${mods.length > 1 ? 's' : ''}` : 'Em breve';

        btn.appendChild(codeSpan);
        btn.appendChild(subSpan);

        btn.addEventListener('click', () => {
          if (this.isExamLocked()) {
            this.toast('🔒 Troca de fase bloqueada durante a prova.');
            return;
          }
          if (!available) {
            this.toast(`${phase.code} marcada como Em breve. Consulte Planos & Fases.`);
            return;
          }
          if (this.activePhaseId === phase.id) return;
          this.activePhaseId = phase.id;
          this.activeModuleId = mods[0].id;
          this.activeLabId = null;
          this.saveState();
          this.renderPhaseSelector();
          this.renderModuleSelector();
          this.updateSidebarStats();
          this.renderView('dashboard');
        });

        container.appendChild(btn);
      });
    },

    renderModuleSelector() {
      const container = document.getElementById('module-selector-list');
      container.innerHTML = '';
      const phaseMods = this.getPhaseModules(this.activePhaseId);

      const labelEl = document.getElementById('sidebar-modules-label');
      if (labelEl) {
        const phase = this.getActivePhase();
        labelEl.textContent = `MÓDULOS • ${phase.code} (${phaseMods.length})`;
      }

      phaseMods.forEach(mod => {
        const unlocked = this.isModuleUnlocked(mod.id);
        const req = this.getUnlockRequirement(mod.id);
        const mState = this.getModuleState(mod.id);
        const passed = Boolean(mState.exam && mState.exam.submitted && mState.exam.score >= (mod.exam?.passingScore ?? 7.0));
        const scopeLabel = this.getModuleScopeLabel(mod);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `module-item-btn ${mod.id === this.activeModuleId ? 'active' : ''} ${unlocked ? '' : 'locked'}`;

        const codeSpan = document.createElement('span');
        codeSpan.className = 'module-item-code';
        codeSpan.textContent = `${unlocked ? (passed ? '✓ ' : '') : '🔒 '}${mod.code}${scopeLabel ? ' • ' + scopeLabel : ''}`;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'module-item-name';
        nameSpan.textContent = mod.shortTitle;

        btn.appendChild(codeSpan);
        btn.appendChild(nameSpan);

        if (!unlocked && req) {
          const lockNote = document.createElement('span');
          lockNote.className = 'module-lock-note';
          lockNote.textContent = `Prova ${req.prevMod.code} >= ${req.passingScore.toFixed(1)}`;
          btn.appendChild(lockNote);
        }

        btn.addEventListener('click', () => {
          if (this.isExamLocked()) {
            this.toast('🔒 Troca de módulo bloqueada durante a prova.');
            return;
          }
          if (!unlocked) {
            this.toast(`${mod.code} bloqueado. Tire nota >= ${req.passingScore.toFixed(1)} na Prova Final do ${req.prevMod.code}.`);
            return;
          }
          this.activeModuleId = mod.id;
          this.activeLabId = null;
          this.renderModuleSelector();
          this.updateSidebarStats();
          this.renderView('dashboard');
        });
        container.appendChild(btn);
      });
    },

    updateSidebarStats() {
      const mod = this.getActiveModule();
      if (!mod) return;
      const metrics = this.getModuleMetrics(mod);

      document.getElementById('nav-labs-progress').textContent = `${metrics.completedLabs}/${metrics.totalLabs}`;
      document.getElementById('nav-exam-badge').textContent =
        metrics.examScore !== null ? `${metrics.examScore.toFixed(1)}` : '—';
      document.getElementById('sidebar-module-grade').textContent = `${metrics.finalGrade.toFixed(1)} / 10`;
      document.getElementById('sidebar-progress-bar').style.width = `${metrics.progressPct}%`;
      document.getElementById('sidebar-progress-sub').textContent = `${metrics.progressPct}% concluído`;
    },

    setHeader(breadcrumb, title) {
      document.getElementById('topbar-breadcrumb').textContent = breadcrumb;
      document.getElementById('topbar-title').textContent = title;
    },

    renderView(view) {
      this.clearExamTimers();
      this.activeView = view;
      document.querySelectorAll('#main-nav .nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-view') === view);
      });

      const phase = this.getActivePhase();
      const mod = this.getActiveModule();
      const viewport = document.getElementById('content-viewport');
      viewport.innerHTML = '';
      window.scrollTo(0, 0);

      if (view === 'dashboard') {
        this.setHeader(`${phase.code} • ${mod.code} • Visão Geral`, mod.title);
        this.renderDashboard(viewport, mod);
      } else if (view === 'briefing') {
        this.setHeader(`${phase.code} • ${mod.code} • Base Técnica`, 'Base Técnica & Exemplos Visuais');
        this.renderBriefing(viewport, mod);
      } else if (view === 'labs') {
        if (this.activeLabId) {
          const lab = mod.labs.find(l => l.id === this.activeLabId);
          if (lab) {
            this.setHeader(`${phase.code} • ${mod.code} • Laboratório ${lab.code}`, lab.title);
            window.NetSecLabRenderers.renderLabWorkspace(viewport, mod, lab);
            return;
          }
        }
        this.setHeader(`${phase.code} • ${mod.code} • Laboratórios Práticos`, 'Bancada de Laboratórios Interativos');
        this.renderLabsCatalog(viewport, mod);
      } else if (view === 'exam') {
        this.setHeader(`${phase.code} • ${mod.code} • Avaliação Final`, `Prova Final — ${mod.shortTitle}`);
        this.renderExamView(viewport, mod);
      } else if (view === 'roadmap') {
        this.setHeader('Plataforma Modular • Planos de Estudo', 'Planos de Estudo por Fases e Módulos');
        this.renderRoadmap(viewport);
      }
    },

    renderDashboard(viewport, mod) {
      const metrics = this.getModuleMetrics(mod);
      const scopeLabel = this.getModuleScopeLabel(mod);

      const labRows = mod.labs.map(lab => {
        const ls = this.getLabState(mod.id, lab.id);
        const safeHints = clampInt(ls.hintsRevealed, 0, 10, 0);
        const safeBest = clampNum(ls.bestScore, 0, 10, 0);
        const diffClass = lab.difficulty === 'Básico' ? 'badge-basic' : lab.difficulty === 'Intermediário' ? 'badge-inter' : 'badge-adv';
        return `
          <tr>
            <td><strong>${this.escapeHtml(lab.code)}</strong></td>
            <td>${this.escapeHtml(lab.title)}</td>
            <td><span class="badge ${diffClass}">${this.escapeHtml(lab.difficulty)}</span></td>
            <td>${ls.completed ? '<span class="badge badge-basic">Concluído</span>' : '<span class="badge badge-muted">Pendente</span>'}</td>
            <td style="font-family:var(--font-mono)">${safeHints}/${lab.hints.length}</td>
            <td style="font-family:var(--font-mono);font-weight:700;color:${ls.completed ? 'var(--accent-emerald)' : 'var(--text-muted)'}">
              ${ls.completed ? safeBest.toFixed(1) : '—'}
            </td>
            <td>
              <button class="btn btn-secondary" style="padding:5px 10px;font-size:12px" data-open-lab="${this.escapeHtml(lab.id)}">
                ${ls.completed ? 'Revisar' : 'Abrir Lab'}
              </button>
            </td>
          </tr>
        `;
      }).join('');

      viewport.innerHTML = `
        <div class="grid-4">
          <div class="kpi-card">
            <div class="kpi-label">Laboratórios Concluídos</div>
            <div class="kpi-value" style="color:var(--accent-cyan)">${metrics.completedLabs}/${metrics.totalLabs}</div>
            <div class="kpi-desc">3 níveis de dificuldade</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Média nos Labs (40%)</div>
            <div class="kpi-value" style="color:var(--accent-blue)">${metrics.labsAvg.toFixed(1)}</div>
            <div class="kpi-desc">Escala 0.0 a 10.0</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Prova Final (60%)</div>
            <div class="kpi-value" style="color:${metrics.examScore !== null && metrics.examScore >= 7 ? 'var(--accent-emerald)' : 'var(--accent-amber)'}">
              ${metrics.examScore !== null ? metrics.examScore.toFixed(1) : '—'}
            </div>
            <div class="kpi-desc">${metrics.examScore !== null ? (metrics.examScore >= 7 ? 'Aprovado (>= 7.0)' : 'Reforço necessário') : 'Ainda não realizada'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Nota Final do Módulo</div>
            <div class="kpi-value" style="color:var(--accent-emerald)">${metrics.finalGrade.toFixed(1)}</div>
            <div class="kpi-desc">Mínimo para domínio: 7.0</div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:22px">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Escopo do ${this.escapeHtml(mod.code)}</div>
                <div class="card-subtitle">Foco Técnico: ${this.escapeHtml(scopeLabel)}</div>
              </div>
              <span class="badge badge-cyan">Verificado RFC/IEEE/NIST</span>
            </div>
            <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px">${this.escapeHtml(mod.description)}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn btn-primary" id="dash-go-labs">Iniciar Laboratórios</button>
              <button class="btn btn-secondary" id="dash-go-briefing">Estudar Base Técnica &amp; Visual</button>
              <button class="btn btn-emerald" id="dash-go-exam">Ir para Prova Final</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Regra Pedagógica (Zero Spoiler)</div>
                <div class="card-subtitle">Como o sistema avalia seus erros e dicas</div>
              </div>
            </div>
            <ul style="padding-left:18px;font-size:13px;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px">
              <li><strong>Erro não mostra resposta:</strong> o sistema indica quantos requisitos falharam e mantém o desafio aberto.</li>
              <li><strong>Dicas em 3 níveis:</strong> libere dicas progressivas (Nível 1, 2 e 3) quando travar.</li>
              <li><strong>Pontuação por autonomia:</strong> 0 dicas = <code>10.0</code> | 1 dica = <code>8.5</code> | 2 dicas = <code>7.0</code> | 3 dicas = <code>5.5</code>.</li>
              <li><strong>Precisão técnica:</strong> todos os conceitos seguem normas públicas (RFCs, IEEE 802, NIST, ISO/IEC e certificações de mercado).</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Boletim de Laboratórios</div>
              <div class="card-subtitle">Acompanhe seu desempenho prático por nível</div>
            </div>
          </div>
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Laboratório</th>
                  <th>Nível</th>
                  <th>Status</th>
                  <th>Dicas</th>
                  <th>Melhor Nota</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>${labRows}</tbody>
            </table>
          </div>
        </div>
      `;

      viewport.querySelector('#dash-go-labs').addEventListener('click', () => this.renderView('labs'));
      viewport.querySelector('#dash-go-briefing').addEventListener('click', () => this.renderView('briefing'));
      viewport.querySelector('#dash-go-exam').addEventListener('click', () => this.renderView('exam'));
      viewport.querySelectorAll('[data-open-lab]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.activeLabId = btn.getAttribute('data-open-lab');
          this.renderView('labs');
        });
      });
    },

    renderBriefing(viewport, mod) {
      const gloss = (v) => (window.LabSecGlossary && typeof window.LabSecGlossary.annotate === 'function')
        ? window.LabSecGlossary.annotate(v)
        : this.escapeHtml(v);

      const visuals = this.getVisuals(mod);
      const visualsHtml = visuals.map((v, vIdx) => {
        const hasHotspots = v.hotspots && typeof v.hotspots === 'object' && Object.keys(v.hotspots).length > 0;
        const hotspotKeys = hasHotspots ? Object.keys(v.hotspots) : [];
        return `
        <div class="card" style="margin-bottom:18px" data-visual-card="${vIdx}">
          <div class="card-header">
            <div>
              <div class="card-title">${gloss(v.title)}</div>
              <div class="card-subtitle">${gloss(v.subtitle)}</div>
            </div>
            <span class="badge badge-cyan">${this.escapeHtml(v.badge)}</span>
          </div>
          ${hasHotspots ? `
            <div class="visual-interact-hint">
              <span class="visual-hint-dot" aria-hidden="true"></span>
              <span>Diagrama interativo: clique em qualquer bloco do desenho (ou nos botões abaixo) para ver a explicação detalhada.</span>
            </div>
          ` : ''}
          <div class="visual-svg-frame">
            ${v.svg}
          </div>
          ${hasHotspots ? `
            <div class="visual-hotspot-pills" role="tablist" aria-label="Elementos do diagrama">
              ${hotspotKeys.map(key => `
                <button type="button" class="visual-pill-btn" data-hotspot-pill="${this.escapeHtml(key)}">
                  ${this.escapeHtml(v.hotspots[key].label)}
                </button>
              `).join('')}
            </div>
            <div class="visual-inspector-panel" data-visual-inspector aria-live="polite"></div>
          ` : ''}
        </div>
      `;
      }).join('');

      const sectionsHtml = (mod.studySections || []).map(sec => `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header">
            <div>
              <div class="card-title">${gloss(sec.title)}</div>
              <div class="card-subtitle">${gloss(sec.source)}</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">
            ${sec.cards.map(c => `
              <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:14px">
                <div style="font-size:13.5px;font-weight:700;color:var(--accent-cyan);margin-bottom:6px">${gloss(c.heading)}</div>
                <p style="font-size:13px;color:var(--text-secondary)">${gloss(c.body)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');

      const topInteractiveHtml = mod.osiReference
        ? `
        <div class="card" style="margin-bottom:18px">
          <div class="card-header">
            <div>
              <div class="card-title">${gloss('Inspetor Interativo: Modelo OSI (7) vs. TCP/IP (4)')}</div>
              <div class="card-subtitle">${gloss('Clique em qualquer camada para inspecionar função, PDU, protocolos e dispositivos reais')}</div>
            </div>
            <span class="badge badge-cyan">ISO/IEC 7498-1 &amp; RFC 1122</span>
          </div>
          <div class="osi-stack-interactive">
            <div id="osi-stack-list"></div>
            <div class="card" id="osi-detail-box" style="background:var(--bg-surface)"></div>
          </div>
        </div>`
        : mod.interactiveInspector
          ? `
        <div class="card" style="margin-bottom:18px">
          <div class="card-header">
            <div>
              <div class="card-title">${gloss(mod.interactiveInspector.title)}</div>
              <div class="card-subtitle">${gloss(mod.interactiveInspector.subtitle)}</div>
            </div>
            <span class="badge badge-cyan">${this.escapeHtml(mod.interactiveInspector.badge)}</span>
          </div>
          <div class="osi-stack-interactive">
            <div id="osi-stack-list"></div>
            <div class="card" id="osi-detail-box" style="background:var(--bg-surface)"></div>
          </div>
        </div>`
          : '';

      const glossaryTipHtml = `
        <div class="glossary-banner">
          <span class="glossary-banner-dot" aria-hidden="true"></span>
          <span>Glossário Interativo ativo: passe o mouse (ou toque) nos termos com <span class="glossary-sample">sublinhado pontilhado</span> para ver a explicação rápida.</span>
        </div>
      `;

      viewport.innerHTML = `
        ${glossaryTipHtml}
        ${topInteractiveHtml}
        ${visualsHtml}
        ${sectionsHtml}
      `;

      // Bind interactive visual diagram hotspots
      visuals.forEach((v, vIdx) => {
        if (!v.hotspots || typeof v.hotspots !== 'object') return;
        const card = viewport.querySelector(`[data-visual-card="${vIdx}"]`);
        if (!card) return;
        const inspector = card.querySelector('[data-visual-inspector]');
        if (!inspector) return;

        const keys = Object.keys(v.hotspots);
        if (keys.length === 0) return;

        const selectHotspot = (key) => {
          const item = v.hotspots[key];
          if (!item) return;

          card.querySelectorAll('.visual-hotspot').forEach(el => {
            el.classList.toggle('active', el.getAttribute('data-inspect') === key);
          });
          card.querySelectorAll('[data-hotspot-pill]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-hotspot-pill') === key);
          });

          inspector.innerHTML = `
            <div class="visual-inspector-head">
              <div class="visual-inspector-title">${this.escapeHtml(item.title)}</div>
              <span class="badge badge-basic">${this.escapeHtml(item.layer)}</span>
            </div>
            <div class="visual-inspector-grid">
              <div class="visual-inspector-box">
                <div class="visual-inspector-k">O QUE ACONTECE AQUI</div>
                <div class="visual-inspector-v">${gloss(item.what)}</div>
              </div>
              <div class="visual-inspector-box visual-inspector-tip">
                <div class="visual-inspector-k">PONTO DE ATENÇÃO</div>
                <div class="visual-inspector-v">${gloss(item.tip)}</div>
              </div>
            </div>
          `;
        };

        card.querySelectorAll('.visual-hotspot[data-inspect]').forEach(el => {
          const key = el.getAttribute('data-inspect');
          el.addEventListener('click', () => selectHotspot(key));
          el.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              selectHotspot(key);
            }
          });
        });

        card.querySelectorAll('[data-hotspot-pill]').forEach(btn => {
          btn.addEventListener('click', () => selectHotspot(btn.getAttribute('data-hotspot-pill')));
        });

        selectHotspot(v.defaultHotspot && v.hotspots[v.defaultHotspot] ? v.defaultHotspot : keys[0]);
      });

      const osiList = viewport.querySelector('#osi-stack-list');
      const osiDetail = viewport.querySelector('#osi-detail-box');

      if (mod.osiReference && osiList && osiDetail) {
        const showLayer = (idx) => {
          const layer = mod.osiReference[idx];
          osiList.querySelectorAll('.osi-layer-row').forEach((el, i) => {
            el.classList.toggle('active', i === idx);
          });
          osiDetail.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="badge badge-cyan">Camada ${this.escapeHtml(layer.num)} OSI</span>
              <span class="badge badge-muted">TCP/IP: ${this.escapeHtml(layer.tcpip)}</span>
            </div>
            <h3 style="font-size:18px;margin-bottom:8px">${gloss(layer.name)}</h3>
            <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px">${gloss(layer.summary)}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px">
              <div style="background:var(--bg-canvas);padding:10px;border-radius:6px;border:1px solid var(--border-subtle)">
                <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:10.5px">${gloss('PDU DA CAMADA')}</div>
                <div style="font-weight:700;color:var(--accent-emerald);margin-top:3px">${gloss(layer.pdu)}</div>
              </div>
              <div style="background:var(--bg-canvas);padding:10px;border-radius:6px;border:1px solid var(--border-subtle)">
                <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:10.5px">ENDEREÇAMENTO</div>
                <div style="font-weight:700;color:var(--accent-amber);margin-top:3px">${gloss(layer.addressing)}</div>
              </div>
              <div style="background:var(--bg-canvas);padding:10px;border-radius:6px;border:1px solid var(--border-subtle)">
                <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:10.5px">PROTOCOLOS / PADRÕES</div>
                <div style="color:var(--text-primary);margin-top:3px">${gloss(layer.protocols)}</div>
              </div>
              <div style="background:var(--bg-canvas);padding:10px;border-radius:6px;border:1px solid var(--border-subtle)">
                <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:10.5px">DISPOSITIVOS / HARDWARE</div>
                <div style="color:var(--text-primary);margin-top:3px">${gloss(layer.devices)}</div>
              </div>
            </div>
          `;
        };

        mod.osiReference.forEach((layer, idx) => {
          const row = document.createElement('div');
          row.className = 'osi-layer-row';
          row.innerHTML = `
            <span style="font-family:var(--font-mono);font-weight:700;color:var(--accent-cyan)">L${this.escapeHtml(layer.num)}</span>
            <strong>${this.escapeHtml(layer.name)}</strong>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);text-align:right">${this.escapeHtml(layer.tcpip)}</span>
          `;
          row.addEventListener('click', () => showLayer(idx));
          osiList.appendChild(row);
        });
        showLayer(0);
      } else if (mod.interactiveInspector && osiList && osiDetail) {
        const items = mod.interactiveInspector.items;
        const showItem = (idx) => {
          const it = items[idx];
          osiList.querySelectorAll('.osi-layer-row').forEach((el, i) => {
            el.classList.toggle('active', i === idx);
          });
          osiDetail.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="badge badge-cyan">${this.escapeHtml(it.code)}</span>
              <span class="badge badge-muted">${this.escapeHtml(it.tag)}</span>
            </div>
            <h3 style="font-size:17px;margin-bottom:8px">${gloss(it.title)}</h3>
            <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px">${gloss(it.summary)}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px">
              ${it.specs.map(s => `
                <div style="background:var(--bg-canvas);padding:10px;border-radius:6px;border:1px solid var(--border-subtle)">
                  <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:10.5px">${gloss(s.k)}</div>
                  <div style="font-weight:600;color:var(--text-primary);margin-top:3px">${gloss(s.v)}</div>
                </div>
              `).join('')}
            </div>
          `;
        };

        items.forEach((it, idx) => {
          const row = document.createElement('div');
          row.className = 'osi-layer-row';
          row.innerHTML = `
            <span style="font-family:var(--font-mono);font-weight:700;color:var(--accent-cyan);font-size:12px">${this.escapeHtml(it.code)}</span>
            <strong>${this.escapeHtml(it.title)}</strong>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);text-align:right">${this.escapeHtml(it.tag)}</span>
          `;
          row.addEventListener('click', () => showItem(idx));
          osiList.appendChild(row);
        });
        showItem(0);
      }
    },

    renderLabsCatalog(viewport, mod) {
      const filters = ['all', 'Básico', 'Intermediário', 'Avançado'];
      const filtered = this.activeLabFilter === 'all'
        ? mod.labs
        : mod.labs.filter(l => l.difficulty === this.activeLabFilter);

      const typeNames = {
        'cable-connect': 'Conexão Física & Topologia',
        'layer-match': 'Patch Panel (Ligações)',
        'packet-builder': 'Encapsulamento TCP/IP',
        'troubleshoot': 'Diagnóstico de Incidentes',
        'config-matrix': 'Cálculo & Configuração Real',
        'rule-builder': 'Simulador ACL / Firewall'
      };

      viewport.innerHTML = `
        <div class="lab-toolbar" style="margin-bottom:18px">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${filters.map(f => `
              <button class="btn ${this.activeLabFilter === f ? 'btn-primary' : 'btn-secondary'}" data-filter="${this.escapeHtml(f)}" style="padding:7px 13px;font-size:12.5px">
                ${f === 'all' ? 'Todos os Níveis' : this.escapeHtml(f)}
              </button>
            `).join('')}
          </div>
          <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted)">
            Clique em um laboratório para abrir a bancada prática
          </div>
        </div>

        <div class="lab-list-grid">
          ${filtered.map(lab => {
            const ls = this.getLabState(mod.id, lab.id);
            const safeBest = clampNum(ls.bestScore, 0, 10, 0);
            const diffClass = lab.difficulty === 'Básico' ? 'badge-basic' : lab.difficulty === 'Intermediário' ? 'badge-inter' : 'badge-adv';
            return `
              <div class="lab-card ${ls.completed ? 'completed' : ''}">
                <div class="lab-card-top">
                  <span class="badge ${diffClass}">${this.escapeHtml(lab.difficulty)}</span>
                  <span class="badge badge-cyan">${this.escapeHtml(typeNames[lab.type] || lab.type)}</span>
                </div>
                <div class="lab-card-title">${this.escapeHtml(lab.code)} — ${this.escapeHtml(lab.title)}</div>
                <div class="lab-card-desc">${this.escapeHtml(lab.summary)}</div>
                <div class="lab-card-meta">
                  <span>Foco: ${this.escapeHtml(lab.source)}</span>
                  <span style="color:${ls.completed ? 'var(--accent-emerald)' : 'var(--text-muted)'}">
                    ${ls.completed ? `Nota: ${safeBest.toFixed(1)}/10` : 'Não concluído'}
                  </span>
                </div>
                <button class="btn ${ls.completed ? 'btn-secondary' : 'btn-primary'}" data-start-lab="${this.escapeHtml(lab.id)}">
                  ${ls.completed ? 'Abrir Novamente' : 'Iniciar Laboratório'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;

      viewport.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.activeLabFilter = btn.getAttribute('data-filter');
          this.renderLabsCatalog(viewport, mod);
        });
      });

      viewport.querySelectorAll('[data-start-lab]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.activeLabId = btn.getAttribute('data-start-lab');
          this.renderView('labs');
        });
      });
    },

    renderExamView(viewport, mod) {
      this.clearExamTimers();
      const mState = this.getModuleState(mod.id);
      const exam = mState.exam;
      const variants = this.getExamVariants(mod);
      const passingScore = mod.exam?.passingScore ?? 7.0;

      // Auto-finalize immediately if an active attempt already expired while user was away
      if (exam.started && !exam.submitted && exam.expiresAt && Date.now() >= exam.expiresAt) {
        this.finalizeExam(mod, exam, true);
        this.renderModuleSelector();
      }

      if (!exam.started && !exam.submitted) {
        const sampleCount = variants[0] ? variants[0].length : 0;
        viewport.innerHTML = `
          <div class="card" style="max-width:760px;margin:0 auto">
            <div class="card-header">
              <div>
                <div class="card-title">Prova Final — ${this.escapeHtml(mod.code)}: ${this.escapeHtml(mod.shortTitle)}</div>
                <div class="card-subtitle">${sampleCount} questões objetivas • Avaliação Técnica</div>
              </div>
              <span class="badge badge-adv">15 Minutos • Sem Dicas</span>
            </div>
            <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px">
              Esta avaliação valida seu domínio prático e conceitual em <strong>${this.escapeHtml(mod.title)}</strong>, segundo padrões técnicos oficiais de mercado.
            </p>
            <ul style="padding-left:20px;font-size:13.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px;margin-bottom:20px">
              <li><strong>Tempo de prova:</strong> <code>15 minutos</code> corridos exibidos no topo da tela, com correção automática ao zerar.</li>
              <li><strong>Bloqueio de navegação:</strong> durante a prova, o acesso às outras abas fica bloqueado. Se você sair ou recarregar a página, a tentativa zera o tempo e apaga todas as respostas.</li>
              <li><strong>Critério de aprovação:</strong> nota mínima <code>${passingScore.toFixed(1)} / 10.0</code> (peso de <code>60%</code> na nota final do módulo).</li>
              <li><strong>Regra de nova tentativa:</strong> caso não atinja a média, uma nova tentativa é liberada após <code>15 minutos</code> de espera.</li>
              <li><strong>Recomendação:</strong> conclua os ${mod.labs.length} laboratórios práticos antes de iniciar.</li>
            </ul>
            <div style="display:flex;gap:12px">
              <button class="btn btn-emerald" id="btn-start-exam">Iniciar Prova (15:00)</button>
              <button class="btn btn-secondary" id="btn-back-labs">Voltar aos Laboratórios</button>
            </div>
          </div>
        `;
        viewport.querySelector('#btn-start-exam').addEventListener('click', () => {
          this.startNewExamAttempt(mod, exam);
          this.renderExamView(viewport, mod);
        });
        viewport.querySelector('#btn-back-labs').addEventListener('click', () => this.renderView('labs'));
        return;
      }

      const questions = this.getOrderedExamQuestions(mod, exam);
      const variantLabel = variants.length > 1 ? `Prova ${String.fromCharCode(65 + clampInt(exam.variantIndex, 0, 25, 0))}` : 'Prova Única';

      if (exam.submitted) {
        const safeScore = clampNum(exam.score, 0, 10, 0);
        const safeCorrect = clampInt(exam.correctCount, 0, questions.length, 0);
        const passed = safeScore >= passingScore;
        const nextMod = this.getNextModule(mod.id);
        const phaseMods = this.getPhaseModules(mod.phaseId);
        const cooldownLeftMs = !passed && exam.retryAvailableAt ? Math.max(0, exam.retryAvailableAt - Date.now()) : 0;
        const inCooldown = cooldownLeftMs > 0;

        const topicStats = {};
        questions.forEach(q => {
          if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, ok: 0 };
          topicStats[q.topic].total += 1;
          if (exam.answers[q.id] === q.correctIndex) topicStats[q.topic].ok += 1;
        });

        const letters = ['A', 'B', 'C', 'D'];
        const timeoutBannerHtml = exam.timedOut
          ? `<div class="exam-timeout-banner">⏱ O tempo de 15 minutos encerrou e a prova foi corrigida automaticamente com as respostas marcadas.</div>`
          : '';

        const unlockBannerHtml = nextMod
          ? passed
            ? `<div style="margin-bottom:16px;padding:12px 14px;border-radius:8px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.45);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                 <div style="font-size:13.5px;color:#a7f3d0"><strong>🔓 ${this.escapeHtml(nextMod.code)} desbloqueado!</strong> Você atingiu a nota de corte (${passingScore.toFixed(1)}) e liberou <strong>${this.escapeHtml(nextMod.shortTitle)}</strong>.</div>
                 <button class="btn btn-primary" id="btn-go-next-mod">Avançar para ${this.escapeHtml(nextMod.code)} →</button>
               </div>`
            : `<div style="margin-bottom:16px;padding:12px 14px;border-radius:8px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.4);font-size:13px;color:#fecaca">
                 <strong>🔒 ${this.escapeHtml(nextMod.code)} permanece bloqueado.</strong> Atinga pelo menos <strong>${passingScore.toFixed(1)} / 10.0</strong> para desbloquear o próximo módulo. Revise a Base Técnica enquanto aguarda a próxima tentativa.
               </div>`
          : passed
            ? `<div style="margin-bottom:16px;padding:12px 14px;border-radius:8px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.45);font-size:13.5px;color:#a7f3d0">
                 <strong>🏆 Fase concluída!</strong> Você concluiu todos os ${phaseMods.length} módulos desta fase com aprovação na prova final.
               </div>`
            : '';

        viewport.innerHTML = `
          <div class="card" style="margin-bottom:20px;border-color:${passed ? 'var(--accent-emerald)' : 'var(--accent-rose)'}">
            <div class="card-header">
              <div>
                <div class="card-title">Resultado da Prova Final</div>
                <div class="card-subtitle">${safeCorrect} de ${questions.length} questões corretas • Nota de corte: ${passingScore.toFixed(1)}</div>
              </div>
              <span class="badge ${passed ? 'badge-basic' : 'badge-adv'}">${passed ? 'APROVADO' : 'REVISAR BASE'}</span>
            </div>
            ${timeoutBannerHtml}
            <div style="display:flex;align-items:baseline;gap:14px;margin-bottom:16px">
              <div style="font-size:40px;font-weight:800;font-family:var(--font-mono);color:${passed ? 'var(--accent-emerald)' : 'var(--accent-rose)'}">
                ${safeScore.toFixed(1)} <span style="font-size:18px;color:var(--text-muted)">/ 10.0</span>
              </div>
            </div>
            ${unlockBannerHtml}
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:16px">
              ${Object.entries(topicStats).map(([topic, st]) => `
                <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:10px 12px">
                  <div style="font-size:11px;font-family:var(--font-mono);color:var(--text-muted)">${this.escapeHtml(topic)}</div>
                  <div style="font-size:16px;font-weight:700;font-family:var(--font-mono);margin-top:4px;color:${st.ok === st.total ? 'var(--accent-emerald)' : 'var(--accent-amber)'}">
                    ${st.ok}/${st.total} (${Math.round((st.ok / st.total) * 100)}%)
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="exam-retake-bar">
              <button class="btn ${inCooldown ? 'btn-secondary' : 'btn-primary'}" id="btn-retake-exam" ${inCooldown ? 'disabled' : ''}>
                ${inCooldown ? `Aguarde ${formatCountdown(cooldownLeftMs)} para refazer` : 'Refazer Prova'}
              </button>
              ${inCooldown ? `<span class="exam-cooldown-note" id="exam-cooldown-note">Tempo de revisão obrigatório de 15 minutos após reprovação.</span>` : ''}
            </div>
          </div>

          <h3 style="margin-bottom:14px;font-size:16px">Revisão Técnica Detalhada</h3>
          ${questions.map((q, idx) => {
            const userAns = exam.answers[q.id];
            const isOk = userAns === q.correctIndex;
            const optOrder = this.getQuestionOptionOrder(exam, q);
            return `
              <div class="exam-question-card" style="border-color:${isOk ? 'rgba(16,185,129,0.45)' : 'rgba(244,63,94,0.45)'}">
                <div class="exam-q-meta">
                  <span>QUESTÃO ${idx + 1} • ${this.escapeHtml(q.topic)}</span>
                  <span class="badge ${isOk ? 'badge-basic' : 'badge-adv'}">${isOk ? 'Correta' : 'Incorreta'}</span>
                </div>
                <div class="exam-q-text">${this.escapeHtml(q.question)}</div>
                <div class="exam-options">
                  ${optOrder.map((origIdx, displayIdx) => {
                    let cls = '';
                    if (origIdx === q.correctIndex) cls = 'correct';
                    else if (origIdx === userAns && !isOk) cls = 'wrong';
                    return `
                      <div class="exam-option ${cls}" style="cursor:default">
                        <span class="exam-opt-letter">${letters[displayIdx]}</span>
                        <span>${this.escapeHtml(q.options[origIdx])}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div class="exam-explanation">
                  <strong>Justificativa Técnica (${this.escapeHtml(q.reference)}):</strong> ${this.escapeHtml(q.explanation)}
                </div>
              </div>
            `;
          }).join('')}
        `;

        const nextBtn = viewport.querySelector('#btn-go-next-mod');
        if (nextBtn && nextMod) {
          nextBtn.addEventListener('click', () => {
            this.activeModuleId = nextMod.id;
            this.activeLabId = null;
            this.renderModuleSelector();
            this.updateSidebarStats();
            this.renderView('dashboard');
          });
        }

        const retakeBtn = viewport.querySelector('#btn-retake-exam');
        if (inCooldown) {
          this.activeExamInterval = setInterval(() => {
            const left = exam.retryAvailableAt ? Math.max(0, exam.retryAvailableAt - Date.now()) : 0;
            if (left <= 0) {
              this.clearExamTimers();
              retakeBtn.disabled = false;
              retakeBtn.classList.remove('btn-secondary');
              retakeBtn.classList.add('btn-primary');
              retakeBtn.textContent = 'Refazer Prova';
              const note = viewport.querySelector('#exam-cooldown-note');
              if (note) note.textContent = 'Nova tentativa liberada!';
            } else {
              retakeBtn.textContent = `Aguarde ${formatCountdown(left)} para refazer`;
            }
          }, 1000);
        }

        retakeBtn.addEventListener('click', () => {
          if (exam.retryAvailableAt && Date.now() < exam.retryAvailableAt) {
            this.toast(`Aguarde ${formatCountdown(exam.retryAvailableAt - Date.now())} para iniciar nova tentativa.`);
            return;
          }
          this.startNewExamAttempt(mod, exam);
          this.renderModuleSelector();
          this.renderExamView(viewport, mod);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        return;
      }

      // Active exam rendering with 15-minute live countdown
      if (!exam.expiresAt) {
        exam.startedAt = Date.now();
        exam.expiresAt = exam.startedAt + EXAM_DURATION_MS;
        this.saveState();
      }

      const answeredCount = Object.keys(exam.answers).length;
      const letters = ['A', 'B', 'C', 'D'];
      const initialLeftMs = Math.max(0, exam.expiresAt - Date.now());

      viewport.innerHTML = `
        <div class="lab-toolbar exam-sticky-bar" style="margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <span class="badge badge-adv">🔒 Modo Prova</span>
            <div style="font-family:var(--font-mono);font-size:13px">
              Respondidas: <strong class="exam-answered-count" id="exam-answered-count" style="color:var(--accent-cyan)">${answeredCount}</strong> / ${questions.length}
            </div>
            <div class="exam-timer-chip" id="exam-timer-chip" aria-live="polite">
              <span>⏱ Tempo restante:</span>
              <strong id="exam-timer-val">${formatCountdown(initialLeftMs)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-danger" id="btn-cancel-exam" data-exam-action="cancel">Sair e Cancelar Prova</button>
            <button class="btn btn-emerald" id="btn-submit-exam" data-exam-action="submit">Finalizar e Corrigir Prova</button>
          </div>
        </div>

        <div id="exam-questions-container">
          ${questions.map((q, idx) => {
            const optOrder = this.getQuestionOptionOrder(exam, q);
            return `
              <div class="exam-question-card">
                <div class="exam-q-meta">
                  <span>QUESTÃO ${idx + 1} DE ${questions.length}</span>
                  <span>${this.escapeHtml(q.topic)}</span>
                </div>
                <div class="exam-q-text">${this.escapeHtml(q.question)}</div>
                <div class="exam-options">
                  ${optOrder.map((origIdx, displayIdx) => `
                    <button class="exam-option ${exam.answers[q.id] === origIdx ? 'selected' : ''}" data-qid="${this.escapeHtml(q.id)}" data-oi="${origIdx}">
                      <span class="exam-opt-letter">${letters[displayIdx]}</span>
                      <span>${this.escapeHtml(q.options[origIdx])}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="lab-toolbar" style="margin-top:20px">
          <div style="font-family:var(--font-mono);font-size:13px">
            Respondidas: <strong class="exam-answered-count" id="exam-answered-count-bottom" style="color:var(--accent-cyan)">${answeredCount}</strong> / ${questions.length}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-danger" id="btn-cancel-exam-bottom" data-exam-action="cancel">Sair e Cancelar Prova</button>
            <button class="btn btn-emerald" id="btn-submit-exam-bottom" data-exam-action="submit">Finalizar e Corrigir Prova</button>
          </div>
        </div>
      `;

      const timerValEl = viewport.querySelector('#exam-timer-val');
      const timerChipEl = viewport.querySelector('#exam-timer-chip');

      const updateTimerUi = () => {
        const left = Math.max(0, exam.expiresAt - Date.now());
        if (timerValEl) timerValEl.textContent = formatCountdown(left);
        if (timerChipEl) {
          timerChipEl.classList.toggle('timer-warn', left <= 3 * 60 * 1000 && left > 60 * 1000);
          timerChipEl.classList.toggle('timer-danger', left <= 60 * 1000);
        }
        if (left <= 0) {
          this.finalizeExam(mod, exam, true);
          this.renderModuleSelector();
          this.renderExamView(viewport, mod);
          this.toast('Tempo de 15 minutos esgotado! Prova corrigida automaticamente.');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      updateTimerUi();
      this.activeExamInterval = setInterval(updateTimerUi, 1000);

      viewport.querySelectorAll('.exam-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-qid');
          const oi = parseInt(btn.getAttribute('data-oi'), 10);
          exam.answers[qid] = oi;
          this.saveState();
          btn.parentElement.querySelectorAll('.exam-option').forEach(el => el.classList.remove('selected'));
          btn.classList.add('selected');
          const count = Object.keys(exam.answers).length;
          viewport.querySelectorAll('.exam-answered-count').forEach(el => {
            el.textContent = count;
          });
        });
      });

      const handleCancelExam = () => {
        if (!confirm('Atenção: sair agora cancela a prova, apaga todas as respostas marcadas e zera o tempo de 15 minutos. Deseja realmente sair?')) {
          return;
        }
        this.abortExamAttempt(mod, exam);
        this.renderExamView(viewport, mod);
        this.toast('Prova cancelada. Tempo zerado e respostas descartadas.');
      };

      const handleSubmitExam = () => {
        const missing = questions.length - Object.keys(exam.answers).length;
        if (missing > 0) {
          if (!confirm(`Ainda faltam ${missing} questão(ões) sem resposta. Deseja finalizar mesmo assim?`)) {
            return;
          }
        }
        this.finalizeExam(mod, exam, false);
        this.renderModuleSelector();
        this.renderExamView(viewport, mod);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      viewport.querySelectorAll('[data-exam-action="cancel"]').forEach(btn => {
        btn.addEventListener('click', handleCancelExam);
      });

      viewport.querySelectorAll('[data-exam-action="submit"]').forEach(btn => {
        btn.addEventListener('click', handleSubmitExam);
      });
    },

    renderRoadmap(viewport) {
      let totalLabsAll = 0;
      let doneLabsAll = 0;
      let examsDone = 0;
      let sumGrades = 0;
      let unlockedCount = 0;

      this.modules.forEach(mod => {
        const met = this.getModuleMetrics(mod);
        if (this.isModuleUnlocked(mod.id)) unlockedCount += 1;
        totalLabsAll += met.totalLabs;
        doneLabsAll += met.completedLabs;
        if (met.examScore !== null) examsDone += 1;
        sumGrades += met.finalGrade;
      });

      const globalAvg = this.modules.length > 0 ? sumGrades / this.modules.length : 0;

      const phasesHtml = this.phases.map(phase => {
        const phaseMods = this.getPhaseModules(phase.id);
        const available = phaseMods.length > 0;

        if (!available) {
          return `
            <div class="card phase-roadmap-block phase-coming-soon">
              <div class="card-header" style="margin-bottom:6px">
                <div>
                  <div class="card-title">${this.escapeHtml(phase.code)} — ${this.escapeHtml(phase.title)}</div>
                  <div class="card-subtitle">${this.escapeHtml(phase.description || '')}</div>
                </div>
                <span class="badge badge-muted">Em breve</span>
              </div>
            </div>
          `;
        }

        const modItemsHtml = phaseMods.map(mod => {
          const met = this.getModuleMetrics(mod);
          const unlocked = this.isModuleUnlocked(mod.id);
          const req = this.getUnlockRequirement(mod.id);
          const isCurrent = mod.id === this.activeModuleId;
          const scopeLabel = this.getModuleScopeLabel(mod);
          return `
            <div class="roadmap-item ${isCurrent ? 'active-mod' : ''} ${unlocked ? '' : 'locked-mod'}">
              <div>
                <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:${unlocked ? 'var(--accent-cyan)' : 'var(--text-muted)'}">${unlocked ? '' : '🔒 '}${this.escapeHtml(mod.code)}</div>
                <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);margin-top:3px">${this.escapeHtml(scopeLabel)}</div>
              </div>
              <div>
                <div style="font-size:15px;font-weight:700;margin-bottom:4px">${this.escapeHtml(mod.title)}</div>
                <div style="font-size:12.5px;color:var(--text-secondary)">
                  ${unlocked
                    ? `Labs: <strong>${met.completedLabs}/${met.totalLabs}</strong> • Prova: <strong>${met.examScore !== null ? met.examScore.toFixed(1) : '—'}</strong> • Nota Final: <strong style="color:var(--accent-emerald)">${met.finalGrade.toFixed(1)}/10</strong>`
                    : `<span style="color:#f87171">Bloqueado — obtenha nota mínima ${req.passingScore.toFixed(1)} na Prova Final do ${this.escapeHtml(req.prevMod.code)} para liberar.</span>`}
                </div>
              </div>
              <div style="text-align:right">
                ${unlocked
                  ? `<button class="btn ${isCurrent ? 'btn-primary' : 'btn-secondary'}" style="padding:7px 12px;font-size:12px" data-switch-phase="${this.escapeHtml(phase.id)}" data-switch-mod="${this.escapeHtml(mod.id)}">
                      ${isCurrent ? 'Módulo Atual' : 'Abrir Módulo'}
                     </button>`
                  : `<span class="badge badge-adv">🔒 Bloqueado</span>`}
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="card phase-roadmap-block" style="margin-bottom:20px">
            <div class="card-header">
              <div>
                <div class="card-title">${this.escapeHtml(phase.code)} — ${this.escapeHtml(phase.title)}</div>
                <div class="card-subtitle">${this.escapeHtml(phase.description || '')}</div>
              </div>
              <span class="badge badge-cyan">${phaseMods.length} Módulos Ativos</span>
            </div>
            <div class="roadmap-list">
              ${modItemsHtml}
            </div>
          </div>
        `;
      }).join('');

      viewport.innerHTML = `
        <div class="grid-4">
          <div class="kpi-card">
            <div class="kpi-label">Módulos Liberados</div>
            <div class="kpi-value" style="color:var(--accent-cyan)">${unlockedCount}/${this.modules.length}</div>
            <div class="kpi-desc">Libera com nota >= 7.0 na prova</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Labs Concluídos (Geral)</div>
            <div class="kpi-value" style="color:var(--accent-blue)">${doneLabsAll}/${totalLabsAll}</div>
            <div class="kpi-desc">Progressão Básico → Avançado</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Provas Finalizadas</div>
            <div class="kpi-value" style="color:var(--accent-amber)">${examsDone}/${this.modules.length}</div>
            <div class="kpi-desc">Nota de corte: 7.0 / 10.0</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Média Geral Ativa</div>
            <div class="kpi-value" style="color:var(--accent-emerald)">${globalAvg.toFixed(1)}</div>
            <div class="kpi-desc">Escala 0.0 a 10.0</div>
          </div>
        </div>

        <div class="card" style="margin-bottom:18px">
          <div class="card-title" style="margin-bottom:6px">Arquitetura Modular por Fases e Planos de Estudo</div>
          <p style="font-size:13.5px;color:var(--text-secondary)">
            Cada fase funciona como um plano de estudos independente. Dentro de uma fase, cada módulo subsequente é desbloqueado ao atingir nota mínima <code>7.0</code> na Prova Final do módulo anterior.
          </p>
        </div>

        ${phasesHtml}
      `;

      viewport.querySelectorAll('[data-switch-mod]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-switch-mod');
          const targetPhase = btn.getAttribute('data-switch-phase');
          if (!this.isModuleUnlocked(targetId)) return;
          if (targetPhase && this.isPhaseAvailable(targetPhase)) {
            this.activePhaseId = targetPhase;
          }
          this.activeModuleId = targetId;
          this.activeLabId = null;
          this.saveState();
          this.renderPhaseSelector();
          this.renderModuleSelector();
          this.updateSidebarStats();
          this.renderView('dashboard');
        });
      });
    }
  };

  window.NetSecPlatform = NetSecPlatform;
})();
