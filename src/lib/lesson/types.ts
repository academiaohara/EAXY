import type { RoundingOrderId } from "@/lib/lesson/naturales-redondeo";
import type { FractionPuzzleId } from "@/lib/lesson/fraction-puzzles";

export type StepType =
  | "concept"
  | "animated_solution"
  | "interactive_tool"
  | "narrate"
  | "slide"
  | "storyboard"
  | "predict"
  | "explore"
  | "reveal"
  | "fill_in_blank"
  | "fraction_pick"
  | "classify"
  | "number_line_pick"
  | "divisibility_grid"
  | "bench_task";

export type LessonStageTheme = "paper" | "board";

export type LessonStageConfig = {
  theme: LessonStageTheme;
  /**
   * Colocación por defecto de las diapositivas de la lección que tienen `visual` y no dicen su propio `arrange`.
   * Precedencia completa en `resolveSlideComposition` (`src/lib/lesson/slide-layout.ts`).
   */
  slideArrange?: SlideArrange;
};

export type StageModuleId =
  | "tienda-ciclista"
  | "bloques-numericos"
  | "piramide-reduccion"
  | "mul-div-naturales"
  | "jerarquia-operaciones"
  | "potencias"
  | "raices-cuadradas";

export type RaicesScene =
  | "inversa-cuadrado"
  | "cuadrados-perfectos"
  | "raiz-entera"
  | "raiz-calculadora";

export type RaicesConfig = {
  scene: RaicesScene;
  /** Lado del cuadrado (raíz) en escenas que lo usan. */
  root?: number;
  radicand?: number;
};

export type PotenciasScene =
  | "base-exponente"
  | "cuadrado-cubo"
  | "calcular-potencia"
  | "calculadora";

export type PotenciasConfig = {
  scene: PotenciasScene;
  base?: number;
  exponent?: number;
};

export type MulDivNaturalesScene =
  | "multiplicar-repetido"
  | "multiplicar-sexta-entrada"
  | "multiplicar-conteo"
  | "multiplicacion-mano"
  | "conmutativa-producto"
  | "asociativa-producto"
  | "asociativa-huevos"
  | "asociativa-truco"
  | "distributiva-bloques"
  | "reparto-igual"
  | "division-mano"
  | "reparto-manual"
  | "exacta-entera"
  | "cociente-resto-feedback"
  | "mul-div-cierre"
  | "puente-mult-div";

export type MulDivConfig = {
  scene: MulDivNaturalesScene;
  /** Factor o tamaño de grupo (p. ej. $8$ entradas). */
  a?: number;
  b?: number;
  c?: number;
  dividend?: number;
  divisor?: number;
  /** Reparto manual: total de fichas y número de cajas. */
  total?: number;
  boxes?: number;
  perBox?: number;
  /** Feedback de práctica cociente/resto: cajas y sobrantes elegidos. */
  quotient?: number;
  remainder?: number;
  feedbackCorrect?: boolean;
  /** `inverse`: muestra cajas fijas y comprueba el total. */
  practiceVariant?: "divide" | "inverse";
  /** En escena distributiva: mostrar desarrollo numérico (p. ej. tras acertar un predict). */
  revealDistributivaFormula?: boolean;
};

export type TiendaCiclistaItem = {
  id: string;
  label: string;
  price: number;
};

export type StageStepFields = {
  /** Definición breve en caja destacada (estilo diapositiva del profesor). */
  definitionBox?: string;
  /** No cuenta para estrellas; se puede saltar sin bloquear la lección. */
  optional?: boolean;
  /** Oculta el globo de speech del tutor en este paso. */
  suppressTutorBubble?: boolean;
};

/**
 * Cómo se reparte el paso en pantalla:
 * - `stack`: la teoría arriba y las ayudas visuales o la actividad debajo (por defecto).
 * - `visual-first`: la ayuda visual manda y la teoría la acompaña debajo.
 * - `split`: teoría a un lado y visuales al otro en pantallas anchas.
 */
export type StepLayout = "stack" | "visual-first" | "split";

export type LessonStepBase = {
  id: string;
  title: string;
  layout?: StepLayout;
  /** Párrafos de teoría (pueden incluir LaTeX inline con $...$). */
  content?: string[];
  /** Bloques de matemáticas en modo display (sin delimitadores). */
  math?: string[];
  /** Aviso destacado (p. ej. soluciones falsas). */
  warning?: string;
  /** Ayudas visuales animadas que acompañan a la teoría. */
  visuals?: LessonVisual[];
  /** Árbol de ayuda propio del paso; sustituye a repetir el enunciado y la teoría. */
  help?: HelpBranch[];
};

export type VisualTone = "cobalt" | "emerald" | "amber" | "violet" | "rose";

/** Descompone una fórmula en piezas y las va señalando con su nombre. */
export type EquationAnatomyVisual = {
  kind: "equation-anatomy";
  title?: string;
  parts: { tex: string; label?: string; tone?: VisualTone }[];
  caption?: string;
};

/** Sustituye pares $(x, y)$ en $ax + by = c$ y marca si cumplen la igualdad. */
export type SolutionCheckVisual = {
  kind: "solution-check";
  title?: string;
  a: number;
  b: number;
  c: number;
  pairs: [number, number][];
};

/** Varias gráficas pequeñas que se dibujan solas, cada una con su rótulo. */
export type GraphGalleryVisual = {
  kind: "graph-gallery";
  title?: string;
  items: { caption: string; detail?: string; graph: SystemGraphConfig }[];
};

/** Tarjetas comparativas (métodos, tipos…) que entran una tras otra. */
export type CardsVisual = {
  kind: "cards";
  title?: string;
  items: { title: string; math?: string; caption?: string; tone?: VisualTone }[];
};

/** Operación en columna: las filas aparecen y, bajo la raya, el resultado. */
export type StackVisual = {
  kind: "stack";
  title?: string;
  rows: string[];
  operator?: string;
  result: string;
  caption?: string;
};

/** Del enunciado al álgebra: cada frase se convierte en su expresión. */
export type TranslateVisual = {
  kind: "translate";
  title?: string;
  rows: { text: string; math: string }[];
};

/** Recta numérica con puntos y, opcionalmente, segmento de valor absoluto. */
export type NumberLineVisual = {
  kind: "number-line";
  title?: string;
  min: number;
  max: number;
  step?: number;
  points?: { value: number; label?: string; tone?: VisualTone }[];
  /** Muestra |n| como distancia desde 0 hasta n. */
  absValue?: number;
  caption?: string;
};

/** Tabla animada (+)(−)=… para producto o cociente. */
export type SignRulesVisual = {
  kind: "sign-rules";
  title?: string;
  operation?: "multiply" | "divide";
  caption?: string;
};

/** Situaciones opuestas (temperatura, dinero…) con + y −. */
export type OppositeScenariosVisual = {
  kind: "opposite-scenarios";
  title?: string;
  pairs: { context: string; positive: string; negative: string }[];
};

/** Reglas visuales suma/resta mismo signo vs distinto signo. */
export type IntegerAddRulesVisual = {
  kind: "integer-add-rules";
  title?: string;
};

/** Quitar paréntesis delante de + o −. */
export type ParenthesisRulesVisual = {
  kind: "parenthesis-rules";
  title?: string;
  activeCase?: "plus-add" | "plus-sub" | "minus-add" | "minus-sub";
};

export type FractionShape = "bar" | "circle" | "grid" | "set";

/** Figura (barra, tarta, cuadrícula o conjunto) con algunas partes coloreadas. */
export type FractionFigureVisual = {
  kind: "fraction-figure";
  title?: string;
  shape: FractionShape;
  /** Partes iguales de cada unidad. */
  parts: number;
  /** Partes coloreadas en total (pueden ocupar varias unidades). */
  shaded: number;
  /** Unidades que se dibujan; por defecto las necesarias para `shaded`. */
  wholes?: number;
  columns?: number;
  caption?: string;
  tone?: VisualTone;
};

export type LessonVisual =
  | FractionFigureVisual
  | EquationAnatomyVisual
  | SolutionCheckVisual
  | GraphGalleryVisual
  | CardsVisual
  | StackVisual
  | TranslateVisual
  | NumberLineVisual
  | SignRulesVisual
  | OppositeScenariosVisual
  | IntegerAddRulesVisual
  | ParenthesisRulesVisual;

export type ConceptStep = LessonStepBase & {
  type: "concept";
};

export type SolutionAnimationFrame = {
  math: string;
  caption?: string;
};

/** Explicación paso a paso: el alumno avanza pulsando para ver cada transformación. */
export type AnimatedSolutionStep = LessonStepBase & {
  type: "animated_solution";
  frames: SolutionAnimationFrame[];
};

/** Recta en forma $ax + by = c$. */
export type GraphLineStandard = {
  id: string;
  label: string;
  form: "standard";
  a: number;
  b: number;
  c: number;
  color?: string;
};

export type GraphLineHorizontal = {
  id: string;
  label: string;
  form: "horizontal";
  y: number;
  color?: string;
};

export type GraphLineVertical = {
  id: string;
  label: string;
  form: "vertical";
  x: number;
  color?: string;
};

export type GraphLine = GraphLineStandard | GraphLineHorizontal | GraphLineVertical;

export type SystemGraphConfig = {
  lines: GraphLine[];
  highlightPoints?: { x: number; y: number; label?: string }[];
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
};

/** Escenas de la lección 1 (1.º ESO): origen y sistemas de numeración. */
export type NaturalesNumeracionScene =
  | "sistemas-historia-galeria"
  | "sistemas-historia-juego"
  | "decimal-intro"
  | "contar-diez"
  | "redondeo-demo"
  | "redondeo-corte";

export type { RoundingOrderId } from "@/lib/lesson/naturales-redondeo";

export type SystemGraphToolStep = LessonStepBase & {
  type: "interactive_tool";
  tool: "system-graph";
  graph: SystemGraphConfig;
};

export type NaturalesNumeracionToolStep = LessonStepBase &
  StageStepFields & {
    type: "interactive_tool";
    tool: "naturales-numeracion";
    scene: NaturalesNumeracionScene;
    /** Configuración del ejercicio de redondeo (escena `redondeo-corte`). */
    roundingExercise?: { n: number; orderId: RoundingOrderId };
  };

/** Escenas del tema 2 (1.º ESO): potencias y raíces cuadradas. */
export type PotenciasRaicesScene =
  | "potencia-definicion"
  | "cuadrado-cubo"
  | "calcular-potencia"
  | "calculadora-potencia"
  | "raiz-inversa"
  | "cuadrados-perfectos"
  | "raiz-entera"
  | "calculadora-raiz";

export type PotenciasRaicesToolStep = LessonStepBase &
  StageStepFields & {
    type: "interactive_tool";
    tool: "potencias-raices";
    scene: PotenciasRaicesScene;
  };

export type InteractiveToolStep =
  | SystemGraphToolStep
  | NaturalesNumeracionToolStep
  | PotenciasRaicesToolStep
  | Dt1WorkshopStep;

export type Dt1WorkshopScene = "plan-repair" | "right-angle" | "locus" | "view-angle";

export type Dt1WorkshopStep = LessonStepBase & StageStepFields & {
  type: "interactive_tool";
  tool: "dt1-workshop";
  scene: Dt1WorkshopScene;
  transfer?: boolean;
};

/**
 * Una explicación del tutor escrita a propósito para el ejercicio: debe decir
 * algo que la diapositiva no dice (otro ángulo, un caso más sencillo, una
 * pregunta guiada). Cada rama puede abrir otras más concretas.
 */
