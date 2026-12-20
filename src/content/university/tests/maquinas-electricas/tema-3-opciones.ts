import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 3 (motores de inducción I), en el orden de `options`. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "t3-sincronismo": [
    "3 000 r/min es la de 2 polos, un solo par. 4 polos son 2 pares y el campo va a la mitad.",
    null,
    "1 000 r/min es la de 6 polos.",
    "750 r/min es la de 8 polos.",
  ],
  "t3-no-sincronismo": [
    "Aunque no hubiera rozamiento, no llegaría: en sincronismo el rotor no corta flujo y no tiene par.",
    "El campo gira siempre a la velocidad de sincronismo, haga lo que haga el rotor.",
    null,
    "Que llegue o no al sincronismo no tiene nada que ver con la saturación del núcleo.",
  ],
  "t3-fases": [
    null,
    "Al cambiar dos fases cambia el orden de fases, y con él el sentido de giro del campo.",
    "Sigue teniendo campo giratorio, solo que al revés: frena y arranca en el otro sentido.",
    "La velocidad del campo depende de la frecuencia y de los polos, no del orden de las fases.",
  ],
  "t3-frecuencia-rotor": [
    "Eso sería con el rotor parado. Girando, el rotor ve pasar el campo más despacio.",
    "Esa es la frecuencia de giro del rotor en polos eléctricos, no la de sus corrientes.",
    "Solo sería 0 en sincronismo, y el motor nunca llega a él.",
    null,
  ],
  "t3-dos-formas": [
    "También se crea con bobinas fijas y corrientes trifásicas: así lo hace el estátor de cualquier motor de inducción.",
    null,
    "Con continua en bobinas fijas el campo es fijo. Solo gira si se hace girar el electroimán.",
    "La jaula no crea el campo giratorio: lo sigue.",
  ],
  "t3-armonicos": [
    "La corriente escala toda la onda por igual, armónicos incluidos: el porcentaje no cambia.",
    "En vacío la onda es más pequeña, pero con la misma forma.",
    null,
    "Los armónicos de espacio salen de cómo está repartido el devanado en las ranuras, no de la frecuencia.",
  ],
  "t3-distribuido": [
    null,
    "Al acortar el paso las cabezas de bobina son más cortas, pero no es para eso: lo que se busca es una onda más senoidal.",
    "La corriente de vacío no se quiere aumentar: interesa que sea pequeña.",
    "Los polos dependen de cómo se conectan los grupos de bobinas, no del reparto en ranuras.",
  ],
  "t3-r2s": [
    "La rama magnetizante representa el flujo del entrehierro y las pérdidas en el hierro.",
    "Esa reactancia es del flujo de dispersión del estátor, no del rotor ni de la carga.",
    "R_1 es la resistencia de las bobinas del estátor.",
    null,
  ],
  "t3-arranque": [
    "Con el rotor parado el deslizamiento es 1 y la impedancia muy baja: la corriente es varias veces la nominal.",
    null,
    "Tiene par de arranque: por eso arranca solo.",
    "Parado, el deslizamiento vale 1, no 0.",
  ],
  "t3-jaula-pierde": [
    "La fracción 1 − s es la que pasa a potencia mecánica.",
    "Solo pasaría con deslizamiento 0,5, un caso muy raro.",
    null,
    "El cobre tiene resistencia: la jaula siempre se queda con la fracción s, sea del material que sea.",
  ],
  "t3-s-pequeno": [
    null,
    "Un deslizamiento pequeño hace que gire casi en sincronismo, más deprisa, no más despacio.",
    "Para más par de arranque hace falta más resistencia en el rotor, y eso da más deslizamiento.",
    "El deslizamiento pequeño baja las pérdidas, pero el motor sigue necesitando ventilación.",
  ],
  "t3-vacio": [
    "Las pérdidas mecánicas son pequeñas y piden corriente activa. El grueso de la corriente de vacío es magnetizante.",
    "El tipo de rotor no la cambia: lo que pide corriente es el entrehierro.",
    "En vacío la frecuencia del rotor es casi 0. No influye en la corriente de vacío.",
    null,
  ],
  "t3-tension-par": [
    "El par va con el cuadrado de la tensión, no con la tensión.",
    null,
    "Sí cambia: el par va con el cuadrado de la tensión.",
    "Con menos tensión hay menos flujo y menos par, no más.",
  ],
  "t3-tension-desliz": [
    "Con menos tensión el motor necesita más deslizamiento para dar el mismo par.",
    "Para el mismo par con menos tensión, el deslizamiento tiene que subir.",
    null,
    "Con deslizamiento 0 no hay par, y la carga sigue pidiendo par.",
  ],
  "t3-estrella-triangulo": [
    null,
    "En estrella cada bobina recibe la tensión entre raíz de tres. La corriente de línea baja tres veces, no dos.",
    "Cada bobina baja raíz de tres, pero la corriente de línea baja otro raíz de tres al pasar de triángulo a estrella: en total, tres.",
    "Si fueran iguales, el arranque estrella-triángulo no serviría de nada.",
  ],
  "t3-placa": [
    "En triángulo cada bobina recibiría 400 V y solo aguanta 230 V.",
    "En triángulo cada bobina recibiría 400 V y solo aguanta 230 V.",
    "En triángulo las bobinas se pasarían de tensión: tiene que ir en estrella.",
    null,
  ],
  "t3-bobinado": [
    "Es al revés: la jaula es la barata y robusta. El bobinado lleva anillos y escobillas.",
    null,
    "El estátor siempre se alimenta: es el que crea el campo giratorio.",
    "La corriente de vacío depende del entrehierro, no del tipo de rotor.",
  ],
  "t3-ventilador": [
    "El variador fija la velocidad: el motor no se embala.",
    "Con su par nominal pide su corriente nominal, gire a la velocidad que gire.",
    null,
    "El ventilador va en el eje: a baja velocidad sopla menos y el motor se calienta.",
  ],
  "t3-ip": [
    null,
    "La clase térmica va con letras (B, F, H), no con IP.",
    "El rendimiento va con otra clase, IE.",
    "La altura del eje es el tamaño constructivo, por ejemplo 160.",
  ],
  "t3-tamano": [
    "La potencia se da aparte, en kW. El mismo tamaño puede llevar potencias distintas.",
    "Los polos no aparecen en el tamaño.",
    "La velocidad viene en la placa, en r/min.",
    null,
  ],
  "t3-polos-tamano": [
    "El de 2 polos gira más deprisa y necesita menos par para la misma potencia: es más pequeño.",
    null,
    "Para la misma potencia, el más lento necesita más par, y el par pide tamaño.",
    "La tensión no cambia el tamaño: lo que manda es el par.",
  ],
};
