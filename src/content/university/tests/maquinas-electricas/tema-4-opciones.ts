import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 4 (generación y explotación), en el orden de `options`. */
export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "t4-inducido": [
    "Una recta horizontal sería un tope de potencia activa, como el de la turbina.",
    null,
    "Esa circunferencia es la del límite del rotor, la corriente de excitación. El inducido limita la potencia aparente.",
    "Una recta vertical sería un tope de reactiva fijo. El inducido limita la potencia aparente en cualquier dirección.",
  ],
  "t4-poca-p": [
    "El inducido limita la potencia aparente. Con poca activa todavía queda margen de corriente.",
    "La turbina limita la activa, y aquí se pide poca.",
    null,
    "La frecuencia la fija la red: no limita la reactiva.",
  ],
  "t4-subexcitado": [
    "La turbina limita la activa, sea cual sea la reactiva.",
    "Subexcitado el rotor lleva poca corriente: no se calienta.",
    "Sí hay uno: con E_0 pequeña la potencia máxima baja y el ángulo se acerca a 90°.",
    null,
  ],
  "t4-fp-nominal": [
    "Para ceder más reactiva hace falta más corriente de excitación: el rotor crece, no se reduce.",
    "Con el mismo estátor, la misma potencia aparente: con 0,8 hay menos activa, no más.",
    "Cambia el reparto entre activa y reactiva, y el tamaño del rotor.",
    null,
  ],
  "t4-sn": [
    "La turbina fija la activa máxima, no la aparente.",
    null,
    "La frecuencia la fija la red: no decide la potencia de la máquina.",
    "Los polos fijan la velocidad, no la potencia aparente.",
  ],
  "t4-linea": [
    "Con una sola línea la reactancia hasta la red sube. Para dar la misma activa, el ángulo de carga sube.",
    "Cambian la reactancia hasta la red, el ángulo y la reactiva.",
    null,
    "La frecuencia la impone la red.",
  ],
  "t4-aislada": [
    null,
    "La carga pide potencia, pero no fija ni la frecuencia ni la tensión: lo hacen los reguladores del grupo.",
    "Es una instalación aislada: no hay red.",
    "La excitación fija la tensión. La frecuencia depende de la velocidad, y esa la fija el regulador de velocidad.",
  ],
  "t4-jaula-q": [
    "No tiene excitación propia: el campo lo crea la red con corriente reactiva.",
    "No puede: necesita la reactiva de la red para magnetizarse.",
    "Siempre absorbe reactiva, la que necesita para magnetizarse.",
    null,
  ],
  "t4-por-que-sincronos": [
    null,
    "Los de inducción suelen ser más baratos. El problema es que no regulan la reactiva.",
    "Sí pueden: un generador de inducción gira justamente por encima del sincronismo.",
    "Los de jaula no llevan escobillas.",
  ],
  "t4-genera": [
    "Por debajo del sincronismo funciona como motor: toma potencia de la red.",
    "Justo en sincronismo no hay corriente en el rotor ni par.",
    null,
    "Solo genera con deslizamiento negativo, por encima del sincronismo.",
  ],
  "t4-dfig-super": [
    "Eso pasa por debajo del sincronismo. Por encima, el rotor también entrega potencia.",
    null,
    "Lleva la potencia del rotor, s veces la del estátor.",
    "Trabaja a la frecuencia del rotor, s por 50 Hz: unos pocos hercios.",
  ],
  "t4-dfig-convertidor": [
    "Trabaja a la frecuencia del rotor, que es pequeña. Y la frecuencia no es lo que fija su tamaño.",
    "El rotor sí lleva corriente: la que le da el convertidor para controlar la máquina.",
    "El estátor va directo a la red, sin pasar por el convertidor.",
    null,
  ],
  "t4-viento": [
    "La potencia va con el cubo de la velocidad: más masa de aire por segundo y cada kilo con más energía.",
    "Con el cuadrado sería la energía de cada kilo de aire. Además pasa el doble de aire por segundo: es el cubo.",
    null,
    "Más viento lleva más potencia: con el cubo de la velocidad.",
  ],
  "t4-betz": [
    null,
    "Nunca: si la turbina sacara toda la energía, el aire se pararía detrás y no dejaría pasar más.",
    "Depende de la relación entre la velocidad de las puntas y la del viento.",
    "La relación de la multiplicadora es de velocidades de giro. El coeficiente de potencia mide la energía que se saca del viento.",
  ],
  "t4-multiplicadora": [
    "La frecuencia la fija la red. La multiplicadora cambia velocidades de giro.",
    null,
    "La reactiva se compensa con condensadores o con el convertidor, no con engranajes.",
    "La sube, no la baja: las palas giran despacio.",
  ],
};