export type HelpBranch = {
  /** Texto del botón con el que el alumno la pide. */
  label: string;
  message: string;
  detail?: string[];
  math?: string[];
  visual?: LessonVisual;
  /** Ramas más concretas que se ofrecen tras esta explicación. */
  branches?: HelpBranch[];
  /** Botón que, tras responder una de sus ramas, vuelve a la lista de ramas (por defecto «Preguntar otra cosa»). */
  otherLabel?: string;
};

type PracticeFields = {
  question: string;
  hint?: string;
  explanation?: string;
  /**
   * Solución animada paso a paso (una escena de `anim`): tras comprobar se reproduce en la hoja, con el texto de cada paso al
   * lado, en lugar de dar solo el resultado. De momento la usa la maquetación «hoja de libreta» (`?pizarra=1`).
   */
  solution?: Omit<Extract<SlideBlock, { kind: "anim" }>, "kind">;
};

export type FillInBlankStep = LessonStepBase &
  PracticeFields & {
    type: "fill_in_blank";
    correctAnswers: string[];
    /**
     * `fraction`: la respuesta se escribe en dos casillas (numerador sobre la raya,
     * denominador debajo). Las respuestas válidas siguen escribiéndose como «n/d».
     */
    answerFormat?: "fraction";
  };

/**
 * El alumno toca las partes de una figura (o los elementos de un conjunto)
 * hasta formar la fracción pedida. Vale cualquier marcado equivalente a
 * `numerator`/`denominator`.
 */
export type FractionPickStep = LessonStepBase &
  PracticeFields & {
    type: "fraction_pick";
    shape: FractionShape | "puzzle";
    /** Puzle conceptual de áreas desiguales o geométricas (cuando `shape === "puzzle"`). */
    puzzle?: FractionPuzzleId;
    numerator: number;
    denominator: number;
    /** Partes en que aparece dividida cada unidad; por defecto, el denominador. */
    parts?: number;
    /** Unidades disponibles (más de una para fracciones mayores que 1). */
    wholes?: number;
    /** Si es true, el alumno decide también en cuántas partes divide la unidad. */
    adjustableParts?: boolean;
    /** Si es true, sólo vale dividir la unidad en exactamente `denominator` partes. */
    exactParts?: boolean;
    columns?: number;
    /** Nombre de cada elemento en conjuntos (p. ej. «canica»). */
    itemLabel?: string;
    /** Texto dentro de cada parte (p. ej. las caras de un dado). */
    labels?: string[];
    /** Índices de las partes que hay que marcar, cuando no vale cualquiera. */
    correctPieces?: number[];
  };

/** El alumno reparte tarjetas entre dos o más grupos. */
export type ClassifyStep = LessonStepBase &
  PracticeFields & {
    type: "classify";
    groups: { id: string; label: string; tone?: VisualTone }[];
    items: { id: string; text: string; group: string }[];
  };

/** El alumno marca un valor en la recta numérica. */
export type NumberLinePickStep = LessonStepBase &
  PracticeFields & {
    type: "number_line_pick";
    min: number;
    max: number;
    /** Divisiones entre dos enteros consecutivos (por defecto 1). */
    subdivisions?: number;
    target: number;
    /** Cómo se lee el valor marcado: decimal (por defecto) o fracción. */
    readout?: "decimal" | "fraction";
  };

/**
 * Cuadrícula de divisibilidad: filas = números, columnas = divisores. El alumno toca las
 * casillas que deberían llevar ✓: si acierta aparece ✓ y si falla ✗, con la explicación
 * del criterio. Completa cuando todos los ✓ correctos están puestos.
 */
export type DivisibilityGridStep = LessonStepBase &
  PracticeFields & {
    type: "divisibility_grid";
    numbers: number[];
    divisors: number[];
  };

/**
 * Ejercicio práctico sobre la mesa de dibujo: el alumno recorre los pasos guiados de una escena
 * (`notes`, uno por paso) y en el último paso resuelve la tarea con los instrumentos. La comprobación
 * va en el pie de la lección («Comprobar»: verde si está bien, naranja si no).
 */
export type BenchTaskStep = LessonStepBase &
  PracticeFields & {
    type: "bench_task";
    scene: BenchSceneId;
    params?: { a?: number; b?: number };
    notes: { title: string; text: string; fact?: string }[];
  };

export type PracticeStep =
  | BenchTaskStep
  | FillInBlankStep
  | FractionPickStep
  | ClassifyStep
  | NumberLinePickStep
  | DivisibilityGridStep;

export type NarrateStep = LessonStepBase &
  StageStepFields & {
    type: "narrate";
    module: StageModuleId;
    scene: string;
    /** Configuración para `tienda-ciclista`. */
    tienda?: {
      items: TiendaCiclistaItem[];
      wallet?: number;
      /** Importe pagado en escena de resta (p. ej. $693$ € en la diapositiva). */
      spendAmount?: number;
      mode: "sumar-cesta" | "restar-cartera" | "calcular-faltante" | "calcular-sobra";
      /** Ahorros disponibles en `calcular-faltante` / `calcular-sobra` (p. ej. $693$ €). */
      savedAmount?: number;
    };
    /** Configuración para `piramide-reduccion`. */
    piramide?: {
      variant: "dual-parentesis";
    };
    mulDiv?: MulDivConfig;
    potencias?: PotenciasConfig;
    raices?: RaicesConfig;
  };

export type PredictChoice = {
  id: string;
  label: string;
  /** Mensaje tras comprobar si el alumno elige esta opción y no es la correcta. */
  incorrectFeedback?: string;
};

export type PredictStep = LessonStepBase &
  StageStepFields &
  PracticeFields & {
    type: "predict";
    mode: "numeric" | "choice";
    /** Muestra un botón de calculadora junto a la pregunta (para problemas con cuentas). */
    calculator?: boolean;
    correctAnswers?: string[];
    choices?: PredictChoice[];
    correctChoiceId?: string;
    /** Mezcla las opciones con orden estable según el id del paso. */
    shuffleChoices?: boolean;
    /** Opciones en fila con casillas cuadradas (p. ej. raíz entera). Por defecto, lista vertical. */
    choiceLayout?: "stack" | "grid";
    /** La pista solo aparece al pulsar el botón «?». */
    hintHiddenUntilRequested?: boolean;
    /** Tras responder, reproducir escena de refuerzo (p. ej. suma completa). */
    module?: StageModuleId;
    scene?: string;
    tienda?: NarrateStep["tienda"];
    mulDiv?: MulDivConfig;
  };

export type ExploreGoal =
  | {
      kind: "wallet-remainder";
      wallet: number;
      /** Queda estrictamente menos que este valor. */
      maxRemainder: number;
    }
  | {
      kind: "expression-result";
      /** Expresión base con tokens separados por espacios, p. ej. "9 - 1 + 3". */
      tokens: string[];
      target: number;
    }
  | {
      kind: "hierarchy-sequence";
      /** ids de operación en el orden correcto (p. ej. parentesis, div, mul). */
      sequence: string[];
    }
  | {
      kind: "hierarchy-reduce";
      /** Tokens separados (p. ej. "4", "+", "3", "−", "2", "×", "3"). */
      tokens: string[];
    }
  | {
      kind: "boxes-equal";
      total: number;
      boxes: number;
      perBox: number;
    };

export type ExploreStep = LessonStepBase &
  StageStepFields &
  PracticeFields & {
    type: "explore";
    module: StageModuleId;
    scene: string;
    goal: ExploreGoal;
    tienda?: {
      items: TiendaCiclistaItem[];
      wallet: number;
    };
    mulDiv?: MulDivConfig;
    /** La pista solo aparece al pulsar el botón «?». */
    hintHiddenUntilRequested?: boolean;
  };

export type RevealStep = LessonStepBase &
  StageStepFields & {
    type: "reveal";
    module: StageModuleId;
    scene: string;
    blocks?: number[];
    mulDiv?: MulDivConfig;
    equationHighlight?: string;
  };

export type StageStep = NarrateStep | PredictStep | ExploreStep | RevealStep;

