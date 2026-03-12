/**
 * quiz.js
 * Core quiz logic — state management and question handling.
 */

class Quiz {
  constructor(questions) {
    this._all = questions;
    this.reset();
  }

  // ── Setup ──────────────────────────────────────────────

  /** Filter questions by category and shuffle */
  load(category = "all") {
    const pool = category === "all"
      ? [...this._all]
      : this._all.filter(q => q.category === category);

    this._questions = Quiz._shuffle(pool).slice(0, 10);
    this.reset();
    this._loaded = true;
  }

  reset() {
    this._questions = [];
    this._index     = 0;
    this._score     = 0;
    this._answered  = false;
    this._loaded    = false;
  }

  // ── Getters ────────────────────────────────────────────

  get current()    { return this._questions[this._index]; }
  get index()      { return this._index; }
  get total()      { return this._questions.length; }
  get score()      { return this._score; }
  get isFinished() { return this._index >= this._questions.length; }
  get isAnswered() { return this._answered; }

  // ── Actions ────────────────────────────────────────────

  /**
   * Record an answer.
   * @param {number} choice - index of chosen option
   * @returns {{ correct: boolean, correctIndex: number }}
   */
  answer(choice) {
    if (this._answered || this.isFinished) return null;

    const correct = choice === this.current.answer;
    if (correct) this._score++;
    this._answered = true;

    return { correct, correctIndex: this.current.answer };
  }

  /** Advance to the next question */
  next() {
    this._index++;
    this._answered = false;
  }

  // ── Helpers ────────────────────────────────────────────

  static _shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}
