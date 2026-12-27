import { paso, porque, pregunta, r, repartir, type RepasoEntry } from "./repaso";

/** Tema 5. Motores (II): preguntas de los PDF de test (colecciones y exámenes de otros años). */
const ENTRIES: RepasoEntry[] = [
  pregunta(
    "t5r-sincrono-262",
    "motor-sincrono",
    "Un motor síncrono con $X_s = 4\\ \\Omega$ absorbe 2400 kW a 6600 V con factor de potencia 0,8, sobreexcitado. Si no tiene pérdidas, ¿qué corriente consume?",
    ["210 A", "262 A", "364 A", "454 A"],
    1,
    [
      paso("La corriente sale de la activa, la tensión y el factor de potencia:", r`I = \frac{P}{\sqrt3 \cdot U \cdot \cos\varphi} = \frac{2\,400\,000}{\sqrt3 \cdot 6\,600 \cdot 0{,}8} \approx 262\ \text{A}`),
      paso("La reactancia síncrona y el estar sobreexcitado no hacen falta para la corriente: solo dicen hacia dónde va su ángulo."),
    ],
    [
      "Es la parte activa de la corriente, sin la reactiva.",
      null,
      "Saldría sin el √3 o con otro factor de potencia.",
      "Saldría con una tensión de fase y sin el factor de potencia.",
    ],
    [
      porque(2, "t5r-sincrono-262-xs", "¿Para qué sirve X_s entonces?", [
        ["Para calcular la fuerza electromotriz que hace falta."],
        ["Con la corriente adelantada 37°, se sumaría a la tensión de fase con la caída.", r`\vec E_0 = \vec U - j \cdot X_s \cdot \vec I`],
      ], "Es un dato para otro apartado."),
    ],
  ),
  pregunta(
    "t5r-condensador-subexcitar",
    "motor-sincrono",
    "Una máquina síncrona funciona como condensador síncrono. Si se disminuye su excitación",
    ["girará a menor velocidad", "puede llegar a absorber reactiva", "trabajará con factor de potencia unitario", "consumirá la misma corriente con peor factor de potencia"],
    1,
    [
      paso("Como condensador síncrono no mueve carga: casi toda su corriente es reactiva."),
      paso("Al bajar la excitación cede menos reactiva. Si E_0 baja por debajo de U, pasa a absorberla.", r`Q = \frac{3 \cdot U \cdot (E_0 - U)}{X_s}`),
    ],
    [
      "Gira a la velocidad de sincronismo, la marca la red.",
      null,
      "Solo un instante, al pasar E_0 por U; no es lo que pasa en general.",
      "Si cambia la reactiva, cambia la corriente.",
    ],
    [
      porque(2, "t5r-condensador-subexcitar-bobina", "¿Para qué querría alguien que absorbiera reactiva?", [
        ["En redes con poca carga, las líneas largas suben la tensión por su capacidad."],
        ["Una máquina que absorbe reactiva actúa como una bobina y la baja."],
      ], "Por eso los compensadores síncronos trabajan en los dos sentidos."),
    ],
  ),
  pregunta(
    "t5r-par-mas-50",
    "motor-sincrono",
    "Un motor síncrono, con $X_s = 1{,}5$ pu, conectado a una red de su tensión nominal, consume la mitad de su corriente nominal con factor de potencia 1. Si el par resistente aumenta un 50 % y no se actúa sobre la excitación, la reactiva",
    ["será nula", "valdrá 0,3 pu y la absorberá el motor", "valdrá 0,3 pu y la cederá el motor", "valdrá 0,5 pu y la cederá el motor"],
    1,
    [
      paso("Calculamos la fuerza electromotriz de partida:", r`\vec E_0 = 1 - j \cdot 1{,}5 \cdot 0{,}5 \paso{módulo} E_0 = 1{,}25`),
      paso("La activa pasa a 0,75 pu. Sacamos el ángulo:", r`0{,}75 = \frac{1{,}25 \cdot 1}{1{,}5} \cdot \operatorname{sen}\delta \paso{despejamos} \operatorname{sen}\delta = 0{,}9; \quad \cos\delta \approx 0{,}436`),
      paso("La reactiva que cede el motor es negativa: la absorbe.", r`Q = \frac{E_0 \cdot \cos\delta - U}{X_s} = \frac{0{,}545 - 1}{1{,}5} \approx -0{,}30\ \text{pu}`),
    ],
    [
      "Al crecer el ángulo con la misma excitación, deja de ser nula.",
      null,
      "Sale negativa: E_0 · cos δ es menor que U.",
      "Es la activa de partida, no la reactiva nueva.",
    ],
    [
      porque(3, "t5r-par-mas-50-subexcitado", "¿Por qué pasa a absorber reactiva?", [
        ["Con más carga el ángulo crece y E_0 · cos δ baja."],
        ["Queda por debajo de U: el motor queda subexcitado para ese punto.", r`0{,}545 < 1`],
      ], "Un motor subexcitado absorbe reactiva."),
    ],
  ),
  pregunta(
    "t5r-minimizar-corriente",
    "motor-sincrono",
    "Se quiere minimizar la corriente absorbida de la red por un motor síncrono de 6 kV, 20 MVA, $X_s = 1$ pu, que funciona con la corriente nominal y factor de potencia 0,8 capacitivo. ¿Cuáles serán los nuevos valores de $E_0$ y de la corriente?",
    ["$E_0 = 1{,}8$ pu; $I = 0{,}8$ pu", "$E_0 = 1{,}6$ pu; $I = 0{,}6$ pu", "$E_0 = 1{,}79$ pu; $I = 0{,}8$ pu", "$E_0 = 1{,}28$ pu; $I = 0{,}8$ pu"],
    3,
    [
      paso("La corriente mínima es la que no lleva reactiva: factor de potencia 1. La activa es la de partida.", r`P = 1 \cdot 0{,}8 = 0{,}8 \paso{fdp 1} I = 0{,}8\ \text{pu}`),
      paso("Calculamos la fuerza electromotriz:", r`\vec E_0 = 1 - j \cdot 1 \cdot 0{,}8 \paso{módulo} E_0 = \sqrt{1 + 0{,}64} \approx 1{,}28\ \text{pu}`),
    ],
    [
      "Es 1 más 0,8: la caída queda a 90°, no se suma en fase.",
      "Con 0,6 pu no llega a la activa de 0,8.",
      "Es la fuerza electromotriz de partida, con el motor sobreexcitado.",
      null,
    ],
    [
      porque(2, "t5r-minimizar-corriente-partida", "¿Cuánto valía E_0 al principio?", [
        ["Con corriente adelantada, la caída se suma casi en fase."],
        ["Sale bastante mayor.", r`\vec E_0 = 1 - j \cdot (0{,}8 + j \cdot 0{,}6) = 1{,}6 - j \cdot 0{,}8 \paso{módulo} 1{,}79`],
      ], "Hay que bajar la excitación de 1,79 a 1,28."),
    ],
  ),
  pregunta(
    "t5r-tension-baja",
    "motor-sincrono",
    "Un motor síncrono funciona con factor de potencia 1 accionando una carga de par constante. Si la tensión de la red baja levemente",
    [
      "desarrolla menos potencia, consume más corriente y aumenta el ángulo de par",
      "desarrolla menos potencia, consume menos corriente y aumenta el ángulo de par",
      "desarrolla la misma potencia, consume la misma corriente y disminuye el ángulo de par",
      "desarrolla la misma potencia, consume más corriente y aumenta el ángulo de par",
    ],
    3,
    [
      paso("La velocidad no cambia y el par tampoco: la potencia es la misma. Con menos tensión, el ángulo crece.", r`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta`),
      paso("Con la misma activa y menos tensión, la parte activa de la corriente sube. Además E_0 queda grande respecto a U: cede algo de reactiva. La corriente aumenta."),
    ],
    [
      "Gira a la misma velocidad con el mismo par: la potencia es la misma.",
      "La potencia es la misma y la corriente sube.",
      "Con menos tensión el ángulo crece, no baja.",
      null,
    ],
    [
      porque(2, "t5r-tension-baja-activa", "¿Por qué sube la parte activa de la corriente?", [
        ["La potencia es tensión por corriente activa."],
        ["Si la tensión baja y la potencia no, la corriente activa sube.", r`I_p = \frac{P}{\sqrt3 \cdot U}`],
      ], "Por las dos razones, la corriente sube."),
    ],
  ),
  pregunta(
    "t5r-motor-fdp-08",
    "corregir-factor-potencia",
    "Se quiere mejorar el factor de potencia de una instalación que consume 1000 kW con $\\cos\\varphi = 0{,}8$ inductivo añadiendo un motor síncrono. ¿Con qué factor de potencia ha de funcionar este si ha de desarrollar 500 kW y se pretende que el factor de potencia global pase a valer 0,97?",
    ["0,97 capacitivo", "0,8 capacitivo", "0,6 capacitivo", "0,7 capacitivo"],
    1,
    [
      paso("Calculamos la reactiva de la instalación y la que se admite con 0,97:", r`Q_1 = 1\,000 \cdot \operatorname{tg}(\arccos 0{,}8) = 750\ \text{kvar} \paso{con 0,97} Q = 1\,500 \cdot 0{,}25 \approx 375\ \text{kvar}`),
      paso("El motor tiene que dar la diferencia con sus 500 kW:", r`Q_m = 750 - 375 = 375\ \text{kvar} \paso{tangente} \operatorname{tg}\varphi_m = \frac{375}{500} = 0{,}75`),
      paso("Una tangente de 0,75 es un factor de potencia de 0,8, capacitivo porque cede reactiva.", r`\cos\varphi_m = \frac{1}{\sqrt{1 + 0{,}75^2}} = 0{,}8`),
    ],
    [
      "Con 0,97 el motor apenas daría 125 kvar.",
      null,
      "Daría 667 kvar: el conjunto pasaría de 0,99.",
      "Daría 510 kvar: el conjunto pasaría de 0,97.",
    ],
    [
      porque(2, "t5r-motor-fdp-08-total", "¿Por qué el total es de 1500 kW?", [
        ["El motor también consume activa: sus 500 kW se suman a los de la instalación."],
        ["El 0,97 se aplica al conjunto.", r`P = 1\,000 + 500`],
      ], "Por eso se admite más reactiva."),
    ],
  ),
  pregunta(
    "t5r-alternador-motor",
    "corregir-factor-potencia",
    "Un alternador alimenta directamente a un motor síncrono sobreexcitado. El alternador",
    ["deberá estar sobreexcitado", "deberá estar subexcitado", "puede estar sobreexcitado o subexcitado", "Ninguna de las anteriores es cierta"],
    1,
    [
      paso("El motor sobreexcitado cede reactiva. Sin más cargas, alguien tiene que absorberla: el alternador."),
      paso("Un generador que absorbe reactiva está subexcitado."),
    ],
    [
      "Si los dos cedieran reactiva, nadie la absorbería.",
      null,
      "La reactiva que cede uno la tiene que absorber el otro.",
      "La segunda es cierta.",
    ],
    [
      porque(1, "t5r-alternador-motor-balance", "¿Por qué tiene que cuadrar la reactiva?", [
        ["En un circuito aislado, la reactiva que se cede es la que se absorbe."],
        ["Es el mismo balance que con la activa.", r`Q_{alternador} + Q_{motor} = 0`],
      ], "Uno cede y el otro absorbe."),
    ],
  ),
  pregunta(
    "t5r-trafo-motor-fdp1",
    "corregir-factor-potencia",
    "La tensión del secundario de un transformador cuya carga es un motor síncrono con factor de potencia 1",
    [
      "será siempre mayor que la de vacío",
      "será menor que la de vacío en cualquier caso",
      "será siempre igual a la de vacío",
      "será igual a la de vacío si no hay pérdidas y menor si las hay",
    ],
    1,
    [
      paso("Con factor de potencia 1, la caída de Kapp es la parte de la resistencia:", r`\Delta u = c \cdot \varepsilon_{Rcc} \cdot \cos\varphi > 0`),
      paso("Y aunque la resistencia fuera nula, la caída en la reactancia, a 90°, alarga la tensión del primario respecto a la del secundario.", r`U_1^2 = U_2^2 + (X_{cc} \cdot I)^2`),
    ],
    [
      "Para que suba hace falta corriente adelantada.",
      null,
      "Con carga, la caída no es nula.",
      "Sin pérdidas también baja un poco, por la reactancia.",
    ],
    [
      porque(2, "t5r-trafo-motor-fdp1-segundo", "¿Por qué Kapp no lo ve?", [
        ["Kapp es una aproximación: se queda con la proyección de la caída sobre la tensión."],
        ["La parte perpendicular solo cuenta con su cuadrado, que es pequeño."],
      ], "Pequeña, pero siempre hacia abajo."),
    ],
  ),
  pregunta(
    "t5r-mas-potencia-par-cte",
    "variador-uf",
    "Un motor de 400 V, 50 Hz, 1470 rpm, arrastra una carga de par constante. ¿Con cuál de las siguientes alimentaciones desarrolla más potencia?",
    ["320 V, 50 Hz", "380 V, 50 Hz", "320 V, 40 Hz", "380 V, 47,5 Hz"],
    1,
    [
      paso("Con par constante, la potencia es proporcional a la velocidad: buscamos la que gira más rápido."),
      paso("A 50 Hz, el deslizamiento crece con el cuadrado de la tensión. Con 380 V:", r`n_2 = 30 \cdot \left(\frac{400}{380}\right)^2 \approx 33\ \text{rpm} \paso{velocidad} n \approx 1\,467\ \text{rpm}`),
      paso("Con 320 V gira a unas 1453 rpm. Las de 40 y 47,5 Hz mantienen el flujo, pero el campo gira más despacio: 1170 y 1395 rpm."),
    ],
    [
      "Con menos tensión el deslizamiento sube: unas 1453 rpm.",
      null,
      "El campo gira a 1200 rpm: unas 1170 rpm.",
      "El campo gira a 1425 rpm: unas 1395 rpm.",
    ],
    [
      porque(3, "t5r-mas-potencia-par-cte-flujo", "¿Por qué a 40 y 47,5 Hz el deslizamiento es el nominal?", [
        ["En los dos casos U entre f vale 8, como en el nominal: el flujo es el nominal."],
        ["Con el mismo flujo y el mismo par, el deslizamiento en rpm es el mismo.", r`\frac{320}{40} = \frac{380}{47{,}5} = \frac{400}{50}`],
      ], "Solo cambia la velocidad del campo."),
    ],
  ),
  pregunta(
    "t5r-mas-corriente-par-cte",
    "variador-uf",
    "Un motor de 400 V, 50 Hz, 1470 rpm, arrastra una carga de par constante. ¿Con cuál de las siguientes alimentaciones absorbe mayor corriente?",
    ["320 V, 50 Hz", "400 V, 50 Hz", "320 V, 40 Hz", "240 V, 30 Hz"],
    0,
    [
      paso("Con par constante, la corriente es par entre flujo, y el flujo va con U entre f:", r`I \approx \frac{M}{k \cdot \Phi}; \quad \Phi = k' \cdot \frac{U}{f}`),
      paso("Las otras tres tienen U entre f igual a 8, el flujo nominal. Con 320 V y 50 Hz es 6,4: el flujo baja al 80 % y la corriente sube.", r`\frac{320}{50} = 6{,}4 < 8`),
    ],
    [
      null,
      "Es el punto nominal: flujo nominal.",
      "U entre f vale 8: flujo nominal y la misma corriente.",
      "U entre f vale 8: flujo nominal y la misma corriente.",
    ],
    [
      porque(2, "t5r-mas-corriente-par-cte-magnetizante", "¿Y la corriente magnetizante?", [
        ["Baja algo con el flujo."],
        ["Pero la de carga sube un 25 %, que pesa mucho más."],
      ], "En conjunto, la corriente sube."),
    ],
  ),
  pregunta(
    "t5r-480-60",
    "variador-uf",
    "Se quiere utilizar un motor trifásico de jaula de 400 V, 50 Hz, en una red de 480 V, 60 Hz. ¿Cómo variarán los valores nominales de la velocidad y la potencia?",
    ["Se mantiene la potencia y aumenta la velocidad", "Se mantiene la velocidad y aumenta la potencia", "Aumentan la velocidad y la potencia", "No es posible ese funcionamiento"],
    2,
    [
      paso("U entre f vale 8 en los dos casos: el flujo es el nominal y el par nominal también.", r`\frac{480}{60} = \frac{400}{50} = 8`),
      paso("La velocidad sube un 20 % con la frecuencia. Con el mismo par, la potencia sube lo mismo.", r`P = M \cdot \Omega`),
    ],
    [
      "Con el mismo par y más velocidad, la potencia sube.",
      "La velocidad sigue a la frecuencia: sube un 20 %.",
      null,
      "Es posible: el flujo es el nominal.",
    ],
    [
      porque(2, "t5r-480-60-corriente", "¿Y la corriente?", [
        ["Con el mismo flujo y el mismo par, la corriente es la misma."],
        ["Más tensión y la misma corriente: más potencia sin calentarse más."],
      ], "Gana un 20 % de potencia."),
    ],
  ),
  pregunta(
    "t5r-generador-150",
    "variador-uf",
    "Si un motor trifásico de jaula de 400 V, 50 Hz, 1470 rpm, gira a 1485 rpm cuando es alimentado a 384 V, 48 Hz, se puede afirmar que",
    [
      "funcionará como motor y la corriente será, aproximadamente, la mitad de la nominal",
      "funcionará como generador y la corriente será, aproximadamente, el 150 % de la nominal",
      "funcionará como motor y la corriente será, aproximadamente, el 150 % de la nominal",
      "funcionará como generador y la corriente será, aproximadamente, la mitad de la nominal",
    ],
    1,
    [
      paso("U entre f vale 8: el flujo es el nominal. El campo gira a 1440 rpm y el rotor a 1485: va por delante.", r`n_1 = \frac{48}{50} \cdot 1\,500 = 1\,440 \paso{deslizamiento} n_2 = 1\,440 - 1\,485 = -45\ \text{rpm}`),
      paso("Con el flujo nominal, la corriente es proporcional al deslizamiento en rpm. El nominal era de 30 rpm:", r`\frac{I}{I_n} = \frac{45}{30} = 1{,}5`),
    ],
    [
      "El rotor va más rápido que el campo: es generador.",
      null,
      "El rotor va más rápido que el campo: es generador.",
      "El deslizamiento es de 45 rpm, más que el nominal: el 150 %.",
    ],
    [
      porque(2, "t5r-generador-150-rpm", "¿Por qué se puede comparar en rpm?", [
        ["Con el flujo constante, el par solo depende de la frecuencia del rotor."],
        ["La frecuencia del rotor es proporcional al deslizamiento en rpm.", r`f_2 = \frac{p \cdot n_2}{60}`],
      ], "45 rpm frente a 30 rpm: un 50 % más."),
    ],
  ),
  pregunta(
    "t5r-arranque-2hz",
    "variador-uf",
    "¿A qué frecuencia, aproximadamente, hay que alimentar un motor de 50 Hz, 1460 rpm, para que desarrolle en el arranque un par igual al 150 % del nominal, manteniendo el flujo constante?",
    ["1 Hz", "2 Hz", "1,5 Hz", "50 Hz"],
    1,
    [
      paso("Con el flujo constante, el par es proporcional al deslizamiento en rpm. El nominal es de 40 rpm:", r`n_2 = 1{,}5 \cdot 40 = 60\ \text{rpm}`),
      paso("En el arranque el rotor está parado: el campo tiene que girar a 60 rpm. Con 4 polos:", r`f = \frac{60}{1\,500} \cdot 50 = 2\ \text{Hz}`),
    ],
    [
      "Daría 30 rpm de deslizamiento: el 75 % del par nominal.",
      null,
      "Daría 45 rpm: el 112 % del par nominal.",
      "A 50 Hz el deslizamiento sería de 1500 rpm, muy fuera de la zona lineal.",
    ],
    [
      porque(2, "t5r-arranque-2hz-corriente", "¿Y la corriente de arranque?", [
        ["Con el flujo constante y un 150 % del par, la corriente es la del 150 % de carga."],
        ["Muy lejos de las 6 o 7 veces de un arranque directo."],
      ], "Así arranca un variador."),
    ],
  ),
  pregunta(
    "t5r-ventilador-23",
    "variador-conexion-ventiladores",
    "Un motor de inducción de 400 V, 50 Hz, 1470 rpm, 150 A, acciona una carga de par cuadrático consumiendo 100 A. Con un variador de flujo constante se lleva la velocidad a 740 rpm. ¿Cuáles serán la frecuencia y la corriente?",
    ["24,8 Hz y 100 A", "24,8 Hz y 25 A", "25,3 Hz y 100 A", "24,8 Hz y 75 A"],
    1,
    [
      paso("Con 100 A el deslizamiento es dos tercios del nominal. A la mitad de velocidad, el par cuadrático baja a la cuarta parte:", r`n_2 = \frac{100}{150} \cdot 30 = 20\ \text{rpm} \paso{un cuarto} n_2' = 5\ \text{rpm}`),
      paso("La corriente baja con el par, y el campo gira 5 rpm por encima del rotor:", r`I = \frac{100}{4} = 25\ \text{A}; \quad n_1 = 745\ \text{rpm} \paso{frecuencia} f = \frac{745}{1\,500} \cdot 50 \approx 24{,}8\ \text{Hz}`),
    ],
    [
      "Con par cuadrático, a la mitad de velocidad el par baja a la cuarta parte: la corriente también.",
      null,
      "La frecuencia sale con el deslizamiento de partida, y la corriente no se queda en 100 A.",
      "La corriente baja con el par, a la cuarta parte.",
    ],
    [
      porque(1, "t5r-ventilador-23-velocidad", "¿Por qué el motor gira a 1480 rpm al principio?", [
        ["Con 100 A el par es dos tercios del nominal."],
        ["El deslizamiento también: 20 rpm en lugar de 30.", r`1\,500 - 20 = 1\,480\ \text{rpm}`],
      ], "De ahí sale la mitad de velocidad: 740 rpm."),
    ],
  ),
  pregunta(
    "t5r-serie-vacio",
    "universal-dahlander",
    "Un motor serie, como el universal, funciona en vacío. ¿Qué ocurre?",
    [
      "El flujo es pequeño, y la velocidad, pequeña",
      "La fuerza electromotriz es pequeña, y la corriente, elevada, como en un arranque",
      "La corriente es pequeña, y el flujo y la velocidad, muy grandes",
      "No puede funcionar en vacío, porque la velocidad sería demasiado elevada",
    ],
    3,
    [
      paso("En un motor serie el flujo lo crea la propia corriente del inducido. En vacío la corriente es pequeña, y el flujo también."),
      paso("Para generar una fuerza electromotriz casi igual a la tensión con poco flujo, tiene que girar muy deprisa: se embala.", r`E = k \cdot \Phi \cdot n \approx U \paso{poco flujo} n \text{ muy grande}`),
    ],
    [
      "Con poco flujo la velocidad es grande, no pequeña.",
      "La fuerza electromotriz es casi la tensión, y la corriente pequeña.",
      "El flujo es pequeño, no grande.",
      null,
    ],
    [
      porque(2, "t5r-serie-vacio-uso", "¿Cómo se usan entonces?", [
        ["Siempre con una carga unida, como un taladro o una aspiradora."],
        ["Su rozamiento y la carga limitan la velocidad."],
      ], "Nunca se dejan en vacío con transmisión por correa."),
    ],
  ),
];

export const { questions: TEMA_5_REPASO, doubts: DUDAS_TEMA_5_REPASO, why: OPCIONES_TEMA_5_REPASO } = repartir(ENTRIES);
