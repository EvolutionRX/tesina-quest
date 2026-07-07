import type { StudySection } from './types';

/**
 * Material de estudio por nodo: secciones clave de cada paper, traducidas y
 * sintetizadas al español desde el texto original (arXiv). La app contiene el
 * material completo; el PDF reconstruido con las páginas originales importantes
 * está en /papers/nodo-XX.pdf.
 */
export const STUDY: Record<number, StudySection[]> = {
  // ═══════════════════════════════════════════════════════════════════════
  // NODO 00 — Wooldridge, An Introduction to MultiAgent Systems (guía completa)
  // ═══════════════════════════════════════════════════════════════════════
  0: [
    {
      heading: '¿Qué es un agente? (Cap. 1–2)',
      paragraphs: [
        'Un agente es un sistema computacional situado en un entorno, capaz de realizar acciones autónomas para alcanzar sus objetivos. Esta definición, aparentemente simple, carga cuatro propiedades esenciales que separan a un agente de un programa común.',
        'Autonomía: opera sin intervención humana directa y controla sus propias acciones. Reactividad: percibe su entorno y responde a cambios en él. Proactividad: no solo reacciona, sino que toma la iniciativa para perseguir sus metas. Habilidad social: interactúa con otros agentes, humanos o artificiales.',
        'La cita fundacional de Franklin y Graesser (1997) que abre buena parte de la literatura moderna lo formula así: "un agente autónomo es un sistema situado dentro de un entorno y parte de él, que percibe ese entorno y actúa sobre él, a lo largo del tiempo, en persecución de su propia agenda y de modo de afectar lo que percibirá en el futuro".',
      ],
    },
    {
      heading: 'Arquitecturas de agentes',
      paragraphs: [
        'Wooldridge distingue tres familias de arquitecturas. La deliberativa contiene un modelo simbólico del mundo y toma decisiones mediante razonamiento lógico; el ejemplo canónico son los sistemas BDI (Beliefs, Desires, Intentions: creencias, deseos e intenciones). La reactiva no tiene representación interna del mundo: actúa por estímulo–respuesta, simple pero efectiva. La híbrida combina capas reactivas (rápidas) con capas deliberativas (lentas, planificadas).',
        'Conexión con la tesis: los agentes LLM que evaluarás (AutoGen, LangGraph) son arquitecturas híbridas — el LLM provee la capa deliberativa (razonamiento), mientras que las tools y MCPs proveen la capa reactiva (ejecución inmediata).',
      ],
    },
    {
      heading: 'Racionalidad y clasificación de entornos',
      paragraphs: [
        'Un agente es racional si actúa para maximizar su medida de rendimiento, basándose en la secuencia de percepciones que ha tenido, lo que sabe sobre el entorno y las acciones que puede ejecutar. La racionalidad no exige omnisciencia: exige hacer lo correcto dado lo que se sabe.',
        'Wooldridge clasifica los entornos en cinco dimensiones: accesible/inaccesible (ajedrez vs. mundo real), determinista/no determinista (física vs. mercado financiero), episódico/no episódico (detector de spam vs. navegación), estático/dinámico (base de datos vs. tráfico) y discreto/continuo (ajedrez vs. conducción). Un proceso empresarial real es típicamente inaccesible, no determinista, no episódico y dinámico — el cuadrante más difícil.',
      ],
    },
    {
      heading: 'Sistemas Multi-Agente (Cap. 3)',
      paragraphs: [
        'Un sistema multi-agente (MAS) es un sistema compuesto por múltiples agentes que interactúan, típicamente para resolver problemas que un solo agente no puede abordar eficazmente. ¿Por qué múltiples agentes? Limitación computacional: un solo agente no tiene suficiente conocimiento o capacidad. Dominios distribuidos: la información está físicamente dispersa. Eficiencia: la división del trabajo acelera la resolución. Robustez: la redundancia evita puntos únicos de fallo. Modelado natural: mercados y equipos son inherentemente multi-agente.',
        'Propiedades estructurales de un MAS: no hay controlador global (descentralización), los datos están distribuidos y el procesamiento es asíncrono. Wooldridge introduce además la idea de sociedades de agentes: los agentes forman estructuras con normas, obligaciones y organización, análogas a las sociedades humanas. Los patrones de orquestación de tu tesis (supervisor, DAG, routing, debate) son exactamente formas de organización social de agentes.',
      ],
    },
    {
      heading: 'Comunicación entre agentes (Cap. 4)',
      paragraphs: [
        'Los agentes necesitan comunicarse para coordinar. Wooldridge presenta dos niveles: el nivel de mensajes — lenguajes de comunicación entre agentes (ACL) como KQML y FIPA-ACL — y el nivel de contenido: ontologías y lenguajes de representación del conocimiento compartido.',
        'La comunicación se modela como actos de habla (speech acts): informar, solicitar, prometer, ordenar. Cada mensaje tiene un performative (la intención comunicativa) y un contenido. En AutoGen y los frameworks modernos, esto sobrevive como mensajes JSON estructurados: los roles determinan quién puede enviar qué tipo de mensaje — no muy distinto de FIPA.',
      ],
    },
    {
      heading: 'Cooperación y coordinación (Cap. 5–6)',
      paragraphs: [
        'Cooperación es trabajar juntos hacia una meta común, y trae dilemas: ¿por qué cooperaría un agente que puede lograr su objetivo solo? ¿cómo confiar en que el otro cumplirá su parte? La teoría de Joint Intentions (intenciones conjuntas) responde con equipos que comparten un objetivo conjunto, donde cada miembro se compromete con su rol y el equipo se disuelve cuando el objetivo se alcanza o se vuelve imposible.',
        'Coordinación es gestionar las interdependencias entre las acciones de los agentes para evitar conflictos y lograr eficiencia. Técnicas: planificación centralizada (un agente planifica para todos), planificación distribuida (los agentes negocian sus planes) y coordinación mediante estructuras sociales (roles, normas y organizaciones predefinidas).',
        'Las cinco estrategias de coordinación centrales para tu tesis: Supervisor (un coordinador asigna tareas y resuelve conflictos), Pipeline/DAG (cadena de procesamiento), Routing (un clasificador dirige cada tarea al especialista), Debate (múltiples agentes proponen y convergen por discusión) y Market-based (los agentes pujan por tareas como en un mercado).',
      ],
    },
    {
      heading: 'Negociación (Cap. 7)',
      paragraphs: [
        'La negociación es el proceso por el cual un grupo de agentes alcanza un acuerdo. Sus elementos: el conjunto de negociación (los acuerdos posibles), el protocolo (las reglas de interacción) y la estrategia (la táctica de cada agente).',
        'El modelo clásico es el Contract Net Protocol (Smith, 1980): un agente manager anuncia una tarea, los contractors pujan, y el manager adjudica al mejor postor. También existen mecanismos de subasta: inglesa, holandesa, Vickrey y sobre cerrado. El patrón de routing moderno es el heredero directo del Contract Net; el debate es una forma de negociación iterativa hacia el consenso.',
      ],
    },
    {
      heading: 'Lo que Wooldridge NO cubre (y tu tesis sí)',
      paragraphs: [
        'Wooldridge asume agentes con razonamiento simbólico tradicional; tu tesis trabaja con LLMs, que introducen incertidumbre, alucinaciones y costos de cómputo. Wooldridge no considera el costo económico de las interacciones; tu marco de evaluación incluye costo en tokens. Wooldridge trata la comunicación como paso de mensajes lógicos; vos explorás debate entre LLMs, donde los mensajes son texto generativo. Wooldridge asume agentes diseñados manualmente; tu tesis puede considerar meta-agentes que mejoran automáticamente a los subordinados.',
        'Esta sección es la más valiosa para la defensa: saber qué dice la teoría clásica y qué novedad aporta tu trabajo.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 01 — Wang et al., A Survey on LLM based Autonomous Agents
  // ═══════════════════════════════════════════════════════════════════════
  1: [
    {
      heading: 'Contexto y motivación',
      paragraphs: [
        '[Traducido del original] Los agentes autónomos son desde hace tiempo un foco de investigación académica e industrial. La investigación previa se centraba en entrenar agentes con conocimiento limitado en entornos aislados — lejos del proceso de aprendizaje humano — lo que hacía difícil lograr decisiones de nivel humano. Los agentes se asumían gobernados por funciones de política simples y heurísticas, aprendidas en entornos restringidos.',
        'Con la adquisición de enormes cantidades de conocimiento de la web, los LLMs mostraron potencial de inteligencia de nivel humano, y eso disparó un campo nuevo: usar LLMs como controladores centrales para construir agentes autónomos. Comparados con el aprendizaje por refuerzo, los agentes LLM traen conocimiento interno del mundo más comprehensivo (pueden actuar informadamente sin entrenar en el dominio) y ofrecen interfaces de lenguaje natural, con más flexibilidad y explicabilidad.',
        'El survey organiza todo el campo en tres preguntas: cómo construir agentes (arquitectura + adquisición de capacidades), dónde aplicarlos (ciencias sociales, naturales, ingeniería) y cómo evaluarlos (estrategias subjetivas y objetivas).',
      ],
    },
    {
      heading: 'El marco unificado: cuatro módulos',
      paragraphs: [
        'La contribución central es un marco arquitectónico unificado que abarca la mayoría del trabajo previo, compuesto por cuatro módulos. El módulo de perfil (profiling) identifica el rol del agente. El módulo de memoria y el de planificación colocan al agente en un entorno dinámico: le permiten recordar comportamientos pasados y planificar acciones futuras. El módulo de acción traduce las decisiones en salidas concretas.',
        'Las influencias fluyen: el perfil impacta en memoria y planificación, y los tres juntos determinan la acción. Esta descomposición es hoy el vocabulario estándar del campo — cuando analices AutoGen o LangGraph, vas a poder mapear cada pieza a uno de estos cuatro módulos.',
      ],
    },
    {
      heading: 'Módulo de perfil: tres estrategias',
      paragraphs: [
        'Los agentes ejecutan tareas asumiendo roles: programadores, docentes, expertos de dominio. Los perfiles suelen escribirse en el prompt e incluyen información demográfica (edad, carrera), de personalidad y social (relaciones entre agentes).',
        'Tres estrategias de generación: artesanal (handcrafting — flexible pero laboriosa: MetaGPT, ChatDev y Self-collaboration predefinen roles y responsabilidades manualmente), generación por LLM (se indican reglas y ejemplos semilla y el LLM genera la población de perfiles, como en RecAgent) y alineación con datasets (perfiles derivados de datos reales de poblaciones humanas).',
      ],
    },
    {
      heading: 'Memoria: estructuras, formatos y operaciones',
      paragraphs: [
        'La memoria almacena información percibida del entorno y la usa para facilitar acciones futuras. Estructuras: memoria unificada (todo en el contexto) versus memoria híbrida (corto plazo en contexto + largo plazo en almacenes externos con recuperación, típicamente vectoriales). Formatos: lenguaje natural, embeddings, bases de datos o listas estructuradas.',
        'Tres operaciones definen el ciclo de vida: lectura (recuperar lo relevante, combinando recencia, relevancia e importancia), escritura (decidir qué persistir, evitando duplicados y desbordes) y reflexión (sintetizar experiencias en conclusiones de más alto nivel, como hace Generative Agents).',
      ],
    },
    {
      heading: 'Planificación: con y sin retroalimentación',
      paragraphs: [
        'Sin retroalimentación: razonamiento de camino único (cadena de pensamiento paso a paso), razonamiento multi-camino (árboles de pensamientos que exploran alternativas, como ToT) y planificadores externos (delegar en solvers clásicos).',
        'Con retroalimentación: el plan se ajusta iterativamente según señales del entorno (ReAct: razonar-actuar-observar), de humanos (correcciones en el loop) o de modelos (auto-crítica y refinamiento, como Reflexion). La auto-reflexión — criticar los propios resultados para mejorar el siguiente intento — es la técnica que más acerca a los agentes al aprendizaje por experiencia.',
      ],
    },
    {
      heading: 'Acción y adquisición de capacidades',
      paragraphs: [
        'El módulo de acción responde cuatro preguntas: qué (objetivo: completar tarea o comunicar), cómo (producción: seguir el plan o recordar memoria), cuál es el espacio (herramientas externas — APIs, bases de datos, modelos expertos — o auto-conocimiento del LLM) y con qué impacto (cambiar el entorno o el estado interno).',
        'Para dotar de capacidades, el survey separa dos vías: con ajuste fino (fine-tuning sobre datasets de tareas, anotación humana o datos generados por LLM) y sin ajuste fino: ingeniería de prompts (few-shot, instrucciones) y mecanismos de evolución — experiencia acumulada, curriculum, auto-mejora. El tool use — invocar APIs y funciones externas — es lo que convierte a un modelo conversacional en un agente que afecta su entorno.',
      ],
    },
    {
      heading: 'Aplicaciones y evaluación',
      paragraphs: [
        'Aplicaciones en tres dominios: ciencias sociales (simulación de sociedades, psicología, jurisprudencia — el famoso pueblo de 25 agentes de Generative Agents), ciencias naturales (asistentes de documentación, experimentación y educación científica) e ingeniería (ingeniería civil, informática — equipos de desarrollo como ChatDev y MetaGPT —, industrial y robótica).',
        'Evaluación: subjetiva (anotación humana y tests de Turing) cuando no hay ground truth, y objetiva con métricas (tasa de éxito de tarea, similitud con humanos, eficiencia), protocolos (simulación real, evaluación multi-tarea, ataques adversariales) y benchmarks (AgentBench, WebShop, ToolBench). El campo ya migró de demos cualitativas a medición sistemática — el hilo que conecta este survey con los papers de evaluación de los nodos 5, 8 y 9.',
      ],
    },
    {
      heading: 'Desafíos abiertos',
      paragraphs: [
        'El survey cierra con seis desafíos. Capacidad de role-playing: los LLM no siempre encarnan bien roles raros o psicologías humanas. Alineación generalizada: agentes alineados para valores humanos pueden negarse a simular comportamientos negativos que una simulación fiel requiere. Robustez de prompts: los prompts de los módulos son frágiles e interdependientes. Alucinación: generar información falsa con confianza — crítico cuando el agente ejecuta acciones. Frontera de conocimiento: para simular usuarios creíbles hay que impedir que el LLM use conocimiento que ese usuario no tendría. Eficiencia: la inferencia autoregresiva es lenta y el agente consulta al LLM muchas veces por acción.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 02 — Wu et al., AutoGen
  // ═══════════════════════════════════════════════════════════════════════
  2: [
    {
      heading: 'Motivación: ¿por qué conversaciones multi-agente?',
      paragraphs: [
        '[Traducido del original] Los LLMs se están volviendo un bloque de construcción crucial para agentes que razonan, usan herramientas y se adaptan a observaciones nuevas. Dada la complejidad creciente de las tareas, una vía intuitiva para escalar el poder de los agentes es usar múltiples agentes que cooperan. El trabajo previo sugiere que varios agentes ayudan a fomentar el pensamiento divergente, mejorar la factualidad y el razonamiento, y proveer validación.',
        'Tres razones confirman la viabilidad del enfoque conversacional: (1) los LLMs optimizados para chat incorporan retroalimentación, así que los agentes pueden cooperar conversando — proveyendo y pidiendo razonamiento, observaciones, críticas y validación; (2) un solo LLM exhibe un rango amplio de capacidades según su configuración, y las conversaciones entre agentes configurados distinto combinan esas capacidades de forma modular y complementaria; (3) los LLMs resuelven tareas complejas cuando se parten en subtareas — las conversaciones multi-agente habilitan esa partición e integración de forma intuitiva.',
        'Las dos preguntas críticas de diseño: ¿cómo diseñar agentes individuales capaces, reutilizables y personalizables? y ¿cómo desarrollar una interfaz unificada y simple que acomode un rango amplio de patrones de conversación?',
      ],
    },
    {
      heading: 'Agentes conversables',
      paragraphs: [
        'Un agente conversable es una entidad con un rol específico que puede pasar mensajes para enviar y recibir información de otros agentes. Mantiene su contexto interno basado en los mensajes intercambiados, y puede configurarse con un conjunto de capacidades habilitadas por LLMs, herramientas, entrada humana, o mezclas de las tres.',
        'Con LLM: razonamiento, generación de código, incorporación de feedback en múltiples turnos. Con humano: el UserProxyAgent solicita entrada humana en ciertos turnos — el humano es un agente más de la conversación. Con herramientas: ejecución de código o llamadas a funciones. Los agentes preconstruidos (AssistantAgent como asistente de IA que escribe código; UserProxyAgent como proxy del humano que además ejecuta código) cubren los usos comunes, y el backend es extensible.',
      ],
    },
    {
      heading: 'Programación por conversación',
      paragraphs: [
        'La intuición fundamental de AutoGen: simplificar y unificar los flujos de trabajo complejos de aplicaciones LLM como conversaciones multi-agente. El paradigma tiene dos pasos: (1) definir un conjunto de agentes conversables con capacidades y roles específicos; (2) programar el comportamiento de interacción entre agentes mediante computación centrada en la conversación — qué hace un agente al recibir un mensaje — y control de flujo — cuándo y a quién responde.',
        'Ambos pasos se logran fusionando lenguaje natural (system prompts que gobiernan el comportamiento) y código (condiciones de terminación, registro de funciones, lógica de respuesta personalizada). El resultado: patrones de conversación estáticos o dinámicos, jerárquicos o conjuntos, con o sin humano, expresados con muy poco código.',
      ],
    },
    {
      heading: 'Patrones de conversación',
      paragraphs: [
        'AutoGen soporta conversaciones de dos agentes (el par asistente-ejecutor es el ejemplo mínimo: uno escribe código, el otro lo corre y devuelve resultados o errores, iterando hasta resolver), chats grupales con un GroupChatManager que selecciona dinámicamente el siguiente hablante, y jerarquías donde un agente participa en varias conversaciones anidadas.',
        'La selección dinámica de hablante en el group chat es en la práctica un patrón de routing: el manager decide quién habla según el estado de la conversación. Los flujos estáticos (secuencias fijas) y dinámicos (decididos en runtime) conviven en la misma abstracción.',
      ],
    },
    {
      heading: 'Aplicaciones demostradas',
      paragraphs: [
        'El paper valida el framework en seis aplicaciones: resolución de problemas matemáticos (supera a sistemas dedicados en MATH), recuperación aumentada con RAG para QA y generación de código, toma de decisiones en entornos interactivos (ALFWorld), optimización de cadenas de suministro (OptiGuide, donde la conversación multi-agente redujo drásticamente el código necesario), chat grupal dinámico y ajedrez conversacional con validación de jugadas.',
        'La tesis del paper es la generalidad: dominios muy distintos se modelan con el mismo primitivo conversacional, reduciendo el esfuerzo de desarrollo. Las evaluaciones muestran además que separar roles (ej. un agente crítico validando al generador) mejora la calidad sobre un agente único con el mismo modelo.',
      ],
    },
    {
      heading: 'Lecciones para la tesis',
      paragraphs: [
        'AutoGen es el representante canónico del paradigma role-based/conversacional que vas a comparar contra el paradigma graph-based (LangGraph). Su fortaleza es la flexibilidad y la naturalidad del humano en el loop; su costo, como mostrará MAFBench (nodo 3), es el overhead de orquestación y la menor determinabilidad del flujo. Cuando el nodo 4 hable de la frontera estocástico-determinista, notá que el par asistente-ejecutor de AutoGen ya es una SDB primitiva: el asistente propone, el ejecutor verifica corriendo el código.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 03 — Orogat et al., MAFBench
  // ═══════════════════════════════════════════════════════════════════════
  3: [
    {
      heading: 'El problema: elegir framework a ciegas',
      paragraphs: [
        '[Traducido del original] Los frameworks multi-agente imponen estructuras arquitectónicas distintas que gobiernan cómo los agentes interactúan, almacenan información y coordinan tareas. Sin embargo, su impacto en el rendimiento del sistema está pobremente entendido. La brecha es crítica: las decisiones arquitectónicas por sí solas pueden inducir diferencias de órdenes de magnitud en latencia y throughput, y variaciones sustanciales en precisión y escalabilidad.',
        'Los benchmarks existentes aíslan capacidades individuales (tool use, memoria, razonamiento colaborativo) y lo hacen bien — pero ninguno caracteriza el comportamiento de los frameworks, que integran múltiples capacidades e imponen restricciones sobre cómo interactúan. En la práctica, los frameworks difieren menos en qué capacidades exponen que en cómo esas capacidades son orquestadas, restringidas y ejecutadas.',
      ],
    },
    {
      heading: 'La taxonomía arquitectónica',
      paragraphs: [
        'El paper formaliza: un agente es una tupla (R, Y, P, S, T, f) — rol, objetivos, planificación, almacenamiento, herramientas y una función de razonamiento f instanciada por el LLM. Un framework multi-agente es ({aᵢ}, O, C, E): un conjunto de agentes más la orquestación O (lógica de control), la comunicación C (estructura y conectividad) y el entorno E (estado compartido y reglas de transición).',
        'Tres paradigmas arquitectónicos: graph-based (LangGraph, n8n, Langflow — la orquestación es un grafo dirigido explícito, control determinista definido en diseño y forzado en runtime), role-based (CrewAI, AutoGen, OpenAI SDK — coordinación dirigida por tareas con agentes especializados por rol y delegación) y GABM, Generative Agent-Based Modeling (Concordia de DeepMind — simulación de comportamiento emergente mediada por un entorno).',
      ],
    },
    {
      heading: 'MAFBench: el banco de pruebas unificado',
      paragraphs: [
        'MAFBench no propone benchmarks nuevos: integra benchmarks establecidos bajo un pipeline de ejecución y medición estandarizado, para aislar el impacto de las decisiones de diseño a nivel framework. El LLM subyacente se fija para controlar el efecto del modelo y atribuir las diferencias observadas a la arquitectura (la planificación se evalúa con múltiples LLMs por ser inherentemente dependiente del modelo).',
        'Evalúa cinco dimensiones: overhead de orquestación, comportamiento de memoria, planificación, especialización y coordinación multi-agente — conjuntamente, no aisladas, porque los modos de fallo emergen de la interacción entre capacidades dentro de una estructura compartida.',
      ],
    },
    {
      heading: 'Resultados: la arquitectura gobierna el sistema',
      paragraphs: [
        'Los rangos observados entre la mejor y la peor opción arquitectónica por dimensión, con el mismo modelo y la misma tarea: latencia de orquestación de 1.3× a 117× sobre la llamada directa al LLM; throughput de 8.9 req/s a menos de 0.01; score de memoria de 23.8% a 6.1%; cambio de precisión por planificación de +15% a −30% con multiplicador de runtime de 1.2× a 30×; especialización con ΔF1 de +58 a ≈0; y éxito de coordinación con muchos agentes de más del 90% a menos del 30%.',
        'La conclusión estructural: el comportamiento del sistema en escenarios multi-agente está gobernado primariamente por la arquitectura del framework, no por la calidad del LLM. La ejecución estilo GABM amplifica la latencia por sus loops persistentes de interacción; los grafos dispersos con caminos largos no logran acuerdo global al escalar; los esquemas rígidos de planificación convierten razonamiento correcto en fallos de ejecución por errores de parsing.',
      ],
    },
    {
      heading: 'Los seis principios de diseño',
      paragraphs: [
        'P1 — El overhead de orquestación es la restricción dominante de escalabilidad: mantené la orquestación superficial; agregá coordinación solo cuando sea estrictamente necesaria. P2 — La memoria debe arquitecturarse alrededor de la semántica de la tarea, no del tamaño de contexto: retrieval-first para recall y razonamiento de largo alcance; acumulación acotada para aprendizaje en sesión; una ventana de contexto más grande nunca compensa mecanismos arquitectónicos ausentes.',
        'P3 — La planificación debe ser permisiva; los esquemas rígidos, excepcionales: el plan libre en lenguaje natural mejora o preserva la precisión; los formatos estrictos son fuente primaria de fallos y overhead. P4 — La especialización debe ser procedural; las etiquetas de rol son secundarias: asignar roles profesionales no activa razonamiento de dominio; los flujos de trabajo procedurales explícitos sí entregan mejoras grandes.',
        'P5 — La coordinación está gobernada por la topología de comunicación, no por la inteligencia de los agentes: topologías vecinales de pocos saltos logran el mayor éxito local; solo la conectividad densa tipo broadcast habilita consenso global; más rondas, tokens o capacidad de modelo no arreglan una mala topología. P6 — Las interfaces del sistema dominan el comportamiento multi-agente: ingenierizá robustez y escalabilidad mediante interfaces, no prompts.',
      ],
    },
    {
      heading: 'Implicancias para la tesis',
      paragraphs: [
        'Este paper te da el vocabulario (taxonomía), el método (evaluación controlada a nivel framework con modelo fijo) y la evidencia (los números de la tabla 1) para el capítulo comparativo. Cuando compares AutoGen vs. LangGraph vs. CrewAI, la pregunta correcta no es "cuál es mejor" sino "qué compromisos arquitectónicos impone cada paradigma y cuáles son aceptables para el proceso empresarial en cuestión". Los seis principios son directamente citables como criterios de selección.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 04 — Srinivasan, Runtime Architecture Patterns
  // ═══════════════════════════════════════════════════════════════════════
  4: [
    {
      heading: 'Fallas de modelo que son fallas de arquitectura',
      paragraphs: [
        '[Traducido del original] Los agentes LLM de producción fallan de maneras que parecen fallas del modelo y se comportan como fallas del sistema. Un workflow queda en el estado equivocado porque un event handler reaccionó a un prompt viejo. Un descuento del 90% le llega a un cliente porque ninguna compuerta de política se interpuso entre la propuesta y la escritura. Un proceso de largo aliento pierde su lugar porque nadie decidió si la fuente de verdad era un event log o una fila versionada. Ninguno de estos es un defecto del modelo: todos son decisiones arquitectónicas que el equipo tomó antes de que el LLM corriera una sola inferencia.',
        'A medida que la varianza por llamada de los modelos se comprime con cada generación, la superficie de ingeniería que carga el peso se desplaza a la arquitectura que rodea al modelo: cómo se sostiene el estado entre pausas, cómo se parte y recombina el trabajo, quién detiene una escritura alucinada antes de que salga.',
      ],
    },
    {
      heading: 'La frontera estocástico-determinista (SDB)',
      paragraphs: [
        'La SDB es la costura donde una propuesta del LLM se convierte en acción del sistema. Es un contrato de cuatro partes: un proponente (el LLM), un verificador (un chequeo determinista sobre la propuesta), un paso de commit (la escritura durable que sigue a la aceptación) y una señal de rechazo (la respuesta tipada al proponente cuando la verificación falla).',
        'El primitivo no es nuevo en implementación — un audit de cinco frameworks open-source encontró lógica explícita de verificador-y-commit en 19 de 21 call sites de LLM-a-acción. Y de 21 post-mortems publicados de fallas de agentes, 15 (71%) se localizan en debilidades de la frontera, y 17 (81%) de los fixes documentados refuerzan una de sus cuatro partes. Lo nuevo es el nombre y el contrato: nombrar el primitivo permite diseñar alrededor de él explícitamente en vez de redescubrirlo a través del fallo.',
      ],
    },
    {
      heading: 'Tres clases de runtime, tres preocupaciones',
      paragraphs: [
        'Clases de runtime: Conversacional — la unidad de trabajo es una sesión, hay un usuario esperando, la duración es de segundos, la latencia domina el diseño. Autónomo — la unidad es una tarea disparada por un webhook o una cola, duración de minutos, corre desatendida. Long-Horizon — la unidad es un proceso de horas a días, con múltiples agentes, pausas, reinicios, y un mundo que cambia en pleno vuelo.',
        'Preocupaciones ortogonales con linaje formal: Coordinación (cómo se parte y recombina el trabajo — el modelo de actores de Hewitt), Estado (cómo recuerda el sistema — CAP, event sourcing vs. fila versionada) y Control (quién decide qué corre y cuándo parar — supervisión estilo Erlang/OTP).',
      ],
    },
    {
      heading: 'El catálogo de seis patrones',
      paragraphs: [
        'P1 Delegación Jerárquica (Coordinación): un orquestador posee el trabajo y despacha subtareas a especialistas; el merge pertenece al código determinista — el LLM propone, el código decide. Fallos típicos: subagentes colgados, salidas en conflicto, reintentos dobles. P2 Scatter-Gather + Saga (Coordinación): un coordinador dispersa a pares simétricos y agrega; cada par registra una acción compensatoria para deshacer escrituras si otro falla — las compensaciones corren en orden inverso (Garcia-Molina y Salem).',
        'P3 Secuenciación por Eventos (Estado): un log append-only es la fuente de verdad; los consumidores se suscriben, reaccionan y emiten nuevos eventos; replayable y ramificable (el linaje es la literatura canónica del log — Kreps, Helland). P5 Máquina de Estados Compartida (Estado): una fila durable y versionada es la fuente de verdad; los workers son stateless y puros, proponen la siguiente transición vía compare-and-swap; el store rechaza escrituras viejas; human_required es un estado, no un evento perdido.',
        'P4 Supervisor + Compuerta (Control): dos mecanismos complementarios — la supervisión reinicia lo que muere con backoff exponencial (Erlang/OTP) y la compuerta rechaza escrituras fuera de política antes de que lleguen a un sistema externo; la compuerta niega, el audit log registra, el supervisor reinicia. P6 Humano en el Loop (Control): cuatro planos entre el agente y el resto del sistema — kill switch (revoca en ~1 segundo), escalación (suspende y escribe una fila durable para revisión), aprobación (espera síncrona bajo SLA con deny conservador al vencer) y throttling (rechaza trabajo que exceda los topes de radio de explosión).',
      ],
    },
    {
      heading: 'Replay divergence: el fallo que la frontera hace legible',
      paragraphs: [
        'El patrón P3 tiene un modo de fallo que lo distingue de las aplicaciones clásicas de event sourcing: el log permanece determinista y replayable, pero los consumidores basados en LLM que leen el log no lo son. Bajo cambios de versión de modelo o revisiones de prompt, el mismo evento de entrada puede producir eventos descendentes distintos en el replay. La fuente de verdad efectiva — la proyección sobre el log producida por consumidores LLM — se vuelve no determinista entre condiciones de runtime. Eso es replay divergence.',
        'La respuesta arquitectónica: o se registran las salidas del LLM como eventos de primera clase (y el replay reutiliza las decisiones registradas en vez de recomputarlas), o se migra a P5 donde la fila versionada absorbe el churn de versiones de modelo a cambio de perder el replay audit-grade.',
      ],
    },
    {
      heading: 'Momentum arquitectónico: μt + σξ(t)',
      paragraphs: [
        'El paper modela la confiabilidad de largo plazo como y(t) = μt + σξ(t), donde σ es la amplitud de varianza por llamada del proponente estocástico y μ es el momentum arquitectónico — determinado por la elección de patrones y la fuerza de la SDB, y estructuralmente independiente de la calidad por llamada del modelo.',
        'Las mejoras del modelo base comprimen σ con cada generación, pero no cambian μ. A medida que σ se encoge, μ se vuelve la palanca dominante de la confiabilidad agregada. Diseñar la SDB explícitamente es cómo los equipos moldean μ. Este argumento — que la selección de patrones domina a la selección de modelo como palanca de confiabilidad — es quizás la cita más potente para el marco teórico de tu tesis.',
      ],
    },
    {
      heading: 'Metodología de selección y validación',
      paragraphs: [
        'La metodología de cinco pasos usa predicados de decisión: elegí P5 como columna vertebral si el proceso pausa esperando señales externas, si el mundo cambia durante la espera y si necesitás semántica estricta de estado; P3 si el flujo es reconstruible desde eventos; P1 si hay descomposición natural en especialidades; P2 si hay fan-out simétrico con escrituras a deshacer; P4 siempre que haya escrituras a sistemas externos con políticas. La salida es un registro de decisión arquitectónica de seis líneas.',
        'La validación aplica la metodología de punta a punta a cinco cargas de trabajo (conversacional, autónoma y long-horizon), y una — automatización de renovación de contratos — está construida como implementación de referencia ejecutable contra el dataset público IBM Telco Customer Churn.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 05 — Saxena et al., Continuous Benchmark Generation
  // ═══════════════════════════════════════════════════════════════════════
  5: [
    {
      heading: 'Por qué los benchmarks estáticos fallan en la empresa',
      paragraphs: [
        '[Traducido del original] La evaluación de agentes de IA típicamente usa un conjunto fijo de benchmarks. Suficiente para tareas simples de código, pero corto para agentes a escala empresarial, donde los servicios y los requisitos evolucionan continuamente y los ejemplos con ground truth son escasos. Los agentes empresariales operan sobre miles de servicios y artefactos heterogéneos — código fuente, manifiestos de deployment, archivos de configuración, documentación — y sus salidas afectan producción directamente.',
        'Dos desafíos clave: primero, los agentes operan bajo dinámicas cambiantes — plataformas, políticas operativas y guías cambian con frecuencia; un agente que rinde bien hoy puede degradarse cuando las dependencias evolucionan. Segundo, la heterogeneidad de artefactos hace difícil definir el ground truth: las tareas empresariales cruzan tipos de archivo, lenguajes y componentes de infraestructura que evolucionan independientemente. Además, los propios agentes evolucionan (nuevos modelos, nuevas capacidades), haciendo de la evaluación una necesidad continua, no un ejercicio único.',
      ],
    },
    {
      heading: 'El caso motivador: migración de servicios',
      paragraphs: [
        'El estudio se ancla en una migración real de plataforma en Microsoft: servicios transicionando a una nueva infraestructura, lo que requirió cambiar el sistema operativo subyacente (entre Windows y Linux). Eso obligó a actualizar formatos de rutas en scripts (barra invertida vs. barra), reemplazar bibliotecas específicas del OS (System.Drawing.Common solo funciona en Windows; hay que migrar a ImageSharp o SkiaSharp), cambiar setups de deployment (Jaeger corre como servicio de Windows o como contenedor en Kubernetes) y modificar Dockerfiles.',
        'La escala del problema: un conjunto de solo 11 servicios migrados manualmente tomó cerca de 20-25 semanas por servicio en promedio y más de 350 pull requests en total. Ese costo es el argumento para agentes de migración — y para poder evaluarlos seriamente.',
      ],
    },
    {
      heading: 'Por qué el dataset inicial no alcanzó',
      paragraphs: [
        'La evaluación inicial (estado pre-migración del repo + oracle patch del diff) resultó insuficiente por tres razones: los cambios reflejaban idiosincrasias de cada servicio y no patrones sistemáticos (los servicios reciben features y bug fixes mientras la migración ocurre); un conjunto fijo de servicios no captura la heterogeneidad de deployment (algunos usaban Docker/Kubernetes, otros scripts PowerShell legados); y evaluar sobre el dataset entero impedía cortar el rendimiento por patrón de cambio — un mismo commit, incluso un mismo archivo, mezcla varios patrones.',
      ],
    },
    {
      heading: 'El pipeline de generación continua',
      paragraphs: [
        'El principio: separación limpia entre qué testear (especificación de requisitos) y cómo testear (instancias concretas). Dos componentes: Knowledge Bases (KBs) — documentos semiestructurados escritos por desarrolladores, uno por subtarea (ej. "actualizar las dependencias de logging según el OS"), que capturan la intención de alto nivel e imponen poca carga porque esos documentos ya existen como manuales de migración; y reference implementations — commits reales de servicios ya migrados que sirven de ejemplos gold-standard.',
        'El mapeo entre ambos usa dos técnicas: keywords explícitas en el KB que se buscan en los hunks del diff, y descripciones en lenguaje natural que un LLM convierte en expresiones regulares (ej. "nombres de unidades de Windows" → patrones como C:\\). El benchmark evoluciona editando KBs o incorporando nuevos commits; y la propia generación retroalimenta la calidad de los KBs: si una edición del KB no aparece reflejada en los benchmarks pese a existir un commit, el contenido del KB necesita revisión.',
      ],
    },
    {
      heading: 'Métricas y resultados',
      paragraphs: [
        'Dos niveles de métricas: precisión y recall de ediciones de línea (fidelidad sintáctica — cada edición predicha se matchea contra la ground truth dentro de una distancia de edición fija) y precisión y recall por KB (qué tareas cubrió el agente — un KB está cubierto si al menos un cambio predicho matchea su ground truth).',
        'La evaluación del pipeline usó 137 documentos KB sobre 4 servicios, comparando los benchmarks generados contra benchmarks construidos manualmente por desarrolladores. Resultado: precisión perfecta (1.0) en los cuatro repos, con recall entre 0.25 y 0.667. Hallazgo interesante: los benchmarks automáticos resultaron más confiables que los manuales — los manuales incluían archivos obsoletos que seguían presentes en los repos, mientras que el pipeline, al derivar el ground truth de commits de referencia, los excluye automáticamente.',
      ],
    },
    {
      heading: 'Direcciones futuras',
      paragraphs: [
        'Preguntas abiertas: cómo evaluar la exactitud de los benchmarks generados (métricas de corrección para la meta-evaluación), cómo usar el feedback del benchmarking para mejorar los prompts de los agentes (feedback dirigido cuando el agente falla en tareas específicas), y la posibilidad de desplegar múltiples agentes especializados por tipo de tarea. Los autores creen que la metodología se extiende más allá de migraciones — por ejemplo, a agentes de troubleshooting que usan guías en lenguaje natural.',
        'Para tu tesis: este paper aporta el argumento de que la evaluación de MAS empresariales debe ser un proceso vivo integrado al ciclo de desarrollo, y una receta concreta — documentos de intención + ejemplos gold — que podés citar como alternativa a benchmarks públicos estáticos.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 06 — Shu et al., GenAI Multi-Agent Collaboration (AWS)
  // ═══════════════════════════════════════════════════════════════════════
  6: [
    {
      heading: 'Contexto: MAS clásico → GenAI',
      paragraphs: [
        '[Traducido del original] La investigación en sistemas multi-agente emergió a mediados de los 80 como subcampo de la IA enfocado en sistemas de múltiples agentes inteligentes que interactúan. Con el auge de los agentes LLM, los desafíos clave del MAS recuperaron atención en la era GenAI. El trabajo clásico se inspiraba en computación distribuida y teoría de juegos; la investigación nueva mira además a la psicología y las ciencias sociales, porque los agentes empiezan a exhibir inteligencia y comportamiento social similares a los humanos.',
        'La colaboración multi-agente (MAC) opera bajo el "supuesto colaborativo": los agentes están fundamentalmente motivados a lograr metas compartidas o compatibles, priorizando la resolución colectiva sobre el interés individual. Tres preguntas de investigación estructuran el reporte: cómo definir el mecanismo de colaboración, cómo facilitar el intercambio eficiente de conocimiento entre agentes, y cómo evaluar la efectividad y eficiencia de la colaboración.',
      ],
    },
    {
      heading: 'Agentes jerárquicos: supervisor y especialistas',
      paragraphs: [
        'Los mecanismos de colaboración tienen dos aspectos: jerarquía de equipo y toma de decisiones, cada uno centralizado o descentralizado. ChatDev usa jerarquía y decisión centralizadas; MAD y Generative Agents, descentralizadas. MAC explora primero el enfoque centralizado: agentes jerárquicos con estructura de árbol, donde el agente raíz (supervisor) es responsable de la meta del equipo y los agentes hoja de las subtareas.',
        'El supervisor planifica, descompone la tarea, asigna subtareas y facilita la comunicación entre especialistas. La jerarquía puede extenderse a múltiples niveles: un agente hoja puede a su vez supervisar a otros. Frente al agente monolítico, este enfoque permite que el LLM detrás de cada agente mantenga un contexto limitado y relevante a su rol, y que el desarrollo y benchmarking de especialistas se distribuya entre equipos. La responsabilidad de completar la tarea y devolver el resultado al usuario sigue siendo del supervisor.',
      ],
    },
    {
      heading: 'Intercambio de conocimiento y payload referencing',
      paragraphs: [
        'El intercambio básico es message passing: cada agente envía mensajes directos a los agentes visibles (su supervisor y, potencialmente, sus especialistas), con comunicación sincronizada que bloquea al emisor hasta recibir respuesta (extensible a asíncrona).',
        'La optimización clave es payload referencing: en lugar de copiar contenido pesado (bloques de código, documentos estructurados) dentro de cada mensaje, los agentes pasan referencias al contenido. Beneficios medidos: referencia precisa sin regeneración cara de tokens, menor probabilidad de corrupción del payload en la transmisión agente-a-agente, preservación del formato y la estructura, y comunicación paralela más eficiente.',
      ],
    },
    {
      heading: 'Evaluación basada en aserciones',
      paragraphs: [
        'Benchmarkear un agente ya es difícil; multiplicar los agentes lo complica más. La evaluación online con humanos es cara y no escala para prototipado rápido. La respuesta del equipo: assertion-based benchmarking — cada escenario define aserciones verificables sobre la conversación y el resultado, evaluadas por un juez automatizado basado en modelo, evitando la dependencia de trayectorias ground-truth completas.',
        'El benchmark: 90 escenarios artesanales de tres dominios empresariales (viajes, hipotecas y desarrollo de software), publicados como dataset abierto junto con el script de evaluación. Durante el desarrollo observaron altas tasas de acuerdo entre la evaluación humana y la automatizada sobre el éxito de objetivos, validando el enfoque.',
      ],
    },
    {
      heading: 'Resultados',
      paragraphs: [
        'Con Claude 3.5 Sonnet como supervisor y especialistas, el modo coordinación alcanzó una tasa de éxito de objetivos (GSR) global de hasta 90%. Contra un agente único equivalente, la colaboración multi-agente mejora el éxito hasta 70% en los benchmarks; la regresión del single-agent es más severa en el dominio Software (hasta 37%), donde la especialización pesa más.',
        'Payload referencing produjo en Software una mejora relativa del 23% en GSR y una reducción relativa del 27% en el overhead de comunicación por turno. El modo routing — reenvío selectivo que evita la orquestación completa cuando la consulta va dirigida a un especialista claro — reduce sustancialmente la latencia manteniendo la efectividad. La comparación contra un framework open-source de automatización de tareas (con prompting ReAct) favoreció consistentemente a MAC en los tres dominios.',
      ],
    },
    {
      heading: 'Limitaciones y lecciones',
      paragraphs: [
        'Los propios autores señalan la latencia en escenarios complejos de Software como límite actual, y proponen optimizaciones de coordinación, detección más amplia de payloads estáticos, optimización automática de prompts y curación automatizada de datasets como trabajo futuro.',
        'Para tu tesis, este reporte es la evidencia empresarial del patrón supervisor: números concretos de cuánto aporta la especialización (hasta +70% GSR), cuánto cuesta la comunicación ingenua (27% de overhead evitable) y cuándo conviene degradar a routing (consultas dirigidas, sensibles a latencia). Es el complemento aplicado del marco teórico de Wooldridge sobre coordinación centralizada.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 07 — Drammeh, Multi-Agent Orchestration for Incident Response
  // ═══════════════════════════════════════════════════════════════════════
  7: [
    {
      heading: 'El problema: del síntoma a la acción',
      paragraphs: [
        '[Traducido del original] La telemetría de alto volumen llega en segundos durante los incidentes de producción, pero la narrativa accionable — qué está roto, por qué, y qué hacer — suele emerger minutos después mediante análisis manual. Los LLM prometen acelerar ese proceso, pero los despliegues preliminares revelan una limitación crítica: los LLM de agente único generan resúmenes superficiales sin guía específica ejecutable.',
        'Las apuestas operacionales son significativas: durante una caída que afecta a millones de usuarios, recomendaciones vagas como "investigar cambios recientes" agregan carga cognitiva en vez de reducirla. Los operadores necesitan comandos ejecutables ("kubectl rollback auth-service a v2.3.0"), no sugerencias genéricas. Cada minuto de ambigüedad extiende el MTTR (Mean Time to Resolution) y el impacto de negocio.',
      ],
    },
    {
      heading: 'MyAntFarm.ai: el experimento controlado',
      paragraphs: [
        'El framework contenedorizado y reproducible compara tres condiciones sobre escenarios de incidente idénticos: C1, análisis manual de dashboards (baseline); C2, copiloto de agente único — una sola llamada al LLM que intenta cubrir diagnóstico, remediación y riesgo en una respuesta no estructurada; y C3, orquestación multi-agente.',
        'Se ejecutaron 348 trials controlados (116 por condición), con servicios compartiendo volúmenes persistentes para asegurar condiciones deterministas, rate limiting uniforme y un pipeline de análisis que computa métricas y tests estadísticos. Todo el código, las configuraciones Docker y los datos experimentales son públicos.',
      ],
    },
    {
      heading: 'La arquitectura: tres especialistas en secuencia',
      paragraphs: [
        'La condición multi-agente descompone el análisis del incidente en tres llamadas secuenciales al LLM, cada una con un prompt enfocado de objetivo único. Agente 1 — Especialista en Diagnóstico: analiza la telemetría (métricas, logs, deployment reciente) y responde una sola pregunta: ¿cuál es la causa raíz? Agente 2 — Planificador de Remediación: dada la causa diagnosticada, genera pasos específicos con comandos exactos y parámetros de configuración; la instrucción es ser concreto y accionable. Agente 3 — Evaluador de Riesgo: evalúa los riesgos de las acciones propuestas antes de recomendarlas.',
        'Un coordinador despacha el contexto, agrega las salidas y produce un brief estructurado. La medición de tiempo es end-to-end e incluye el overhead de orquestación — importante para la comparación honesta de latencia.',
      ],
    },
    {
      heading: 'Decision Quality: medir lo que importa',
      paragraphs: [
        'Las métricas existentes de LLM miden propiedades lingüísticas (BERTScore mide similitud semántica), pero la similitud semántica no captura la accionabilidad operacional. El paper introduce Decision Quality (DQ), una métrica multidimensional que captura validez (¿la recomendación es aplicable al incidente?), especificidad (¿nombra servicios, versiones, comandos concretos?) y corrección (¿se alinea con la resolución validada del incidente, medida por solapamiento con el ground truth?). Una recomendación es "accionable" cuando DQ > 0.5.',
      ],
    },
    {
      heading: 'Resultados: 100% vs 1.7%, y varianza cero',
      paragraphs: [
        'El sistema multi-agente logró una tasa de recomendaciones accionables del 100% versus 1.7% del agente único — que produce recomendaciones vagas e inutilizables el 98.3% de las veces. La especificidad de acción mejoró 80× (comandos como "rollback auth-service a v2.3.0" vs. "investigar cambios recientes") y la corrección 140× (alineación con las resoluciones validadas).',
        'Críticamente, el multi-agente exhibió varianza de calidad cero en todos los trials — lo que habilita compromisos de SLA — mientras que las salidas del agente único fueron inconsistentes. Y ambos sistemas tuvieron latencia similar (~40 segundos tras remover outliers): el valor arquitectónico está en la calidad y el determinismo, no en la velocidad. La conclusión reframing: la orquestación multi-agente debería considerarse un requisito de production-readiness, no una optimización de rendimiento.',
      ],
    },
    {
      heading: 'Limitaciones (leer antes de citar)',
      paragraphs: [
        'El estudio inicial es honesto sobre su alcance: evalúa un único escenario de incidente, usa TinyLlama (1B de parámetros) para asegurar reproducibilidad en hardware de consumo, y los resultados deben interpretarse como demostración de potencial arquitectónico, no como despliegue production-ready. La Fase 2 (en curso, 2026) evaluará generalización entre tipos de incidente, escalas de modelo y evaluación con expertos humanos.',
        'Para tu tesis esto es una virtud metodológica: el diseño controlado (mismo modelo, mismos incidentes, solo cambia la arquitectura) aísla limpiamente el efecto de la orquestación — exactamente el tipo de evidencia que tu marco comparativo necesita. Citá el resultado junto con sus límites: la fuerza del hallazgo está en el contraste interno, no en el tamaño del modelo.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 08 — Databricks, OfficeQA Pro
  // ═══════════════════════════════════════════════════════════════════════
  8: [
    {
      heading: 'Grounded reasoning: la tarea que falta evaluar',
      paragraphs: [
        '[Traducido del original] Benchmarks recientes como Humanity\'s Last Exam y ARC-AGI-2 sondean la capacidad de razonamiento de frontera, pero permanecen desacoplados de las tareas prácticas de los entornos empresariales. Las tareas reales requieren navegar corpus de documentos grandes y heterogéneos, identificar y recuperar los materiales relevantes, y realizar análisis anclado en ellos — una tarea que llamamos Grounded Reasoning (razonamiento anclado).',
        'Tres principios de diseño del benchmark: emular la complejidad de datos empresariales (prosa + tablas, deriva de datos a lo largo de décadas, ruido y escala de archivos reales), evaluar razonamiento multi-paso que fuerza a navegar a los documentos y secciones correctos, y soportar evaluación verificable de alta precisión — cada pregunta tiene una única respuesta no ambigua, sin necesidad de jueces humanos expertos.',
      ],
    },
    {
      heading: 'El corpus: un siglo de boletines del Tesoro',
      paragraphs: [
        'El corpus consiste en los U.S. Treasury Bulletins — publicados mensualmente desde 1939 hasta 1982 y trimestralmente después — que abarcan casi 100 años: 89.000 páginas y más de 26 millones de valores numéricos. Cada boletín tiene 100-200 páginas de análisis escrito, tablas numéricas, figuras y gráficos.',
        'La dificultad es realista: las tablas tienen jerarquías anidadas de múltiples niveles, unidades cambiantes y footnotes extensos; las estadísticas publicadas se revisan en meses y años posteriores, exigiendo reconciliación longitudinal; y el corpus transiciona de escaneos de documentos físicos a PDFs digitales en 1996, con variabilidad de OCR y layout. Los autores remueven la capa de texto embebida de los PDFs para evaluar de verdad la interpretación de documentos.',
      ],
    },
    {
      heading: 'Las 133 preguntas',
      paragraphs: [
        'OfficeQA Pro tiene 133 preguntas (más un set companion de 113 más fáciles para iteración — juntas forman OfficeQA-Full). Las preguntas reflejan tareas analíticas realistas: pueden requerir información de una a más de veinte páginas; 11% requieren datos de tres o más boletines; 22% involucran búsqueda en internet de valores externos (ej. tipos de cambio históricos); 3% requieren razonamiento visual sobre figuras; y 62% requieren análisis de datos más allá de aritmética básica (ej. regresión lineal).',
        'El proceso de creación combinó autores semilla, anotadores de SuperAnnotate y Turing, y revisión con USAFacts para asegurar que reflejen consultas de analistas reales. La verificación fue en múltiples rondas: reproducción independiente de cada respuesta, y dos rondas de QA end-to-end inspeccionando preguntas donde los agentes producían respuestas conflictivas — corrigiendo la pregunta si era ambigua o el ground truth si el agente tenía razón.',
      ],
    },
    {
      heading: 'Resultados: el conocimiento paramétrico no alcanza',
      paragraphs: [
        'Los LLMs de frontera (Claude Opus 4.6, GPT-5.4, Gemini 3.1 Pro Preview) logran menos del 5% de precisión con solo conocimiento paramétrico, y menos del 12% con acceso adicional a la web. Con el corpus completo de documentos disponible, los agentes de frontera (Claude Agent SDK, Codex CLI, Gemini CLI con sus modelos insignia) todavía fallan en más de la mitad de las preguntas: 34.1% en promedio, sin que ninguno supere el 50%. El mejor agente individual alcanza 48.1%.',
        'Pre-parsear el corpus con una representación estructurada de documentos (ai_parse_document de Databricks) produce una ganancia relativa promedio del 16.1% entre agentes, llevando al mejor resultado a 56.4%. Hallazgo subestimado: la calidad del parsing de documentos es un cuello de botella crítico — la elección del parser por sí sola puede desplazar la precisión hasta 22 puntos, y los errores de parsing se propagan por la recuperación y el cómputo posterior.',
      ],
    },
    {
      heading: 'Ablaciones y hallazgos secundarios',
      paragraphs: [
        'Representar las tablas como HTML mejora marginalmente sobre markdown. Combinar recuperación basada en archivos con recuperación vectorial da mejor trade-off calidad-eficiencia que cualquiera de las dos sola. El test-time scaling aporta ganancias adicionales pero satura para los modelos de mejor rendimiento. Y contra la intuición: aunque los agentes están lejos de la confiabilidad, superan consistentemente a los anotadores humanos tanto en velocidad como en precisión.',
        'La latencia es el desafío subestimado: responder una pregunta sobre el corpus completo de PDFs toma en promedio 23.6 minutos con agentes de frontera, y aún 3.9 minutos con parsing de última generación. Para flujos empresariales interactivos, eso es otra brecha abierta.',
      ],
    },
    {
      heading: 'Implicancias',
      paragraphs: [
        'La conclusión del paper: queda un headroom sustancial antes de que los agentes sean confiables en razonamiento anclado de nivel empresarial. Las direcciones: búsqueda exhaustiva y consciente de revisiones, razonamiento visual más fuerte sobre gráficos, y confiabilidad analítica en razonamiento cuantitativo multi-paso.',
        'Para tu tesis, OfficeQA Pro es la evidencia de que el cuello de botella de los agentes empresariales no es la capacidad bruta del modelo sino el anclaje: parsing, retrieval y verificación — infraestructura determinista alrededor del LLM. Conecta directo con la SDB del nodo 4: el "verificador" en tareas documentales es el parser y el pipeline de retrieval.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 09 — Yu et al., EntCollabBench
  // ═══════════════════════════════════════════════════════════════════════
  9: [
    {
      heading: 'El gap: agentes todo-en-uno vs. organizaciones reales',
      paragraphs: [
        '[Traducido del original] Se espera que los agentes LLM operen en entornos empresariales donde el trabajo está distribuido entre roles especializados, sistemas controlados por permisos y procedimientos interdepartamentales. Completar una solicitud de negocio requiere más que uso aislado de herramientas: los agentes deben inferir límites de responsabilidad, delegar al rol correcto, preservar contexto y actualizar sistemas con estado correctamente.',
        'Los benchmarks empresariales existentes (AgentBench, WorkArena, TheAgentCompany, CRMArena) avanzaron la evaluación realista pero asumen un único agente con acceso amplio a herramientas — un agente que asume todos los roles con permisos irrestrictos no se alinea con los estándares de seguridad y operación empresariales. Y los benchmarks multi-agente existentes estudian comunicación y coordinación en juegos, puzzles o escenarios de información distribuida abstractos, no en workflows empresariales con control de acceso, registros persistentes y restricciones de política.',
      ],
    },
    {
      heading: 'Diseño: una organización simulada con permisos',
      paragraphs: [
        'EntCollabBench simula una organización aislada por permisos con 11 agentes de rol especializado distribuidos en seis departamentos: IT, Recursos Humanos, Atención al Cliente, Servicios Compartidos, Ingeniería y un Centro de Aprobaciones. Dada una instrucción en lenguaje natural y un agente de partida designado, los agentes deben completar la tarea mediante delegación y comunicación interdepartamental, usando solo las herramientas dentro de su ámbito de responsabilidad.',
        'El ejemplo ilustrativo: destrabar el onboarding de un empleado nuevo requiere que HR inicie el workflow de recuperación, lo derive al Service Desk de IT que convierte el bloqueo en un incidente ITSM, pase por el especialista de Collaboration Operations para la coordinación y agenda entre equipos, y termine en el especialista de Knowledge Base actualizando y vinculando conocimiento reutilizable. Cuatro roles, cuatro conjuntos de permisos, un solo flujo.',
      ],
    },
    {
      heading: 'Dos subsets: Workflow y Approval',
      paragraphs: [
        'El subset Workflow cubre tareas operativas que modifican el estado de los sistemas empresariales: crear incidentes, actualizar casos de HR, agendar reuniones, revisar artículos de conocimiento, enviar pull requests. Se evalúa mediante trazas de ejecución y diffs del estado de la base de datos.',
        'El subset Approval cubre decisiones fundadas en políticas por especialistas de finanzas, legales y compras; se evalúa contra adjudicaciones de política deterministas. En ambos casos la evaluación es objetiva — nada de juzgar respuestas en lenguaje natural con otro LLM como árbitro subjetivo. Para las políticas, un pipeline extrae reglas de los documentos (chunker consciente de encabezados, clasificador de rol por chunk y emisor de reglas en JSON estricto), y el veredicto final de casos límite usa el voto de tres modelos independientes.',
      ],
    },
    {
      heading: 'Resultados: la colaboración sigue siendo difícil',
      paragraphs: [
        'Evaluaron modelos cerrados y abiertos (Claude Sonnet 4.6, Gemini 3.1 Pro, GPT-5.4, DeepSeek V4, Qwen 3.5, etc.). El mejor resultado global es DeepSeek-V4-Pro con 62.00% de precisión promedio, seguido por DeepSeek-V4-Flash (57.33%) y Claude-Sonnet-4.6 (52.67%). La mayoría de los modelos evaluados queda debajo del 50% — la colaboración empresarial realista está lejos de resuelta.',
        'El patrón más revelador: en tareas de workflow multi-paso, DeepSeek-V4-Pro alcanza 78.33% de precisión por subtarea pero solo 50.00% por tarea completa; Claude-Sonnet-4.6 cae de 69.17% a 50.00%. Los errores se acumulan a lo largo de las cadenas de delegación: acertar cada paso local no garantiza cerrar el flujo. También observaron asimetría por posición: un agente rinde considerablemente mejor cuando es el punto de partida que cuando está aguas abajo de una delegación.',
      ],
    },
    {
      heading: 'Los cinco cuellos de botella',
      paragraphs: [
        'Las debilidades sistemáticas identificadas: delegación (elegir el rol correcto al que derivar), transferencia de contexto (pasar la información necesaria para que el siguiente agente continúe), grounding de parámetros (usar los identificadores y nombres exactos de los sistemas — GPT-5.4 mostró este problema notablemente con nombres de equipos/canales), cierre de workflow (completar formalmente el flujo con confirmaciones y estados finales — muchos flujos quedan a un paso del final) y compromiso de decisión (comprometerse con un veredicto en vez de diluirlo).',
        'Y un trade-off de costo: la mayor confiabilidad puede requerir un costo de coordinación mucho más alto — DeepSeek-V4-Pro logra la mejor precisión pero con más turnos y tokens de comunicación. Precisión, latencia y costo forman el triángulo que tu marco de evaluación multidimensional debe capturar.',
      ],
    },
    {
      heading: 'Implicancias para la tesis',
      paragraphs: [
        'EntCollabBench operacionaliza las "sociedades de agentes" de Wooldridge: roles, permisos y normas convertidos en un testbed reproducible. Sus cinco cuellos de botella son exactamente las habilidades que los patrones de orquestación intentan estructurar — la delegación es el corazón del patrón supervisor, la transferencia de contexto es lo que el payload referencing (nodo 6) optimiza, y el cierre de workflow es lo que las máquinas de estado (nodo 4, P5) garantizan por construcción. Citá este paper cuando argumentes que la especialización sin estructura organizacional no alcanza.',
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════
  // NODO 10 — Síntesis final
  // ═══════════════════════════════════════════════════════════════════════
  10: [
    {
      heading: 'El hilo histórico: 1980 → 2026',
      paragraphs: [
        'La historia que cuentan los diez nodos es una sola: cómo estructurar la interacción entre agentes. El Contract Net Protocol de Smith (1980) — anuncio, pujas, adjudicación — reaparece como el modo routing de AWS (nodo 6) y la delegación jerárquica de Srinivasan (nodo 4). Los actos de habla de FIPA-ACL viven en los mensajes JSON estructurados de AutoGen (nodo 2). Las sociedades de agentes con normas y permisos de Wooldridge (nodo 0) son literalmente la organización simulada de EntCollabBench (nodo 9).',
        'Lo que cambió no es la pregunta sino el trabajador: el agente simbólico con razonamiento lógico fue reemplazado por un proponente estocástico. Toda la ingeniería nueva — la SDB, los verificadores, las compuertas, los benchmarks continuos — existe para reconciliar esa estocasticidad con sistemas que exigen determinismo.',
      ],
    },
    {
      heading: 'La evidencia converge: arquitectura sobre modelo',
      paragraphs: [
        'Cuatro papers independientes, con métodos distintos, llegan a la misma conclusión. MAFBench (nodo 3): las decisiones de framework producen >100× de diferencia en latencia y hunden la coordinación de >90% a <30% con el mismo modelo. Drammeh (nodo 7): la misma base de modelo pasa de 1.7% a 100% de recomendaciones accionables cambiando solo la orquestación. AWS (nodo 6): hasta +70% de éxito colaborando frente al agente único. Srinivasan (nodo 4) lo formaliza: y(t) = μt + σξ(t) — los modelos comprimen σ, pero μ (el momentum arquitectónico) lo fija la elección de patrones.',
        'Y los dos benchmarks de anclaje muestran el reverso: OfficeQA Pro (nodo 8) — los mejores modelos <5% sin documentos, y el parser mueve 22 puntos; EntCollabBench (nodo 9) — 78% por subtarea pero 50% por tarea: los errores se acumulan donde falta estructura. El cuello de botella no es la capacidad bruta: es el anclaje y la organización.',
      ],
    },
    {
      heading: 'Mapa de correspondencias clásico → moderno',
      paragraphs: [
        'Agente autónomo (Wooldridge) → agente LLM con los cuatro módulos de Wang: perfil, memoria, planificación, acción. Arquitectura híbrida → LLM (deliberativo) + tools (reactivo). Contract Net → routing mode / delegación jerárquica. Actos de habla → mensajes estructurados y conversation programming. Sociedades de agentes → roles con permisos (EntCollabBench) y equipos supervisor-especialistas (AWS). Medida de rendimiento → Decision Quality, goal success rate, evaluación por trazas y estado, benchmarking continuo.',
        'Coordinación por estructuras sociales → los seis patrones de runtime (delegación jerárquica, scatter-gather+saga, secuenciación por eventos, máquina de estados compartida, supervisor+gate, humano en el loop) y los seis principios de MAFBench (orquestación superficial, memoria por semántica, planificación permisiva, especialización procedural, topología primero, interfaces sobre prompts).',
      ],
    },
    {
      heading: 'Qué aporta cada paper a tu defensa',
      paragraphs: [
        'Wooldridge te da el marco teórico y el vocabulario con 40 años de legitimidad. Wang te da la anatomía estándar del agente moderno. AutoGen te da el paradigma conversacional y el caso del humano en el loop. MAFBench te da la taxonomía y los números para comparar frameworks con rigor. Srinivasan te da el primitivo (SDB) y el argumento de que la arquitectura es la palanca dominante de confiabilidad. Saxena te da la evaluación como proceso continuo. AWS te da la evidencia empresarial del patrón supervisor y sus optimizaciones. Drammeh te da el experimento controlado más limpio de single vs. multi-agente. OfficeQA Pro te da el límite actual del razonamiento anclado. EntCollabBench te da los cinco cuellos de botella organizacionales.',
        'La tesis que une todo: la coordinación entre agentes es un problema de arquitectura con medio siglo de teoría, y la evidencia moderna confirma que elegir el patrón de orquestación correcto — no el modelo más grande — es lo que define la confiabilidad de un sistema multi-agente en producción.',
      ],
    },
  ],
};
