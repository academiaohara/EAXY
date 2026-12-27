import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 4 de Mecánica y Termodinámica (sólido rígido), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const D01_DOUBTS: Pages = [
  [
    d("gravedad", "¿Es lo mismo que el centro de gravedad?", "En la práctica, sí. Coinciden mientras la gravedad sea igual en todo el cuerpo."),
    d("al-reves", "¿Por qué las distancias van al revés?", "Porque los productos de masa por distancia a C tienen que ser iguales a los dos lados. Más masa, menos distancia."),
  ],
  [
    d("dm", "¿Qué pongo en lugar de dm?", "La densidad por el trozo: λ dx en una barra. Si es constante, sale de la integral y se simplifica con la de abajo."),
    d("limites", "¿Qué límites uso?", "Los extremos del cuerpo. En una barra de longitud L que empieza en el origen, de 0 a L."),
  ],
  [
    d("areas", "¿Puedo usar áreas en vez de masas?", "Sí, si la placa es homogénea: la masa es proporcional al área y la densidad se simplifica."),
    d("hueco-signo", "¿Qué signo lleva un hueco?", "Menos, tanto en la suma de productos como en la masa total."),
  ],
  [
    d("origen", "¿Depende del origen que elija?", "Las coordenadas sí; el punto del cuerpo, no. Elige un origen que haga ceros."),
    d("tres-piezas", "¿Y si hay tres piezas?", "Se suman las tres. También puedes juntar dos en su centro de masas y añadir después la tercera."),
  ],
  [d("reto-coordenadas", "¿Por dónde empiezo?", "Por la x: escribe la suma de m · x y divide entre 6 kg. La altura es otra cuenta aparte.")],
];

export const D02_DOUBTS: Pages = [
  [
    d("media-vuelta", "¿Y si no da la vuelta completa?", "El centro recorre un arco: su camino es el ángulo girado, en radianes, por la distancia al eje."),
    d("linea-corta", "¿Qué pasa si el eje corta a la línea?", "Los dos trozos generan superficies por separado y la fórmula deja de valer para el conjunto. Se hace cada uno aparte."),
  ],
  [
    d("toro", "¿Cuál es el volumen de un toro?", "El círculo tiene área πr² y su centro recorre 2πR: el volumen es 2π²Rr²."),
    d("dos-centros", "¿Por qué los dos centros son distintos?", "En la línea cuenta el borde y en la superficie, todo el interior. En un semicírculo, el borde está más lejos del diámetro."),
  ],
  [
    d("diametro", "¿El eje puede ser el diámetro?", "Sí: toca el borde del semicírculo, pero no lo atraviesa."),
    d("altura", "¿Por qué C no está a R/2?", "Porque el semicírculo es más ancho cerca del diámetro y tiene allí más masa."),
  ],
  [
    d("cual-uso", "¿Cómo sé cuál de los dos usar?", "Mira las unidades de lo que pides: metros cuadrados, el de la línea; metros cúbicos, el de la superficie."),
    d("varias", "¿Y si la figura es compuesta?", "Se aplica a cada pieza y se suman los volúmenes, o se resta el de los huecos."),
  ],
  [d("reto-area", "¿Qué dato me falta?", "El área del rectángulo, 1 · 2 = 2 m². Después despeja la distancia de 2π y S = V.")],
];

export const D03_DOUBTS: Pages = [
  [
    d("parejas", "¿Por qué se anulan las interiores?", "Por la tercera ley: cada una tiene su pareja, igual y contraria, dentro del mismo sistema."),
    d("trabajan", "¿Tampoco trabajan?", "Eso no se puede decir. Su suma es cero, pero sí pueden hacer trabajo: es lo que ocurre en una explosión."),
  ],
  [
    d("empujar-coche", "¿Puedo mover un coche empujando desde dentro?", "No: serían fuerzas interiores. El coche necesita una exterior, como el rozamiento del suelo con las ruedas."),
    d("trozo-suelo", "¿Qué cambia si un trozo toca el suelo?", "Aparece una fuerza exterior nueva, la del suelo, y C deja la parábola."),
  ],
  [
    d("elastico", "¿Qué más se conserva en un choque elástico?", "La energía cinética. Con esa ecuación y la de la cantidad de movimiento salen las dos velocidades finales."),
    d("perdida", "¿Adónde va la energía perdida?", "A deformar los cuerpos y a calentarlos."),
  ],
  [
    d("un-eje", "¿Puede conservarse solo en un eje?", "Sí. Si no hay fuerzas horizontales, se conserva la componente horizontal aunque el peso cambie la vertical."),
    d("signos", "¿Cómo pongo los signos?", "Elige un sentido positivo y mantenlo. Lo que va al contrario lleva signo menos, antes y después."),
  ],
  [d("reto-total", "¿Qué tiene que salir al final?", "Los 4 kg juntos a 2 m/s: 8 kg m/s. El primero ya aporta 12.")],
];