/** Identificadores de las animaciones tipo Manim registradas para diapositivas. */
export type SlideAnimId =
  | "egipcio-aditivo"
  | "romano-resta"
  | "decimal-canje"
  | "decimal-posicion"
  | "redondeo-recta"
  | "resta-diferencia"
  | "area-distributiva"
  | "reparto-agrupar"
  | "expr-reescritura"
  | "divisibilidad-grupos"
  | "divisores-rectangulos"
  | "multiplos-saltos"
  | "criterio-suma-cifras"
  | "criterio-alternada"
  | "criterio-ejemplos"
  | "criba-eratostenes"
  | "descomposicion-primos"
  | "tabla-exponentes"
  | "mcd-cortes"
  | "ascensor-enteros"
  | "recta-enteros"
  | "valor-absoluto"
  | "comparar-enteros"
  | "suma-recta"
  | "fichas-opuestos"
  | "resta-opuesto"
  | "parentesis-signos"
  | "producto-signos"
  | "division-inversa"
  | "decimal-zoom"
  | "tabla-decimal"
  | "comparar-decimales"
  | "redondeo-decimal"
  | "decimal-columna"
  | "decimal-producto"
  | "coma-potencias10"
  | "division-decimal"
  | "division-coma-divisor"
  | "medir-unidad"
  | "meridiano-metro"
  | "cubo-agua"
  | "escalera-unidades"
  | "tabla-unidades"
  | "escala-longitudes"
  | "cuadrados-area"
  | "m2-dm2"
  | "tabla-razon"
  | "reduccion-unidad"
  | "regla-tres-cruz"
  | "regla-tres-producto"
  | "porcentaje-mental"
  | "factor-cambio"
  | "cuadricula-porcentaje"
  | "aumento-barra"
  | "fraccion-partes"
  | "fraccion-areas"
  | "fraccion-recta"
  | "fraccion-operador"
  | "fraccion-equivalente"
  | "fraccion-barras-suma"
  | "fraccion-suma-pasos"
  | "fraccion-de-fraccion"
  | "simplificar-factores"
  | "simplificar-irreducible"
  | "fraccion-cabe"
  | "fraccion-combinada"
  | "fraccion-gasto-resto"
  | "balanza-ecuacion"
  | "balanza-igualdad"
  | "balanza-probar"
  | "balanza-quitar"
  | "balanza-globos"
  | "balanza-repartir"
  | "balanza-trozos"
  | "maquina-funcion"
  | "semejantes-agrupar"
  | "letras-valores"
  | "enunciado-expresion"
  | "campo-perimetro-area"
  | "monomio-partes"
  | "monomio-producto"
  | "monomio-cociente"
  | "ecuacion-identidad"
  | "comprobar-solucion"
  | "pasos-problema"
  | "recta-semirrecta"
  | "posiciones-rectas"
  | "mediatriz-equidistan"
  | "mediatriz-compas"
  | "bisectriz-equidistan"
  | "bisectriz-compas"
  | "angulo-elementos"
  | "angulos-opuestos"
  | "paralelas-secante"
  | "grado-minuto"
  | "angulos-columna"
  | "triangulo-180"
  | "poligono-triangulos"
  | "triangulos-clasificacion"
  | "triangulo-mediana"
  | "triangulo-altura"
  | "cuadrilateros-familia"
  | "trapecio-tipos"
  | "poligono-regular-circunscrito"
  | "poligono-apotema"
  | "circunferencia-elementos"
  | "circunferencia-recta"
  | "circunferencias-posiciones"
  | "revolucion-giro"
  | "poliedro-elementos"
  | "poliedros-regulares"
  | "prisma-elementos"
  | "piramide-elementos"
  | "area-perimetro"
  | "area-rectangulo"
  | "area-paralelogramo"
  | "area-rombo"
  | "area-trapecio"
  | "area-triangulo"
  | "area-triangulo-rectangulo"
  | "area-poligono-triangulos"
  | "area-poligono-regular"
  | "longitud-pi"
  | "area-circulo"
  | "corona-circular"
  | "plano-cartesiano"
  | "cuadrantes-signos"
  | "diagrama-puntos"
  | "grafica-tramos"
  | "grafica-llamadas"
  | "tabla-frecuencias"
  | "media-mediana-moda"
  | "mediana-par"
  | "grafico-barras-histograma"
  | "diagrama-sectores"
  | "exp-determinista-aleatorio"
  | "espacio-muestral"
  | "sucesos-conjuntos"
  | "frecuencias-dado"
  | "grandes-numeros"
  | "laplace-dado"
  | "suceso-union-interseccion"
  | "pitagoras-cuadrados"
  | "semejanza-figuras"
  | "tales-sombras"
  | "desarrollo-ortoedro"
  | "desarrollo-cilindro"
  | "desarrollo-cono"
  | "esfera-cilindro"
  | "cubo-dm3"
  | "arquimedes-volumenes"
  | "funcion-temperatura"
  | "funcion-tramos-extremos"
  | "funcion-es-no-es"
  | "recta-pendiente"
  | "dispersion-puntos"
  | "caja-bigotes"
  | "error-aproximacion"
  | "notacion-cientifica"
  | "progresion-pasos"
  | "suma-gauss"
  | "cuadrado-suma"
  | "suma-por-diferencia"
  | "parabola-raices"
  | "sistema-rectas"
  | "funcion-continuidad"
  | "funcion-tendencia-periodo"
  | "pendiente-dos-puntos"
  | "rectas-encuentro"
  | "conica-lugar"
  | "sector-circular"
  | "husos-horarios"
  | "potencias-factores"
  | "potencias-exp-negativo"
  | "potencia-signo"
  | "potencia-de-potencia"
  | "potencia-de-producto"
  | "potencia-fraccion-inversa"
  | "fraccion-mixta"
  | "racionales-zoom"
  | "decimal-periodico-restos"
  | "generatriz-periodico"
  | "error-relativo-comparar"
  | "notacion-operacion"
  | "aproximacion-raiz"
  | "numero-oro-construccion"
  | "pi-circunferencia"
  | "conjuntos-numericos"
  | "raiz-en-recta"
  | "radical-potencia"
  | "radical-extraer"
  | "radicales-semejantes"
  | "racionalizar"
  | "proporcion-compuesta"
  | "reparto-partes"
  | "mezcla-tabla"
  | "movil-encuentro"
  | "interes-proporcional"
  | "polinomios-columna"
  | "producto-area"
  | "denominadores-mcm"
  | "problema-barras"
  | "inecuacion-signo"
  | "reduccion-suma"
  | "punto-pendiente"
  | "parabola-vertice"
  | "arbol-urna"
  | "varianza-desviaciones"
  | "caja-atipico"
  | "vector-coordenadas"
  | "suma-vectores"
  | "punto-medio-distancia"
  | "perpendicular-giro"
  | "homotecia-proyeccion"
  | "tales-paralelas"
  | "tronco-semejanza"
  | "hiperbola-asintotas"
  | "funcion-trozos"
  | "raiz-cuadrado"
  | "raiz-entre-cuadrados"
  | "sustitucion-sistema"
  | "sistema-test"
  | "progresion-comparar"
  | "recta-tabla-puntos"
  | "recta-constante"
  | "dominio-recorrido"
  | "tabla-formula"
  | "tarifas-escalones"
  | "fracciones-orden"
  | "fraccion-total"
  | "cantidad-inicial"
  | "pitagoras-demostracion"
  | "coordenadas-geograficas"
  | "cuadrado-diferencia"
  | "polinomio-tabla"
  | "factor-comun-area"
  | "red-solucion-solida"
  | "curva-enfriamiento"
  | "solidificacion-etapas"
  | "regla-palanca"
  | "eutectico-enfriamiento"
  | "fec-enfriamiento"
  | "grafito-fundiciones"
  | "vidrio-red"
  | "prensado-sinterizado"
  | "barbotina"
  | "polimerizacion-adicion"
  | "polimerizacion-condensacion"
  | "polimeros-calor"
  | "extrusion-tornillo"
  | "deposito-seguridad"
  | "austenita-martensita"
  | "jominy-ensayo"
  | "ttt-lectura"
  | "ciclos-tratamiento"
  | "cementacion-difusion"
  | "pila-corrosion"
  | "aireacion-diferencial"
  | "proteccion-catodica"
  | "desgaste-asperezas"
  | "cavitacion"
  | "plano-inclinado"
  | "trabajo-area-curva"
  | "resorte-trabajo"
  | "rodadura-carrera"
  | "primer-principio-flujos"
  | "par-trabajo"
  | "piston-trabajo"
  | "presa-turbina"
  | "atomo-isotopos"
  | "enlace-curva-energia"
  | "ion-nacl"
  | "covalente-multiple"
  | "hibridacion-sp3"
  | "metalico-nube"
  | "agua-puente-h"
  | "cristal-amorfo"
  | "elastico-plastico"
  | "varilla-traccion"
  | "diagrama-traccion"
  | "brinell-huella"
  | "rockwell-profundidad"
  | "pendulo-charpy"
  | "fatiga-ciclos"
  | "procesos-camino-pv"
  | "motor-frigorifica-focos"
  | "carnot-ciclo"
  | "carnot-frigorifico"
  | "rankine-circuito"
  | "brayton-circuito"
  | "motor-4-tiempos"
  | "otto-diesel-pv"
  | "turbocompresor-flujo"
  | "frigorifico-circuito"
  | "bomba-calor-inversion"
  | "oersted-aguja"
  | "hilos-paralelos-fuerza"
  | "lorentz-carga"
  | "espira-momento"
  | "faraday-varilla"
  | "motor-cc-bloques"
  | "campo-giratorio"
  | "arranque-estrella-triangulo"
  | "monofasico-arranque"
  | "humedad-compresion"
  | "compresor-embolo"
  | "red-distribucion-aire"
  | "cilindros-efecto"
  | "valvula-32-conmutacion"
  | "estrangulacion-velocidad"
  | "espacio-fase-secuencia"
  | "mando-doble-efecto"
  | "viscosidad-placas"
  | "flujo-laminar-turbulento"
  | "prensa-hidraulica"
  | "continuidad-bernoulli"
  | "bomba-engranajes"
  | "limitadora-descarga"
  | "valvula-43-cilindro"
  | "regulacion-caudal-hid"
  | "lazo-abierto-cerrado"
  | "respuesta-escalon"
  | "polos-plano-s"
  | "reduccion-bloques"
  | "offset-proporcional"
  | "laplace-dominios"
  | "senal-analogica-digital"
  | "puertas-logicas-basicas"
  | "karnaugh-agrupar"
  | "biestable-rs"
  | "sensor-inductivo"
  | "optica-sensor"
  | "galga-deformacion"
  | "encoder-tacometro"
  | "presion-manometros"
  | "temperatura-captadores"
  | "operacional-inversor"
  | "acelerador-asr"
  | "conversion-bases"
  | "logica-niveles"
  | "puertas-universales"
  | "nand-implementacion"
  | "mux-decoder"
  | "sumador-binario"
  | "secuencial-intro"
  | "registro-desplazamiento"
  | "biestable-jk-d-t"
  | "cableado-ladder"
  | "grafo-bimodal"
  | "temporizadores-cronograma"
  | "estrella-triangulo-control"
  | "intervalo-recta"
  | "semirrecta-recta"
  | "division-polinomios"
  | "ruffini-tabla"
  | "trig-triangulo-razones"
  | "trig-semejantes"
  | "trig-notables"
  | "trig-altura-arbol"
  | "arbol-conteo"
  | "permutaciones-arbol"
  | "combinaciones-dividir"
  | "complejo-suma-vectores"
  | "complejo-giro-i"
  | "complejo-polar"
  | "complejo-producto-polar"
  | "complejo-raices"
  | "logaritmo-exponente"
  | "logaritmo-producto"
  | "gauss-eliminacion"
  | "serie-geometrica-saltos"
  | "radian-arco"
  | "circulo-goniometrico"
  | "proyeccion-vector"
  | "limite-aproximacion"
  | "asintotas-tipos"
  | "secante-tangente"
  | "derivada-signo"
  | "extremos-criterios"
  | "bayes-frecuencias"
  | "estadistica-conceptos"
  | "interes-compuesto-barras"
  | "anualidad-capitalizacion"
  | "anualidad-amortizacion"
  | "triangulo-pascal"
  | "cuantia-monedas"
  | "esperanza-juego"
  | "binomial-forma"
  | "campana-normal"
  | "tipificacion-normal"
  | "intervalo-confianza-construccion"
  | "matriz-producto"
  | "matriz-gauss-jordan"
  | "matriz-rango-gauss"
  | "matriz-traspuesta"
  | "grafo-adyacencia"
  | "matriz-elementos"
  | "matriz-tipos"
  | "determinante-sarrus"
  | "matriz-menor-adjunto"
  | "determinante-adjuntos"
  | "determinante-gauss"
  | "sistema-forma-matricial"
  | "sistema-gauss-ampliada"
  | "rouche-casos"
  | "vector-componentes-3d"
  | "vectores-suma-3d"
  | "producto-escalar-proyeccion"
  | "producto-vectorial-3d"
  | "paralelepipedo-volumen"
  | "recta-espacio-3d"
  | "plano-tres-puntos-3d"
  | "rectas-posiciones-3d"
  | "proyeccion-punto-plano-3d"
  | "distancia-punto-recta-3d"
  | "distancia-rectas-cruzan-3d"
  | "bolzano-biseccion"
  | "rolle-lagrange"
  | "primitiva-familia"
  | "riemann-sumas"
  | "teorema-fundamental"
  | "area-entre-curvas"
  | "solido-revolucion"
  | "pascal-binomio"
  | "semiplano-prueba"
  | "rectas-nivel"
  | "poblacion-muestra"
  | "tipos-muestreo"
  | "tcl-medias"
  | "contraste-region"
  | "proceso-diseno-ciclo"
  | "gantt-camino-critico"
  | "escala-material-zoom"
  | "polimero-cadenas"
  | "conformado-procesos"
  | "transmision-flujo"
  | "correa-abierta-cruzada"
  | "engranajes-giro"
  | "biela-manivela-ciclo"
  | "palanca-generos"
  | "carga-movil-circuito"
  | "serie-paralelo-reparto"
  | "kirchhoff-nodo-malla"
  | "ciclo-instruccion"
  | "bucle-iteraciones"
  | "sistema-control-termostato"
  | "sensor-divisor-tension"
  | "histeresis-comparador"
  | "secuencia-clasificacion"
  | "triple-sostenibilidad"
  | "ciclo-vida-fases"
  | "economia-lineal-circular"
  | "fases-proyecto-eso"
  | "ciencia-tecnica-tecnologia"
  | "trazo-paralela-escuadra"
  | "acotar-pieza-pasos"
  | "vistas-proyeccion"
  | "caballera-pasos"
  | "isometrica-pasos"
  | "boceto-croquis-plano"
  | "escala-reduccion"
  | "materias-primas-proceso"
  | "contrachapado-capas"
  | "aleacion-mezcla"
  | "ciclo-reciclaje-material"
  | "esfuerzos-tipos"
  | "triangulo-rigido"
  | "arco-descarga"
  | "camino-cargas"
  | "movimientos-tipos"
  | "palanca-ley"
  | "polea-fija-movil"
  | "electrones-corriente"
  | "circuito-componentes"
  | "serie-paralelo-camino"
  | "cortocircuito-fusible"
  | "algoritmo-receta"
  | "diagrama-flujo-simbolos"
  | "bucle-repeticion-simple"
  | "variable-caja"
  | "ciclo-vida-producto-eso"
  | "jerarquia-residuos"
  | "capas-entorno-digital"
  | "paquetes-red"
  | "extrusion-perfil"
  | "eso2-ohm-agua"
  | "eso2-mixto-reduccion"
  | "eso2-biela-manivela"
  | "eso2-bucle-traza"
  | "eso2-vistas-europeo"
  | "eso2-curva-traccion"
  | "eso2-ciclo-diseno"
  | "eso2-sincronizacion-nube"
  | "eso3-diodo-sentido"
  | "eso3-transistor-llave"
  | "eso3-lazo-abierto-cerrado"
  | "eso3-setup-loop"
  | "eso3-pwm-ciclo"
  | "eso3-ruta-paquetes"
  | "eso3-leva-seguidor"
  | "eso3-fundicion-molde"
  | "eso3-flujo-proyecto"
  | "eso3-casa-bioclimatica"
  | "eso4-fuente-alimentacion"
  | "eso4-busqueda-binaria"
  | "eso4-lazo-cerrado"
  | "eso4-reductora-etapas"
  | "eso4-ensayo-traccion"
  | "eso4-ciclo-ingenieria"
  | "eso4-economia-circular"
  | "eso4-flujo-digital"
  | "ti2-cinco-esfuerzos"
  | "ti2-ciclo-aprendizaje"
  | "ti2-fase-carga"
  | "ti2-ciclo-scrum"
  | "ti2-fases-eia"
  | "dt1-linea-tiempo-dibujo"
  | "dt1-trazado-arco-capaz"
  | "dt1-plano-informacion"
  | "dt1-geometria-medida-demostracion"
  | "dt1-pitagoras-areas"
  | "dt1-lugares-condiciones"
  | "dt1-interseccion-lugares"
  | "dt1-arco-capaz-invariancia"
  | "dt1-arco-capaz-construccion"
  | "dt1-documentos-profesionales"
  | "dt1-plano-revision"
  | "dt1-localizacion-dos-arcos"
  | "dt1-abatimiento-diedrico"
  | "dt1-diagrama"
  | "dt1-cubo-isometrico"
  | "dt1-perspectiva-frontal"
  | "dt1-vistas-pieza"
  | "fq2-metodo-cientifico"
  | "fq2-particulas-estados"
  | "fq2-destilacion"
  | "fq2-rutherford"
  | "fq2-lavoisier"
  | "fq2-mru-estroboscopica"
  | "fq2-fuerzas-resultante"
  | "fq2-conservacion-energia"
  | "fq2-rayo-luz"
  | "fq3-bohr-salto"
  | "fq3-enlace-ionico"
  | "fq3-colisiones"
  | "fq3-mrua"
  | "fq3-corriente"
  | "fq4-polimerizacion"
  | "fq4-mcu"
  | "fq4-diagrama-fuerzas"
  | "fq4-canon-newton"
  | "fq4-conservacion-pista"
  | "fq4-curva-calentamiento"
  | "fq4-ondas"
  | "fb1-orbitales"
  | "fb1-radio-atomico"
  | "fb1-mar-electrones"
  | "fb1-regla-aspa"
  | "fb1-mol"
  | "fb1-gas-particulas"
  | "fb1-pila-daniell"
  | "fb1-cadenas-carbono"
  | "fb1-parabolico"
  | "fb1-plano"
  | "fb1-conservacion"
  | "fb1-kepler"
  /* industrial-anim-end */;

