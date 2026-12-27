import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 2 de Mecánica y Termodinámica (dinámica de la partícula), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const B01_DOUBTS: Pages = [
  [
    d("inercial", "¿Qué es un sistema de referencia inercial?", "Uno que no acelera ni gira. Dentro de un coche que frena, los objetos se van hacia delante sin que nadie los empuje: ahí la primera ley no se cumple."),
    d("accion-reaccion", "Si son iguales y contrarias, ¿por qué se mueve algo?", "Porque actúan sobre cuerpos distintos. En el diagrama de cada cuerpo solo entra una de las dos."),
  ],
  [
    d("reaccion-peso", "¿La normal es la reacción del peso?", "No. La reacción del peso es la fuerza con la que el cuerpo atrae a la Tierra. La de la normal es la fuerza del cuerpo contra el suelo."),
    d("fuerza-velocidad", "¿Se dibuja una fuerza en el sentido en que se mueve?", "No, si nada empuja. Una caja que desliza después de soltarla solo tiene el peso, la normal y el rozamiento."),
  ],
  [
    d("subir-bajar", "¿Importa si el ascensor sube o baja?", "No, importa la aceleración. Un ascensor que sube frenando acelera hacia abajo y la normal es menor que el peso."),
    d("normal-negativa", "¿Qué significa que la normal salga negativa?", "Que el suelo tendría que tirar del cuerpo hacia abajo, y no puede: en realidad se ha despegado."),
  ],
  [
    d("eje-aceleracion", "¿Por qué un eje en la dirección de la aceleración?", "Porque así la aceleración aparece en una sola ecuación y en la otra la suma es cero."),
    d("signos", "¿Cómo se ponen los signos?", "Positivas las fuerzas que van en el sentido del eje y negativas las contrarias. Las letras P, N o T son módulos, siempre positivos."),
  ],
  [d("reto-suma", "¿Las tres fuerzas tienen que sumar cero?", "Solo en el eje y. En el eje x tienen que sumar la masa por la aceleración, 2 · 1 = 2 N.")],
];

export const B02_DOUBTS: Pages = [
  [
    d("mismo-angulo", "¿Por qué es el mismo ángulo α?", "El peso es perpendicular a la horizontal y el otro eje, al plano. Dos rectas perpendiculares a los lados de un ángulo forman ese mismo ángulo."),
    d("ejes-normales", "¿Se pueden usar los ejes horizontal y vertical?", "Sí, pero la aceleración tendría dos componentes y habría que descomponer también la normal."),
  ],
  [
    d("masa", "¿Un bloque más pesado baja más deprisa?", "Sin rozamiento, no. Pesa más, pero también cuesta más acelerarlo, y la masa se simplifica."),
    d("noventa", "¿Qué pasa con 90°?", "El plano es vertical: la normal se anula y la aceleración es g, como en la caída libre."),
  ],
  [
    d("horizontal-coseno", "¿Por qué F cos α va a lo largo del plano?", "Porque el ángulo entre la horizontal y el plano es α. Si el plano fuera horizontal, toda la fuerza iría a lo largo de él."),
    d("tirar", "¿Y si la fuerza se aleja del plano?", "Entonces resta en la normal: el bloque queda menos apretado contra el plano."),
  ],
  [
    d("sentido", "¿Y si no sé si sube o baja?", "Elige un sentido. Sin rozamiento, si la aceleración sale negativa, es que va al revés. Con rozamiento hay que rehacer la cuenta, porque también cambia el sentido del rozamiento."),
    d("sujetar", "¿La fuerza que lo sujeta es siempre mg sen α?", "Solo si es paralela al plano y no hay rozamiento."),
  ],
  [d("reto-seno", "¿Qué relación hay entre la aceleración y el ángulo?", "Sin rozamiento, a = g sen α. Hay que buscar el ángulo cuyo seno vale 5/10.")],
];

