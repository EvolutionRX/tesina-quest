import { LEVELS } from '../content/levels';
import type { GlossaryTerm, QuizQuestion } from '../content/types';
import type { Store } from './Store';

export type ReviewMode = 'cards' | 'failed';

const XP_PER_CLEARED = 10;

/**
 * Modos de repaso: flashcards del glosario (auto-evaluación) y re-práctica de
 * preguntas falladas (se eliminan de la cola al responderlas bien, +XP).
 */
export class ReviewScreen {
  private deck: GlossaryTerm[] = [];
  private deckIndex = 0;
  private known = 0;
  private repeated = 0;

  private failedQueue: { levelId: number; questionIndex: number; question: QuizQuestion }[] = [];
  private failedIndex = 0;
  private cleared = 0;

  constructor(
    private readonly root: HTMLElement,
    private readonly mode: ReviewMode,
    private readonly store: Store,
    private readonly onExit: () => void,
  ) {
    if (mode === 'cards') {
      this.deck = shuffle([...store.learnedTerms]);
      this.renderCard(false);
    } else {
      this.failedQueue = store.failedQuestionKeys
        .map(({ levelId, questionIndex }) => {
          const level = LEVELS.find((l) => l.id === levelId);
          const question = level?.quiz[questionIndex];
          return question ? { levelId, questionIndex, question } : null;
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
      this.failedQueue = shuffle(this.failedQueue);
      this.renderFailed();
    }
  }

  private shell(bodyHtml: string, footerHtml = ''): void {
    const total = this.mode === 'cards' ? this.deck.length : this.failedQueue.length;
    const current = this.mode === 'cards' ? this.deckIndex : this.failedIndex;
    const percent = total ? Math.min(100, (current / total) * 100) : 0;
    this.root.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-top">
          <button class="lesson-close" id="review-exit" aria-label="Salir del repaso">✕</button>
          <div class="lesson-progress"><div class="seg done" style="flex:${percent}"></div><div class="seg" style="flex:${100 - percent}"></div></div>
          <div class="micro">${Math.min(current + 1, total)}/${total}</div>
        </div>
        <div class="lesson-body">${bodyHtml}</div>
        ${footerHtml}
      </div>
    `;
    this.root.querySelector('#review-exit')?.addEventListener('click', () => this.onExit());
  }

  // ── Flashcards ──────────────────────────────────────────────────────────
  private renderCard(revealed: boolean): void {
    if (this.deckIndex >= this.deck.length) {
      this.renderCardSummary();
      return;
    }
    const term = this.deck[this.deckIndex];
    const back = revealed
      ? `
        <div class="flash-back">
          <div class="micro">＝ ${term.en}</div>
          <p class="reading" style="margin-top:8px">${term.definition}</p>
          <div class="micro" style="margin-top:10px;color:var(--ink-3)">Origen: ${LEVELS[term.levelId]?.codename ?? '—'}</div>
        </div>`
      : '';
    this.shell(
      `
      <div class="step-label">Flashcard — ¿qué significa este término?</div>
      <div class="flashcard ${revealed ? 'revealed' : ''}">
        <div class="flash-term">${term.es}</div>
        ${back}
      </div>
      `,
      `
      <div class="lesson-footer">
        <div class="footer-inner">
          <div class="feedback"></div>
          ${
            revealed
              ? `<button class="btn ghost" id="btn-again">↻ Repasar de nuevo</button>
                 <button class="btn" id="btn-known">✓ La sabía</button>`
              : `<button class="btn" id="btn-reveal">Mostrar respuesta</button>`
          }
        </div>
      </div>
      `,
    );
    this.root.querySelector('#btn-reveal')?.addEventListener('click', () => this.renderCard(true));
    this.root.querySelector('#btn-known')?.addEventListener('click', () => {
      this.known += 1;
      this.deckIndex += 1;
      this.renderCard(false);
    });
    this.root.querySelector('#btn-again')?.addEventListener('click', () => {
      this.repeated += 1;
      this.deck.push(this.deck[this.deckIndex]);
      this.deckIndex += 1;
      this.renderCard(false);
    });
  }

  private renderCardSummary(): void {
    this.shell(`
      <div class="result-hero">
        <div class="result-ring"><span class="big">${this.known}</span><span class="micro">DOMINADAS</span></div>
        <h2>Repaso de glosario completado</h2>
        <p class="reading">${this.known} término${this.known === 1 ? '' : 's'} dominado${this.known === 1 ? '' : 's'}${this.repeated ? ` · ${this.repeated} marcado${this.repeated === 1 ? '' : 's'} para repasar de nuevo (volvieron a aparecer en la tanda)` : ''}.</p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn" id="btn-done">Volver al repaso</button>
        </div>
      </div>
    `);
    this.root.querySelector('#btn-done')?.addEventListener('click', () => this.onExit());
  }

  // ── Preguntas falladas ──────────────────────────────────────────────────
  private renderFailed(): void {
    if (this.failedIndex >= this.failedQueue.length) {
      this.renderFailedSummary();
      return;
    }
    const item = this.failedQueue[this.failedIndex];
    const level = LEVELS.find((l) => l.id === item.levelId);
    const q = item.question;
    let selected = -1;

    this.shell(
      `
      <div class="step-label">Repaso de fallada — ${level?.codename ?? ''}</div>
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
      this.store.recordQuestionResult(item.levelId, item.questionIndex, correct);
      if (correct) {
        this.cleared += 1;
        this.store.addXp(XP_PER_CLEARED);
      }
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
            <div class="verdict">${correct ? `✓ DOMINADA · +${XP_PER_CLEARED} XP — sale de la cola de repaso` : '✗ SIGUE EN LA COLA — repasá el material del nodo'}</div>
            <div class="expl">${q.explanation}</div>
          </div>
          <button class="btn" id="btn-next">Continuar</button>
        </div>
      `;
      this.root.querySelector('#btn-next')?.addEventListener('click', () => {
        this.failedIndex += 1;
        this.renderFailed();
      });
    });
  }

  private renderFailedSummary(): void {
    const remaining = this.store.failedQuestionKeys.length;
    this.shell(`
      <div class="result-hero">
        <div class="result-ring ${remaining ? 'fail' : ''}"><span class="big">${this.cleared}</span><span class="micro">DOMINADAS</span></div>
        <h2>${remaining ? `Quedan ${remaining} pregunta${remaining === 1 ? '' : 's'} en la cola` : 'Cola de repaso vacía'}</h2>
        <p class="reading">${remaining ? 'Las falladas vuelven a aparecer hasta que las domines. Repasá el material del nodo antes del siguiente intento.' : 'Dominaste todas las preguntas que habías fallado. El conocimiento quedó consolidado.'}</p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn" id="btn-done">Volver al repaso</button>
        </div>
      </div>
    `);
    this.root.querySelector('#btn-done')?.addEventListener('click', () => this.onExit());
  }
}

function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