export type ExprStep = {
  tokens: string[];
  active?: [number, number];
  fresh?: [number, number];
  /** Frase que explica la transición hacia el paso siguiente. */
  note?: string;
};

/** Parámetros opcionales de cada animación (cada escena lee los suyos). */
export type SlideAnimParams = {
  /** `dt1-diagrama`: clave del diagrama (ver `src/components/lesson/anim/diagramas`). */
  clave?: string;
  /** `fraccion-areas`: variante del puzle geométrico (0 = mitad desigual, 1 = tercios y sextos, 2 = triángulo). */
  preset?: number;
  /** Número protagonista (redondeo, egipcio, posición…). */
  n?: number;
  /** Orden de redondeo (potencia de 10 de la cifra que se conserva). */
  power?: number;
  a?: number;
  b?: number;
  c?: number;
  /** `criterio-ejemplos`: divisor cuyo criterio se aplica a los tres números de `nums`. */
  d?: number;
  /** `fraccion-combinada`: segunda fracción del paréntesis (`a/b · (c/d ∓ e/f)`). */
  e?: number;
  f?: number;
  /**
   * `expr-reescritura`: derivación paso a paso. Cada paso es la expresión completa;
   * `active` marca lo que se calcula a continuación y `fresh` lo que acaba de salir.
   */
  expr?: ExprStep[];
  /** `expr-reescritura`: segunda derivación en paralelo (para comparar dos órdenes). */
  expr2?: ExprStep[];
  /** `expr-reescritura`: títulos de las columnas. */
  titles?: string[];
  /** `division-polinomios` / `ruffini-tabla`: coeficientes de mayor a menor grado del dividendo y del divisor. */
  p?: number[];
  q?: number[];
  /** `romano-resta`: numerales que se desglosan. */
  romans?: string[];
  /** `divisibilidad-grupos`: objetos que se añaden al total para que el resto deje de ser 0. */
  extra?: number;
  /** `tabla-exponentes`: números que se descomponen en la tabla. */
  nums?: number[];
  /** `tabla-exponentes`: qué se elige de la tabla (m.c.m. o m.c.d.). */
  mode?: "mcm" | "mcd";
  /** `tabla-razon` / `reduccion-unidad`: tipo de proporcionalidad. */
  rel?: "directa" | "inversa";
  /** `regla-tres-cruz` / `regla-tres-producto`: unidad de la magnitud que se pide («g»). */
  unit?: string;
  /** `generatriz-periodico`: cifras del periodo («84»); la parte entera y no periódica va en `dec`. */
  per?: string;
  /** `inecuacion-signo`: sentido de la desigualdad. */
  ine?: "<" | "<=" | ">" | ">=";
  /** `proporcion-compuesta`: relación (directa/inversa) de cada magnitud con la incógnita. */
  rels?: ("d" | "i")[];
  /** `movil-encuentro`: móviles en sentidos opuestos (encuentro) o en el mismo sentido (alcance). */
  mov?: "opuesto" | "alcance";
  /** `notacion-operacion`: operación con notación científica. */
  nop?: "mul" | "div" | "sum" | "pow";
  /** `parentesis-signos`: signo que va delante del paréntesis (`nums` son los términos de dentro, con signo). */
  sign?: "+" | "-";
  /** Escenas de decimales: número con coma escrito como texto («2,375»). */
  dec?: string;
  /** Escenas de decimales: operandos con coma («12,85», «3,5»). */
  terms?: string[];
  /** `decimal-columna`: suma o resta en columna. */
  op?: "+" | "-";
  /** Cifras decimales que se calculan o a las que se aproxima el resultado. */
  places?: number;
  /** `coma-potencias10`: multiplicar o dividir por 10, 100 y 1000. */
  dir?: "mul" | "div";
  /** Escenas del sistema métrico: familia de unidades (metro, litro, gramo, metro cuadrado). */
  units?: "m" | "l" | "g" | "m2";
  /** `tabla-unidades`: unidad de la que se parte («km») y a la que se llega («m»). */
  from?: string;
  to?: string;
  /** `tabla-unidades`: cantidad compleja, cada parte con su unidad («3 dam», «8 m», «7 cm»). */
  parts?: string[];
  /** `simplificar-factores`: el producto viene de una división (se da la vuelta a la segunda fracción). */
  inv?: boolean;
  /** `progresion-pasos`: tipo de progresión. */
  prog?: "aritmetica" | "geometrica";
  /** `sistema-rectas`: caso del sistema lineal. */
  sys?: "unica" | "incompatible" | "indeterminado";
  /** `conica-lugar`: curva que se define como lugar geométrico. */
  conica?: "elipse" | "parabola" | "hiperbola";
};

export type SlideTone = "info" | "key" | "ok" | "warn";

/** Piezas con las que se compone una diapositiva (cada una con su forma propia). */
export type SlideBlock =
  /** Párrafo normal. */
  | { kind: "text"; text: string }
  /** Definición grande, con el término destacado. */
  | { kind: "definition"; text: string }
  /** Regla o fórmula que hay que retener (caja con acento + fórmula display). */
  | { kind: "rule"; title?: string; text?: string; formula?: string }
  /** Ejemplo resuelto: líneas de matemáticas (LaTeX sin delimitadores) con notas. */
  | { kind: "example"; title?: string; lines: { math: string; note?: string }[] }
  /** Aviso («ojo»): error típico o matiz. */
  | { kind: "warning"; text: string; title?: string }
  /** Dos formas de ver lo mismo, lado a lado. */
  | {
      kind: "compare";
      left: { title: string; text?: string; math?: string[]; tone?: SlideTone };
      right: { title: string; text?: string; math?: string[]; tone?: SlideTone };
    }
  /** Pasos numerados. */
  | { kind: "steps"; title?: string; items: string[] }
  /** Igualdad o fórmula destacada, sin caja, centrada. */
  | { kind: "formula"; tex: string }
  /** Frases «A relación B» sueltas (sin caja), con los números en ficha de color. */
  | {
      kind: "relations";
      items: { left: string; relation: string; right: string; tone?: SlideTone }[];
    }
  /** Fichas cortas «símbolo = valor» (símbolos, equivalencias, órdenes…). */
  | { kind: "facts"; items: { tex: string; label?: string }[] }
  /** Enunciado con ilustración al lado (la ilustración se omite si el fichero aún no existe). */
  | {
      kind: "story";
      text: string;
      src?: string;
      alt?: string;
      side?: "left" | "right";
      /** Ancho máximo de la ilustración en px (por defecto 150). */
      maxWidth?: number;
    }
  /** Ilustración PNG de `public/lesson/…` (se omite si el fichero aún no existe). */
  | { kind: "figure"; src: string; alt: string; caption?: string; maxWidth?: number }
  /** Animación controlada (play/pausa/paso a paso) dentro de la diapositiva. */
  | {
      kind: "anim";
      scene: SlideAnimId;
      params?: SlideAnimParams;
      /** Sustituye los textos de paso de la escena (uno por paso). */
      captions?: string[];
      /** Milisegundos por paso en reproducción automática. */
      beatMs?: number;
    }
  /** Mesa de dibujo: instrumentos reales (regla, escuadra, cartabón, compás…) que el alumno manipula. */
  | {
      kind: "bench";
      scene: BenchSceneId;
      /** `a`: ángulo (°) y `b`: distancia o valor objetivo, según la escena (ver `docs/lessons-slides.md`). */
      params?: { a?: number; b?: number };
      /** Si la diapositiva solo muestra una parte de la escena: primer paso (0 por defecto); `notes` trae un texto por paso mostrado. */
      desde?: number;
      /** Un texto por paso de la escena (la información va a la derecha del dibujo). */
      notes?: { title: string; text: string; fact?: string }[];
    }
  /** Herramienta interactiva: el alumno cambia valores y ve el resultado al instante. */
  | {
      kind: "tool";
      tool: SlideToolId;
      /** Valores iniciales (y fracción de partida en `fraccion-equivalentes`). */
      params?: { n?: number; d?: number; k?: number; a?: number; b?: number; c?: number };
      /** `fraction-product`: numerador y denominador de cada fracción, `[a, b, c, d]`. */
      initial?: number[];
      /** Una línea que dice qué probar. */
      hint?: string;
    };

