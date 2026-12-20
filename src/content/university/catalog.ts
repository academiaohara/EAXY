/**
 * Catálogo de illi university. Cada asignatura tiene sus temas y cada tema sus lecciones,
 * que se abren en formato libreta (clave de `notebook/registry.ts`).
 * Temario y criterios de Máquinas Eléctricas: `docs/university/maquinas-electricas-temario.md`.
 */

import type { NotebookKey } from "@/components/lesson/notebook/registry";

export type UniversityLesson = {
  slug: string;
  title: string;
  summary: string;
  notebook: NotebookKey;
};

export type UniversityTopic = {
  slug: string;
  number: number;
  title: string;
  /** Parcial en el que entra, si la asignatura tiene parciales. */
  term?: 1 | 2;
  summary: string;
  lessons: UniversityLesson[];
  /** Número de ejercicios resueltos del tema (cuaderno en `notebook/ejercicios/uni-me/`), si los tiene. */
  exercises?: number;
};

/**
 * Cómo se examina la teoría de la asignatura; cada una a su manera:
 * - `test`: preguntas tipo test por tema y simulacro (banco en `content/university/tests/`).
 * - `desarrollo`: preguntas teóricas de examen para contestar por escrito (aún sin sección propia).
 * - `ninguna`: el examen es solo de problemas; no hay sección de teoría aparte.
 */
export type UniversityTheoryExam = "test" | "desarrollo" | "ninguna";

export type UniversitySubject = {
  slug: string;
  title: string;
  /** Curso de la carrera (o del máster, si `master`). */
  year: number;
  /** Asignatura de máster: el curso se cuenta dentro del máster. */
  master?: boolean;
  description: string;
  /** Formato de las preguntas de teoría del examen: decide si hay test por tema y simulacro. */
  theoryExam: UniversityTheoryExam;
  topics: UniversityTopic[];
};

