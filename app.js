/* ==========================================
   من سيربح المليون - C++
   المنطق الكامل (نسخة نهائية)
   ========================================== */

const QUESTIONS = [
  { q: "أي من المتغيرات التالية يُستخدم لتخزين عدد عشري؟", options: ["int", "float", "char", "bool"], correct: 1, level: 1 },
  { q: "أي نوع بيانات يُستخدم للأعداد الصحيحة؟", options: ["float", "char", "int", "bool"], correct: 2, level: 1 },
  { q: "ما وظيفة النوع char؟", options: ["تخزين عدد صحيح", "تخزين حرف واحد", "تخزين قيمة منطقية", "تخزين عدد عشري"], correct: 1, level: 1 },
  { q: "ما وظيفة النوع bool؟", options: ["تخزين نص", "تخزين حرف", "تخزين قيمة صحيحة أو خطأ", "تخزين كسر"], correct: 2, level: 1 },
  { q: "ما الفرق بين int و float؟", options: ["لا فرق", "int للأعداد الصحيحة و float للأعداد العشرية", "float للأعداد الصحيحة و int للعشرية", "كلاهما للنصوص"], correct: 1, level: 1 },
  { q: "ما الأمر المستخدم لطباعة نص على الشاشة؟", options: ["cin", "cout", "int", "return"], correct: 1, level: 1 },
  { q: "ما وظيفة cin؟", options: ["إخراج البيانات", "إدخال البيانات", "حذف البيانات", "تكرار البيانات"], correct: 1, level: 1 },
  { q: "ما وظيفة الأمر #include <iostream>؟", options: ["تعريف متغير", "تضمين مكتبة الإدخال والإخراج", "إنهاء البرنامج", "تكرار الكود"], correct: 1, level: 1 },
  { q: "ما وظيفة الدالة main؟", options: ["طباعة النص", "نقطة بداية تنفيذ البرنامج", "تعريف ثابت", "إنهاء الحلقة"], correct: 1, level: 1 },
  { q: "ما وظيفة return 0 في نهاية main؟", options: ["طباعة صفر", "إنهاء البرنامج بنجاح", "تعريف متغير", "تكرار البرنامج"], correct: 1, level: 2 },
  { q: "ما وظيفة العامل %؟", options: ["القسمة", "الضرب", "باقي القسمة", "الجمع"], correct: 2, level: 1 },
  { q: "أي عامل يُستخدم للمقارنة بين قيمتين متساويتين؟", options: ["=", "==", "!=", ">="], correct: 1, level: 1 },
  { q: "ماذا تعني العلامة !=؟", options: ["يساوي", "أكبر من", "لا يساوي", "أصغر من"], correct: 2, level: 1 },
  { q: "ما الفرق بين = و ==؟", options: ["لا فرق", "= للإسناد و == للمقارنة", "== للإسناد و = للمقارنة", "كلاهما للمقارنة"], correct: 1, level: 2 },
  { q: "ما ناتج 10 % 3؟", options: ["0", "1", "2", "3"], correct: 1, level: 2 },
  { q: "أي جملة تُستخدم لاتخاذ القرارات؟", options: ["for", "while", "if", "cin"], correct: 2, level: 1 },
  { q: "أي حلقة تُنفذ الأوامر طالما الشرط صحيح؟", options: ["if", "while", "switch", "break"], correct: 1, level: 1 },
  { q: "ما وظيفة break؟", options: ["إنهاء الحلقة أو الخروج من switch", "طباعة البيانات", "إدخال البيانات", "تعريف المتغيرات"], correct: 0, level: 1 },
  { q: "ما الرمز المستخدم لإنهاء التعليمة؟", options: [":", ";", ",", "."], correct: 1, level: 1 },
  { q: "أي تعبير يتحقق بشكل صحيح أن العدد زوجي؟", options: ["x%2==1", "x/2==0", "x%2==0", "x*2==0"], correct: 2, level: 2 },
  { q: "ما ناتج: int x=5; cout << x+3;", options: ["5", "8", "3", "53"], correct: 1, level: 1 },
  { q: "ما ناتج: int x=10; if(x==10) cout<<\"correct\"; else cout<<\"wrong\";", options: ["Wrong", "correct", "10", "لا يظهر شيء"], correct: 1, level: 2 },
  { q: "إذا كانت x=9، ما ناتج: if(x%2==0) cout<<\"even\"; else cout<<\"odd\";", options: ["even", "odd", "9", "لا يظهر شيء"], correct: 1, level: 2 },
  { q: "ما ناتج: int x=8; if(x>5 && x<10) cout<<\"yes\"; else cout<<\"NO\";", options: ["NO", "yes", "8", "لا يظهر شيء"], correct: 1, level: 2 },
  { q: "ما ناتج: int x=15; int y=4; if(x%y==3) cout<<x+y; else cout<<x-y;", options: ["11", "19", "3", "15"], correct: 1, level: 3 },
  { q: "ما ناتج: int a=10; int b=10; if(a>b) cout<<\"A\"; else if(a==b) cout<<\"b\"; else cout<<\"c\";", options: ["A", "b", "c", "لا يظهر شيء"], correct: 1, level: 2 },
  { q: "أي من التالي كلمة محجوزة (Reserved Word) في C++؟", options: ["INT", "FLOAT", "do", "كل الإجابات خاطئة"], correct: 2, level: 3 },
  { q: "أي الكلمات التالية تُستخدم لتعريف دالة لا تُرجع قيمة؟", options: ["int", "float", "void", "char"], correct: 2, level: 2 },
  { q: "ما الفهرس الأول للمصفوفة في C++؟", options: ["0", "1", "-1", "2"], correct: 0, level: 2 },
  { q: "ما الفرق بين الدالة التي تُرجع قيمة والدالة void؟", options: ["لا فرق", "void لا تُرجع قيمة", "void تُرجع قيمة دائماً", "الدالة العادية لا تُرجع قيمة"], correct: 1, level: 2 },
  { q: "ما المقصود بالاستدعاء الذاتي Recursion؟", options: ["دالة تنادي دالة أخرى", "دالة تنادي نفسها", "حلقة لا نهائية", "تعريف متغير"], correct: 1, level: 3 },
  { q: "ما الفرق بين Class و Object؟", options: ["لا فرق", "Class هو المخطط و Object هو النسخة", "Object هو المخطط و Class هو النسخة", "كلاهما نفس الشيء"], correct: 1, level: 2 },
  { q: "ما المقصود بالوراثة Inheritance؟", options: ["إنشاء كائن جديد", "أخذ خصائص من صنف آخر", "حذف صنف", "تعريف متغير"], correct: 1, level: 2 },
  { q: "ما وظيفة Constructor؟", options: ["حذف الكائن", "تهيئة الكائن عند إنشائه", "طباعة الكائن", "مقارنة الكائنات"], correct: 1, level: 2 },
  { q: "كيف ننشئ كائناً من Class؟", options: ["if", "class", "نكتب اسم الصنف ثم اسم الكائن", "return"], correct: 2, level: 2 },
  { q: "ما المقصود بالتعليف Encapsulation؟", options: ["إخفاء التفاصيل الداخلية للصنف", "إنشاء صنف جديد", "حذف صنف", "تكرار الكود"], correct: 0, level: 3 },
  { q: "لغة C++ تدعم البرمجة كائنية التوجه.", options: ["صحيح", "خطأ", "أحياناً", "لا يمكن الجزم"], correct: 0, level: 1 },
  { q: "تستخدم cout لإدخال البيانات.", options: ["صحيح", "خطأ", "فقط مع cin", "أحياناً"], correct: 1, level: 1 },
  { q: "تبدأ تنفيذ البرامج عادة من الدالة main.", options: ["صحيح", "خطأ", "من cout", "من return"], correct: 0, level: 1 },
  { q: "النوع char يخزن حرفاً واحداً.", options: ["صحيح", "خطأ", "يخزن نصاً كاملاً", "يخزن عدداً"], correct: 0, level: 1 },
  { q: "يمكن أن تحتوي الحلقة على حلقة أخرى.", options: ["صحيح", "خطأ", "فقط في C#", "لا"], correct: 0, level: 2 },
];