export const B03_DOUBTS: Pages = [
  [
    d("igual-que-empuje", "¿Por qué el rozamiento es igual a lo que empujo?", "Porque la caja está en reposo: su aceleración es nula y las fuerzas horizontales se compensan."),
    d("superficie", "¿Depende del tamaño de la superficie de contacto?", "En este modelo, no. Solo del tipo de superficies, que da el coeficiente, y de la normal."),
  ],
  [
    d("andar", "¿Al andar el rozamiento también va hacia delante?", "Sí. El pie empuja el suelo hacia atrás y no resbala; el suelo empuja el pie hacia delante."),
    d("estatico-dinamico", "En la plataforma, ¿es estático o dinámico?", "Estático, porque la caja no desliza sobre la plataforma, aunque las dos se muevan respecto al suelo."),
  ],
  [
    d("masa-angulo", "¿El ángulo depende de la masa?", "No. Al igualar las dos fuerzas, la masa y g se simplifican."),
    d("medir", "¿Para qué sirve?", "Para medir el coeficiente: se inclina el plano poco a poco y se anota el ángulo en el que el bloque empieza a deslizar."),
  ],
  [
    d("un-solo-coeficiente", "¿Y si solo dan un coeficiente?", "Se usa el mismo para el máximo estático y para el deslizamiento."),
    d("inminente", "¿Qué quiere decir deslizamiento inminente?", "Que está a punto de deslizar: el rozamiento es el máximo estático y la aceleración sigue siendo cero."),
  ],
  [d("reto-maximo", "¿Por dónde empiezo?", "Por el máximo estático: 0,4 · 50 N. Compáralo con cada una de las dos fuerzas para saber si la caja se mueve.")],
];

export const B04_DOUBTS: Pages = [
  [
    d("tension-igual", "¿Por qué la tensión es la misma a los dos lados?", "Porque la polea no tiene masa ni rozamiento. Si tuviera masa, haría falta una diferencia de tensiones para hacerla girar."),
    d("tension-entre", "¿Entre qué valores está la tensión?", "Entre los dos pesos: tiene que ser mayor que el del cuerpo que sube y menor que el del que baja."),
  ],
  [
    d("dos-tramos", "¿Por qué la mitad?", "Para subir la polea 1 m hay que acortar los dos tramos 1 m cada uno: en total, 2 m de cuerda."),
    d("gratis", "¿Se gana fuerza gratis?", "No. Se hace la mitad de fuerza, pero se recoge el doble de cuerda."),
  ],
  [
    d("interna", "¿Por qué desaparece la tensión?", "Porque tira hacia delante de un bloque y hacia atrás del otro. En el conjunto, las dos se anulan."),
    d("peso-m1", "¿Y el peso del bloque de la mesa?", "Lo compensa la normal. Solo influye en el rozamiento y en la masa que hay que acelerar."),
  ],
  [
    d("positivo-cada-uno", "¿Puede ser positivo hacia abajo en un cuerpo y hacia arriba en otro?", "Sí. El sentido positivo sigue la cuerda: si uno baja, el otro sube, y los dos tienen la misma a."),
    d("equilibrio-rango", "¿Y si piden entre qué valores hay equilibrio?", "Se hacen los dos casos límite: a punto de subir y a punto de bajar. Cambia el sentido del rozamiento."),
  ],
  [d("reto-cuerda", "¿Cómo lo relaciono?", "La cuerda mide siempre lo mismo. Si el tramo de B se alarga 4 m, los dos tramos de la polea móvil se acortan 4 m entre los dos.")],
];

export const B05_DOUBTS: Pages = [
  [
    d("adelante", "¿Por qué el rozamiento empuja hacia delante al de arriba?", "Porque sin rozamiento se quedaría atrás. La fuerza evita ese deslizamiento, así que va hacia delante."),
    d("peso-abajo", "¿Pongo el peso de m en el diagrama de M?", "No. Sobre M actúa la normal que le hace m, que aquí tiene el mismo valor que su peso."),
  ],
  [
    d("masa-arriba", "¿La aceleración máxima depende de la masa de arriba?", "No: m se simplifica. Sí influye en la fuerza que hay que hacer, porque hay más masa que mover."),
    d("tirar-arriba", "¿Y si se tira del bloque de arriba?", "Se hace igual, pero ahora el rozamiento arrastra al de abajo hacia delante y frena al de arriba."),
  ],
  [
    d("menor-angulo", "¿Es mejor una cuña más afilada?", "Sí: con un ángulo menor hace falta menos fuerza, pero hay que meterla más para subir lo mismo."),
    d("sale-sola", "¿La cuña se saldría al dejar de empujar?", "Sin rozamiento, sí. Con rozamiento suficiente se queda en su sitio."),
  ],
  [
    d("cual-elijo", "¿De qué bloque hago el diagrama?", "Del que no recibe la fuerza aplicada: en horizontal solo tiene el rozamiento."),
    d("exteriores", "¿Qué son las fuerzas exteriores?", "Las que vienen de fuera del conjunto: el peso, el suelo y la fuerza aplicada. El rozamiento entre los dos bloques es interno."),
  ],
  [d("reto-dos-pasos", "¿Qué calculo primero?", "La aceleración máxima del bloque de arriba, μₑg. Después, la fuerza que da esa aceleración a los dos bloques.")],
];

