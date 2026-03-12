/**
 * app.js
 * UI controller — wires the Quiz engine to the DOM.
 */

(function () {
  "use strict";

  // ── DOM references ──────────────────────────────────────
  const screens = {
    start:  document.getElementById("screen-start"),
    quiz:   document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result"),
  };

  const el = {
    categorySelect:   document.getElementById("category"),
    btnStart:         document.getElementById("btn-start"),
    btnNext:          document.getElementById("btn-next"),
    btnRestart:       document.getElementById("btn-restart"),
    btnHome:          document.getElementById("btn-home"),
    questionCategory: document.getElementById("question-category"),
    progressText:     document.getElementById("progress-text"),
    progressFill:     document.getElementById("progress-fill"),
    questionText:     document.getElementById("question-text"),
    optionsList:      document.getElementById("options-list"),
    scoreDisplay:     document.getElementById("score-display"),
    resultIcon:       document.getElementById("result-icon"),
    resultTitle:      document.getElementById("result-title"),
    resultScore:      document.getElementById("result-score"),
    resultMessage:    document.getElementById("result-message"),
  };

  // ── Quiz instance ───────────────────────────────────────
  const quiz = new Quiz(QUESTIONS);

  // ── Screen helpers ──────────────────────────────────────
  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.add("hidden"));
    screens[name].classList.remove("hidden");
  }

  // ── Start ───────────────────────────────────────────────
  el.btnStart.addEventListener("click", () => {
    quiz.load(el.categorySelect.value);
    renderQuestion();
    showScreen("quiz");
  });

  // ── Render current question ─────────────────────────────
  function renderQuestion() {
    const q = quiz.current;

    el.questionCategory.textContent = q.category;
    el.progressText.textContent     = `${quiz.index + 1} / ${quiz.total}`;
    el.progressFill.style.width     = `${((quiz.index) / quiz.total) * 100}%`;
    el.questionText.textContent     = q.text;
    el.scoreDisplay.textContent     = quiz.score;
    el.btnNext.classList.add("hidden");

    // Build option buttons
    el.optionsList.innerHTML = "";
    q.options.forEach((text, i) => {
      const li = document.createElement("li");
      li.className = "option";
      li.textContent = text;
      li.addEventListener("click", () => handleAnswer(i, li));
      el.optionsList.appendChild(li);
    });
  }

  // ── Handle answer selection ─────────────────────────────
  function handleAnswer(choice, clickedEl) {
    const result = quiz.answer(choice);
    if (!result) return;

    const items = el.optionsList.querySelectorAll(".option");
    items.forEach(item => item.classList.add("disabled"));

    if (result.correct) {
      clickedEl.classList.add("correct");
    } else {
      clickedEl.classList.add("wrong");
      items[result.correctIndex].classList.add("correct");
    }

    el.scoreDisplay.textContent = quiz.score;
    el.btnNext.classList.remove("hidden");
  }

  // ── Next button ─────────────────────────────────────────
  el.btnNext.addEventListener("click", () => {
    quiz.next();
    if (quiz.isFinished) {
      showResult();
    } else {
      renderQuestion();
    }
  });

  // ── Result screen ───────────────────────────────────────
  function showResult() {
    const pct = Math.round((quiz.score / quiz.total) * 100);

    el.resultScore.textContent   = `${quiz.score} / ${quiz.total}`;
    el.resultTitle.textContent   = "Quiz Complete!";

    if (pct >= 80) {
      el.resultIcon.textContent    = "🏆";
      el.resultMessage.textContent = "Excellent! You're a trivia master!";
    } else if (pct >= 50) {
      el.resultIcon.textContent    = "👍";
      el.resultMessage.textContent = "Good job! Keep practising.";
    } else {
      el.resultIcon.textContent    = "📚";
      el.resultMessage.textContent = "Keep studying — you'll do better next time!";
    }

    el.progressFill.style.width = "100%";
    showScreen("result");
  }

  // ── Play again / Home ───────────────────────────────────
  el.btnRestart.addEventListener("click", () => {
    quiz.load(el.categorySelect.value);
    renderQuestion();
    showScreen("quiz");
  });

  el.btnHome.addEventListener("click", () => {
    quiz.reset();
    showScreen("start");
  });

})();
