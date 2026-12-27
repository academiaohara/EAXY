import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 6 (MRP), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

export const M01_DOUBTS: Pages = [
  [
    {
      id: "por-que-no-prever",
      label: "¿Por qué no se prevé también la demanda de los componentes?",
      message: "Porque se puede calcular exacta: si se sabe cuántos productos se van a hacer y cuándo, se sabe cuántos componentes hacen falta.",
    },
    {
      id: "nivel-cero",
      label: "¿Qué artículos son de nivel 0?",
      message: "Los productos finales, los que tienen MPS. Lo que llevan directamente es nivel 1, y así hacia abajo.",
    },
  ],
  [
    {
      id: "mismo-periodo",
      label: "¿Por qué la bruta del hijo cae en el periodo del lanzamiento del padre?",
      message: "Porque cuando se empieza a fabricar el padre, sus componentes tienen que estar ya disponibles.",
    },
    {
      id: "mps-o-lp",
      label: "¿Se multiplica el MPS del padre o sus lanzamientos?",
      message: "Los lanzamientos: ya incluyen sus existencias, su stock de seguridad, su lote y su tiempo de suministro.",
    },
  ],
  [
    {
      id: "si-no-nivel-bajo",
      label: "¿Qué pasa si calculo R en el nivel 1?",
      message: "Faltarían las brutas que vienen de S, y habría que rehacer la tabla de R después: se calcula una vez, al final.",
    },
  ],
  [CALC],
];

export const M02_DOUBTS: Pages = [
  [
    {
      id: "pp-frente-rp",
      label: "¿En qué se diferencian PP y RP?",
      message: "PP son pedidos ya lanzados antes de empezar, que llegan seguro. RP son las recepciones que el MRP propone ahora.",
    },
  ],
  [
    {
      id: "por-que-ss",
      label: "¿Por qué se suma el stock de seguridad a las brutas?",
      message: "Porque al final del periodo no se quiere bajar de él: lo que hay que tener es lo que se entrega más la seguridad.",
    },
    {
      id: "ex-tras-pedir",
      label: "¿Por qué las existencias quedan justo en el SS al pedir lote a lote?",
      message: "Porque la neta es exactamente lo que falta para cubrir las brutas y dejar el stock de seguridad.",
    },
  ],
  [
    {
      id: "que-hacer-atrasado",
      label: "¿Qué se hace con un pedido atrasado?",
      message: "Se pide con urgencia (acortando el suministro), se tira del stock de seguridad o se retrasa parte del MPS.",
    },
  ],
  [CALC],
];

export const M03_DOUBTS: Pages = [
  [
    {
      id: "por-que-agrupar",
      label: "¿Cuándo compensa agrupar?",
      message: "Cuando lanzar un pedido cuesta más que guardar lo adelantado hasta que se usa.",
    },
  ],
  [
    {
      id: "redondeo-poq",
      label: "¿Redondeo el POQ hacia arriba o al más cercano?",
      message: "Lo dice el enunciado. Si no lo dice, se indica el criterio usado.",
    },
    {
      id: "delta-ceros",
      label: "¿Los periodos sin neta cuentan para la media?",
      message: "Sí: δ es la neta total dividida entre todos los periodos del horizonte.",
    },
  ],
  [
    {
      id: "epp-significado",
      label: "¿Qué significa el EPP?",
      message: "Son las unidades·periodo de posesión que cuestan lo mismo que un lanzamiento. Mientras se guarde menos, compensa juntar.",
    },
  ],
  [
    {
      id: "sobrante",
      label: "¿Qué pasa con lo que sobra por el lote mínimo?",
      message: "Queda en existencias y reduce las netas siguientes, igual que cualquier sobrante.",
    },
  ],
  [CALC],
  [
    {
      id: "pista-reto",
      label: "¿Por dónde empiezo?",
      message: "Mira cada corte por separado: cortar cuesta un lanzamiento y ahorra guardar todo lo que va detrás en ese lote.",
      detail: ["Una neta grande lejos del inicio del lote suele merecer su propio pedido."],
    },
  ],
];

export const M04_DOUBTS: Pages = [
  [
    {
      id: "lote-padre",
      label: "¿Por qué afecta el lote del padre al hijo?",
      message: "Porque las brutas del hijo salen de los lanzamientos del padre: si el padre agrupa, el hijo recibe una bruta grande.",
    },
  ],
  [
    {
      id: "solo-diferencia",
      label: "¿Hace falta calcular el coste total?",
      message: "No: para comparar basta la diferencia de lanzamientos y de unidades·periodo entre las dos soluciones.",
    },
  ],
  [CALC],
];
