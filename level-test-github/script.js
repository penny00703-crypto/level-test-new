const PARTS = {
  vocabulary: { label: "Part 1", labelAr: "الجزء ١", title: "Vocabulary", titleAr: "المفردات", weight: 0.2 },
  listening: { label: "Part 2", labelAr: "الجزء ٢", title: "Listening", titleAr: "الاستماع", weight: 0.15 },
  grammar: { label: "Part 3", labelAr: "الجزء ٣", title: "Grammar", titleAr: "القواعد", weight: 0.35 },
  reading: { label: "Part 4", labelAr: "الجزء ٤", title: "Reading", titleAr: "القراءة", weight: 0.2 },
  speaking: { label: "Part 5", labelAr: "الجزء ٥", title: "Speaking Confidence", titleAr: "الثقة في التحدث", weight: 0.1 }
};

const ADAPTIVE_CONFIG = {
  startLevel: 2,
  maxCoreQuestions: 28,
  screeningPlan: [
    { type: "vocabulary", level: 0 },
    { type: "grammar", level: 0 },
    { type: "reading", level: 0 },
    { type: "grammar", level: 0 }
  ],
  corePlan: ["vocabulary", "grammar", "grammar", "reading"],
  verificationPlan: ["grammar", "reading"]
};

const RECENT_QUESTION_KEY = "preparePlacement_recentQuestionIds";
const MAX_RECENT_QUESTIONS = 80;

const I18N = {
  en: {
    introEyebrow: "About 10 minute level check",
    introTitle: "English Level Test",
    introLead: "Find the best English level for you in just a few minutes.",
    statQuestions: "questions",
    statSkills: "skill areas",
    statMatching: "level match",
    startButton: "Start Test",
    backButton: "Back",
    nextButton: "Next",
    resultButton: "See Result",
    downloadButton: "Save Result Image",
    copyButton: "Copy Result Text",
    copiedButton: "Copied",
    restartButton: "Restart",
    preparing: "Preparing...",
    resultEyebrow: "Your Placement Result",
    resultEyebrowAr: "نتيجة تحديد المستوى",
    recommendedLevel: "Recommended Level",
    recommendedLevelAr: "المستوى المقترح",
    strengths: "Your Strengths",
    strengthsAr: "نقاط القوة",
    improve: "Areas to Improve",
    improveAr: "نقاط تحتاج إلى تطوير",
    path: "Recommended Learning Path",
    pathAr: "مسار التعلم المقترح",
    suggestions: "Learning Suggestions",
    suggestionsAr: "نصائح للتعلم",
    saveImageTitle: "Result image",
    saveImageHint: "Long press the result image below to save it.",
    saveImageCallout: "Long press the image below to save it",
    saveImageCalloutAr: "اضغط مطولاً على الصورة أدناه لحفظها",
    imagePreparing: "Preparing image..."
  },
  ar: {
    introEyebrow: "اختبار مستوى مدته حوالي 10 دقائق",
    introTitle: "اختبار مستوى اللغة الإنجليزية",
    introLead: "اكتشف مستوى اللغة الإنجليزية الأنسب لك خلال دقائق قليلة.",
    statQuestions: "سؤالاً",
    statSkills: "مهارات",
    statMatching: "تحديد المستوى",
    startButton: "ابدأ الاختبار",
    backButton: "رجوع",
    nextButton: "التالي",
    resultButton: "عرض النتيجة",
    downloadButton: "حفظ صورة النتيجة",
    copyButton: "نسخ نص النتيجة",
    copiedButton: "تم النسخ",
    restartButton: "إعادة الاختبار",
    preparing: "جار التحضير...",
    resultEyebrow: "Your Placement Result",
    resultEyebrowAr: "نتيجة تحديد المستوى",
    recommendedLevel: "Recommended Level",
    recommendedLevelAr: "المستوى المقترح",
    strengths: "Your Strengths",
    strengthsAr: "نقاط القوة",
    improve: "Areas to Improve",
    improveAr: "نقاط تحتاج إلى تطوير",
    path: "Recommended Learning Path",
    pathAr: "مسار التعلم المقترح",
    suggestions: "Learning Suggestions",
    suggestionsAr: "نصائح للتعلم",
    saveImageTitle: "صورة النتيجة",
    saveImageHint: "اضغط مطولاً على صورة النتيجة أدناه لحفظها.",
    saveImageCallout: "Long press the image below to save it",
    saveImageCalloutAr: "اضغط مطولاً على الصورة أدناه لحفظها",
    imagePreparing: "جار تجهيز الصورة..."
  }
};

const DIFFICULTY_ORDER = { preA1: 0, easy: 1, medium: 2, hard: 3 };
const LEVEL_BANDS = [
  { id: "preA1", level: 0, label: "Level 0", cefr: "pre A1", pathLabel: "Level 0", min: 0, max: 15 },
  { id: "level1", level: 1, label: "Level 1", cefr: "A1", pathLabel: "Level 1", min: 16, max: 28 },
  { id: "level2", level: 2, label: "Level 2", cefr: "A2", pathLabel: "Level 2", min: 29, max: 42 },
  { id: "level3", level: 3, label: "Level 3", cefr: "A2+", pathLabel: "Level 3", min: 43, max: 56 },
  { id: "level4", level: 4, label: "Level 4", cefr: "B1", pathLabel: "Level 4", min: 57, max: 68 },
  { id: "level5", level: 5, label: "Level 5", cefr: "B1+", pathLabel: "Level 5", min: 69, max: 80 },
  { id: "level6", level: 6, label: "Level 6", cefr: "B2", pathLabel: "Level 6", min: 81, max: 91 },
  { id: "level7", level: 7, label: "Level 7", cefr: "B2+", pathLabel: "Level 7", min: 92, max: 100 }
];

const state = {
  questionBank: [],
  questions: [],
  currentIndex: 0,
  answers: {},
  result: null,
  language: "en",
  currentAudio: null,
  currentUtterance: null,
  adaptive: null,
  testStartedAt: null,
  testFinishedAt: null
};

const screens = {
  intro: document.querySelector("#intro-screen"),
  test: document.querySelector("#test-screen"),
  result: document.querySelector("#result-screen")
};

const elements = {
  start: document.querySelector("#start-test"),
  partLabel: document.querySelector("#part-label"),
  partTitle: document.querySelector("#part-title"),
  count: document.querySelector("#question-count"),
  progress: document.querySelector("#progress-bar"),
  card: document.querySelector("#question-card"),
  back: document.querySelector("#back-button"),
  next: document.querySelector("#next-button"),
  result: document.querySelector("#result-content"),
  exportMount: document.querySelector("#export-mount")
};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  state.questionBank = await loadQuestions();
  state.questions = generateTestSession(state.questionBank);
  bindEvents();
  applyLanguage();
}

async function loadQuestions() {
  try {
    const response = await fetch("questions.json");
    if (!response.ok) throw new Error("Question bank request failed");
    const data = await response.json();
    return normalizeQuestionBank(data.questions);
  } catch (error) {
    return normalizeQuestionBank(window.EMBEDDED_QUESTIONS || []);
  }
}

function bindEvents() {
  elements.start.addEventListener("click", startTest);
  elements.back.addEventListener("click", goBack);
  elements.next.addEventListener("click", goNext);
  document.querySelectorAll(".language-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.language = button.dataset.lang;
      applyLanguage();
      if (!screens.test.classList.contains("hidden")) renderQuestion();
      if (state.result && !screens.result.classList.contains("hidden")) generateReport(state.result);
    });
  });
}

function applyLanguage() {
  document.documentElement.lang = state.language === "ar" ? "ar" : "en";
  document.documentElement.dir = "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll(".language-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === state.language);
  });
  elements.next.textContent = getNextLabel();
}

function t(key) {
  return I18N[state.language][key] || I18N.en[key] || key;
}

