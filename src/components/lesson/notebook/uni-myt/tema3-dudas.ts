import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 3 de Mecánica y Termodinámica (trabajo y energía), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const C01_DOUBTS: Pages = [
  [
    d("sin-movimiento", "Si sostengo una caja quieta, ¿hago trabajo?", "No en el sentido de la física: no hay desplazamiento. El cansancio viene de los músculos, no de un trabajo sobre la caja."),
    d("angulo", "¿Qué ángulo es θ?", "El que forman la fuerza y el desplazamiento, puestos con el mismo origen. No siempre es el ángulo que da el enunciado."),
  ],
  [
    d("signo-escalar", "¿Un trabajo negativo va hacia atrás?", "No, el trabajo no tiene dirección. El signo menos dice que la fuerza quita energía al cuerpo."),
    d("normal-trabaja", "¿La normal no trabaja nunca?", "Casi nunca. Sí trabaja si la superficie se mueve hacia donde empuja: el suelo de un ascensor que sube trabaja sobre los pasajeros."),
  ],
  [
    d("area-triangulo", "¿Hay que integrar siempre?", "No. Si la gráfica está hecha de tramos rectos, el trabajo se halla con áreas de rectángulos y triángulos."),
    d("camino-curvo", "¿Y si el camino es una curva?", "Se suma F · dr a lo largo de ella. En cada trozo solo cuenta la componente de la fuerza tangente al camino."),
  ],
  [
    d("peso-inclinado", "¿Cuál es el trabajo del peso en una rampa?", "mg por la altura que baja. Sale lo mismo con la componente mg sen α por la longitud de la rampa."),
    d("resultante", "¿Puedo usar directamente la fuerza resultante?", "Sí. El trabajo de la resultante es la suma de los trabajos de todas las fuerzas."),
  ],
  [d("reto-dos-datos", "¿Por dónde empiezo?", "Por el trabajo: fija la componente horizontal. Después, el módulo de 5 N da la vertical.")],
];

export const C02_DOUBTS: Pages = [
  [
    d("kwh", "¿Por qué el kWh es energía?", "Porque multiplica una potencia, el kilovatio, por un tiempo, la hora. Es lo que gasta en una hora un aparato de 1 kW."),
    d("media-instantanea", "¿Cuándo coinciden la media y la instantánea?", "Cuando la potencia es constante. Si cambia, la media es la altura del rectángulo con la misma área."),
  ],
  [
    d("marcha-corta", "¿Por qué se sube una cuesta más despacio?", "Porque hace falta más fuerza. Con la misma potencia, más fuerza es menos velocidad."),
    d("fuerza-perpendicular", "¿Y si la fuerza no es paralela a la velocidad?", "Se usa el producto escalar: P = F v cos θ. Una fuerza perpendicular no da potencia."),
  ],
  [
    d("dividir-multiplicar", "¿Cuándo se divide y cuándo se multiplica?", "La potencia absorbida es siempre la mayor. Si la buscas, divide entre el rendimiento; si buscas la útil, multiplica."),
    d("varios", "¿Y si hay varias máquinas seguidas?", "Se multiplican los rendimientos: cada una recibe lo que entrega la anterior."),
  ],
  [
    d("acelera", "¿Y si el cuerpo acelera?", "La fuerza del motor es mayor que la que frena. Se halla con la segunda ley, y la potencia cambia con la velocidad."),
    d("caballos", "¿Qué es un caballo de vapor?", "Otra unidad de potencia: 1 CV son unos 735 W."),
  ],
  [d("reto-util", "¿Uso los 8 kW?", "No todos. El 75 % llega a la carga; el resto se pierde en el motor.")],
];