/** Escenas de la «mesa de dibujo» (instrumentos SVG realistas). */
export type BenchSceneId = import("@/components/lesson/bench/construcciones-datos").ConstruccionEscena | "instrumentos-catalogo" | "escuadra-cartabon-angulos" | "compas-uso" | "compas-uso-practica" | "lapices-dureza" | "paralelas-escuadra-cartabon" | "perpendicular-escuadra-cartabon" | "transportador-medir" | "mediatriz-compas" | "bisectriz-compas" | "mediatriz-practica" | "bisectriz-practica" | "trasladar-angulo-compas" | "trasladar-practica" | "traslacion-compas" | "traslacion-practica" | "giro-compas" | "giro-practica" | "simetria-compas" | "simetria-practica" | "homotecia-compas" | "homotecia-practica" | "thales-dividir" | "thales-practica" | "media-compas" | "media-practica" | "aurea-compas" | "aurea-practica" | "equivalencia-triangulos" | "cuadratura-compas" | "cuadratura-practica" | "semejanza-razon" | "puntos-notables" | "circuncentro-practica" | "incentro-practica" | "baricentro-practica" | "ortocentro-practica" | "triangulo-lll-compas" | "triangulo-lll-practica" | "hexagono-compas" | "hexagono-practica" | "rombo-compas" | "rombo-practica" | "poligono-elementos" | "apotema-practica" | "punto-diedros-practica" | "punto-especiales-practica" | "punto-octantes-practica" | "recta-trazas-practica" | "recta-trazas-2-practica" | "recta-posicion-practica" | "plano-trazas-practica" | "plano-pertenencia-practica" | "plano-lineas-practica" | "perfil-tercera-practica" | "perfil-trazas-practica" | "plano-especiales-practica" | "figura-plana-practica" | "rectas-cortan-practica" | "rectas-cruzan-practica" | "estrella-compas" | "pentagrama-practica" | "tangentes-compas" | "tangentes-practica" | "circunferencias-posiciones" | "circ-tangente-practica" | "enlace-compas" | "enlace-practica" | "ovalo-compas" | "ovalo-practica" | "espiral-compas" | "espiral-practica" | "evolvente-hilo" | "elementos-geometricos" | "operaciones-regla-compas" | "lugar-geometrico" | "suma-segmentos-compas" | "diferencia-segmentos-compas" | "perpendicular-compas" | "arco-bisecado-tres-puntos" | "division-2n" | "angulos-tipos" | "angulos-circunferencia" | "suma-angulos-compas" | "diferencia-angulos-compas" | "bisectriz-segundo-metodo" | "division-angulo-2n" | "construccion-angulos" | "paralelo-compas" | "transporte-segmento-practica" | "suma-segmentos-practica" | "diferencia-segmentos-practica" | "paralelo-compas-practica" | "perpendicular-exterior-practica" | "perpendicular-extremo-practica" | "perpendicular-punto-practica" | "construye-angulos-practica" | "escala-concepto" | "escala-clases" | "escala-grafica" | "triangulo-universal-escalas" | "escala-transversales" | "escala-proporcion" | "escalas-normalizadas" | "escala-detalles" | "escala-fotocopia" | "escalimetro" | "escala-explorador" | "lugares-interseccion" | "mediatriz-aplicaciones" | "rectas-paralelas" | "triangulos-clasificacion" | "triangulo-lineas-notables" | "triangulo-datos" | "triangulo-ala" | "triangulo-lal" | "equilatero-lado" | "equilatero-altura" | "rectangulo-catetos" | "rectangulo-cateto-angulo" | "rectangulo-hipotenusa" | "isosceles-lado-angulo" | "isosceles-desigual" | "isosceles-igual-angulo" | "equilatero-lado-practica" | "triangulo-lal-practica" | "rectangulo-catetos-practica" | "isosceles-lado-angulo-practica" | "triangulo-ala-practica" | "rectangulo-cateto-angulo-practica" | "isosceles-desigual-practica" | "rectangulo-hipotenusa-practica" | "isosceles-igual-angulo-practica" | "equilatero-altura-practica" | "cuadrilateros-familias" | "cuadrilateros-propiedades" | "poligonos-lado-radio" | "construcciones-exactas" | "poligono-dado-lado" | "poligonos-usos" | "tangente-propiedades" | "tangentes-sencillas" | "tangentes-comunes" | "enlace-lugares" | "enlace-casos" | "curvas-ovalo-ovoide" | "ovoide-descripcion" | "espirales-descripcion";

