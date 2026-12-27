import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 7 (Secuenciación de tareas), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const r = String.raw;

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

export const S01_DOUBTS: Pages = [
  [
    {
      id: "f-frente-p",
      label: "¿En qué se diferencia un flow shop de uno de permutación?",
      message: "En los dos todos los trabajos siguen la misma ruta. En el de permutación, además, todas las máquinas los atienden en el mismo orden.",
      detail: ["En un flow shop general una máquina podría adelantar a un trabajo sobre otro. Casi todos los métodos del tema buscan una sola secuencia, es decir, un flow shop de permutación."],
    },
    {
      id: "por-que-notacion",
      label: "¿Para qué sirve la notación de cuatro huecos?",
      message: "Para saber qué método toca: el tipo de taller y el objetivo deciden el algoritmo.",
      detail: ["Por ejemplo ⟨n; 2; F; Cmax⟩ es Johnson, ⟨n; 2; G; Cmax⟩ es Jackson y ⟨n; 1; ·; Lmax⟩ es EDD."],
    },
  ],
  [
    {
      id: "flujo-frente-fin",
      label: "¿Por qué el flujo no es igual al fin?",
      message: r`Porque el flujo cuenta desde que el trabajo llega, no desde el instante 0: $F_i = C_i - r_i$.`,
      detail: ["Si todos llegan en 0, flujo y fin coinciden."],
    },
    {
      id: "retraso-negativo",
      label: "¿Un retraso negativo es bueno?",
      message: "Sí: significa que acaba antes de su fecha. Por eso la tardanza lo convierte en 0, porque adelantarse no compensa los retrasos de otros.",
    },
    {
      id: "makespan-una",
      label: "¿Siempre se minimiza el makespan?",
      message: "No. Con una sola máquina y todos disponibles el makespan no depende del orden; entonces se busca otro objetivo, como la suma de fines o los retrasos.",
    },
  ],
  [CALC],
];

export const S02_DOUBTS: Pages = [
  [
    {
      id: "spt-por-que",
      label: "¿Por qué el más corto primero minimiza la suma de fines?",
      message: "Porque el trabajo de la posición k retrasa a todos los que van detrás. Si en esa posición se pone uno corto, el retraso que reparte es pequeño.",
      detail: [r`$\sum C_i = n\,t_{[1]} + (n-1)\,t_{[2]} + \dots + t_{[n]}$: el tiempo del primero cuenta n veces, así que conviene que sea el menor.`],
    },
    {
      id: "spt-flujo-medio",
      label: "¿SPT minimiza también el flujo medio?",
      message: r`Sí, si todos llegan a la vez: el flujo medio es $\sum C_i / n$, que es la misma suma dividida entre n.`,
    },
  ],
  [
    {
      id: "wspt-pesos",
      label: "¿Qué significa el peso?",
      message: "Lo que cuesta cada hora de espera de ese trabajo: un cliente importante, un pedido grande o una penalización mayor.",
    },
    {
      id: "wspt-empate",
      label: "¿Qué pasa si dos cocientes empatan?",
      message: "Que da igual cuál vaya primero: la suma ponderada sale la misma.",
    },
  ],
  [
    {
      id: "edd-retrasados",
      label: "Si EDD minimiza el peor retraso, ¿por qué no minimiza los retrasados?",
      message: "Porque reparte el retraso entre muchos trabajos para que ninguno se retrase mucho. Para que lleguen tarde pocos, conviene sacrificar a uno largo.",
    },
    {
      id: "edd-sin-retraso",
      label: "¿Si con EDD nadie llega tarde, ya está?",
      message: "Sí: entonces ningún orden consigue menos retrasos, y EDD ya es óptimo también para el número de retrasados.",
    },
  ],
  [
    {
      id: "mh-mas-largo",
      label: "¿Por qué se saca el más largo y no el que llega tarde?",
      message: "Porque sacar el más largo es lo que más adelanta a todos los que quedan, y solo se paga con un retrasado.",
    },
    {
      id: "mh-orden-final",
      label: "¿En qué orden van los trabajos sacados?",
      message: "En cualquiera: ya llegan tarde. Si hay otro objetivo secundario, se ordenan con su regla.",
    },
  ],
  [
    {
      id: "fifo-lpt",
      label: "¿Para qué sirven FIFO y LPT si no optimizan nada?",
      message: "FIFO es lo justo para el cliente y lo más usado en la práctica; LPT sirve para cargar máquinas en paralelo. En los problemas se piden para compararlas con las demás.",
    },
    {
      id: "llegadas",
      label: "¿Cómo se aplica una regla si los trabajos llegan en instantes distintos?",
      message: "Se decide cada vez que la máquina queda libre, eligiendo solo entre los que ya han llegado. Si no hay ninguno, la máquina espera al siguiente.",
    },
    CALC,
  ],
  [
    {
      id: "reto-pista",
      label: "¿Por dónde empiezo?",
      message: "Programa por orden de entrega y mira cuál es el primero que llega tarde. Entonces saca el más largo de los que van hasta él y mándalo al final.",
    },
    {
      id: "reto-otro-orden",
      label: "¿Hay una sola respuesta correcta?",
      message: "No: cualquier orden con el mínimo de retrasados vale. Los que llegan tarde pueden ir al final en cualquier orden.",
    },
  ],
];