export const B06_DOUBTS: Pages = [
  [
    d("centrifuga", "¿Y la fuerza centrífuga?", "Vista desde el suelo no existe. Se siente dentro del vehículo que gira, porque ese sistema de referencia no es inercial."),
    d("uniforme", "Si la rapidez es constante, ¿por qué hay fuerza?", "Porque cambia la dirección de la velocidad, y eso ya es una aceleración."),
  ],
  [
    d("arriba-no-cae", "¿Por qué no se cae arriba?", "El peso sí la acelera hacia abajo, pero va tan deprisa que esa caída solo curva su trayectoria."),
    d("pierde-contacto", "¿Cómo sé si pierde el contacto?", "Se despeja la normal. Si sale negativa, la pista tendría que tirar de la bola, así que ya se ha separado."),
  ],
  [
    d("cono-noventa", "¿La cuerda puede quedar horizontal?", "No: hace falta una componente vertical de la tensión que compense el peso."),
    d("masa-peralte", "¿El peralte depende de la masa del coche?", "No. La masa se simplifica al dividir las dos ecuaciones."),
  ],
  [
    d("signo-centro", "¿Qué signo lleva cada fuerza?", "Positivo si apunta hacia el centro. Lo que importa es dónde está el centro, no si es arriba o abajo."),
    d("inclinado", "¿Y en un punto intermedio?", "Se proyecta el peso sobre el radio: aparece mg por el coseno del ángulo con la vertical."),
  ],
  [d("reto-dos-fuerzas", "¿Qué fuerzas hay arriba?", "Dos, el peso y la normal, las dos hacia abajo. Entre las dos tienen que dar mv²/R.")],
];

export const B07_DOUBTS: Pages = [
  [
    d("menos", "¿Qué significa el signo menos?", "Que la fuerza es contraria a la deformación. Si solo necesitas el módulo, usa kx y pon el sentido en el dibujo."),
    d("unidades", "¿Se puede usar x en centímetros?", "No si k está en N/m: hay que pasarla a metros."),
  ],
  [
    d("mismo-periodo", "¿El período cambia al colgarlo en vertical?", "No. El peso solo desplaza el punto de equilibrio."),
    d("medir-k", "¿Así se puede medir k?", "Sí: se cuelga una masa conocida, se mide el alargamiento y se despeja k = mg/x."),
  ],
  [
    d("amplitud-periodo", "¿Si lo estiro más tarda más?", "No. Recorre más distancia, pero va más deprisa, y el período es el mismo."),
    d("seno-coseno", "¿Seno o coseno?", "Los dos valen; cambia la fase. Si se suelta en reposo desde un extremo, con el coseno la fase es 0 o π."),
  ],
  [
    d("angulo-radianes", "¿La calculadora en grados o en radianes?", "En radianes: ω va en rad/s."),
    d("tiempo-punto", "¿Cómo hallo el tiempo hasta un punto?", "Se iguala x(t) a esa posición y se despeja el ángulo. De las soluciones, se toma la primera con t positivo."),
  ],
  [d("reto-amplitud", "¿Cuál es la amplitud?", "La distancia entre el punto en el que se suelta y el de equilibrio. Por debajo del equilibrio baja otro tanto.")],
];

export const B08_DOUBTS: Pages = [
  [
    d("sentido-l", "¿Cómo sé si sale o entra?", "Con la regla de la mano derecha: los dedos giran de r hacia v y el pulgar señala L. Si el giro es antihorario, sale hacia ti."),
    d("unidad-l", "¿En qué se mide?", "En kg m²/s: masa por velocidad por distancia."),
  ],
  [
    d("signo-m", "¿Hacia dónde va el momento del peso?", "En el dibujo, el peso hace girar la bola en sentido horario, así que su momento entra en el papel."),
    d("respecto-otro", "¿Respecto a otro punto la tensión tendría momento?", "Sí, en general. Por eso se elige O en el punto de suspensión."),
  ],
  [
    d("circular", "¿Y si la órbita es circular?", "La distancia no cambia, así que la velocidad tampoco: es un movimiento uniforme."),
    d("p-conserva", "¿También se conserva la cantidad de movimiento?", "No: hay una fuerza y la velocidad cambia. Solo se conserva el momento angular respecto a O."),
  ],
  [
    d("cuerda", "¿Al recoger la cuerda se conserva?", "Sí, si pasa por el centro: la tensión apunta siempre a ese punto."),
    d("no-perpendicular", "¿Y si la velocidad no es perpendicular?", "Se usa solo la componente perpendicular al radio, v sen θ."),
  ],
  [d("reto-mitad", "¿Qué se conserva aquí?", "El producto r · v entre los dos extremos de la elipse, porque en ellos la velocidad es perpendicular al radio.")],
];
