import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 7 de Mecánica y Termodinámica (segundo principio y máquinas térmicas), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const G01_DOUBTS: Pages = [
  [
    d("foco-real", "¿Qué es el foco caliente en un coche?", "La mezcla que arde dentro del cilindro. El foco frío es el aire de fuera, adonde van los gases y el calor del radiador."),
    d("por-que-ceder", "¿Por qué no se aprovecha todo el calor?", "Porque para repetir el ciclo hay que volver al estado inicial, y eso obliga a ceder calor a un foco frío. Es el segundo principio."),
  ],
  [
    d("qf-signo", "¿El calor cedido es positivo o negativo?", "Para el gas es negativo, porque lo cede. Aquí se escribe $|Q_F|$ para trabajar con cantidades positivas."),
    d("varios-tramos", "¿Y si absorbe calor en dos tramos?", "Se suman los dos: $Q_C$ es todo el calor que entra en el ciclo."),
  ],
  [
    d("eta-porcentaje", "¿El rendimiento va en tanto por uno o en porcentaje?", "Las dos formas valen. En las fórmulas usa el tanto por uno: 25 % es 0,25."),
    d("eta-negativo", "¿Puede salir negativo?", "Si W sale negativo, el ciclo no es un motor: recibe trabajo. Es una máquina de ciclo inverso."),
  ],
  [
    d("dato-cedido", "Me dan el calor cedido, ¿qué hago?", "Es la parte que no se aprovecha: divide entre 1 − η para tener el absorbido."),
    d("confundir", "¿Cómo sé si el dato es calor absorbido o cedido?", "«Absorbe», «consume» o «toma» es $Q_C$. «Cede», «expulsa» o «refrigera» es $Q_F$."),
  ],
  [
    d("reto-parte", "¿Por dónde empiezo?", "Si aprovecha el 25 %, ¿qué porcentaje cede? Ese porcentaje son los 600 J."),
  ],
];

export const G02_DOUBTS: Pages = [
  [
    d("quien-trabajo", "¿Quién da el trabajo en una nevera?", "El compresor, que se mueve con un motor eléctrico. Es lo que se paga en la factura."),
    d("nevera-abierta", "¿Se enfría la cocina si dejo la nevera abierta?", "No. La nevera cede a la cocina más calor del que saca: la diferencia es el trabajo."),
  ],
  [
    d("calle-fria", "¿Cómo se saca calor de una calle fría?", "Un líquido más frío que la calle se evapora y toma calor de ella. Después se comprime, se calienta y lo cede en casa."),
    d("aire-acondicionado", "¿Y el aire acondicionado?", "En verano es un frigorífico: el foco frío es la casa y el caliente, la calle."),
  ],
  [
    d("mayor-que-1", "¿Una eficiencia de 3 no crea energía?", "No. Por cada julio de trabajo se trasladan 3 julios que ya estaban en el foco frío."),
    d("eps-cop", "¿Por qué COP = ε + 1?", "Porque al foco caliente llega $Q_F$ y también el trabajo. Al dividir entre el trabajo, ese sumando da 1."),
    d("menor-que-1", "¿Puede ser ε menor que 1?", "Sí, si la máquina es mala o la diferencia de temperaturas es muy grande. El COP siempre es mayor que 1."),
  ],
  [
    d("cual-uso", "¿Uso ε o COP?", "Mira qué calor es el útil: el que se saca del frío, ε; el que llega al caliente, COP."),
    d("vatios", "¿Y si los datos son potencias?", "Divide todo entre el tiempo: las fórmulas son iguales."),
  ],
  [
    d("reto-w", "¿Por dónde empiezo?", "Con la eficiencia, calcula el trabajo. Después suma: a la cocina llega todo lo que entra en la máquina."),
  ],
];