export const S03_DOUBTS: Pages = [
  [
    {
      id: "arranque",
      label: "¿Qué es un arranque?",
      message: "Cada momento en que la máquina queda libre y hay que decidir qué lote empezar.",
    },
    {
      id: "contra-almacen",
      label: "¿Por qué no se usan fechas de entrega?",
      message: "Porque se fabrica para reponer stock, no para un pedido. La fecha la marca el día en que se acabaría el producto.",
    },
  ],
  [
    {
      id: "rot-actualizar",
      label: "¿Por qué se resta la demanda a todos y no solo al fabricado?",
      message: "Porque mientras la máquina hace un lote se siguen vendiendo todos los productos del almacén.",
      detail: ["Al fabricado, además, se le suma el lote completo al acabar."],
    },
    {
      id: "rot-negativo",
      label: "¿Qué pasa si un ROT sale menor que lo que tarda el lote?",
      message: "Que ese producto se agotará antes de que llegue su lote: habrá rotura aunque se fabrique ya.",
    },
  ],
  [
    {
      id: "rc-menor-uno",
      label: "¿Qué significa un RC menor que 1?",
      message: "Que lo que queda dura menos que lo que se tarda en reponer: aunque se empiece ahora, habrá rotura.",
    },
    {
      id: "rc-pedidos",
      label: "¿Cómo se usa el RC con pedidos?",
      message: r`Se divide el tiempo que falta hasta la entrega entre lo que queda por hacer: $\text{RC} = (d_i - \text{hoy}) / t_i$. Se atiende primero el de menor RC.`,
    },
  ],
  [
    {
      id: "covert",
      label: "¿Qué es la regla COVERT?",
      message: "Una regla de despacho que calcula una prioridad con el peso, la duración y lo cerca que está la entrega, y elige el de mayor prioridad.",
      detail: ["Se recalcula en cada arranque, igual que el ROT o el RC."],
    },
    CALC,
  ],
];

export const S04_DOUBTS: Pages = [
  [
    {
      id: "viajante",
      label: "¿Por qué se parece al problema del viajante?",
      message: "Porque cada trabajo es una ciudad y la preparación entre dos trabajos es la distancia: se busca el recorrido más corto que los visita todos.",
    },
    {
      id: "matriz-asimetrica",
      label: "¿Por qué la matriz no es simétrica?",
      message: "Porque pasar de un color claro a uno oscuro cuesta menos limpieza que al revés.",
    },
  ],
  [
    {
      id: "kauffman-optimo",
      label: "¿Kauffman da siempre el óptimo?",
      message: "No: elige el paso más barato en cada momento y puede dejar para el final un cambio muy caro. Por eso se prueba empezando por cada trabajo.",
    },
    {
      id: "kauffman-imposible",
      label: "¿Qué hago si un cambio es imposible?",
      message: "Se marca con un guion o un coste infinito y nunca se elige. Si una rama se queda sin salida, se descarta.",
    },
  ],
  [
    {
      id: "makespan-prep",
      label: "¿Cómo se calcula el makespan con preparaciones?",
      message: r`Se suman las duraciones y las preparaciones usadas: $C_{\max} = \sum t_i + \sum s$.`,
    },
    CALC,
  ],
  [
    {
      id: "reto-matriz",
      label: "¿Cómo leo la matriz?",
      message: "La fila es el trabajo del que vienes y la columna el que haces después.",
    },
    {
      id: "reto-pista",
      label: "¿Alguna pista?",
      message: "Aplica Kauffman empezando por cada trabajo y quédate con el que menos suma.",
    },
  ],
];

