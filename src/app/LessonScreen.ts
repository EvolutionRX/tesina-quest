import type { LevelConfig, Fragment, QuizQuestion } from '../content/types';
import { PASS_RATIO, XP_PER_CORRECT, XP_PER_FRAGMENT, type Store } from './Store';

type Step =
  | { kind: 'read'; fragment: Fragment; index: number; total: number }
  | { kind: 'question'; question: QuizQuestion; index: number; total: number };

export type LessonResult = {
  passed: boolean;
  score: number;
  total: number;
  xpGained: number;
  firstCompletion: boolean;
};

/**
 * Lección estilo Brilliant: lectura y verificación intercaladas, feedback
 * inmediato con explicación, barra de progreso segmentada. El examen final
 * (boss) agrega 3 vidas: al tercer error se pierde la sincronización.
 */
export class LessonScreen {
  private steps: Step[] = [];
  private stepIndex = 0;
  private score = 0;
  private lives = 3;
  private xpFromReading = 0;

  constructor(
    private readonly root: HTMLElement,
    private readonly level: LevelConfig,
    private readonly store: Store,
    private readonly onExit: () => void,
    private readonly onFinished: (result: LessonResult) => void,
  ) {
    this.buildSteps();
    this.renderStep();
  }

  /** Intercala preguntas entre lecturas de forma proporcional (estilo Brilliant). */
  private buildSteps(): void {
    const fragments = this.level.fragments;
    const questions = this.level.quiz;
    this.steps = [];
    let questionCursor = 0;
    fragments.forEach((fragment, i) => {
      this.steps.push({ kind: 'read', fragment, index: i, total: fragments.length });
      const due = Math.floor(((i + 1) * questions.length) / fragments.length);
      while (questionCursor < due) {
        this.steps.push({
          kind: 'question',
          question: questions[questionCursor],
          index: questionCursor,
          total: questions.length,
        });
        questionCursor += 1;
      }
    });
    while (questionCursor < questions.length) {
      this.steps.push({
        kind: 'question',
        question: questions[questionCursor],
        index: questionCursor,
        total: questions.length,
      });
      questionCursor += 1;
    }
  }