export const G03_DOUBTS: Pages = [
  [
    d("por-que-ley", "¿Se puede demostrar el segundo principio?", "No sale de otra ley: resume lo que se observa. Nunca se ha visto una máquina que lo incumpla."),
    d("isoterma-todo", "En una expansión isoterma todo el calor es trabajo, ¿no?", "Sí, pero no es un ciclo: el gas acaba con más volumen. El segundo principio habla de máquinas que vuelven al principio."),
  ],
  [
    d("nevera-clausius", "¿La nevera no incumple Clausius?", "No, porque recibe trabajo. Lo que no puede ocurrir es que el calor pase de frío a caliente sin ningún otro efecto."),
    d("equivalentes", "¿Por qué los dos enunciados dicen lo mismo?", "Con una máquina que incumpla uno y otra normal se puede montar una que incumpla el otro."),
  ],
  [
    d("existe-reversible", "¿Existe algún proceso reversible?", "Exactamente, no. Es un límite: sirve para saber cuánto se podría conseguir como mucho."),
    d("cuasiestatico", "¿Cuasiestático y reversible es lo mismo?", "Casi. Reversible pide además que no haya rozamiento ni calor entre temperaturas distintas."),
    d("menos-trabajo", "¿Por qué de golpe da menos trabajo?", "Porque el gas empuja contra la presión de fuera, que ya es la final. El trabajo es solo el rectángulo."),
  ],
  [
    d("cumple-primero", "Si cumple el primer principio, ¿no basta?", "No. Un motor sin foco frío conserva la energía y, aun así, no puede existir."),
    d("limite", "¿Cómo compruebo el límite?", "Con las temperaturas de los focos, en kelvin: η máximo = 1 − $T_F$/$T_C$."),
  ],
  [
    d("reto-flechas", "¿Por dónde empiezo?", "Para enfriar la cámara, su calor tiene que salir de ella y entrar en la máquina. Mira después qué hace falta para subirlo a la cocina."),
  ],
];

export const G04_DOUBTS: Pages = [
  [
    d("por-que-adiabatica", "¿Por qué no bajar la temperatura en una isócora?", "Porque cedería calor con el gas más caliente que el foco. Ese paso entre temperaturas distintas es irreversible."),
    d("orden", "¿Siempre empieza en A?", "El nombre de los estados da igual. Lo que cuenta es el orden: isoterma, adiabática, isoterma, adiabática."),
  ],
  [
    d("aislar", "¿Cómo se pasa de foco a aislado?", "En la práctica no se hace así: es una máquina ideal. Sirve para saber cuál es el mejor rendimiento."),
    d("trabajo-adiabaticas", "¿Las adiabáticas no dan trabajo?", "Sí, pero una da lo mismo que recibe la otra: unen las mismas temperaturas y se anulan."),
  ],
  [
    d("volumenes", "¿De dónde sale la proporción de volúmenes?", "De escribir T·V elevado a γ − 1 en las dos adiabáticas y dividir. Las temperaturas se simplifican."),
    d("solo-carnot", "¿Los calores van siempre con las temperaturas?", "No. Solo si el ciclo es reversible e intercambia calor únicamente con esos dos focos."),
  ],
  [
    d("tc-nombre", "¿La C es del foco caliente o del estado C?", "En este tema $T_C$ es la del foco caliente. El estado C del ciclo de Carnot está a la temperatura del foco frío, $T_F$."),
    d("signo-ln", "¿Y el signo del calor en CD?", "El volumen baja, el logaritmo sale negativo y el gas cede calor."),
  ],
  [
    d("reto-proporcion", "¿Por dónde empiezo?", "Mira por cuánto se multiplica el volumen de B a C. De A a D se multiplica por lo mismo."),
  ],
];

export const G05_DOUBTS: Pages = [
  [
    d("por-que-limite", "¿Por qué no se puede superar?", "Con un motor mejor que Carnot y un Carnot al revés, el calor pasaría de frío a caliente sin gastar trabajo."),
    d("mismo-gas", "¿Da igual el gas?", "Para el rendimiento máximo, sí: solo cuentan las dos temperaturas."),
  ],
  [
    d("llegar-a-1", "¿Cuándo valdría 1?", "Con el foco frío a 0 K, que no se puede alcanzar."),
    d("foco-frio", "¿Por qué se nota más bajar el foco frío?", "Compara con 500 y 300 K: subir 50 el caliente da 0,455; bajar 50 el frío da 0,5."),
  ],
  [
    d("273", "¿273 o 273,15?", "Con 273 basta en estos problemas."),
    d("diferencia", "¿Y en una diferencia de temperaturas?", "Ahí da igual: la diferencia es la misma en kelvin y en grados."),
  ],
  [
    d("extremas", "¿Qué temperaturas pongo si me dan un ciclo?", "La mayor y la menor de la tabla de estados."),
    d("mayor", "Me sale un rendimiento mayor que el de Carnot", "Revisa el calor absorbido. Lo normal es que falte sumar algún tramo en el que entra calor."),
  ],
  [
    d("reto-cede", "¿Por dónde empiezo?", "Si aprovecha el 40 %, cede el 60 %. Esa parte es 300 entre la temperatura que buscas."),
  ],
];