export const S05_DOUBTS: Pages = [
  [
    {
      id: "johnson-idea",
      label: "¿Por qué los de menor tiempo en M1 van delante?",
      message: "Porque así M2 recibe trabajo pronto y no espera al principio.",
      detail: ["Los de menor tiempo en M2 van al final: así M2 termina poco después de que acabe M1."],
    },
    {
      id: "johnson-empate",
      label: "¿Y si un trabajo tiene el mismo tiempo en las dos máquinas?",
      message: "Puede ir en cualquiera de los dos grupos: el makespan sale igual.",
    },
  ],
  [
    {
      id: "dominada",
      label: "¿Qué pasa si M2 no está dominada?",
      message: "Que la regla ya no garantiza el óptimo. Se puede aplicar igualmente como heurística o usar CDS, Palmer o NEH.",
    },
    {
      id: "ficticias",
      label: "¿Por qué se suman los tiempos de M2 en las dos ficticias?",
      message: "Porque M2 está entre las dos y, al estar dominada, nunca es el cuello de botella: su tiempo se reparte en las dos mitades del recorrido.",
    },
  ],
  [CALC],
  [
    {
      id: "reto-pista",
      label: "¿Por dónde empiezo?",
      message: "Marca el menor tiempo de cada trabajo. Si está en M1, va delante; si está en M2, va detrás.",
    },
  ],
];

export const S06_DOUBTS: Pages = [
  [
    {
      id: "cds-k",
      label: "¿Cuántos problemas ficticios hay?",
      message: "m − 1: uno por cada k desde 1 hasta m − 1.",
    },
    {
      id: "cds-real",
      label: "¿Por qué hay que calcular el makespan en el taller real?",
      message: "Porque el de las máquinas ficticias no es el real: solo sirve para obtener la secuencia candidata.",
    },
  ],
  [
    {
      id: "palmer-peso",
      label: "¿De dónde salen los pesos del índice?",
      message: "Van de −(m − 1) en la primera máquina a +(m − 1) en la última: miden si el trabajo es más largo al final que al principio.",
    },
  ],
  [
    {
      id: "neh-empate",
      label: "¿Qué hago si dos posiciones empatan?",
      message: "Se toma la primera, salvo que el enunciado diga otra cosa. Las dos son válidas.",
    },
    {
      id: "neh-total",
      label: "¿Por qué se empieza por los más largos?",
      message: "Porque son los que más afectan al makespan: conviene colocarlos bien cuando todavía hay sitio para elegir.",
    },
  ],
  [CALC],
];

export const S07_DOUBTS: Pages = [
  [
    {
      id: "jackson-johnson",
      label: "¿Cómo se aplica Johnson al grupo de M2 a M1?",
      message: "Haciendo de M2 la primera máquina de la regla: delante los de menor tiempo en M2, detrás los de menor tiempo en M1.",
    },
    {
      id: "una-maquina",
      label: "¿En qué orden van los de una sola máquina?",
      message: "En cualquiera: no afectan al makespan óptimo. Si hay fechas de entrega, conviene ordenarlos por EDD.",
    },
  ],
  [
    {
      id: "espera",
      label: "¿Por qué hay huecos en las máquinas?",
      message: "Porque una operación no puede empezar hasta que el trabajo termina su operación anterior en la otra máquina.",
    },
    {
      id: "retrasos",
      label: "¿Cómo se calculan los retrasos en un job shop?",
      message: "El fin de cada trabajo es el de su última operación. Con él se calculan L, T y si llega tarde, igual que en una máquina.",
    },
  ],
  [CALC],
];

export const S08_DOUBTS: Pages = [
  [
    {
      id: "carga-tanteo",
      label: "¿Qué es un gráfico de carga?",
      message: "Una barra por máquina con las horas asignadas y una marca con su capacidad. Se ve de un vistazo qué máquina va sobrecargada.",
    },
  ],
  [
    {
      id: "indice-menor",
      label: "¿Por qué se mueve el de menor índice?",
      message: "Porque es el que menos encarece al cambiar de máquina: un índice 1,1 significa un 10 % más de coste.",
    },
    {
      id: "indice-no-cabe",
      label: "¿Qué pasa si al mover uno se pasa la otra máquina?",
      message: "Se sigue moviendo: ahora de la máquina sobrecargada, con el mismo criterio. Hay que vigilar no devolver el mismo trabajo.",
    },
  ],
  [
    {
      id: "modelo-optimo",
      label: "¿Por qué el modelo de asignación es mejor que los índices?",
      message: "Porque el solver prueba todas las combinaciones de forma implícita y da el coste mínimo exacto; los índices son un tanteo ordenado.",
    },
  ],
  [CALC],
  [
    {
      id: "reto-pista",
      label: "¿Por dónde empiezo?",
      message: "Pon cada trabajo en su máquina más barata. Si una se pasa, mueve el trabajo que menos encarece y comprueba si cabe.",
    },
    {
      id: "reto-indices",
      label: "¿El método de los índices da aquí la solución?",
      message: "Compruébalo: es aproximado, así que puede quedarse en una carga que cabe pero no es la más barata.",
    },
  ],
];