export const UNIVERSITY_SUBJECTS: UniversitySubject[] = [
  {
    slug: "calculo",
    title: "Cálculo",
    year: 1,
    theoryExam: "test",
    description:
      "Funciones de una variable, límites, derivadas y Taylor; la integral; sucesiones y series; y funciones de varias variables.",
    topics: [
      {
        slug: "tema-1",
        number: 1,
        title: "Funciones de una variable",
        term: 1,
        summary: "Números reales, funciones elementales, límites, continuidad, derivadas, Taylor y estudio de funciones.",
        exercises: 17,
        lessons: [
          { slug: "numeros-reales", title: "Números reales, entornos e inducción", summary: "Valor absoluto, entornos, puntos de un conjunto e inducción.", notebook: "cal1-01" },
          { slug: "funciones-inversa", title: "Funciones: dominio, simetría e inversa", summary: "Dominio e imagen, par e impar, inyectiva e inversa.", notebook: "cal1-02" },
          { slug: "funciones-elementales", title: "Funciones elementales", summary: "Exponencial y logaritmo, arcoseno, arcocoseno, arcotangente e hiperbólicas.", notebook: "cal1-03" },
          { slug: "limite-epsilon-delta", title: "El límite: definición ε–δ", summary: "La definición, límites laterales e infinitos.", notebook: "cal1-04" },
          { slug: "infinitesimos", title: "Cálculo de límites: indeterminaciones e infinitésimos", summary: "Indeterminaciones, infinitésimos equivalentes y límites 1^∞.", notebook: "cal1-05" },
          { slug: "continuidad", title: "Continuidad: Bolzano y Weierstrass", summary: "Tipos de discontinuidad, raíces con Bolzano y extremos con Weierstrass.", notebook: "cal1-06" },
          { slug: "derivada", title: "La derivada: definición y derivabilidad", summary: "Secante y tangente, derivadas laterales y funciones a trozos.", notebook: "cal1-07" },
          { slug: "reglas-derivacion", title: "Reglas de derivación, inversa y diferencial", summary: "Regla de la cadena, derivada de la inversa y diferencial.", notebook: "cal1-08" },
          { slug: "valor-medio", title: "Teoremas del valor medio y L'Hôpital", summary: "Rolle, Lagrange y la regla de L'Hôpital.", notebook: "cal1-09" },
          { slug: "taylor", title: "Fórmula de Taylor", summary: "Polinomio de Taylor, resto de Lagrange y desarrollos de MacLaurin.", notebook: "cal1-10" },
          { slug: "extremos-optimizacion", title: "Monotonía, extremos y optimización", summary: "Signo de f′, criterios de extremos, extremos absolutos y problemas de optimización.", notebook: "cal1-11" },
          { slug: "representacion", title: "Concavidad, asíntotas y representación", summary: "Curvatura, inflexión, asíntotas y estudio completo de una función.", notebook: "cal1-12" },
        ],
      },
      {
        slug: "tema-2",
        number: 2,
        title: "La integral",
        term: 1,
        summary: "Primitivas y técnicas de integración, integral de Riemann, teorema fundamental, impropias, áreas y volúmenes.",
        exercises: 20,
        lessons: [
          { slug: "primitivas", title: "Primitivas e integral indefinida", summary: "Primitiva, la familia + c, linealidad e inmediatas.", notebook: "cal2-01" },
          { slug: "cambio-variable", title: "Cambio de variable", summary: "La cadena al revés y el cambio de los límites.", notebook: "cal2-02" },
          { slug: "partes-trigonometricas", title: "Por partes y trigonométricas", summary: "Integración por partes, integrales cíclicas y potencias de seno y coseno.", notebook: "cal2-03" },
          { slug: "racionales", title: "Integrales racionales", summary: "División y fracciones simples: raíces simples, múltiples y complejas.", notebook: "cal2-04" },
          { slug: "riemann", title: "La integral de Riemann", summary: "Particiones, sumas superior e inferior y funciones integrables.", notebook: "cal2-05" },
          { slug: "propiedades-promedio", title: "Propiedades y valor promedio", summary: "Linealidad, aditividad, signo y teorema del valor promedio.", notebook: "cal2-06" },
          { slug: "teorema-fundamental", title: "Teorema fundamental y Barrow", summary: "Función integral, su derivada y la regla de Barrow.", notebook: "cal2-07" },
          { slug: "impropias-primera", title: "Impropias de primera especie", summary: "Integrales hasta el infinito, carácter y criterio de comparación.", notebook: "cal2-08" },
          { slug: "impropias-segunda", title: "Impropias de segunda especie; Gamma y Beta", summary: "Funciones no acotadas, criterio cerca del punto y funciones Γ y B.", notebook: "cal2-09" },
          { slug: "areas", title: "Áreas de regiones planas", summary: "Área bajo una curva, entre dos curvas y regiones no acotadas.", notebook: "cal2-10" },
          { slug: "volumenes", title: "Volúmenes de revolución", summary: "Discos alrededor de OX y tubos alrededor de OY.", notebook: "cal2-11" },
        ],
      },
      {
        slug: "tema-3",
        number: 3,
        title: "Sucesiones y series",
        term: 2,
        summary: "Límites de sucesiones, series numéricas y sus criterios, series alternadas, series de potencias y de Taylor.",
        exercises: 20,
        lessons: [
          { slug: "sucesiones-limite", title: "Sucesiones y límite", summary: "Término general, límite con ε y sucesiones convergentes, divergentes y oscilantes.", notebook: "cal3-01" },
          { slug: "monotonas-acotadas", title: "Monótonas y acotadas", summary: "Cotas, monotonía y sucesiones recurrentes.", notebook: "cal3-02" },
          { slug: "limites-sucesiones", title: "Cálculo de límites de sucesiones", summary: "Paso a funciones, 1 elevado a infinito, infinitésimos y criterio de Stolz.", notebook: "cal3-03" },
          { slug: "series-geometricas", title: "Series y series geométricas", summary: "Sumas parciales, condición necesaria, geométricas y telescópicas.", notebook: "cal3-04" },
          { slug: "terminos-positivos", title: "Series de términos positivos", summary: "Criterio de la integral, armónica generalizada y comparación.", notebook: "cal3-05" },
          { slug: "cociente-raiz", title: "Criterios del cociente y de la raíz", summary: "Cuándo usar cada uno y qué hacer si el límite es 1.", notebook: "cal3-06" },
          { slug: "alternadas", title: "Convergencia absoluta y series alternadas", summary: "Convergencia absoluta, criterio de Leibniz y cota del error.", notebook: "cal3-07" },
          { slug: "series-potencias", title: "Series de potencias", summary: "Radio e intervalo de convergencia y estudio de los extremos.", notebook: "cal3-08" },
          { slug: "series-taylor", title: "Series de Taylor", summary: "Derivar e integrar término a término y desarrollos en serie.", notebook: "cal3-09" },
        ],
      },
      {
        slug: "tema-4",
        number: 4,
        title: "Funciones de varias variables",
        term: 2,
        summary: "Límites, derivadas parciales, gradiente y plano tangente, regla de la cadena y extremos libres y condicionados.",
        exercises: 20,
        lessons: [
          { slug: "funciones-dos-variables", title: "Funciones de dos variables", summary: "Dominio, gráfica como superficie y curvas de nivel.", notebook: "cal4-01" },
          { slug: "limites-dobles", title: "Límites y continuidad", summary: "Límite doble, límites por trayectorias, coordenadas polares y continuidad.", notebook: "cal4-02" },
          { slug: "derivadas-parciales", title: "Derivadas parciales", summary: "Derivar respecto de una variable con la otra fija; cortes de la superficie.", notebook: "cal4-03" },
          { slug: "plano-tangente", title: "Diferenciabilidad y plano tangente", summary: "Diferencial, condición suficiente y plano tangente.", notebook: "cal4-04" },
          { slug: "gradiente", title: "Gradiente y derivada direccional", summary: "Derivada en una dirección, gradiente y dirección de máxima subida.", notebook: "cal4-05" },
          { slug: "derivadas-segundas", title: "Derivadas segundas y hessiana", summary: "Derivadas cruzadas, teorema de Schwarz y matriz hessiana.", notebook: "cal4-06" },
          { slug: "regla-cadena", title: "Regla de la cadena y derivada implícita", summary: "Jacobianas, composición de funciones y teorema de la función implícita.", notebook: "cal4-07" },
          { slug: "extremos-relativos", title: "Extremos relativos", summary: "Puntos críticos, criterio del hessiano y puntos de silla.", notebook: "cal4-08" },
          { slug: "extremos-absolutos", title: "Extremos absolutos", summary: "Weierstrass: puntos críticos del interior y estudio del borde.", notebook: "cal4-09" },
          { slug: "lagrange", title: "Extremos condicionados", summary: "Multiplicadores de Lagrange y tangencia entre curvas de nivel y restricción.", notebook: "cal4-10" },
        ],
      },
    ],
  },
  {
    slug: "maquinas-electricas",
    title: "Máquinas Eléctricas",
    year: 3,
    theoryExam: "test",
    description:
      "Transformadores, máquina síncrona y máquina de inducción: de los ensayos y el circuito equivalente a los generadores eólicos y los variadores de frecuencia.",
    topics: [
      {
        slug: "tema-1",
        number: 1,
        title: "Transformadores",
        term: 1,
        summary: "Monofásicos y trifásicos: ensayos, caída de tensión, tomas, rendimiento, paralelo, por unidad y grupos de conexión.",
        exercises: 23,
        lessons: [
          { slug: "flujo-tension-espiras", title: "Flujo, tensión y espiras", summary: "Φ = U/(4,44·f·N), saturación y tomas del primario.", notebook: "me1-01" },
          { slug: "circuito-equivalente-ensayos", title: "Circuito equivalente y ensayos", summary: "Ramas de vacío y serie; ensayos de vacío y cortocircuito, también no normalizados.", notebook: "me1-02" },
          { slug: "caida-tension-ferranti", title: "Caída de tensión y efecto Ferranti", summary: "Triángulo de Kapp con carga inductiva y capacitiva.", notebook: "me1-03" },
          { slug: "tomas-regulacion", title: "Tomas de regulación", summary: "Elegir la toma para una tensión y corriente con otra toma.", notebook: "me1-04" },
          { slug: "rendimiento", title: "Rendimiento", summary: "Pérdidas fijas y variables, potencias absorbidas y rendimiento máximo.", notebook: "me1-05" },
          { slug: "trifasicos-cortocircuito", title: "Trifásicos: conexiones y cortocircuito", summary: "Estrella y triángulo, Dyn y corriente por bobina en un cortocircuito en bornes.", notebook: "me1-06" },
          { slug: "transformadores-paralelo", title: "Transformadores en paralelo", summary: "Condiciones de acoplamiento, reparto de carga y potencia máxima.", notebook: "me1-07" },
          { slug: "valores-por-unidad", title: "Valores por unidad", summary: "Bases por zonas, cambio de base y cortocircuito en una red con varios transformadores.", notebook: "me1-08" },
          { slug: "calentamiento", title: "Calentamiento", summary: "Clase térmica, ambiente, altitud y sobrecargas cortas.", notebook: "me1-09" },
          { slug: "grupos-conexion", title: "Grupos de conexión y otros transformadores", summary: "Índice horario, Dyn y zigzag, banco en V y autotransformador.", notebook: "me1-10" },
        ],
      },
      { slug: "tema-2", number: 2, title: "Generadores I", term: 1, summary: "Generador síncrono conectado a la red: P, Q, Eo y δ.",
        lessons: [
          { slug: "maquina-sincrona", title: "La máquina síncrona", summary: "Rotor, excitación, polos y velocidad de sincronismo.", notebook: "me2-01" },
          { slug: "circuito-diagrama-fasorial", title: "Circuito equivalente y diagrama fasorial", summary: "E₀ detrás de la reactancia síncrona y el ángulo de carga.", notebook: "me2-02" },
          { slug: "potencia-activa-reactiva", title: "Potencia activa y reactiva", summary: "La turbina fija P, la excitación fija Q.", notebook: "me2-03" },
          { slug: "transformador-linea", title: "Generador, transformador y línea", summary: "Reactancias en serie, tensión y reactiva en bornes.", notebook: "me2-04" },
          { slug: "motor-estabilidad", title: "Motor y límite de estabilidad", summary: "Curva P–δ, funcionamiento como motor y excitación mínima.", notebook: "me2-05" },
          { slug: "construccion-ensayos", title: "Construcción y ensayos de la síncrona", summary: "Macizo o de chapa, forma de onda, amortiguador, vacío, cortocircuito y Potier.", notebook: "me2-06" },
        ],
        exercises: 10,
      },
      { slug: "tema-3", number: 3, title: "Motores I", term: 1, summary: "Motor de inducción de jaula conectado a la red.",
        lessons: [
          { slug: "campo-giratorio", title: "Campo giratorio y deslizamiento", summary: "n₁ = 60f/p, deslizamiento y frecuencia del rotor.", notebook: "me3-01" },
          { slug: "circuito-equivalente-par", title: "Circuito equivalente y par", summary: "Thévenin, curva par–velocidad y arranque directo.", notebook: "me3-02" },
          { slug: "balance-potencias", title: "Balance de potencias", summary: "Pérdidas, s·Pa en la jaula, rendimiento y placa.", notebook: "me3-03" },
          { slug: "caracteristica-lineal", title: "Característica lineal y tensión", summary: "M ∝ s cerca del sincronismo y M ∝ U².", notebook: "me3-04" },
          { slug: "estrella-triangulo", title: "Estrella, triángulo y arranque", summary: "Tensión por bobina, arranque Y–Δ, 50/60 Hz y entrehierro.", notebook: "me3-05" },
          { slug: "construccion-placa", title: "Construcción y placa del motor", summary: "Jaula o rotor bobinado, deslizamiento y rendimiento, entrehierro, IP, refrigeración y tamaño.", notebook: "me3-06" },
        ],
        exercises: 15,
      },
      { slug: "tema-4", number: 4, title: "Generadores II", term: 2, summary: "Límites del generador síncrono, redes débiles y generadores eólicos SCIG y DFIG.",
        lessons: [
          { slug: "diagrama-capacidad", title: "Diagrama de capacidad", summary: "Límites del inducido y del inductor; Q máxima para cada P.", notebook: "me4-01" },
          { slug: "potencia-factor-nominales", title: "Potencia y factor de potencia nominales", summary: "Elegir la placa y el regulador de tensión.", notebook: "me4-02" },
          { slug: "perder-una-linea", title: "Perder una línea y redes débiles", summary: "Estabilidad estática al abrir una línea; red aislada o débil.", notebook: "me4-03" },
          { slug: "generador-jaula", title: "Generador de inducción de jaula", summary: "SCIG eólico: deslizamiento negativo y reactiva de la red.", notebook: "me4-04" },
          { slug: "doblemente-alimentado", title: "Generador doblemente alimentado", summary: "DFIG: potencia, frecuencia y tensión del convertidor del rotor.", notebook: "me4-05" },
          { slug: "turbina-eolica", title: "Turbina eólica", summary: "P ∝ v³, coeficiente de potencia, velocidad específica y multiplicadora.", notebook: "me4-06" },
        ],
        exercises: 16,
      },
      { slug: "tema-5", number: 5, title: "Motores II", term: 2, summary: "Variador U/f, motor síncrono y grupos motor-generador.",
        lessons: [
          { slug: "variador-uf", title: "Variador U/f", summary: "Flujo constante, rectas paralelas, arranque y frenado.", notebook: "me5-01" },
          { slug: "variador-conexion-ventiladores", title: "Variador, conexión y ventiladores", summary: "Estrella o triángulo hasta 87 Hz y cargas de par cuadrático.", notebook: "me5-02" },
          { slug: "motor-sincrono", title: "Motor síncrono", summary: "P, δ y Q en la red; curvas en V.", notebook: "me5-03" },
          { slug: "corregir-factor-potencia", title: "Corregir el factor de potencia", summary: "Motor síncrono sobreexcitado y condensador síncrono.", notebook: "me5-04" },
          { slug: "grupo-motor-generador", title: "Grupo motor–generador", summary: "Motor con variador que mueve un generador síncrono en red.", notebook: "me5-05" },
          { slug: "control-vectorial", title: "Control vectorial", summary: "Ejes d–q: flujo con Id y par con Iq; máximo par por amperio.", notebook: "me5-06" },
          { slug: "universal-dahlander", title: "Otros motores: universal y Dahlander", summary: "Motor de colector para CA y CC; dos velocidades cambiando los polos.", notebook: "me5-07" },
        ],
        exercises: 10,
      },
    ],
  },
  {
    slug: "planificacion-produccion",
    title: "Planificación y Control de la Producción",
    year: 1,
    master: true,
    theoryExam: "ninguna",
    description:
      "Los modelos lineales con los que se optimiza cada decisión, y de ahí a la previsión de la demanda, el plan agregado, el plan maestro, la capacidad, el MRP y la secuenciación.",
    topics: [
      {
        slug: "tema-1",
        number: 1,
        title: "Modelos lineales",
        summary: "Formular, resolver e interpretar modelos de optimización: binarias, disyunciones, multiobjetivo y programación por metas.",
        exercises: 16,
        lessons: [
          { slug: "formular-modelo", title: "Formular un modelo lineal", summary: "Variables de decisión, función objetivo y restricciones; forma explícita e implícita.", notebook: "pcp7-01" },
          { slug: "resolucion-grafica", title: "Resolución gráfica y precio sombra", summary: "Región factible, curvas de nivel, casos especiales y precio sombra.", notebook: "pcp7-02" },
          { slug: "modelos-clasicos", title: "Modelos clásicos", summary: "Mochila, asignación, transporte, cobertura y corte de piezas.", notebook: "pcp7-03" },
          { slug: "variables-binarias", title: "Variables binarias", summary: "Costes fijos, lotes mínimos, valor absoluto, mínimo del máximo y productos.", notebook: "pcp7-04" },
          { slug: "disyuncion-logica", title: "Disyunción de restricciones y lógica", summary: "Una u otra, k de N, si… entonces… y secuenciar en una máquina.", notebook: "pcp7-05" },
          { slug: "variables-libres-tramos", title: "Variables libres y funciones por tramos", summary: "x = x⁺ − x⁻; rectas por tramos con una binaria cada uno.", notebook: "pcp7-09" },
          { slug: "multiobjetivo-pareto", title: "Multiobjetivo y Pareto", summary: "Dominancia, frontera eficiente y óptimos débiles.", notebook: "pcp7-06" },
          { slug: "programacion-metas", title: "Programación por metas", summary: "Restricciones blandas, desviaciones, pesos y normalización.", notebook: "pcp7-07" },
          { slug: "resolver-solver", title: "Resolver con un solver", summary: "Leer la salida: holguras, precios sombra y costes reducidos; un modelo en GMPL.", notebook: "pcp7-08" },
        ],
      },
      {
        slug: "tema-2",
        number: 2,
        title: "Previsión de la demanda",
        summary: "Series temporales, alisado con tendencia y temporada, regresión, modelos causales y medida del error.",
        exercises: 4,
        lessons: [
          { slug: "series-temporales", title: "Series temporales y previsión", summary: "Para qué se prevé; tendencia, estacionalidad y ruido.", notebook: "pcp1-01" },
          { slug: "alisado-exponencial", title: "Media móvil y alisado exponencial", summary: "Previsión ingenua, media de n periodos y el papel de α.", notebook: "pcp1-02" },
          { slug: "error-prevision", title: "Medir el error de la previsión", summary: "DMA, ECM, MAPE, señal de seguimiento y U de Theil.", notebook: "pcp1-03" },
          { slug: "holt-winters", title: "Alisado con tendencia y estacionalidad", summary: "Holt y Winters: nivel, tendencia e índice de temporada; intervalo de la previsión.", notebook: "pcp1-06" },
          { slug: "regresion-estacional", title: "Regresión con tendencia y estacionalidad", summary: "Recta de mínimos cuadrados y variables de temporada.", notebook: "pcp1-04" },
          { slug: "modelos-causales", title: "Modelos causales y validación", summary: "Regresores que mueven la demanda; residuos, Durbin-Watson y multicolinealidad.", notebook: "pcp1-07" },
          { slug: "box-cox", title: "Transformar la serie: Box-Cox", summary: "Potencias y logaritmos; deshacer el cambio; coeficientes en %.", notebook: "pcp1-05" },
        ],
      },
      {
        slug: "tema-3",
        number: 3,
        title: "Planificación agregada",
        summary: "Producción nivelada o persecución de la demanda; plantilla, stock y retrasos.",
        exercises: 4,
        lessons: [
          { slug: "sistemas-jerarquicos", title: "Sistemas jerárquicos de planificación", summary: "De contra stock a diseño a pedido; niveles del plan y desagregación.", notebook: "pcp2-07" },
          { slug: "plan-agregado", title: "Qué es el plan agregado", summary: "Familias, meses y las palancas para cuadrar capacidad y demanda.", notebook: "pcp2-01" },
          { slug: "nivelar-perseguir", title: "Nivelar o perseguir la demanda", summary: "Plantilla fija sin roturas y plantilla que sigue a la demanda.", notebook: "pcp2-02" },
          { slug: "coste-plan", title: "El coste de un plan", summary: "Salarios, contratar, despedir y stock; el plan mixto.", notebook: "pcp2-03" },
          { slug: "metodo-tabular", title: "Método tabular (what-if)", summary: "Una regla para cuando faltan o sobran obreros y su coste.", notebook: "pcp2-04" },
          { slug: "lista-recursos", title: "Viabilidad: lista de recursos", summary: "Unidad media con el mix y carga frente a lo disponible.", notebook: "pcp2-05" },
          { slug: "modelo-lineal", title: "El plan como modelo lineal", summary: "Variables, balances de plantilla e inventario, topes y costes.", notebook: "pcp2-06" },
        ],
      },
      {
        slug: "tema-4",
        number: 4,
        title: "Plan maestro (MPS) y ATP",
        summary: "Qué fabricar de cada producto final y cuánto queda disponible para prometer.",
        exercises: 5,
        lessons: [
          { slug: "programa-maestro", title: "El programa maestro", summary: "Inventario proyectado, lotes y MPS que nunca deja faltar.", notebook: "pcp3-01" },
          { slug: "pedidos-firme-dtf", title: "Pedidos en firme y DTF", summary: "Demanda del MPS con pedidos y previsión, y la barrera de demanda.", notebook: "pcp3-02" },
          { slug: "atp", title: "Disponible para prometer (ATP)", summary: "Lo que se puede prometer y cómo se corrige un ATP negativo.", notebook: "pcp3-03" },
          { slug: "mps-dos-niveles", title: "MPS de dos niveles", summary: "Partes comunes y opciones en montaje a pedido.", notebook: "pcp3-04" },
          { slug: "cartera-pedidos", title: "MPS contra pedido: la cartera", summary: "Cartera de pedidos, nivelar y perseguir la demanda.", notebook: "pcp3-05" },
        ],
      },
      {
        slug: "tema-5",
        number: 5,
        title: "Capacidad",
        summary: "Comprobar si el plan cabe en las máquinas: listas de capacidad y RCCP.",
        exercises: 6,
        lessons: [
          { slug: "capacidad-carga", title: "Capacidad y carga", summary: "Capacidad disponible, requerida y carga; horas estándar y C = T · U · E.", notebook: "pcp5-01" },
          { slug: "cpof", title: "CPOF", summary: "Carga total del taller repartida con el histórico de cada centro.", notebook: "pcp5-02" },
          { slug: "bill-of-labor", title: "Bill of Labor", summary: "Tiempo por unidad con preparación y suma por la lista de materiales.", notebook: "pcp5-03" },
          { slug: "listas-capacidad", title: "Listas de capacidad", summary: "Carga = BoLᵀ × MPS, gráfico por centro y qué hacer si no cabe.", notebook: "pcp5-04" },
          { slug: "perfiles-recursos-crp", title: "Perfiles de recursos y CRP", summary: "Desfase de la carga, comparación de métodos y carga infinita o finita.", notebook: "pcp5-05" },
        ],
      },
      {
        slug: "tema-6",
        number: 6,
        title: "MRP",
        summary: "Lista de materiales, necesidades netas, lotes y plazos de los componentes.",
        exercises: 5,
        lessons: [
          { slug: "lista-materiales-explosion", title: "Lista de materiales y explosión", summary: "Demanda dependiente, niveles de la BOM y código de nivel más bajo.", notebook: "pcp4-01" },
          { slug: "tabla-mrp", title: "La tabla del MRP", summary: "Brutas, pendientes, netas, recepciones, lanzamientos y existencias.", notebook: "pcp4-02" },
          { slug: "tipos-lote", title: "Tipos de lote", summary: "Lote a lote, POQ, partes-período, lote mínimo y múltiplos.", notebook: "pcp4-03" },
          { slug: "mrp-varios-niveles", title: "MRP en varios niveles", summary: "Tablas en cascada y coste de juntar pedidos.", notebook: "pcp4-04" },
        ],
      },
      {
        slug: "tema-7",
        number: 7,
        title: "Secuenciación de tareas",
        summary: "Reglas de prioridad, Johnson y heurísticas en flow shop y job shop.",
        exercises: 13,
        lessons: [
          { slug: "notacion-medidas", title: "Notación y medidas", summary: "Tipos de taller, Gantt, fin, flujo, retraso y tardanza.", notebook: "pcp6-01" },
          { slug: "reglas-una-maquina", title: "Reglas de prioridad en una máquina", summary: "SPT, WSPT, EDD y Moore-Hodgson: qué regla para qué objetivo.", notebook: "pcp6-02" },
          { slug: "rot-ratio-critico", title: "ROT y ratio crítico", summary: "Lotes contra almacén: días de existencias y ratio crítico.", notebook: "pcp6-03" },
          { slug: "tiempos-preparacion", title: "Tiempos de preparación", summary: "Matriz de preparaciones y algoritmo de Kauffman.", notebook: "pcp6-04" },
          { slug: "regla-johnson", title: "Regla de Johnson", summary: "Flow shop de dos máquinas y de tres con la central dominada.", notebook: "pcp6-05" },
          { slug: "heuristicas-flow-shop", title: "Heurísticas de flow shop", summary: "CDS, Palmer y NEH para m máquinas.", notebook: "pcp6-06" },
          { slug: "job-shop-jackson", title: "Job shop: Jackson", summary: "Dos máquinas con rutas distintas.", notebook: "pcp6-07" },
          { slug: "carga-maquinas", title: "Carga de máquinas", summary: "Gráficos de carga, método de los índices y modelo de asignación.", notebook: "pcp6-08" },
        ],
      },
      {
        slug: "tema-8",
        number: 8,
        title: "Excel y bases de datos",
        summary: "Fórmulas de hoja de cálculo y tablas normalizadas para los datos de la planta.",
        exercises: 7,
        lessons: [
          { slug: "referencias-arrastre", title: "Referencias y arrastre", summary: "Referencias relativas, absolutas y mixtas; nombres de rango.", notebook: "pcp8-01" },
          { slug: "buscar-en-tabla", title: "Buscar en una tabla", summary: "BUSCARV exacta y por tramos; INDICE, COINCIDIR y DESREF.", notebook: "pcp8-02" },
          { slug: "simular-aleatorios", title: "Simular con números aleatorios", summary: "ALEATORIO, tabla de tramos, réplicas e intervalo de la media.", notebook: "pcp8-03" },
          { slug: "texto-control", title: "Texto y dígitos de control", summary: "EXTRAE, VALOR, &, REDONDEAR.MENOS, SI.ERROR y formato condicional.", notebook: "pcp8-04" },
          { slug: "tablas-normalizacion", title: "Tablas y normalización", summary: "Claves primarias y ajenas, relaciones uno a varios y formas normales.", notebook: "pcp8-05" },
          { slug: "consultas-access", title: "Consultas en una base de datos", summary: "Vista Diseño, totales, criterios, comodines y parámetros.", notebook: "pcp8-06" },
        ],
      },
    ],
  },
];

/** «3.º curso» o «1.º de máster». */
export const universityCourseLabel = (s: Pick<UniversitySubject, "year" | "master">) =>
  s.master ? `${s.year}.º de máster` : `${s.year}.º curso`;

/** Orden de los cursos en el catálogo: primero los de grado y después los de máster. */
export const universityCourseOrder = (s: Pick<UniversitySubject, "year" | "master">) => (s.master ? 100 : 0) + s.year;

export const universitySubject = (slug: string) => UNIVERSITY_SUBJECTS.find((s) => s.slug === slug) ?? null;

export function universityLesson(subjectSlug: string, topicSlug: string, lessonSlug: string) {
  const subject = universitySubject(subjectSlug);
  const topic = subject?.topics.find((t) => t.slug === topicSlug);
  const lesson = topic?.lessons.find((l) => l.slug === lessonSlug);
  return subject && topic && lesson ? { subject, topic, lesson } : null;
}

export const universityHref = (subject: string, topic?: string, lesson?: string) =>
  ["/universidad", subject, topic, lesson].filter(Boolean).join("/");

/** Clave del avance de una lección en el navegador (`eaxy-local-progress`): sin empezar, en curso o completada. */
export const universityProgressId = (notebook: NotebookKey) => `university:${notebook}`;