/** Herramientas interactivas disponibles para `{ kind: "tool", tool }`. */
export type SlideToolId =
  | "fraccion-explorador"
  | "fraccion-equivalentes"
  | "fraction-product"
  | "enteros-explorador"
  | "potencia-explorador"
  | "racional-explorador"
  | "factor-denominador"
  | "gasto-resto-explorador"
  | "decimal-explorador"
  | "generatriz-explorador"
  | "aproximacion-explorador"
  | "notacion-explorador"
  | "raiz-aprox-explorador"
  | "conjuntos-explorador"
  | "raiz-indice-explorador"
  | "radical-exponencial-explorador"
  | "radical-simplificador"
  | "racionalizar-explorador"
  | "proporcion-explorador"
  | "compuesta-explorador"
  | "reparto-explorador"
  | "mezcla-explorador"
  | "moviles-explorador"
  | "indice-variacion-explorador"
  | "interes-explorador"
  | "monomio-explorador"
  | "monomios-operador"
  | "polinomio-explorador"
  | "polinomios-operador"
  | "producto-polinomios-explorador"
  | "factor-comun-explorador"
  | "mcm-explorador"
  | "tanteo-explorador"
  | "ecuacion-lineal-explorador"
  | "cuadratica-explorador"
  | "raices-factores-explorador"
  | "reparto-ecuacion-explorador"
  | "inecuacion-explorador"
  | "recta-dos-incognitas-explorador"
  | "sistema-grafico-explorador"
  | "reduccion-explorador"
  | "sistema-no-lineal-explorador"
  | "capitales-sistema-explorador"
  | "funcion-explorador"
  | "parabola-explorador"
  | "urna-arbol-explorador"
  | "dos-dados-explorador"
  | "independientes-explorador"
  | "tabla-parametros-explorador"
  | "agrupar-explorador"
  | "cuartiles-explorador"
  | "dispersion-explorador"
  | "vector-explorador"
  | "vectores-operaciones-explorador"
  | "punto-medio-explorador"
  | "rectas-analitica-explorador"
  | "escala-explorador"
  | "semejanza-razon-explorador"
  | "tales-explorador"
  | "sombra-explorador"
  | "homotecia-explorador"
  | "hiperbola-explorador"
  | "radical-explorador"
  | "exponencial-explorador"
  | "compuesto-explorador"
  | "recta-mn-explorador"
  | "pendiente-puntos-explorador"
  | "trozos-explorador"
  | "periodica-explorador"
  | "aparcamiento-explorador"
  | "valor-numerico"
  | "balanza-explorador"
  | "porcentaje-cuadricula"
  | "rectas-posicion"
  | "punto-mediatriz"
  | "compas-mediatriz"
  | "compas-bisectriz"
  | "bisectriz-explorador"
  | "angulo-explorador"
  | "angulos-suma"
  | "paralelas-explorador"
  | "transportador"
  | "triangulo-explorador"
  | "poligono-explorador"
  | "triangulo-clasificador"
  | "triangulo-centros"
  | "paralelogramo-explorador"
  | "poligono-regular-explorador"
  | "circ-recta-explorador"
  | "circ-circ-explorador"
  | "poliedro-explorador"
  | "rectangulo-explorador"
  | "paralelogramo-area"
  | "trapecio-area"
  | "triangulo-area"
  | "poligono-regular-area"
  | "circulo-explorador"
  | "plano-explorador"
  | "datos-explorador"
  | "sectores-explorador"
  | "dado-simulador"
  | "laplace-explorador"
  | "aleacion-concentracion"
  | "energia-fusion"
  | "gibbs-explorador"
  | "diagrama-binario"
  | "diagrama-eutectico"
  | "fe-c-explorador"
  | "acero-clasificador"
  | "resistencia-especifica"
  | "pieza-peso-minimo"
  | "aleaciones-filtro"
  | "grieta-griffith"
  | "grado-polimerizacion"
  | "rtp-comunidades"
  | "intersticio-red"
  | "dureza-martensita"
  | "ttt-explorador"
  | "jominy-explorador"
  | "temperaturas-tratamiento"
  | "perfil-dureza"
  | "pila-electroquimica"
  | "nernst-explorador"
  | "faraday-explorador"
  | "recubrimiento-rayado"
  | "pilling-bedworth"
  | "conversor-industrial"
  | "plano-inclinado-trabajo"
  | "resorte-explorador"
  | "energia-rampa"
  | "momento-inercia"
  | "equilibrio-termico"
  | "primer-principio-explorador"
  | "rendimiento-cadena"
  | "potencia-vehiculo"
  | "par-trabajo-explorador"
  | "diagrama-pv"
  | "potencia-electrica-hidraulica"
  | "isotopos-explorador"
  | "curva-enlace-explorador"
  | "electronegatividad-explorador"
  | "covalente-explorador"
  | "enlace-fusion-grafica"
  | "celda-explorador"
  | "alotropia-explorador"
  | "tension-deformacion-explorador"
  | "diagrama-traccion-explorador"
  | "hooke-explorador"
  | "tension-trabajo-explorador"
  | "brinell-explorador"
  | "vickers-explorador"
  | "rockwell-explorador"
  | "charpy-explorador"
  | "fatiga-explorador"
  | "carnot-explorador"
  | "brayton-explorador"
  | "otto-diesel-explorador"
  | "potencia-motor-explorador"
  | "cilindrada-explorador"
  | "frigorifica-explorador"
  | "motor-tiempos-explorador"
  | "campo-hilo-explorador"
  | "lorentz-explorador"
  | "espira-par-explorador"
  | "fem-induccion-explorador"
  | "motor-cc-explorador"
  | "curvas-cc-explorador"
  | "balance-cc-explorador"
  | "arranque-cc-explorador"
  | "velocidad-trifasico-explorador"
  | "trifasico-conexion-explorador"
  | "curva-par-asincrono-explorador"
  | "presion-neumatica-explorador"
  | "caudal-cilindro-explorador"
  | "relacion-compresion-explorador"
  | "fuerza-cilindro-explorador"
  | "consumo-aire-explorador"
  | "valvula-nomenclatura-explorador"
  | "logica-neumatica-explorador"
  | "ventosa-vacio-explorador"
  | "numeracion-neumatica-explorador"
  | "pascal-prensa-explorador"
  | "continuidad-bernoulli-explorador"
  | "viscosidad-fuerza-explorador"
  | "energia-bernoulli-explorador"
  | "potencia-hidraulica-explorador"
  | "perdida-carga-explorador"
  | "bomba-caudal-explorador"
  | "cilindro-hidraulico-explorador"
  | "limitadora-explorador"
  | "lazo-perturbacion-explorador"
  | "segundo-orden-explorador"
  | "bloques-explorador"
  | "routh-explorador"
  | "pid-explorador"
  | "cuantizacion-ad-explorador"
  | "sensor-curva-explorador"
  | "sensor-proximidad-explorador"
  | "potenciometro-divisor-explorador"
  | "puente-potenciometros-explorador"
  | "galga-deformacion-explorador"
  | "encoder-rpm-explorador"
  | "termorresistencia-puente-explorador"
  | "operacional-inversor-explorador"
  | "binario-byte-explorador"
  | "conversion-decimal-binario-explorador"
  | "logica-niveles-explorador"
  | "puerta-logica-explorador"
  | "hex-bcd-explorador"
  | "morgan-explorador"
  | "formas-canonicas-explorador"
  | "karnaugh-explorador"
  | "nand-nor-explorador"
  | "mux-decoder-explorador"
  | "sumador-binario-explorador"
  | "secuencial-memoria-explorador"
  | "biestable-rs-explorador"
  | "biestable-jk-explorador"
  | "cableado-elementos-explorador"
  | "grafo-bimodal-explorador"
  | "secuencia-reles-explorador"
  | "registro-contador-explorador"
  | "motor-enclavamiento-explorador"
  | "intervalo-explorador"
  | "sistema-inecuaciones-explorador"
  | "ruffini-explorador"
  | "fraccion-alg-explorador"
  | "trig-explorador"
  | "trig-resolver-explorador"
  | "combinatoria-explorador"
  | "entorno-explorador"
  | "complejo-explorador"
  | "complejos-operaciones-explorador"
  | "potencia-compleja-explorador"
  | "raices-complejas-explorador"
  | "logaritmo-explorador"
  | "log-propiedades-explorador"
  | "sistema-parametro-explorador"
  | "inecuacion-cuadratica-explorador"
  | "region-inecuaciones-explorador"
  | "sucesion-explorador"
  | "progresion-explorador"
  | "limite-epsilon-explorador"
  | "limite-racional-explorador"
  | "numero-e-explorador"
  | "radianes-explorador"
  | "circulo-trig-explorador"
  | "angulos-relacionados-explorador"
  | "suma-angulos-explorador"
  | "doble-mitad-explorador"
  | "suma-producto-explorador"
  | "ecuacion-trig-explorador"
  | "triangulo-general-explorador"
  | "producto-escalar-explorador"
  | "recta-formas-explorador"
  | "rectas-angulo-explorador"
  | "distancia-punto-recta-explorador"
  | "mediatriz-explorador"
  | "conica-explorador"
  | "dominio-explorador"
  | "simetria-explorador"
  | "signo-explorador"
  | "funcion-raiz-explorador"
  | "exp-log-explorador"
  | "trig-funcion-explorador"
  | "abs-funcion-explorador"
  | "oferta-demanda-explorador"
  | "composicion-explorador"
  | "inversa-explorador"
  | "limite-tabla-explorador"
  | "limite-lateral-explorador"
  | "limite-infinito-explorador"
  | "asintotas-explorador"
  | "cero-cero-explorador"
  | "limite-grados-explorador"
  | "continuidad-k-explorador"
  | "operaciones-limite-explorador"
  | "resta-fracciones-explorador"
  | "secante-explorador"
  | "derivabilidad-explorador"
  | "funcion-derivada-explorador"
  | "producto-cociente-explorador"
  | "cadena-explorador"
  | "derivada-inversa-explorador"
  | "velocidad-aceleracion-explorador"
  | "extremos-explorador"
  | "optimizacion-explorador"
  | "sucesos-venn-explorador"
  | "prob-union-explorador"
  | "tabla-contingencia-explorador"
  | "arbol-tabla-explorador"
  | "prob-total-explorador"
  | "azar-famoso-explorador"
  | "percentiles-explorador"
  | "doble-entrada-explorador"
  | "nube-regresion-explorador"
  | "capitalizacion-explorador"
  | "prestamo-explorador"
  | "tae-explorador"
  | "interpolacion-explorador"
  | "diferencias-explorador"
  | "parte-entera-explorador"
  | "beneficio-explorador"
  | "regresion-cuadratica-explorador"
  | "pascal-explorador"
  | "binomio-explorador"
  | "cuantia-explorador"
  | "binomial-explorador"
  | "normal-explorador"
  | "tabla-normal-explorador"
  | "binomial-normal-explorador"
  | "intervalo-confianza-explorador"
  | "matriz-operaciones-explorador"
  | "matriz-producto-explorador"
  | "matriz-inversa-explorador"
  | "matriz-potencias-explorador"
  | "grafo-caminos-explorador"
  | "matriz-conmuta-explorador"
  | "ecuacion-matricial-explorador"
  | "determinante-area-explorador"
  | "determinante-propiedades-explorador"
  | "determinante-producto-explorador"
  | "determinante-parametro-explorador"
  | "adjunta-explorador"
  | "rango-menores-explorador"
  | "sistema-rouche-explorador"
  | "cramer-explorador"
  | "sistema-familia-explorador"
  | "vectores-puntos-explorador"
  | "vectores-dependencia-explorador"
  | "producto-vectorial-explorador"
  | "producto-mixto-explorador"
  | "producto-escalar-3d-explorador"
  | "recta-espacio-explorador"
  | "plano-espacio-explorador"
  | "posicion-rectas-explorador"
  | "posicion-recta-plano-explorador"
  | "posicion-planos-explorador"
  | "angulos-espacio-explorador"
  | "proyeccion-simetrico-explorador"
  | "distancias-espacio-explorador"
  | "uno-infinito-explorador"
  | "lhopital-explorador"
  | "estudio-funcion-explorador"
  | "integral-polinomio-explorador"
  | "riemann-explorador"
  | "barrow-explorador"
  | "area-curvas-explorador"
  | "volumen-revolucion-explorador"
  | "integral-metodos-explorador"
  | "distribucion-discreta-explorador"
  | "chebychev-explorador"
  | "densidad-explorador"
  | "intervalo-media-explorador"
  | "programacion-lineal-explorador"
  | "media-muestral-explorador"
  | "proporcion-muestral-explorador"
  | "contraste-media-explorador"
  | "contraste-proporcion-explorador"
  | "objeto-problema-explorador"
  | "matriz-decision-explorador"
  | "requisitos-verificables-explorador"
  | "gantt-explorador"
  | "roles-equipo-explorador"
  | "prototipo-ensayo-explorador"
  | "memoria-tecnica-explorador"
  | "mesa-muestras-explorador"
  | "estructura-atomica-explorador"
  | "propiedades-comparador-explorador"
  | "carbono-hierro-explorador"
  | "polimero-temperatura-explorador"
  | "compuesto-mezclas-explorador"
  | "tratamiento-curva-explorador"
  | "proceso-coste-explorador"
  | "impresion-3d-explorador"
  | "tolerancia-calidad-explorador"
  | "fabrica-riesgos-explorador"
  | "reciclaje-energia-explorador"
  | "maquina-desmontaje-explorador"
  | "poleas-correas-explorador"
  | "engranajes-explorador"
  | "bicicleta-explorador"
  | "sin-fin-explorador"
  | "biela-manivela-explorador"
  | "leva-seguidor-explorador"
  | "cremallera-tornillo-explorador"
  | "palanca-explorador"
  | "polipasto-explorador"
  | "disco-giratorio-explorador"
  | "motor-virtual-explorador"
  | "reductor-rendimiento-explorador"
  | "transmision-editor-explorador"
  | "carga-corriente-explorador"
  | "ohm-explorador"
  | "circuito-basico-explorador"
  | "resistencias-explorador"
  | "kirchhoff-explorador"
  | "consumo-energia-explorador"
  | "sobrecarga-circuito-explorador"
  | "multimetro-explorador"
  | "diagnostico-circuito-explorador"
  | "diodo-led-explorador"
  | "transistor-conmutador-explorador"
  | "condensador-carga-explorador"
  | "reto-led-explorador"
  | "ordenador-componentes-explorador"
  | "procesos-memoria-explorador"
  | "permisos-archivos-explorador"
  | "texto-binario-explorador"
  | "tamano-archivo-explorador"
  | "diagrama-flujo-explorador"
  | "python-traza-explorador"
  | "tests-automaticos-explorador"
  | "fabrica-modos-explorador"
  | "bloques-control-explorador"
  | "sensores-habitacion-explorador"
  | "actuadores-explorador"
  | "placa-virtual-explorador"
  | "senal-umbral-explorador"
  | "compuertas-alarma-explorador"
  | "termostato-lazo-explorador"
  | "linea-clasificacion-explorador"
  | "robot-cuadricula-explorador"
  | "indicadores-decision-explorador"
  | "mapa-recursos-explorador"
  | "edificio-eficiencia-explorador"
  | "producto-impacto-explorador"
  | "economia-circular-explorador"
  | "parque-renovable-explorador"
  | "acv-explorador"
  | "grupos-afectados-explorador"
  | "analisis-objeto-explorador"
  | "linea-tiempo-explorador"
  | "presupuesto-explorador"
  | "reparto-tareas-explorador"
  | "fuente-fiable-explorador"
  | "trazados-basicos-explorador"
  | "acotacion-explorador"
  | "escala-dibujo-explorador"
  | "vistas-pieza-explorador"
  | "perspectiva-explorador"
  | "ensayo-material-explorador"
  | "materiales-propiedades-explorador"
  | "madera-derivados-explorador"
  | "metales-prueba-explorador"
  | "plastico-calor-explorador"
  | "seleccion-material-eso-explorador"
  | "taller-peligros-explorador"
  | "contenedores-reciclaje-explorador"
  | "esfuerzos-barra-explorador"
  | "viga-flexion-explorador"
  | "estabilidad-explorador"
  | "triangulacion-explorador"
  | "puentes-tipos-explorador"
  | "ensayo-puente-explorador"
  | "movimientos-explorador"
  | "palanca-equilibrio-explorador"
  | "poleas-aparejo-explorador"
  | "rueda-eje-explorador"
  | "engranajes-eso-explorador"
  | "tren-engranajes-explorador"
  | "bici-marchas-explorador"
  | "conductores-aislantes-explorador"
  | "circuito-simple-explorador"
  | "simbolos-electricos-explorador"
  | "control-luz-explorador"
  | "serie-paralelo-explorador"
  | "montaje-circuito-explorador"
  | "seguridad-electrica-explorador"
  | "algoritmo-ordena-explorador"
  | "programa-bloques-explorador"
  | "flujo-sencillo-explorador"
  | "variables-cajas-explorador"
  | "condiciones-explorador"
  | "depura-programa-explorador"
  | "huella-producto-explorador"
  | "consumo-habitos-explorador"
  | "ahorro-energia-explorador"
  | "tiempo-descomposicion-explorador"
  | "lineal-circular-eso-explorador"
  | "rampa-accesibilidad-explorador"
  | "dispositivo-componentes-explorador"
  | "diagnostico-tecnico-explorador"
  | "capacidad-almacenamiento-explorador"
  | "copia-seguridad-explorador"
  | "tiempo-descarga-explorador"
  | "busqueda-operadores-explorador"
  | "contrasena-fortaleza-explorador"
  | "situaciones-digitales-explorador"
  | "licencias-cc-explorador"
  | "cad-placa-explorador"
  | "extrusion-explorador"
  | "diapositiva-legible-explorador"
  | "clasificador-ia-explorador"
  | "app-eventos-explorador"
  | "eso2-analogia-agua-explorador"
  | "eso2-ohm-incognita-explorador"
  | "eso2-factura-explorador"
  | "eso2-serie-paralelo-explorador"
  | "eso2-mixto-explorador"
  | "eso2-polimetro-explorador"
  | "eso2-fallo-explorador"
  | "eso2-tension-explorador"
  | "eso2-perfil-canto-explorador"
  | "eso2-ventaja-mecanica-explorador"
  | "eso2-tren-transmision-explorador"
  | "eso2-poleas-correas-explorador"
  | "eso2-transformacion-explorador"
  | "eso2-elevador-explorador"
  | "eso2-traza-explorador"
  | "eso2-tipos-datos-explorador"
  | "eso2-operadores-explorador"
  | "eso2-funcion-explorador"
  | "eso2-pruebas-explorador"
  | "eso2-adivina-explorador"
  | "eso2-pieza-vistas-explorador"
  | "eso2-escala-conversion-explorador"
  | "eso2-conica-explorador"
  | "eso2-plano-vivienda-explorador"
  | "eso2-cad-comandos-explorador"
  | "eso2-solido-operaciones-explorador"
  | "eso2-lamina-explorador"
  | "eso2-densidad-explorador"
  | "eso2-curva-traccion-explorador"
  | "eso2-despiece-tablero-explorador"
  | "eso2-matriz-decision-explorador"
  | "eso2-tecnica-taller-explorador"
  | "eso2-calibre-explorador"
  | "eso2-impresion3d-explorador"
  | "eso2-requisitos-explorador"
  | "eso2-scamper-explorador"
  | "eso2-seleccion-ideas-explorador"
  | "eso2-gantt-explorador"
  | "eso2-pruebas-prototipo-explorador"
  | "eso2-memoria-explorador"
  | "eso2-sistema-recursos-explorador"
  | "eso2-rutas-explorador"
  | "eso2-hoja-calculo-explorador"
  | "eso2-formato-imagen-explorador"
  | "eso2-subida-nube-explorador"
  | "eso2-tiempo-pantalla-explorador"
  | "eso2-ciclo-vida-fases-explorador"
  | "eso2-etiqueta-energetica-explorador"
  | "eso2-residuos-hogar-explorador"
  | "eso2-diseno-universal-explorador"
  | "eso2-huella-digital-explorador"
  | "eso3-conductor-explorador"
  | "eso3-codigo-colores-explorador"
  | "eso3-led-resistencia-explorador"
  | "eso3-transistor-explorador"
  | "eso3-sensor-divisor-explorador"
  | "eso3-condensador-explorador"
  | "eso3-protoboard-explorador"
  | "eso3-comparador-explorador"
  | "eso3-luz-automatica-explorador"
  | "eso3-sistema-ips-explorador"
  | "eso3-lazo-control-explorador"
  | "eso3-conversor-adc-explorador"
  | "eso3-puertas-explorador"
  | "eso3-alarma-explorador"
  | "eso3-puerta-garaje-explorador"
  | "eso3-riego-explorador"
  | "eso3-blink-explorador"
  | "eso3-pull-explorador"
  | "eso3-lectura-analogica-explorador"
  | "eso3-pwm-explorador"
  | "eso3-puente-h-explorador"
  | "eso3-seguidor-explorador"
  | "eso3-ultrasonido-explorador"
  | "eso3-robot-pruebas-explorador"
  | "eso3-periferico-explorador"
  | "eso3-topologia-explorador"
  | "eso3-ip-explorador"
  | "eso3-wifi-explorador"
  | "eso3-paquetes-explorador"
  | "eso3-bateria-iot-explorador"
  | "eso3-clave-wifi-explorador"
  | "eso3-cadena-pinon-explorador"
  | "eso3-sin-fin-explorador"
  | "eso3-leva-explorador"
  | "eso3-caja-cambios-explorador"
  | "eso3-rendimiento-explorador"
  | "eso3-grua-explorador"
  | "eso3-lavadora-explorador"
  | "eso3-prestaciones-explorador"
  | "eso3-fundicion-explorador"
  | "eso3-corte-explorador"
  | "eso3-union-explorador"
  | "eso3-impacto-material-explorador"
  | "eso3-laser-explorador"
  | "eso3-riesgos-explorador"
  | "eso3-especificaciones-explorador"
  | "eso3-simulacion-viga-explorador"
  | "eso3-coste-proyecto-explorador"
  | "eso3-solar-explorador"
  | "eso3-eolica-explorador"
  | "eso3-aislamiento-explorador"
  | "eso3-transporte-explorador"
  | "eso3-hidraulica-explorador"
  | "eso4-alterna-explorador"
  | "eso4-potencia-explorador"
  | "eso4-circuito-mixto-explorador"
  | "eso4-fuente-explorador"
  | "eso4-transistor-explorador"
  | "eso4-555-explorador"
  | "eso4-boole-explorador"
  | "eso4-descomposicion-explorador"
  | "eso4-busqueda-explorador"
  | "eso4-ordenacion-explorador"
  | "eso4-datos-explorador"
  | "eso4-complejidad-explorador"
  | "eso4-regulador-explorador"
  | "eso4-motor-explorador"
  | "eso4-robot-explorador"
  | "eso4-secuencia-explorador"
  | "eso4-iot-explorador"
  | "eso4-transmision-explorador"
  | "eso4-reductora-explorador"
  | "eso4-biela-explorador"
  | "eso4-rozamiento-explorador"
  | "eso4-cinta-explorador"
  | "eso4-hooke-explorador"
  | "eso4-brinell-explorador"
  | "eso4-charpy-explorador"
  | "eso4-acero-explorador"
  | "eso4-ajuste-explorador"
  | "eso4-calidad-explorador"
  | "eso4-casa-calidad-explorador"
  | "eso4-vistas-explorador"
  | "eso4-pert-explorador"
  | "eso4-viabilidad-explorador"
  | "eso4-huella-hogar-explorador"
  | "eso4-autoconsumo-explorador"
  | "eso4-certificado-explorador"
  | "eso4-reparar-explorador"
  | "eso4-accesibilidad-explorador"
  | "eso4-micrometro-explorador"
  | "eso4-polimetro-explorador"
  | "eso4-apilado-explorador"
  | "eso4-impresion-flujo-explorador"
  | "eso4-pista-explorador"
  | "ti2-carga-repartida-explorador"
  | "ti2-reacciones-explorador"
  | "ti2-flexion-explorador"
  | "ti2-torsion-explorador"
  | "ti2-cortadura-explorador"
  | "ti2-pandeo-vuelco-explorador"
  | "ti2-disponibilidad-explorador"
  | "ti2-sql-explorador"
  | "ti2-volumen-datos-explorador"
  | "ti2-clasificador-explorador"
  | "ti2-confusion-explorador"
  | "ti2-cifrado-explorador"
  | "ti2-privacidad-explorador"
  | "ti2-senoidal-explorador"
  | "ti2-rlc-explorador"
  | "ti2-potencias-explorador"
  | "ti2-correccion-fp-explorador"
  | "ti2-trifasica-explorador"
  | "ti2-embudo-explorador"
  | "ti2-sprint-explorador"
  | "ti2-kanban-explorador"
  | "ti2-estimacion-pert-explorador"
  | "ti2-van-explorador"
  | "ti2-eia-explorador"
  | "ti2-cogeneracion-explorador"
  | "ti2-acv-explorador"
  | "ti2-oee-explorador"
  | "ti2-circularidad-explorador"
  | "dt1-pitagoras-explorador"
  | "dt1-lugar-geometrico-explorador"
  | "dt1-arco-capaz-explorador"
  | "dt1-diedrico-punto-explorador"
  | "dt1-recta-diedrico-explorador"
  | "dt1-posiciones-recta-explorador"
  | "dt1-plano-diedrico-explorador"
  | "dt1-pertenencia-plano-explorador"
  | "dt1-interseccion-planos-explorador"
  | "dt1-planos-paralelos-explorador"
  | "dt1-perpendicular-explorador"
  | "dt1-distancia-verdadera-explorador"
  | "dt1-axonometria-ortogonal-explorador"
  | "dt1-isometrica-pieza-explorador"
  | "dt1-caballera-explorador"
  | "dt1-axo-punto-plano-explorador"
  | "dt1-recta-acotada-explorador"
  | "dt1-plano-acotado-explorador"
  | "dt1-cubierta-explorador"
  | "dt1-curvas-nivel-explorador"
  | "dt1-perspectiva-conica-explorador"
  | "dt1-tipos-linea-explorador"
  | "dt1-formatos-explorador"
  | "dt1-escala-explorador"
  | "dt1-vistas-explorador"
  | "dt1-acotacion-sistemas-explorador"
  | "dt1-simbolos-explorador"
  | "dt1-coordenadas-cad-explorador"
  | "dt1-bezier-explorador"
  | "dt1-transformaciones-explorador"
  | "dt1-booleanas-explorador"
  | "dt1-pieza-compuesta-explorador"
  | "fq2-experimento-variables-explorador"
  | "fq2-unidades-prefijos-explorador"
  | "fq2-medidas-error-explorador"
  | "fq2-grafica-proporcional-explorador"
  | "fq2-instrumentos-laboratorio-explorador"
  | "fq2-densidad-flotacion-explorador"
  | "fq2-estados-propiedades-explorador"
  | "fq2-modelo-cinetico-explorador"
  | "fq2-cambios-estado-explorador"
  | "fq2-curva-calentamiento-explorador"
  | "fq2-clasificacion-materia-explorador"
  | "fq2-concentracion-disolucion-explorador"
  | "fq2-solubilidad-curva-explorador"
  | "fq2-separacion-mezclas-explorador"
  | "fq2-composicion-mezclas-explorador"
  | "fq2-modelos-atomicos-explorador"
  | "fq2-construir-atomo-explorador"
  | "fq2-iones-isotopos-explorador"
  | "fq2-tabla-periodica-explorador"
  | "fq2-formulas-moleculas-explorador"
  | "fq2-cambio-fisico-quimico-explorador"
  | "fq2-avance-reaccion-explorador"
  | "fq2-ajuste-ecuacion-explorador"
  | "fq2-triangulo-fuego-explorador"
  | "fq2-referencia-desplazamiento-explorador"
  | "fq2-velocidad-media-explorador"
  | "fq2-mru-explorador"
  | "fq2-grafica-posicion-tiempo-explorador"
  | "fq2-encuentro-moviles-explorador"
  | "fq2-fuerza-vector-explorador"
  | "fq2-peso-masa-explorador"
  | "fq2-muelle-hooke-explorador"
  | "fq2-rozamiento-explorador"
  | "fq2-equilibrio-fuerzas-explorador"
  | "fq2-transformaciones-energia-explorador"
  | "fq2-cinetica-potencial-explorador"
  | "fq2-conservacion-energia-explorador"
  | "fq2-calor-temperatura-explorador"
  | "fq2-fuentes-energia-explorador"
  | "fq2-sombras-explorador"
  | "fq2-reflexion-explorador"
  | "fq2-refraccion-explorador"
  | "fq2-onda-sonido-explorador"
  | "fq2-decibelios-explorador"
  | "fq3-pendulo-variables-explorador"
  | "fq3-ordenes-magnitud-explorador"
  | "fq3-factores-conversion-explorador"
  | "fq3-grafica-ajuste-explorador"
  | "fq3-niveles-bohr-explorador"
  | "fq3-masa-atomica-media-explorador"
  | "fq3-configuracion-electronica-explorador"
  | "fq3-propiedades-periodicas-explorador"
  | "fq3-sustancias-explorador"
  | "fq3-enlace-ionico-explorador"
  | "fq3-enlace-covalente-explorador"
  | "fq3-propiedades-enlace-explorador"
  | "fq3-mol-explorador"
  | "fq3-nomenclatura-explorador"
  | "fq3-estequiometria-masas-explorador"
  | "fq3-velocidad-reaccion-explorador"
  | "fq3-reacciones-entorno-explorador"
  | "fq3-emisiones-combustion-explorador"
  | "fq3-concentraciones-explorador"
  | "fq3-cristalizacion-explorador"
  | "fq3-dilucion-explorador"
  | "fq3-separacion-etapas-explorador"
  | "fq3-aceleracion-explorador"
  | "fq3-mrua-explorador"
  | "fq3-grafica-vt-explorador"
  | "fq3-caida-frenada-explorador"
  | "fq3-composicion-fuerzas-explorador"
  | "fq3-accion-reaccion-explorador"
  | "fq3-newton2-rozamiento-explorador"
  | "fq3-presion-explorador"
  | "fq3-flotacion-explorador"
  | "fq3-trabajo-potencia-explorador"
  | "fq3-montana-rusa-explorador"
  | "fq3-calor-especifico-explorador"
  | "fq3-calentamiento-hielo-explorador"
  | "fq3-aislamiento-explorador"
  | "fq3-carga-coulomb-explorador"
  | "fq3-intensidad-tension-explorador"
  | "fq3-ley-ohm-explorador"
  | "fq3-resistencia-hilo-explorador"
  | "fq3-circuito-explorador"
  | "fq3-consumo-electrico-explorador"
  | "fq3-seguridad-electrica-explorador"
  | "fq3-escala-ph-explorador"
  | "fq3-pictogramas-explorador"
  | "fq3-contaminantes-explorador"
  | "fq3-efecto-invernadero-explorador"
  | "fq3-reciclaje-explorador"
  | "fq4-vectores-explorador"
  | "fq4-error-medida-explorador"
  | "fq4-ajuste-lineal-explorador"
  | "fq4-configuracion-explorador"
  | "fq4-tabla-bloques-explorador"
  | "fq4-propiedades-periodicas-explorador"
  | "fq4-red-ionica-explorador"
  | "fq4-lewis-explorador"
  | "fq4-clasifica-sustancia-explorador"
  | "fq4-fuerzas-intermoleculares-explorador"
  | "fq4-oxidacion-explorador"
  | "fq4-oxidos-explorador"
  | "fq4-hidruros-explorador"
  | "fq4-sales-binarias-explorador"
  | "fq4-hidroxidos-oxoacidos-explorador"
  | "fq4-oxisales-explorador"
  | "fq4-mol-gases-explorador"
  | "fq4-estequiometria-explorador"
  | "fq4-reactivo-limitante-explorador"
  | "fq4-tipos-reaccion-explorador"
  | "fq4-neutralizacion-explorador"
  | "fq4-redox-explorador"
  | "fq4-carbono-enlaces-explorador"
  | "fq4-hidrocarburos-explorador"
  | "fq4-grupos-funcionales-explorador"
  | "fq4-petroleo-explorador"
  | "fq4-polimeros-explorador"
  | "fq4-vectores-movimiento-explorador"
  | "fq4-encuentro-explorador"
  | "fq4-tiro-vertical-explorador"
  | "fq4-mcu-explorador"
  | "fq4-seguridad-vial-explorador"
  | "fq4-newton-explorador"
  | "fq4-rozamiento-explorador"
  | "fq4-plano-inclinado-explorador"
  | "fq4-poleas-explorador"
  | "fq4-elastica-centripeta-explorador"
  | "fq4-gravitacion-explorador"
  | "fq4-gravedad-planetas-explorador"
  | "fq4-orbitas-explorador"
  | "fq4-fases-lunares-explorador"
  | "fq4-trabajo-potencia-explorador"
  | "fq4-energias-explorador"
  | "fq4-teorema-trabajo-energia-explorador"
  | "fq4-conservacion-energia-explorador"
  | "fq4-rendimiento-explorador"
  | "fq4-equilibrio-termico-explorador"
  | "fq4-cambios-estado-explorador"
  | "fq4-transmision-dilatacion-explorador"
  | "fq4-maquinas-termicas-explorador"
  | "fq4-onda-explorador"
  | "fq4-espectro-explorador"
  | "fq4-sonido-explorador"
  | "fq4-optica-explorador"
  | "fq4-contaminacion-acustica-explorador"
  | "fb1-particulas-isotopos-explorador"
  | "fb1-bohr-espectro-explorador"
  | "fb1-de-broglie-explorador"
  | "fb1-numeros-cuanticos-explorador"
  | "fb1-configuracion-explorador"
  | "fb1-tabla-bloques-explorador"
  | "fb1-tendencias-explorador"
  | "fb1-radios-ionicos-explorador"
  | "fb1-reactividad-explorador"
  | "fb1-energia-reticular-explorador"
  | "fb1-lewis-explorador"
  | "fb1-geometria-explorador"
  | "fb1-fuerzas-intermoleculares-explorador"
  | "fb1-sustancias-explorador"
  | "fb1-binarios-explorador"
  | "fb1-oxoacidos-explorador"
  | "fb1-oxisales-explorador"
  | "fb1-entrenador-explorador"
  | "fb1-mol-masa-explorador"
  | "fb1-composicion-centesimal-explorador"
  | "fb1-formula-empirica-explorador"
  | "fb1-estequiometria-pureza-explorador"
  | "fb1-leyes-gases-explorador"
  | "fb1-gas-ideal-explorador"
  | "fb1-mezcla-gases-explorador"
  | "fb1-concentracion-explorador"
  | "fb1-dilucion-coligativas-explorador"
  | "fb1-ajuste-explorador"
  | "fb1-limitante-explorador"
  | "fb1-ph-explorador"
  | "fb1-valoracion-explorador"
  | "fb1-redox-pila-explorador"
  | "fb1-industria-explorador"
  | "fb1-ramificados-explorador"
  | "fb1-grupos-explorador"
  | "fb1-isomeria-explorador"
  | "fb1-reacciones-organicas-explorador"
  | "fb1-vectores-cinematicos-explorador"
  | "fb1-graficas-mrua-explorador"
  | "fb1-parabolico-explorador"
  | "fb1-circular-explorador"
  | "fb1-barca-rio-explorador"
  | "fb1-fuerzas-resultante-explorador"
  | "fb1-plano-inclinado-explorador"
  | "fb1-poleas-explorador"
  | "fb1-muelle-explorador"
  | "fb1-choque-explorador"
  | "fb1-trabajo-explorador"
  | "fb1-teorema-ec-explorador"
  | "fb1-rampa-energia-explorador"
  | "fb1-muelle-energia-explorador"
  | "fb1-potencia-rendimiento-explorador"
  | "fb1-kepler-explorador"
  | "fb1-campo-gravitatorio-explorador"
  | "fb1-satelite-explorador"
  | "fb1-energia-orbital-explorador"
  /* industrial-tool-end */;

