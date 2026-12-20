import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 3 (Planificación agregada), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

const RETO: NotebookDoubt = {
  id: "como-se-cambia",
  label: "¿Cómo cambio la plantilla?",
  message: "Con los botones «+» y «−» del dibujo. Cada pulsación suma o quita un obrero, y el dibujo se rehace al momento.",
};

export const G01_DOUBTS: Pages = [
  [
    {
      id: "por-que-familias",
      label: "¿Por qué familias y no productos?",
      message: "A meses vista no se sabe qué modelo exacto se venderá, pero sí cuánto de la familia. Y la capacidad se decide en bloque: obreros, turnos, horas.",
    },
    {
      id: "horizonte",
      label: "¿Cuánto abarca el plan?",
      message: "Lo normal es de 6 a 18 meses, en periodos de un mes. Se rehace cada mes con la previsión nueva.",
    },
  ],
  [
    {
      id: "cual-palanca",
      label: "¿Qué palanca se usa primero?",
      message: "La más barata para ese caso. Por eso se comparan planes por su coste total.",
    },
    {
      id: "retraso-o-rotura",
      label: "¿Retraso y rotura son lo mismo?",
      message: "No. Con retraso el cliente espera y se le sirve más tarde; con rotura la venta se pierde.",
    },
  ],
  [
    {
      id: "unidad-media",
      label: "¿Y si las familias no usan los mismos recursos?",
      message: "Se pasa todo a la unidad del recurso que limita, normalmente horas. Si hay varios recursos, se comprueba cada uno con la lista de recursos.",
    },
  ],
  [CALC],
];

export const G02_DOUBTS: Pages = [
  [
    {
      id: "por-que-acumulada",
      label: "¿Por qué mirar las acumuladas?",
      message: "Porque el stock es la diferencia entre lo producido y lo vendido hasta ese mes. Si la línea de producción queda por debajo, falta producto.",
    },
    {
      id: "media-falla",
      label: "¿Por qué no basta la media?",
      message: "La media cubre el total del horizonte, pero los meses fuertes pueden llegar antes de haber acumulado stock.",
    },
  ],
  [
    {
      id: "redondeo-arriba",
      label: "¿Por qué se redondea hacia arriba?",
      message: "Con un obrero menos la producción no llega a la demanda de algún mes. Un obrero es entero.",
    },
    {
      id: "stock-final",
      label: "¿Y el stock que sobra al final?",
      message: "Es el precio de nivelar sin roturas: se fabrica antes de lo necesario. Por eso la plantilla mínima sin roturas no es la media.",
    },
  ],
  [
    {
      id: "perseguir-stock",
      label: "¿Por qué hay algo de stock al perseguir?",
      message: "Porque los obreros se redondean hacia arriba y producen algo más de lo pedido.",
    },
  ],
  [CALC],
  [RETO],
];

export const G03_DOUBTS: Pages = [
  [
    {
      id: "coste-stock",
      label: "¿Qué cuenta el coste de mantener stock?",
      message: "El dinero parado, el almacén, los seguros y lo que se estropea. Se aplica al stock de final de cada mes.",
    },
    {
      id: "salario-fijo",
      label: "¿Por qué el salario cuenta en el plan?",
      message: "Porque cambia con la plantilla. Perseguir ahorra salarios en los meses flojos, pero paga contrataciones y despidos.",
    },
  ],
  [
    {
      id: "siempre-gana",
      label: "¿Siempre gana perseguir?",
      message: "No. Si contratar y despedir sale caro y el stock barato, gana nivelar. Depende de los costes.",
    },
  ],
  [CALC],
  [
    RETO,
    {
      id: "pista-mixto",
      label: "¿Por dónde empiezo?",
      message: "Parte de lo que pide cada mes y busca no despedir ni contratar más de lo necesario. Un poco de stock antes del pico evita contratar.",
    },
  ],
];