export const G06_DOUBTS: Pages = [
  [
    d("mismas-lineas", "¿Cambian las curvas?", "No, son las mismas. Solo cambian el sentido y los signos de los calores y del trabajo."),
    d("por-que-mejor", "¿Por qué es la mejor?", "Por lo mismo que el motor: si otra gastara menos, al unirla con un motor de Carnot se incumpliría el segundo principio."),
  ],
  [
    d("nevera-congelador", "¿Por qué gasta más un congelador?", "Porque su interior está más frío y la diferencia con la cocina es mayor."),
    d("cop-calle", "¿Por qué calienta peor una bomba cuando hace más frío?", "La calle está más lejos de la temperatura de la casa: el COP baja y se gasta más."),
  ],
  [
    d("real-menos", "¿Un aparato real se acerca al máximo?", "Poco: una nevera corriente se queda en menos de la mitad."),
    d("palabras", "¿Cómo sé que tengo que usar Carnot?", "El enunciado dice «mínimo», «máximo», «ideal» o «reversible», o solo da las temperaturas."),
  ],
  [
    d("numerador", "¿Qué temperatura va arriba?", "La del foco cuyo calor te interesa: $T_F$ en un frigorífico y $T_C$ en una bomba de calor."),
    d("dato-qc", "Me dan el calor cedido y quiero ε", "Resta el trabajo: $Q_F$ es el calor cedido menos W."),
  ],
  [
    d("reto-kelvin", "¿Por dónde empiezo?", "Pasa las dos temperaturas a kelvin y calcula la eficiencia máxima del frigorífico."),
  ],
];

export const G07_DOUBTS: Pages = [
  [
    d("hercios", "¿Los ciclos por segundo son hercios?", "Sí. 30 ciclos por segundo son 30 Hz."),
    d("caballos", "¿Y en caballos?", "Un caballo de vapor son 735,5 W. 6000 W son unos 8,2 CV."),
  ],
  [
    d("dos-tiempos", "¿Y si es de dos tiempos?", "Hace un ciclo en cada vuelta."),
    d("no-dice", "¿Y si el enunciado no lo dice?", "Usa los ciclos por segundo o por minuto que dé. Solo hay que dividir entre 2 si habla de vueltas y de cuatro tiempos."),
  ],
  [
    d("punto", "¿Qué es la Q con un punto?", "Calor por segundo, en vatios. Es como la potencia, pero de calor."),
    d("tiempo-hielo", "¿Cómo sé cuánto tarda en fundirse el hielo?", "Calcula el calor que necesita el hielo y divídelo entre el que cede el motor cada segundo."),
  ],
  [
    d("moles-minuto", "¿Y si me dan moles por minuto?", "Multiplica el trabajo de un mol por los moles y divide entre 60."),
    d("kilovatios", "¿Vatios o kilovatios?", "Con julios y segundos salen vatios. Divide entre 1000 para tener kilovatios."),
  ],
  [
    d("reto-ciclos", "¿Por dónde empiezo?", "Pasa las vueltas por minuto a ciclos por segundo y reparte los 6000 W entre ellos: es el área que necesitas."),
  ],
];

export const G08_DOUBTS: Pages = [
  [
    d("explosion", "¿Por qué la explosión es a volumen constante?", "Es tan rápida que el pistón casi no se mueve mientras arde la mezcla."),
    d("mas-r", "¿Por qué no se comprime mucho más?", "Porque la mezcla se calienta y ardería antes de la chispa. En gasolina, r suele estar entre 9 y 13."),
  ],
  [
    d("exponente", "¿Por qué cambia el exponente?", "Porque r es aquí un cociente de presiones. En una adiabática, T va con p elevada a (γ − 1)/γ."),
    d("gas-abierto", "¿En la turbina no entra gas nuevo?", "Sí. El enfriamiento DA representa que sale gas caliente y entra aire frío."),
  ],
  [
    d("que-regenerador", "¿Qué es un regenerador?", "Una malla de metal por la que pasa el gas. Se calienta cuando el gas se enfría y le devuelve ese calor después."),
    d("sin-regenerador", "¿Y sin regenerador?", "Hay que contar también el calor de BC como absorbido, y el rendimiento baja."),
  ],
  [
    d("diferencias", "¿Por qué puedo pasar a las diferencias?", "$T_B$ es $T_A$ por un número y $T_C$ es $T_D$ por el mismo. Al restar, ese número sale factor común."),
    d("carnot-otto", "¿Es el rendimiento de Carnot?", "No. Es menor que el de Carnot entre la temperatura mayor y la menor del ciclo."),
  ],
  [
    d("reto-r", "¿Por dónde empiezo?", "Si rinde 0,75, el cociente vale 1/4. Busca el r que, elevado a 2/3, da 4."),
  ],
];