/**
 * Colocación clásica de una diapositiva con `blocks` + `visual`. `split` (por defecto con visual): texto | visual.
 * `visual-left`: visual | texto. `visual-top`: visual ancho arriba y texto debajo. `text-top`: los bloques de texto
 * en dos columnas arriba y la visual a todo el ancho debajo (para animaciones anchas). `stack`: todo en una columna.
 */
export type SlideArrange = "split" | "visual-left" | "visual-top" | "text-top" | "stack";

/** Ancho relativo de una columna dentro de una región `columns`: estrecha, normal o ancha. */
export type SlideColumnWidth = "narrow" | "equal" | "wide";

/** Una columna de una región `columns`: sus bloques van de arriba abajo. */
export type SlideColumn = { width?: SlideColumnWidth; blocks: SlideBlock[] };

/**
 * Región de una diapositiva compuesta. Las regiones se leen en el orden en que se escriben, de arriba abajo.
 * - `stack`: bloques uno debajo de otro con ancho de lectura cómodo (texto, reglas, ejemplos…).
 * - `full`: bloques a todo el ancho del escenario (fórmulas largas, dibujos, animaciones, herramientas, mesa).
 * - `columns`: dos o tres columnas con anchos predefinidos; si no caben, se apilan en el mismo orden.
 */