export const D04_DOUBTS: Pages = [
  [
    d("brazo", "¿El brazo es la distancia al punto de aplicación?", "Solo si la fuerza es perpendicular a esa línea. Si no, es la distancia perpendicular a la recta de la fuerza: r sen θ."),
    d("signo-giro", "¿Qué signo le pongo?", "El que quieras, siempre el mismo. Lo habitual es positivo si hace girar en sentido antihorario."),
  ],
  [
    d("otro-punto", "¿Y si elijo otro punto para los momentos?", "El resultado es el mismo. Solo cambia lo larga que es la cuenta."),
    d("dos-puntos", "¿Puedo tomar momentos en dos puntos?", "Sí. Sirve en lugar de una de las ecuaciones de fuerzas o para comprobar el resultado."),
  ],
  [
    d("articulacion", "¿Qué dirección tiene la fuerza de una articulación?", "No se sabe de antemano. Por eso se ponen dos componentes y las ecuaciones dan su valor y su signo."),
    d("sentido-rozamiento", "¿Cómo sé hacia dónde va el rozamiento?", "Piensa hacia dónde resbalaría el pie sin él. El rozamiento va al contrario."),
  ],
  [
    d("cuatro", "¿Y si tengo cuatro incógnitas?", "Con tres ecuaciones no basta. Busca otra relación: que el deslizamiento sea inminente, por ejemplo, y F_r = μN."),
    d("negativo", "Me sale una fuerza negativa", "Has supuesto el sentido contrario al real. En una normal, además, significa que ahí el cuerpo se despega."),
  ],
  [d("reto-tablon", "¿Cuento el peso del tablón?", "Sí. Actúa en su centro, en x = 4 m, y hace girar hacia la derecha.")],
];

export const D05_DOUBTS: Pages = [
  [
    d("resultante", "¿La normal actúa en un solo punto?", "No, se reparte por toda la base. Se dibuja una sola flecha, la resultante, en el punto que da el mismo momento."),
    d("por-que-c", "Si desliza acelerando, ¿por qué momentos en C?", "Porque el cuerpo acelera. En otro punto habría que añadir el momento de m·a; en C no hace falta."),
  ],
  [
    d("arista", "¿Cuál es la arista de vuelco?", "La del lado hacia el que caería: si empujas hacia la derecha, la de la derecha."),
    d("altura-influye", "¿Influye la altura a la que empujo?", "En el vuelco sí: más arriba, menos fuerza. En el deslizamiento no."),
  ],
  [
    d("masa-vuelco", "¿Un bloque más pesado vuelca antes?", "No. La masa se simplifica: solo cuentan la forma y el coeficiente de rozamiento."),
    d("centro-alto", "¿Por qué vuelca más fácil lo que es alto?", "Porque su centro de masas está más arriba, y con poca inclinación la vertical ya sale de la base."),
  ],
  [
    d("arista-rozamiento", "¿No cuenta el rozamiento al volcar?", "Hace falta para que no deslice, pero pasa por la arista y su momento allí es nulo."),
    d("iguales", "¿Y si los dos valores coinciden?", "Entonces el vuelco y el deslizamiento son inminentes a la vez."),
  ],
  [d("reto-fuerza", "No me dan la fuerza ni la masa", "No hacen falta. Justo cuando desliza, F = μmg; al ponerlo en los momentos, la masa se va.")],
];

