/* =========================================================
   TYPECODE — ASOSIY DASTUR MANTIQI (app.js)
   ========================================================= */

(() => {
  const STORAGE_KEY = "typecode_state_v1";

  const DEFAULT_STATE = {
    userName: "",
    xp: 0,
    bestWpm: 0,
    unlockedBase: 1,
    unlockedCpp: 41,
    completed: {}, // { [lessonId]: { stars, wpm, acc } }
    history: [],   // [{ lessonId, title, wpm, acc, date }]
    weakKeys: {},  // { [char]: count }
    settings: {
      sound: true,
      hands: true,
      keyboard: true,
      unlockAll: false
    }
  };

  // QWERTY klaviatura qatorlari
  const KB_ROWS = [
    [
      { code: "`", main: "`", shift: "~", finger: "l-pinky" },
      { code: "1", main: "1", shift: "!", finger: "l-pinky" },
      { code: "2", main: "2", shift: "@", finger: "l-ring" },
      { code: "3", main: "3", shift: "#", finger: "l-middle" },
      { code: "4", main: "4", shift: "$", finger: "l-index" },
      { code: "5", main: "5", shift: "%", finger: "l-index" },
      { code: "6", main: "6", shift: "^", finger: "r-index" },
      { code: "7", main: "7", shift: "&", finger: "r-index" },
      { code: "8", main: "8", shift: "*", finger: "r-middle" },
      { code: "9", main: "9", shift: "(", finger: "r-ring" },
      { code: "0", main: "0", shift: ")", finger: "r-pinky" },
      { code: "-", main: "-", shift: "_", finger: "r-pinky" },
      { code: "=", main: "=", shift: "+", finger: "r-pinky" },
      { code: "Backspace", label: "⌫", cls: "vk-w-2", finger: "r-pinky" }
    ],
    [
      { code: "Tab", label: "Tab", cls: "vk-w-15", finger: "l-pinky" },
      { code: "q", main: "q", shift: "Q", finger: "l-pinky" },
      { code: "w", main: "w", shift: "W", finger: "l-ring" },
      { code: "e", main: "e", shift: "E", finger: "l-middle" },
      { code: "r", main: "r", shift: "R", finger: "l-index" },
      { code: "t", main: "t", shift: "T", finger: "l-index" },
      { code: "y", main: "y", shift: "Y", finger: "r-index" },
      { code: "u", main: "u", shift: "U", finger: "r-index" },
      { code: "i", main: "i", shift: "I", finger: "r-middle" },
      { code: "o", main: "o", shift: "O", finger: "r-ring" },
      { code: "p", main: "p", shift: "P", finger: "r-pinky" },
      { code: "[", main: "[", shift: "{", finger: "r-pinky" },
      { code: "]", main: "]", shift: "}", finger: "r-pinky" },
      { code: "\\", main: "\\", shift: "|", cls: "vk-w-15", finger: "r-pinky" }
    ],
    [
      { code: "CapsLock", label: "Caps", cls: "vk-w-18", finger: "l-pinky" },
      { code: "a", main: "a", shift: "A", finger: "l-pinky" },
      { code: "s", main: "s", shift: "S", finger: "l-ring" },
      { code: "d", main: "d", shift: "D", finger: "l-middle" },
      { code: "f", main: "f", shift: "F", finger: "l-index", bump: true },
      { code: "g", main: "g", shift: "G", finger: "l-index" },
      { code: "h", main: "h", shift: "H", finger: "r-index" },
      { code: "j", main: "j", shift: "J", finger: "r-index", bump: true },
      { code: "k", main: "k", shift: "K", finger: "r-middle" },
      { code: "l", main: "l", shift: "L", finger: "r-ring" },
      { code: ";", main: ";", shift: ":", finger: "r-pinky" },
      { code: "'", main: "'", shift: "\"", finger: "r-pinky" },
      { code: "Enter", label: "Enter", cls: "vk-w-22", finger: "r-pinky" }
    ],
    [
      { code: "ShiftLeft", label: "Shift", cls: "vk-w-22", finger: "l-pinky" },
      { code: "z", main: "z", shift: "Z", finger: "l-pinky" },
      { code: "x", main: "x", shift: "X", finger: "l-ring" },
      { code: "c", main: "c", shift: "C", finger: "l-middle" },
      { code: "v", main: "v", shift: "V", finger: "l-index" },
      { code: "b", main: "b", shift: "B", finger: "l-index" },
      { code: "n", main: "n", shift: "N", finger: "r-index" },
      { code: "m", main: "m", shift: "M", finger: "r-index" },
      { code: ",", main: ",", shift: "<", finger: "r-middle" },
      { code: ".", main: ".", shift: ">", finger: "r-ring" },
      { code: "/", main: "/", shift: "?", finger: "r-pinky" },
      { code: "ShiftRight", label: "Shift", cls: "vk-w-25", finger: "r-pinky" }
    ],
    [
      { code: "ControlLeft", label: "Ctrl", cls: "vk-w-15", finger: "l-pinky" },
      { code: "AltLeft", label: "Alt", finger: "l-thumb" },
      { code: " ", label: "Space", main: " ", cls: "vk-space", finger: "r-thumb" },
      { code: "AltRight", label: "Alt", finger: "r-thumb" },
      { code: "ControlRight", label: "Ctrl", cls: "vk-w-15", finger: "r-pinky" }
    ]
  ];

  const FINGER_NAMES = {
    "l-pinky": "Chap jimjiloq",
    "l-ring": "Chap nomsiz barmoq",
    "l-middle": "Chap o'rta barmoq",
    "l-index": "Chap ko'rsatkich barmoq",
    "l-thumb": "Chap bosh barmoq",
    "r-thumb": "Bosh barmoq",
    "r-index": "O'ng ko'rsatkich barmoq",
    "r-middle": "O'ng o'rta barmoq",
    "r-ring": "O'ng nomsiz barmoq",
    "r-pinky": "O'ng jimjiloq"
  };

  // Har bir belgini virtual klaviatura tugmasi va barmoqqa bog'lovchi jadval
  const CHAR_MAP = {};
  KB_ROWS.forEach((row) => {
    row.forEach((k) => {
      if (k.main !== undefined) {
        CHAR_MAP[k.main] = { code: k.code, finger: k.finger, needShift: false };
      }
      if (k.shift !== undefined) {
        const isLeftHand = k.finger.startsWith("l-");
        CHAR_MAP[k.shift] = {
          code: k.code,
          finger: k.finger,
          needShift: true,
          shiftCode: isLeftHand ? "ShiftRight" : "ShiftLeft",
          shiftFinger: isLeftHand ? "r-pinky" : "l-pinky"
        };
      }
    });
  });

  // Holat (State)
  let state = loadState();
  let currentView = "landing";
  let activeDashTab = "lessons";

  // Faol dars holati
  let activeLesson = null;
  let lessonPhase = "idle"; // "video" | "intro" | "typing" | "done"
  let introStep = 0;
  let charIndex = 0;
  let totalTyped = 0;
  let errorCount = 0;
  let startTime = null;
  let liveTimer = null;

  // Tezlik testi holati
  let stDuration = 30;
  let stTimeLeft = 30;
  let stText = "";
  let stIndex = 0;
  let stTyped = 0;
  let stErrors = 0;
  let stRunning = false;
  let stFinished = false;
  let stInterval = null;

  // Web Audio API (mexanik klaviatura ovozi)
  let audioCtx = null;

  function playKeySound(isError = false) {
    if (!state.settings.sound) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (isError) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(90, audioCtx.currentTime + 0.09);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520 + Math.random() * 80, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);
      }

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.11);
    } catch (_) {}
  }

  // ==================== LOCALSTORAGE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
      };
    } catch (_) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ==================== DOM ELEMENTLAR ====================
  const $ = (id) => document.getElementById(id);

  const views = {
    landing: $("view-landing"),
    dashboard: $("view-dashboard"),
    lesson: $("view-lesson")
  };

  function showView(name) {
    currentView = name;
    Object.entries(views).forEach(([k, el]) => {
      el.classList.toggle("active", k === name);
    });
    if (name !== "lesson") {
      clearInterval(liveTimer);
      $("lesson-result-modal").classList.add("hidden");
    }
    if (name === "dashboard") {
      renderDashboard();
    }
    window.scrollTo(0, 0);
  }

  function openDashTab(tabName) {
    activeDashTab = tabName;
    showView("dashboard");

    document.querySelectorAll(".side-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".dash-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.id === `tab-${tabName}`);
    });

    if (tabName === "speedtest") {
      initSpeedTest();
    } else {
      stopSpeedTestTimer();
    }
    if (tabName === "stats") renderStats();
    if (tabName === "achievements") renderAchievements();
  }

  // ==================== DASHBOARD CHIZISH ====================
  function renderDashboard() {
    const doneCount = Object.keys(state.completed).length;
    const progressPct = Math.round((doneCount / LESSONS.length) * 100);

    $("dash-xp").textContent = state.xp;
    $("dash-progress").textContent = progressPct;
    $("dash-wpm").textContent = state.bestWpm;

    renderUserControls();
    renderLessonModules("base", $("lessons-sections"));
    renderLessonModules("cpp", $("cpp-sections"));
    syncSettingsUI();
  }

  function renderUserControls() {
    const wrap = $("dash-user-controls");
    const landingBtn = $("btn-auth-landing");

    if (state.userName) {
      landingBtn.textContent = state.userName;
      wrap.innerHTML = `
        <button class="user-badge" id="btn-edit-profile" title="Profilni o'zgartirish">
          <span>👨‍💻</span>
          <span>${escapeHtml(state.userName)}</span>
        </button>
      `;
      $("btn-edit-profile").addEventListener("click", openAuthModal);
    } else {
      landingBtn.textContent = "Kirish";
      wrap.innerHTML = `
        <button class="btn-outline-cyan sm" id="btn-register-dash">Ro'yxatdan o'tish</button>
        <button class="btn-pill-white sm" id="btn-login-dash">Kirish</button>
      `;
      $("btn-register-dash").addEventListener("click", openAuthModal);
      $("btn-login-dash").addEventListener("click", openAuthModal);
    }
  }

  function isLessonUnlocked(lesson) {
    if (state.settings.unlockAll) return true;
    if (state.completed[lesson.id]) return true;
    if (lesson.module === "base") return lesson.id <= state.unlockedBase;
    if (lesson.module === "cpp") return lesson.id <= state.unlockedCpp;
    return true;
  }

  function renderLessonModules(moduleType, container) {
    container.innerHTML = "";
    const sections = LESSON_SECTIONS.filter((s) => s.module === moduleType);
    const currentTargetId = moduleType === "base" ? state.unlockedBase : state.unlockedCpp;

    sections.forEach((sec) => {
      const secLessons = LESSONS.filter((l) => l.sectionId === sec.id);
      const secEl = document.createElement("div");
      secEl.className = "module-section";

      secEl.innerHTML = `
        <div class="module-header">
          <h3 class="module-title">${sec.title}</h3>
          <span class="module-badge">${sec.badge}</span>
        </div>
        <div class="lessons-grid"></div>
      `;

      const grid = secEl.querySelector(".lessons-grid");

      secLessons.forEach((lesson) => {
        const unlocked = isLessonUnlocked(lesson);
        const comp = state.completed[lesson.id];
        const isCurrent = unlocked && !comp && lesson.id === currentTargetId;

        const wrap = document.createElement("div");
        wrap.className = "lesson-card-wrap";

        if (isCurrent) {
          wrap.innerHTML = `<div class="start-tooltip">Boshlash</div>`;
        }

        const card = document.createElement("button");
        card.className = "lesson-card";
        if (!unlocked) card.classList.add("locked");
        if (comp) card.classList.add("completed");
        if (isCurrent) card.classList.add("current");

        const starsStr = comp
          ? "★".repeat(comp.stars) + "☆".repeat(5 - comp.stars)
          : "";

        const keyBadges = (lesson.keys || [])
          .map((k, idx) => `<span class="keycap-mini ${idx % 2 === 1 ? "mag" : ""}">${escapeHtml(k)}</span>`)
          .join("");

        card.innerHTML = `
          <div class="lesson-card-top">
            <span class="lesson-num">${String(lesson.id).padStart(2, "0")}</span>
            ${
              comp
                ? `<span class="lesson-stars">${starsStr}</span>`
                : !unlocked
                ? `<span class="lesson-lock">🔒</span>`
                : ""
            }
          </div>
          <div class="lesson-icon-box">${keyBadges}</div>
          <div class="lesson-name" title="${escapeHtml(lesson.title)}">${escapeHtml(lesson.title)}</div>
        `;

        card.addEventListener("click", () => {
          if (!unlocked) return;
          startLesson(lesson);
        });

        wrap.appendChild(card);
        grid.appendChild(wrap);
      });

      container.appendChild(secEl);
    });
  }

  // ==================== STATISTIKA & YUTUQLAR ====================
  function renderStats() {
    const history = state.history;
    const avgWpm = history.length
      ? Math.round(history.reduce((s, h) => s + h.wpm, 0) / history.length)
      : 0;
    const avgAcc = history.length
      ? Math.round(history.reduce((s, h) => s + h.acc, 0) / history.length)
      : 0;

    $("stat-avg-wpm").textContent = `${avgWpm} WPM`;
    $("stat-avg-acc").textContent = `${avgAcc}%`;
    $("stat-done-count").textContent = `${Object.keys(state.completed).length} / ${LESSONS.length}`;
    $("stat-total-xp").textContent = `${state.xp} Xol`;

    // Eng ko'p xato qilingan tugmalar
    const weakWrap = $("weak-keys-list");
    const entries = Object.entries(state.weakKeys)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    if (!entries.length) {
      weakWrap.innerHTML = `<p class="muted">Hali ma'lumot yo'q. Kamida bitta darsni yakunlang.</p>`;
    } else {
      weakWrap.innerHTML = entries
        .map(([ch, cnt]) => {
          const label = ch === " " ? "Space" : ch;
          return `<span class="weak-key-pill"><strong>${escapeHtml(label)}</strong> — ${cnt} marta</span>`;
        })
        .join("");
    }

    // So'nggi natijalar
    const histWrap = $("history-list");
    if (!history.length) {
      histWrap.innerHTML = `<p class="muted">Hali darslar bajarilmagan.</p>`;
    } else {
      histWrap.innerHTML = history
        .slice(0, 12)
        .map(
          (h) => `
          <div class="history-item">
            <span><strong>${escapeHtml(h.title)}</strong></span>
            <span>⚡ ${h.wpm} WPM &nbsp;•&nbsp; 🎯 ${h.acc}%</span>
          </div>
        `
        )
        .join("");
    }
  }

  function renderAchievements() {
    const grid = $("achievements-grid");
    grid.innerHTML = ACHIEVEMENTS.map((a) => {
      const unlocked = a.check(state);
      return `
        <div class="ach-card ${unlocked ? "unlocked" : ""}">
          <div class="ach-icon">${a.icon}</div>
          <div class="ach-info">
            <strong>${a.title}</strong>
            <p>${a.desc}</p>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==================== VIRTUAL KLAVIATURA ====================
  function buildVirtualKeyboard() {
    const container = $("virtual-keyboard");
    container.innerHTML = "";

    KB_ROWS.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = "vk-row";

      row.forEach((k) => {
        const keyEl = document.createElement("div");
        keyEl.className = "vk-key";
        if (k.cls) keyEl.classList.add(k.cls);
        if (k.bump) keyEl.classList.add("bump");
        keyEl.dataset.code = k.code;

        if (k.label) {
          keyEl.textContent = k.label;
        } else if (k.shift && k.main && k.shift !== k.main.toUpperCase()) {
          keyEl.innerHTML = `<span class="vk-shift-char">${escapeHtml(k.shift)}</span><span>${escapeHtml(k.main)}</span>`;
        } else {
          keyEl.textContent = k.main ? k.main.toUpperCase() : "";
        }

        rowEl.appendChild(keyEl);
      });

      container.appendChild(rowEl);
    });
  }

  function clearKeyAndFingerHighlights() {
    document.querySelectorAll(".vk-key").forEach((el) => {
      el.classList.remove("target", "shift-target", "wrong-press");
    });
    document.querySelectorAll(".finger-path").forEach((el) => {
      el.classList.remove("active-finger", "shift-finger");
    });
  }

  function highlightForChar(ch) {
    clearKeyAndFingerHighlights();
    const info = CHAR_MAP[ch];
    if (!info) {
      $("finger-hint").textContent = `Keyingi belgi: ${ch}`;
      return;
    }

    const keyEl = document.querySelector(`.vk-key[data-code="${CSS.escape(info.code)}"]`);
    if (keyEl) keyEl.classList.add("target");

    const fingerEl = $(`finger-${info.finger}`);
    if (fingerEl) fingerEl.classList.add("active-finger");

    let hintText = `${FINGER_NAMES[info.finger]} bilan "${ch === " " ? "Space" : ch}" tugmasini bosing`;

    if (info.needShift) {
      const shiftEl = document.querySelector(`.vk-key[data-code="${info.shiftCode}"]`);
      if (shiftEl) shiftEl.classList.add("shift-target");

      const shiftFingerEl = $(`finger-${info.shiftFinger}`);
      if (shiftFingerEl) shiftFingerEl.classList.add("shift-finger");

      const shiftSide = info.shiftCode === "ShiftLeft" ? "Chap Shift" : "O'ng Shift";
      hintText = `${shiftSide} + ${FINGER_NAMES[info.finger]} ("${ch}")`;
    }

    $("finger-hint").textContent = hintText;
  }

  function flashWrongKey(pressedChar) {
    const info = CHAR_MAP[pressedChar];
    if (!info) return;
    const keyEl = document.querySelector(`.vk-key[data-code="${CSS.escape(info.code)}"]`);
    if (!keyEl) return;
    keyEl.classList.add("wrong-press");
    setTimeout(() => keyEl.classList.remove("wrong-press"), 220);
  }

  // ==================== DARS OYNASI (TYPING ENGINE) ====================
  function applyLessonVisualSettings() {
    const showKb = state.settings.keyboard && lessonPhase !== "video";
    const showHands = state.settings.hands && showKb;

    $("keyboard-stage").classList.toggle("hidden", !showKb);
    $("hands-overlay").classList.toggle("hidden", !showHands);

    $("btn-toggle-kb").classList.toggle("active-tool", state.settings.keyboard);
    $("btn-toggle-hands").classList.toggle("active-tool", state.settings.hands);
    $("btn-toggle-sound").classList.toggle("active-tool", state.settings.sound);
  }

  function startLesson(lesson) {
    activeLesson = lesson;
    charIndex = 0;
    totalTyped = 0;
    errorCount = 0;
    startTime = null;
    introStep = 0;
    clearInterval(liveTimer);

    showView("lesson");
    $("lesson-result-modal").classList.add("hidden");
    $("lesson-title").textContent =
      lesson.id > 0 ? `${lesson.id}. ${lesson.title}` : lesson.title;
    $("lesson-progress-fill").style.width = "0%";

    $("lesson-video-box").classList.add("hidden");
    $("lesson-intro-box").classList.add("hidden");
    $("lesson-typing-box").classList.add("hidden");

    // Oldingi / Keyingi tugmalar ko'rinishi
    $("btn-prev-lesson").style.visibility = lesson.id > 1 ? "visible" : "hidden";
    $("btn-next-lesson").style.visibility =
      lesson.id > 0 && lesson.id < LESSONS.length ? "visible" : "hidden";

    if (lesson.type === "video") {
      lessonPhase = "video";
      $("lesson-video-box").classList.remove("hidden");
      $("finger-hint").textContent = "Qo'llarni F va J tugmalaridagi bo'rtiqchalarga joylashtiring";
      applyLessonVisualSettings();
      return;
    }

    if (lesson.type === "intro" && lesson.introKeys && lesson.introKeys.length) {
      lessonPhase = "intro";
      $("lesson-intro-box").classList.remove("hidden");
      applyLessonVisualSettings();
      renderIntroStep();
      return;
    }

    enterTypingPhase();
  }

  function renderIntroStep() {
    const targetChar = activeLesson.introKeys[introStep];
    const info = CHAR_MAP[targetChar];

    $("intro-finger-label").textContent = info
      ? FINGER_NAMES[info.finger]
      : "Kerakli barmoq";
    $("intro-key-chip").textContent = targetChar === " " ? "Space" : targetChar;

    const pct = Math.round((introStep / activeLesson.introKeys.length) * 20);
    $("lesson-progress-fill").style.width = `${pct}%`;

    highlightForChar(targetChar);
  }

  function enterTypingPhase() {
    lessonPhase = "typing";
    charIndex = 0;
    totalTyped = 0;
    errorCount = 0;
    startTime = null;

    $("lesson-intro-box").classList.add("hidden");
    $("lesson-typing-box").classList.remove("hidden");
    applyLessonVisualSettings();

    const display = $("typing-display");
    display.innerHTML = "";
    [...activeLesson.text].forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "char";
      if (ch === " ") {
        span.classList.add("space-char");
        span.innerHTML = "&nbsp;";
      } else {
        span.textContent = ch;
      }
      if (idx === 0) span.classList.add("current");
      display.appendChild(span);
    });

    $("live-wpm").textContent = "0";
    $("live-acc").textContent = "100";
    $("live-errors").textContent = "0";
    $("lesson-progress-fill").style.width = "0%";

    highlightForChar(activeLesson.text[0]);
  }

  function updateLiveMetrics() {
    const elapsedMin = startTime ? Math.max((Date.now() - startTime) / 60000, 1 / 60) : 0;
    const wpm = startTime ? Math.round((charIndex / 5) / elapsedMin) : 0;
    const acc = totalTyped > 0 ? Math.max(0, Math.round(((totalTyped - errorCount) / totalTyped) * 100)) : 100;

    $("live-wpm").textContent = wpm;
    $("live-acc").textContent = acc;
    $("live-errors").textContent = errorCount;

    const pct = Math.round((charIndex / activeLesson.text.length) * 100);
    $("lesson-progress-fill").style.width = `${pct}%`;
  }

  function handleLessonKeydown(e) {
    if (["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab"].includes(e.key)) return;
    if (e.key === "Escape") {
      showView("dashboard");
      return;
    }

    if (lessonPhase === "video") {
      if (e.key === "Enter") finishVideoLesson();
      return;
    }

    if (lessonPhase !== "intro" && lessonPhase !== "typing") return;

    // Brauzer sahifani pastga surib yubormasligi uchun
    if (e.key === " " || e.key === "/" || e.key === "'") {
      e.preventDefault();
    }

    if (e.key.length !== 1) return;

    if (lessonPhase === "intro") {
    const target = activeLesson.introKeys[introStep];
      if (e.key === target) {
        playKeySound(false);
        introStep++;
        if (introStep >= activeLesson.introKeys.length) {
          enterTypingPhase();
        } else {
          renderIntroStep();
        }
      } else {
        playKeySound(true);
        flashWrongKey(e.key);
      }
      return;
    }

    // Typing fazasi
    if (!startTime) {
      startTime = Date.now();
      liveTimer = setInterval(updateLiveMetrics, 400);
    }

    const expected = activeLesson.text[charIndex];
    const spans = $("typing-display").children;
    totalTyped++;

    if (e.key === expected) {
      playKeySound(false);
      spans[charIndex].classList.remove("current", "wrong");
      spans[charIndex].classList.add("correct");
      charIndex++;

      updateLiveMetrics();

      if (charIndex >= activeLesson.text.length) {
        finishTypingLesson();
      } else {
        spans[charIndex].classList.add("current");
        highlightForChar(activeLesson.text[charIndex]);
      }
    } else {
      playKeySound(true);
      errorCount++;
      state.weakKeys[expected] = (state.weakKeys[expected] || 0) + 1;
      spans[charIndex].classList.add("wrong");
      flashWrongKey(e.key);
      updateLiveMetrics();
    }
  }

  function finishVideoLesson() {
    if (!state.completed[1]) {
      state.completed[1] = { stars: 5, wpm: 0, acc: 100 };
      state.xp += 50;
      if (state.unlockedBase < 2) state.unlockedBase = 2;
      saveState();
    }
    const next = LESSONS.find((l) => l.id === 2);
    if (next) startLesson(next);
  }

  function finishTypingLesson() {
    lessonPhase = "done";
    clearInterval(liveTimer);
    clearKeyAndFingerHighlights();

    const elapsedMin = Math.max((Date.now() - startTime) / 60000, 1 / 60);
    const wpm = Math.round((activeLesson.text.length / 5) / elapsedMin);
    const acc = totalTyped > 0
      ? Math.max(0, Math.round(((totalTyped - errorCount) / totalTyped) * 100))
      : 100;

    let stars = 1;
    if (acc >= 98 && wpm >= 35) stars = 5;
    else if (acc >= 95 && wpm >= 25) stars = 4;
    else if (acc >= 90 && wpm >= 15) stars = 3;
    else if (acc >= 80) stars = 2;

    const earnedXp = stars * 25 + Math.min(wpm, 100);

    // Darajani aniqlash testi (Placement)
    if (activeLesson.id === 0) {
      let msg = "01-darsdan boshlab mustahkam poydevor qo'yishingizni tavsiya qilamiz.";
      if (wpm >= 50 && acc >= 90) {
        state.unlockedBase = 40;
        msg = "Zo'r tezlik! Barcha 40 ta baza darsi ochildi — C++ rejimiga o'tishingiz mumkin.";
      } else if (wpm >= 35 && acc >= 85) {
        state.unlockedBase = 21;
        msg = "Yaxshi natija! 1- va 2-bo'limlar (20 ta dars) avtomatik ochildi.";
      } else if (wpm >= 20 && acc >= 85) {
        state.unlockedBase = 11;
        msg = "Asosiy qatorni yaxshi bilasiz! 2-bo'lim (11-dars) ochildi.";
      }
      if (wpm > state.bestWpm) state.bestWpm = wpm;
      state.xp += earnedXp;
      saveState();

      showResultModal({
        stars,
        title: "Daraja aniqlandi!",
        subtitle: msg,
        wpm,
        acc,
        xp: earnedXp,
        hasNext: false
      });
      return;
    }

    // Oddiy dars (1..60)
    const prev = state.completed[activeLesson.id];
    if (!prev || stars > prev.stars || wpm > prev.wpm) {
      state.completed[activeLesson.id] = {
        stars: Math.max(stars, prev ? prev.stars : 0),
        wpm: Math.max(wpm, prev ? prev.wpm : 0),
        acc: Math.max(acc, prev ? prev.acc : 0)
      };
    }

    if (activeLesson.module === "base" && activeLesson.id >= state.unlockedBase && activeLesson.id < 40) {
      state.unlockedBase = activeLesson.id + 1;
    }
    if (activeLesson.module === "cpp" && activeLesson.id >= state.unlockedCpp && activeLesson.id < 60) {
      state.unlockedCpp = activeLesson.id + 1;
    }

    if (wpm > state.bestWpm) state.bestWpm = wpm;
    state.xp += earnedXp;
    state.history.unshift({
      lessonId: activeLesson.id,
      title: `${activeLesson.id}. ${activeLesson.title}`,
      wpm,
      acc,
      date: new Date().toLocaleDateString()
    });
    if (state.history.length > 30) state.history.pop();
    saveState();

    showResultModal({
      stars,
      title: stars >= 4 ? "Ajoyib natija!" : "Dars yakunlandi!",
      subtitle: activeLesson.id < LESSONS.length ? "Keyingi dars muvaffaqiyatli ochildi." : "Butun kursni tugatdingiz!",
      wpm,
      acc,
      xp: earnedXp,
      hasNext: activeLesson.id < LESSONS.length
    });
  }

  function showResultModal({ stars, title, subtitle, wpm, acc, xp, hasNext }) {
    $("res-stars").textContent = "★".repeat(stars) + "☆".repeat(5 - stars);
    $("res-title").textContent = title;
    $("res-subtitle").textContent = subtitle;
    $("res-wpm").textContent = `${wpm} WPM`;
    $("res-acc").textContent = `${acc}%`;
    $("res-xp").textContent = `+${xp}`;
    $("btn-res-next").classList.toggle("hidden", !hasNext);
    $("lesson-result-modal").classList.remove("hidden");
  }

  // ==================== TEZLIK TESTI (30s / 60s) ====================
  function generateSpeedTestText(wordCount = 45) {
    const words = [];
    for (let i = 0; i < wordCount; i++) {
      const idx = Math.floor(Math.random() * SPEEDTEST_WORDS.length);
      words.push(SPEEDTEST_WORDS[idx]);
    }
    return words.join(" ");
  }

  function stopSpeedTestTimer() {
    clearInterval(stInterval);
    stInterval = null;
    stRunning = false;
  }

  function initSpeedTest() {
    stopSpeedTestTimer();
    stTimeLeft = stDuration;
    stText = generateSpeedTestText(45);
    stIndex = 0;
    stTyped = 0;
    stErrors = 0;
    stFinished = false;

    $("st-timer").textContent = stTimeLeft;
    $("st-wpm").textContent = "0";
    $("st-acc").textContent = "100";

    const box = $("st-text-box");
    box.innerHTML = "";
    [...stText].forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "char";
      if (ch === " ") {
        span.classList.add("space-char");
        span.innerHTML = "&nbsp;";
      } else {
        span.textContent = ch;
      }
      if (idx === 0) span.classList.add("current");
      box.appendChild(span);
    });
  }

  function handleSpeedTestKeydown(e) {
    if (stFinished) return;
    if (["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab"].includes(e.key)) return;
    if (e.key === " ") e.preventDefault();
    if (e.key.length !== 1) return;

    if (!stRunning) {
      stRunning = true;
      stInterval = setInterval(() => {
        stTimeLeft--;
        $("st-timer").textContent = stTimeLeft;
        updateSpeedTestMetrics();
        if (stTimeLeft <= 0) {
          stopSpeedTestTimer();
          stFinished = true;
          const finalWpm = parseInt($("st-wpm").textContent, 10) || 0;
          if (finalWpm > state.bestWpm) {
            state.bestWpm = finalWpm;
            saveState();
            $("dash-wpm").textContent = state.bestWpm;
          }
        }
      }, 1000);
    }

    const expected = stText[stIndex];
    const spans = $("st-text-box").children;
    stTyped++;

    if (e.key === expected) {
      playKeySound(false);
      spans[stIndex].classList.remove("current", "wrong");
      spans[stIndex].classList.add("correct");
      stIndex++;
      if (stIndex >= stText.length) {
        // Matn tugasa yangi matn ulab beradi
        stText = generateSpeedTestText(45);
        stIndex = 0;
        const box = $("st-text-box");
        box.innerHTML = "";
        [...stText].forEach((ch, idx) => {
          const span = document.createElement("span");
          span.className = "char";
          if (ch === " ") {
            span.classList.add("space-char");
            span.innerHTML = "&nbsp;";
          } else {
            span.textContent = ch;
          }
          if (idx === 0) span.classList.add("current");
          box.appendChild(span);
        });
      } else {
        spans[stIndex].classList.add("current");
      }
    } else {
      playKeySound(true);
      stErrors++;
      spans[stIndex].classList.add("wrong");
    }

    updateSpeedTestMetrics();
  }

  function updateSpeedTestMetrics() {
    const elapsedSec = Math.max(stDuration - stTimeLeft, 1);
    const wpm = Math.round(((stTyped - stErrors) / 5) / (elapsedSec / 60));
    const acc = stTyped > 0 ? Math.max(0, Math.round(((stTyped - stErrors) / stTyped) * 100)) : 100;
    $("st-wpm").textContent = Math.max(0, wpm);
    $("st-acc").textContent = acc;
  }

  // ==================== BOSH SAHIFA INTERAKTIV KLAVIATURASI ====================
  function handleLandingKeydown(e) {
    const keyVal = e.key.toLowerCase();
    const target = document.querySelector(`.hkey[data-hkey="${CSS.escape(keyVal)}"]`);
    if (!target) return;
    playKeySound(false);
    target.classList.add("pressed");
    setTimeout(() => target.classList.remove("pressed"), 160);
  }

  // ==================== PROFIL VA SOZLAMALAR ====================
  function openAuthModal() {
    $("auth-name-input").value = state.userName || "";
    $("auth-modal").classList.remove("hidden");
    setTimeout(() => $("auth-name-input").focus(), 50);
  }

  function closeAuthModal() {
    $("auth-modal").classList.add("hidden");
  }

  function syncSettingsUI() {
    $("set-sound").checked = state.settings.sound;
    $("set-hands").checked = state.settings.hands;
    $("set-keyboard").checked = state.settings.keyboard;
    $("set-unlock-all").checked = state.settings.unlockAll;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== HODISALAR (EVENT LISTENERS) ====================
  function bindEvents() {
    // Landing tugmalari
    $("btn-hero-start").addEventListener("click", () => openDashTab("lessons"));
    $("btn-auth-landing").addEventListener("click", openAuthModal);
    document.querySelectorAll("[data-open-dash]").forEach((btn) => {
      btn.addEventListener("click", () => openDashTab(btn.dataset.openDash));
    });

    // Dashboard navigatsiya
    $("btn-go-landing").addEventListener("click", () => showView("landing"));
    document.querySelectorAll(".side-btn").forEach((btn) => {
      btn.addEventListener("click", () => openDashTab(btn.dataset.tab));
    });
    $("btn-placement-test").addEventListener("click", () => startLesson(PLACEMENT_LESSON));

    // Dars oynasi boshqaruvi
    $("btn-lesson-back").addEventListener("click", () => showView("dashboard"));
    $("btn-lesson-restart").addEventListener("click", () => {
      if (activeLesson) startLesson(activeLesson);
    });
    $("btn-finish-video").addEventListener("click", finishVideoLesson);

    $("btn-toggle-kb").addEventListener("click", () => {
      state.settings.keyboard = !state.settings.keyboard;
      saveState();
      applyLessonVisualSettings();
    });

    $("btn-toggle-hands").addEventListener("click", () => {
      state.settings.hands = !state.settings.hands;
      saveState();
      applyLessonVisualSettings();
    });

    $("btn-toggle-sound").addEventListener("click", () => {
      state.settings.sound = !state.settings.sound;
      saveState();
      applyLessonVisualSettings();
    });

    $("btn-prev-lesson").addEventListener("click", () => {
      if (!activeLesson || activeLesson.id <= 1) return;
      const prev = LESSONS.find((l) => l.id === activeLesson.id - 1);
      if (prev) startLesson(prev);
    });

    $("btn-next-lesson").addEventListener("click", () => {
      if (!activeLesson || activeLesson.id <= 0 || activeLesson.id >= LESSONS.length) return;
      const nextId = activeLesson.id + 1;
      if (activeLesson.module === "base" && nextId > state.unlockedBase && nextId <= 40) {
        state.unlockedBase = nextId;
        saveState();
      }
      if (activeLesson.module === "cpp" && nextId > state.unlockedCpp && nextId <= 60) {
        state.unlockedCpp = nextId;
        saveState();
      }
      const next = LESSONS.find((l) => l.id === nextId);
      if (next) startLesson(next);
    });

    // Natija oynasi tugmalari
    $("btn-res-dash").addEventListener("click", () => showView("dashboard"));
    $("btn-res-retry").addEventListener("click", () => {
      if (activeLesson) startLesson(activeLesson);
    });
    $("btn-res-next").addEventListener("click", () => {
      if (!activeLesson) return;
      const next = LESSONS.find((l) => l.id === activeLesson.id + 1);
      if (next) startLesson(next);
      else showView("dashboard");
    });

    // Tezlik testi tugmalari
    document.querySelectorAll(".time-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".time-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        stDuration = parseInt(btn.dataset.seconds, 10);
        initSpeedTest();
      });
    });
    $("st-restart").addEventListener("click", initSpeedTest);

    // Sozlamalar
    $("set-sound").addEventListener("change", (e) => {
      state.settings.sound = e.target.checked;
      saveState();
    });
    $("set-hands").addEventListener("change", (e) => {
      state.settings.hands = e.target.checked;
      saveState();
    });
    $("set-keyboard").addEventListener("change", (e) => {
      state.settings.keyboard = e.target.checked;
      saveState();
    });
    $("set-unlock-all").addEventListener("change", (e) => {
      state.settings.unlockAll = e.target.checked;
      saveState();
      renderDashboard();
    });
    $("btn-reset-progress").addEventListener("click", () => {
      if (!confirm("Barcha o'tilgan darslar va natijalarni 0 ga qaytarmoqchimisiz?")) return;
      state = structuredClone(DEFAULT_STATE);
      saveState();
      renderDashboard();
    });

    // Profil oynasi
    $("btn-auth-close").addEventListener("click", closeAuthModal);
    $("btn-auth-save").addEventListener("click", () => {
      state.userName = $("auth-name-input").value.trim();
      saveState();
      closeAuthModal();
      renderUserControls();
    });
    $("auth-name-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") $("btn-auth-save").click();
    });

    // Global klaviatura tinglovchisi
    window.addEventListener("keydown", (e) => {
      if (!$("auth-modal").classList.contains("hidden")) return;

      if (currentView === "landing") {
        handleLandingKeydown(e);
      } else if (currentView === "lesson") {
        handleLessonKeydown(e);
      } else if (currentView === "dashboard" && activeDashTab === "speedtest") {
        handleSpeedTestKeydown(e);
      }
    });
  }

  // ==================== ISHGA TUSHIRISH ====================
  buildVirtualKeyboard();
  bindEvents();
  renderUserControls();
  syncSettingsUI();
})();

/* =========================================================
   1-QADAM: QO'L VA BARMOQLARNI BOSILADIGAN TUGMAGA YURITISH
   ========================================================= */
(function () {
  // index.html dagi SVG barmoqlarning aniq uch koordinatalari (viewBox: 820x410)
  const FINGER_TIPS = {
    "finger-l-pinky":  { x: 134, y: 140, hand: "left" },
    "finger-l-ring":   { x: 188, y: 133, hand: "left" },
    "finger-l-middle": { x: 242, y: 128, hand: "left" },
    "finger-l-index":  { x: 296, y: 134, hand: "left" },
    "finger-l-thumb":  { x: 320, y: 250, hand: "left" },
    "finger-r-thumb":  { x: 427, y: 250, hand: "right" },
    "finger-r-index":  { x: 451, y: 134, hand: "right" },
    "finger-r-middle": { x: 505, y: 128, hand: "right" },
    "finger-r-ring":   { x: 559, y: 133, hand: "right" },
    "finger-r-pinky":  { x: 613, y: 140, hand: "right" }
  };

  function getActiveFingers() {
    const list = [];
    for (const id of Object.keys(FINGER_TIPS)) {
      const el = document.getElementById(id);
      if (!el) continue;
      // Odatda faqat "finger-path" klassi bo'ladi; boshqa klass qo'shilsa — faol barmoq
      if (el.classList.length > 1) {
        list.push(el);
      }
    }
    return list;
  }

  function getActiveKeys(kb) {
    const selector =
      ".active, .active-key, .next, .next-key, .target, .target-key, .highlight, .is-active, .current, .key-active, .shift-active";
    let keys = Array.from(kb.querySelectorAll(selector)).filter(
      (el) => el.offsetWidth > 0 && el.offsetHeight > 0
    );

    // Agar klass nomi boshqacha bo'lsa, yongan (box-shadow bor) tugmani topamiz
    if (!keys.length) {
      keys = Array.from(kb.querySelectorAll("div, span, button")).filter((el) => {
        if (el.children.length > 2 || el.offsetWidth < 18 || el.offsetWidth > 350) return false;
        const cs = getComputedStyle(el);
        return cs.boxShadow && cs.boxShadow !== "none" && !el.classList.contains("virtual-keyboard");
      });
    }

    // Zaxira: yangi tugma tanishtiruvi oynasidagi harf bo'yicha topish
    if (!keys.length) {
      const introBox = document.getElementById("lesson-intro-box");
      const chip = document.getElementById("intro-key-chip");
      if (introBox && !introBox.classList.contains("hidden") && chip) {
        const ch = chip.textContent.trim().toLowerCase();
        const found = Array.from(kb.querySelectorAll("[data-key]")).find(
          (k) => (k.getAttribute("data-key") || "").toLowerCase() === ch
        );
        if (found) keys = [found];
      }
    }

    return keys;
  }

  function resetHands(handsSvg) {
    handsSvg.querySelectorAll("g.hand-outline").forEach((g) => {
      g.style.transition = "transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)";
      g.style.transform = "";
    });
    Object.keys(FINGER_TIPS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.transition = "transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "";
      }
    });
  }

  function toSvgCoords(handsSvg, clientX, clientY) {
    const ctm = handsSvg.getScreenCTM();
    if (!ctm) return null;
    const pt = handsSvg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    return pt.matrixTransform(ctm.inverse());
  }

  function updateHandPosition() {
    const handsSvg = document.getElementById("hands-overlay");
    const kb = document.getElementById("virtual-keyboard");
    if (!handsSvg || !kb) return;

    resetHands(handsSvg);

    const activeFingers = getActiveFingers();
    const activeKeys = getActiveKeys(kb);
    if (!activeFingers.length || !activeKeys.length) return;

    // Tugmalarni chapdan o'ngga tartiblaymiz (Shift + belgi bo'lganda adashmaslik uchun)
    const sortedKeys = activeKeys
      .map((el) => ({ el, rect: el.getBoundingClientRect() }))
      .sort((a, b) => a.rect.left - b.rect.left);

    activeFingers.forEach((fingerEl) => {
      const info = FINGER_TIPS[fingerEl.id];
      if (!info) return;

      const targetObj =
        sortedKeys.length === 1
          ? sortedKeys[0]
          : info.hand === "left"
            ? sortedKeys[0]
            : sortedKeys[sortedKeys.length - 1];

      const r = targetObj.rect;
      const svgPt = toSvgCoords(handsSvg, r.left + r.width * 0.5, r.top + r.height * 0.5);
      if (!svgPt) return;

      const dx = svgPt.x - info.x;
      const dy = svgPt.y - info.y;

      // Agar barmoq allaqachon o'z tugmasida (A S D F J K L ;) turgan bo'lsa siljitmaymiz
      if (Math.hypot(dx, dy) < 14) return;

      // Qo'l 85%, barmoq 15% harakatlanadi — barmoq kaftdan uzilmay tugmaga aniq boradi
      const handGroup = fingerEl.closest("g.hand-outline");
      if (handGroup) {
        handGroup.style.transform = `translate(${(dx * 0.85).toFixed(1)}px, ${(dy * 0.85).toFixed(1)}px)`;
      }
      fingerEl.style.transform = `translate(${(dx * 0.15).toFixed(1)}px, ${(dy * 0.15).toFixed(1)}px)`;
    });
  }

  function initHandMotion() {
    const handsSvg = document.getElementById("hands-overlay");
    const kb = document.getElementById("virtual-keyboard");
    if (!handsSvg || !kb) return;

    const observer = new MutationObserver(() => {
      requestAnimationFrame(updateHandPosition);
    });

    observer.observe(handsSvg, { attributes: true, subtree: true, attributeFilter: ["class"] });
    observer.observe(kb, { attributes: true, childList: true, subtree: true, attributeFilter: ["class"] });

    window.addEventListener("resize", () => requestAnimationFrame(updateHandPosition));
    setTimeout(updateHandPosition, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHandMotion);
  } else {
    initHandMotion();
  }
})();