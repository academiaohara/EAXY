import { paso, porque, pregunta, r, repartir, type RepasoEntry } from "./repaso";

/** Tema 3. Motores asíncronos: preguntas de los PDF de test (colecciones y exámenes de otros años). */
const ENTRIES: RepasoEntry[] = [
  pregunta(
    "t3r-fem-rotor-cc",
    "campo-giratorio",
    "Se alimenta con corriente continua el devanado estatórico de una máquina asíncrona monofásica y se hace girar el rotor. ¿Se induce fuerza electromotriz en el rotor?",
    [
      "No, porque la ley de Faraday necesita corriente alterna",
      "Sí, a cualquier velocidad",
      "Solo si gira a la velocidad de sincronismo",
      "Depende del sentido de giro",
    ],
    1,
    [
      paso("La continua crea un campo quieto en el espacio. Si el rotor gira, sus barras se mueven respecto a ese campo."),
      paso("Lo que hace falta para inducir es movimiento relativo entre campo y conductores: lo hay a cualquier velocidad distinta de cero.", r`e = B \cdot l \cdot v`),
    ],
    [
      "Basta con que el flujo cambie en el conductor, y al moverse cambia.",
      null,
      "El campo está quieto: cualquier giro del rotor da velocidad relativa.",
      "En los dos sentidos hay movimiento relativo; solo cambia el signo de la tensión.",
    ],
    [
      porque(2, "t3r-fem-rotor-cc-freno", "¿Para qué sirve esto?", [
        ["Las corrientes que se inducen frenan al rotor."],
        ["Es el frenado por inyección de continua de los motores de inducción."],
      ], "Así se para un motor sin freno mecánico."),
    ],
  ),
  pregunta(
    "t3r-permutar-tres",
    "campo-giratorio",
    "Un motor de 400 V, 50 Hz, arrastra una carga de par constante a 1470 rpm. Si se permutan cíclicamente las tres fases de la alimentación",
    ["gira a la misma velocidad en sentido contrario", "se detiene", "funciona como generador a 1530 rpm", "sigue en el mismo punto de funcionamiento"],
    3,
    [
      paso("Al permutar las tres fases, la secuencia sigue siendo la misma: R, S, T pasa a S, T, R, que es el mismo orden."),
      paso("El campo gira en el mismo sentido: nada cambia para el motor."),
    ],
    [
      "Para invertir el sentido hay que intercambiar solo dos fases.",
      "El campo sigue girando igual: el motor no nota nada.",
      "El campo no cambia de sentido, así que sigue como motor.",
      null,
    ],
    [
      porque(1, "t3r-permutar-tres-secuencia", "¿Qué decide el sentido del campo?", [
        ["El orden en que las fases llegan a su máximo."],
        ["Una permutación cíclica conserva ese orden; intercambiar dos fases lo invierte."],
      ], "Misma secuencia, mismo sentido."),
    ],
  ),
  pregunta(
    "t3r-senoidales-armonicos",
    "campo-giratorio",
    "¿Cuál de las siguientes medidas no mejora el contenido en armónicos del campo magnético creado por un arrollamiento?",
    ["La distribución del devanado en varias ranuras", "La alimentación con corrientes senoidales", "La inclinación de las ranuras del rotor", "Las tres medidas anteriores lo mejoran"],
    1,
    [
      paso("Los armónicos de espacio salen de cómo están repartidas las bobinas alrededor del entrehierro."),
      paso("La corriente solo escala la fuerza magnetomotriz en cada instante: con corriente senoidal la forma en el espacio sigue siendo la del devanado."),
    ],
    [
      "Repartir las bobinas en varias ranuras acerca la onda a una senoide.",
      null,
      "Inclinar las ranuras suaviza los armónicos de ranura.",
      "La alimentación senoidal no cambia la forma en el espacio.",
    ],
    [
      porque(2, "t3r-senoidales-armonicos-tiempo", "¿Entonces la corriente no influye en nada?", [
        ["Influye en la amplitud del campo, no en su forma en el espacio."],
        ["Una corriente con armónicos de tiempo añadiría otros campos, pero eso es otro problema."],
      ], "La forma la decide el devanado."),
    ],
  ),
  pregunta(
    "t3r-2-polos-perdidas",
    "balance-potencias",
    "Una máquina asíncrona de 2 polos, alimentada a 50 Hz, tiene unas pérdidas en el rotor de 1 kW y desarrolla 49 kW en el eje. Si las pérdidas mecánicas son despreciables, ¿a qué velocidad gira?",
    ["1470 rpm", "2940 rpm", "2970 rpm", "3060 rpm"],
    1,
    [
      paso("La potencia del entrehierro es la mecánica más las pérdidas en el rotor:", r`P_a = 49 + 1 = 50\ \text{kW}`),
      paso("Las pérdidas en el rotor son el deslizamiento por la potencia del entrehierro:", r`P_{cu2} = s \cdot P_a \paso{despejamos} s = \frac{1}{50} = 0{,}02`),
      paso("Con 2 polos el campo gira a 3000 rpm:", r`n = 3\,000 \cdot (1 - 0{,}02) = 2\,940\ \text{rpm}`),
    ],
    [
      "Sería con 4 polos.",
      null,
      "Saldría con s = 0,01, la mitad del deslizamiento.",
      "Es más que la de sincronismo: funcionaría como generador.",
    ],
    [
      porque(2, "t3r-2-polos-perdidas-reparto", "¿Por qué las pérdidas del rotor son s veces la del entrehierro?", [
        ["La potencia del entrehierro se reparte entre las pérdidas del rotor y la mecánica."],
        ["La parte que se pierde es el deslizamiento.", r`P_{cu2} = s \cdot P_a; \quad P_{mi} = (1 - s) \cdot P_a`],
      ], "Con un 2 % de deslizamiento, se pierde un 2 %."),
    ],
  ),
  pregunta(
    "t3r-velocidad-perdidas-rotor",
    "balance-potencias",
    "Si aumenta la velocidad de un motor asíncrono sin actuar sobre la alimentación",
    ["el deslizamiento aumenta y el rotor se calienta", "el par que desarrolla el motor es mayor", "la corriente que absorbe del estátor aumenta", "las pérdidas en el cobre rotórico se reducen"],
    3,
    [
      paso("Más velocidad con la misma red es menos deslizamiento.", r`s = \frac{n_1 - n}{n_1}`),
      paso("Con menos deslizamiento bajan la corriente del rotor y el par: las pérdidas del rotor bajan.", r`P_{cu2} = s \cdot P_a`),
    ],
    [
      "Al acercarse al sincronismo el deslizamiento baja.",
      "En la zona de trabajo, menos deslizamiento es menos par.",
      "Con menos deslizamiento la corriente baja.",
      null,
    ],
    [
      porque(2, "t3r-velocidad-perdidas-rotor-carga", "¿Cuándo aumenta la velocidad sin tocar la alimentación?", [
        ["Cuando la carga pide menos par."],
        ["El motor busca el punto con menos deslizamiento que da ese par."],
      ], "Menos carga, más velocidad, menos pérdidas."),
    ],
  ),
  pregunta(
    "t3r-1455-1470",
    "caracteristica-lineal",
    "Un motor de inducción de 1455 rpm nominales gira a 1470 rpm alimentado a su tensión y frecuencia nominales. Su corriente de carga será, aproximadamente",
    ["4/9 de la nominal", "$1455/1470$ de la nominal", "el 150 % de la nominal", "2/3 de la nominal"],
    3,
    [
      paso("Calculamos los deslizamientos en rpm, con el campo a 1500 rpm:", r`n_{2n} = 1\,500 - 1\,455 = 45; \quad n_2 = 1\,500 - 1\,470 = 30`),
      paso("En la zona lineal, la corriente del rotor es proporcional al deslizamiento:", r`\frac{I}{I_n} = \frac{30}{45} = \frac{2}{3}`),
    ],
    [
      "Es 2/3 al cuadrado: eso sería la relación de pérdidas en el rotor.",
      "La relación de velocidades casi no cambia; lo que cambia mucho es el deslizamiento.",
      "Sería al revés: el 150 % saldría si pasara de 1470 a 1455 rpm.",
      null,
    ],
    [
      porque(2, "t3r-1455-1470-lineal", "¿Por qué la corriente va con el deslizamiento?", [
        ["Con deslizamientos pequeños, la impedancia del rotor es casi su resistencia entre s."],
        ["La corriente es proporcional a s.", r`I_2 \approx \frac{s \cdot E_2}{R_2}`],
      ], "Dos tercios del deslizamiento, dos tercios de la corriente."),
    ],
  ),
  pregunta(
    "t3r-370-v",
    "caracteristica-lineal",
    "Un motor de 400 V, 50 Hz, 1460 rpm, 100 A, arrastra una carga de par constante igual al 75 % del nominal. Si la tensión baja a 370 V, ¿cuáles serán la velocidad y la corriente, aproximadamente?",
    ["1465 rpm y 81 A", "1453 rpm y 108 A", "1453 rpm y 92,5 A", "1465 rpm y 108 A"],
    0,
    [
      paso("Al 75 % del par, a 400 V, el deslizamiento es el 75 % del nominal:", r`n_2 = 0{,}75 \cdot 40 = 30\ \text{rpm}`),
      paso("Con el mismo par, el deslizamiento crece con el cuadrado de la tensión:", r`n_2' = 30 \cdot \left(\frac{400}{370}\right)^2 \approx 35\ \text{rpm} \paso{velocidad} n \approx 1\,465\ \text{rpm}`),
      paso("La corriente es par entre flujo, y el flujo baja con la tensión:", r`I \approx 75 \cdot \frac{400}{370} \approx 81\ \text{A}`),
    ],
    [
      null,
      "Sale partiendo del par nominal en lugar del 75 %.",
      "Sale partiendo del par nominal y bajando la corriente con la tensión.",
      "La corriente sale de los 75 A del 75 % de carga, no de los 100 A.",
    ],
    [
      porque(2, "t3r-370-v-cuadrado", "¿Por qué el deslizamiento va con el cuadrado de la tensión?", [
        ["En la zona lineal el par es proporcional al deslizamiento y al cuadrado de la tensión.", r`M = k \cdot U^2 \cdot s`],
        ["Con el par fijo, si la tensión baja, el deslizamiento sube con su cuadrado."],
      ], "Baja la tensión un 7,5 % y el deslizamiento sube un 17 %."),
    ],
  ),
  pregunta(
    "t3r-saturacion-frecuencia",
    "caracteristica-lineal",
    "Un motor de jaula tiende a saturarse si",
    [
      "gira a una velocidad superior a la nominal, arrastrado por la carga",
      "consume una corriente superior a la nominal durante mucho tiempo",
      "se alimenta con una frecuencia inferior a la nominal y su tensión nominal",
      "se alimenta con una tensión inferior a la nominal y su frecuencia nominal",
    ],
    2,
    [
      paso("El flujo es proporcional a la tensión entre la frecuencia:", r`\Phi = \frac{U}{4{,}44 \cdot f \cdot N}`),
      paso("Con la tensión nominal y menos frecuencia, el flujo pasa de su valor nominal y el núcleo se satura."),
    ],
    [
      "La velocidad no fija el flujo; lo fija U entre f.",
      "Más corriente de carga calienta, pero no satura: la corriente del rotor compensa la del estátor.",
      null,
      "Con menos tensión el flujo baja.",
    ],
    [
      porque(2, "t3r-saturacion-frecuencia-variador", "¿Por qué los variadores bajan la tensión con la frecuencia?", [
        ["Para mantener constante el cociente de tensión entre frecuencia."],
        ["Así el flujo sigue en su valor nominal a cualquier velocidad.", r`\frac{U}{f} = \text{cte}`],
      ], "Así no se satura."),
    ],
  ),
  pregunta(
    "t3r-menos-10",
    "caracteristica-lineal",
    "Un motor de 400 V, 110 kW, 194 A, 1485 rpm, funciona en su punto nominal. Si la tensión baja un 10 %, la corriente",
    [
      "seguirá siendo de 194 A, sea cual sea el tipo de par",
      "será menor de 194 A si el par es cuadrático y mayor si es constante",
      "será mayor de 194 A solo si el par es constante",
      "será mayor de 194 A con par constante y con par cuadrático",
    ],
    3,
    [
      paso("El par es proporcional al flujo por la corriente del rotor. El flujo baja un 10 % con la tensión.", r`M = k \cdot \Phi \cdot I_2`),
      paso("Con par constante la corriente sube un 11 %. Con par cuadrático la velocidad apenas baja, el par baja muy poco y la corriente también sube."),
    ],
    [
      "Con menos flujo hace falta más corriente para el mismo par.",
      "La velocidad baja solo un poco: el par cuadrático casi no cambia y la corriente sube.",
      "Con par cuadrático también sube, aunque algo menos.",
      null,
    ],
    [
      porque(2, "t3r-menos-10-cuadratico", "¿Cuánto baja el par cuadrático?", [
        ["El deslizamiento sube un 23 %, de 15 a unas 18,5 rpm: la velocidad baja menos de un 0,3 %."],
        ["El par baja el doble en proporción, menos de un 1 %, mucho menos que el flujo.", r`M \approx k \cdot n^2`],
      ], "La corriente sube en los dos casos."),
    ],
  ),
  pregunta(
    "t3r-mas-par-permanente",
    "caracteristica-lineal",
    "¿Cuál de las siguientes acciones de control permite que un motor trifásico de inducción desarrolle más par en régimen permanente?",
    [
      "Subir la tensión de alimentación",
      "Subir a la vez la tensión y la frecuencia",
      "Añadir resistencia en el circuito del rotor",
      "Ninguna: en régimen, el par lo fija la carga",
    ],
    3,
    [
      paso("En régimen permanente la velocidad no cambia: el par del motor iguala al de la carga."),
      paso("Las tres acciones cambian la velocidad a la que se llega al equilibrio, pero el par lo sigue fijando la carga."),
    ],
    [
      "Cambia la velocidad del equilibrio; el par lo marca la carga.",
      "Cambia la velocidad; el par lo marca la carga.",
      "Cambia el deslizamiento; el par lo marca la carga.",
      null,
    ],
    [
      porque(1, "t3r-mas-par-permanente-equilibrio", "¿Por qué tienen que ser iguales?", [
        ["Si el motor diera más par que la carga, se aceleraría."],
        ["Se acelera hasta que los dos pares se igualan.", r`M - M_r = J \cdot \frac{d\Omega}{dt} = 0`],
      ], "En régimen permanente, el par es el de la carga."),
    ],
  ),
  pregunta(
    "t3r-par-frecuencia-rotor",
    "caracteristica-lineal",
    "¿A cuál de las siguientes variables es directamente proporcional el par interno de un motor de inducción?",
    ["A la frecuencia rotórica", "A la frecuencia estatórica", "A la velocidad de rotación", "A la tensión de alimentación"],
    0,
    [
      paso("En la zona lineal, con el flujo fijo, el par es proporcional al deslizamiento:", r`M = k \cdot s`),
      paso("La frecuencia del rotor es el deslizamiento por la de la red: el par es proporcional a ella.", r`f_2 = s \cdot f_1`),
    ],
    [
      null,
      "La frecuencia estatórica fija la velocidad del campo, no el par.",
      "El par baja al subir la velocidad hacia el sincronismo.",
      "El par va con el cuadrado de la tensión, no con la tensión.",
    ],
    [
      porque(2, "t3r-par-frecuencia-rotor-variador", "¿Para qué sirve esta idea?", [
        ["Con un variador de flujo constante, el par solo depende de la frecuencia del rotor."],
        ["Es decir, del deslizamiento en rpm, sea cual sea la frecuencia de la red."],
      ], "Por eso las curvas de par se desplazan paralelas."),
    ],
  ),
  pregunta(
    "t3r-estrella-a-triangulo-230",
    "estrella-triangulo",
    "Un motor de inducción trifásico de 400/230 V arrastra una carga de par cuadrático. Cuando se alimenta a 400 V, con el estátor conectado en estrella, consume 23 A y desarrolla 45 kW. Si se conecta el estátor en triángulo y se alimenta a 230 V…",
    [
      "… la corriente valdrá 40 A y desarrollará 15 kW",
      "… la corriente valdrá 23 A y desarrollará 15 kW",
      "… la corriente valdrá 40 A y desarrollará 45 kW",
      "… no variarán ni la corriente ni la potencia, pues los funcionamientos son equivalentes",
    ],
    2,
    [
      paso("En los dos casos cada bobina recibe 230 V: el motor trabaja en el mismo punto, con la misma potencia y la misma corriente por bobina.", r`\frac{400}{\sqrt3} = 230\ \text{V}`),
      paso("En triángulo, la corriente de línea es √3 veces la de bobina:", r`I_{línea} = \sqrt3 \cdot 23 \approx 40\ \text{A}`),
    ],
    [
      "La potencia es la misma: cada bobina trabaja igual que antes.",
      "La corriente de línea sube √3 en triángulo, y la potencia no cambia.",
      null,
      "La potencia sí es la misma, pero la corriente de línea cambia.",
    ],
    [
      porque(2, "t3r-estrella-a-triangulo-230-potencia", "¿Por qué la potencia no cambia si sube la corriente?", [
        ["La tensión de línea baja √3 veces y la corriente de línea sube √3 veces."],
        ["El producto es el mismo.", r`\sqrt3 \cdot 230 \cdot 40 \approx \sqrt3 \cdot 400 \cdot 23`],
      ], "Mismo motor, mismo punto."),
    ],
  ),
  pregunta(
    "t3r-estrella-a-triangulo-400",
    "estrella-triangulo",
    "Un motor de jaula de 400/230 V, 50 Hz, 1480 rpm, conectado en estrella, funciona en su punto nominal con una carga de par cuadrático. Si se cambia la conexión a triángulo sin variar la tensión ni la carga",
    ["girará a 1520 rpm, devolviendo energía a la red", "girará, aproximadamente, a 1465 rpm", "reducirá su corriente magnetizante", "funcionará con un flujo superior al nominal"],
    3,
    [
      paso("En triángulo, cada bobina recibe los 400 V de línea en lugar de 230 V: √3 veces más.", r`U_{bobina} = 400\ \text{V} = \sqrt3 \cdot 230`),
      paso("El flujo es proporcional a la tensión de la bobina: sube √3 veces y el motor se satura."),
    ],
    [
      "El campo sigue girando a 1500 rpm: no pasa a generador.",
      "Con más tensión el deslizamiento baja: gira algo más deprisa, no más despacio.",
      "Con √3 veces más tensión y saturado, la corriente magnetizante se dispara.",
      null,
    ],
    [
      porque(2, "t3r-estrella-a-triangulo-400-placa", "¿Cómo se lee la placa 400/230 V?", [
        ["Cada bobina es de 230 V."],
        ["En estrella va a una red de 400 V; en triángulo, a una de 230 V."],
      ], "En triángulo a 400 V, cada bobina recibe 400 V."),
    ],
  ),
  pregunta(
    "t3r-690-400-estrella",
    "estrella-triangulo",
    "Un motor de 690/400 V, conectado en triángulo, arrastra una carga de par constante. Si se cambia a estrella sin variar la tensión",
    [
      "se sobrecargará: con menos flujo, la corriente pasará de la nominal",
      "se sobresaturará por la mayor tensión en cada bobina",
      "funcionará como generador, devolviendo energía a la red",
      "funcionará sin problemas, pero a algo menos de velocidad por el menor flujo",
    ],
    0,
    [
      paso("En estrella, cada bobina recibe √3 veces menos tensión: el flujo baja al 58 %.", r`\Phi' = \frac{\Phi_n}{\sqrt3}`),
      paso("Con par constante, la corriente del rotor tiene que subir en la misma proporción: se sobrecarga.", r`I_2 = \frac{M}{k \cdot \Phi} \paso{menos flujo} I_2' = \sqrt3 \cdot I_2`),
    ],
    [
      null,
      "Con menos tensión por bobina el flujo baja: no se satura.",
      "El campo sigue girando a la velocidad de sincronismo.",
      "Con par constante y un 58 % del flujo, la corriente sube un 73 %: no funciona sin problemas.",
    ],
    [
      porque(2, "t3r-690-400-estrella-par-maximo", "¿Puede llegar a pararse?", [
        ["El par máximo baja a un tercio con el cuadrado de la tensión."],
        ["Si el par de la carga es mayor que ese tercio, el motor se para.", r`M_{máx}' = \frac{M_{máx}}{3}`],
      ], "Además de calentarse, puede perder el par."),
    ],
  ),
  pregunta(
    "t3r-rectificar-par-constante",
    "construccion-placa",
    "Después de rectificar la superficie exterior del rotor de un motor de jaula, el entrehierro aumenta ligeramente. Si arrastra una carga de par constante y se alimenta de la misma red",
    [
      "El factor de potencia empeora y consume la misma corriente",
      "El factor de potencia no varía y consume más corriente",
      "El factor de potencia empeora y consume más corriente",
      "No varían ni el factor de potencia ni la corriente",
    ],
    2,
    [
      paso("Con más entrehierro, crear el mismo flujo cuesta más corriente magnetizante.", r`N \cdot I_\mu = \Phi \cdot R_m`),
      paso("La parte activa de la corriente es la misma, porque el par y la potencia no cambian. Se suma más reactiva: la corriente sube y el factor de potencia baja.", r`I_1 = \sqrt{I_p^2 + I_q^2}`),
    ],
    [
      "Con más reactiva y la misma activa, la corriente también sube.",
      "Más reactiva con la misma activa empeora el factor de potencia.",
      null,
      "Cambian los dos: sube la corriente magnetizante.",
    ],
    [
      porque(1, "t3r-rectificar-par-constante-aire", "¿Por qué influye tanto un poco más de entrehierro?", [
        ["Casi toda la reluctancia del circuito está en el aire."],
        ["Una décima de milímetro más es un porcentaje grande del entrehierro.", r`R_m \approx \frac{2 \cdot \delta}{\mu_0 \cdot S}`],
      ], "La corriente magnetizante crece casi en la misma proporción."),
    ],
  ),
  pregunta(
    "t3r-rectificar-nominales",
    "construccion-placa",
    "Tras rectificar el rotor de un motor de jaula, el entrehierro aumenta. ¿Cómo varían los valores nominales de la corriente estatórica y de la velocidad?",
    [
      "No varían",
      "La corriente disminuye y la velocidad no varía",
      "La corriente no varía y la velocidad aumenta",
      "La corriente disminuye y la velocidad aumenta",
    ],
    2,
    [
      paso("La corriente nominal la fija el calentamiento del devanado: sigue siendo la misma."),
      paso("Con más corriente magnetizante, dentro de esa corriente cabe menos parte activa: el par nominal baja. Con menos par, menos deslizamiento: la velocidad nominal sube.", r`I_p = \sqrt{I_n^2 - I_\mu^2}`),
    ],
    [
      "Cambia la velocidad nominal, porque baja el par que puede dar.",
      "La corriente nominal la fija el calentamiento: no cambia.",
      null,
      "La corriente nominal no cambia.",
    ],
    [
      porque(1, "t3r-rectificar-nominales-calor", "¿Por qué la corriente nominal no cambia?", [
        ["El devanado se calienta con su resistencia y el cuadrado de la corriente."],
        ["Ni la resistencia ni el aislamiento han cambiado.", r`P_{cu1} = 3 \cdot R_1 \cdot I_n^2`],
      ], "La corriente máxima admisible es la misma."),
    ],
  ),
  pregunta(
    "t3r-ventilador-averiado",
    "construccion-placa",
    "Si deja de funcionar el ventilador de un motor de inducción",
    [
      "aumenta el valor total de sus pérdidas",
      "trabajará con menos tensión",
      "tardará menos tiempo en alcanzar su régimen permanente térmico",
      "tardará más tiempo en alcanzar su régimen permanente térmico",
    ],
    3,
    [
      paso("Sin ventilador, el motor evacúa peor el calor: la temperatura final es mayor."),
      paso("La constante de tiempo térmica es la capacidad térmica entre la facilidad para evacuar calor. Si se evacúa peor, crece: tarda más en llegar a su temperatura final.", r`T = \frac{C}{h \cdot S}`),
    ],
    [
      "Las pérdidas dependen de la carga, no de la refrigeración.",
      "La tensión la pone la red.",
      "Con peor refrigeración la constante de tiempo crece.",
      null,
    ],
    [
      porque(2, "t3r-ventilador-averiado-temperatura", "¿Entonces se calienta más despacio?", [
        ["Al principio sube al mismo ritmo, porque genera las mismas pérdidas."],
        ["Lo que pasa es que su temperatura final es mucho mayor, y tarda más en llegar a ella.", r`\theta_f = \frac{P_p}{h \cdot S}`],
      ], "Tarda más, pero llega más alto."),
    ],
  ),
];

export const { questions: TEMA_3_REPASO, doubts: DUDAS_TEMA_3_REPASO, why: OPCIONES_TEMA_3_REPASO } = repartir(ENTRIES);
