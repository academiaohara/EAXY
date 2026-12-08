/**
 * Especificaciones declarativas de visuales conceptuales transversales para Matemáticas
 * (álgebra, enteros, proporcionalidad, funciones, geometría e ilustraciones).
 *
 * Se pueden usar indistintamente en:
 *  - Preguntas `predict` (`PredictHoja`, tarjeta centrada estilo Brilliant)
 *  - Práctica guiada / fichas (`CuadernoTrabajo`, incluso cambiando en vivo en cada paso)
 *  - Diapositivas de teoría (`SlideBlocks` / `SlideStepView`)
 */

export type TonoVisual = "blue" | "green" | "orange" | "red" | "purple" | "muted";

export type BalanzaDigitalVisual = {
  kind: "balanza-digital";
  /** Cantidad de fichas incógnita sobre el plato (p. ej. 4 círculos `c`). */
  incognitas: number;
  /** Símbolo de la incógnita (por defecto `x`). */
  letra?: string;
  /** Pesa numérica adicional sobre el plato (opcional, p. ej. `3`). */
  constante?: number;
  /** Si es true, la pesa constante aparece atenuada/retirada para ilustrar la resta. */
  retirarConstante?: boolean;
  /** Lectura en la pantalla digital (p. ej. `"??"`, `"11"`, `"8"`). */
  pantalla: string;
  /** Ecuación o pie opcional bajo la báscula (en LaTeX o texto, p. ej. `"$4c = 8$"`). */
  pie?: string;
};

export type PlatoBalanza = {
  incognitas?: number;
  letra?: string;
  constante?: number;
};

export type BalanzaPlatosVisual = {
  kind: "balanza-platos";
  izquierda: PlatoBalanza;
  derecha: PlatoBalanza;
  pie?: string;
};

export type SaltoRecta = {
  delta: number;
  etiqueta?: string;
  tono?: TonoVisual;
};

export type RectaSaltosVisual = {
  kind: "recta-saltos";
  min: number;
  max: number;
  inicio: number;
  saltos: SaltoRecta[];
  /** Oculta el número de llegada con `?` cuando el alumno debe deducirlo. */
  ocultarFinal?: boolean;
  pie?: string;
};

export type ParteBarraProporcion = {
  /** Peso relativo de la parte (p. ej. 30 y 70, o 1, 1, 1). */
  peso: number;
  etiqueta: string;
  subtitulo?: string;
  tono?: TonoVisual;
};

export type BarraProporcionVisual = {
  kind: "barra-proporcion";
  /** Etiqueta de la llave superior con el total (p. ej. `"100 % = 80 €"` o `"Total: 24"`). */
  total: string;
  partes: ParteBarraProporcion[];
  pie?: string;
};

export type MaquinaFuncionVisual = {
  kind: "maquina-funcion";
  entrada: string;
  regla: string;
  salida: string;
  pie?: string;
};

export type ImagenConceptualVisual = {
  kind: "imagen";
  src: string;
  alt: string;
  pie?: string;
  maxWidth?: number;
};

export type PuntoPlano = {
  x: number;
  y: number;
  etiqueta?: string;
  tono?: TonoVisual;
  interrogacion?: boolean;
};

export type PlanoCoordenadasVisual = {
  kind: "plano-coordenadas";
  /** Rango de los ejes (por defecto -4..4). */
  minX?: number;
  maxX?: number;
  minY?: number;
  maxY?: number;
  puntos: PuntoPlano[];
  /** Recta opcional `y = m*x + n` dibujada sobre el plano. */
  recta?: { m: number; n: number; tono?: TonoVisual; etiqueta?: string };
  /** Si es true, dibuja líneas guía discontinuas desde los puntos hasta los ejes. */
  guias?: boolean;
  pie?: string;
};

export type AnguloVisual = {
  kind: "angulo-visual";
  /** Modalidad geométrica: triángulo con sus 3 ángulos o par suplementario sobre una recta. */
  modo: "triangulo" | "suplementarios" | "complementarios";
  /** Etiquetas de los ángulos (3 para triángulo, 2 para suplementarios/complementarios). Usa `"?"` para la incógnita. */
  etiquetas: string[];
  /** Ángulo de apertura del rayo interior en grados (solo suplementarios/complementarios). */
  angulo?: number;
  pie?: string;
};

export type UrnaGrupo = {
  cantidad: number;
  color: TonoVisual;
  nombre: string;
};

export type UrnaProbabilidadVisual = {
  kind: "urna-probabilidad";
  grupos: UrnaGrupo[];
  pie?: string;
};

export type ConceptualVisualSpec =
  | BalanzaDigitalVisual
  | BalanzaPlatosVisual
  | RectaSaltosVisual
  | BarraProporcionVisual
  | MaquinaFuncionVisual
  | PlanoCoordenadasVisual
  | AnguloVisual
  | UrnaProbabilidadVisual
  | ImagenConceptualVisual;
