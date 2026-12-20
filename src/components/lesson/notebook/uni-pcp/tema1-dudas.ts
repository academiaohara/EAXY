import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 2 (Previsión de la demanda), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

export const F01_DOUBTS: Pages = [
  [
    {
      id: "prevision-objetivo",
      label: "¿Una previsión es un objetivo de ventas?",
      message: "No. La previsión dice lo que se espera vender; el objetivo es lo que se quiere vender. Mezclarlos lleva a planes demasiado optimistas.",
    },
    {
      id: "siempre-falla",
      label: "Si siempre falla, ¿para qué sirve?",
      message: "Para planificar con tiempo. Lo importante es saber cuánto se equivoca, y por eso se mide el error.",
    },
  ],
  [
    {
      id: "ruido",
      label: "¿Qué es el ruido?",
      message: "La parte de la serie que no sigue ningún patrón. No se puede prever: es lo que queda cuando se quitan tendencia y estacionalidad.",
    },
    {
      id: "ciclo",
      label: "¿Y los ciclos de varios años?",
      message: "Son subidas y bajadas largas, ligadas a la economía. Con pocos años de datos no se distinguen de la tendencia.",
    },
  ],
  [
    {
      id: "cuantos-datos",
      label: "¿Cuántos datos hacen falta?",
      message: "Para ver una estacionalidad hacen falta al menos dos o tres ciclos completos: con trimestres, tres o cuatro años.",
    },
  ],
  [CALC],
];

export const F02_DOUBTS: Pages = [
  [
    {
      id: "cuantos-periodos",
      label: "¿Cuántos periodos se promedian?",
      message: "Con más periodos la media es más estable pero tarda más en notar un cambio. Con menos, reacciona antes pero sigue al ruido.",
    },
  ],
  [
    {
      id: "primera-prevision",
      label: "¿De dónde sale la primera previsión?",
      message: "Hay que darla: el primer dato, la media de los primeros o un valor que se crea razonable. Su efecto se va borrando con los periodos.",
    },
    {
      id: "por-que-exponencial",
      label: "¿Por qué se llama exponencial?",
      message: "Porque el peso de cada dato antiguo se multiplica por 1 − α en cada periodo: α; α(1 − α); α(1 − α)², y así sucesivamente.",
    },
  ],
  [
    {
      id: "alfa-tipica",
      label: "¿Qué α se suele usar?",
      message: "Entre 0,1 y 0,3 si la demanda es estable. Se elige probando con los datos pasados el que menos se equivoca.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia",
      label: "¿Cómo cambio α?",
      message: "Con los botones «+» y «−» del dibujo. Cada pulsación cambia α en una décima, y la previsión se rehace al momento.",
    },
    {
      id: "que-es-dma",
      label: "¿Qué es la DMA?",
      message: "La media de los errores sin signo: cuánto se equivoca la previsión de media en cada periodo. Las líneas rojas son esos errores.",
    },
  ],
];

export const F03_DOUBTS: Pages = [
  [
    {
      id: "signo",
      label: "¿Por qué Y − Ŷ y no al revés?",
      message: "Es el convenio del tema: un error positivo quiere decir que se vendió más de lo previsto. Lo importante es usar siempre el mismo.",
    },
  ],
  [
    {
      id: "cual-medida",
      label: "¿Qué medida es mejor?",
      message: "Depende de lo que duela. La DMA trata igual todos los errores; el ECM castiga más los grandes; el MAPE sirve para comparar series de distinto tamaño.",
    },
    {
      id: "sesgo",
      label: "¿Qué indica el sesgo?",
      message: "Si la media de los errores con signo no es casi 0, la previsión se equivoca siempre hacia el mismo lado.",
    },
  ],
  [
    {
      id: "que-limite",
      label: "¿Qué límite se pone?",
      message: "Suele estar entre 3 y 6. Cuanto más bajo, antes avisa, pero también salta más veces sin motivo.",
    },
    {
      id: "que-hacer",
      label: "¿Qué se hace si se sale?",
      message: "Revisar el modelo: cambiar α, añadir la tendencia o pasar a otro método. La previsión ya no sigue a la serie.",
    },
  ],
  [
    {
      id: "u-cero",
      label: "¿Y si la U vale 0?",
      message: "Sería una previsión perfecta, sin error. En la práctica se busca que quede claramente por debajo de 1.",
    },
  ],
  [CALC],
];