export const D06_DOUBTS: Pages = [
  [
    d("cuadrado", "¿Por qué la distancia va al cuadrado?", "Porque la velocidad de cada punto es ωr y la energía depende de la velocidad al cuadrado."),
    d("en-el-eje", "¿Cuenta la masa que está en el eje?", "No: su distancia es cero y no añade momento de inercia."),
  ],
  [
    d("memoria", "¿Tengo que saberlos de memoria?", "Los del disco y la barra conviene. En muchos enunciados el dato viene dado; compruébalo antes."),
    d("altura-cilindro", "¿Importa el largo del cilindro?", "Para su propio eje, no. Solo cuenta lo lejos que está la masa de él."),
  ],
  [
    d("dos-ejes", "¿Cómo paso de un eje a otro si ninguno es C?", "En dos pasos: primero baja a C restando m·d² y después sube al otro eje sumando el suyo."),
    d("paralelos", "¿Y si los ejes no son paralelos?", "Steiner no sirve. Hay que calcular el momento de inercia de otra forma."),
  ],
  [
    d("suma-directa", "¿Puedo sumar los I de cada pieza?", "Solo si todos son respecto del mismo eje. Antes hay que llevarlos a él con Steiner."),
    d("radio-giro", "¿Qué es el radio de giro?", "La distancia a la que habría que poner toda la masa para tener el mismo momento de inercia: I = m k²."),
  ],
  [d("reto-inicial", "¿Cuánto vale en el centro?", "12 · 2² / 12 = 4 kg m². Hasta 7 faltan 3, que pone el término m·d².")],
];

export const D07_DOUBTS: Pages = [
  [
    d("eje-reaccion", "¿Y la fuerza que hace el eje?", "Existe, pero pasa por el eje: su brazo es cero y no da momento."),
    d("unidades", "¿En qué unidades sale α?", "En rad/s², con M en N m e I en kg m²."),
  ],
  [
    d("cuando-iguales", "¿Cuándo son iguales las tensiones?", "Si la polea no tiene masa, o si gira a velocidad constante y sin rozamiento en el eje."),
    d("mayor", "¿Cuál de las dos es mayor?", "La del lado hacia el que acelera: es la que hace girar la polea."),
  ],
  [
    d("patinadora", "¿Por qué una patinadora gira más al cerrar los brazos?", "Acerca masa al eje, su momento de inercia baja y, como L se conserva, la velocidad angular sube."),
    d("energia-extra", "¿De dónde sale la energía que gana?", "Del trabajo de los músculos al acercar los brazos."),
  ],
  [
    d("sentido", "¿Y si elijo mal el sentido?", "Sin rozamiento, la aceleración sale negativa y ya está. Con rozamiento hay que rehacer la cuenta, porque cambia de sentido."),
    d("techo", "¿Qué aguanta la cuerda del techo?", "La suma de las dos tensiones y el peso de la polea. No es el peso de todo, porque hay bloques que aceleran."),
  ],
  [d("reto-freno", "¿Cómo entra el freno?", "Resta: 20 · r − 2 = I α. Primero halla el momento neto que hace falta.")],
];

export const D08_DOUBTS: Pages = [
  [
    d("suma-energias", "¿Se suma a ½mv²?", "En un cuerpo que gira alrededor de un eje fijo, no: ½Iω² ya es toda su energía cinética."),
    d("potencia", "¿Y la potencia de un motor que gira?", "El momento por la velocidad angular: P = M ω."),
  ],
  [
    d("tension-energia", "¿No trabajan las tensiones?", "Sobre cada cuerpo sí, pero en el conjunto se anulan: lo que una quita al bloque se lo da al tambor."),
    d("radio-falta", "No me dan el radio", "Muchas veces no hace falta: con I = ½MR² y ω = v/R, el radio se simplifica."),
  ],
  [
    d("rozamiento-rueda", "¿Hay rozamiento si rueda sin deslizar?", "Al bajar por una rampa, sí: es el que hace girar el cuerpo. No disipa energía porque el punto de contacto no se mueve."),
    d("quien-gana", "¿Por qué gana la esfera?", "Porque tiene la masa más cerca del eje: gasta menos energía en girar y le queda más para avanzar."),
  ],
  [
    d("cual-metodo", "¿Energía o dinámica?", "Si hay alturas y velocidades, energía. Si se piden aceleraciones o tensiones, las ecuaciones de la dinámica."),
    d("disipa", "¿Qué hago si hay rozamiento en el suelo?", "Restar el trabajo del que desliza, como en el tema anterior: F_r por la distancia."),
  ],
  [d("reto-dos-partes", "¿Basta con mgh = ½mv²?", "No, eso vale si desliza sin girar. Aquí hay que añadir ½Iω², que en un cilindro es la mitad de ½mv².")],
];
