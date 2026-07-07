import { LEVELS } from '../content/levels';
import { STUDY } from '../content/study';
import type { LevelConfig } from '../content/types';
import { LessonScreen } from './LessonScreen';
import { ReviewScreen, type ReviewMode } from './ReviewScreen';
import { Store } from './Store';

type Route =
  | { name: 'path' }
  | { name: 'lesson'; levelId: number }
  | { name: 'reader'; levelId: number }
  | { name: 'review' }
  | { name: 'review-run'; mode: ReviewMode }
  | { name: 'glossary' }
  | { name: 'progress' };

/** App estilo Brilliant: ruta de nodos, lecciones, glosario y progreso. */
export class App {
  private readonly store = new Store();
  private route: Route = { name: 'path' };
  private glossaryFilter = -1;
  private glossaryQuery = '';

  constructor(private readonly root: HTMLElement) {
    this.render();
  }

  private go(route: Route): void {
    this.route = route;
    this.render();
    window.scrollTo(0, 0);
  }

  private render(): void {
    if (this.route.name === 'lesson') {
      const level = LEVELS.find((l) => l.id === (this.route as { levelId: number }).levelId);
      if (level) {
        new LessonScreen(
          this.root,
          level,
          this.store,
          () => this.go({ name: 'path' }),
          () => this.go({ name: 'path' }),
        );
        this.publishDiagnostics();
        return;
      }
    }

    if (this.route.name === 'review-run') {
      new ReviewScreen(this.root, this.route.mode, this.store, () => this.go({ name: 'review' }));
      this.publishDiagnostics();
      return;
    }

    const screenHtml =
      this.route.name === 'glossary'
        ? this.glossaryHtml()
        : this.route.name === 'progress'
          ? this.progressHtml()
          : this.route.name === 'reader'
            ? this.readerHtml(this.route.levelId)
            : this.route.name === 'review'
              ? this.reviewHtml()
              : this.pathHtml();

    this.root.innerHTML = `
      ${this.navHtml()}
      <div class="kanji-mark">知識回収作戦</div>
      <main class="screen">${screenHtml}</main>
    `;
    this.wireNav();
    if (this.route.name === 'path') this.wirePath();
    if (this.route.name === 'reader') this.wireReader();
    if (this.route.name === 'review') this.wireReview();
    if (this.route.name === 'glossary') this.wireGlossary();
    if (this.route.name === 'progress') this.wireProgress();
    this.publishDiagnostics();
  }

  // ── Navegación ────────────────────────────────────────────────────────
  private navHtml(): string {
    const active = this.route.name;
    const link = (name: Route['name'], label: string) =>
      `<button class="navlink ${active === name ? 'active' : ''}" data-nav="${name}">${label}</button>`;
    return `
      <header class="topnav">
        <div class="brand">TESINA<span class="slash">//</span>QUEST</div>
        <nav>
          ${link('path', 'Ruta')}
          ${link('glossary', 'Glosario')}
          ${link('review', 'Repaso')}
          ${link('progress', 'Progreso')}
        </nav>
        <div class="nav-xp">${this.store.rank} · <strong>${this.store.xp} XP</strong></div>
      </header>
    `;
  }

  private wireNav(): void {
    for (const button of this.root.querySelectorAll<HTMLButtonElement>('[data-nav]')) {
      button.addEventListener('click', () => this.go({ name: button.dataset.nav as Route['name'] } as Route));
    }
  }

  // ── Ruta ──────────────────────────────────────────────────────────────
  private pathHtml(): string {
    const completed = this.store.completedCount;
    const nodes = LEVELS.map((level) => {
      const record = this.store.record(level.id);
      const unlocked = this.store.isUnlocked(level.id);
      const state = record.completed ? 'completed' : unlocked ? 'available' : 'locked';
      const stateLabel = record.completed
        ? `✓ ${record.bestScore}/${record.total}`
        : unlocked
          ? level.boss
            ? 'SÍNTESIS FINAL'
            : 'DISPONIBLE'
          : 'BLOQUEADO';
      const tag = unlocked ? 'button' : 'div';
      return `
        <div class="node ${state} ${level.boss ? 'boss' : ''}">
          <div class="node-dot"></div>
          <${tag} class="node-card" ${unlocked ? `data-level="${level.id}"` : ''}>
            <div class="node-index">${record.completed ? '✓' : level.boss ? '◉' : String(level.id).padStart(2, '0')}</div>
            <div class="node-body">
              <div class="micro">${level.codename}</div>
              <div class="node-title">${level.boss ? 'Síntesis integradora — El Custodio' : level.paperTitle}</div>
              <div class="node-topic">${level.topic}</div>
            </div>
            <div class="node-state">${stateLabel}</div>
          </${tag}>
        </div>
      `;
    }).join('');

    return `
      <div class="screen-header">
        <div class="micro">Archivo de conocimiento // Operación de recuperación</div>
        <h1>Sistemas Multi-Agente y LLMs</h1>
        <p class="sub">Once nodos de datos: la guía de Wooldridge, nueve papers y una síntesis final.
        Leé los archivos, superá las verificaciones y reconstruí la disciplina — nodo por nodo.</p>
        <hr class="hr" />
        <div class="micro">Progreso: ${completed}/${LEVELS.length} nodos · ${this.store.learnedTerms.length}/${this.store.totalTerms} términos</div>
      </div>
      <div class="path">${nodes}</div>
    `;
  }

