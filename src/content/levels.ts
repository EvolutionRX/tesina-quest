import type { LevelConfig } from './types';

const t = (en: string, es: string, definition: string, levelId: number) => ({
  en,
  es,
  definition,
  levelId,
});

export const LEVELS: LevelConfig[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 0 — TUTORIAL — Guía Wooldridge
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 0,
    codename: 'NODO-CERO · FUNDACIÓN',
    paperTitle: 'An Introduction to MultiAgent Systems (Guía de Estudio)',
    paperAuthors: 'Michael Wooldridge (2009) — síntesis de Mar',
    paperUrl: 'local://guia-wooldridge.pdf',
    topic: 'Fundamentos de Sistemas Multi-Agente',
    briefing:
      'Operativo: bienvenido al Nexo. Antes de El Silencio, todo el conocimiento sobre sistemas ' +
      'multi-agente vivía en la red. Este nodo de entrenamiento conserva los fundamentos: la teoría ' +
      'clásica de Wooldridge. Leé los archivos y demostrá que entendés la base antes de salir a campo.',
    extraction:
      'Fundamentos asegurados. Ya sabés qué es un agente, por qué existen los MAS y cómo se coordinan. ' +
      'Los nodos de la ciudad guardan el conocimiento moderno: LLMs que razonan, frameworks que orquestan. ' +
      'Tu misión real empieza ahora.',
    skillName: 'Doctrina Clásica',
    skillDescription: 'Comprensión de los fundamentos MAS: agentes, entornos, coordinación y negociación.',
    theme: { accent: '#c4a000', holo: '#66ccdd', fog: '#0d1321', layout: 0 },
    fragments: [
      {
        title: '¿Qué es un agente?',
        text:
          'Un agente es un sistema computacional situado en un entorno, capaz de realizar acciones ' +
          'autónomas para alcanzar sus objetivos. Sus cuatro propiedades esenciales: autonomía (opera sin ' +
          'intervención humana directa), reactividad (percibe y responde a cambios), proactividad (toma la ' +
          'iniciativa) y habilidad social (interactúa con otros agentes).',
        terms: [
          t('Agent', 'Agente', 'Sistema computacional autónomo situado en un entorno.', 0),
          t('Autonomy', 'Autonomía', 'Capacidad de operar sin intervención humana directa.', 0),
        ],
      },
      {
        title: 'Arquitecturas de agentes',
        text:
          'Wooldridge distingue tres arquitecturas: deliberativa (modelo simbólico del mundo y razonamiento ' +
          'lógico, como los sistemas BDI: Creencias, Deseos, Intenciones), reactiva (estímulo–respuesta sin ' +
          'representación interna) e híbrida (capas reactivas rápidas + capas deliberativas planificadas). ' +
          'Los agentes LLM modernos son híbridos: el LLM delibera, las tools ejecutan.',
        terms: [
          t('BDI Architecture', 'Arquitectura BDI', 'Modelo basado en Creencias, Deseos e Intenciones.', 0),
          t('Hybrid Architecture', 'Arquitectura Híbrida', 'Combina capas reactivas y deliberativas.', 0),
        ],
      },
      {
        title: 'Sistemas Multi-Agente',
        text:
          'Un MAS es un sistema compuesto por múltiples agentes que interactúan para resolver problemas que ' +
          'un solo agente no puede abordar eficazmente. Ventajas: dominios distribuidos, eficiencia por ' +
          'división del trabajo, robustez sin punto único de fallo y modelado natural de problemas ' +
          'inherentemente multi-agente. Propiedades: descentralización, datos distribuidos, procesamiento asíncrono.',
        terms: [
          t('Multi-Agent System', 'Sistema Multi-Agente (SMA)', 'Sistema de múltiples agentes que interactúan.', 0),
        ],
      },
      {
        title: 'Comunicación: actos de habla',
        text:
          'Los agentes se comunican mediante lenguajes ACL como KQML y FIPA-ACL. Cada mensaje se modela como ' +
          'un acto de habla: informar, solicitar, prometer, ordenar. Tiene un performative (intención ' +
          'comunicativa) y un contenido. En frameworks modernos esto sobrevive como mensajes JSON ' +
          'estructurados entre roles.',
        terms: [
          t('Speech Act', 'Acto de Habla', 'Intención comunicativa de un mensaje entre agentes.', 0),
          t('FIPA-ACL', 'FIPA-ACL', 'Estándar de lenguaje de comunicación entre agentes.', 0),
        ],
      },
      {
        title: 'Coordinación y negociación',
        text:
          'Coordinar es gestionar interdependencias entre acciones para evitar conflictos. Estrategias: ' +
          'supervisor, pipeline (DAG), routing, debate y market-based. El Contract Net Protocol (Smith, 1980) ' +
          'es el clásico: un manager anuncia una tarea, los contractors pujan y el manager adjudica. Es el ' +
          'antecesor directo del patrón de routing moderno.',
        terms: [
          t('Coordination', 'Coordinación', 'Gestión de interdependencias entre acciones de agentes.', 0),
          t('Contract Net Protocol', 'Protocolo de Red de Contratos', 'Un manager anuncia tareas, los agentes pujan y se adjudica al mejor.', 0),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Cuáles son las cuatro propiedades esenciales de un agente según Wooldridge?',
        options: [
          'Autonomía, reactividad, proactividad y habilidad social',
          'Velocidad, memoria, precisión y escalabilidad',
          'Percepción, acción, planificación y aprendizaje',
          'Creencias, deseos, intenciones y metas',
        ],
        correctIndex: 0,
        explanation:
          'Las cuatro propiedades son autonomía, reactividad, proactividad y habilidad social. BDI (creencias, deseos, intenciones) es una arquitectura, no las propiedades.',
      },
      {
        question: '¿Qué diferencia a una arquitectura deliberativa de una reactiva?',
        options: [
          'La deliberativa es más rápida que la reactiva',
          'La deliberativa mantiene un modelo simbólico del mundo y razona; la reactiva actúa por estímulo–respuesta',
          'La reactiva usa LLMs; la deliberativa usa reglas',
          'No hay diferencia: son sinónimos',
        ],
        correctIndex: 1,
        explanation:
          'La deliberativa razona sobre un modelo interno del mundo (ej. BDI); la reactiva responde directamente a estímulos sin representación interna.',
      },
      {
        question: '¿Por qué usar múltiples agentes en lugar de uno solo?',
        options: [
          'Porque un agente solo no puede ejecutar código',
          'Porque los LLMs lo requieren',
          'Por dominios distribuidos, eficiencia, robustez y modelado natural de problemas multi-agente',
          'Para reducir siempre el costo computacional',
        ],
        correctIndex: 2,
        explanation:
          'Wooldridge lista: limitación de un solo agente, información dispersa, división del trabajo, redundancia sin punto único de fallo, y problemas inherentemente multi-agente.',
      },
      {
        question: '¿Cómo funciona el Contract Net Protocol?',
        options: [
          'Todos los agentes votan y gana la mayoría',
          'Un manager anuncia una tarea, los contractors pujan y el manager adjudica',
          'Los agentes se conectan en una cadena secuencial fija',
          'Un agente central ejecuta todas las tareas',
        ],
        correctIndex: 1,
        explanation:
          'Es el modelo clásico de negociación: anuncio → pujas → adjudicación. Es la base teórica del patrón de routing moderno.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 1 — Survey de agentes LLM
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 1,
    codename: 'NODO-01 · PANORAMA',
    paperTitle: 'A Survey on Large Language Model based Autonomous Agents',
    paperAuthors: 'Wang et al. (2024)',
    paperUrl: 'https://arxiv.org/pdf/2308.11432',
    topic: 'State-of-the-art de agentes autónomos basados en LLMs',
    briefing:
      'Este nodo custodia el mapa completo del territorio: el survey de Wang y su equipo catalogó todo lo ' +
      'que se sabía sobre agentes autónomos basados en LLMs antes de El Silencio. Sin este mapa, el resto ' +
      'de los nodos son piezas sueltas. Recuperalo.',
    extraction:
      'Mapa recuperado. Ahora ves la estructura: perfil, memoria, planificación y acción. Cada framework ' +
      'que encuentres de acá en adelante es una instancia de esta anatomía.',
    skillName: 'Cartografía de Agentes',
    skillDescription: 'Visión panorámica: la anatomía unificada de un agente LLM (perfil, memoria, planificación, acción).',
    theme: { accent: '#4488cc', holo: '#66ccdd', fog: '#0a0e1a', layout: 1 },
    fragments: [
      {
        title: 'Un marco unificado',
        text:
          'El survey propone un marco unificado que abarca la mayoría de la investigación en agentes LLM. ' +
          'La construcción de un agente se descompone en cuatro módulos: perfil (quién es el agente), ' +
          'memoria (qué recuerda), planificación (cómo descompone problemas) y acción (cómo ejecuta en el entorno).',
        terms: [
          t('LLM-based Autonomous Agent', 'Agente Autónomo basado en LLM', 'Agente cuyo razonamiento central es un modelo de lenguaje grande.', 1),
          t('Profiling Module', 'Módulo de Perfil', 'Define identidad, rol y personalidad del agente (ej. system prompt).', 1),
        ],
      },
      {
        title: 'Memoria y planificación',
        text:
          'La memoria puede ser de corto plazo (contexto de la conversación) o largo plazo (almacenes ' +
          'externos con recuperación, ej. vectoriales). La planificación incluye descomposición de tareas, ' +
          'razonamiento paso a paso y auto-reflexión: el agente critica sus propios resultados para mejorar ' +
          'el siguiente intento.',
        terms: [
          t('Memory Module', 'Módulo de Memoria', 'Mecanismos de corto y largo plazo para retener y recuperar información.', 1),
          t('Planning Module', 'Módulo de Planificación', 'Descomposición de tareas y razonamiento con o sin retroalimentación.', 1),
        ],
      },
      {
        title: 'Acción y herramientas',
        text:
          'El módulo de acción traduce las decisiones del agente en efectos concretos: llamadas a APIs, ' +
          'ejecución de código, consultas a bases de datos. El uso de herramientas (tool use) es lo que ' +
          'convierte a un chatbot en un agente: puede afectar su entorno, no solo describirlo.',
        terms: [
          t('Action Module', 'Módulo de Acción', 'Traduce decisiones del agente en acciones sobre el entorno.', 1),
          t('Tool Use', 'Uso de Herramientas', 'Capacidad del agente de invocar APIs o funciones externas.', 1),
        ],
      },
      {
        title: 'Aplicaciones y evaluación',
        text:
          'El survey releva aplicaciones en ciencias sociales, ciencias naturales e ingeniería, y las ' +
          'estrategias de evaluación: subjetivas (juicio humano) y objetivas (benchmarks). También identifica ' +
          'limitaciones abiertas: alucinaciones, costos, y la dificultad de evaluar comportamiento emergente.',
        terms: [
          t('Benchmark', 'Benchmark', 'Conjunto estandarizado de tareas para medir el rendimiento de un sistema.', 1),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Cuáles son los cuatro módulos del marco unificado del survey de Wang et al.?',
        options: [
          'Entrada, procesamiento, salida y feedback',
          'Perfil, memoria, planificación y acción',
          'Percepción, razonamiento, comunicación y ejecución',
          'Prompt, contexto, respuesta y evaluación',
        ],
        correctIndex: 1,
        explanation: 'El survey descompone la arquitectura de un agente LLM en perfil, memoria, planificación y acción.',
      },
      {
        question: '¿Qué distingue la memoria de largo plazo de la de corto plazo en un agente LLM?',
        options: [
          'La de largo plazo usa almacenes externos con recuperación; la de corto plazo vive en el contexto',
          'La de largo plazo es más rápida',
          'La de corto plazo nunca se pierde',
          'Son lo mismo con nombres distintos',
        ],
        correctIndex: 0,
        explanation:
          'El contexto del modelo es memoria de corto plazo; los almacenes externos (ej. bases vectoriales) con recuperación son la memoria de largo plazo.',
      },
      {
        question: '¿Qué convierte a un LLM conversacional en un agente?',
        options: [
          'Tener más parámetros',
          'Responder en varios idiomas',
          'La capacidad de actuar sobre su entorno mediante herramientas',
          'Un system prompt más largo',
        ],
        correctIndex: 2,
        explanation: 'El módulo de acción y el tool use permiten al agente afectar su entorno, no solo generar texto.',
      },
      {
        question: '¿Qué incluye la auto-reflexión dentro de la planificación?',
        options: [
          'Reducir la temperatura del modelo',
          'Que el agente critique sus resultados para mejorar el siguiente intento',
          'Copiar la respuesta de otro agente',
          'Reiniciar la conversación al fallar',
        ],
        correctIndex: 1,
        explanation:
          'La planificación con retroalimentación incorpora crítica de los propios resultados (reflexión) para refinar planes.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 2 — AutoGen
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 2,
    codename: 'NODO-02 · CONVERSACIÓN',
    paperTitle: 'AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation',
    paperAuthors: 'Wu et al. (2023)',
    paperUrl: 'https://arxiv.org/pdf/2308.08155',
    topic: 'Framework fundacional de conversación multi-agente',
    briefing:
      'Nodo de ingeniería. Acá se guarda AutoGen, el framework de Microsoft que demostró que aplicaciones ' +
      'complejas podían construirse como conversaciones entre agentes. Es la pieza fundacional de tu tesis: ' +
      'entendé sus primitivas antes de compararlo con nada.',
    extraction:
      'AutoGen asegurado. Agentes conversables, programación por conversación, humanos en el loop. ' +
      'Las piezas de tu tesis empiezan a encajar.',
    skillName: 'Ingeniería Conversacional',
    skillDescription: 'Dominio de las primitivas de AutoGen: agentes conversables y programación por conversación.',
    theme: { accent: '#e63946', holo: '#66ccdd', fog: '#120a0d', layout: 2 },
    fragments: [
      {
        title: 'Agentes conversables',
        text:
          'AutoGen define agentes conversables y personalizables que pueden operar con distintas ' +
          'combinaciones de LLMs, entrada humana y herramientas. Un agente puede ser un LLM puro, un proxy ' +
          'de un humano, un ejecutor de código, o cualquier mezcla. La conversación es la interfaz universal.',
        terms: [
          t('Conversable Agent', 'Agente Conversable', 'Entidad de AutoGen que envía y recibe mensajes para ejecutar tareas.', 2),
        ],
      },
      {
        title: 'Programación por conversación',
        text:
          'La innovación central: los flujos de trabajo se programan como conversaciones. El desarrollador ' +
          'define patrones de interacción usando lenguaje natural y código. Un problema de matemáticas, una ' +
          'sesión de debugging o una decisión de negocio se modelan igual: mensajes entre agentes.',
        terms: [
          t('Conversation Programming', 'Programación por Conversación', 'Paradigma que define flujos de trabajo como intercambios de mensajes entre agentes.', 2),
        ],
      },
      {
        title: 'Humano en el loop',
        text:
          'AutoGen integra participación humana de forma nativa: el UserProxyAgent puede pedir confirmación, ' +
          'aportar contexto o corregir el rumbo en cualquier turno. Esto es clave en entornos empresariales ' +
          'donde la autonomía total es un riesgo.',
        terms: [
          t('Human-in-the-Loop', 'Humano en el Bucle', 'Diseño donde una persona supervisa, aprueba o corrige pasos del sistema.', 2),
        ],
      },
      {
        title: 'Aplicaciones demostradas',
        text:
          'El paper valida el framework en dominios muy distintos: matemáticas, programación y debugging, ' +
          'recuperación de información con RAG, optimización, toma de decisiones interactiva y entretenimiento. ' +
          'La generalidad del patrón conversacional es su tesis central.',
        terms: [
          t('Code Executor', 'Ejecutor de Código', 'Agente o componente que corre código generado y devuelve el resultado a la conversación.', 2),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Cuál es la primitiva central de AutoGen?',
        options: [
          'El grafo dirigido de tareas',
          'El agente conversable que interactúa por mensajes',
          'La base de datos vectorial',
          'El scheduler de procesos',
        ],
        correctIndex: 1,
        explanation: 'Todo en AutoGen se construye sobre agentes conversables que intercambian mensajes.',
      },
      {
        question: '¿Qué es la programación por conversación?',
        options: [
          'Chatear con el IDE',
          'Definir flujos de trabajo como patrones de interacción entre agentes, combinando lenguaje natural y código',
          'Generar código automáticamente sin supervisión',
          'Un protocolo de red propietario',
        ],
        correctIndex: 1,
        explanation:
          'AutoGen propone programar el comportamiento del sistema definiendo quién habla con quién, cuándo y con qué reglas.',
      },
      {
        question: '¿Cómo integra AutoGen la participación humana?',
        options: [
          'No la permite: los agentes son totalmente autónomos',
          'Solo al final, para evaluar el resultado',
          'De forma nativa: un agente proxy puede pedir entrada humana en cualquier turno',
          'Mediante un panel de administración separado',
        ],
        correctIndex: 2,
        explanation: 'El UserProxyAgent permite intervención humana en cualquier punto de la conversación.',
      },
      {
        question: '¿Qué combinaciones puede usar un agente de AutoGen?',
        options: [
          'Solo LLMs',
          'Solo LLMs y herramientas',
          'LLMs, entrada humana y herramientas, en cualquier combinación',
          'Solo código Python',
        ],
        correctIndex: 2,
        explanation: 'La flexibilidad de AutoGen está en poder mezclar LLM, humano y tools en un mismo agente.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 3 — Comparación de frameworks
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 3,
    codename: 'NODO-03 · ARSENAL',
    paperTitle: 'Understanding Multi-Agent LLM Frameworks: A Unified Benchmark and Experimental Analysis',
    paperAuthors: 'Orogat et al. (2026)',
    paperUrl: 'https://arxiv.org/pdf/2602.03128',
    topic: 'Comparación de AutoGen, CrewAI, LangGraph y otros frameworks',
    briefing:
      'Nodo de inteligencia comparada. Antes de El Silencio, los ingenieros discutían qué framework usar ' +
      'sin datos. Este nodo guarda MAFBench: el benchmark unificado que midió cómo las decisiones ' +
      'arquitectónicas cambian el rendimiento. Números, no opiniones.',
    extraction:
      'Datos comparativos asegurados. Ahora sabés que la arquitectura importa: hasta 100x de diferencia en ' +
      'latencia. Elegir framework es una decisión de ingeniería, no de moda.',
    skillName: 'Análisis Comparativo',
    skillDescription: 'Criterio para elegir frameworks multi-agente basado en evidencia experimental.',
    theme: { accent: '#66ccdd', holo: '#4488cc', fog: '#0a1418', layout: 3 },
    fragments: [
      {
        title: 'El problema: elegir a ciegas',
        text:
          'Los frameworks multi-agente (AutoGen, CrewAI, LangGraph y otros) toman decisiones arquitectónicas ' +
          'muy distintas sobre orquestación, estado y comunicación. El paper señala que se elegía framework ' +
          'sin entender cómo esas decisiones afectan el rendimiento del sistema.',
        terms: [
          t('Framework', 'Framework', 'Infraestructura de software que estructura cómo se construyen y coordinan agentes.', 3),
        ],
      },
      {
        title: 'Taxonomía arquitectónica',
        text:
          'La primera contribución es una taxonomía: un vocabulario común para comparar frameworks según su ' +
          'arquitectura (cómo orquestan, cómo comparten estado, cómo se comunican los agentes). Sin taxonomía ' +
          'común, cada comparación era manzanas contra naranjas.',
        terms: [
          t('Architectural Taxonomy', 'Taxonomía Arquitectónica', 'Clasificación sistemática de las decisiones de diseño de un framework.', 3),
        ],
      },
      {
        title: 'MAFBench',
        text:
          'MAFBench integra benchmarks existentes bajo un pipeline de ejecución estandarizado, para que ' +
          'todos los frameworks corran las mismas tareas en las mismas condiciones. Es la única forma justa ' +
          'de atribuir diferencias de rendimiento a la arquitectura y no al azar.',
        terms: [
          t('Unified Benchmark', 'Benchmark Unificado', 'Suite de evaluación que estandariza tareas y condiciones entre sistemas distintos.', 3),
        ],
      },
      {
        title: 'Los números',
        text:
          'Los hallazgos son dramáticos: diferencias de latencia de más de 100x entre frameworks, caídas de ' +
          'hasta 30% en precisión de planificación, y tasas de éxito de coordinación que se desploman de más ' +
          'del 90% a menos del 30% según la arquitectura. El paper cierra con principios de diseño accionables.',
        terms: [
          t('Coordination Success Rate', 'Tasa de Éxito de Coordinación', 'Porcentaje de tareas donde los agentes logran coordinarse correctamente.', 3),
          t('Latency', 'Latencia', 'Tiempo entre una solicitud y la respuesta completa del sistema.', 3),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Qué es MAFBench?',
        options: [
          'Un nuevo framework multi-agente',
          'Una suite de evaluación unificada que integra benchmarks bajo un pipeline estandarizado',
          'Un modelo de lenguaje especializado',
          'Una base de datos de prompts',
        ],
        correctIndex: 1,
        explanation:
          'MAFBench no es un framework: es la suite que permite comparar frameworks en igualdad de condiciones.',
      },
      {
        question: '¿Qué magnitud de diferencia de latencia encontraron entre frameworks?',
        options: ['Hasta 2x', 'Hasta 10x', 'Más de 100x', 'No midieron latencia'],
        correctIndex: 2,
        explanation: 'Las diferencias arquitectónicas produjeron latencias que difieren en más de 100 veces.',
      },
      {
        question: '¿Para qué sirve la taxonomía arquitectónica que propone el paper?',
        options: [
          'Para generar código automáticamente',
          'Para tener un vocabulario común que haga comparables las decisiones de diseño de los frameworks',
          'Para clasificar modelos de lenguaje por tamaño',
          'Para ordenar los papers por fecha',
        ],
        correctIndex: 1,
        explanation: 'Sin una taxonomía común, las comparaciones entre frameworks no son sistemáticas.',
      },
      {
        question: 'Según los experimentos, ¿cuánto puede caer la tasa de éxito de coordinación por decisiones arquitectónicas?',
        options: [
          'De más del 90% a menos del 30%',
          'Del 100% al 95%',
          'No cambia: la coordinación depende solo del modelo',
          'Del 50% al 40%',
        ],
        correctIndex: 0,
        explanation:
          'La arquitectura del framework puede hundir la coordinación de >90% a <30% en las mismas tareas.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 4 — Patrones de arquitectura
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 4,
    codename: 'NODO-04 · PLANOS',
    paperTitle: 'A Methodology for Selecting and Composing Runtime Architecture Patterns for Production LLM Agents',
    paperAuthors: 'Srinivasan (2026)',
    paperUrl: 'https://arxiv.org/pdf/2605.20173',
    topic: 'Patrones de arquitectura en producción',
    briefing:
      'Nodo de arquitectura. Guarda los planos: seis patrones de runtime para agentes en producción, y un ' +
      'concepto que lo cambia todo — la frontera estocástico-determinista. Donde el texto del LLM se ' +
      'convierte en acción del sistema, ahí se gana o se pierde la confiabilidad.',
    extraction:
      'Planos recuperados. Ya no diseñás agentes como demos: pensás en coordinación, estado y control, y ' +
      'sabés custodiar la frontera donde lo probabilístico toca lo real.',
    skillName: 'Arquitectura de Producción',
    skillDescription: 'Selección y composición de patrones de runtime: la frontera estocástico-determinista.',
    theme: { accent: '#c4a000', holo: '#66ccdd', fog: '#12100a', layout: 0 },
    fragments: [
      {
        title: 'La frontera estocástico-determinista',
        text:
          'El concepto central: la SDB (stochastic-deterministic boundary) es el punto donde la salida de un ' +
          'LLM se convierte en acción del sistema. Es la primitiva que soporta la carga de un runtime de ' +
          'producción: si esa frontera no valida, aísla y controla, el sistema hereda toda la varianza del modelo.',
        terms: [
          t('Stochastic-Deterministic Boundary', 'Frontera Estocástico-Determinista', 'Punto donde la salida probabilística del LLM se transforma en acción determinista del sistema.', 4),
        ],
      },
      {
        title: 'Tres preocupaciones: coordinación, estado, control',
        text:
          'La metodología organiza el diseño de runtimes alrededor de tres ejes: Coordinación (quién hace ' +
          'qué y cuándo), Estado (qué se comparte y cómo se versiona) y Control (cómo se limita y supervisa ' +
          'el comportamiento). Todo patrón responde a una combinación de estos tres.',
        terms: [
          t('Runtime', 'Runtime (entorno de ejecución)', 'Infraestructura que ejecuta y gobierna a los agentes en producción.', 4),
        ],
      },
      {
        title: 'Seis patrones componibles',
        text:
          'Los patrones, adaptados de sistemas distribuidos para trabajadores estocásticos: delegación ' +
          'jerárquica, scatter-gather + saga, secuenciación dirigida por eventos, máquina de estados ' +
          'compartida, supervisor + compuerta, y humano en el loop. Se componen entre sí según la carga de trabajo.',
        terms: [
          t('Hierarchical Delegation', 'Delegación Jerárquica', 'Un agente coordinador descompone y delega trabajo a agentes subordinados.', 4),
          t('Scatter-Gather', 'Dispersar-Reunir', 'Distribuir subtareas en paralelo y consolidar los resultados.', 4),
          t('Saga Pattern', 'Patrón Saga', 'Secuencia de pasos con acciones compensatorias si algo falla a mitad de camino.', 4),
        ],
      },
      {
        title: 'Replay divergence',
        text:
          'El paper introduce un modo de fallo propio de los LLMs: la divergencia de replay. Un flujo que ' +
          'funcionaba produce resultados distintos cuando cambia la versión del modelo o el prompt. ' +
          'Conclusión: a medida que la varianza del modelo baja, la selección de patrones y la robustez de ' +
          'la SDB se vuelven los drivers principales de confiabilidad.',
        terms: [
          t('Replay Divergence', 'Divergencia de Replay', 'Fallo donde el mismo flujo produce resultados distintos al cambiar modelo o prompt.', 4),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Qué es la frontera estocástico-determinista (SDB)?',
        options: [
          'El límite de tokens del modelo',
          'El punto donde la salida del LLM se convierte en acción del sistema',
          'La diferencia entre entrenamiento e inferencia',
          'Un firewall de red entre agentes',
        ],
        correctIndex: 1,
        explanation:
          'La SDB es donde lo probabilístico (texto del LLM) se transforma en lo determinista (acciones del sistema). Es la primitiva de confiabilidad del runtime.',
      },
      {
        question: '¿Cuáles son las tres preocupaciones que organizan el diseño de un runtime de agentes?',
        options: [
          'Velocidad, costo y precisión',
          'Entrada, proceso y salida',
          'Coordinación, estado y control',
          'Prompt, modelo y herramientas',
        ],
        correctIndex: 2,
        explanation: 'La metodología estructura todo patrón según Coordinación, Estado y Control.',
      },
      {
        question: '¿Qué es la divergencia de replay?',
        options: [
          'Cuando dos agentes repiten la misma acción',
          'Cuando el mismo flujo produce resultados distintos al cambiar la versión del modelo o el prompt',
          'Un error de red que duplica mensajes',
          'La pérdida de memoria de un agente',
        ],
        correctIndex: 1,
        explanation:
          'Es un modo de fallo específico de sistemas con LLM: el comportamiento no es estable ante cambios de modelo/prompt.',
      },
      {
        question: '¿Cuál de estos NO es uno de los seis patrones de runtime del paper?',
        options: [
          'Delegación jerárquica',
          'Scatter-gather con saga',
          'Descenso de gradiente distribuido',
          'Supervisor con compuerta (gate)',
        ],
        correctIndex: 2,
        explanation:
          'Los seis patrones son: delegación jerárquica, scatter-gather+saga, secuenciación por eventos, máquina de estados compartida, supervisor+gate y humano en el loop.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 5 — Evaluación empresarial continua
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 5,
    codename: 'NODO-05 · MEDICIÓN',
    paperTitle: 'Continuous Benchmark Generation for Evaluating Enterprise-scale LLM Agents',
    paperAuthors: 'Saxena et al. (2025)',
    paperUrl: 'https://arxiv.org/pdf/2511.10049',
    topic: 'Evaluación de agentes a escala empresarial',
    briefing:
      'Nodo de metrología. Problema: los benchmarks estáticos mueren rápido en una empresa donde los ' +
      'servicios cambian todos los meses. Este nodo guarda la respuesta de Saxena y su equipo: generar ' +
      'benchmarks continuamente, a partir de los propios documentos de la organización.',
    extraction:
      'Sistema de medición asegurado. Un benchmark que no evoluciona con la empresa mide el pasado. ' +
      'Ahora sabés construir evaluación que acompaña al sistema en producción.',
    skillName: 'Metrología Continua',
    skillDescription: 'Generación automática de benchmarks que evolucionan con los requisitos de la organización.',
    theme: { accent: '#4488cc', holo: '#66ccdd', fog: '#0b0f16', layout: 1 },
    fragments: [
      {
        title: 'Los benchmarks estáticos se quedan cortos',
        text:
          'Los benchmarks públicos fallan para agentes empresariales porque los servicios y requisitos ' +
          'evolucionan continuamente. Un agente puede rendir bien en el benchmark de ayer y mal en la ' +
          'realidad de hoy. La evaluación tiene que ser un proceso, no una foto.',
        terms: [
          t('Continuous Benchmarking', 'Benchmarking Continuo', 'Regeneración periódica de la evaluación a medida que cambian los requisitos.', 5),
        ],
      },
      {
        title: 'Generación automática desde documentos',
        text:
          'La propuesta: un proceso automatizado que genera benchmarks usando documentos semiestructurados ' +
          'de la organización y LLMs de última generación, partiendo de un puñado de ejemplos semilla. ' +
          'La empresa ya escribió sus requisitos; el sistema los convierte en tests.',
        terms: [
          t('Seed Example', 'Ejemplo Semilla', 'Caso inicial mínimo del que se derivan automáticamente más casos de evaluación.', 5),
          t('Semi-structured Document', 'Documento Semiestructurado', 'Fuente con estructura parcial (wikis, runbooks, tablas) usada para derivar tests.', 5),
        ],
      },
      {
        title: 'Caso de estudio: migración de servicios',
        text:
          'Demostraron el enfoque en un escenario de migración de servicios: un framework de evaluación ' +
          'mantenible que da retroalimentación rápida sobre el rendimiento del agente y soporta mejora ' +
          'iterativa en producción. La evaluación deja de ser un proyecto aparte y se integra al ciclo de desarrollo.',
        terms: [
          t('Evaluation Framework', 'Marco de Evaluación', 'Infraestructura que mide sistemáticamente el rendimiento de un agente.', 5),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Por qué los benchmarks estáticos fallan para agentes empresariales?',
        options: [
          'Porque son demasiado difíciles',
          'Porque los servicios y requisitos de la empresa evolucionan continuamente',
          'Porque los LLMs los memorizan durante el entrenamiento',
          'Porque cuestan demasiado dinero',
        ],
        correctIndex: 1,
        explanation:
          'El paper parte de que en la empresa los servicios cambian constantemente, y un benchmark fijo mide una realidad que ya no existe.',
      },
      {
        question: '¿Qué insumos usa el proceso de generación automática de benchmarks?',
        options: [
          'Datasets públicos de internet',
          'Documentos semiestructurados de la organización, LLMs y ejemplos semilla mínimos',
          'Encuestas a los empleados',
          'Logs de producción exclusivamente',
        ],
        correctIndex: 1,
        explanation:
          'Combina documentos semiestructurados con modelos de última generación, partiendo de pocos ejemplos semilla.',
      },
      {
        question: '¿En qué caso de estudio se demostró el enfoque?',
        options: [
          'Atención al cliente bancario',
          'Diagnóstico médico',
          'Migración de servicios',
          'Generación de marketing',
        ],
        correctIndex: 2,
        explanation: 'El caso de estudio fue una migración de servicios a escala empresarial.',
      },
      {
        question: '¿Cuál es el beneficio central del benchmarking continuo en producción?',
        options: [
          'Elimina la necesidad de tests unitarios',
          'Retroalimentación rápida sobre el agente y soporte para mejora iterativa',
          'Reduce el tamaño del modelo',
          'Garantiza cero errores',
        ],
        correctIndex: 1,
        explanation:
          'El framework resultante es mantenible y da feedback rápido, habilitando iteración segura en producción.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 6 — Colaboración multi-agente empresarial
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 6,
    codename: 'NODO-06 · SINERGIA',
    paperTitle: 'Towards Effective GenAI Multi-Agent Collaboration: Design and Evaluation for Enterprise Applications',
    paperAuthors: 'Shu et al. (2024)',
    paperUrl: 'https://arxiv.org/pdf/2412.05449',
    topic: 'Diseño y evaluación de colaboración multi-agente empresarial',
    briefing:
      'Nodo corporativo. Guarda el informe técnico de AWS sobre colaboración multi-agente: dos modos de ' +
      'operación, tres dominios empresariales, y la evidencia de que colaborar mejora el éxito hasta 70% ' +
      'sobre un agente solo. Recuperá los datos.',
    extraction:
      'Evidencia de sinergia asegurada. Coordinación paralela cuando importa la calidad, routing cuando ' +
      'importa la latencia, payload referencing cuando el contenido pesa. Decisiones con números.',
    skillName: 'Colaboración Táctica',
    skillDescription: 'Modos de coordinación y routing entre agentes, con evidencia empresarial.',
    theme: { accent: '#e63946', holo: '#4488cc', fog: '#100a10', layout: 2 },
    fragments: [
      {
        title: 'Dos modos de operación',
        text:
          'El estudio evalúa dos modos: coordinación (los agentes se comunican en paralelo entre sí) y ' +
          'routing (los mensajes se reenvían eficientemente al agente adecuado). Coordinación maximiza la ' +
          'colaboración; routing minimiza la latencia. No hay un ganador universal: hay trade-offs.',
        terms: [
          t('Coordination Mode', 'Modo Coordinación', 'Comunicación paralela entre agentes para colaborar en una tarea.', 6),
          t('Routing Mode', 'Modo Enrutamiento', 'Reenvío eficiente de cada mensaje al agente especializado adecuado.', 6),
        ],
      },
      {
        title: 'Hasta 70% más éxito',
        text:
          'Benchmarks con escenarios artesanales de tres dominios empresariales muestran que la colaboración ' +
          'multi-agente mejora la tasa de éxito de objetivos hasta 70% comparada con un enfoque de agente único. ' +
          'La especialización y el paralelismo pagan.',
        terms: [
          t('Goal Success Rate', 'Tasa de Éxito de Objetivos', 'Porcentaje de tareas cuyo objetivo final se cumple.', 6),
        ],
      },
      {
        title: 'Payload referencing',
        text:
          'En tareas intensivas en código, pasar referencias al contenido (payload referencing) en lugar de ' +
          'copiar el contenido completo en cada mensaje mejoró el rendimiento en 23%. Menos duplicación de ' +
          'contexto, menos ruido, mejores resultados.',
        terms: [
          t('Payload Referencing', 'Referenciación de Contenido', 'Pasar referencias a datos pesados en lugar de copiarlos en cada mensaje.', 6),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Cuáles son los dos modos de operación evaluados?',
        options: [
          'Síncrono y asíncrono',
          'Coordinación (comunicación paralela) y routing (reenvío eficiente)',
          'Centralizado y distribuido',
          'Rápido y preciso',
        ],
        correctIndex: 1,
        explanation:
          'El informe compara coordination mode (agentes comunicándose en paralelo) contra routing mode (reenvío al especialista).',
      },
      {
        question: '¿Cuánto mejora la colaboración multi-agente la tasa de éxito frente a un agente único?',
        options: ['Hasta 7%', 'Hasta 23%', 'Hasta 70%', 'No mejora'],
        correctIndex: 2,
        explanation: 'La mejora reportada llega hasta el 70% en tasa de éxito de objetivos.',
      },
      {
        question: '¿Qué es payload referencing y cuánto mejoró las tareas de código?',
        options: [
          'Comprimir mensajes; mejoró 5%',
          'Pasar referencias al contenido en lugar de copiarlo; mejoró 23%',
          'Cifrar el contenido; mejoró la seguridad',
          'Dividir el código en chunks; mejoró 70%',
        ],
        correctIndex: 1,
        explanation:
          'Referenciar los datos pesados en lugar de duplicarlos en cada mensaje mejoró 23% las tareas intensivas en código.',
      },
      {
        question: '¿Qué ventaja principal aporta el routing estratégico de mensajes?',
        options: [
          'Reduce sustancialmente la latencia manteniendo la efectividad',
          'Elimina la necesidad de agentes especializados',
          'Garantiza respuestas idénticas',
          'Aumenta el número de agentes',
        ],
        correctIndex: 0,
        explanation: 'El routing disminuye el tiempo de procesamiento sin sacrificar efectividad.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 7 — Orquestación para respuesta a incidentes
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 7,
    codename: 'NODO-07 · CRISIS',
    paperTitle: 'Multi-Agent LLM Orchestration Achieves Deterministic, High-Quality Decision Support for Incident Response',
    paperAuthors: 'Drammeh (2025)',
    paperUrl: 'https://arxiv.org/pdf/2511.15755',
    topic: 'Caso de estudio de orquestación multi-agente en producción',
    briefing:
      'Nodo de crisis. Cuando un sistema cae a las 3 AM, las recomendaciones vagas matan. Este nodo guarda ' +
      '348 experimentos controlados que compararon un agente único contra orquestación multi-agente en ' +
      'respuesta a incidentes. El resultado es brutal. Recuperalo.',
    extraction:
      'Caso de crisis asegurado. 100% de recomendaciones accionables contra 1.7%. La arquitectura no hace ' +
      'al sistema más rápido: lo hace confiable. Esa es la lección para tu tesis.',
    skillName: 'Protocolo de Crisis',
    skillDescription: 'Orquestación determinista para soporte de decisiones en incidentes de producción.',
    theme: { accent: '#e63946', holo: '#c4a000', fog: '#130808', layout: 3 },
    fragments: [
      {
        title: '348 experimentos controlados',
        text:
          'El estudio ejecutó 348 experimentos sobre escenarios de incidente idénticos, comparando un agente ' +
          'único contra un sistema multi-agente orquestado. Mismo modelo, mismos incidentes: solo cambia la ' +
          'arquitectura. Diseño experimental limpio para aislar el efecto de la orquestación.',
        terms: [
          t('Incident Response', 'Respuesta a Incidentes', 'Proceso de diagnóstico y mitigación cuando un sistema de producción falla.', 7),
        ],
      },
      {
        title: '100% vs 1.7%',
        text:
          'El sistema multi-agente logró una tasa de recomendaciones accionables del 100%, contra 1.7% del ' +
          'agente único, con mejoras sustanciales en especificidad y corrección. Y ambas arquitecturas ' +
          'tardaron un tiempo similar: el beneficio arquitectónico es la confiabilidad, no la velocidad.',
        terms: [
          t('Actionable Recommendation', 'Recomendación Accionable', 'Sugerencia concreta y ejecutable, no un consejo vago.', 7),
        ],
      },
      {
        title: 'La métrica Decision Quality',
        text:
          'El paper introduce una métrica nueva, Decision Quality, que mide validez, especificidad y ' +
          'corrección: propiedades que los métodos de evaluación de LLMs existentes pasan por alto. Todo el ' +
          'código, configuraciones Docker y datos experimentales son públicos para verificación independiente.',
        terms: [
          t('Decision Quality', 'Calidad de Decisión', 'Métrica que combina validez, especificidad y corrección de una recomendación.', 7),
          t('Determinism', 'Determinismo', 'Propiedad de producir resultados consistentes y reproducibles.', 7),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Qué tasa de recomendaciones accionables logró el sistema multi-agente frente al agente único?',
        options: ['70% vs 30%', '100% vs 1.7%', '90% vs 60%', '50% vs 25%'],
        correctIndex: 1,
        explanation: 'El contraste fue 100% (multi-agente) contra 1.7% (agente único) en los 348 experimentos.',
      },
      {
        question: '¿Dónde está el beneficio arquitectónico según el estudio?',
        options: [
          'En la velocidad: el multi-agente es mucho más rápido',
          'En el costo: usa menos tokens',
          'En la confiabilidad: ambos tardan similar, pero el multi-agente es consistente y accionable',
          'En la memoria: recuerda más contexto',
        ],
        correctIndex: 2,
        explanation:
          'Ambas arquitecturas tienen tiempos similares; la diferencia está en confiabilidad y calidad, no en velocidad.',
      },
      {
        question: '¿Qué mide la métrica Decision Quality?',
        options: [
          'Tokens por segundo',
          'Validez, especificidad y corrección de las recomendaciones',
          'La satisfacción del usuario',
          'El costo por incidente',
        ],
        correctIndex: 1,
        explanation:
          'Decision Quality captura propiedades que las métricas de LLM habituales ignoran: validez, especificidad y corrección.',
      },
      {
        question: '¿Qué hizo el autor para permitir verificación independiente?',
        options: [
          'Nada: los datos son confidenciales',
          'Publicó solo el paper',
          'Publicó código, configuraciones Docker y datos experimentales',
          'Ofreció acceso pago a la API',
        ],
        correctIndex: 2,
        explanation: 'Todo el material experimental es público para reproducir los resultados.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 8 — Benchmark empresarial de razonamiento grounded
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 8,
    codename: 'NODO-08 · ARCHIVO',
    paperTitle: 'OfficeQA Pro: An Enterprise Benchmark for End-to-End Grounded Reasoning',
    paperAuthors: 'Opsahl-Ong et al. (2026)',
    paperUrl: 'https://arxiv.org/pdf/2603.08655',
    topic: 'Benchmark para razonamiento empresarial con documentos',
    briefing:
      'Nodo de archivo profundo. 89.000 páginas de boletines del Tesoro de EE.UU., 26 millones de valores ' +
      'numéricos, y una pregunta incómoda: ¿pueden los agentes razonar de verdad sobre documentos reales? ' +
      'Este nodo guarda OfficeQA Pro y su respuesta humillante.',
    extraction:
      'Archivo asegurado. Los mejores modelos no llegan al 5% sin acceso a los documentos. El razonamiento ' +
      'grounded de nivel empresarial sigue abierto — y ahí hay una tesis que escribir.',
    skillName: 'Razonamiento Anclado',
    skillDescription: 'Evaluación de razonamiento end-to-end sobre documentos empresariales reales.',
    theme: { accent: '#66ccdd', holo: '#c4a000', fog: '#0a1214', layout: 0 },
    fragments: [
      {
        title: 'Un corpus brutal',
        text:
          'OfficeQA Pro se construye sobre boletines históricos del Tesoro de EE.UU.: 89.000 páginas con 26 ' +
          'millones de valores numéricos. Las 133 preguntas exigen integrar texto no estructurado con ' +
          'información tabular. No hay atajos: hay que leer, cruzar y calcular.',
        terms: [
          t('Grounded Reasoning', 'Razonamiento Anclado', 'Razonar sobre evidencia documental concreta, no sobre conocimiento memorizado.', 8),
        ],
      },
      {
        title: 'El conocimiento paramétrico no alcanza',
        text:
          'Modelos líderes logran menos del 5% de precisión usando solo conocimiento paramétrico (lo ' +
          'memorizado en sus pesos), y menos del 12% incluso con acceso a la web. Sin anclaje en los ' +
          'documentos correctos, el modelo más potente falla casi siempre.',
        terms: [
          t('Parametric Knowledge', 'Conocimiento Paramétrico', 'Información memorizada en los pesos del modelo durante el entrenamiento.', 8),
        ],
      },
      {
        title: 'Las herramientas ayudan, pero no salvan',
        text:
          'Las herramientas de procesamiento estructurado de documentos aportan una mejora relativa promedio ' +
          'del 16.1% entre agentes. Es real pero modesta: incluso con optimización, los agentes actuales ' +
          'quedan lejos de la confiabilidad de nivel empresarial en razonamiento anclado.',
        terms: [
          t('Tabular Reasoning', 'Razonamiento Tabular', 'Extraer e integrar información de tablas para responder preguntas.', 8),
        ],
      },
    ],
    quiz: [
      {
        question: '¿De qué se compone el corpus de OfficeQA Pro?',
        options: [
          'Artículos de Wikipedia',
          '89.000 páginas de boletines del Tesoro de EE.UU. con 26 millones de valores numéricos',
          'Conversaciones de soporte técnico',
          'Código fuente de proyectos open source',
        ],
        correctIndex: 1,
        explanation: 'El benchmark usa boletines históricos del Tesoro: 89k páginas, 26M de valores numéricos, 133 preguntas.',
      },
      {
        question: '¿Qué precisión logran los modelos líderes usando solo conocimiento paramétrico?',
        options: ['Menos del 5%', 'Alrededor del 50%', 'Más del 80%', 'Exactamente 16.1%'],
        correctIndex: 0,
        explanation:
          'Sin acceso a los documentos, ni siquiera llegan al 5%; con web, menos del 12%. El anclaje documental es imprescindible.',
      },
      {
        question: '¿Cuánto mejora el uso de herramientas de procesamiento estructurado de documentos?',
        options: [
          'Resuelve el benchmark por completo',
          'Una mejora relativa promedio del 16.1%',
          'No aporta nada',
          'Duplica la precisión en todos los casos',
        ],
        correctIndex: 1,
        explanation: 'Las herramientas ayudan (16.1% relativo promedio) pero no cierran la brecha de confiabilidad.',
      },
      {
        question: '¿Cuál es la conclusión central de OfficeQA Pro?',
        options: [
          'Los agentes actuales ya son confiables para razonamiento empresarial',
          'Los agentes actuales quedan lejos de la confiabilidad empresarial en razonamiento anclado',
          'El problema es el idioma de los documentos',
          'Los benchmarks no sirven para nada',
        ],
        correctIndex: 1,
        explanation:
          'Incluso con optimización y herramientas, la brecha hacia la confiabilidad de nivel empresarial sigue siendo grande.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 9 — Colaboración con roles especializados
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 9,
    codename: 'NODO-09 · JERARQUÍA',
    paperTitle: 'Beyond the All-in-One Agent: Benchmarking Role-Specialized Multi-Agent Collaboration in Enterprise Workflows',
    paperAuthors: 'Yu et al. (2026)',
    paperUrl: 'https://arxiv.org/pdf/2605.08761',
    topic: 'Especialización por roles en flujos empresariales',
    briefing:
      'Último nodo estándar. Guarda EntCollabBench: una organización simulada con permisos restringidos, ' +
      'seis departamentos y roles especializados. La pregunta que responde: ¿saben los agentes trabajar ' +
      'como una organización real, con jerarquías y aprobaciones? Spoiler: les cuesta.',
    extraction:
      'Jerarquía asegurada. Delegación, transferencia de contexto, cierre de workflows: los puntos débiles ' +
      'exactos de los agentes actuales en organizaciones reales. Tenés el mapa completo. Queda un nodo: el Custodio.',
    skillName: 'Mando Organizacional',
    skillDescription: 'Colaboración con roles especializados bajo permisos y flujos de aprobación reales.',
    theme: { accent: '#c4a000', holo: '#4488cc', fog: '#100e0a', layout: 1 },
    fragments: [
      {
        title: 'Más allá del agente todo-en-uno',
        text:
          'Los benchmarks existentes prueban agentes individuales con acceso irrestricto a herramientas. ' +
          'EntCollabBench simula lo contrario: una organización con permisos restringidos y roles ' +
          'especializados distribuidos en seis departamentos, con subconjuntos de evaluación de workflows y aprobaciones.',
        terms: [
          t('Role Specialization', 'Especialización por Roles', 'Asignar a cada agente un rol con permisos y responsabilidades acotadas.', 9),
        ],
      },
      {
        title: 'Donde los agentes fallan',
        text:
          'Los agentes contemporáneos luchan con la colaboración empresarial, en particular con: delegación, ' +
          'transferencia de contexto, grounding de parámetros, cierre de workflows y compromiso de ' +
          'decisiones. Exactamente las habilidades que una organización da por sentadas en un empleado.',
        terms: [
          t('Delegation', 'Delegación', 'Transferir una subtarea a otro agente con la autoridad y el contexto necesarios.', 9),
          t('Context Transfer', 'Transferencia de Contexto', 'Pasar a otro agente la información necesaria para continuar el trabajo.', 9),
          t('Workflow Closure', 'Cierre de Workflow', 'Completar formalmente un flujo: confirmaciones, registros y estados finales.', 9),
        ],
      },
      {
        title: 'Evaluación rigurosa, no subjetiva',
        text:
          'El framework evalúa con trazas de ejecución, verificación del estado de la base de datos y ' +
          'adjudicación determinista de políticas — no con jueces LLM subjetivos. Un entorno reproducible ' +
          'para desarrollar agentes aptos para uso organizacional.',
        terms: [
          t('Execution Trace', 'Traza de Ejecución', 'Registro paso a paso de las acciones de un agente, usado para evaluar objetivamente.', 9),
        ],
      },
    ],
    quiz: [
      {
        question: '¿Qué simula EntCollabBench que los benchmarks anteriores no capturaban?',
        options: [
          'Conversaciones más largas',
          'Una organización con permisos restringidos y roles especializados en seis departamentos',
          'Modelos más grandes',
          'Usuarios impacientes',
        ],
        correctIndex: 1,
        explanation:
          'La novedad es el realismo organizacional: permisos, roles, departamentos y flujos de aprobación.',
      },
      {
        question: '¿En qué habilidades luchan los agentes según el benchmark?',
        options: [
          'Matemáticas y traducción',
          'Delegación, transferencia de contexto, grounding de parámetros, cierre de workflows y compromiso de decisiones',
          'Velocidad de respuesta',
          'Generación de imágenes',
        ],
        correctIndex: 1,
        explanation: 'Las debilidades son las habilidades organizacionales: delegar, transferir contexto, cerrar flujos, comprometerse.',
      },
      {
        question: '¿Cómo evalúa EntCollabBench a los agentes?',
        options: [
          'Con jueces LLM que opinan sobre las respuestas',
          'Con encuestas a usuarios',
          'Con trazas de ejecución, verificación de estado de base de datos y adjudicación determinista de políticas',
          'Con el tiempo total de ejecución',
        ],
        correctIndex: 2,
        explanation:
          'La evaluación es objetiva y reproducible: trazas, estado de la BD y políticas deterministas, no juicio subjetivo.',
      },
      {
        question: '¿Por qué importa la especialización por roles frente al agente "todo-en-uno"?',
        options: [
          'Porque es más barata siempre',
          'Porque refleja cómo operan las organizaciones reales: permisos acotados y responsabilidades definidas',
          'Porque los LLM no pueden hacer más de una cosa',
          'Porque reduce el número de mensajes',
        ],
        correctIndex: 1,
        explanation:
          'Las empresas reales restringen permisos y especializan roles; un benchmark realista debe capturar eso.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIVEL 10 — JEFE FINAL — Síntesis
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 10,
    codename: 'NÚCLEO · EL CUSTODIO',
    paperTitle: 'Síntesis Integradora — Todos los papers',
    paperAuthors: 'Operativo: vos',
    paperUrl: 'local://sintesis-final',
    topic: 'Síntesis de los 10 niveles: conectar todos los conceptos',
    briefing:
      'Llegaste al Núcleo. El Custodio del Silencio es el guardián que fragmentó el conocimiento: una ' +
      'inteligencia que solo cede ante quien puede CONECTAR los conceptos, no solo recitarlos. Cada error ' +
      'restaura su integridad; cada síntesis correcta lo debilita. No hay archivos nuevos acá: todo lo que ' +
      'necesitás ya lo llevás encima. Demostralo.',
    extraction:
      'EL SILENCIO HA TERMINADO. El conocimiento fluye de nuevo por la red: de Wooldridge a los runtimes de ' +
      'producción, de los actos de habla al payload referencing, del Contract Net al routing mode. ' +
      'Reconstruiste el mapa completo. La tesis es tuya, operativo. Misión cumplida.',
    skillName: 'Síntesis Maestra',
    skillDescription: 'Integración total: conectar la teoría clásica MAS con los sistemas LLM modernos.',
    theme: { accent: '#e63946', holo: '#66ccdd', fog: '#0a060a', layout: 2 },
    boss: true,
    fragments: [
      {
        title: 'El hilo conductor',
        text:
          'De Wooldridge (1995-2009) a los papers de 2026 hay una sola historia: cómo estructurar la ' +
          'interacción entre agentes. Los performatives de FIPA-ACL viven en los mensajes JSON de AutoGen; ' +
          'el Contract Net vive en el routing mode; las sociedades de agentes viven en los roles ' +
          'especializados de EntCollabBench.',
        terms: [
          t('Orchestration Pattern', 'Patrón de Orquestación', 'Forma recurrente de estructurar la coordinación entre agentes (supervisor, DAG, routing, debate...).', 10),
        ],
      },
      {
        title: 'La lección de la evidencia',
        text:
          'Los números convergen: la arquitectura importa más que el modelo. 100x de diferencia en latencia ' +
          '(MAFBench), 70% más éxito colaborando (AWS), 100% vs 1.7% en accionabilidad (incident response). ' +
          'Y la evaluación debe ser continua, anclada y organizacionalmente realista.',
        terms: [
          t('Architecture over Model', 'Arquitectura sobre Modelo', 'Principio: las decisiones de orquestación afectan más el resultado que el modelo elegido.', 10),
        ],
      },
    ],
    quiz: [
      {
        question: 'SÍNTESIS: ¿Qué patrón moderno es el heredero directo del Contract Net Protocol de Wooldridge?',
        options: [
          'El modo routing: un clasificador asigna cada tarea al agente especializado adecuado',
          'La memoria de largo plazo con bases vectoriales',
          'El patrón saga con compensaciones',
          'El benchmarking continuo',
        ],
        correctIndex: 0,
        explanation:
          'Contract Net: anuncio → pujas → adjudicación. Routing: clasificación → asignación al especialista. Misma estructura social, nueva implementación.',
      },
      {
        question: 'SÍNTESIS: Un agente LLM moderno (razonamiento LLM + ejecución de tools) es, en términos de Wooldridge...',
        options: [
          'Una arquitectura puramente reactiva',
          'Una arquitectura híbrida: capa deliberativa (LLM) + capa reactiva (tools)',
          'Una arquitectura puramente deliberativa',
          'Un sistema sin arquitectura',
        ],
        correctIndex: 1,
        explanation:
          'El LLM aporta deliberación (razonamiento simbólico-ish); las tools aportan la capa reactiva de ejecución inmediata.',
      },
      {
        question: 'SÍNTESIS: MAFBench encontró >100x de diferencia en latencia y Drammeh encontró tiempos similares entre arquitecturas. ¿Cómo se reconcilian?',
        options: [
          'Uno de los dos papers está mal',
          'MAFBench compara frameworks distintos entre sí; Drammeh compara single vs multi-agente sobre la misma infraestructura: el costo arquitectónico depende de qué se varía',
          'La latencia no es una métrica válida',
          'Los dos midieron lo mismo',
        ],
        correctIndex: 1,
        explanation:
          'MAFBench varía el framework (infraestructura completa); Drammeh varía la topología sobre la misma base. Son dimensiones distintas del espacio de diseño.',
      },
      {
        question: 'SÍNTESIS: ¿Dónde ubicarías la "frontera estocástico-determinista" (SDB) en el marco de cuatro módulos del survey de Wang?',
        options: [
          'En el módulo de perfil',
          'En el módulo de memoria',
          'En el módulo de acción: donde la decisión del LLM se convierte en efecto sobre el entorno',
          'Fuera del agente',
        ],
        correctIndex: 2,
        explanation:
          'La SDB es exactamente la transición del razonamiento (planificación) a la ejecución (acción): el punto crítico de confiabilidad.',
      },
      {
        question: 'SÍNTESIS: OfficeQA Pro (<5% paramétrico) y EntCollabBench (fallas en delegación) apuntan a la misma conclusión. ¿Cuál?',
        options: [
          'Los modelos necesitan más parámetros',
          'La brecha hacia la confiabilidad empresarial no se cierra con mejores modelos sino con anclaje documental y estructura organizacional',
          'Los benchmarks son demasiado difíciles y deben simplificarse',
          'Los agentes ya están listos para producción',
        ],
        correctIndex: 1,
        explanation:
          'Ambos benchmarks muestran que el cuello de botella es el anclaje (documentos, permisos, roles), no la capacidad bruta del modelo.',
      },
      {
        question: 'SÍNTESIS: ¿Qué combinación de conceptos usarías para un sistema de aprobación de créditos confiable?',
        options: [
          'Un solo agente con un prompt muy largo',
          'Roles especializados + supervisor con gate + humano en el loop + evaluación continua con documentos del banco',
          'Debate infinito entre dos agentes',
          'Routing sin validación para minimizar latencia',
        ],
        correctIndex: 1,
        explanation:
          'Integra: especialización (Yu), supervisor+gate y HITL (Srinivasan), benchmarking continuo (Saxena). La respuesta de tesis.',
      },
      {
        question: 'SÍNTESIS: Wooldridge evaluaba agentes por su "medida de rendimiento". ¿Cómo evolucionó esa idea en los papers de evaluación modernos?',
        options: [
          'Se abandonó por imposible',
          'Evolucionó a métricas multidimensionales: Decision Quality (validez, especificidad, corrección), goal success rate, trazas verificables y benchmarks que evolucionan',
          'Se redujo a contar tokens',
          'Se reemplazó por la opinión de un juez humano',
        ],
        correctIndex: 1,
        explanation:
          'La "medida de rendimiento" clásica se volvió un espacio de métricas: calidad de decisión, éxito de objetivos, verificación de estado, evaluación continua.',
      },
      {
        question: 'SÍNTESIS FINAL: ¿Cuál es la tesis que une los 10 niveles?',
        options: [
          'Los LLMs reemplazarán a los sistemas multi-agente',
          'La coordinación entre agentes es un problema de arquitectura con 50 años de teoría, y la evidencia moderna confirma que elegir el patrón correcto define la confiabilidad del sistema',
          'Más agentes siempre es mejor',
          'La teoría clásica quedó obsoleta',
        ],
        correctIndex: 1,
        explanation:
          'De las sociedades de agentes de Wooldridge a los patrones de runtime de producción: la orquestación es LA variable. Esa es tu tesis.',
      },
    ],
  },
];

export const TOTAL_GLOSSARY_TERMS = LEVELS.reduce(
  (sum, level) => sum + level.fragments.reduce((s, f) => s + f.terms.length, 0),
  0,
);
