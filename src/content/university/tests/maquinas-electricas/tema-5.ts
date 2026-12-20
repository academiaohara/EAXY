import type { TestQuestion } from "../types";

/** Tema 5. Motores II: variadores, síncronos y especiales. */
export const TEMA_5: TestQuestion[] = [
  {
    id: "t5-uf",
    lesson: "variador-uf",
    q: "Un variador $U/f$ baja la frecuencia a la mitad. ¿Qué hace con la tensión?",
    options: ["La mantiene en su valor nominal, para no perder par", "La sube para compensar", "La baja a la mitad, para mantener el flujo", "La anula"],
    answer: 2,
    steps: [
      {
        say: "Como en un transformador, la tensión de cada fase fija el flujo del motor (kw es el factor de devanado):",
        tex: String.raw`U \approx 4{,}44 \cdot f \cdot N \cdot k_w \cdot \Phi \paso{Despejo el flujo} \Phi = \frac{U}{4{,}44 \cdot f \cdot N \cdot k_w}`,
      },
      {
        say: "Si la frecuencia bajara a la mitad con la misma tensión, el flujo se duplicaría y el motor se saturaría.",
      },
      {
        say: "Bajando la tensión también a la mitad, el cociente, y con él el flujo, se mantiene:",
        tex: String.raw`\frac{U/\cancel{2}}{f/\cancel{2}} \paso{Se van los dos medios} \frac{U}{f}`,
      },
    ],
  },
  {
    id: "t5-60hz",
    lesson: "variador-uf",
    q: "Un motor de 60 Hz se conecta a una red de 50 Hz con su misma tensión. ¿Qué pasa?",
    options: [
      "Gira más deprisa, un 20 % por encima de lo nominal",
      "El flujo baja un 20 % y el motor pierde par",
      "Nada importante: la tensión es la misma",
      "El flujo sube un 20 % y crece la corriente de vacío",
    ],
    answer: 3,
    steps: [
      {
        say: "El flujo es la tensión entre la frecuencia, salvo una constante del devanado:",
        tex: String.raw`\Phi = \frac{U}{4{,}44 \cdot f \cdot N \cdot k_w}`,
      },
      {
        say: "Con la misma tensión, al comparar se va todo menos la frecuencia, que queda invertida:",
        tex: String.raw`\frac{\Phi_{50}}{\Phi_{60}} = \frac{\cancel{U}}{\cancel{4{,}44} \cdot 50 \cdot \cancel{N} \cdot \cancel{k_w}} \cdot \frac{\cancel{4{,}44} \cdot 60 \cdot \cancel{N} \cdot \cancel{k_w}}{\cancel{U}} \paso{Se van U, N, kw y el 4,44} \frac{60}{50} = 1{,}2`,
      },
      {
        say: "Un 20 % más de flujo lleva el núcleo más allá del codo: la corriente magnetizante crece mucho más de un 20 % y el motor se calienta.",
      },
    ],
  },
  {
    id: "t5-arranque",
    lesson: "variador-uf",
    q: "Frente al arranque directo, arrancar con un variador $U/f$…",
    options: [
      "da el par nominal, o más, con una corriente cercana a la nominal",
      "da más corriente con menos par, como un arranque estrella-triángulo",
      "no permite arrancar con la carga ya acoplada",
      "obliga a conectar el motor en estrella al arrancar",
    ],
    answer: 0,
    steps: [
      {
        say: "En el arranque directo el rotor parado tiene deslizamiento 1: corriente de 5 a 8 veces la nominal y un factor de potencia bajo.",
      },
      {
        say: "El variador empieza con una frecuencia baja y la tensión en la misma proporción: el flujo es el nominal.",
        tex: String.raw`\frac{U}{f} = \frac{U_n}{f_n}`,
      },
      {
        say: "A esa frecuencia el campo gira muy despacio: el rotor parado solo se retrasa unas decenas de r/min respecto a él, como en marcha normal.",
        tex: String.raw`n_1 = \frac{60 \cdot f}{p} \paso{Con 1,5 Hz y 2 pares de polos} n_1 = \frac{60 \cdot 1{,}5}{2} = 45 \text{ r/min}`,
      },
      {
        say: "Con flujo nominal y esa pequeña diferencia de velocidad da su par nominal, o algo más, con una corriente cercana a la nominal.",
      },
    ],
  },
  {
    id: "t5-paralelas",
    lesson: "variador-uf",
    q: "Con $U/f$ constante y el mismo par, ¿cuántas r/min se retrasa el rotor respecto al campo al cambiar la frecuencia?",
    options: ["Las mismas a cualquier frecuencia: las curvas son paralelas", "Más cuanto mayor es la frecuencia de alimentación", "Nada: con $U/f$ constante va en sincronismo", "Es proporcional a la frecuencia, como la velocidad de sincronismo"],
    answer: 0,
    steps: [
      {
        say: "Con U/f constante, el flujo es el nominal a cualquier frecuencia.",
      },
      {
        say: "La tensión del rotor la induce el campo al pasarle por delante: va con el flujo y con la velocidad relativa. Con el rotor casi resistivo, la corriente va igual, y el par es flujo por corriente:",
        tex: String.raw`E_2 \sim \Phi \cdot (n_1 - n) \paso{El rotor es casi resistivo} I_2 \sim \Phi \cdot (n_1 - n) \paso{Par: flujo por corriente} M \sim \Phi^2 \cdot (n_1 - n)`,
      },
      {
        say: "Con el flujo fijo, para el mismo par, el mismo retraso en r/min: las características par-velocidad son rectas paralelas que se desplazan con la frecuencia.",
        figure: "rectas-paralelas",
      },
    ],
  },
  {
    id: "t5-frenado",
    lesson: "variador-uf",
    q: "Si el variador baja la frecuencia de golpe con el motor en marcha…",
    options: [
      "el motor acelera porque el campo tira de él con más par",
      "el deslizamiento se hace negativo y el motor frena devolviendo energía",
      "el motor se desconecta por sobrecorriente del variador",
      "no cambia nada hasta que el rotor llega por sí solo a la nueva velocidad",
    ],
    answer: 1,
    steps: [
      {
        say: "Al bajar la frecuencia, el campo pasa a girar más despacio, mientras el rotor, por su inercia, sigue a la velocidad de antes.",
      },
      {
        say: "El rotor adelanta al campo: el deslizamiento es negativo.",
        tex: String.raw`n > n_1 \paso{En la definición} s = \frac{n_1 - n}{n_1} < 0`,
      },
      {
        say: "La máquina trabaja como generador: el par se opone al giro y la energía cinética vuelve al variador. Es el frenado regenerativo.",
      },
    ],
  },
  {
    id: "t5-87hz",
    lesson: "variador-conexion-ventiladores",
    q: "Un motor de 230/400 V se conecta en triángulo a un variador de 400 V. ¿Hasta qué frecuencia mantiene el flujo nominal?",
    options: ["50 Hz", "100 Hz", "87 Hz", "29 Hz"],
    answer: 2,
    steps: [
      {
        say: "Con placa 230/400 V cada bobina es de 230 V, y en triángulo cada bobina recibe la tensión de línea del variador.",
      },
      {
        say: "Para el flujo nominal, la tensión de cada bobina va en proporción a la frecuencia:",
        tex: String.raw`\frac{U}{f} = \frac{230}{50} = 4{,}6 \text{ V/Hz}`,
      },
      {
        say: "El variador llega a sus 400 V a la frecuencia:",
        tex: String.raw`f = \frac{U}{4{,}6} \paso{Con 400 V} f = \frac{400}{4{,}6} \approx 87 \text{ Hz}`,
      },
    ],
  },
  {
    id: "t5-87hz-par",
    lesson: "variador-conexion-ventiladores",
    q: "Un motor de 230/400 V, en triángulo y con un variador de 400 V, gira a 87 Hz con su flujo nominal. ¿Qué potencia puede dar?",
    options: ["La nominal, con un par $\\sqrt{3}$ veces menor", "Unas $\\sqrt{3}$ veces la nominal, con su par nominal", "La mitad de la nominal, porque el flujo baja", "El doble de la nominal, con su par nominal"],
    answer: 1,
    steps: [
      {
        say: "Con el flujo nominal y la corriente nominal, el par es el nominal a cualquier frecuencia.",
      },
      {
        say: "La potencia es par por velocidad, y a 87 Hz la velocidad es 87/50 veces la de 50 Hz (si el motor lo aguanta mecánicamente):",
        tex: String.raw`P = M \cdot \omega \paso{M nominal} \frac{P_{87}}{P_{50}} = \frac{87}{50} \approx 1{,}73 \approx \sqrt{3}`,
      },
    ],
  },
  {
    id: "t5-ventilador",
    lesson: "variador-conexion-ventiladores",
    q: "Un ventilador baja su velocidad al 80 %. ¿A cuánto baja la potencia que pide?",
    options: ["Al 80 %", "Al 64 %", "Al 40 %", "Al 51 %"],
    answer: 3,
    steps: [
      {
        say: "En un ventilador el caudal va con la velocidad y la presión con su cuadrado: el par resistente crece con el cuadrado de la velocidad.",
        tex: String.raw`M \sim n^2`,
      },
      {
        say: "La potencia es par por velocidad, así que va con el cubo:",
        tex: String.raw`P = M \cdot \omega \paso{Sustituyo el par} P \sim n^2 \cdot n = n^3`,
      },
      {
        say: "Al 80 % de velocidad:",
        tex: String.raw`\frac{P^{\,\prime}}{P} = 0{,}8^3 = 0{,}512 \approx 51\,\%`,
      },
    ],
  },
  {
    id: "t5-no-arranca",
    lesson: "motor-sincrono",
    q: "¿Por qué un motor síncrono no arranca solo al conectarlo a la red?",
    options: [
      "Porque necesita excitación alterna mientras está parado y no la tiene",
      "Porque se satura al conectarlo con el rotor parado",
      "Porque, parado, su par medio es nulo: lo empuja a un lado y a otro",
      "Porque su par de arranque es negativo y lo hace girar al revés",
    ],
    answer: 2,
    steps: [
      {
        say: "El campo de la red gira a la velocidad de sincronismo desde el primer instante; el rotor parado, con su inercia, no puede seguirlo.",
      },
      {
        say: "El par depende del ángulo entre el campo y los polos del rotor. Con el rotor parado ese ángulo crece sin parar con el tiempo:",
        tex: String.raw`\delta = \omega \cdot t \paso{En el par} M = M_{\text{máx}} \cdot \operatorname{sen}(\omega \cdot t)`,
      },
      {
        say: "Su valor medio en un ciclo es cero, y cambia de signo cada 10 ms a 50 Hz: antes de que el rotor, con su inercia, llegue a moverse, el par ya empuja al revés. Solo vibra.",
        tex: String.raw`\frac{1}{T} \cdot \int_0^T M \, dt = 0`,
      },
    ],
  },
  {
    id: "t5-como-arranca",
    lesson: "motor-sincrono",
    q: "¿Cómo se arranca habitualmente un motor síncrono?",
    options: [
      "Conectándolo directamente a la red, ya excitado y en carga",
      "Como motor de inducción con su jaula, o con variador, y luego se excita",
      "En estrella-triángulo, con la excitación ya conectada desde el primer instante",
      "No se puede arrancar: solo funciona como generador",
    ],
    answer: 1,
    steps: [
      {
        say: "Se aprovecha la jaula amortiguadora: con el rotor sin excitar, arranca como un motor de inducción y se acerca al sincronismo.",
      },
      {
        say: "Cerca del sincronismo el deslizamiento es muy pequeño y el campo pasa muy despacio respecto al rotor: con un 2 % a 50 Hz, un ciclo por segundo.",
        tex: String.raw`\frac{d\delta}{dt} = s \cdot \omega_1 \paso{Con s = 0,02 y 50 Hz} s \cdot f = 0{,}02 \cdot 50 = 1 \text{ Hz}`,
      },
      {
        say: "Al excitarlo entonces, el par síncrono empuja en el mismo sentido durante medio segundo: tiempo de sobra para tirar del rotor lo poco que falta, y se engancha al campo.",
      },
    ],
  },
  {
    id: "t5-curva-v",
    lesson: "motor-sincrono",
    q: "Un motor síncrono mueve una carga fija. ¿Cuándo es mínima su corriente?",
    options: ["Con factor de potencia unidad", "Muy sobreexcitado, cediendo reactiva", "Subexcitado, absorbiendo reactiva", "Sin excitación en el rotor"],
    answer: 0,
    steps: [
      {
        say: "La potencia la fija la carga, así que la componente activa de la corriente es fija:",
        tex: String.raw`P = 3 \cdot U \cdot I \cdot \cos\varphi = \text{cte} \paso{U es la de la red} I \cdot \cos\varphi = \text{cte}`,
      },
      {
        say: "Al cambiar la excitación solo cambia la componente reactiva. La corriente es la hipotenusa de las dos:",
        tex: String.raw`I = \sqrt{(I \cdot \cos\varphi)^2 + (I \cdot \operatorname{sen}\varphi)^2}`,
      },
      {
        say: "Es mínima cuando la reactiva es cero: factor de potencia unidad. Es el fondo de la curva en V; a cada lado, subexcitado o sobreexcitado, crece.",
        figure: "curvas-v",
      },
    ],
  },
  {
    id: "t5-sobreexcitado",
    lesson: "motor-sincrono",
    q: "Un motor síncrono sobreexcitado…",
    options: ["absorbe reactiva de la red, como un motor de inducción", "no intercambia reactiva con la red, solo activa", "gira más deprisa que la velocidad de sincronismo", "cede reactiva a la red, como un condensador"],
    answer: 3,
    steps: [
      {
        say: "La reactiva que intercambia con la red, contada como cedida, es la misma que en un generador:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`,
      },
      {
        say: "Sobreexcitado, la tensión interna es grande y el paréntesis es positivo:",
        tex: String.raw`E_0 \cdot \cos\delta > U \paso{En la reactiva} Q > 0`,
      },
      {
        say: "Cede reactiva a la red: para ella se comporta como un condensador. Trabaja con factor de potencia capacitivo, en adelanto.",
      },
    ],
  },
  {
    id: "t5-condensador",
    lesson: "corregir-factor-potencia",
    q: "¿Qué es un condensador síncrono?",
    options: [
      "Un banco de condensadores con regulación automática",
      "Un generador de inducción que entrega reactiva",
      "Un motor síncrono en vacío que solo cede reactiva",
      "Un transformador con tomas que regula la tensión",
    ],
    answer: 2,
    steps: [
      {
        say: "Es un motor síncrono sin carga en el eje: solo absorbe la poca activa de sus pérdidas, y su ángulo de carga es casi cero.",
        tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta \approx 0 \paso{Despejo el ángulo} \delta \approx 0 \;\Rightarrow\; \cos\delta \approx 1`,
      },
      {
        say: "Con cos δ = 1, la reactiva solo depende de E_0. Sobreexcitado, E_0 > U y cede reactiva:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 - U)}{X_s} > 0`,
      },
    ],
  },
  {
    id: "t5-condensador-banco",
    lesson: "corregir-factor-potencia",
    q: "Frente a un banco de condensadores, un condensador síncrono…",
    options: [
      "regula la reactiva de forma continua con la excitación",
      "solo puede absorber reactiva, nunca cederla",
      "no necesita excitación para dar reactiva",
      "regula la reactiva por escalones, igual que el banco de condensadores",
    ],
    answer: 0,
    steps: [
      {
        say: "La reactiva que cede depende de la tensión interna, y la tensión interna, de la corriente de excitación:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 - U)}{X_s}; \quad E_0 = f(I_e)`,
      },
      {
        say: "La excitación se varía poco a poco, sin saltos, y la reactiva con ella. Un banco de condensadores solo puede conectar o desconectar escalones enteros.",
      },
    ],
  },
  {
    id: "t5-grupo-velocidad",
    lesson: "grupo-motor-generador",
    q: "Un motor de inducción con variador mueve un generador síncrono conectado a la red. ¿Qué fija la velocidad del grupo?",
    options: ["El variador, a través de su frecuencia", "La red, a través del generador síncrono", "La carga, según el par que pide", "El par del motor de inducción"],
    answer: 1,
    steps: [
      {
        say: "El generador síncrono está conectado a la red: tiene que girar a su velocidad de sincronismo.",
        tex: String.raw`n = \frac{60 \cdot f_{red}}{p}`,
      },
      {
        say: "Está unido al motor por el eje: el motor gira a esa misma velocidad, la que imponga el síncrono.",
      },
      {
        say: "La velocidad la impone la red a través del síncrono; el variador solo decide cuánto par da el motor a esa velocidad.",
      },
    ],
  },
  {
    id: "t5-grupo-frecuencia",
    lesson: "grupo-motor-generador",
    q: "Un motor de inducción con variador mueve un generador síncrono conectado a la red. ¿Qué pasa al subir la frecuencia del variador?",
    options: [
      "Sube la velocidad del grupo y la frecuencia del generador",
      "Baja la potencia que llega a la red porque el motor desliza más",
      "Nada: el síncrono impone la velocidad y la potencia",
      "Sube el par y la potencia que llega a la red, a la misma velocidad",
    ],
    answer: 3,
    steps: [
      {
        say: "La velocidad del grupo no cambia: la fija la red a través del síncrono.",
      },
      {
        say: "Al subir la frecuencia del variador, el campo del motor gira más deprisa y el rotor sigue igual: crece el deslizamiento.",
        tex: String.raw`n_1 = \frac{60 \cdot f}{p} \text{ sube}, \quad n = \text{cte} \paso{En la definición} s = \frac{n_1 - n}{n_1} \text{ sube}`,
      },
      {
        say: "Con más deslizamiento el motor da más par, y el síncrono, con más par en su eje y la misma velocidad, entrega más potencia a la red.",
        tex: String.raw`P_{red} \approx M \cdot \omega`,
      },
    ],
  },
  {
    id: "t5-iq",
    lesson: "control-vectorial",
    q: "En el control vectorial, ¿qué controla la corriente del eje $q$?",
    options: ["El par", "El flujo", "La frecuencia", "La tensión"],
    answer: 0,
    steps: [
      {
        say: "El control vectorial expresa las corrientes en unos ejes que giran con el flujo del rotor: d, alineado con el flujo, y q, a 90°.",
      },
      {
        say: "La componente d crea o debilita el flujo; la q, perpendicular a él, es la que da par:",
        tex: String.raw`M = k \cdot \Phi_d \cdot I_q`,
      },
    ],
  },
  {
    id: "t5-id",
    lesson: "control-vectorial",
    q: "En un motor de imanes, ¿para qué sirve una corriente $I_d$ negativa?",
    options: [
      "Para dar más par por amperio con los imanes ya saturados",
      "Para debilitar el flujo y girar por encima de la velocidad base",
      "Para arrancar con el par máximo desde parado sin sobrecorriente",
      "Para reducir las pérdidas en el cobre a baja velocidad",
    ],
    answer: 1,
    steps: [
      {
        say: "La tensión que induce el motor crece con la velocidad y con el flujo de los imanes:",
        tex: String.raw`E = k \cdot \Phi \cdot \omega`,
      },
      {
        say: "Por encima de la velocidad base, esa tensión llegaría a la máxima del variador, y ya no podría meter corriente para dar par.",
      },
      {
        say: "Una corriente en el eje d, en sentido contrario al de los imanes, resta flujo: es el debilitamiento de campo.",
        tex: String.raw`\Phi = \Phi_{im} + L_d \cdot I_d \paso{Con I_d negativa} \Phi < \Phi_{im}`,
      },
    ],
  },
  {
    id: "t5-universal",
    lesson: "universal-dahlander",
    q: "¿Por qué el motor universal funciona en alterna y en continua?",
    options: [
      "Porque tiene imanes permanentes que mantienen el campo",
      "Porque lleva un rectificador interno para la alterna",
      "Porque inductor e inducido van en serie y la corriente invierte los dos",
      "Porque es un motor de inducción y no le importa el tipo de corriente",
    ],
    answer: 2,
    steps: [
      {
        say: "El par de una máquina con colector es el flujo del inductor por la corriente del inducido:",
        tex: String.raw`M = k \cdot \Phi \cdot I`,
      },
      {
        say: "Con los dos en serie, la misma corriente los recorre y el flujo es proporcional a ella:",
        tex: String.raw`\Phi \sim I \paso{En el par} M \sim I^2`,
      },
      {
        say: "Al invertirse la corriente en alterna cambian de signo los dos, y el par conserva su sentido:",
        tex: String.raw`(-\Phi) \cdot (-I) = \Phi \cdot I`,
      },
    ],
  },
  {
    id: "t5-universal-uso",
    lesson: "universal-dahlander",
    q: "¿Qué caracteriza al motor universal?",
    options: [
      "Velocidad casi constante, sea cual sea la carga",
      "Que no tiene escobillas ni colector que mantener",
      "Que se usa sobre todo en grandes potencias industriales, como bombas",
      "Par de arranque alto y velocidad que cae mucho con la carga",
    ],
    answer: 3,
    steps: [
      {
        say: "Al ir en serie, el par va con el cuadrado de la corriente: en el arranque, con mucha corriente, da mucho par.",
        tex: String.raw`M \sim I^2`,
      },
      {
        say: "La tensión inducida es flujo por velocidad. En vacío casi no hay corriente ni flujo, y la velocidad sube mucho para equilibrar la tensión:",
        tex: String.raw`U \approx k \cdot \Phi \cdot \omega \paso{Despejo la velocidad} \omega \approx \frac{U}{k \cdot \Phi}`,
      },
      {
        say: "Tiene colector y escobillas, que chispean. Por todo ello se usa en herramientas y electrodomésticos pequeños, a mucha velocidad.",
      },
    ],
  },
  {
    id: "t5-dahlander",
    lesson: "universal-dahlander",
    q: "Un motor Dahlander…",
    options: [
      "da dos velocidades 1:2 cambiando la conexión del estátor",
      "regula la velocidad de forma continua con resistencias",
      "necesita un variador para cambiar de velocidad",
      "tiene dos rotores, uno para cada velocidad",
    ],
    answer: 0,
    steps: [
      {
        say: "Cada fase tiene dos mitades. Invirtiendo la corriente en una de ellas cambia el reparto de polos: su número se divide por dos.",
        tex: String.raw`4 \text{ polos} \paso{Invierto una mitad} 2 \text{ polos}`,
      },
      {
        say: "La velocidad de sincronismo va al revés que los pares de polos: se dobla.",
        tex: String.raw`n_1 = \frac{60 \cdot 50}{2} = 1\,500 \paso{Con 1 par de polos} n_1 = \frac{60 \cdot 50}{1} = 3\,000`,
      },
      {
        say: "Son dos velocidades fijas en relación 1:2, no una regulación continua.",
      },
    ],
  },
];