  private shell(bodyHtml: string, footerHtml = ''): void {
    const segments = this.steps
      .map((_, i) => {
        const cls = i < this.stepIndex ? 'done' : i === this.stepIndex ? 'now' : '';
        return `<div class="seg ${cls}"></div>`;
      })
      .join('');
    const lives = this.level.boss
      ? `<div class="lives" title="Sincronización restante">${'●'.repeat(this.lives)}${'○'.repeat(3 - this.lives)}</div>`
      : '';
    this.root.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-top">
          <button class="lesson-close" id="lesson-exit" aria-label="Salir de la lección">✕</button>
          <div class="lesson-progress">${segments}</div>
          ${lives}
        </div>
        <div class="lesson-body">${bodyHtml}</div>
        ${footerHtml}
      </div>
    `;
    this.root.querySelector('#lesson-exit')?.addEventListener('click', () => this.onExit());
  }

  private renderStep(): void {
    if (this.stepIndex >= this.steps.length) {
      this.renderResult();
      return;
    }
    const step = this.steps[this.stepIndex];
    if (step.kind === 'read') this.renderReading(step);
    else this.renderQuestion(step);
  }

  private renderReading(step: Extract<Step, { kind: 'read' }>): void {
    const newTerms = step.fragment.terms.filter((term) => this.store.learnTerm(term));
    const firstRead = this.store.markFragmentRead(this.level.id, step.index);
    if (firstRead) {
      this.store.addXp(XP_PER_FRAGMENT);
      this.xpFromReading += XP_PER_FRAGMENT;
    }

    const termsHtml = step.fragment.terms.length
      ? `<div class="terms-box">
          <div class="micro">${newTerms.length ? '＋ Añadido al glosario' : 'Glosario'}</div>
          ${step.fragment.terms
            .map(
              (term) =>
                `<div class="term-item"><b>${term.es}</b><span class="en">${term.en}</span><div class="def">${term.definition}</div></div>`,
            )
            .join('')}
        </div>`
      : '';

    this.shell(
      `
      <div class="step-label">Archivo ${step.index + 1} / ${step.total} — ${this.level.codename}</div>
      <h2>${step.fragment.title}</h2>
      <p class="reading">${step.fragment.text}</p>
      ${termsHtml}
      `,
      `
      <div class="lesson-footer">
        <div class="footer-inner">
          <div class="feedback">${firstRead ? `<span class="verdict">+${XP_PER_FRAGMENT} XP</span>` : ''}</div>
          <button class="btn" id="btn-continue">Continuar</button>
        </div>
      </div>
      `,
    );
    this.bindContinue();
  }

  private renderQuestion(step: Extract<Step, { kind: 'question' }>): void {
    let selected = -1;
    const q = step.question;
    this.shell(
      `
      <div class="step-label">Verificación ${step.index + 1} / ${step.total}${this.level.boss ? ' — El Custodio exige síntesis' : ''}</div>
      <h2>${q.question}</h2>
      <div class="options">
        ${q.options.map((option, i) => `<button class="option" data-i="${i}">${option}</button>`).join('')}
      </div>
      `,
      `
      <div class="lesson-footer" id="lesson-footer">
        <div class="footer-inner">
          <div class="feedback"></div>
          <button class="btn" id="btn-check" disabled>Comprobar</button>
        </div>
      </div>
      `,
    );

    const options = [...this.root.querySelectorAll<HTMLButtonElement>('.option')];
    const checkButton = this.root.querySelector<HTMLButtonElement>('#btn-check');
    if (!checkButton) return;

    for (const option of options) {
      option.addEventListener('click', () => {
        selected = Number(option.dataset.i);
        for (const other of options) other.classList.toggle('selected', other === option);
        checkButton.disabled = false;
      });
    }

    checkButton.addEventListener('click', () => {
      if (selected < 0) return;
      const correct = selected === q.correctIndex;
      if (correct) this.score += 1;
      else if (this.level.boss) this.lives -= 1;
      this.store.recordAnswer(correct);
      this.store.recordQuestionResult(this.level.id, step.index, correct);

      for (const option of options) {
        option.disabled = true;
        const i = Number(option.dataset.i);
        option.classList.remove('selected');
        if (i === q.correctIndex) option.classList.add('correct');
        else if (i === selected) option.classList.add('wrong');
      }

      const footer = this.root.querySelector('#lesson-footer');
      if (!footer) return;
      footer.classList.add(correct ? 'ok' : 'bad');
      footer.innerHTML = `
        <div class="footer-inner">
          <div class="feedback">
            <div class="verdict">${correct ? '✓ CORRECTO' : '✗ INCORRECTO'}</div>
            <div class="expl">${q.explanation}</div>
          </div>
          <button class="btn" id="btn-continue">Continuar</button>
        </div>
      `;
      // Actualizar vidas en vivo (examen).
      if (this.level.boss) {
        const livesEl = this.root.querySelector('.lives');
        if (livesEl) livesEl.textContent = '●'.repeat(this.lives) + '○'.repeat(3 - this.lives);
      }

      if (this.level.boss && this.lives <= 0) {
        this.root.querySelector('#btn-continue')?.addEventListener('click', () => this.renderExamFail());
      } else {
        this.bindContinue();
      }
    });
  }

  private bindContinue(): void {
    this.root.querySelector('#btn-continue')?.addEventListener('click', () => {
      this.stepIndex += 1;
      this.renderStep();
    });
  }

  private renderExamFail(): void {
    this.shell(
      `
      <div class="result-hero">
        <div class="result-ring fail"><span class="big">✗</span><span class="micro" style="color:var(--red)">SIN VIDAS</span></div>
        <div class="step-label" style="justify-content:center">Sincronización perdida</div>
        <h2>El Custodio restauró el bloqueo</h2>
        <p class="reading">Tres errores de síntesis. Repasá el glosario y los nodos anteriores: la síntesis final
        exige conectar los conceptos, no memorizarlos.</p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn danger" id="btn-retry">Reintentar síntesis</button>
          <button class="btn ghost" id="btn-exit2">Volver a la ruta</button>
        </div>
      </div>
      `,
    );
    this.root.querySelector('#btn-retry')?.addEventListener('click', () => this.restart());
    this.root.querySelector('#btn-exit2')?.addEventListener('click', () => this.onExit());
  }

  private restart(): void {
    this.stepIndex = 0;
    this.score = 0;
    this.lives = 3;
    this.buildSteps();
    this.renderStep();
  }

  private renderResult(): void {
    const total = this.level.quiz.length;
    const passed = this.score / total >= PASS_RATIO;
    const xpAnswers = this.score * XP_PER_CORRECT;
    let bonus = 0;
    let firstCompletion = false;

    if (passed) {
      firstCompletion = this.store.completeLevel(this.level.id, this.score, total);
      if (firstCompletion) bonus = 100 + this.level.id * 25;
    }
    this.store.addXp(xpAnswers + bonus);
    const xpGained = this.xpFromReading + xpAnswers + bonus;

    const skillHtml =
      passed
        ? `<div class="skill-unlock">
            <div class="badge">${this.level.id}</div>
            <div>
              <div class="micro">Habilidad ${firstCompletion ? 'desbloqueada' : 'consolidada'}</div>
              <div class="name" style="font-weight:700">${this.level.skillName}</div>
              <div class="desc" style="font-size:13.5px;color:var(--ink-2)">${this.level.skillDescription}</div>
            </div>
          </div>`
        : '';

    this.shell(
      `
      <div class="result-hero">
        <div class="result-ring ${passed ? '' : 'fail'}">
          <span class="big">${this.score}/${total}</span>
          <span class="micro">${passed ? 'SUPERADO' : 'INSUFICIENTE'}</span>
        </div>
        <div class="step-label" style="justify-content:center">${this.level.codename}</div>
        <h2>${passed ? (this.level.boss ? 'El Silencio ha terminado' : 'Conocimiento recuperado') : 'Síntesis insuficiente'}</h2>
        <p class="reading">${passed ? this.level.extraction : `Necesitás al menos ${Math.ceil(total * PASS_RATIO)} de ${total} aciertos. Repasá los archivos y volvé a intentar: el conocimiento no se rinde fácil.`}</p>
      </div>
      <div style="max-width:420px;margin:10px auto 0">
        ${this.xpFromReading ? `<div class="xp-line"><span>Archivos leídos</span><strong>+${this.xpFromReading} XP</strong></div>` : ''}
        <div class="xp-line"><span>Respuestas correctas × ${this.score}</span><strong>+${xpAnswers} XP</strong></div>
        ${bonus ? `<div class="xp-line"><span>Nodo recuperado por primera vez</span><strong>+${bonus} XP</strong></div>` : ''}
        <div class="xp-line"><span><b>Total</b></span><strong>+${xpGained} XP</strong></div>
        ${skillHtml}
      </div>
      <div class="btn-row" style="justify-content:center">
        ${passed ? '' : '<button class="btn" id="btn-retry">Reintentar</button>'}
        <button class="btn ${passed ? '' : 'ghost'}" id="btn-done">Volver a la ruta</button>
      </div>
      `,
    );

    this.root.querySelector('#btn-retry')?.addEventListener('click', () => this.restart());
    this.root.querySelector('#btn-done')?.addEventListener('click', () =>
      this.onFinished({ passed, score: this.score, total, xpGained, firstCompletion }),
    );
  }
}