export const C03_DOUBTS: Pages = [
  [
    d("comprobar-caminos", "¿Hay que probar todos los caminos?", "No se puede. Se usa la condición de las derivadas cruzadas o se busca una energía potencial."),
    d("constante", "¿Una fuerza constante es conservativa?", "Sí, si es la misma en todos los puntos, en módulo y dirección. El rozamiento cambia de sentido con el movimiento y por eso no lo es."),
  ],
  [
    d("signo-menos", "¿Por qué es inicial menos final?", "Porque si la fuerza trabaja a favor, la energía potencial baja. Al caer, el peso hace trabajo positivo y mgh disminuye."),
    d("potencial-negativa", "¿Puede ser negativa la energía potencial?", "La gravitatoria sí, si el cuerpo está por debajo del cero elegido. La elástica medida desde la longitud natural, nunca."),
  ],
  [
    d("nabla", "¿Qué es ∇?", "El gradiente: el vector con las derivadas parciales respecto de x, de y y de z. Apunta hacia donde más crece la función."),
    d("equilibrio-quieta", "En un punto de equilibrio, ¿la partícula está quieta?", "No tiene por qué. Ahí la fuerza es nula, pero puede pasar con velocidad."),
  ],
  [
    d("constante-integracion", "¿Qué hago con la constante?", "Se elige. Lo habitual es poner energía cero en el origen o en el punto más bajo."),
    d("tres-dimensiones", "¿Y en el espacio?", "Tienen que coincidir tres parejas de derivadas cruzadas: equivale a que el rotacional sea nulo."),
  ],
  [d("reto-pendiente", "¿Qué busco en la curva?", "Los dos puntos de pendiente nula. El del fondo del valle es estable y el de lo alto, inestable.")],
];

export const C04_DOUBTS: Pages = [
  [
    d("vector", "¿La energía cinética depende de la dirección?", "No. Lleva v², así que solo cuenta el módulo de la velocidad."),
    d("negativa", "¿Puede ser negativa?", "No: la masa y v² no lo son. Si sale negativa, el cuerpo se paró antes de llegar a ese punto."),
  ],
  [
    d("fuerza-total", "¿Entra también el peso?", "Sí, si el cuerpo cambia de altura. En un suelo horizontal su trabajo es nulo."),
    d("constante-trabajo", "Si va a velocidad constante, ¿quién trabaja?", "La fuerza que empuja da energía y el rozamiento la quita en la misma cantidad. El total es cero."),
  ],
  [
    d("masa-frenada", "¿Un coche con más masa necesita más distancia?", "En este modelo no: tiene más energía, pero también más rozamiento. La masa se simplifica."),
    d("tiempo", "¿Y si me piden el tiempo?", "La energía no lo da. Con aceleración constante, se halla después con las ecuaciones del movimiento."),
  ],
  [
    d("orden", "¿Por qué final menos inicial?", "Porque el trabajo es lo que se añade. Si es positivo, al final hay más energía que al principio."),
    d("fuerza-variable", "¿Vale con una fuerza variable?", "Sí. El trabajo se halla con la integral o con el área, y el resto es igual."),
  ],
  [d("reto-cuatro", "¿Cuánta energía hay que quitar?", "La que tenía al empezar, ½ · 2 · 2² = 4 J, más la que gana en el primer tramo, 6 · 2 = 12 J.")],
];

export const C05_DOUBTS: Pages = [
  [
    d("cuando", "¿Cómo sé si se conserva?", "Mira qué fuerzas trabajan. Si solo son el peso y los muelles, se conserva."),
    d("total-energia", "¿La energía no se conserva siempre?", "La total, sí. La mecánica es solo una parte: con rozamiento, algo de ella pasa a calor."),
  ],
  [
    d("tension-energia", "¿Por qué no aparece la tensión?", "Porque es perpendicular a la velocidad en todo momento y no trabaja."),
    d("altura-pendulo", "¿Cómo se halla h en un péndulo?", "Con el ángulo que forma la cuerda con la vertical: h = L − L cos θ."),
  ],
  [
    d("cero-muelle", "¿El cero de alturas tiene que ser el del muelle?", "No. La altura se mide desde donde quieras; la x del muelle, siempre desde su longitud natural."),
    d("doble-equilibrio", "¿Por qué se comprime más que en el equilibrio?", "Porque llega al equilibrio con velocidad y lo pasa de largo."),
  ],
  [
    d("dos-cuerpos", "¿Y si hay dos cuerpos unidos?", "Se suma la energía de los dos. La tensión de la cuerda trabaja en uno y en otro con signo contrario y se anula."),
    d("direccion", "¿La energía da la dirección de la velocidad?", "No, solo el módulo. La dirección la marca la pista o la cuerda."),
  ],
  [d("reto-suma-barras", "¿Cuánto tienen que sumar las barras de B?", "Lo mismo que la barra de A, 100 J, porque la pista es lisa.")],
];