export type SlideRegion =
  | { kind: "stack"; blocks: SlideBlock[] }
  | { kind: "full"; blocks: SlideBlock[] }
  | {
      kind: "columns";
      columns: [SlideColumn, SlideColumn] | [SlideColumn, SlideColumn, SlideColumn];
      /** Alineación vertical de las columnas cuando van lado a lado (por defecto `start`). */
      align?: "start" | "center";
    };

type SlideStepFields = LessonStepBase &
  StageStepFields & {
    type: "slide";
  };

/**
 * Diapositiva declarativa. Dos formas de escribirla:
 * - Clásica: `blocks` (columna de texto) + `visual` opcional + `arrange` opcional.
 * - Compuesta: `regions`, una secuencia ordenada de regiones (`SlideRegion`); `blocks` va vacío y no lleva
 *   `visual` ni `arrange`. El helper `composedSlide` de `src/lib/lesson/slide-layout.ts` la escribe así.
 */
export type SlideStep = SlideStepFields &
  (
    | {
        /** Columna de texto (de arriba abajo). */
        blocks: SlideBlock[];
        /** Elemento visual principal; en pantallas anchas va al lado del texto. */
        visual?: Extract<SlideBlock, { kind: "anim" | "figure" | "tool" | "bench" }>;
        arrange?: SlideArrange;
        regions?: undefined;
      }
    | {
        blocks: [];
        visual?: undefined;
        arrange?: undefined;
        /** Regiones de la diapositiva, en orden de lectura. */
        regions: SlideRegion[];
      }
  );

export type StoryboardHighlight = {
  text: string;
  tone: VisualTone;
};

export type StoryboardPhase = {
  /** Idea breve que acompaña a la fase visual y se anuncia al cambiar. */
  text: string;
  /** Rótulo que sitúa la fase dentro del razonamiento. */
  eyebrow?: string;
  /** Términos que comparten color semántico con la escena. */
  highlights?: StoryboardHighlight[];
};

/** Relato visual a todo el ancho con explicación sincronizada por fases. */
export type StoryboardStep = LessonStepBase &
  StageStepFields & {
    type: "storyboard";
    scene: SlideAnimId;
    params?: SlideAnimParams;
    phases: StoryboardPhase[];
    beatMs?: number;
    autoplay?: boolean;
  };

export type LessonStep =
  | ConceptStep
  | SlideStep
  | StoryboardStep
  | AnimatedSolutionStep
  | InteractiveToolStep
  | StageStep
  | PracticeStep;

export type InteractiveLesson = {
  slug: string;
  title: string;
  subtitle: string;
  steps: LessonStep[];
  /** Contenedor visual de escenario (tema paper/board). */
  stage?: LessonStageConfig;
};

export type FeedbackStatus = "correct" | "incorrect";

const PRACTICE_TYPES: ReadonlySet<StepType> = new Set([
  "fill_in_blank",
  "fraction_pick",
  "classify",
  "number_line_pick",
  "divisibility_grid",
  "predict",
  "explore",
  "bench_task",
]);

export function isQuizStep(
  step: LessonStep,
): step is PracticeStep | PredictStep | ExploreStep {
  return PRACTICE_TYPES.has(step.type);
}

export function isPassiveStep(step: LessonStep): boolean {
  return !isQuizStep(step);
}

export function isStageStep(step: LessonStep): step is StageStep {
  return (
    step.type === "narrate" ||
    step.type === "predict" ||
    step.type === "explore" ||
    step.type === "reveal"
  );
}

export function stepHasDefinitionBox(
  step: LessonStep,
): step is LessonStep & Required<Pick<StageStepFields, "definitionBox">> {
  return "definitionBox" in step && Boolean(step.definitionBox);
}