export const F04_DOUBTS: Pages = [
  [
    {
      id: "por-que-cuadrados",
      label: "¿Por qué se suman cuadrados?",
      message: "Para que los errores positivos y negativos no se anulen, y para que un error grande pese más que varios pequeños.",
    },
  ],
  [
    {
      id: "por-que-tres",
      label: "¿Por qué tres variables y no cuatro?",
      message: "La cuarta temporada es la referencia: cuando T1, T2 y T3 valen 0. Con cuatro variables, su suma sería siempre 1 y repetiría el término independiente.",
    },
    {
      id: "que-mide-coef",
      label: "¿Qué mide el coeficiente de T1?",
      message: "Cuánto venden de más (o de menos) los primeros trimestres frente al cuarto, a igualdad de tendencia.",
    },
  ],
  [
    {
      id: "p-valor",
      label: "¿Qué es la probabilidad de cada coeficiente?",
      message: "El p-valor: si es menor que 0,05, ese regresor es significativo y conviene dejarlo en el modelo.",
    },
    {
      id: "r2-ajustado",
      label: "¿Por qué el R² ajustado?",
      message: "Porque el R² siempre sube al añadir regresores. El ajustado descuenta los que no aportan.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia",
      label: "¿Cómo muevo la recta?",
      message: "Con los botones «+» y «−» de la ordenada y de la pendiente. Las líneas rojas son los residuos y abajo está la suma de sus cuadrados.",
    },
  ],
];

export const F05_DOUBTS: Pages = [
  [
    {
      id: "aditiva-multiplicativa",
      label: "¿Aditiva o multiplicativa?",
      message: "Aditiva si la temporada suma siempre lo mismo; multiplicativa si suma un tanto por ciento, y entonces las oscilaciones crecen con la serie.",
    },
  ],
  [
    {
      id: "como-se-elige",
      label: "¿Cómo se elige λ?",
      message: "Probando: se busca el λ con el que la serie transformada tiene oscilaciones de igual tamaño y los residuos se portan mejor.",
    },
  ],
  [
    {
      id: "decimales",
      label: "¿Por qué tantos decimales?",
      message: "Al deshacer la potencia los errores de redondeo crecen mucho. Conviene trabajar con cuatro decimales hasta el final.",
    },
  ],
  [
    {
      id: "aproximacion",
      label: "¿Cuándo vale la aproximación?",
      message: "Cuando el coeficiente es pequeño, por debajo de 0,1 más o menos. Si no, se usa el valor exacto: e elevado al coeficiente, menos 1.",
    },
  ],
  [CALC],
];

