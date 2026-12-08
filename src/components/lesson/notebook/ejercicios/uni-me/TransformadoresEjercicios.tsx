"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";

/**
 * University · Máquinas Eléctricas · Tema 1 Transformadores: ejercicios resueltos en pizarra.
 * Un ejercicio por tipo de problema del tema (1.1–1.9 de `docs/university/maquinas-electricas-temario.md`),
 * con enunciados y datos propios.
 */
export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Ensayos, alimentación y rendimiento",
    level: "reto",
    lesson: 2,
    statement: (
      <p>
        Un transformador monofásico de 50 kVA, 6 000/230 V, 50 Hz, se ensaya así. Vacío, por baja: 230 V y 250 W. Cortocircuito, por alta y con la
        corriente nominal: 270 V y 900 W. Calcula los parámetros de la rama serie vistos desde alta, la tensión que hay que aplicar en alta para tener
        230 V a plena carga con factor de potencia 0,8 inductivo, el rendimiento en ese punto, la corriente de un cortocircuito en bornes de baja y el
        rendimiento máximo con ese factor de potencia.
      </p>
    ),
    steps: [
      { tex: String.raw`I_{1n} = \frac{50\,000}{6\,000} \approx 8{,}33\ \text{A},\quad \varepsilon_{cc} = \frac{270}{6\,000} = 4{,}5\,\%`, say: "Calculamos la corriente nominal de alta y la tensión de cortocircuito relativa." },
      { tex: String.raw`\varepsilon_{Rcc} = \frac{900}{50\,000} = 1{,}8\,\%,\quad \varepsilon_{Xcc} = \sqrt{4{,}5^2 - 1{,}8^2} \approx 4{,}12\,\%`, say: "Separamos la parte resistiva y la reactiva." },
      { tex: String.raw`R_{cc} = \frac{900}{8{,}33^2} \approx 12{,}96\ \Omega,\quad Z_{cc} = \frac{270}{8{,}33} = 32{,}4\ \Omega,\quad X_{cc} \approx 29{,}7\ \Omega`, say: "Pasamos a ohmios, vistos desde alta." },
      { tex: String.raw`\Delta u = 1{,}8\cdot 0{,}8 + 4{,}12\cdot 0{,}6 \approx 3{,}91\,\%`, say: "Calculamos la caída de tensión a plena carga con carga inductiva." },
      { tex: String.raw`U_1 \approx 6\,000\,(1 + 0{,}0391) \approx 6\,235\ \text{V}`, say: "Para tener 230 V en carga, la alta tiene que compensar esa caída." },
      { tex: String.raw`\eta = \frac{40\,000}{40\,000 + 250 + 900} \approx 97{,}21\,\%`, say: "Calculamos el rendimiento: entrega 40 kW y pierde el hierro y el cobre a plena carga." },
      { tex: String.raw`I_{2n} = \frac{50\,000}{230} \approx 217{,}4\ \text{A},\quad I_{2cc} = \frac{217{,}4}{0{,}045} \approx 4\,831\ \text{A}`, say: "En un cortocircuito en bornes solo limita la impedancia de cortocircuito." },
      { tex: String.raw`c_{opt} = \sqrt{\frac{250}{900}} \approx 0{,}527,\quad \eta_{\max} = \frac{0{,}527\cdot 40\,000}{0{,}527\cdot 40\,000 + 500} \approx 97{,}68\,\%`, say: "El rendimiento es máximo cuando el cobre pierde lo mismo que el hierro.", note: "En ese punto las pérdidas totales son el doble de las de vacío: 500 W." },
    ],
    answer: "Rcc = 12,96 ohmios, Xcc = 29,7 ohmios; U1 = 6 235 V; 97,21 %; 4 831 A; 97,68 %",
    answerTex: String.raw`R_{cc} \approx 12{,}96\ \Omega,\ X_{cc} \approx 29{,}7\ \Omega;\ U_1 \approx 6\,235\ \text{V};\ \eta \approx 97{,}21\,\%;\ I_{2cc} \approx 4\,831\ \text{A};\ \eta_{\max} \approx 97{,}68\,\%`,
  },
  {
    title: "Ensayo no normalizado y efecto Ferranti",
    level: "medio",
    lesson: 3,
    statement: (
      <p>
        Un transformador monofásico de 25 kVA, 3 000/400 V, se ensaya en cortocircuito por alta con 5 A: 81 V y 150 W. Alimenta 20 kVA con factor de
        potencia 0,9. Calcula la tensión en el secundario si la carga es inductiva y si es capacitiva.
      </p>
    ),
    steps: [
      { tex: String.raw`I_{1n} = \frac{25\,000}{3\,000} \approx 8{,}33\ \text{A},\quad \frac{I_{1n}}{5} \approx 1{,}667`, say: "El ensayo no se hizo con la corriente nominal: vemos cuánto hay que escalarlo." },
      { tex: String.raw`U_{cc} = 81\cdot 1{,}667 = 135\ \text{V},\quad P_{cc} = 150\cdot 1{,}667^2 \approx 416{,}7\ \text{W}`, say: "La tensión crece con la corriente y las pérdidas con su cuadrado." },
      { tex: String.raw`\varepsilon_{cc} = 4{,}5\,\%,\quad \varepsilon_{Rcc} \approx 1{,}667\,\%,\quad \varepsilon_{Xcc} \approx 4{,}18\,\%`, say: "Obtenemos las tensiones de cortocircuito relativas." },
      { tex: String.raw`c = 0{,}8,\quad \cos\varphi = 0{,}9,\quad \sin\varphi \approx 0{,}436`, say: "Calculamos el índice de carga y el ángulo." },
      { tex: String.raw`\Delta u = 0{,}8\,(1{,}5 + 1{,}822) \approx 2{,}66\,\% \;\Rightarrow\; U_2 \approx 389{,}4\ \text{V}`, say: "Con carga inductiva los dos términos suman." },
      { tex: String.raw`\Delta u = 0{,}8\,(1{,}5 - 1{,}822) \approx -0{,}26\,\% \;\Rightarrow\; U_2 \approx 401{,}0\ \text{V}`, say: "Con carga capacitiva el término de la reactancia resta y gana: la tensión sube.", note: "Es el efecto Ferranti: en carga hay más tensión que en vacío." },
    ],
    answer: "389,4 V con carga inductiva y 401,0 V con carga capacitiva",
    answerTex: String.raw`U_2 \approx 389{,}4\ \text{V (inductiva)} \qquad U_2 \approx 401{,}0\ \text{V (capacitiva)}`,
  },
  {
    title: "Impedancia de cortocircuito desde dos cargas",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Un transformador monofásico de 160 kVA, 10 000/400 V, alimentado a 10 000 V, da 392 V con su carga nominal resistiva y 384 V con su carga
        nominal puramente inductiva. Calcula su resistencia y su reactancia de cortocircuito vistas desde cada lado.
      </p>
    ),
    steps: [
      { tex: String.raw`\cos\varphi = 1:\ \Delta u = \varepsilon_{Rcc} = \frac{400 - 392}{400} = 2\,\%`, say: "Con carga resistiva a plena carga, la caída es solo la de la resistencia." },
      { tex: String.raw`\cos\varphi = 0:\ \Delta u = \varepsilon_{Xcc} = \frac{400 - 384}{400} = 4\,\%`, say: "Con carga inductiva pura, la caída es solo la de la reactancia." },
      { tex: String.raw`Z_{b2} = \frac{400^2}{160\,000} = 1\ \Omega,\quad Z_{b1} = \frac{10\,000^2}{160\,000} = 625\ \Omega`, say: "Calculamos la impedancia base de cada lado." },
      { tex: String.raw`R_{cc2} = 0{,}02\ \Omega,\ X_{cc2} = 0{,}04\ \Omega;\quad R_{cc1} = 12{,}5\ \Omega,\ X_{cc1} = 25\ \Omega`, say: "Multiplicamos cada tensión relativa por la base de cada lado.", note: "Entre un lado y otro la relación es la de transformación al cuadrado: 25 al cuadrado es 625." },
    ],
    answer: "Baja: 0,02 y 0,04 ohmios; alta: 12,5 y 25 ohmios",
    answerTex: String.raw`R_{cc2} = 0{,}02\ \Omega,\ X_{cc2} = 0{,}04\ \Omega \qquad R_{cc1} = 12{,}5\ \Omega,\ X_{cc1} = 25\ \Omega`,
  },
  {
    title: "Elegir la toma",
    level: "medio",
    lesson: 4,
    statement: (
      <p>
        Un transformador trifásico de 630 kVA, 20 kV ± 2,5 % ± 5 % / 420 V, está en una red de 19,4 kV. Con la carga habitual (500 kVA) su caída de
        tensión es del 3,5 %, y la carga necesita al menos 400 V. Elige la toma y calcula la corriente de línea en alta con esa toma.
      </p>
    ),
    steps: [
      { tex: String.raw`U_{20} \ge \frac{400}{1 - 0{,}035} \approx 414{,}5\ \text{V}`, say: "Calculamos la tensión de vacío necesaria para que, tras la caída, queden 400 V." },
      { tex: String.raw`U_{20} = \frac{19\,400\cdot 420}{20\,000\,(1+t)} = \frac{407{,}4}{1+t}`, say: "Escribimos la tensión de vacío en función de la toma." },
      { tex: String.raw`t = 0:\ 407{,}4\ \text{V};\quad t = -2{,}5\,\%:\ 417{,}8\ \text{V}`, say: "Con la toma central no llega; con la de menos 2,5 % sí, y es la más cercana." },
      { tex: String.raw`U_2 = 417{,}8\,(1 - 0{,}035) \approx 403{,}2\ \text{V}`, say: "Comprobamos la tensión en la carga." },
      { tex: String.raw`I_2 = \frac{500\,000}{\sqrt3\cdot 403{,}2} \approx 716\ \text{A},\quad I_1 = I_2\,\frac{417{,}8}{19\,400} \approx 15{,}4\ \text{A}`, say: "La corriente de alta es la de baja dividida por la relación de transformación con esa toma." },
    ],
    answer: "Toma de menos 2,5 %: 403,2 V en la carga y 15,4 A en alta",
    answerTex: String.raw`t = -2{,}5\,\%:\ U_2 \approx 403{,}2\ \text{V},\ I_1 \approx 15{,}4\ \text{A}`,
  },
  {
    title: "Potencias absorbidas y rendimiento",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un transformador trifásico de 250 kVA tiene P<sub>0</sub> = 650 W, corriente de vacío del 1 %, P<sub>cc</sub> = 3 250 W y tensión de cortocircuito del 4 %.
        Alimenta 200 kVA con factor de potencia 0,85 inductivo. Calcula el rendimiento y las potencias activa y reactiva que absorbe de la red.
      </p>
    ),
    steps: [
      { tex: String.raw`c = 0{,}8,\quad P_2 = 170\ \text{kW},\quad Q_2 = 200\cdot 0{,}527 \approx 105{,}4\ \text{kvar}`, say: "Calculamos lo que entrega a la carga." },
      { tex: String.raw`P_{Cu} = 0{,}8^2\cdot 3\,250 = 2\,080\ \text{W},\quad P_1 = 170\,000 + 650 + 2\,080 = 172\,730\ \text{W}`, say: "La activa absorbida es la entregada más las pérdidas." },
      { tex: String.raw`\eta = \frac{170\,000}{172\,730} \approx 98{,}42\,\%`, say: "Calculamos el rendimiento." },
      { tex: String.raw`\varepsilon_{Rcc} = 1{,}3\,\%,\quad \varepsilon_{Xcc} = \sqrt{4^2 - 1{,}3^2} \approx 3{,}78\,\%`, say: "Separamos la parte reactiva de la tensión de cortocircuito." },
      { tex: String.raw`Q_{cc} = 0{,}8^2\cdot 0{,}0378\cdot 250 \approx 6{,}05\ \text{kvar},\quad Q_0 \approx 0{,}01\cdot 250 = 2{,}5\ \text{kvar}`, say: "La reactancia de dispersión y la magnetización también consumen reactiva.", note: "La corriente de vacío es casi toda magnetizante, así que su potencia aparente es casi toda reactiva." },
      { tex: String.raw`Q_1 \approx 105{,}4 + 6{,}05 + 2{,}5 \approx 113{,}9\ \text{kvar}`, say: "Sumamos todas las reactivas." },
    ],
    answer: "98,42 %; absorbe 172,7 kW y 113,9 kvar",
    answerTex: String.raw`\eta \approx 98{,}42\,\%,\quad P_1 = 172{,}73\ \text{kW},\quad Q_1 \approx 113{,}9\ \text{kvar}`,
  },
  {
    title: "Cortocircuito en un Yd",
    level: "medio",
    lesson: 6,
    statement: (
      <p>
        Un transformador trifásico de 400 kVA, 25 kV/6,3 kV, conexión Yd, tiene una tensión de cortocircuito del 5 %. Se produce un cortocircuito
        trifásico en bornes de baja. Calcula la corriente que circula por cada bobina de alta y de baja.
      </p>
    ),
    steps: [
      { tex: String.raw`I_{1n} = \frac{400\,000}{\sqrt3\cdot 25\,000} \approx 9{,}24\ \text{A},\quad I_{2n} = \frac{400\,000}{\sqrt3\cdot 6\,300} \approx 36{,}66\ \text{A}`, say: "Calculamos las corrientes nominales de línea." },
      { tex: String.raw`I_{1cc} = \frac{9{,}24}{0{,}05} \approx 184{,}8\ \text{A},\quad I_{2cc} = \frac{36{,}66}{0{,}05} \approx 733{,}2\ \text{A}`, say: "Dividimos entre la tensión de cortocircuito relativa." },
      { tex: String.raw`\text{alta (Y)}:\ I_{bob} = I_{1cc} \approx 184{,}8\ \text{A}`, say: "En estrella, cada bobina lleva la corriente de línea." },
      { tex: String.raw`\text{baja (d)}:\ I_{bob} = \frac{733{,}2}{\sqrt3} \approx 423{,}3\ \text{A}`, say: "En triángulo, la de línea entre raíz de tres." },
    ],
    answer: "184,8 A por cada bobina de alta y 423,3 A por cada bobina de baja",
    answerTex: String.raw`I_{bob,1} \approx 184{,}8\ \text{A} \qquad I_{bob,2} \approx 423{,}3\ \text{A}`,
  },
  {
    title: "Reparto entre dos transformadores",
    level: "medio",
    lesson: 7,
    statement: (
      <p>
        Dos transformadores en paralelo, con la misma relación y el mismo grupo: A de 800 kVA y tensión de cortocircuito del 5 %, y B de 1 000 kVA
        y del 6 %. Alimentan 1 500 kVA. ¿Cuánto da cada uno? ¿Cuál es la potencia máxima del conjunto sin sobrecargar ninguno?
      </p>
    ),
    steps: [
      { tex: String.raw`5\,c_A = 6\,c_B \;\Rightarrow\; c_B = \tfrac{5}{6}\,c_A`, say: "Los dos tienen la misma caída de tensión." },
      { tex: String.raw`800\,c_A + 1\,000\cdot\tfrac{5}{6}\,c_A = 1\,500 \;\Rightarrow\; c_A \approx 0{,}918`, say: "Las dos potencias suman la de la carga." },
      { tex: String.raw`S_A \approx 734{,}7\ \text{kVA},\quad c_B \approx 0{,}765,\quad S_B \approx 765{,}3\ \text{kVA}`, say: "Calculamos lo que da cada uno." },
      { tex: String.raw`c_A = 1:\ S_{\max} = 800 + 1\,000\cdot\tfrac{5}{6} \approx 1\,633\ \text{kVA}`, say: "A, con menor tensión de cortocircuito, llega antes al 100 %: ahí está el límite.", note: "De 1 800 kVA instalados solo se aprovechan unos 1 633." },
    ],
    answer: "A da 734,7 kVA y B 765,3 kVA; como mucho 1 633 kVA",
    answerTex: String.raw`S_A \approx 734{,}7\ \text{kVA},\ S_B \approx 765{,}3\ \text{kVA};\quad S_{\max} \approx 1\,633\ \text{kVA}`,
  },
  {
    title: "Red con transformadores en paralelo, por unidad",
    level: "reto",
    lesson: 8,
    statement: (
      <p>
        Una red de 45 kV de potencia de cortocircuito infinita alimenta T1 (10 MVA, 45/15 kV, tensión de cortocircuito del 7 %). T1 alimenta una
        línea de 15 kV de reactancia 1,8 Ω, y al final de la línea hay dos transformadores en paralelo de 15/0,4 kV: T2 de 2 MVA y 5 %, y T3 de 3 MVA y 6 %.
        Calcula la corriente de un cortocircuito trifásico en las barras de 400 V y cuánto aporta cada transformador.
      </p>
    ),
    steps: [
      { tex: String.raw`S_b = 10\ \text{MVA};\quad U_b = 45,\ 15,\ 0{,}4\ \text{kV}`, say: "Elegimos las bases: una potencia común y la tensión nominal de cada zona." },
      { tex: String.raw`x_{T1} = 0{,}07,\quad x_L = \frac{1{,}8}{15^2/10} = \frac{1{,}8}{22{,}5} = 0{,}08`, say: "T1 ya está en la base de 10 MVA; la línea se divide por la impedancia base de 15 kV." },
      { tex: String.raw`x_{T2} = 0{,}05\cdot\frac{10}{2} = 0{,}25,\quad x_{T3} = 0{,}06\cdot\frac{10}{3} = 0{,}2`, say: "Pasamos T2 y T3 a la base del sistema." },
      { tex: String.raw`x_{T2\parallel T3} = \frac{0{,}25\cdot 0{,}2}{0{,}45} \approx 0{,}111`, say: "Los dos en paralelo." },
      { tex: String.raw`x = 0{,}07 + 0{,}08 + 0{,}111 \approx 0{,}261,\quad i_{cc} = \frac{1}{0{,}261} \approx 3{,}83`, say: "Sumamos en serie hasta la falta, con tensión de 1 por unidad." },
      { tex: String.raw`I_b = \frac{10^7}{\sqrt3\cdot 400} \approx 14\,434\ \text{A} \;\Rightarrow\; I_{cc} \approx 55{,}3\ \text{kA}`, say: "Volvemos a amperios en la zona de 400 V." },
      { tex: String.raw`I_{T2} = 55{,}3\cdot\frac{0{,}2}{0{,}45} \approx 24{,}6\ \text{kA},\quad I_{T3} \approx 30{,}7\ \text{kA}`, say: "La corriente se reparte al revés que las reactancias de cada rama." },
    ],
    answer: "55,3 kA en total: 24,6 kA por T2 y 30,7 kA por T3",
    answerTex: String.raw`I_{cc} \approx 55{,}3\ \text{kA};\quad I_{T2} \approx 24{,}6\ \text{kA},\ I_{T3} \approx 30{,}7\ \text{kA}`,
  },
  {
    title: "Transformador que alimenta un motor",
    level: "reto",
    statement: (
      <p>
        Un transformador trifásico de 250 kVA, 20 kV ± 2,5 % ± 5 % / 400 V, con tensión de cortocircuito del 5 % y P<sub>cc</sub> = 3 750 W, alimenta un
        motor de inducción de 160 kW, rendimiento 0,95 y factor de potencia 0,87. Con 20 kV en alta y la toma central, ¿qué tensión recibe el motor?
        ¿Qué toma lo deja más cerca de 400 V?
      </p>
    ),
    steps: [
      { tex: String.raw`P = \frac{160}{0{,}95} \approx 168{,}4\ \text{kW},\quad S = \frac{168{,}4}{0{,}87} \approx 193{,}6\ \text{kVA}`, say: "El motor absorbe su potencia útil dividida por el rendimiento." },
      { tex: String.raw`c = \frac{193{,}6}{250} \approx 0{,}774`, say: "Calculamos el índice de carga del transformador." },
      { tex: String.raw`\varepsilon_{Rcc} = \frac{3\,750}{250\,000} = 1{,}5\,\%,\quad \varepsilon_{Xcc} = \sqrt{5^2 - 1{,}5^2} \approx 4{,}77\,\%`, say: "Separamos las tensiones de cortocircuito relativas." },
      { tex: String.raw`\Delta u = 0{,}774\,(1{,}5\cdot 0{,}87 + 4{,}77\cdot 0{,}493) \approx 2{,}83\,\%`, say: "Calculamos la caída con el factor de potencia del motor." },
      { tex: String.raw`U_{motor} \approx 400\,(1 - 0{,}0283) \approx 388{,}7\ \text{V}`, say: "Con la toma central el motor queda por debajo de su tensión." },
      { tex: String.raw`t = -2{,}5\,\%:\ U_{20} = \frac{400}{0{,}975} \approx 410{,}3\ \text{V} \;\Rightarrow\; U_{motor} \approx 398{,}7\ \text{V}`, say: "Con menos espiras en alta sube la tensión de baja y compensa la caída.", note: "Con la toma de menos 5 % quedarían unos 409 V: se pasaría." },
    ],
    answer: "388,7 V con la toma central; con la de menos 2,5 % recibe 398,7 V",
    answerTex: String.raw`U_{motor} \approx 388{,}7\ \text{V};\quad t = -2{,}5\,\%:\ U_{motor} \approx 398{,}7\ \text{V}`,
  },
  {
    title: "Núcleo y espiras del secundario",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        Un transformador monofásico de 15 kV/400 V, 50 Hz, tiene un primario de 1 250 espiras y un núcleo de 300 cm² de sección neta. ¿Qué inducción
        máxima alcanza y cuántas espiras lleva el secundario?
      </p>
    ),
    steps: [
      { tex: String.raw`\Phi_{\max} = \frac{15\,000}{4{,}44\cdot 50\cdot 1\,250} \approx 0{,}054\ \text{Wb}`, say: "El flujo sale de la tensión del primario, la frecuencia y sus espiras." },
      { tex: String.raw`B_{\max} = \frac{0{,}054}{0{,}03} \approx 1{,}8\ \text{T}`, say: "Dividimos por la sección: es un valor habitual de chapa de grano orientado." },
      { tex: String.raw`N_2 = 1\,250\cdot\frac{400}{15\,000} \approx 33{,}3`, say: "Misma tensión por espira en los dos devanados." },
      { tex: String.raw`N_2 = 34 \;\Rightarrow\; U_2 = 34\cdot 12 = 408\ \text{V}`, say: "Las espiras son enteras: con 34 da 12 voltios por espira, algo más de 400, que compensa la caída en carga." },
    ],
    answer: "1,8 T y 34 espiras (408 V en vacío)",
    answerTex: String.raw`B_{\max} \approx 1{,}8\ \text{T};\quad N_2 = 34\ (U_{20} = 408\ \text{V})`,
  },
  {
    title: "Ramas del circuito desde los ensayos",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Transformador monofásico de 100 kVA, 10 000/400 V. Ensayo de vacío por alta: 10 000 V, 0,25 A y 400 W. Ensayo de cortocircuito por alta, hecho
        con 6 A: 270 V y 540 W. Calcula las tensiones de cortocircuito relativas y las dos ramas del circuito equivalente vistas desde alta.
      </p>
    ),
    steps: [
      { tex: String.raw`I_{1n} = \frac{100\,000}{10\,000} = 10\ \text{A}`, say: "El ensayo no se hizo con la corriente nominal: primero la calculamos." },
      { tex: String.raw`U_{cc} = 270\cdot\frac{10}{6} = 450\ \text{V},\quad P_{cc} = 540\cdot\frac{10^2}{6^2} = 1\,500\ \text{W}`, say: "La tensión crece con la corriente y las pérdidas con su cuadrado." },
      { tex: String.raw`\varepsilon_{cc} = 4{,}5\,\%,\quad \varepsilon_{Rcc} = 1{,}5\,\%,\quad \varepsilon_{Xcc} \approx 4{,}24\,\%`, say: "Obtenemos las tres tensiones relativas de cortocircuito." },
      { tex: String.raw`R_{cc} = \frac{1\,500}{10^2} = 15\ \Omega,\quad Z_{cc} = 45\ \Omega,\quad X_{cc} \approx 42{,}4\ \Omega`, say: "Pasamos a ohmios, vistos desde alta." },
      { tex: String.raw`\cos\varphi_0 = \frac{400}{10\,000\cdot 0{,}25} = 0{,}16,\quad R_{Fe} = \frac{10\,000^2}{400} = 250\ \text{k}\Omega`, say: "De la rama de vacío: casi toda la corriente de vacío es magnetizante." },
      { tex: String.raw`X_\mu = \frac{10\,000}{0{,}25\cdot 0{,}987} \approx 40{,}5\ \text{k}\Omega`, say: "La reactancia magnetizante, con la parte reactiva de la corriente de vacío." },
    ],
    answer: "4,5 %, 1,5 % y 4,24 %; Rcc = 15 y Xcc = 42,4 ohmios; RFe = 250 y Xmu = 40,5 kiloohmios",
    answerTex: String.raw`R_{cc} = 15\ \Omega,\ X_{cc} \approx 42{,}4\ \Omega;\quad R_{Fe} = 250\ \text{k}\Omega,\ X_\mu \approx 40{,}5\ \text{k}\Omega`,
  },
  {
    title: "Carga inductiva y capacitiva",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un transformador de 100 kVA, 10 000/400 V, con tensiones de cortocircuito resistiva del 1,5 % y reactiva del 4,24 %, alimenta 80 kVA con factor de
        potencia 0,8. Calcula la tensión en el secundario si la carga es inductiva y si es capacitiva.
      </p>
    ),
    steps: [
      { tex: String.raw`c = \frac{80}{100} = 0{,}8,\quad \cos\varphi = 0{,}8,\quad \sin\varphi = 0{,}6`, say: "Calculamos el índice de carga y el ángulo." },
      { tex: String.raw`\Delta u = 0{,}8\,(1{,}5\cdot 0{,}8 + 4{,}24\cdot 0{,}6) \approx 3{,}0\,\%`, say: "Con carga inductiva los dos términos suman." },
      { tex: String.raw`U_2 \approx 400\,(1 - 0{,}030) \approx 388\ \text{V}`, say: "La tensión baja unos 12 voltios respecto al vacío." },
      { tex: String.raw`\Delta u = 0{,}8\,(1{,}5\cdot 0{,}8 - 4{,}24\cdot 0{,}6) \approx -1{,}08\,\%`, say: "Con carga capacitiva el término de la reactancia resta y gana." },
      { tex: String.raw`U_2 \approx 400\,(1 + 0{,}0108) \approx 404{,}3\ \text{V}`, say: "La tensión sube por encima de la de vacío: efecto Ferranti." },
    ],
    answer: "388 V con carga inductiva y 404,3 V con carga capacitiva",
    answerTex: String.raw`U_2 \approx 388\ \text{V (inductiva)} \qquad U_2 \approx 404{,}3\ \text{V (capacitiva)}`,
  },
  {
    title: "Toma para una red baja",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        Un transformador monofásico de 50 kVA, 15 000/230 V, con tomas de ± 2,5 % y ± 5 %, está en una red de 14 400 V. ¿Qué toma deja el secundario más
        cerca de 230 V en vacío? ¿Qué corriente toma de la red si alimenta 40 kW con factor de potencia 1?
      </p>
    ),
    steps: [
      { tex: String.raw`1 + t = \frac{14\,400}{15\,000} = 0{,}96 \;\Rightarrow\; t = -4\,\%`, say: "Haría falta un 4 % menos de espiras en alta." },
      { tex: String.raw`t = -5\,\%:\ U_{20} = 14\,400\cdot\frac{230}{15\,000\cdot 0{,}95} \approx 232{,}4\ \text{V}`, say: "Probamos la toma de menos 5 %." },
      { tex: String.raw`t = -2{,}5\,\%:\ U_{20} \approx 226{,}5\ \text{V}`, say: "Con menos 2,5 % se queda más lejos: nos quedamos con menos 5 %." },
      { tex: String.raw`I_2 = \frac{40\,000}{232{,}4} \approx 172\ \text{A},\quad I_1 \approx 172\cdot\frac{232{,}4}{14\,400} \approx 2{,}78\ \text{A}`, say: "Despreciando pérdidas, la potencia en los dos lados es la misma." },
    ],
    answer: "Toma de menos 5 % (232,4 V); 172 A en baja y 2,78 A de la red",
    answerTex: String.raw`t = -5\,\%,\ U_{20} \approx 232{,}4\ \text{V};\quad I_2 \approx 172\ \text{A},\ I_1 \approx 2{,}78\ \text{A}`,
  },
  {
    title: "Rendimiento y potencia absorbida",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un transformador de 100 kVA con pérdidas de vacío de 400 W y de cortocircuito de 1 500 W alimenta 75 kVA con factor de potencia 0,9 inductivo.
        Calcula el rendimiento, la potencia que absorbe de la red y su rendimiento máximo con ese factor de potencia.
      </p>
    ),
    steps: [
      { tex: String.raw`c = 0{,}75,\quad P_2 = 75\,000\cdot 0{,}9 = 67\,500\ \text{W}`, say: "Calculamos la potencia activa que entrega a la carga." },
      { tex: String.raw`P_{Cu} = 0{,}75^2\cdot 1\,500 \approx 844\ \text{W}`, say: "Las pérdidas en el cobre van con el cuadrado de la carga." },
      { tex: String.raw`P_1 = 67\,500 + 400 + 844 \approx 68\,744\ \text{W}`, say: "Lo que absorbe de la red es lo que entrega más las pérdidas." },
      { tex: String.raw`\eta = \frac{67\,500}{68\,744} \approx 98{,}19\,\%`, say: "Rendimiento en ese punto." },
      { tex: String.raw`c_{opt} = \sqrt{\frac{400}{1\,500}} \approx 0{,}516,\quad \eta_{\max} = \frac{0{,}516\cdot 90\,000}{0{,}516\cdot 90\,000 + 800} \approx 98{,}31\,\%`, say: "En el máximo, las pérdidas totales son el doble de las de vacío: 800 W." },
    ],
    answer: "98,19 %; absorbe 68 744 W; rendimiento máximo 98,31 %",
    answerTex: String.raw`\eta \approx 98{,}19\,\%;\quad P_1 \approx 68\,744\ \text{W};\quad \eta_{\max} \approx 98{,}31\,\%`,
  },
  {
    title: "Corriente por bobina en un cortocircuito",
    level: "basico",
    lesson: 6,
    statement: (
      <p>
        Transformador trifásico de 630 kVA, 20 kV/400 V, conexión Dyn, con tensión de cortocircuito del 6 %. Se produce un cortocircuito trifásico en bornes de
        baja. ¿Qué corriente circula por cada bobina de alta y de baja?
      </p>
    ),
    steps: [
      { tex: String.raw`I_{1n} = \frac{630\,000}{\sqrt3\cdot 20\,000} \approx 18{,}2\ \text{A},\quad I_{2n} = \frac{630\,000}{\sqrt3\cdot 400} \approx 909\ \text{A}`, say: "Calculamos las corrientes nominales de línea." },
      { tex: String.raw`I_{1cc} = \frac{18{,}2}{0{,}06} \approx 303\ \text{A},\quad I_{2cc} = \frac{909}{0{,}06} \approx 15\,155\ \text{A}`, say: "Corrientes de cortocircuito de línea en los dos lados." },
      { tex: String.raw`\text{alta (D)}:\ I_{bob} = \frac{303}{\sqrt3} \approx 175\ \text{A}`, say: "En triángulo cada bobina lleva la de línea entre raíz de tres." },
      { tex: String.raw`\text{baja (y)}:\ I_{bob} = I_{2cc} \approx 15\,155\ \text{A}`, say: "En estrella la bobina lleva la corriente de línea." },
    ],
    answer: "175 A por bobina de alta y 15 155 A por bobina de baja",
    answerTex: String.raw`I_{bob,\,alta} \approx 175\ \text{A};\quad I_{bob,\,baja} \approx 15\,155\ \text{A}`,
  },
  {
    title: "Reparto con tensiones de cortocircuito distintas",
    level: "basico",
    lesson: 7,
    statement: (
      <p>
        Dos transformadores en paralelo: A de 250 kVA con tensión de cortocircuito del 4 % y B de 400 kVA con el 6 %. Alimentan 500 kVA. ¿Cuánto da cada
        uno? ¿Cuál es la potencia máxima sin sobrecargar ninguno?
      </p>
    ),
    steps: [
      { tex: String.raw`4\,c_A = 6\,c_B \;\Rightarrow\; c_B = \tfrac{2}{3}\,c_A`, say: "Los dos tienen la misma caída de tensión." },
      { tex: String.raw`250\,c_A + 400\cdot\tfrac{2}{3}\,c_A = 500 \;\Rightarrow\; c_A \approx 0{,}968`, say: "Las dos potencias suman la de la carga." },
      { tex: String.raw`S_A \approx 242\ \text{kVA},\quad c_B \approx 0{,}645,\quad S_B \approx 258\ \text{kVA}`, say: "A, con menos tensión de cortocircuito, va casi al 97 %; B, al 65 %." },
      { tex: String.raw`S_{\max} = 250 + 400\cdot\frac{4}{6} \approx 517\ \text{kVA}`, say: "Cuando A llega al 100 %, B solo va al 67 %: de 650 kVA instalados se aprovechan unos 517." },
    ],
    answer: "A da 242 kVA y B 258 kVA; máximo 517 kVA",
    answerTex: String.raw`S_A \approx 242\ \text{kVA},\ S_B \approx 258\ \text{kVA};\quad S_{\max} \approx 517\ \text{kVA}`,
  },
  {
    title: "Cortocircuito en una red de tres tensiones",
    level: "medio",
    lesson: 8,
    statement: (
      <p>
        Red de 66 kV con potencia de cortocircuito de 1 000 MVA; T1 de 20 MVA, 66/20 kV, con tensión de cortocircuito del 8 %; línea de 20 kV con reactancia
        de 2 Ω; T2 y T3 iguales, en paralelo, de 5 MVA, 20/6 kV, con el 6 %. Calcula la corriente de un cortocircuito trifásico en las barras de 6 kV.
      </p>
    ),
    steps: [
      { tex: String.raw`S_b = 10\ \text{MVA};\quad U_b = 66,\ 20,\ 6\ \text{kV}`, say: "Elegimos una potencia base común y las tensiones nominales de cada tramo." },
      { tex: String.raw`x_{red} = \frac{10}{1\,000} = 0{,}01,\quad x_{T1} = 0{,}08\cdot\frac{10}{20} = 0{,}04`, say: "La red por su potencia de cortocircuito; T1 pasado a la base de 10 MVA." },
      { tex: String.raw`Z_b = \frac{20^2}{10} = 40\ \Omega,\quad x_{L} = \frac{2}{40} = 0{,}05`, say: "La línea está en la zona de 20 kV." },
      { tex: String.raw`x_{T2} = x_{T3} = 0{,}06\cdot\frac{10}{5} = 0{,}12 \;\Rightarrow\; x_{par} = 0{,}06`, say: "Dos iguales en paralelo: la mitad." },
      { tex: String.raw`x_{total} = 0{,}16,\quad i_{cc} = \frac{1}{0{,}16} = 6{,}25`, say: "Todo en serie hasta el punto de falta, con tensión de 1 por unidad." },
      { tex: String.raw`I_b = \frac{10^7}{\sqrt3\cdot 6\,000} \approx 962\ \text{A} \;\Rightarrow\; I_{cc} \approx 6\,014\ \text{A}`, say: "Volvemos a amperios en la zona de 6 kV.", note: "Cada transformador lleva la mitad." },
    ],
    answer: "Unos 6 014 A en las barras de 6 kV",
    answerTex: String.raw`I_{cc} \approx 6\,014\ \text{A}`,
  },
  {
    title: "Más carga con ambiente frío",
    level: "basico",
    lesson: 9,
    statement: (
      <p>
        Un transformador seco de clase B (130 °C) tiene pérdidas de vacío de 400 W y de cortocircuito de 1 500 W; a plena carga se calienta 80 K, con 10 K más
        en el punto caliente. ¿Qué carga admite con un ambiente de 30 °C?
      </p>
    ),
    steps: [
      { tex: String.raw`\Delta\theta_{adm} = 130 - 30 - 10 = 90\ \text{K}`, say: "Calculamos el margen de calentamiento que deja un ambiente de 30 grados." },
      { tex: String.raw`80\cdot\frac{400 + 1\,500\,c^2}{1\,900} \le 90`, say: "El calentamiento con carga c no puede pasar de ese margen." },
      { tex: String.raw`400 + 1\,500\,c^2 \le 2\,137{,}5 \;\Rightarrow\; c \le 1{,}076`, say: "Despejamos el índice de carga." },
      { tex: String.raw`S_{adm} \approx 1{,}07\,S_n`, say: "Puede trabajar un 7 % por encima de su potencia nominal." },
    ],
    answer: "Admite un 7 % más de su potencia nominal",
    answerTex: String.raw`S_{adm} \approx 1{,}07\,S_n`,
  },
];

export default function TransformadoresEjercicios() {
  return (
    <ExerciseNotebook
      id="me1-ejercicios"
      title="Transformadores"
      level="Máquinas Eléctricas · Tema 1"
      exercises={EXERCISES}
      figures={EXERCISES.map(() => null)}
    />
  );
}