export const C06_DOUBTS: Pages = [
  [
    d("no-conservativas", "¿Qué fuerzas son no conservativas?", "El rozamiento, la resistencia del aire, un motor, una persona que empuja… Todas las que no tienen energía potencial."),
    d("doble-cuenta", "¿Por qué no sumo el trabajo del peso?", "Porque ya está en la energía potencial. Si lo sumas, lo cuentas dos veces."),
  ],
  [
    d("distancia-altura", "¿Se usa h o d en el rozamiento?", "La distancia recorrida sobre el plano, d. La altura solo entra en mgh."),
    d("normal-cambia", "¿La normal es siempre mg cos α?", "Solo si no hay otra fuerza con parte perpendicular al plano. En una curva también cambia."),
  ],
  [
    d("rozamiento-estatico", "¿El rozamiento estático quita energía?", "No, si la superficie está quieta: el punto de contacto no se desplaza. Por eso una rueda que no resbala no pierde energía por él."),
    d("sube-constante", "Si sube a velocidad constante, ¿la energía cambia?", "Sí. La cinética no, pero la potencial crece."),
  ],
  [
    d("ida-vuelta", "¿Se recupera al volver?", "No. El rozamiento siempre se opone al movimiento, así que a la vuelta también quita energía."),
    d("se-queda", "Al pararse en una rampa, ¿vuelve a bajar?", "Solo si mg sen α supera el máximo del rozamiento estático. Hay que comprobarlo."),
  ],
  [d("reto-masa", "Falta la masa, ¿no?", "No hace falta: está en la energía inicial y en el rozamiento, y se simplifica.")],
];

export const C07_DOUBTS: Pages = [
  [
    d("altura-angulo", "¿De dónde sale R(1 − cos φ)?", "El centro está a una altura R. El punto queda R cos φ por debajo de él, así que su altura es R − R cos φ."),
    d("tangencial", "¿Y la aceleración tangencial?", "La da la componente del peso en la tangente: g sen φ, frenando al subir."),
  ],
  [
    d("por-que-arriba", "¿Por qué solo miro el punto más alto?", "Porque ahí la velocidad es la menor y el peso apunta de lleno al centro: es donde antes se anula la normal."),
    d("cae-recta", "Si se despega, ¿cae en vertical?", "No. Sale con la velocidad que llevaba y sigue un tiro parabólico."),
  ],
  [
    d("signo-normal", "¿Por qué la normal va restando?", "Porque por fuera la pista empuja hacia fuera, al contrario que el centro."),
    d("empujon", "¿Y si empieza con velocidad?", "Se despega antes. Con v² = gR o más, se despega ya en lo alto."),
  ],
  [
    d("raiz", "¿Por qué no hago la raíz?", "Porque en la segunda ley entra v². Hacer la raíz y volver a elevar solo añade redondeos."),
    d("barra", "¿Qué cambia con una barra rígida?", "Que puede empujar y tirar. Para dar la vuelta basta con llegar arriba con velocidad nula."),
  ],
  [d("reto-dos-ecuaciones", "¿Qué dos ecuaciones uso?", "Arriba, mg = mv²/R da v². Con la energía, la altura de salida es la del punto más alto más v²/2g.")],
];

export const C08_DOUBTS: Pages = [
  [
    d("cuantos-puntos", "¿Cuántos puntos marco?", "Uno en cada cambio y otro en cada sitio donde se pida algo."),
    d("muelle-suelta", "¿Cuándo se separa el bloque del muelle?", "Si no está enganchado, al llegar a la longitud natural: después el muelle tiraría hacia atrás y no puede."),
  ],
  [
    d("de-golpe", "¿Es mejor ir de golpe o por tramos?", "De golpe si solo se pide el final. Por tramos si se pide algo en medio."),
    d("rozamiento-muelle", "¿Y si hay rozamiento bajo el muelle?", "Se añade la distancia que recorre mientras se estira o se comprime."),
  ],
  [
    d("maxima-altura", "¿Por qué no se para en lo más alto?", "Porque conserva la velocidad horizontal. Solo se anula la vertical."),
    d("energia-vuelo", "¿Vale la energía mientras vuela?", "Sí: solo actúa el peso. Da el módulo de la velocidad a cada altura."),
  ],
  [
    d("no-llega", "¿Y si no sé si llega?", "Supón que llega y calcula. Si la energía cinética sale negativa, se para antes."),
    d("tiempo-tramos", "¿Y si piden el tiempo?", "Hay que ir tramo a tramo con las ecuaciones del movimiento; la energía no da tiempos."),
  ],
  [d("reto-gastos", "¿En qué se gasta la energía del muelle?", "En el tramo rugoso, μmgd, y en subir, mgh. La suma tiene que ser ½kx².")],
];