const PRIZES = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
const SAFE_IDX = [3, 7]; // نقاط أمان (1000 و 32000)

const state = {
  queue: [],
  current: 0,
  score: 0,
  timer: null,
  timeLeft: 30,
  locked: false,
  lifelines: { fifty: true, friend: true, audience: true, skip: true },
  total: 10,
  answered: [],
};

const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const gameScreen = $("game-screen");
const endScreen = $("end-screen");

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQuestions(n) {
  const easy = QUESTIONS.filter(q => q.level === 1);
  const med = QUESTIONS.filter(q => q.level === 2);
  const hard = QUESTIONS.filter(q => q.level === 3);
  const out = [];
  const take = (pool, count) => {
    const s = shuffle(pool);
    for (let i = 0; i < Math.min(count, s.length); i++) out.push(s[i]);
  };
  take(easy, Math.ceil(n * 0.4));
  take(med, Math.ceil(n * 0.4));
  take(hard, Math.ceil(n * 0.2));
  while (out.length < n && out.length < QUESTIONS.length) {
    const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    if (!out.includes(q)) out.push(q);
  }
  return shuffle(out).slice(0, n);
}

function loadBest() {
  const b = parseInt(localStorage.getItem("cpp_millionaire_best") || "0", 10);
  $("best-score").textContent = b.toLocaleString("en-US");
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(`${name}-screen`).classList.add("active");
}

