import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 5 (motores II y regulación), en el orden de `options`. */
export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "t5-uf": [
    "Con la misma tensión y la mitad de frecuencia el flujo se duplicaría: el núcleo se saturaría.",
    "Subirla aumentaría aún más el flujo. Hay que bajarla.",
    null,
    "Sin tensión no hay flujo ni par.",
  ],
  "t5-60hz": [
    "Gira más despacio: a 50 Hz la velocidad de sincronismo es menor.",
    "El flujo va con U/f. Con menos frecuencia y la misma tensión, sube.",
    "Un 20 % más de flujo lleva el núcleo hacia la saturación: la corriente de vacío crece mucho.",
    null,
  ],
  "t5-arranque": [
    null,
    "Al revés: arranca a baja frecuencia, con poco deslizamiento, y da más par con menos corriente.",
    "Precisamente permite arrancar con carga: da el par nominal desde parado.",
    "El variador alimenta al motor en su conexión de trabajo.",
  ],
  "t5-paralelas": [
    null,
    "El retraso en r/min es el mismo: la frecuencia solo desplaza la curva.",
    "Para dar par, el rotor siempre tiene que ir algo por detrás del campo.",
    "Lo que cambia con la frecuencia es el deslizamiento en tanto por uno, no las r/min de retraso.",
  ],
  "t5-frenado": [
    "Al revés: el campo pasa a ir más despacio que el rotor y lo frena.",
    null,
    "No se desconecta: frena y devuelve energía, que el variador tiene que absorber o disipar.",
    "Cambia la velocidad del campo, y con ella el deslizamiento y el par.",
  ],
  "t5-87hz": [
    "En triángulo, a 50 Hz cada bobina solo necesita 230 V. El variador puede seguir subiendo tensión y frecuencia a la par hasta 400 V, a unos 87 Hz, con el mismo flujo.",
    "A 100 Hz haría falta el doble de tensión, y el variador no pasa de 400 V.",
    null,
    "29 Hz sale de dividir entre raíz de tres en vez de multiplicar.",
  ],
  "t5-87hz-par": [
    "La nominal la da a 50 Hz. A 87 Hz da el mismo par girando más deprisa: más potencia.",
    null,
    "Con el flujo y la corriente nominales el par no baja, y la velocidad sube.",
    "La velocidad sube 87/50 veces, no el doble.",
  ],
  "t5-ventilador": [
    "El caudal va con la velocidad, pero la potencia va con el cubo.",
    "Con el cuadrado va el par. La potencia es el par por la velocidad: va con el cubo.",
    "Va con el cubo: 0,8 por 0,8 por 0,8 son 0,51.",
    null,
  ],
  "t5-no-arranca": [
    "La excitación del síncrono es continua.",
    "La saturación no impide arrancar.",
    null,
    "El par medio es nulo, no negativo: empuja a un lado y a otro.",
  ],
  "t5-como-arranca": [
    "Excitado y parado, el par medio es nulo: no arranca.",
    null,
    "Estrella-triángulo baja la corriente, pero no da par medio con el rotor parado y excitado.",
    "Se arranca: como motor de inducción o con un variador.",
  ],
  "t5-curva-v": [
    null,
    "Sobreexcitado cede reactiva, y esa reactiva añade corriente.",
    "Subexcitado absorbe reactiva, y esa reactiva añade corriente.",
    "Sin excitación absorbe mucha reactiva para crear el campo: la corriente es grande.",
  ],
  "t5-sobreexcitado": [
    "Absorbe reactiva cuando está subexcitado.",
    "Solo no intercambia reactiva con la excitación justa, a factor de potencia 1.",
    "La velocidad es la de sincronismo: la excitación no la cambia.",
    null,
  ],
  "t5-condensador": [
    "Hace lo mismo que un banco de condensadores, pero es una máquina rotativa.",
    "Un generador de inducción absorbe reactiva: hace justo lo contrario.",
    null,
    "Un transformador con tomas regula la tensión, pero no cede reactiva.",
  ],
  "t5-condensador-banco": [
    null,
    "Sobreexcitado cede reactiva y subexcitado la absorbe: puede hacer las dos cosas.",
    "Sin excitación no tendría tensión interna: es la excitación la que fija su reactiva.",
    "Por escalones va el banco de condensadores. El síncrono la ajusta de forma continua.",
  ],
  "t5-grupo-velocidad": [
    "El variador no puede imponer la velocidad: el síncrono está enganchado a la red.",
    null,
    "La carga cambia el par, no la velocidad, que está fijada por el sincronismo.",
    "El par del motor cambia la potencia, no la velocidad.",
  ],
  "t5-grupo-frecuencia": [
    "La velocidad la fija el generador síncrono, enganchado a la red.",
    "Sube, porque sube el par del motor a la misma velocidad.",
    "Sube el deslizamiento del motor, y con él el par y la potencia.",
    null,
  ],
  "t5-iq": [
    null,
    "El flujo lo controla la corriente del eje d.",
    "La frecuencia la da el variador. La corriente del eje q da el par.",
    "La tensión se ajusta para que circulen las corrientes que se piden.",
  ],
  "t5-id": [
    "Con imanes, la corriente del eje q da el par. Una I_d negativa no aporta par y gasta corriente.",
    null,
    "Para arrancar hace falta par, que da la corriente del eje q.",
    "A baja velocidad conviene I_d = 0, para tener el máximo par por amperio.",
  ],
  "t5-universal": [
    "Con imanes el campo no se invertiría al invertir la corriente: en alterna no daría par medio.",
    "No lleva rectificador: funciona directamente en alterna.",
    null,
    "Es un motor de colector en serie, no de inducción.",
  ],
  "t5-universal-uso": [
    "Al revés: su velocidad cae mucho con la carga.",
    "Tiene colector y escobillas.",
    "Se usa en potencias pequeñas: taladros, batidoras, aspiradoras.",
    null,
  ],
  "t5-dahlander": [
    null,
    "Da solo dos velocidades fijas.",
    "Cambia de velocidad con contactores, sin variador.",
    "Tiene un solo rotor de jaula: lo que cambia es la conexión del estátor.",
  ],
};
