"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";

/**
 * University · Máquinas Eléctricas · Tema 3 Motores I: ejercicios resueltos en pizarra.
 * Un ejercicio por tipo de problema del tema (3.1–3.8 de `docs/university/maquinas-electricas-temario.md`),
 * con enunciados y datos propios.
 */
export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Circuito equivalente y arranque directo",
    level: "reto",
    lesson: 2,
    statement: (
      <p>
        Un motor de inducción de 6 polos, 400 V, 50 Hz, conectado en estrella, tiene por fase R<sub>1</sub> = 0,25 Ω, X<sub>1</sub> = 0,8 Ω,
        R′<sub>2</sub> = 0,3 Ω, X′<sub>2</sub> = 0,8 Ω y X<sub>μ</sub> = 25 Ω (se desprecian las pérdidas en el hierro). Gira a 960 r/min. Calcula
        el par, la corriente, el factor de potencia, la potencia del entrehierro y la mecánica interna. ¿Qué par y qué corriente tiene en el arranque directo?
      </p>
    ),
    steps: [
      { tex: String.raw`n_1 = \frac{60\cdot 50}{3} = 1\,000\ \text{r/min},\quad s = 0{,}04,\quad \frac{R_2'}{s} = 7{,}5\ \Omega`, say: "Calculamos el deslizamiento y la resistencia del rotor que ve el circuito." },
      { tex: String.raw`U_{th} = 230{,}9\cdot\frac{25}{|0{,}25 + j25{,}8|} \approx 223{,}8\ \text{V},\quad Z_{th} \approx 0{,}235 + j0{,}777\ \Omega`, say: "Hacemos el equivalente de Thévenin del estátor y la rama magnetizante." },
      { tex: String.raw`M = \frac{3\cdot 223{,}8^2\cdot 7{,}5}{104{,}7\,\left(7{,}735^2 + 1{,}577^2\right)} \approx 172{,}6\ \text{N·m}`, say: "La velocidad del campo es 2 pi por mil entre sesenta, unos 104,7 radianes por segundo." },
      { tex: String.raw`I \approx 30{,}5\ \text{A},\quad \cos\varphi \approx 0{,}890`, say: "La corriente sale de la impedancia de todo el circuito." },
      { tex: String.raw`P_a = M\,\frac{2\pi n_1}{60} \approx 18{,}08\ \text{kW},\quad P_{mi} = (1 - 0{,}04)\,P_a \approx 17{,}36\ \text{kW}`, say: "Del entrehierro, el 4 % se queda en la jaula." },
      { tex: String.raw`s = 1:\quad M_a \approx 155{,}1\ \text{N·m},\quad I_a \approx 138{,}7\ \text{A}`, say: "En el arranque directo la corriente es más de cuatro veces la de marcha.", note: "El par de arranque es algo menor que el de marcha." },
    ],
    answer: "172,6 N·m, 30,5 A y fp 0,890; Pa = 18,08 kW y Pmi = 17,36 kW; arranque: 155,1 N·m y 138,7 A",
    answerTex: String.raw`M \approx 172{,}6\ \text{N·m};\ I \approx 30{,}5\ \text{A};\ P_a \approx 18{,}08\ \text{kW};\ M_a \approx 155{,}1\ \text{N·m},\ I_a \approx 138{,}7\ \text{A}`,
  },
  {
    title: "Balance de potencias",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un motor de 2 polos, 400 V, 50 Hz, absorbe 24,6 kW y 40 A girando a 2 940 r/min. Sus pérdidas son: 650 W en el cobre del estátor, 450 W en el
        hierro y 300 W mecánicas. Calcula la potencia del entrehierro, las pérdidas en la jaula, la potencia útil, el rendimiento, el factor de potencia y el par útil.
      </p>
    ),
    steps: [
      { tex: String.raw`P_a = 24\,600 - 650 - 450 = 23\,500\ \text{W}`, say: "Lo que cruza el entrehierro es lo absorbido menos las pérdidas del estátor." },
      { tex: String.raw`s = \frac{3\,000 - 2\,940}{3\,000} = 0{,}02,\quad P_{Cu2} = 0{,}02\cdot 23\,500 = 470\ \text{W}`, say: "Con dos polos el campo gira a 3 000 r/min." },
      { tex: String.raw`P_u = 23\,500 - 470 - 300 = 22\,730\ \text{W}`, say: "Restamos la jaula y las pérdidas mecánicas." },
      { tex: String.raw`\eta = \frac{22\,730}{24\,600} \approx 92{,}4\,\%,\quad \cos\varphi = \frac{24\,600}{\sqrt3\cdot 400\cdot 40} \approx 0{,}888`, say: "Calculamos el rendimiento y el factor de potencia." },
      { tex: String.raw`M_u = \frac{22\,730}{2\pi\cdot 2\,940/60} \approx 73{,}8\ \text{N·m}`, say: "El par útil es la potencia útil entre la velocidad del eje." },
    ],
    answer: "Pa = 23 500 W; jaula 470 W; Pu = 22 730 W; 92,4 %; fp 0,888; 73,8 N·m",
    answerTex: String.raw`P_a = 23\,500\ \text{W};\ P_{Cu2} = 470\ \text{W};\ P_u = 22\,730\ \text{W};\ \eta \approx 92{,}4\,\%;\ M_u \approx 73{,}8\ \text{N·m}`,
  },
  {
    title: "Otra carga con la característica lineal",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        La placa de un motor de 4 polos dice: 7,5 kW, 1 450 r/min, 15 A. Mueve una carga que pide 30 N·m. Con la característica lineal, calcula su
        velocidad y una estimación de su corriente.
      </p>
    ),
    steps: [
      { tex: String.raw`M_n = \frac{7\,500}{2\pi\cdot 1\,450/60} \approx 49{,}4\ \text{N·m}`, say: "Calculamos el par nominal desde la placa." },
      { tex: String.raw`s_n = \frac{1\,500 - 1\,450}{1\,500} \approx 0{,}0333`, say: "Y el deslizamiento nominal." },
      { tex: String.raw`s = 0{,}0333\cdot\frac{30}{49{,}4} \approx 0{,}0202 \;\Rightarrow\; n \approx 1\,470\ \text{r/min}`, say: "En la zona lineal, el deslizamiento es proporcional al par." },
      { tex: String.raw`I \approx 15\cdot\frac{30}{49{,}4} \approx 9{,}1\ \text{A}`, say: "La corriente también se toma proporcional al deslizamiento.", note: "Es una estimación: en vacío la corriente magnetizante no se anula." },
    ],
    answer: "Unas 1 470 r/min y unos 9,1 A",
    answerTex: String.raw`n \approx 1\,470\ \text{r/min},\quad I \approx 9{,}1\ \text{A}`,
  },
  {
    title: "La tensión baja al 80 %",
    level: "medio",
    lesson: 4,
    statement: (
      <p>
        Un motor de 4 polos da su par nominal a 1 470 r/min y su corriente nominal. La tensión de la red baja al 80 %. Calcula la nueva velocidad y la
        corriente, en proporción a la nominal, si la carga es de par constante igual al nominal. ¿Y si es un ventilador que pide el par nominal a 1 470 r/min?
      </p>
    ),
    steps: [
      { tex: String.raw`M = M_n\,\frac{s}{0{,}02}\,\left(\frac{U}{U_n}\right)^2`, say: "Con la característica lineal, el par va con el deslizamiento y con el cuadrado de la tensión." },
      { tex: String.raw`\text{par constante}:\ s = \frac{0{,}02}{0{,}64} = 0{,}03125 \;\Rightarrow\; n \approx 1\,453\ \text{r/min}`, say: "Para dar el mismo par con el 64 % de la constante hace falta más deslizamiento." },
      { tex: String.raw`\frac{I}{I_n} = \frac{s\,U}{s_n\,U_n} = \frac{0{,}03125\cdot 0{,}8}{0{,}02} = 1{,}25`, say: "La corriente del rotor crece con el deslizamiento y con la tensión: sube un 25 %." },
      { tex: String.raw`\text{ventilador}:\ 0{,}64\cdot\frac{1\,500 - n}{30} = \left(\frac{n}{1\,470}\right)^2 \;\Rightarrow\; n \approx 1\,454\ \text{r/min}`, say: "Con el ventilador hay que igualar las dos curvas; se resuelve por tanteo." },
      { tex: String.raw`s \approx 0{,}0306,\quad \frac{I}{I_n} \approx \frac{0{,}0306\cdot 0{,}8}{0{,}02} \approx 1{,}22`, say: "El ventilador pide algo menos par al frenar, y la corriente sube algo menos.", note: "En los dos casos el motor se calienta más con tensión baja." },
    ],
    answer: "Par constante: 1 453 r/min y 1,25 In; ventilador: 1 454 r/min y 1,22 In",
    answerTex: String.raw`n \approx 1\,453\ \text{r/min},\ I \approx 1{,}25\,I_n;\quad n \approx 1\,454\ \text{r/min},\ I \approx 1{,}22\,I_n`,
  },
  {
    title: "Estrella o triángulo con la hoja de catálogo",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        Un motor de 11 kW, 400/690 V, 1 460 r/min, tiene en su catálogo I<sub>n</sub> = 21 A (a 400 V), I<sub>a</sub>/I<sub>n</sub> = 7 y
        M<sub>a</sub>/M<sub>n</sub> = 2,3. ¿Cómo se conecta en una red de 690 V y en una de 400 V? Calcula la corriente y el par de arranque en cada
        caso, usando el arrancador estrella-triángulo donde se pueda.
      </p>
    ),
    steps: [
      { tex: String.raw`M_n = \frac{11\,000}{2\pi\cdot 1\,460/60} \approx 71{,}9\ \text{N·m},\quad M_a = 2{,}3\,M_n \approx 165{,}5\ \text{N·m}`, say: "El par no depende de la conexión si cada bobina recibe su tensión." },
      { tex: String.raw`690\ \text{V}:\ \text{estrella},\quad I_n = \frac{21}{\sqrt3} \approx 12{,}1\ \text{A},\quad I_a \approx 84{,}9\ \text{A}`, say: "En 690 V va en estrella; no se puede arrancar en estrella-triángulo porque ya trabaja en estrella." },
      { tex: String.raw`400\ \text{V}:\ \Delta,\quad I_a = 7\cdot 21 = 147\ \text{A}`, say: "En 400 V va en triángulo; el arranque directo pediría 147 A." },
      { tex: String.raw`\text{arranque en } Y:\ I_a = \frac{147}{3} = 49\ \text{A},\quad M_a = \frac{165{,}5}{3} \approx 55{,}2\ \text{N·m}`, say: "Arrancando en estrella, corriente y par bajan a un tercio." },
    ],
    answer: "690 V: estrella, 84,9 A y 165,5 N·m; 400 V: triángulo con arranque en estrella, 49 A y 55,2 N·m",
    answerTex: String.raw`690\ \text{V}:\ I_a \approx 84{,}9\ \text{A},\ M_a \approx 165{,}5\ \text{N·m};\quad 400\ \text{V}:\ I_a = 49\ \text{A},\ M_a \approx 55{,}2\ \text{N·m}`,
  },
  {
    title: "Placa de características a plena y media carga",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un motor de 4 kW, 400 V, tiene a plena carga un rendimiento de 0,86 y un factor de potencia de 0,82; a media carga, 0,85 y 0,70. Calcula la
        potencia absorbida y la corriente en los dos puntos.
      </p>
    ),
    steps: [
      { tex: String.raw`P_1 = \frac{4\,000}{0{,}86} \approx 4\,651\ \text{W},\quad I = \frac{4\,651}{\sqrt3\cdot 400\cdot 0{,}82} \approx 8{,}19\ \text{A}`, say: "La potencia de placa es la útil: la absorbida es mayor." },
      { tex: String.raw`P_1' = \frac{2\,000}{0{,}85} \approx 2\,353\ \text{W},\quad I' = \frac{2\,353}{\sqrt3\cdot 400\cdot 0{,}70} \approx 4{,}85\ \text{A}`, say: "A media carga la potencia útil es la mitad." },
      { tex: String.raw`\frac{I'}{I} \approx 0{,}59`, say: "La corriente no baja a la mitad: la parte magnetizante sigue ahí y el factor de potencia empeora." },
    ],
    answer: "Plena carga: 4 651 W y 8,19 A; media carga: 2 353 W y 4,85 A",
    answerTex: String.raw`P_1 \approx 4\,651\ \text{W},\ I \approx 8{,}19\ \text{A};\quad P_1' \approx 2\,353\ \text{W},\ I' \approx 4{,}85\ \text{A}`,
  },
  {
    title: "Más entrehierro",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        Un motor de 400 V absorbe a plena carga 18 A con factor de potencia 0,85; su corriente magnetizante es de 5 A. Tras una reparación, el
        entrehierro queda un 20 % mayor. Suponiendo que casi toda la reluctancia está en el entrehierro, calcula la nueva corriente y el nuevo factor de potencia.
      </p>
    ),
    steps: [
      { tex: String.raw`I_{act} = 18\cdot 0{,}85 = 15{,}3\ \text{A},\quad I_{reac} = 18\cdot 0{,}527 \approx 9{,}48\ \text{A}`, say: "Separamos la corriente en su parte activa y su parte reactiva." },
      { tex: String.raw`I_\mu' = 1{,}2\cdot 5 = 6\ \text{A}`, say: "Para el mismo flujo, la corriente magnetizante crece con el entrehierro." },
      { tex: String.raw`I_{reac}' \approx 9{,}48 + 1 = 10{,}48\ \text{A}`, say: "Solo cambia la parte reactiva: la potencia es la misma." },
      { tex: String.raw`I' = \sqrt{15{,}3^2 + 10{,}48^2} \approx 18{,}55\ \text{A},\quad \cos\varphi' = \frac{15{,}3}{18{,}55} \approx 0{,}825`, say: "La corriente sube y el factor de potencia empeora." },
    ],
    answer: "Unos 18,55 A con factor de potencia 0,825",
    answerTex: String.raw`I' \approx 18{,}55\ \text{A},\quad \cos\varphi' \approx 0{,}825`,
  },
  {
    title: "Un motor de 60 Hz en una red de 50 Hz",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        Un motor de 4 polos con placa 460 V, 60 Hz, 15 kW, 1 765 r/min, 23 A, se va a usar en una red de 50 Hz con el mismo flujo. Calcula su tensión,
        su velocidad, su potencia y su corriente nominales a 50 Hz.
      </p>
    ),
    steps: [
      { tex: String.raw`U = 460\cdot\frac{50}{60} \approx 383\ \text{V}`, say: "El flujo va con la tensión entre la frecuencia: hay que bajarla en la misma proporción." },
      { tex: String.raw`M_n = \frac{15\,000}{2\pi\cdot 1\,765/60} \approx 81{,}2\ \text{N·m}`, say: "Con el mismo flujo y la misma corriente, el par nominal no cambia." },
      { tex: String.raw`n_1 - n = 1\,800 - 1\,765 = 35\ \text{r/min} \;\Rightarrow\; n = 1\,500 - 35 = 1\,465\ \text{r/min}`, say: "Para el mismo par, el rotor se retrasa las mismas revoluciones respecto al campo." },
      { tex: String.raw`P = 81{,}2\cdot\frac{2\pi\cdot 1\,465}{60} \approx 12{,}45\ \text{kW},\quad I = 23\ \text{A}`, say: "La potencia baja con la velocidad; la corriente se mantiene." },
    ],
    answer: "383 V, 1 465 r/min, 12,45 kW y 23 A",
    answerTex: String.raw`U \approx 383\ \text{V},\ n = 1\,465\ \text{r/min},\ P \approx 12{,}45\ \text{kW},\ I = 23\ \text{A}`,
  },
  {
    title: "Deslizamiento y frecuencia del rotor",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        Un motor de 6 polos conectado a 50 Hz gira a 960 r/min. Calcula su velocidad de sincronismo, el deslizamiento y la frecuencia de las corrientes del
        rotor. ¿Qué pasa si se intercambian dos fases?
      </p>
    ),
    steps: [
      { tex: String.raw`n_1 = \frac{60\cdot 50}{3} = 1\,000\ \text{r/min}`, say: "Seis polos son tres pares." },
      { tex: String.raw`s = \frac{1\,000 - 960}{1\,000} = 0{,}04 = 4\,\%`, say: "El rotor se queda un 4 % por detrás del campo." },
      { tex: String.raw`f_2 = 0{,}04\cdot 50 = 2\ \text{Hz}`, say: "Las corrientes de la jaula son de solo 2 hercios." },
      { tex: String.raw`\text{U V W} \to \text{U W V}:\ n_1 = -1\,000\ \text{r/min}`, say: "Al cruzar dos fases el campo gira al revés: el motor frena y arranca en sentido contrario." },
    ],
    answer: "1 000 r/min, 4 % y 2 Hz; con dos fases cruzadas gira al revés",
    answerTex: String.raw`n_1 = 1\,000\ \text{r/min};\quad s = 4\,\%;\quad f_2 = 2\ \text{Hz}`,
  },
  {
    title: "Par y corriente con el circuito equivalente",
    level: "reto",
    lesson: 2,
    statement: (
      <p>
        Un motor de 4 polos, 400 V, 50 Hz, en estrella, tiene por fase R₁ = 0,4 Ω, X₁ = 1 Ω, R′₂ = 0,35 Ω, X′₂ = 1 Ω y reactancia magnetizante de 30 Ω.
        Calcula el par y la corriente a 1 440 r/min y en el arranque directo.
      </p>
    ),
    steps: [
      { tex: String.raw`U_{th} = 230{,}9\cdot\frac{30}{|0{,}4 + j31|} \approx 223{,}5\ \text{V},\quad Z_{th} \approx 0{,}375 + j0{,}973\ \Omega`, say: "Calculamos el Thévenin de la red visto desde el rotor." },
      { tex: String.raw`s = 0{,}04,\quad \frac{R_2'}{s} = 8{,}75\ \Omega`, say: "A 1 440 r/min, con 1 500 de sincronismo." },
      { tex: String.raw`M = \frac{3\cdot 223{,}5^2\cdot 8{,}75}{157{,}1\,(9{,}125^2 + 1{,}973^2)} \approx 95{,}8\ \text{N·m}`, say: "La velocidad del campo en radianes por segundo es 157,1." },
      { tex: String.raw`I \approx 25{,}7\ \text{A}`, say: "Con todo el circuito, rama magnetizante incluida." },
      { tex: String.raw`s = 1:\quad M_a \approx 75{,}6\ \text{N·m},\quad I_a \approx 109{,}9\ \text{A}`, say: "En el arranque directo la corriente es más de cuatro veces la de marcha, con menos par." },
    ],
    answer: "95,8 N·m y 25,7 A a 1 440 r/min; 75,6 N·m y 109,9 A en el arranque",
    answerTex: String.raw`M \approx 95{,}8\ \text{N·m},\ I \approx 25{,}7\ \text{A};\quad M_a \approx 75{,}6\ \text{N·m},\ I_a \approx 109{,}9\ \text{A}`,
  },
  {
    title: "Lo que dice la placa",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        La placa de un motor dice: 15 kW, 400 V, 1 455 r/min, rendimiento 0,90 y factor de potencia 0,86. Las pérdidas mecánicas son 200 W. Calcula la
        corriente, el par útil, la potencia del entrehierro y las pérdidas en la jaula.
      </p>
    ),
    steps: [
      { tex: String.raw`P_1 = \frac{15\,000}{0{,}9} \approx 16\,667\ \text{W},\quad I = \frac{16\,667}{\sqrt3\cdot 400\cdot 0{,}86} \approx 27{,}97\ \text{A}`, say: "La potencia de placa es la útil, en el eje." },
      { tex: String.raw`M_u = \frac{15\,000}{2\pi\cdot 1\,455/60} \approx 98{,}45\ \text{N·m}`, say: "Par útil a la velocidad nominal." },
      { tex: String.raw`P_{mi} = 15\,000 + 200 = 15\,200\ \text{W},\quad s = \frac{1\,500 - 1\,455}{1\,500} = 0{,}03`, say: "Sumamos las pérdidas mecánicas; con 4 polos el campo gira a 1 500 r/min." },
      { tex: String.raw`P_a = \frac{15\,200}{0{,}97} \approx 15\,670\ \text{W},\quad P_{Cu2} = 0{,}03\cdot 15\,670 \approx 470\ \text{W}`, say: "La jaula pierde el 3 % de lo que cruza el entrehierro." },
    ],
    answer: "27,97 A, 98,45 N·m, 15 670 W en el entrehierro y 470 W en la jaula",
    answerTex: String.raw`I \approx 27{,}97\ \text{A};\ M_u \approx 98{,}45\ \text{N·m};\ P_a \approx 15\,670\ \text{W};\ P_{Cu2} \approx 470\ \text{W}`,
  },
  {
    title: "Otra carga y otra tensión",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        Un motor de 4 polos da 100 N·m a 1 460 r/min con su tensión nominal. Mueve una carga de par constante de 70 N·m. Calcula su velocidad, y la nueva
        velocidad si la tensión baja al 90 %.
      </p>
    ),
    steps: [
      { tex: String.raw`s_n = \frac{1\,500 - 1\,460}{1\,500} \approx 0{,}0267`, say: "Deslizamiento del punto conocido." },
      { tex: String.raw`s = 0{,}0267\cdot\frac{70}{100} \approx 0{,}0187 \;\Rightarrow\; n \approx 1\,472\ \text{r/min}`, say: "Con menos par, menos deslizamiento, en proporción." },
      { tex: String.raw`s' = \frac{0{,}0187}{0{,}9^2} \approx 0{,}0230 \;\Rightarrow\; n' \approx 1\,465\ \text{r/min}`, say: "El mismo par con el 81 % de la constante pide más deslizamiento." },
    ],
    answer: "1 472 r/min; con el 90 % de tensión, 1 465 r/min",
    answerTex: String.raw`n \approx 1\,472\ \text{r/min};\quad n' \approx 1\,465\ \text{r/min}`,
  },
  {
    title: "Arranque con la hoja de catálogo",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un motor de 30 kW, 400/690 V, 1 475 r/min, en una red de 400 V. Su catálogo dice: corriente nominal 54 A, corriente de arranque 7,2 veces la nominal y
        par de arranque 2,6 veces el nominal. La carga pide 120 N·m al arrancar. Compara el arranque directo con el estrella-triángulo.
      </p>
    ),
    steps: [
      { tex: String.raw`M_n = \frac{30\,000}{2\pi\cdot 1\,475/60} \approx 194{,}2\ \text{N·m}`, say: "Calculamos el par nominal desde la placa." },
      { tex: String.raw`\text{directo}:\ I_a = 7{,}2\cdot 54 \approx 389\ \text{A},\quad M_a = 2{,}6\cdot 194{,}2 \approx 505\ \text{N·m}`, say: "En una red de 400 voltios este motor va en triángulo." },
      { tex: String.raw`Y:\ I_a \approx 129{,}6\ \text{A},\quad M_a \approx 168{,}3\ \text{N·m} > 120\ \text{N·m}`, say: "En estrella, un tercio de cada uno: sigue venciendo a la carga, así que puede arrancar en estrella." },
    ],
    answer: "Directo: 389 A y 505 N·m; en estrella: 129,6 A y 168,3 N·m, suficiente",
    answerTex: String.raw`\text{directo}: 389\ \text{A},\ 505\ \text{N·m};\quad Y: 129{,}6\ \text{A},\ 168{,}3\ \text{N·m}`,
  },
];

export default function MotoresIEjercicios() {
  return (
    <ExerciseNotebook
      id="me3-ejercicios"
      title="Motores I"
      level="Máquinas Eléctricas · Tema 3"
      exercises={EXERCISES}
      figures={EXERCISES.map(() => null)}
    />
  );
}