function buildLadder() {
  const ladder = $("prize-ladder");
  ladder.innerHTML = "";
  const n = state.total;
  const slice = PRIZES.slice(-n);
  slice.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "rung";
    if (SAFE_IDX.includes(i)) div.classList.add("safe");
    div.textContent = p.toLocaleString("en-US");
    ladder.appendChild(div);
  });
  updateLadder();
}

function updateLadder() {
  const rungs = document.querySelectorAll("#prize-ladder .rung");
  rungs.forEach(r => r.classList.remove("current"));
  const cur = rungs[state.current];
  if (cur) cur.classList.add("current");
}

function startGame() {
  Sound.start();
  state.queue = pickQuestions(state.total);
  state.current = 0;
  state.score = 0;
  state.locked = false;
  state.answered = [];
  state.lifelines = { fifty: true, friend: true, audience: true, skip: true };
  state.timeLeft = 30;

  $("score").textContent = "0";
  $("q-counter").textContent = `1 / ${state.total}`;
  resetLifelines();
  buildLadder();
  showScreen("game");
  renderQuestion();
}

function resetLifelines() {
  ["fifty", "friend", "audience", "skip"].forEach(k => {
    const btn = $(`ll-${k}`);
    if (btn) { btn.disabled = false; btn.classList.remove("used"); }
  });
}