export const G04_DOUBTS: Pages = [
  [
    {
      id: "que-es-what-if",
      label: "¿Qué significa what-if?",
      message: "«¿Qué pasa si…?»: se fija una regla, se calcula su plan y su coste, y se repite con otras reglas para compararlas.",
    },
  ],
  [
    {
      id: "a-real",
      label: "¿Por qué resta el stock del mes anterior?",
      message: "Lo que se fabricó para stock ya está hecho: ese mes solo hace falta fabricar el resto.",
    },
    {
      id: "redondeo",
      label: "¿Por qué dos decimales?",
      message: "Es lo habitual en una hoja de cálculo; el resultado puede cambiar un poco si se redondea distinto.",
    },
  ],
  [
    {
      id: "sin-servir",
      label: "¿Qué pasa con lo que no se sirve?",
      message: "Se pierde la venta y se paga un coste por unidad no servida.",
    },
  ],
  [CALC],
];

export const G05_DOUBTS: Pages = [
  [
    {
      id: "familia-fuera",
      label: "¿Y una familia subcontratada?",
      message: "Cuenta en el mix pero no consume recursos propios: su consumo es 0.",
    },
  ],
  [
    {
      id: "cuanto-exceso",
      label: "¿Cuánto exceso se puede aceptar?",
      message: "Un exceso pequeño suele absorberse con horas extra o algo de flexibilidad. Si es grande, hay que cambiar el plan o el recurso.",
    },
  ],
  [CALC],
];

export const G06_DOUBTS: Pages = [
  [
    {
      id: "intermedias",
      label: "¿Qué es una variable intermedia?",
      message: "La que se calcula de otras con una igualdad, como el inventario o la plantilla total. Las de decisión son las que se eligen.",
    },
  ],
  [
    {
      id: "por-que-igualdad",
      label: "¿Por qué los balances son igualdades?",
      message: "Porque nada aparece ni desaparece: lo que hay al final es lo que había más lo que entra menos lo que sale.",
    },
  ],
  [
    {
      id: "enteras",
      label: "¿Los obreros no tienen que ser enteros?",
      message: "En un plan agregado se suele aceptar un número no entero: equivale a contratar a alguien parte del mes.",
    },
  ],
  [CALC],
];

export const G07_DOUBTS: Pages = [
  [
    {
      id: "tentativo",
      label: "¿Por qué tentativo?",
      message: "Porque se hace con una previsión que falla y con recursos que cambian. Se revisa cada cierto tiempo y solo la parte más cercana se da por firme.",
    },
    {
      id: "todas-planifican",
      label: "¿Toda empresa planifica así?",
      message: "Todas planifican de algún modo, aunque sea de cabeza. El sistema jerárquico ordena esas decisiones para que no se contradigan.",
    },
  ],
  [
    {
      id: "cual-elegir",
      label: "¿Cómo se elige la estrategia?",
      message: "Por lo que acepta esperar el cliente y lo que cuesta guardar el producto. Si es caro de almacenar y el cliente espera, a pedido; si no, contra stock.",
    },
    {
      id: "backlog-grande",
      label: "¿Es mala una cartera de pedidos grande?",
      message: "Mucha cartera alarga la espera y empeora el servicio; muy poca deja recursos parados. Se busca un nivel intermedio.",
    },
  ],
  [
    {
      id: "rrp-rccp-crp",
      label: "¿Qué diferencia RRP, RCCP y CRP?",
      message: "El detalle: RRP mira recursos globales con el plan agregado; RCCP, los centros críticos con el plan maestro; CRP, todos los centros con las órdenes del MRP.",
    },
    {
      id: "por-que-revisar",
      label: "¿Por qué abajo se revisa tan a menudo?",
      message: "Porque el taller vive de lo que pasa cada día: averías, faltas de material, pedidos urgentes. Arriba esos cambios se compensan.",
    },
  ],
  [
    {
      id: "familia-criterio",
      label: "¿Qué artículos forman una familia?",
      message: "Los que comparten proceso y preparación: cambiar de uno a otro de la misma familia apenas cuesta, y de una familia a otra sí.",
    },
    {
      id: "error-agregado",
      label: "¿Por qué se equivoca menos la familia?",
      message: "Porque lo que un artículo vende de más otro lo vende de menos. Al sumar, esos errores se compensan en parte.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia-reparto",
      label: "¿Cómo cambio el reparto?",
      message: "Con los botones «+» y «−» debajo de cada barra. Cada pulsación suma o quita 20 unidades a ese artículo.",
    },
    {
      id: "pista-proporcion",
      label: "¿Qué proporción toca?",
      message: "Divide el plan de la familia entre su previsión: es la parte de la previsión que se puede cubrir, la misma para todos los artículos.",
    },
  ],
];
