# Tesina Quest — Archivo de Conocimiento

App web de estudio interactivo estilo **Brilliant** para preparar la tesina sobre
**Sistemas Multi-Agente y LLMs**. Diseño minimalista blanco y negro con inspiración
*Ghost in the Shell*.

## Qué es

Una ruta de **11 nodos** con desbloqueo secuencial:

- **Nodo 00** — Guía de estudio de Wooldridge (fundamentos MAS)
- **Nodos 01–09** — Nueve papers de arXiv (survey, AutoGen, benchmarks, patrones de
  arquitectura, evaluación empresarial, colaboración, incident response, roles)
- **Nodo 10** — Síntesis final contra *El Custodio*: examen integrador con 3 vidas

Cada nodo ofrece dos cosas:

1. **Material de estudio completo** — las secciones clave de cada paper (problema,
   método, resultados, conclusiones) traducidas al español y legibles dentro de la
   app, con índice navegable y **notas personales por nodo** (se guardan solas).
2. **Apunte en español (PDF)** — cada nodo genera su apunte tipografiado
   (`papers/nodo-XX.pdf`) con las secciones traducidas + autoevaluación con
   respuestas + glosario del nodo. También están las **páginas del paper original
   en inglés** (`nodo-XX-original.pdf`) y el enlace a arXiv.
3. **Lección estilo Brilliant** — archivos de lectura intercalados con verificaciones
   de comprensión con feedback inmediato y explicación.

Además, la sección **Repaso**:

- **Flashcards del glosario** con auto-evaluación ("la sabía / repasar de nuevo").
- **Cola de preguntas falladas**: cada error en una lección entra a la cola y solo
  sale cuando la respondés bien en el repaso (+10 XP por dominada).
- **Compendio completo (PDF)**: los 11 apuntes + autoevaluaciones + glosario
  bilingüe en un solo documento (`papers/compendio.pdf`) para imprimir u offline.

## Mecánicas

- **XP y rangos**: +15 XP por archivo leído, +25 por respuesta correcta, bonus por
  completar un nodo por primera vez. Rangos de RECLUTA a ARQUITECTO DEL NEXO.
- **Desbloqueo secuencial**: el nodo N requiere completar el N−1 (≥70% de aciertos).
- **Glosario bilingüe**: 53 términos (ES/EN + definición + nodo de origen) que se
  añaden automáticamente al leer; con búsqueda y filtro por nodo.
- **Examen final**: 8 preguntas de síntesis que cruzan todos los papers; 3 errores
  y se pierde la sincronización.
- **Progreso persistente** en `localStorage` (ficha del operativo: rango, precisión,
  habilidades de conocimiento desbloqueadas).

## Stack

- Vite + TypeScript estricto, sin frameworks (DOM vanilla).
- Playwright para el test de flujo end-to-end (desktop + mobile).

## Comandos

```bash
npm install
npm run dev        # http://127.0.0.1:5188
npm run build      # tsc + vite build → dist/
npm run preview    # sirve el build en :4188
npm test           # flujo completo en Chrome desktop y Safari mobile
```

## Estructura

```
src/
  content/levels.ts   # los 11 niveles: lecturas, quizzes, glosario, narrativa
  content/study.ts    # material de estudio: secciones traducidas de cada paper
  content/types.ts
  app/Store.ts        # XP, progreso, glosario, persistencia
  app/App.ts          # navegación + ruta + lector de material + glosario + progreso
  app/LessonScreen.ts # lección Brilliant: lectura/pregunta/feedback/resultado
  app/ReviewScreen.ts # repaso: flashcards + cola de preguntas falladas
  styles.css          # sistema de diseño B/N con detalles GitS
public/papers/        # apuntes en español, páginas originales (EN), compendio
```

El material de estudio fue traducido y sintetizado desde el texto completo de los
papers (descargados de arXiv y extraídos con pypdf) y desde la guía de estudio de
Wooldridge. Los apuntes en español se generan desde ese material con fpdf2; los
`nodo-XX-original.pdf` contienen las páginas originales más importantes de cada
paper (abstract, introducción, secciones centrales y conclusiones).