export const F06_DOUBTS: Pages = [
  [
    {
      id: "alfa-uno",
      label: "¿Por qué el mejor α sale cerca de 1?",
      message: "Porque en una serie que sube cada dato se parece mucho al anterior. Copiar el último dato es lo que menos se equivoca, aunque no prevé la subida.",
    },
    {
      id: "integrar",
      label: "¿Cómo vuelvo de las diferencias a la serie?",
      message: "Sumando: la previsión es el último dato real más la diferencia prevista. Es como deshacer la resta.",
    },
  ],
  [
    {
      id: "beta-pequena",
      label: "¿Qué β se suele usar?",
      message: "Uno pequeño si la pendiente cambia despacio, porque así no sigue al ruido. Se elige, como α, el que menos se habría equivocado con los datos pasados.",
    },
    {
      id: "valores-partida",
      label: "¿Y si no hago la recta inicial?",
      message: "Se puede tomar el primer dato como nivel y una pendiente 0, o la diferencia de los dos primeros datos. El efecto se borra con los periodos.",
    },
  ],
  [
    {
      id: "indice-uno",
      label: "¿Qué pasa si todos los índices valen 1?",
      message: "Que no hay temporada: la previsión es la de Holt. Los índices de un año deberían sumar p, uno por temporada.",
    },
    {
      id: "winters-aditivo",
      label: "¿Hay un Winters que sume en vez de multiplicar?",
      message: "Sí: se resta el índice en lugar de dividir. Se usa cuando la temporada suma lo mismo cada año, sin crecer con el nivel.",
    },
  ],
  [
    {
      id: "por-que-dos",
      label: "¿Por qué n − 2?",
      message: "Porque α y β se han ajustado con los mismos datos. Cada parámetro ajustado quita un grado de libertad al error.",
    },
    {
      id: "uno-noventa-seis",
      label: "¿De dónde sale 1,96?",
      message: "De la distribución normal: entre −1,96 y 1,96 desviaciones típicas queda el 95 % de los casos.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia-beta",
      label: "¿Cómo cambio β?",
      message: "Con los botones «+» y «−» del dibujo. Cada pulsación cambia β en una décima y la previsión se rehace al momento.",
    },
    {
      id: "que-es-ecm",
      label: "¿Por qué el ECM y no la DMA?",
      message: "El ECM eleva los errores al cuadrado y castiga más los grandes. Es lo que suele minimizar la hoja de cálculo al ajustar α y β.",
    },
  ],
];

export const F07_DOUBTS: Pages = [
  [
    {
      id: "causal-o-serie",
      label: "¿Cuándo es mejor un modelo causal?",
      message: "A medio y largo plazo, cuando se conoce lo que mueve la demanda y se puede prever o decidir. A corto plazo una serie temporal suele bastar.",
    },
    {
      id: "correlacion-causa",
      label: "¿Que dos variables vayan juntas quiere decir que una causa la otra?",
      message: "No necesariamente: las dos pueden depender de una tercera. Por eso hay que elegir regresores con sentido, no solo con buena correlación.",
    },
  ],
  [
    {
      id: "normalidad-grafico",
      label: "¿Cómo se ve la normalidad?",
      message: "Con un gráfico de probabilidad normal: si los residuos son normales, los puntos quedan alineados en una recta.",
    },
    {
      id: "residuo-estandarizado",
      label: "¿Qué es un residuo estandarizado?",
      message: "El residuo dividido por su desviación típica. Así todos son comparables y deberían quedar casi siempre entre −2 y 2.",
    },
  ],
  [
    {
      id: "d-cuatro",
      label: "¿Y si d sale cerca de 4?",
      message: "Hay autocorrelación negativa: los residuos cambian de signo casi siempre. Es poco habitual en ventas.",
    },
    {
      id: "que-hacer-dw",
      label: "¿Qué se hace si hay autocorrelación?",
      message: "Falta algo en el modelo: un regresor, la temporada o el dato del periodo anterior. Mientras tanto, los p-valores no son fiables.",
    },
  ],
  [
    {
      id: "vif-diez",
      label: "¿Por qué el límite es 10?",
      message: "Un VIF de 10 quiere decir que los demás regresores explican el 90 % de ese regresor. A partir de ahí apenas aporta nada propio.",
    },
  ],
  [CALC],
  [
    {
      id: "como-se-cambia-rotulo",
      label: "¿Cómo cambio el rótulo?",
      message: "Pulsando el gráfico: el rótulo pasa por «ninguna», linealidad, varianza constante e independencia, y vuelve a empezar.",
    },
    {
      id: "pista-tiempo",
      label: "¿Por qué uno va frente al tiempo?",
      message: "La independencia se ve en el orden de los residuos. Frente a lo previsto se ven la curva y el abanico.",
    },
  ],
];