  private wirePath(): void {
    for (const card of this.root.querySelectorAll<HTMLElement>('[data-level]')) {
      card.addEventListener('click', () => {
        const level = LEVELS.find((l) => l.id === Number(card.dataset.level));
        if (level) this.showIntro(level);
      });
    }
  }

  private showIntro(level: LevelConfig): void {
    const record = this.store.record(level.id);
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    const isLocal = level.paperUrl.startsWith('local://');
    backdrop.innerHTML = `
      <div class="modal">
        <div class="micro">${level.codename} — Briefing</div>
        <h2>${level.paperTitle}</h2>
        <div class="meta">${level.paperAuthors}${isLocal ? '' : ` · <a href="${level.paperUrl}" target="_blank" rel="noreferrer">paper original ↗</a>`}</div>
        <p class="brief">${level.briefing}</p>
        <div class="meta" style="margin-top:12px">
          ${level.fragments.length} archivos de lectura · ${level.quiz.length} verificaciones
          ${level.boss ? ' · 3 vidas — al tercer error se pierde la sincronización' : ` · se requiere ${Math.ceil(level.quiz.length * 0.7)}/${level.quiz.length} para superar`}
        </div>
        <div class="btn-row">
          <button class="btn ghost" id="btn-study">📄 Material de estudio</button>
          <button class="btn ${level.boss ? 'danger' : ''}" id="btn-begin">${record.completed ? 'Repasar lección' : level.boss ? 'Iniciar síntesis final' : 'Comenzar lección'}</button>
          <button class="btn ghost" id="btn-cancel">Cancelar</button>
        </div>
      </div>
    `;
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) backdrop.remove();
    });
    backdrop.querySelector('#btn-cancel')?.addEventListener('click', () => backdrop.remove());
    backdrop.querySelector('#btn-study')?.addEventListener('click', () => {
      backdrop.remove();
      this.go({ name: 'reader', levelId: level.id });
    });
    backdrop.querySelector('#btn-begin')?.addEventListener('click', () => {
      backdrop.remove();
      this.go({ name: 'lesson', levelId: level.id });
    });
    this.root.appendChild(backdrop);
  }

  // ── Lector de material de estudio ─────────────────────────────────────
  private readerHtml(levelId: number): string {
    const level = LEVELS.find((l) => l.id === levelId);
    const sections = STUDY[levelId];
    if (!level || !sections) return '<div class="empty-note">Material no encontrado.</div>';
    const isLocal = level.paperUrl.startsWith('local://');
    const id2 = String(levelId).padStart(2, '0');
    const apuntePath = `papers/nodo-${id2}.pdf`;
    const originalPath = `papers/nodo-${id2}-original.pdf`;
    const hasOriginal = levelId <= 9;

    const toc = sections
      .map((section, i) => `<button class="toc-link" data-s="${i}">§${i + 1} · ${section.heading}</button>`)
      .join('');

    const body = sections
      .map(
        (section, i) => `
        <section class="doc-section" id="sec-${i}">
          <div class="step-label">§${i + 1}</div>
          <h3>${section.heading}</h3>
          ${section.paragraphs.map((paragraph) => `<p class="reading">${paragraph}</p>`).join('')}
        </section>`,
      )
      .join('');

    return `
      <div class="screen-header">
        <button class="navlink" id="btn-back" style="padding-left:0">← Ruta</button>
        <div class="micro" style="margin-top:10px">${level.codename} — Material de estudio</div>
        <h1>${level.paperTitle}</h1>
        <p class="sub">${level.paperAuthors} · ${level.topic}</p>
        <div class="btn-row" style="margin-top:14px">
          <a class="btn ghost" href="${apuntePath}" target="_blank" rel="noreferrer">📄 Apunte en español (PDF)</a>
          ${hasOriginal ? `<a class="btn ghost" href="${originalPath}" target="_blank" rel="noreferrer">${levelId === 0 ? 'Guía original (PDF)' : 'Páginas del paper original (EN)'}</a>` : ''}
          ${isLocal ? '' : `<a class="btn ghost" href="${level.paperUrl}" target="_blank" rel="noreferrer">arXiv ↗</a>`}
        </div>
        <div class="micro" style="margin-top:16px">Índice</div>
        <div class="toc">${toc}</div>
      </div>
      <article class="doc">${body}</article>
      <div class="notes-box">
        <div class="micro">Tus notas sobre este nodo (se guardan solas)</div>
        <textarea id="node-notes" placeholder="Ideas para la tesis, dudas, conexiones con otros papers…">${escapeHtml(this.store.noteFor(levelId))}</textarea>
      </div>
      <div class="btn-row" style="justify-content:center;margin-top:26px">
        <button class="btn" id="btn-lesson">▶ ${this.store.record(levelId).completed ? 'Repasar la lección' : 'Comenzar la lección'}</button>
      </div>
    `;
  }

  private wireReader(): void {
    const levelId = this.route.name === 'reader' ? this.route.levelId : 0;
    this.root.querySelector('#btn-back')?.addEventListener('click', () => this.go({ name: 'path' }));
    this.root.querySelector('#btn-lesson')?.addEventListener('click', () => this.go({ name: 'lesson', levelId }));
    const notes = this.root.querySelector<HTMLTextAreaElement>('#node-notes');
    notes?.addEventListener('input', () => this.store.setNote(levelId, notes.value));
    for (const link of this.root.querySelectorAll<HTMLButtonElement>('.toc-link')) {
      link.addEventListener('click', () => {
        this.root.querySelector(`#sec-${link.dataset.s}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  // ── Repaso ────────────────────────────────────────────────────────────
  private reviewHtml(): string {
    const terms = this.store.learnedTerms.length;
    const failed = this.store.failedQuestionKeys.length;
    return `
      <div class="screen-header">
        <div class="micro">Consolidación de conocimiento</div>
        <h1>Repaso</h1>
        <p class="sub">El conocimiento que no se repasa se pierde. Dos herramientas: flashcards del
        glosario para fijar terminología, y la cola de preguntas falladas — cada error en una
        lección entra acá y solo sale cuando lo dominás.</p>
      </div>
      <div class="review-card">
        <div>
          <div class="micro">Flashcards</div>
          <div class="node-title">Glosario bilingüe</div>
          <div class="node-topic">${terms} término${terms === 1 ? '' : 's'} aprendido${terms === 1 ? '' : 's'} · tanda barajada · auto-evaluación "la sabía / repasar"</div>
        </div>
        <button class="btn" id="btn-cards" ${terms === 0 ? 'disabled' : ''}>▶ Repasar</button>
      </div>
      <div class="review-card">
        <div>
          <div class="micro">Repaso inteligente</div>
          <div class="node-title">Preguntas falladas</div>
          <div class="node-topic">${failed === 0 ? 'Cola vacía — ningún error pendiente de dominar.' : `${failed} pregunta${failed === 1 ? '' : 's'} pendiente${failed === 1 ? '' : 's'} · +10 XP por cada una dominada`}</div>
        </div>
        <button class="btn ${failed ? 'danger' : ''}" id="btn-failed" ${failed === 0 ? 'disabled' : ''}>▶ Practicar</button>
      </div>
      <div class="review-card">
        <div>
          <div class="micro">Estudio offline</div>
          <div class="node-title">Compendio completo (PDF)</div>
          <div class="node-topic">Los apuntes en español de los 11 nodos + autoevaluaciones + glosario completo, en un solo PDF para imprimir o leer sin conexión.</div>
        </div>
        <a class="btn ghost" href="papers/compendio.pdf" target="_blank" rel="noreferrer">📄 Descargar</a>
      </div>
    `;
  }

  private wireReview(): void {
    this.root.querySelector('#btn-cards')?.addEventListener('click', () => this.go({ name: 'review-run', mode: 'cards' }));
    this.root.querySelector('#btn-failed')?.addEventListener('click', () => this.go({ name: 'review-run', mode: 'failed' }));
  }

  // ── Glosario ──────────────────────────────────────────────────────────
  private glossaryHtml(): string {
    const terms = this.store.learnedTerms;
    const query = this.glossaryQuery.trim().toLowerCase();
    const filtered = terms.filter((term) => {
      if (this.glossaryFilter >= 0 && term.levelId !== this.glossaryFilter) return false;
      if (!query) return true;
      return (
        term.es.toLowerCase().includes(query) ||
        term.en.toLowerCase().includes(query) ||
        term.definition.toLowerCase().includes(query)
      );
    });
    const levelsWithTerms = [...new Set(terms.map((t) => t.levelId))].sort((a, b) => a - b);

    const entries = filtered.length
      ? filtered
          .map(
            (term) => `
        <div class="gl-entry">
          <div class="head">
            <b>${term.es}</b><span class="en">${term.en}</span>
            <span class="src">NODO ${String(term.levelId).padStart(2, '0')}</span>
          </div>
          <div class="def">${term.definition}</div>
        </div>`,
          )
          .join('')
      : `<div class="empty-note">${terms.length === 0 ? 'Todavía no recuperaste términos. Completá archivos de lectura en la ruta.' : 'Sin resultados para este filtro.'}</div>`;

    return `
      <div class="screen-header">
        <div class="micro">Base de datos bilingüe</div>
        <h1>Glosario técnico</h1>
        <p class="sub">${terms.length} de ${this.store.totalTerms} términos recuperados. Se añaden automáticamente al leer archivos.</p>
      </div>
      <div class="search-row">
        <input class="search-input" id="gl-search" type="search" placeholder="Buscar término…" value="${this.glossaryQuery}" />
      </div>
      <div class="chips">
        <button class="chip ${this.glossaryFilter === -1 ? 'active' : ''}" data-f="-1">Todos</button>
        ${levelsWithTerms
          .map(
            (id) =>
              `<button class="chip ${this.glossaryFilter === id ? 'active' : ''}" data-f="${id}">Nodo ${String(id).padStart(2, '0')}</button>`,
          )
          .join('')}
      </div>
      <div>${entries}</div>
    `;
  }

  private wireGlossary(): void {
    const search = this.root.querySelector<HTMLInputElement>('#gl-search');
    search?.addEventListener('input', () => {
      this.glossaryQuery = search.value;
      // Re-render solo la lista para no perder el foco: rerender completo es
      // aceptable aquí porque restauramos valor, pero preservamos el foco manualmente.
      const position = search.selectionStart ?? search.value.length;
      this.render();
      const restored = this.root.querySelector<HTMLInputElement>('#gl-search');
      restored?.focus();
      restored?.setSelectionRange(position, position);
    });
    for (const chip of this.root.querySelectorAll<HTMLButtonElement>('.chip')) {
      chip.addEventListener('click', () => {
        this.glossaryFilter = Number(chip.dataset.f);
        this.render();
      });
    }
  }

  // ── Progreso ──────────────────────────────────────────────────────────
  private progressHtml(): string {
    const next = this.store.nextRank;
    const prev = this.store.prevRankXp;
    const percent = next ? Math.min(100, ((this.store.xp - prev) / (next.xp - prev)) * 100) : 100;
    const accuracy = this.store.answered ? Math.round((this.store.correct / this.store.answered) * 100) : 0;

    const skills = LEVELS.map((level) => {
      const done = this.store.record(level.id).completed;
      return `
        <div class="skill-row ${done ? 'on' : 'off'}">
          <div class="badge">${done ? level.id : '·'}</div>
          <div>
            <div class="name">${level.skillName}</div>
            <div class="desc">${done ? level.skillDescription : `Bloqueada — completá ${level.codename}.`}</div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="screen-header">
        <div class="micro">Ficha del operativo</div>
        <h1>Progreso</h1>
      </div>
      <div class="rank-card">
        <div class="kanji-bg">階級</div>
        <div class="micro">Rango actual</div>
        <h2>${this.store.rank}</h2>
        <div class="rank-bar"><div class="rank-fill" style="width:${percent}%"></div></div>
        <div class="rank-next">${next ? `${this.store.xp} / ${next.xp} XP — siguiente: ${next.name}` : `${this.store.xp} XP — rango máximo alcanzado`}</div>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><div class="micro">Nodos</div><div class="val">${this.store.completedCount}/${LEVELS.length}</div></div>
        <div class="stat-card"><div class="micro">Términos</div><div class="val">${this.store.learnedTerms.length}/${this.store.totalTerms}</div></div>
        <div class="stat-card"><div class="micro">Precisión</div><div class="val">${accuracy}%</div></div>
        <div class="stat-card"><div class="micro">Respuestas</div><div class="val">${this.store.correct}/${this.store.answered}</div></div>
      </div>
      <div class="micro" style="margin-bottom:6px">Habilidades de conocimiento</div>
      <div>${skills}</div>
      <div class="btn-row">
        <button class="btn ghost" id="btn-reset" style="border-color:var(--red);color:var(--red)">Borrar todo el progreso</button>
      </div>
    `;
  }

  private wireProgress(): void {
    this.root.querySelector('#btn-reset')?.addEventListener('click', () => {
      if (window.confirm('¿Borrar todo el progreso? Esta acción no se puede deshacer.')) {
        this.store.reset();
        this.go({ name: 'path' });
      }
    });
  }

  private publishDiagnostics(): void {
    window.__TESINA_DIAGNOSTICS__ = {
      screen: this.route.name,
      levelId: this.route.name === 'lesson' ? this.route.levelId : null,
      xp: this.store.xp,
      completed: this.store.completedCount,
      terms: this.store.learnedTerms.length,
    };
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