function startTest() {
  state.testStartedAt = Date.now();
  state.testFinishedAt = null;
  showScreen("test");
  renderQuestion();
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function generateTestSession(questions, avoidIds = new Set()) {
  return buildQuestionFlow(questions, avoidIds);
}

function buildQuestionFlow(questions, avoidIds = new Set()) {
  const recentIds = getRecentQuestionIds();
  const combinedAvoidIds = new Set([...avoidIds, ...recentIds]);
  state.adaptive = {
    phase: "screening",
    blockStart: 0,
    currentLevel: 0,
    highestGoodLevel: 0,
    finalLevel: null,
    verificationBaseLevel: null,
    levelScores: [],
    usedIds: new Set(),
    avoidIds: combinedAvoidIds
  };

  return buildScreeningBlock(questions, state.adaptive);
}

function normalizeQuestionBank(questions) {
  return questions.map((question) => {
    const level = getQuestionPrepareLevel(question);
    const skill = question.skill || question.type;
    return {
      ...question,
      id: question.id,
      levelCode: level === 0 ? "PreA1" : `L${level}`,
      prepareLevel: level,
      prepareLevelLabel: LEVEL_BANDS.find((band) => band.level === level)?.label || "Level 2",
      skill,
      subSkill: question.subSkill || inferSubSkill(question),
      isGateQuestion: question.isGateQuestion ?? inferGateQuestion(question),
      tags: question.tags || [skill, question.difficulty],
      sourcePoint: question.sourcePoint || inferSourcePoint(question, level)
    };
  });
}

function getRecentQuestionIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(RECENT_QUESTION_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function rememberRecentQuestionIds(questions) {
  try {
    const previous = JSON.parse(localStorage.getItem(RECENT_QUESTION_KEY) || "[]");
    const next = [...questions.map((question) => question.id), ...previous]
      .filter((id, index, array) => array.indexOf(id) === index)
      .slice(0, MAX_RECENT_QUESTIONS);
    localStorage.setItem(RECENT_QUESTION_KEY, JSON.stringify(next));
  } catch {
    // localStorage is optional; the test still works if a browser blocks it.
  }
}

function buildScreeningBlock(questions, adaptive) {
  return ADAPTIVE_CONFIG.screeningPlan
    .map((request) => selectAdaptiveQuestion(questions, request, adaptive))
    .filter(Boolean);
}

function buildLevelBlock(questions, level, adaptive) {
  return ADAPTIVE_CONFIG.corePlan
    .map((type) => selectAdaptiveQuestion(questions, { type, level }, adaptive))
    .filter(Boolean);
}

function buildVerificationBlock(questions, level, adaptive) {
  const plan = level === 0 ? ["vocabulary", "grammar"] : ADAPTIVE_CONFIG.verificationPlan;
  return plan
    .map((type) => selectAdaptiveQuestion(questions, { type, level }, adaptive))
    .filter(Boolean);
}

function selectAdaptiveQuestion(questions, request, adaptive) {
  const basePool = questions.filter((question) => {
    if (question.type !== request.type) return false;
    if (adaptive.usedIds.has(question.id)) return false;
    if (request.level !== undefined && getQuestionPrepareLevel(question) !== request.level) return false;
    if (request.difficulty) return question.difficulty === request.difficulty || question.difficultyLabel === request.difficulty;
    return true;
  });

  const ranked = shuffle(basePool).sort((a, b) => {
    const aLevelDistance = request.level === undefined ? 0 : Math.abs(getQuestionPrepareLevel(a) - request.level);
    const bLevelDistance = request.level === undefined ? 0 : Math.abs(getQuestionPrepareLevel(b) - request.level);
    const aFresh = adaptive.avoidIds.has(a.id) ? 1 : 0;
    const bFresh = adaptive.avoidIds.has(b.id) ? 1 : 0;
    return aLevelDistance - bLevelDistance || aFresh - bFresh;
  });

  const selected = ranked[0];
  if (!selected) return null;
  adaptive.usedIds.add(selected.id);
  const prepareLevel = request.level ?? getQuestionPrepareLevel(selected);
  const selectedWithLevel = {
    ...selected,
    prepareLevel,
    prepareLevelLabel: LEVEL_BANDS.find((band) => band.level === prepareLevel)?.label || "Level 2"
  };
  return selected.type === "speaking" ? cloneQuestion(selectedWithLevel) : shuffleOptions(selectedWithLevel);
}

function getQuestionPrepareLevel(question) {
  if (typeof question.prepareLevel === "number") return question.prepareLevel;
  if (typeof question.level === "number") return question.level;
  if (typeof question.level === "string") {
    const normalized = question.level.replace(/\s+/g, "").toLowerCase();
    if (normalized === "prea1" || normalized === "pre-a1") return 0;
    const match = normalized.match(/l(?:evel)?([1-7])/);
    if (match) return Number(match[1]);
  }
  if (question.difficulty === "preA1") return 0;
  const ranges = {
    easy: [1, 2],
    medium: [3, 4, 5],
    hard: [6, 7]
  };
  const range = ranges[question.difficulty] || [2];
  const numericId = Math.abs(Number(question.id) || 0);
  return range[numericId % range.length];
}

function inferSubSkill(question) {
  const text = `${question.question || ""} ${question.passage || ""}`.toLowerCase();
  if (question.type === "vocabulary") return "topic vocabulary";
  if (question.type === "listening") return "listening for key information";
  if (question.type === "reading") return text.includes("probably") || text.includes("mean") ? "reading inference" : "reading for detail";
  if (/present perfect|ever|never|already|yet|since|for/.test(text)) return "present perfect";
  if (/relative|who|which|that/.test(text)) return "relative clauses";
  if (/reported|said|told|asked/.test(text)) return "reported speech";
  if (/if|condition|would/.test(text)) return "conditionals";
  if (/passive|was made|is used/.test(text)) return "passive voice";
  if (/past|yesterday|last|ago/.test(text)) return "past simple";
  if (/will|going to|future/.test(text)) return "future forms";
  if (/can|could|should|might|may|must/.test(text)) return "modal verbs";
  return "grammar in context";
}

function inferGateQuestion(question) {
  if (question.difficulty === "preA1") return true;
  if (question.type === "grammar" || question.type === "reading") return true;
  return question.difficulty === "hard" && question.type !== "vocabulary";
}

function inferSourcePoint(question, level) {
  const label = LEVEL_BANDS.find((band) => band.level === level)?.label || "Level 2";
  if (level === 0) return "Pre A1 - letter sounds and basic classroom English";
  return `${label} - ${inferSubSkill(question)}`;
}

function shuffle(items) {
  return [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function cloneQuestion(question) {
  return {
    ...question,
    options: [...question.options],
    scores: question.scores ? [...question.scores] : undefined
  };
}

function shuffleOptions(question) {
  const copy = cloneQuestion(question);
  const correctOption = copy.options[copy.answer];
  copy.options = shuffle(copy.options);
  copy.answer = copy.options.indexOf(correctOption);
  return copy;
}

function renderQuestion() {
  stopAudioPlayback();
  const question = state.questions[state.currentIndex];
  const part = PARTS[question.type];
  const answer = state.answers[question.id];
  const progress = ((state.currentIndex + 1) / state.questions.length) * 100;

  elements.partLabel.innerHTML = `${part.label}<span class="arabic-text" dir="rtl">${part.labelAr}</span>`;
  elements.partTitle.innerHTML = bilingual(part.title, part.titleAr);
  elements.count.textContent = `${state.currentIndex + 1} / ${state.questions.length}`;
  elements.progress.style.width = `${progress}%`;
  elements.back.disabled = state.currentIndex === 0 || (state.adaptive && state.currentIndex <= state.adaptive.blockStart);
  elements.next.disabled = answer === undefined;
  elements.next.textContent = getNextLabel();

  const visual = question.image
    ? `<img class="question-image" src="${question.image}" alt="${question.imageAlt || ""}" ${
        question.fallbackImage ? `onerror="this.onerror=null;this.src='${question.fallbackImage}';"` : ""
      } />`
    : question.audioText
      ? `<div class="listening-panel">
          ${
            question.audioSrc
              ? `<audio class="native-audio" controls preload="metadata" src="${escapeAttribute(question.audioSrc)}"></audio>`
              : ""
          }
          <button class="audio-button" type="button" data-audio="${escapeAttribute(question.audioText)}" data-src="${question.audioSrc || ""}">▶ ${
            state.language === "ar" ? "تشغيل احتياطي" : "Backup Audio"
          }</button>
          <p>${state.language === "ar" ? "استمع ثم اختر الإجابة الصحيحة." : "Listen, then choose the best answer."}</p>
        </div>`
    : question.passage
      ? `<div class="passage">${question.passage}</div>`
      : "";

  elements.card.innerHTML = `
    <div class="${visual ? "question-layout" : ""}">
      ${visual}
      <div>
        <p class="question-text">${question.question}</p>
        <div class="options">
          ${question.options
            .map(
              (option, index) => `
              <button class="option ${answer === index ? "selected" : ""}" data-index="${index}" type="button">
                <span class="option-key">${String.fromCharCode(65 + index)}</span>
                <span>${option}</span>
              </button>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  elements.card.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => {
      state.answers[question.id] = Number(button.dataset.index);
      renderQuestion();
    });
  });

  const audioButton = elements.card.querySelector(".audio-button");
  if (audioButton) {
    audioButton.addEventListener("click", () => {
      const nativeAudio = elements.card.querySelector(".native-audio");
      playAudioPrompt(audioButton.dataset.audio, audioButton, audioButton.dataset.src, nativeAudio);
    });
  }
}

function getNextLabel() {
  return isReadyToShowResult() ? t("resultButton") : t("nextButton");
}

function isReadyToShowResult() {
  if (state.currentIndex !== state.questions.length - 1) return false;
  if (!state.adaptive) return true;
  return state.adaptive.phase === "verification";
}

function bilingual(en, ar) {
  return `${en}<span class="arabic-text" dir="rtl">${ar}</span>`;
}

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function playAudioPrompt(text, button, audioSrc, nativeAudio = null) {
  stopAudioPlayback();
  if (nativeAudio) {
    button.classList.add("playing");
    state.currentAudio = nativeAudio;
    nativeAudio.currentTime = 0;
    nativeAudio.onended = () => {
      button.classList.remove("playing");
      state.currentAudio = null;
    };
    nativeAudio.onerror = () => {
      button.classList.remove("playing");
      state.currentAudio = null;
      playSpeechFallback(text, button);
    };
    nativeAudio.play().catch(() => {
      button.classList.remove("playing");
      state.currentAudio = null;
      playSpeechFallback(text, button);
    });
    return;
  }

  if (audioSrc) {
    button.classList.add("playing");
    const audio = new Audio(new URL(audioSrc, window.location.href).href);
    audio.preload = "auto";
    state.currentAudio = audio;
    audio.onended = () => {
      button.classList.remove("playing");
      state.currentAudio = null;
    };
    audio.onerror = () => {
      button.classList.remove("playing");
      state.currentAudio = null;
      playSpeechFallback(text, button);
    };
    audio.play().catch(() => {
      button.classList.remove("playing");
      state.currentAudio = null;
      playSpeechFallback(text, button);
    });
    return;
  }

  playSpeechFallback(text, button);
}

function playSpeechFallback(text, button) {
  if (!("speechSynthesis" in window)) {
    alert("Audio playback is not available in this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  state.currentUtterance = utterance;
  utterance.lang = "en-US";
  const voice = getPreferredEnglishVoice();
  if (voice) utterance.voice = voice;
  utterance.rate = 0.82;
  utterance.pitch = 1;
  button.classList.add("playing");
  utterance.onend = () => {
    button.classList.remove("playing");
    state.currentUtterance = null;
  };
  utterance.onerror = () => {
    button.classList.remove("playing");
    state.currentUtterance = null;
  };
  window.speechSynthesis.speak(utterance);
}

function stopAudioPlayback() {
  if (state.currentAudio) {
    state.currentAudio.pause();
    state.currentAudio.currentTime = 0;
    state.currentAudio = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  state.currentUtterance = null;
  document.querySelectorAll("audio").forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
  document.querySelectorAll(".audio-button.playing").forEach((button) => button.classList.remove("playing"));
}

function getPreferredEnglishVoice() {
  const voices = window.speechSynthesis.getVoices();
  const preferredNames = [
    "samantha",
    "victoria",
    "karen",
    "moira",
    "tessa",
    "zira",
    "jenny",
    "aria",
    "natasha",
    "google us english",
    "google uk english female"
  ];
  return (
    voices.find((voice) => preferredNames.some((name) => voice.name.toLowerCase().includes(name))) ||
    voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en") && /female|woman|girl/i.test(voice.name)) ||
    voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en"))
  );
}

function goBack() {
  stopAudioPlayback();
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
}

function goNext() {
  stopAudioPlayback();
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  if (advanceAdaptiveTest()) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  rememberRecentQuestionIds(state.questions);
  state.testFinishedAt = Date.now();
  state.result = calculateScore(state.questions, state.answers);
  generateReport(state.result);
  showScreen("result");
}

function advanceAdaptiveTest() {
  const adaptive = state.adaptive;
  if (!adaptive) return false;

  if (adaptive.phase === "screening") {
    const score = evaluateLevelBlock(adaptive.blockStart, state.questions.length, 0);
    adaptive.levelScores.push(score);
    if (score.accuracy < 45 || !score.gatePass) {
      adaptive.finalLevel = 0;
      return appendVerificationQuestions(0);
    }
    return appendCoreLevel(ADAPTIVE_CONFIG.startLevel);
  }

  if (adaptive.phase === "core") {
    const level = adaptive.currentLevel;
    const score = evaluateLevelBlock(adaptive.blockStart, state.questions.length, level);
    adaptive.levelScores.push(score);

    if (score.cliff) {
      const lowerLevel = Math.max(level - 1, 0);
      const alreadyTestedLower = adaptive.levelScores.some((item) => item.level === lowerLevel);
      if (!adaptive.highestGoodLevel && level > 1 && !alreadyTestedLower) {
        return appendCoreLevel(lowerLevel);
      }
      adaptive.finalLevel = adaptive.highestGoodLevel || lowerLevel;
      return appendVerificationQuestions(adaptive.finalLevel);
    }

    if (isStablePass(score)) {
      adaptive.highestGoodLevel = Math.max(adaptive.highestGoodLevel, level);
      const nextLevel = Math.min(level + 1, 7);
      const alreadyTested = adaptive.levelScores.some((item) => item.level === nextLevel);
      const tooLong = state.questions.length >= ADAPTIVE_CONFIG.maxCoreQuestions;
      if (level < 7 && !alreadyTested && !tooLong) {
        return appendCoreLevel(nextLevel);
      }
      adaptive.finalLevel = level;
      return appendVerificationQuestions(level);
    }

    if (score.accuracy < 50) {
      const lowerLevel = Math.max(level - 1, 0);
      const alreadyTested = adaptive.levelScores.some((item) => item.level === lowerLevel);
      if (level > 1 && !alreadyTested) {
        return appendCoreLevel(lowerLevel);
      }
      adaptive.finalLevel = adaptive.highestGoodLevel || lowerLevel;
      return appendVerificationQuestions(adaptive.finalLevel);
    }

    const lowerLevel = Math.max(level - 1, 0);
    const alreadyTestedLower = adaptive.levelScores.some((item) => item.level === lowerLevel);
    if (!adaptive.highestGoodLevel && level > 1 && !alreadyTestedLower) {
      return appendCoreLevel(lowerLevel);
    }

    adaptive.finalLevel = adaptive.highestGoodLevel || lowerLevel;
    return appendVerificationQuestions(adaptive.finalLevel);
  }

  if (adaptive.phase === "verification") {
    const score = evaluateLevelBlock(adaptive.blockStart, state.questions.length, adaptive.verificationBaseLevel);
    adaptive.verificationScore = score;
    if ((score.accuracy < 50 || score.gateAccuracy < 50) && adaptive.finalLevel > 0) {
      adaptive.finalLevel -= 1;
    }
    return false;
  }

  return false;
}

function appendCoreLevel(level) {
  const adaptive = state.adaptive;
  const block = buildLevelBlock(state.questionBank, level, adaptive);
  if (!block.length) return false;
  adaptive.phase = "core";
  adaptive.currentLevel = level;
  adaptive.blockStart = state.questions.length;
  state.questions.push(...block);
  return true;
}

function appendVerificationQuestions(level) {
  const adaptive = state.adaptive;
  const block = buildVerificationBlock(state.questionBank, level, adaptive);
  if (!block.length) return false;
  adaptive.phase = "verification";
  adaptive.verificationBaseLevel = level;
  adaptive.blockStart = state.questions.length;
  state.questions.push(...block);
  return true;
}

function evaluateQuestionRange(start, end) {
  const items = state.questions.slice(start, end).filter((question) => question.type !== "speaking");
  const correct = items.filter((question) => state.answers[question.id] === question.answer).length;
  return {
    correct,
    total: items.length,
    percent: items.length ? Math.round((correct / items.length) * 100) : 0
  };
}

function evaluateLevelBlock(start, end, level) {
  const items = state.questions.slice(start, end).filter((question) => question.type !== "speaking");
  const correctItems = items.filter((question) => state.answers[question.id] === question.answer);
  const gateItems = items.filter((question) => question.isGateQuestion);
  const gateCorrect = gateItems.filter((question) => state.answers[question.id] === question.answer).length;
  const skillScores = {};

  ["vocabulary", "grammar", "reading", "listening"].forEach((skill) => {
    const skillItems = items.filter((question) => question.type === skill || question.skill === skill);
    const skillCorrect = skillItems.filter((question) => state.answers[question.id] === question.answer).length;
    skillScores[skill] = {
      correct: skillCorrect,
      total: skillItems.length,
      accuracy: skillItems.length ? Math.round((skillCorrect / skillItems.length) * 100) : null
    };
  });

  const accuracy = items.length ? Math.round((correctItems.length / items.length) * 100) : 0;
  const gateAccuracy = gateItems.length ? Math.round((gateCorrect / gateItems.length) * 100) : accuracy;
  const grammarLow = skillScores.grammar.total > 0 && skillScores.grammar.accuracy < 50;
  const readingLow = skillScores.reading.total > 0 && skillScores.reading.accuracy < 50;

  return {
    level,
    rawScore: correctItems.length,
    total: items.length,
    accuracy,
    gateCorrect,
    gateTotal: gateItems.length,
    gateAccuracy,
    gatePass: gateAccuracy >= 60,
    skillScores,
    confidence: Math.round((accuracy + gateAccuracy) / 2),
    stablePass: accuracy >= 65 && gateAccuracy >= 60 && !grammarLow && !readingLow,
    nearPass: accuracy >= 55 && accuracy < 65 && gateAccuracy >= 40,
    cliff: accuracy < 45 || gateAccuracy < 40,
    grammarLow,
    readingLow
  };
}

function isStablePass(block) {
  return block.stablePass;
}

function calculateScore(questions, answers) {
  const sections = {};

  Object.keys(PARTS).forEach((type) => {
    sections[type] = { earned: 0, possible: 0, percent: 0 };
  });

  questions.forEach((question) => {
    const selected = answers[question.id];

    if (question.type === "speaking") {
      const value = question.scores[selected] || 0;
      sections.speaking.earned += value;
      sections.speaking.possible += Math.max(...question.scores);
      return;
    }

    sections[question.type].possible += question.points;
    if (selected === question.answer) {
      sections[question.type].earned += question.points;
    }
  });

  Object.keys(sections).forEach((type) => {
    const section = sections[type];
    section.percent = section.possible ? Math.round((section.earned / section.possible) * 100) : 0;
  });

  const rawWeightedScore = Math.round(
    Object.entries(PARTS).reduce((total, [type, config]) => total + sections[type].percent * config.weight, 0)
  );

  const recommendation = calculateRecommendedLevel(state.adaptive?.levelScores || [], state.adaptive?.verificationScore, questions, answers);
  const adaptiveLevel = recommendation.level;
  const baseLevel =
    adaptiveLevel !== null && adaptiveLevel !== undefined
      ? LEVEL_BANDS.find((band) => band.level === adaptiveLevel)
      : getBaseLevel(rawWeightedScore);
  const placementScore = Math.round((baseLevel.min + baseLevel.max) / 2);
  const adjusted = {
    ...baseLevel,
    label: baseLevel.label,
    note: recommendation.note || recommendLevel(baseLevel, placementScore, sections.speaking.percent).note
  };
  const diagnostics = analyzePerformance(questions, answers, sections, adjusted.level);
  const timing = calculateTimingProfile(questions.length);

  return {
    weightedScore: placementScore,
    rawWeightedScore,
    sections,
    baseLevel,
    level: adjusted.level,
    label: adjusted.label,
    cefr: adjusted.cefr,
    pathLabel: adjusted.pathLabel,
    note: adjusted.note,
    challengeLevel: recommendation.challengeLevel,
    skillProfile: recommendation.skillProfile,
    reason: recommendation.reason,
    reasonAr: recommendation.reasonAr,
    nextStep: recommendation.nextStep,
    nextStepAr: recommendation.nextStepAr,
    teacherNote: recommendation.teacherNote,
    teacherNoteAr: recommendation.teacherNoteAr,
    timing,
    diagnostics,
    strengths: getStrengths(sections, diagnostics),
    improvements: getImprovements(sections, diagnostics),
    suggestions: getSuggestions(sections, adjusted.level, diagnostics)
  };
}

function calculateTimingProfile(questionCount) {
  const startedAt = state.testStartedAt || Date.now();
  const finishedAt = state.testFinishedAt || Date.now();
  const elapsedMinutes = Math.max(1, Math.ceil((finishedAt - startedAt) / 60000));
  const expectedMinutes = Math.max(4, Math.ceil(questionCount * 0.5));
  const isSlow = elapsedMinutes >= expectedMinutes + 5 || elapsedMinutes >= expectedMinutes * 1.5;
  const isFast = elapsedMinutes <= Math.max(3, Math.floor(expectedMinutes * 0.55));

  if (isSlow) {
    return {
      status: "slow",
      elapsedMinutes,
      expectedMinutes,
      text: `The student completed ${questionCount} questions in ${elapsedMinutes} minutes. The expected time is about ${expectedMinutes} minutes, so answer speed and automatic recall may need support even when the answers are correct.`,
      textAr: `أكمل الطالب ${questionCount} سؤالاً في ${elapsedMinutes} دقيقة. الوقت المتوقع حوالي ${expectedMinutes} دقيقة، لذلك قد يحتاج إلى تحسين سرعة الإجابة واستدعاء المعلومات بثقة حتى إذا كانت الإجابات صحيحة.`
    };
  }

  if (isFast) {
    return {
      status: "fast",
      elapsedMinutes,
      expectedMinutes,
      text: `The student completed ${questionCount} questions in ${elapsedMinutes} minutes. The pace was faster than expected, so the result should be read together with accuracy and classroom performance.`,
      textAr: `أكمل الطالب ${questionCount} سؤالاً في ${elapsedMinutes} دقيقة. كان الأداء أسرع من المتوقع، لذلك يُفضّل قراءة النتيجة مع الدقة والأداء الصفي.`
    };
  }

  return {
    status: "expected",
    elapsedMinutes,
    expectedMinutes,
    text: `The student completed ${questionCount} questions in ${elapsedMinutes} minutes, which is within the expected time of about ${expectedMinutes} minutes.`,
    textAr: `أكمل الطالب ${questionCount} سؤالاً في ${elapsedMinutes} دقيقة، وهو ضمن الوقت المتوقع تقريباً وهو ${expectedMinutes} دقيقة.`
  };
}

function calculateRecommendedLevel(levelScores, verificationScore, questions, answers) {
  const adaptiveFinal = state.adaptive?.finalLevel;
  const sortedScores = [...levelScores].sort((a, b) => a.level - b.level);
  let stableLevel = 0;
  let challengeLevel = null;

  sortedScores.forEach((block) => {
    if (block.cliff) return;
    if (block.stablePass) {
      stableLevel = Math.max(stableLevel, block.level);
      return;
    }
    if (block.nearPass && block.level === stableLevel + 1) {
      challengeLevel = block.level;
    }
  });

  if (adaptiveFinal !== null && adaptiveFinal !== undefined) {
    stableLevel = Math.min(Math.max(stableLevel, adaptiveFinal), adaptiveFinal);
  }

  if (verificationScore && (verificationScore.accuracy < 50 || verificationScore.gateAccuracy < 50)) {
    stableLevel = Math.max(stableLevel - 1, 0);
  }

  const skillProfile = calculateSkillProfile(questions, answers);
  const skillLevels = {
    vocabulary: levelNumberFromLabel(skillProfile.vocabulary),
    grammar: levelNumberFromLabel(skillProfile.grammar),
    reading: levelNumberFromLabel(skillProfile.reading)
  };
  stableLevel = calculateBalancedLevel(stableLevel, skillLevels);

  const nextScore = sortedScores.find((block) => block.level === stableLevel + 1);
  if (!challengeLevel && nextScore?.nearPass) challengeLevel = nextScore.level;
  if (challengeLevel !== null && challengeLevel <= stableLevel) challengeLevel = null;

  const band = LEVEL_BANDS.find((item) => item.level === stableLevel) || LEVEL_BANDS[0];
  const challengeBand = challengeLevel !== null ? LEVEL_BANDS.find((item) => item.level === challengeLevel) : null;
  const grammarLabel = skillProfile.grammar || "Level 0";
  const readingLabel = skillProfile.reading || "Level 0";
  const vocabularyLabel = skillProfile.vocabulary || "Level 0";
  const reason =
    stableLevel === 0
      ? "The student needs a stronger foundation in letter sounds, simple words, and very short classroom English before moving to Level 1."
      : `The recommendation balances vocabulary, grammar, and reading evidence. Vocabulary suggests ${vocabularyLabel}, grammar is around ${grammarLabel}, and reading is around ${readingLabel}. The final level is kept realistic so one strong skill does not place the student too high, and one weaker skill does not erase the other evidence.`;

  const nextStep =
    stableLevel === 0
      ? "Build letter sounds, simple classroom words, and short spoken instructions first. Move to Level 1 when the student can read and understand very simple questions independently."
      : challengeBand
        ? `Start with ${band.pathLabel}. The student may try selected ${challengeBand.pathLabel} tasks with teacher support after reviewing the weaker skill areas.`
        : `Start with ${band.pathLabel} and build accuracy before moving to the next level.`;

  const teacherNote =
    stableLevel === 0
      ? "This student needs a gentle foundation stage first. Start with letter sounds, basic words, and simple classroom English, then move to Level 1 when basic reading is more independent."
      : challengeBand
        ? `The student is most stable at ${band.pathLabel}, with some readiness for selected ${challengeBand.pathLabel} tasks. Start with ${band.pathLabel} and add higher-level tasks gradually if classroom performance is strong.`
        : `The student is stable on the core tasks for ${band.pathLabel}. Starting here keeps the level realistic and avoids placing the student too high based on isolated vocabulary strengths.`;

  return {
    level: stableLevel,
    challengeLevel,
    note:
      stableLevel === 0
        ? "Start with foundational English before moving to Level 1."
        : challengeBand
          ? `Stable recommendation: ${band.pathLabel}. Challenge option: ${challengeBand.pathLabel} with support.`
          : `Stable recommendation: ${band.pathLabel}.`,
    skillProfile,
    reason,
    reasonAr: resultReasonAr(stableLevel),
    nextStep,
    nextStepAr: resultNextStepAr(stableLevel, band, challengeBand),
    teacherNote,
    teacherNoteAr: resultTeacherNoteAr(stableLevel, band, challengeBand)
  };
}

function resultReasonAr(level) {
  if (level === 0) {
    return "يحتاج الطالب إلى تقوية الأساسيات مثل أصوات الحروف والكلمات البسيطة وتعليمات الصف القصيرة قبل الانتقال إلى المستوى الأول.";
  }
  return "يُظهر الطالب ثباتاً مناسباً في هذا المستوى. تم اختيار المستوى بحذر لأن الانتقال إلى المستوى التالي يحتاج إلى ثبات أوضح في القواعد والقراءة.";
}

function resultNextStepAr(level, band, challengeBand) {
  if (level === 0) {
    return "ابدأ بأصوات الحروف والكلمات الصفية البسيطة والتعليمات القصيرة، ثم انتقل إلى المستوى الأول عندما تصبح القراءة الأساسية أكثر استقلالية.";
  }
  if (challengeBand) {
    return `ابدأ من ${band.pathLabel}، ويمكن تجربة بعض مهام ${challengeBand.pathLabel} بدعم من المعلم إذا كان الأداء الصفي قوياً.`;
  }
  return `ابدأ من ${band.pathLabel} وركّز على الدقة والثبات قبل الانتقال إلى المستوى التالي.`;
}

function resultTeacherNoteAr(level, band, challengeBand) {
  if (level === 0) {
    return "يناسب الطالب مساراً تأسيسياً لطيفاً قبل المستوى الأول، مع التركيز على الثقة والقراءة الأساسية.";
  }
  if (challengeBand) {
    return `المستوى الأكثر ثباتاً هو ${band.pathLabel}، مع إمكانية تجربة مهام مختارة من ${challengeBand.pathLabel} تدريجياً.`;
  }
  return `يوصى بالبدء من ${band.pathLabel} لأن أداء الطالب في المهام الأساسية لهذا المستوى أكثر ثباتاً.`;
}

function calculateBalancedLevel(evidenceLevel, skillLevels) {
  const vocabulary = clampLevel(skillLevels.vocabulary);
  const grammar = clampLevel(skillLevels.grammar);
  const reading = clampLevel(skillLevels.reading);
  const levels = [vocabulary, grammar, reading].sort((a, b) => a - b);
  const weakest = levels[0];
  const middle = levels[1];
  const grammarReadingFloor = Math.min(grammar, reading);

  if (vocabulary === 0 && grammar === 0 && reading === 0) return 0;

  const weightedSkillLevel = Math.floor((vocabulary + grammar * 2 + reading * 2) / 5);
  let candidate = Math.max(evidenceLevel, weightedSkillLevel);

  const coreSkillCap = grammarReadingFloor + 1;
  const vocabularyCap = vocabulary === 0 ? 2 : vocabulary + 2;
  const gapCap = weakest + 2;

  candidate = Math.min(candidate, middle, coreSkillCap, vocabularyCap, gapCap, 7);

  if (candidate === 0 && [vocabulary, grammar, reading].filter((level) => level >= 2).length >= 2) {
    candidate = 1;
  }

  return clampLevel(candidate);
}

function clampLevel(level) {
  return Math.max(0, Math.min(7, Number(level) || 0));
}

function calculateSkillProfile(questions, answers) {
  const profile = {};

  ["vocabulary", "grammar", "reading", "listening"].forEach((skill) => {
    const skillQuestions = questions.filter((question) => (question.skill || question.type) === skill);
    let highest = null;

    for (let level = 0; level <= 7; level += 1) {
      const levelQuestions = skillQuestions.filter((question) => getQuestionPrepareLevel(question) === level);
      if (!levelQuestions.length) continue;
      const correct = levelQuestions.filter((question) => answers[question.id] === question.answer).length;
      const accuracy = Math.round((correct / levelQuestions.length) * 100);
      if (accuracy >= 60) highest = level;
    }

    profile[skill] = highest === null ? LEVEL_BANDS[0].pathLabel : LEVEL_BANDS.find((band) => band.level === highest).pathLabel;
  });

  return profile;
}

function levelNumberFromLabel(label) {
  if (!label) return 0;
  const match = String(label).match(/Level\s+([0-7])/i);
  return match ? Number(match[1]) : 0;
}

function analyzePerformance(questions, answers, sections, level) {
  const missed = questions.filter((question) => {
    const selected = answers[question.id];
    if (question.type === "speaking") return false;
    return selected !== question.answer;
  });
  const correct = questions.filter((question) => question.type !== "speaking" && answers[question.id] === question.answer);

  const byType = {};
  const byDifficulty = {};
  [...missed].forEach((question) => {
    byType[question.type] = (byType[question.type] || 0) + 1;
    byDifficulty[question.difficulty] = (byDifficulty[question.difficulty] || 0) + 1;
  });

  const weakType = Object.entries(sections)
    .filter(([type]) => type !== "speaking")
    .sort((a, b) => a[1].percent - b[1].percent)[0]?.[0];

  return {
    level,
    missed,
    correct,
    byType,
    byDifficulty,
    weakType,
    missedIds: missed.map((question) => question.id),
    missedTexts: missed.map((question) => `${question.type}: ${question.question}`).slice(0, 6)
  };
}

function getBaseLevel(score) {
  return LEVEL_BANDS.find((band) => score >= band.min && score <= band.max);
}

function recommendLevel(band, score, speakingPercent) {
  const nearTop = band.max - score <= 3;
  const nearBottom = score - band.min <= 3;

  if (nearTop && speakingPercent >= 80 && band.level >= 1 && band.level < 7) {
    const next = LEVEL_BANDS.find((item) => item.level === band.level + 1);
    return {
      ...band,
      label: `${band.label}+`,
      note: `Strong speaking confidence suggests the student may move toward ${next.label} with support.`
    };
  }

  if (nearBottom && speakingPercent <= 25 && band.level > 0) {
    return {
      ...band,
      note: `A short confidence-building start is recommended before moving faster through this level.`
    };
  }

  if (band.level === 0) {
    return {
      ...band,
      note: "Start with letter sounds, basic decoding, and simple word reading to build confidence."
    };
  }

  return {
    ...band,
    note: "This level gives the best balance of confidence, challenge, and classroom readiness."
  };
}

function getStrengths(sections, diagnostics) {
  const strengths = [];
  if (sections.vocabulary.possible && sections.vocabulary.percent >= 60) strengths.push("Good daily and school-life vocabulary");
  if (sections.listening.possible && sections.listening.percent >= 60) strengths.push("Understands short spoken instructions and details");
  if (sections.grammar.possible && sections.grammar.percent >= 60) strengths.push("Uses key grammar patterns in practical situations");
  if (sections.reading.possible && sections.reading.percent >= 60) strengths.push("Understands short reading texts and main ideas");
  if (sections.speaking.possible && sections.speaking.percent >= 60) strengths.push("Can communicate ideas with growing confidence");
  if (diagnostics.correct.some((question) => question.difficulty === "hard")) strengths.push("Can handle some higher-level challenge questions");
  if (strengths.length < 3) strengths.push("Shows readiness to build English step by step");
  return strengths.slice(0, 3);
}

function getImprovements(sections, diagnostics) {
  const areas = [];
  if (sections.listening.possible && sections.listening.percent < 70) areas.push("Listening for instructions and key details");
  if (sections.grammar.possible && sections.grammar.percent < 70) areas.push("Grammar accuracy in real-life sentences");
  if (sections.reading.possible && sections.reading.percent < 70) areas.push("Reading for detail and implied meaning");
  if (sections.vocabulary.possible && sections.vocabulary.percent < 70) areas.push("Topic vocabulary for school, travel, and opinions");
  if (sections.speaking.possible && sections.speaking.percent < 70) areas.push("Speaking confidence and longer answers");
  if ((diagnostics.byDifficulty.preA1 || 0) >= 2) areas.unshift("Letter sounds, basic words, and early decoding");
  if ((diagnostics.byDifficulty.hard || 0) >= 3) areas.push("Handling longer ideas, opinions, and implied meaning");
  if (areas.length < 3) areas.push("Using more precise phrases when explaining ideas");
  return areas.slice(0, 3);
}

function getSuggestions(sections, level, diagnostics) {
  const suggestions = [];

  if (level === 0 || (diagnostics.byDifficulty.preA1 || 0) >= 2) {
    suggestions.push("Start with letter sounds, short vowel words, and simple classroom words read aloud.");
  }

  if (diagnostics.weakType === "listening" || (sections.listening.possible && sections.listening.percent < 65)) {
    suggestions.push("Listen to short English instructions twice, then write the key word you heard before choosing an answer.");
  }

  if (diagnostics.weakType === "grammar" || (sections.grammar.possible && sections.grammar.percent < 65)) {
    const missedConditional = diagnostics.missed.some((question) => /if|would|will|had|condition/i.test(question.question));
    suggestions.push(
      missedConditional
        ? "Practise condition sentences with real school examples, such as plans, rules, and project results."
        : "Review grammar through full real-life sentences, focusing on the patterns missed in this test."
    );
  }

  if (diagnostics.weakType === "reading" || (sections.reading.possible && sections.reading.percent < 65)) {
    const missedHardReading = diagnostics.missed.some((question) => question.type === "reading" && question.difficulty === "hard");
    suggestions.push(
      missedHardReading
        ? "Read short paragraphs and answer one inference question: What does the writer probably mean?"
        : "Read one short text daily and underline the sentence that proves your answer."
    );
  }

  if (diagnostics.weakType === "vocabulary" || (sections.vocabulary.possible && sections.vocabulary.percent < 65)) {
    suggestions.push("Build a small topic word bank for school, travel, technology, feelings, and opinions.");
  }

  if (sections.speaking.possible && sections.speaking.percent < 45) {
    suggestions.push("Start with simple spoken answers, then add one reason to support your answer.");
  }

  if (level >= 5 && sections.reading.possible && sections.reading.percent >= 70) {
    suggestions.push("Read short articles and explain the main idea plus one supporting detail in your own words.");
  }

  if (!suggestions.length) {
    suggestions.push("Keep reading short English texts and summarise the main idea in one sentence.");
    suggestions.push("Use new vocabulary in spoken answers, not only in written exercises.");
    suggestions.push("Try one higher-level listening or reading task each week to keep building challenge readiness.");
  }

  return dedupe(suggestions).slice(0, 3);
}

function dedupe(items) {
  return [...new Set(items)];
}

function generateReport(result) {
  const markup = buildReportMarkup(result, false);
  elements.result.innerHTML = markup;
  elements.exportMount.innerHTML = buildReportMarkup(result, true);

  document.querySelector("#restart-test").addEventListener("click", restartTest);
  document.querySelector("#download-report").addEventListener("click", focusResultImage);
  document.querySelector("#copy-result").addEventListener("click", copyResultText);
  renderResultImagePreview(result);
}

function buildReportMarkup(result, exportMode) {
  const scoreItems = Object.entries(result.sections)
    .filter(([type, section]) => section.possible > 0 && type !== "listening")
    .map(
      ([type, section]) => `
      <div class="skill-meter">
        <span>${PARTS[type].title}<span class="arabic-text" dir="rtl">${PARTS[type].titleAr}</span></span>
        <strong>${result.skillProfile?.[type] || `${section.percent}%`}</strong>
      </div>`
    )
    .join("");

  const level = result.label;
  const wrapperClass = exportMode ? "export-report" : "";
  const nextBand = LEVEL_BANDS.find((item) => item.level === Math.min(result.level + 1, 7));

  return `
    <div class="${wrapperClass}">
      <article id="${exportMode ? "report-card-export" : "report-card"}" class="result-card">
        <img src="assets/51talk-logo.png" alt="" class="report-watermark" />
        <section class="result-hero">
          <img src="assets/51talk-logo.png" alt="Ruwaud" class="report-logo" />
          <div>
            <p class="eyebrow">${t("resultEyebrow")} <span class="arabic-text" dir="rtl">${t("resultEyebrowAr")}</span></p>
            <h2>${t("recommendedLevel")} <span class="arabic-text" dir="rtl">${t("recommendedLevelAr")}</span></h2>
            <p class="lead">${result.note}<span class="arabic-text" dir="rtl">${noteAr(result)}</span></p>
          </div>
          <div class="level-badge">
            <span>${result.cefr}</span>
            <strong>${level}</strong>
          </div>
        </section>
        <section class="result-body">
          <div class="report-section">
            <h3>${t("strengths")} <span class="arabic-text" dir="rtl">${t("strengthsAr")}</span></h3>
            <ul class="report-list">${result.strengths.map((item) => `<li>✓ ${item}<span class="arabic-text" dir="rtl">${lineAr(item)}</span></li>`).join("")}</ul>
          </div>
          <div class="report-section">
            <h3>${t("improve")} <span class="arabic-text" dir="rtl">${t("improveAr")}</span></h3>
            <ul class="report-list">${result.improvements.map((item) => `<li>• ${item}<span class="arabic-text" dir="rtl">${lineAr(item)}</span></li>`).join("")}</ul>
          </div>
          <div class="report-section full">
            <h3>${t("path")} <span class="arabic-text" dir="rtl">${t("pathAr")}</span></h3>
            <div class="pathway">
              <span>${result.pathLabel}</span>
              <span>↓</span>
              <span>${nextBand.pathLabel}</span>
            </div>
            <h3 class="subsection-title">Skill Profile</h3>
            <div class="skill-grid">${scoreItems}</div>
          </div>
          <div class="report-section full">
            <h3>Why this level?</h3>
            <p class="report-note">${result.reason}<span class="arabic-text" dir="rtl">${result.reasonAr}</span></p>
          </div>
          <div class="report-section full">
            <h3>Next Step</h3>
            <p class="report-note">${result.nextStep}<span class="arabic-text" dir="rtl">${result.nextStepAr}</span></p>
          </div>
          <div class="report-section full">
            <h3>Test Pace</h3>
            <p class="report-note">${result.timing.text}<span class="arabic-text" dir="rtl">${result.timing.textAr}</span></p>
          </div>
          <div class="report-section full">
            <h3>Teacher/Sales Note</h3>
            <p class="report-note">${result.teacherNote}<span class="arabic-text" dir="rtl">${result.teacherNoteAr}</span></p>
          </div>
          <div class="report-section full">
            <h3>${t("suggestions")} <span class="arabic-text" dir="rtl">${t("suggestionsAr")}</span></h3>
            <ul class="report-list">${result.suggestions.map((item) => `<li>✓ ${item}<span class="arabic-text" dir="rtl">${lineAr(item)}</span></li>`).join("")}</ul>
          </div>
        </section>
        ${
          exportMode
            ? ""
            : `<div class="result-actions">
                <button id="download-report" class="primary-button">${t("downloadButton")}</button>
                <button id="copy-result" class="secondary-button">${t("copyButton")}</button>
                <button id="restart-test" class="secondary-button">${t("restartButton")}</button>
              </div>`
        }
        ${
          exportMode
            ? ""
            : `<section id="result-image-panel" class="result-image-panel" aria-live="polite">
                <div class="result-image-heading">
                  <h3>${t("saveImageTitle")}</h3>
                  <p>${t("saveImageHint")}</p>
                </div>
                <div class="result-image-frame">
                  <div class="save-callout">
                    <div>
                      <strong>${t("saveImageCallout")} <span aria-hidden="true">↓</span></strong>
                      <span dir="rtl">${t("saveImageCalloutAr")} <span aria-hidden="true">↓</span></span>
                    </div>
                  </div>
                  <p id="image-status">${t("imagePreparing")}</p>
                  <img id="result-save-image" alt="Ruwaud English Level Test result" class="hidden" />
                </div>
              </section>`
        }
      </article>
    </div>
  `;
}

async function renderResultImagePreview(result) {
  const image = document.querySelector("#result-save-image");
  const status = document.querySelector("#image-status");
  const button = document.querySelector("#download-report");
  if (!image || !status || !button) return;

  button.disabled = true;
  status.textContent = t("imagePreparing");

  try {
    const canvas = await drawResultCanvas(state.result);
    image.src = canvas.toDataURL("image/png");
    image.classList.remove("hidden");
    status.classList.add("hidden");
    document.querySelector("#result-image-panel")?.classList.add("ready");
    button.disabled = false;
    button.textContent = t("downloadButton");
  } catch (error) {
    status.textContent = "Image could not be prepared. Please use Copy Result Text.";
  }
}

function focusResultImage() {
  const panel = document.querySelector("#result-image-panel");
  const image = document.querySelector("#result-save-image");
  if (!panel || !image) return;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  panel.classList.add("attention");
  window.setTimeout(() => panel.classList.remove("attention"), 1200);
}

async function drawResultCanvas(result) {
  const canvas = document.createElement("canvas");
  canvas.width = 1500;
  canvas.height = 5200;
  const ctx = canvas.getContext("2d");
  const nextBand = LEVEL_BANDS.find((item) => item.level === Math.min(result.level + 1, 7));

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let y = drawEnglishReportBlock(ctx, result, nextBand, 0);
  y += 36;
  ctx.fillStyle = "#d8e5f2";
  ctx.fillRect(72, y, 1356, 3);
  y += 82;
  y = drawArabicReportBlock(ctx, result, nextBand, y);

  return cropCanvas(canvas, Math.min(canvas.height, Math.ceil(y + 76)));
}

function drawEnglishReportBlock(ctx, result, nextBand, top) {
  ctx.fillStyle = "#e9f4ff";
  ctx.fillRect(0, top, 1500, 420);
  drawCanvasLogo(ctx, 72, top + 58, 270, 132);

  drawCanvasBadge(ctx, result, 1040, top + 72);

  ctx.fillStyle = "#1f5f99";
  ctx.font = "700 38px Arial";
  ctx.fillText("Your Placement Result", 72, top + 270);
  ctx.fillStyle = "#14345c";
  ctx.font = "800 72px Arial";
  ctx.fillText("Recommended Level", 72, top + 358);
  ctx.fillStyle = "#2d3b50";
  ctx.font = "32px Arial";
  let y = wrapCanvasText(ctx, result.note, 72, top + 455, 1260, 44);

  const strengthsY = drawCanvasSection(ctx, "Your Strengths", result.strengths, 72, y + 56, 620);
  const improveY = drawCanvasSection(ctx, "Areas to Improve", result.improvements, 790, y + 56, 620);
  y = Math.max(strengthsY, improveY) + 38;

  y = drawCanvasPath(ctx, "Recommended Learning Path", [result.pathLabel, nextBand.pathLabel], y, false);
  y = drawCanvasSkillProfile(ctx, result, y, false);
  y = drawCanvasSection(ctx, "Test Pace", [result.timing.text], 72, y + 42, 1320);
  y = drawCanvasSection(ctx, "Learning Suggestions", result.suggestions, 72, y + 42, 1320);

  ctx.fillStyle = "#8aa0b8";
  ctx.font = "24px Arial";
  ctx.fillText("Ruwaud English Level Test", 72, y + 18);
  return y + 58;
}

function drawArabicReportBlock(ctx, result, nextBand, top) {
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(0, top, 1500, 420);
  drawCanvasLogo(ctx, 1158, top + 58, 270, 132);

  drawCanvasBadge(ctx, result, 120, top + 72);

  ctx.fillStyle = "#1f5f99";
  ctx.font = "700 38px Arial";
  drawRtlText(ctx, "نتيجة تحديد المستوى", 1428, top + 270, 760, 44);
  ctx.fillStyle = "#14345c";
  ctx.font = "800 72px Arial";
  drawRtlText(ctx, "المستوى المقترح", 1428, top + 358, 850, 82);
  ctx.fillStyle = "#2d3b50";
  ctx.font = "32px Arial";
  let y = drawRtlText(ctx, noteAr(result), 1428, top + 455, 1260, 44);

  const strengthsY = drawCanvasSection(ctx, "نقاط القوة", result.strengths.map(lineAr), 790, y + 56, 620, true);
  const improveY = drawCanvasSection(ctx, "نقاط تحتاج إلى تطوير", result.improvements.map(lineAr), 72, y + 56, 620, true);
  y = Math.max(strengthsY, improveY) + 38;

  y = drawCanvasPath(ctx, "مسار التعلم المقترح", [result.pathLabel, nextBand.pathLabel], y, true);
  y = drawCanvasSkillProfile(ctx, result, y, true);
  y = drawCanvasSection(ctx, "سرعة إكمال الاختبار", [result.timing.textAr], 72, y + 42, 1320, true);
  y = drawCanvasSection(ctx, "نصائح للتعلم", result.suggestions.map(lineAr), 72, y + 42, 1320, true);

  ctx.fillStyle = "#8aa0b8";
  ctx.font = "24px Arial";
  drawRtlText(ctx, "Ruwaud English Level Test", 1428, y + 18, 600, 32);
  return y + 58;
}

function drawCanvasBadge(ctx, result, x, y) {
  ctx.fillStyle = "#14345c";
  roundRect(ctx, x, y, 330, 250, 24, true);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "700 42px Arial";
  ctx.fillText(result.cefr, x + 165, y + 86);
  ctx.font = "800 56px Arial";
  wrapCanvasText(ctx, result.label, x + 165, y + 166, 270, 60, "center");
  ctx.textAlign = "left";
}

function drawCanvasSection(ctx, title, items, x, y, width, rtl = false) {
  ctx.font = "32px Arial";
  const itemHeight = items.reduce((total, item) => total + canvasTextLineCount(ctx, item, width - 114) * 42 + 28, 0);
  const cardHeight = Math.max(190, 126 + itemHeight);
  roundRect(ctx, x, y - 52, width, cardHeight, 18, true, "#ffffff", "#d8e5f2");
  ctx.fillStyle = "#14345c";
  ctx.font = "800 38px Arial";
  if (rtl) {
    drawRtlText(ctx, title, x + width - 34, y, width - 68, 42);
  } else {
    ctx.fillText(title, x + 34, y);
  }
  y += 74;
  items.forEach((item) => {
    ctx.fillStyle = "#2d3b50";
    ctx.font = "32px Arial";
    if (rtl) {
      drawRtlText(ctx, "✓", x + width - 34, y, 40, 40);
      y = drawRtlText(ctx, item, x + width - 80, y, width - 114, 42);
    } else {
      ctx.fillText("✓", x + 34, y);
      y = wrapCanvasText(ctx, item, x + 80, y, width - 114, 42);
    }
    y += 28;
  });
  return y + 20;
}

function drawCanvasPath(ctx, title, labels, y, rtl) {
  ctx.fillStyle = "#14345c";
  ctx.font = "800 38px Arial";
  if (rtl) drawRtlText(ctx, title, 1428, y, 1200, 42);
  else ctx.fillText(title, 72, y);

  let x = rtl ? 1428 : 72;
  y += 62;
  labels.forEach((label, index) => {
    const width = Math.min(380, 54 + ctx.measureText(label).width);
    if (rtl) {
      x -= width;
      drawPathPill(ctx, label, x, y, width);
      x -= 18;
      if (index < labels.length - 1) {
        x -= 70;
        drawPathPill(ctx, "↓", x, y, 70);
        x -= 18;
      }
    } else {
      drawPathPill(ctx, label, x, y, width);
      x += width + 18;
      if (index < labels.length - 1) {
        drawPathPill(ctx, "↓", x, y, 70);
        x += 88;
      }
    }
  });
  return y + 128;
}

function drawCanvasSkillProfile(ctx, result, y, rtl) {
  ctx.fillStyle = "#14345c";
  ctx.font = "800 38px Arial";
  if (rtl) drawRtlText(ctx, "ملف المهارات", 1428, y, 1200, 42);
  else ctx.fillText("Skill Profile", 72, y);
  y += 44;

  Object.entries(result.sections).filter(([, section]) => section.possible > 0).forEach(([type, section], index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = rtl ? 1038 - col * 455 : 72 + col * 455;
    const rowY = y + row * 130;
    roundRect(ctx, x, rowY, 390, 94, 16, true, "#f5f9fd", "#d8e5f2");
    ctx.fillStyle = "#5e6d82";
    ctx.font = "700 26px Arial";
    const label = rtl ? PARTS[type].titleAr : PARTS[type].title;
    if (rtl) drawRtlText(ctx, label, x + 360, rowY + 38, 250, 30);
    else ctx.fillText(label, x + 24, rowY + 38);
    ctx.fillStyle = "#14345c";
    ctx.font = "800 34px Arial";
    const profileValue = result.skillProfile?.[type] || `${section.percent}%`;
    if (rtl) drawRtlText(ctx, profileValue, x + 360, rowY + 70, 250, 34);
    else ctx.fillText(profileValue, x + 24, rowY + 68);
  });

  return y + 290;
}

function drawRtlText(ctx, text, x, y, maxWidth, lineHeight) {
  if (!text) return y;
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  const words = String(text).split(" ");
  let line = "";
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y);
  ctx.restore();
  return y + lineHeight;
}

function cropCanvas(source, height) {
  const cropped = document.createElement("canvas");
  cropped.width = source.width;
  cropped.height = height;
  const croppedCtx = cropped.getContext("2d");
  croppedCtx.drawImage(source, 0, 0, source.width, height, 0, 0, source.width, height);
  return cropped;
}

function drawCanvasLogo(ctx, x, y, width, height) {
  roundRect(ctx, x, y, width, height, 24, true, "#ffe100");
  ctx.fillStyle = "#05aeef";
  ctx.font = "800 52px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Ruwaud", x + width / 2, y + height / 2 + 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function canvasTextLineCount(ctx, text, maxWidth) {
  const words = String(text).split(" ");
  let line = "";
  let lines = 1;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      line = word;
      lines += 1;
    } else {
      line = testLine;
    }
  }
  return lines;
}

function drawPathPill(ctx, text, x, y, customWidth = null) {
  const width = customWidth || (text === "↓" ? 70 : Math.min(300, 42 + ctx.measureText(text).width));
  roundRect(ctx, x, y, width, 68, 16, true, "#e9f4ff", "#d8e5f2");
  ctx.fillStyle = "#14345c";
  ctx.font = "800 28px Arial";
  ctx.textAlign = "center";
  ctx.fillText(text, x + width / 2, y + 44);
  ctx.textAlign = "left";
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, align = "left") {
  const words = String(text).split(" ");
  let line = "";
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      if (align === "center") ctx.fillText(line, x, y);
      else ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y);
  return y + lineHeight;
}

function roundRect(ctx, x, y, width, height, radius, fill, fillStyle = "#14345c", strokeStyle = null) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function drawContainImage(ctx, image, x, y, width, height) {
  const ratio = Math.min(width / image.width, height / image.height);
  const drawWidth = image.width * ratio;
  const drawHeight = image.height * ratio;
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

async function copyResultText() {
  const button = document.querySelector("#copy-result");
  const text = buildResultText(state.result);

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      copyWithTextarea(text);
    }
    button.textContent = t("copiedButton");
    setTimeout(() => {
      button.textContent = t("copyButton");
    }, 1600);
  } catch (error) {
    copyWithTextarea(text);
    button.textContent = t("copiedButton");
    setTimeout(() => {
      button.textContent = t("copyButton");
    }, 1600);
  }
}