function renderQuestion() {
  if (state.current >= state.total) { endGame(true); return; }

  const q = state.queue[state.current];
  state.locked = false;

  $("q-counter").textContent = `${state.current + 1} / ${state.total}`;
  $("question-text").textContent = q.q;
  $("progress-fill").style.width = `${(state.current / state.total) * 100}%`;
  updateLadder();

  const buttons = document.querySelectorAll("#answers-grid .answer");
  const keys = ["أ", "ب", "ج", "د"];
  buttons.forEach((btn, i) => {
    btn.className = "answer";
    btn.disabled = false;
    btn.style.opacity = "";
    btn.querySelector(".ans-key").textContent = keys[i];
    btn.querySelector(".ans-text").textContent = q.options[i];
    btn.onclick = () => chooseAnswer(i, btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(state.timer);
  state.timeLeft = 30;
  $("timer").textContent = "30";
  state.timer = setInterval(() => {
    state.timeLeft--;
    $("timer").textContent = state.timeLeft;
    if (state.timeLeft <= 5 && state.timeLeft > 0) Sound.tickWarning();
    else if (state.timeLeft > 5) Sound.tick();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      Sound.timeout();
      timeUp();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timer);
  state.timer = null;
}

function timeUp() {
  if (state.locked) return;
  state.locked = true;
  const q = state.queue[state.current];
  const buttons = document.querySelectorAll("#answers-grid .answer");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
  });
  setTimeout(() => {
    endGame(false, "انتهى الوقت!");
  }, 1500);
}

function chooseAnswer(index, btn) {
  if (state.locked) return;
  state.locked = true;
  stopTimer();
  Sound.select();

  const q = state.queue[state.current];
  const buttons = document.querySelectorAll("#answers-grid .answer");
  buttons.forEach(b => b.disabled = true);

  if (index === q.correct) {
    btn.classList.add("correct");
    Sound.correct();
    state.answered.push(true);
    state.score = PRIZES.slice(-state.total)[state.current];
    $("score").textContent = state.score.toLocaleString("en-US");
    setTimeout(() => {
      state.current++;
      if (state.current >= state.total) {
        endGame(true);
      } else {
        renderQuestion();
      }
    }, 1300);
  } else {
    btn.classList.add("wrong");
    buttons[q.correct].classList.add("correct");
    Sound.wrong();
    state.answered.push(false);
    setTimeout(() => {
      endGame(false, "إجابة خاطئة!");
    }, 1600);
  }
}

function endGame(won, reason = "") {
  stopTimer();
  showScreen("end");

  const lastSafe = SAFE_IDX.filter(i => i < state.current).pop();
  let finalScore = 0;
  if (won) {
    finalScore = PRIZES.slice(-state.total)[state.total - 1];
    Sound.win();
    $("end-title").textContent = "🎉 مبروك!";
    $("end-message").textContent = "أكملت جميع الأسئلة بنجاح!";
  } else {
    finalScore = lastSafe !== undefined ? PRIZES.slice(-state.total)[lastSafe] : 0;
    Sound.lose();
    $("end-title").textContent = "انتهت اللعبة";
    $("end-message").textContent = reason || "حاول مرة أخرى";
  }

  $("end-score").textContent = finalScore.toLocaleString("en-US");

  const best = parseInt(localStorage.getItem("cpp_millionaire_best") || "0", 10);
  if (finalScore > best) {
    localStorage.setItem("cpp_millionaire_best", String(finalScore));
    loadBest();
  }
}

// ===== وسائل المساعدة =====
function useFifty() {
  if (!state.lifelines.fifty || state.locked) return;
  state.lifelines.fifty = false;
  $("ll-fifty").disabled = true;
  $("ll-fifty").classList.add("used");
  Sound.fifty();

  const q = state.queue[state.current];
  const buttons = document.querySelectorAll("#answers-grid .answer");
  const wrongIdxs = [0, 1, 2, 3].filter(i => i !== q.correct);
  const toEliminate = shuffle(wrongIdxs).slice(0, 2);
  toEliminate.forEach(i => {
    buttons[i].classList.add("eliminated");
    buttons[i].disabled = true;
  });
}

function useFriend() {
  if (!state.lifelines.friend || state.locked) return;
  state.lifelines.friend = false;
  $("ll-friend").disabled = true;
  $("ll-friend").classList.add("used");
  Sound.friend();

  const q = state.queue[state.current];
  const keys = ["أ", "ب", "ج", "د"];
  const correctKey = keys[q.correct];

  // صديق ذكي: 80% يصيب، 20% يخطئ
  let suggested = q.correct;
  if (Math.random() < 0.2) {
    const others = [0, 1, 2, 3].filter(i => i !== q.correct);
    suggested = others[Math.floor(Math.random() * others.length)];
  }

  const confidence = 60 + Math.floor(Math.random() * 35);
  showModal(
    "📞 الاستعانة بصديق",
    `صديقك يقول: أعتقد أن الإجابة هي <b>(${keys[suggested]})</b><br><span style="color:#8fa2d6;font-size:.9rem">ثقته: ${confidence}%</span>`
  );
}

function useAudience() {
  if (!state.lifelines.audience || state.locked) return;
  state.lifelines.audience = false;
  $("ll-audience").disabled = true;
  $("ll-audience").classList.add("used");
  Sound.audience();

  const q = state.queue[state.current];
  const keys = ["أ", "ب", "ج", "د"];

  // توزيع أصوات: الصحيح 45-70%، الباقي موزع
  const correctPct = 45 + Math.floor(Math.random() * 25);
  let remaining = 100 - correctPct;
  const others = [0, 1, 2, 3].filter(i => i !== q.correct);
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const p = i === 2 ? remaining : Math.floor(Math.random() * (remaining / 2));
    parts.push(p);
    remaining -= p;
  }
  const dist = [0, 0, 0, 0];
  dist[q.correct] = correctPct;
  others.forEach((idx, i) => dist[idx] = parts[i]);

  let html = '<div style="display:flex;flex-direction:column;gap:.5rem;text-align:right">';
  dist.forEach((pct, i) => {
    html += `<div style="display:flex;align-items:center;gap:.5rem">
      <span style="width:26px;font-weight:800;color:#ffd54f">${keys[i]}</span>
      <div style="flex:1;height:16px;background:rgba(255,255,255,.1);border-radius:8px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#1e90ff,#ffd54f);border-radius:8px"></div>
      </div>
      <span style="width:40px;font-size:.85rem;color:#cfd8ff">${pct}%</span>
    </div>`;
  });
  html += "</div>";
  showModal("👥 رأي الجمهور", html);
}

function useSkip() {
  if (!state.lifelines.skip || state.locked) return;
  state.lifelines.skip = false;
  $("ll-skip").disabled = true;
  $("ll-skip").classList.add("used");
  Sound.skip();

  stopTimer();
  state.current++;
  if (state.current >= state.total) endGame(true);
  else renderQuestion();
}

function showModal(title, content) {
  $("modal-title").textContent = title;
  $("modal-content").innerHTML = content;
  $("modal").classList.remove("hidden");
}

function hideModal() {
  $("modal").classList.add("hidden");
}

// ===== ربط الأحداث =====
document.addEventListener("DOMContentLoaded", () => {
  loadBest();

  $("btn-start").addEventListener("click", startGame);
  $("btn-restart").addEventListener("click", () => { showScreen("start"); loadBest(); });
  $("modal-close").addEventListener("click", hideModal);

  $("ll-fifty").addEventListener("click", useFifty);
  $("ll-friend").addEventListener("click", useFriend);
  $("ll-audience").addEventListener("click", useAudience);
  $("ll-skip").addEventListener("click", useSkip);

  // إغلاق المودال بالضغط على الخلفية
  $("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") hideModal();
  });
});
