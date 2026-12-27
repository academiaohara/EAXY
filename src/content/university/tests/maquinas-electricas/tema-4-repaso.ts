import { paso, porque, pregunta, r, repartir, type RepasoEntry } from "./repaso";

/** Tema 4. Generadores (II): preguntas de los PDF de test (colecciones y exámenes de otros años). */
const ENTRIES: RepasoEntry[] = [
  pregunta(
    "t4r-condensador-30",
    "diagrama-capacidad",
    "Un generador síncrono de 30 MVA, con $X_s = 1{,}2$ pu y factor de potencia nominal igual a 0,8, se va a utilizar como condensador síncrono. ¿Cuál es la máxima reactiva que puede ceder?",
    ["24 Mvar", "30 Mvar", "28,8 Mvar", "Depende de la potencia activa que tenga que desarrollar"],
    0,
    [
      paso("La excitación máxima es la del punto nominal: corriente 1 pu con factor de potencia 0,8 inductivo.", r`\vec E_0 = 1 + j \cdot 1{,}2 \cdot (0{,}8 - j \cdot 0{,}6) = 1{,}72 + j \cdot 0{,}96 \paso{módulo} E_{0,máx} \approx 1{,}97`),
      paso("Como condensador síncrono no da activa: la caída está en fase con la tensión y la reactiva sale directa.", r`Q = \frac{E_{0,máx} - U}{X_s} = \frac{1{,}97 - 1}{1{,}2} \approx 0{,}81\ \text{pu}`),
      paso("En megavares:", r`Q \approx 0{,}81 \cdot 30 \approx 24\ \text{Mvar}`),
    ],
    [
      null,
      "Para dar 30 Mvar haría falta más excitación de la nominal: lo limita el rotor, no el estátor.",
      "Es 30 por 0,96: no sale de ninguna cuenta del límite del rotor.",
      "Como condensador síncrono no desarrolla activa.",
    ],
    [
      porque(2, "t4r-condensador-30-rotor", "¿Por qué limita el rotor y no el estátor?", [
        ["Con 24 Mvar la corriente del estátor es 0,8 pu: no llega a la nominal."],
        ["Pero la excitación ya está en su máximo.", r`I = \frac{24}{30} = 0{,}8\ \text{pu}`],
      ], "Lo frena el calentamiento del rotor."),
    ],
  ),
  pregunta(
    "t4r-inductor-adelantado",
    "diagrama-capacidad",
    "Indíquese cuándo es cierta la siguiente afirmación: «El circuito inductor de una máquina síncrona está más cerca del límite térmico con factor de potencia adelantado que con factor de potencia atrasado»",
    ["Siempre", "Si la máquina está funcionando como motor", "Si la máquina está funcionando como generador", "Nunca"],
    1,
    [
      paso("El inductor se calienta más cuanto más excitada está la máquina, es decir, cuanta más reactiva cede."),
      paso("Un motor con corriente adelantada cede reactiva: está sobreexcitado. Un generador cede reactiva con corriente atrasada."),
    ],
    [
      "Para un generador es al revés.",
      null,
      "Un generador con corriente adelantada absorbe reactiva: está subexcitado.",
      "Para un motor sí es cierta.",
    ],
    [
      porque(2, "t4r-inductor-adelantado-convenio", "¿Por qué cambia de motor a generador?", [
        ["En el motor se mide la corriente que entra; en el generador, la que sale."],
        ["Una misma corriente adelantada significa cosas opuestas en cada convenio."],
      ], "Lo que cuenta es si cede reactiva."),
    ],
  ),
  pregunta(
    "t4r-fdp-07",
    "potencia-factor-nominales",
    "Se quiere hacer funcionar un alternador, cuyo factor de potencia nominal es 0,8, con factor de potencia 0,7 inductivo. En ese caso",
    [
      "La corriente estatórica será inferior a la nominal, para que no se sobrecargue el inductor",
      "Tanto la corriente rotórica como la estatórica serán las nominales",
      "La corriente rotórica será inferior a la nominal, para que no se sobrecargue el inducido",
      "Es inadmisible dicho funcionamiento",
    ],
    0,
    [
      paso("Con más reactiva cedida, la misma corriente del estátor pide más excitación que en el punto nominal.", r`\vec E_0 = \vec U + j \cdot X_s \cdot \vec I`),
      paso("La excitación no puede pasar de la nominal: hay que bajar la corriente del estátor por debajo de la nominal."),
    ],
    [
      null,
      "Con la corriente nominal y 0,7, la excitación pasaría de la nominal.",
      "El que se sobrecarga es el inductor, no el inducido.",
      "Es admisible, bajando la corriente.",
    ],
    [
      porque(1, "t4r-fdp-07-diagrama", "¿Cómo se ve en el diagrama de capacidad?", [
        ["Con un factor de potencia más bajo que el nominal se entra en la zona que limita el círculo del rotor."],
        ["Ese círculo queda por dentro del del estátor."],
      ], "Por eso hay que bajar la corriente."),
    ],
  ),
  pregunta(
    "t4r-regulador-misiones",
    "perder-una-linea",
    "¿Cuáles son las misiones principales del regulador de tensión de un generador síncrono?",
    [
      "Limitar la corriente en caso de cortocircuito y variar la potencia reactiva intercambiada con la red",
      "Limitar la corriente en caso de cortocircuito y variar la potencia activa entregada a la red",
      "Mejorar la estabilidad y limitar la corriente en caso de cortocircuito",
      "Mejorar la estabilidad y variar la potencia reactiva intercambiada con la red",
    ],
    3,
    [
      paso("El regulador actúa sobre la excitación. Con ella decide la reactiva que se intercambia con la red."),
      paso("Ante un defecto, sube la excitación y la activa máxima: mejora la estabilidad.", r`P_{máx} = \frac{3 \cdot E_0 \cdot U}{X_s}`),
    ],
    [
      "En un cortocircuito el regulador sube la excitación, así que no limita la corriente.",
      "La activa la decide la turbina, y la corriente de defecto no la limita.",
      "La corriente de defecto no la limita: la sube al forzar la excitación.",
      null,
    ],
    [
      porque(2, "t4r-regulador-misiones-forzar", "¿No es peligroso subir la excitación en un cortocircuito?", [
        ["Sube algo la corriente de defecto, pero las protecciones la despejan enseguida."],
        ["A cambio, el generador no pierde el sincronismo."],
      ], "Se prioriza la estabilidad."),
    ],
  ),
];

export const { questions: TEMA_4_REPASO, doubts: DUDAS_TEMA_4_REPASO, why: OPCIONES_TEMA_4_REPASO } = repartir(ENTRIES);