function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function buildResultText(result) {
  if (!result) return "";

  return [
    "Ruwaud English Level Test",
    "",
    `Recommended Level: ${result.label}`,
    `CEFR: ${result.cefr}`,
    result.challengeLevel ? `Challenge Option: ${LEVEL_BANDS.find((item) => item.level === result.challengeLevel).pathLabel}` : "",
    "",
    "Skill Profile:",
    ...Object.entries(result.skillProfile || {})
      .filter(([skill]) => skill !== "listening")
      .map(([skill, level]) => `- ${PARTS[skill]?.title || skill}: ${level}`),
    "",
    "Why this level:",
    result.reason,
    result.reasonAr,
    "",
    "Next Step:",
    `${result.pathLabel} -> ${LEVEL_BANDS.find((item) => item.level === Math.min(result.level + 1, 7)).pathLabel}`,
    result.nextStep,
    result.nextStepAr,
    "",
    "Test Pace:",
    result.timing?.text,
    result.timing?.textAr,
    "",
    "Teacher/Sales Note:",
    result.teacherNote,
    result.teacherNoteAr,
    "",
    "Learning Suggestions:",
    ...result.suggestions.map((item) => `- ${item}`)
  ].filter(Boolean).join("\n");
}

async function waitForRenderReady(target) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const images = [...target.querySelectorAll("img")];
  await Promise.all(
    images.map((image) => {
      if (image.complete) return Promise.resolve();
      return new Promise((resolve) => {
        image.onload = resolve;
        image.onerror = resolve;
      });
    })
  );

  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function restartTest() {
  stopAudioPlayback();
  const previousIds = new Set(state.questions.map((question) => question.id));
  state.currentIndex = 0;
  state.answers = {};
  state.result = null;
  state.testStartedAt = null;
  state.testFinishedAt = null;
  state.questions = generateTestSession(state.questionBank, previousIds);
  showScreen("intro");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function noteAr(result) {
  if (result.level === 0) {
    return "نوصي بالبدء بأصوات الحروف وقراءة الكلمات البسيطة لبناء الثقة.";
  }
  if (result.label.includes("+")) {
    return "الثقة العالية في التحدث تشير إلى إمكانية الانتقال تدريجياً إلى مستوى أعلى مع دعم مناسب.";
  }
  return "هذا المستوى يوازن بين الثقة والتحدي والاستعداد للتعلم في الصف.";
}

function lineAr(text) {
  const map = {
    "Good daily and school-life vocabulary": "مفردات جيدة للحياة اليومية والمدرسة",
    "Understands short spoken instructions and details": "يفهم التعليمات الصوتية القصيرة والتفاصيل الأساسية",
    "Uses key grammar patterns in practical situations": "يستخدم تراكيب قواعد أساسية في مواقف عملية",
    "Understands short reading texts and main ideas": "يفهم النصوص القصيرة والأفكار الرئيسية",
    "Can communicate ideas with growing confidence": "يستطيع التعبير عن الأفكار بثقة متزايدة",
    "Shows readiness to build English step by step": "يظهر استعداداً لبناء اللغة الإنجليزية خطوة بخطوة",
    "Grammar accuracy in real-life sentences": "دقة القواعد في جمل واقعية",
    "Listening for instructions and key details": "الاستماع إلى التعليمات والتفاصيل الأساسية",
    "Reading for detail and implied meaning": "القراءة لفهم التفاصيل والمعنى غير المباشر",
    "Topic vocabulary for school, travel, and opinions": "مفردات موضوعية للمدرسة والسفر والتعبير عن الرأي",
    "Speaking confidence and longer answers": "الثقة في التحدث وتقديم إجابات أطول",
    "Using more precise phrases when explaining ideas": "استخدام عبارات أدق عند شرح الأفكار",
    "Read one short English text every day and write three useful words from it.": "اقرأ نصاً إنجليزياً قصيراً كل يوم واكتب ثلاث كلمات مفيدة منه.",
    "Listen to short English instructions and repeat the key words aloud.": "استمع إلى تعليمات إنجليزية قصيرة، ثم كرر الكلمات الأساسية بصوت واضح.",
    "Review grammar through full sentences instead of memorising rule names.": "راجع القواعد من خلال جمل كاملة، وليس من خلال حفظ أسماء القواعد فقط.",
    "Read short articles and explain the main idea plus one detail in your own words.": "اقرأ مقالات قصيرة، ثم اشرح الفكرة الرئيسية مع تفصيل واحد بكلماتك الخاصة.",
    "Start with simple spoken answers, then add one reason using because.": "ابدأ بإجابات شفهية بسيطة، ثم أضف سبباً واحداً لدعم إجابتك.",
    "Start with letter sounds, short vowel words, and simple classroom words read aloud.": "ابدأ بأصوات الحروف والكلمات القصيرة وقراءة كلمات الصف البسيطة بصوت واضح.",
    "Listen to short English instructions twice, then write the key word you heard before choosing an answer.": "استمع إلى التعليمات الإنجليزية القصيرة مرتين، ثم اكتب الكلمة الأساسية التي سمعتها قبل اختيار الإجابة.",
    "Practise condition sentences with real school examples, such as plans, rules, and project results.": "تدرّب على جمل الشرط من خلال أمثلة مدرسية حقيقية مثل الخطط والقواعد ونتائج المشاريع.",
    "Review grammar through full real-life sentences, focusing on the patterns missed in this test.": "راجع القواعد من خلال جمل واقعية كاملة، مع التركيز على الأنماط التي أخطأت فيها في هذا الاختبار.",
    "Read short paragraphs and answer one inference question: What does the writer probably mean?": "اقرأ فقرات قصيرة وأجب عن سؤال استنتاج واحد: ماذا يقصد الكاتب على الأرجح؟",
    "Read one short text daily and underline the sentence that proves your answer.": "اقرأ نصاً قصيراً يومياً، وضع خطاً تحت الجملة التي تثبت إجابتك.",
    "Build a small topic word bank for school, travel, technology, feelings, and opinions.": "كوّن قائمة كلمات صغيرة حسب الموضوع: المدرسة، السفر، التكنولوجيا، المشاعر، والتعبير عن الرأي.",
    "Start with simple spoken answers, then add one reason to support your answer.": "ابدأ بإجابات شفهية بسيطة، ثم أضف سبباً واحداً لدعم إجابتك.",
    "Read short articles and explain the main idea plus one supporting detail in your own words.": "اقرأ مقالات قصيرة، ثم اشرح الفكرة الرئيسية مع تفصيل داعم واحد بكلماتك الخاصة.",
    "Keep reading short English texts and summarise the main idea in one sentence.": "استمر في قراءة نصوص إنجليزية قصيرة ولخّص الفكرة الرئيسية في جملة واحدة.",
    "Use new vocabulary in spoken answers, not only in written exercises.": "استخدم المفردات الجديدة في الإجابات الشفهية، وليس فقط في التمارين الكتابية.",
    "Try one higher-level listening or reading task each week to keep building challenge readiness.": "جرّب مهمة استماع أو قراءة أعلى مستوى مرة كل أسبوع لتقوية الاستعداد للتحدي."
  };
  return map[text] || "واصل التعلم بخطوات واضحة ومنتظمة.";
}
