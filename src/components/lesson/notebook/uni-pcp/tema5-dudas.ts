import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 5 (Capacidad), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

export const C01_DOUBTS: Pages = [
  [
    {
      id: "requerida-frente-carga",
      label: "¿En qué se diferencia la capacidad requerida de la carga?",
      message: "La capacidad requerida es la de un pedido; la carga suma las de todos los pedidos del plan en ese centro y periodo.",
    },
    {
      id: "sobrecarga",
      label: "¿Qué pasa si la carga supera la capacidad?",
      message: "Ese periodo no se puede cumplir así: hay que ganar capacidad (horas extra, turnos, subcontratar) o mover parte del plan.",
    },
  ],
  [
    {
      id: "horas-estandar",
      label: "¿Por qué se usan horas estándar?",
      message: "Porque permiten sumar tiempos de puestos y personas que rinden distinto: todo se mide como lo haría un trabajador normal.",
    },
    {
      id: "u-frente-e",
      label: "¿En qué se diferencian la utilización y la eficiencia?",
      message: "La utilización dice cuánto tiempo trabaja el centro; la eficiencia, cuánto rinde mientras trabaja. Por eso E puede pasar de 1 y U no.",
    },
  ],
  [
    {
      id: "rccp-frente-crp",
      label: "¿En qué se diferencian el RCCP y el CRP?",
      message: "El RCCP comprueba el MPS en los centros clave con datos agregados; el CRP usa las órdenes del MRP y las rutas, centro a centro.",
    },
  ],
  [CALC],
];

export const C02_DOUBTS: Pages = [
  [
    {
      id: "que-es-cpof",
      label: "¿Qué significa CPOF?",
      message: "Capacity Planning using Overall Factors: planificación de capacidad con factores globales, un solo tiempo por unidad para todo el taller.",
    },
    {
      id: "minutos-horas",
      label: "¿Y si el tiempo viene en minutos estándar?",
      message: "Se divide entre 60 para tenerlo en h* por unidad, la misma unidad que la capacidad.",
    },
  ],
  [
    {
      id: "por-que-historico",
      label: "¿Por qué se reparte con el histórico?",
      message: "Porque el CPOF no sabe qué hace cada producto en cada centro: supone que el reparto del pasado se repite.",
    },
    {
      id: "meses-cero",
      label: "¿Qué hago con los meses en que un centro no trabajó?",
      message: "Se suman igual, con su cero: el porcentaje sale de las horas de todo el año.",
    },
  ],
  [
    {
      id: "cuando-falla",
      label: "¿Cuándo da un resultado malo el CPOF?",
      message: "Cuando la mezcla de productos del MPS es muy distinta de la habitual o cuando las piezas se fabrican bastante antes de la entrega.",
    },
  ],
  [CALC],
];

export const C03_DOUBTS: Pages = [
  [
    {
      id: "lote-grande",
      label: "¿Por qué baja el tiempo por unidad con lotes grandes?",
      message: "La preparación se paga una vez por lote: repartida entre más piezas, a cada una le toca menos.",
    },
    {
      id: "lote-de-quien",
      label: "¿Qué lote uso para cada componente?",
      message: "El lote de fabricación de ese componente, no el del producto final.",
    },
  ],
  [
    {
      id: "multiplicidad",
      label: "¿Por qué se multiplica el tiempo del componente?",
      message: "Porque cada producto lleva varias unidades de ese componente, y cada una gasta su tiempo.",
    },
    {
      id: "dos-veces",
      label: "¿Y si un componente pasa dos veces por el mismo centro?",
      message: "Se suman sus dos tiempos por unidad en ese centro antes de multiplicar.",
    },
  ],
  [CALC],
];

export const C04_DOUBTS: Pages = [
  [
    {
      id: "por-que-traspuesta",
      label: "¿Por qué se usa la traspuesta de la BoL?",
      message: "La BoL tiene productos en filas; para multiplicar por el MPS, que tiene productos en filas, los productos de la BoL deben ir en columnas.",
    },
    {
      id: "listas-frente-cpof",
      label: "¿Qué mejora sobre el CPOF?",
      message: "Cada producto carga sus propios tiempos en cada centro, así que un cambio de mezcla se nota.",
    },
  ],
  [
    {
      id: "horas-dia",
      label: "¿Cómo paso la carga a horas por día?",
      message: "Se divide la carga del periodo entre sus días de trabajo y, si está en minutos, entre 60.",
    },
  ],
  [
    {
      id: "adelantar-coste",
      label: "¿Adelantar producción tiene coste?",
      message: "Sí: lo adelantado se guarda en inventario hasta su entrega. Por eso solo se adelanta lo necesario.",
    },
  ],
  [CALC],
  [
    {
      id: "pista-reto",
      label: "¿Por dónde empiezo?",
      message: "Por la semana 3, que es donde se pasan los dos centros. Mira qué producto carga más cada centro antes de adelantarlo.",
      detail: ["Si al adelantar se pasa la semana 2, adelanta también algo de la semana 2 a la 1."],
    },
  ],
];

export const C05_DOUBTS: Pages = [
  [
    {
      id: "que-es-desfase",
      label: "¿De dónde sale el desfase?",
      message: "De los plazos de fabricación: si el montaje dura una semana, las piezas deben hacerse la semana anterior.",
    },
    {
      id: "semana-final",
      label: "¿Por qué no se sabe la última semana?",
      message: "Su carga viene de entregas posteriores al horizonte del MPS, que aún no se conocen.",
    },
  ],
  [
    {
      id: "rccp-o-crp",
      label: "¿Por qué no usar siempre el CRP?",
      message: "Porque necesita el MRP completo y las rutas: es lento y solo tiene sentido cuando el MPS ya es viable.",
    },
  ],
  [
    {
      id: "infinita-sirve",
      label: "¿Para qué sirve la carga infinita si no cabe?",
      message: "Para ver cuánta capacidad falta y dónde: con ese dato se deciden horas extra, turnos o cambios del plan.",
    },
  ],
  [CALC],
];
