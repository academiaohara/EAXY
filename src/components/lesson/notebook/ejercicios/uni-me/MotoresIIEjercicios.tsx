"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";

/**
 * University · Máquinas Eléctricas · Tema 5 Motores II: ejercicios resueltos en pizarra.
 * Un ejercicio por tipo de problema del tema (5.1–5.6 de `docs/university/maquinas-electricas-temario.md`),
 * con enunciados y datos propios.
 */
export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Frecuencia y tensión para una velocidad y un par",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        Un motor de inducción de 4 polos, 400 V, 50 Hz, 11 kW, gira a 1 455 r/min a plena carga. Con un variador U/f mueve una carga de par constante de
        55 N·m. Con la característica lineal, ¿qué frecuencia y qué tensión debe dar el variador para que gire a 900 r/min? ¿Qué potencia útil da?
      </p>
    ),
    steps: [
      { tex: String.raw`M_n = \frac{11\,000}{2\pi\cdot 1\,455/60} \approx 72{,}19\ \text{N·m},\quad n_1 - n_n = 45\ \text{r/min}`, say: "Del par nominal y de su retraso respecto al campo sale la recta del motor." },
      { tex: String.raw`n_1 - n = 45\cdot\frac{55}{72{,}19} \approx 34{,}3\ \text{r/min}`, say: "Con flujo constante, el retraso es proporcional al par, a cualquier frecuencia." },
      { tex: String.raw`n_1 = 900 + 34{,}3 = 934{,}3\ \text{r/min} \;\Rightarrow\; f = \frac{2\cdot 934{,}3}{60} \approx 31{,}14\ \text{Hz}`, say: "El campo tiene que ir 34 revoluciones por delante del rotor." },
      { tex: String.raw`U = 400\cdot\frac{31{,}14}{50} \approx 249\ \text{V}`, say: "La tensión baja en la misma proporción que la frecuencia." },
      { tex: String.raw`P_u = 55\cdot\frac{2\pi\cdot 900}{60} \approx 5{,}18\ \text{kW}`, say: "La potencia útil es el par por la velocidad del eje." },
    ],
    answer: "31,14 Hz y 249 V; 5,18 kW",
    answerTex: String.raw`f \approx 31{,}14\ \text{Hz},\ U \approx 249\ \text{V},\ P_u \approx 5{,}18\ \text{kW}`,
  },
  {
    title: "Arrancar con mucho par y poca corriente",
    level: "medio",
    lesson: 1,
    statement: (
      <p>
        Un motor de 4 polos, 400 V, 50 Hz, 7,5 kW, 1 440 r/min, tiene en catálogo M<sub>a</sub>/M<sub>n</sub> = 2,2 e I<sub>a</sub>/I<sub>n</sub> = 6,5 en
        arranque directo. Con un variador U/f se quiere arrancar dando 1,5 veces el par nominal. Con la característica lineal, ¿a qué frecuencia y con qué
        tensión hay que empezar? Compara el par y la corriente con el arranque directo.
      </p>
    ),
    steps: [
      { tex: String.raw`M_n = \frac{7\,500}{2\pi\cdot 1\,440/60} \approx 49{,}7\ \text{N·m},\quad n_1 - n_n = 60\ \text{r/min}`, say: "Par nominal y retraso nominal del rotor." },
      { tex: String.raw`n = 0:\ n_1 = 1{,}5\cdot 60 = 90\ \text{r/min} \;\Rightarrow\; f = 3\ \text{Hz}`, say: "Con el rotor parado, el campo solo tiene que girar a 90 revoluciones por minuto." },
      { tex: String.raw`U = 400\cdot\frac{3}{50} = 24\ \text{V}`, say: "La tensión, en proporción a la frecuencia.", note: "A frecuencias tan bajas se suele dar algo más de tensión, por la caída en la resistencia del estátor." },
      { tex: String.raw`M_a = 1{,}5\cdot 49{,}7 \approx 74{,}6\ \text{N·m},\quad I_a \approx 1{,}5\,I_n`, say: "En la zona lineal la corriente va con el par." },
      { tex: String.raw`\text{directo}:\ M_a = 2{,}2\cdot 49{,}7 \approx 109{,}4\ \text{N·m},\quad I_a = 6{,}5\,I_n`, say: "En directo hay algo más de par, pero con más de cuatro veces más corriente." },
    ],
    answer: "3 Hz y 24 V; 74,6 N·m con 1,5 In, frente a 109,4 N·m con 6,5 In en directo",
    answerTex: String.raw`f = 3\ \text{Hz},\ U = 24\ \text{V};\quad M_a \approx 74{,}6\ \text{N·m},\ I_a \approx 1{,}5\,I_n`,
  },
  {
    title: "Una bomba por encima de 50 Hz",
    level: "reto",
    lesson: 2,
    statement: (
      <p>
        Un motor de 4 polos, 230/400 V, 50 Hz, 15 kW, 1 460 r/min, se alimenta con un variador que da como mucho 400 V. Mueve una bomba centrífuga que
        pide el par nominal del motor a 2 500 r/min. ¿Cómo se conecta el motor? ¿A qué frecuencia y con qué tensión trabaja? ¿Qué potencia da? ¿A qué
        frecuencia hay que bajar para que la bomba gire a 1 800 r/min?
      </p>
    ),
    steps: [
      { tex: String.raw`\text{estrella}:\ f_{base} = 50\ \text{Hz};\quad \text{triángulo}:\ f_{base} = 50\cdot\frac{400}{230} \approx 87\ \text{Hz}`, say: "En triángulo el motor mantiene el flujo nominal hasta unos 87 hercios: se conecta en triángulo." },
      { tex: String.raw`n_1 = 2\,500 + 40 = 2\,540\ \text{r/min} \;\Rightarrow\; f \approx 84{,}67\ \text{Hz}`, say: "Con par nominal y flujo nominal el rotor se retrasa 40 revoluciones." },
      { tex: String.raw`U = 230\cdot\frac{84{,}67}{50} \approx 389\ \text{V}`, say: "En triángulo, a 50 hercios tocan 230 voltios: a 84,67 hercios, 389." },
      { tex: String.raw`M_n = \frac{15\,000}{2\pi\cdot 1\,460/60} \approx 98{,}1\ \text{N·m},\quad P = 98{,}1\cdot\frac{2\pi\cdot 2\,500}{60} \approx 25{,}7\ \text{kW}`, say: "Con el mismo par y más velocidad, el motor da más potencia que en su placa.", note: "No pasa de raíz de 3 veces 15 kW, unos 26 kW." },
      { tex: String.raw`M = M_n\left(\frac{1\,800}{2\,500}\right)^2 \approx 0{,}518\,M_n \;\Rightarrow\; n_1 - n \approx 20{,}7\ \text{r/min}`, say: "A 1 800 revoluciones la bomba pide la mitad del par, más o menos." },
      { tex: String.raw`n_1 \approx 1\,820{,}7\ \text{r/min} \;\Rightarrow\; f \approx 60{,}7\ \text{Hz}`, say: "Calculamos la nueva frecuencia, que sigue estando por debajo de 87 hercios." },
    ],
    answer: "En triángulo, a 84,67 Hz y 389 V; da 25,7 kW; para 1 800 r/min, unos 60,7 Hz",
    answerTex: String.raw`\Delta,\ f \approx 84{,}67\ \text{Hz},\ U \approx 389\ \text{V},\ P \approx 25{,}7\ \text{kW};\quad f' \approx 60{,}7\ \text{Hz}`,
  },
  {
    title: "Motor síncrono de media tensión",
    level: "medio",
    lesson: 3,
    statement: (
      <p>
        Un motor síncrono trifásico de 1 000 kVA, 6 kV, conectado en estrella, tiene X<sub>s</sub> = 30 Ω por fase (resistencia despreciable). Absorbe
        800 kW de la red con una fuerza electromotriz de 4 500 V por fase. Calcula el ángulo de carga, la reactiva, la corriente y el factor de potencia.
      </p>
    ),
    steps: [
      { tex: String.raw`U = \frac{6\,000}{\sqrt3} \approx 3\,464\ \text{V}`, say: "Trabajamos por fase, en estrella." },
      { tex: String.raw`\sin\delta = -\frac{800\,000\cdot 30}{3\cdot 3\,464\cdot 4\,500} \approx -0{,}513 \;\Rightarrow\; \delta \approx -30{,}9^\circ`, say: "Como motor, la fuerza electromotriz va por detrás de la tensión." },
      { tex: String.raw`Q = \frac{3\,(3\,464\cdot 4\,500\cdot 0{,}858 - 3\,464^2)}{30} \approx 137{,}9\ \text{kvar}`, say: "La reactiva sale positiva: el motor la cede a la red porque está sobreexcitado." },
      { tex: String.raw`S = \sqrt{800^2 + 137{,}9^2} \approx 811{,}8\ \text{kVA},\quad I = \frac{811\,800}{3\cdot 3\,464} \approx 78{,}1\ \text{A}`, say: "La corriente sale de la potencia aparente." },
      { tex: String.raw`\cos\varphi = \frac{800}{811{,}8} \approx 0{,}985`, say: "Factor de potencia capacitivo.", note: "La corriente nominal es 96,2 A: va al 81 % de carga." },
    ],
    answer: "-30,9 grados; cede 137,9 kvar; 78,1 A; fp 0,985 capacitivo",
    answerTex: String.raw`\delta \approx -30{,}9^\circ;\ Q \approx 137{,}9\ \text{kvar};\ I \approx 78{,}1\ \text{A};\ \cos\varphi \approx 0{,}985`,
  },
  {
    title: "Un motor síncrono para llegar a fp 0,9",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        Una instalación consume 1,2 MW con factor de potencia 0,7 inductivo. Se le añade un motor síncrono de 650 kVA que absorbe 400 kW, con
        X<sub>s</sub> = 1 p.u. en su base. ¿Qué factor de potencia queda si el motor trabaja con fp 1? ¿Cuánta reactiva debe ceder para que el conjunto
        llegue a 0,9? ¿Lo permite su placa? ¿Cuánto hay que subir su excitación?
      </p>
    ),
    steps: [
      { tex: String.raw`Q_1 = 1\,200\cdot\tan(\arccos 0{,}7) \approx 1\,224\ \text{kvar}`, say: "Reactiva que absorbe la instalación." },
      { tex: String.raw`\text{fp 1}:\ \cos\varphi = \frac{1\,600}{\sqrt{1\,600^2 + 1\,224^2}} \approx 0{,}794`, say: "Con el motor a factor de potencia unidad solo se suma su potencia activa." },
      { tex: String.raw`Q_{adm} = 1\,600\cdot\tan(\arccos 0{,}9) \approx 775\ \text{kvar} \;\Rightarrow\; Q_m = 1\,224 - 775 \approx 449\ \text{kvar}`, say: "Para 0,9 el conjunto solo puede absorber 775 kilovares: el motor tiene que ceder el resto." },
      { tex: String.raw`S_m = \sqrt{400^2 + 449^2} \approx 602\ \text{kVA} < 650\ \text{kVA}`, say: "La placa lo permite: le quedan unos 48 kilovoltamperios de margen." },
      { tex: String.raw`E_0 = |1 + 0{,}691 + j0{,}615| \approx 1{,}80,\quad \text{con fp 1}:\ E_0 = |1 + j0{,}615| \approx 1{,}17`, say: "En la base de 650 kVA, el punto es p 0,615 y q 0,691: la excitación sube más de un 50 %." },
    ],
    answer: "Con fp 1 queda 0,794; debe ceder 449 kvar; necesita 602 kVA de sus 650; E0 pasa de 1,17 a 1,80 p.u.",
    answerTex: String.raw`0{,}794;\ Q_m \approx 449\ \text{kvar};\ S_m \approx 602\ \text{kVA};\ E_0:\ 1{,}17 \to 1{,}80`,
  },
  {
    title: "Banco motor de inducción y generador síncrono",
    level: "reto",
    lesson: 5,
    statement: (
      <p>
        Un motor de inducción de 4 polos, 22 kW, 1 465 r/min, con variador, mueve un generador síncrono de 4 polos, 25 kVA, 400 V, conectado a una red de
        50 Hz, con X<sub>s</sub> = 1,1 p.u. Despreciando pérdidas: ¿a qué frecuencia hay que poner el variador para que el motor dé su par nominal? ¿Qué
        potencia llega a la red? Con E<sub>0</sub> = 1,3 p.u., ¿qué ángulo de carga y qué reactiva tiene el generador? ¿Qué E<sub>0</sub> daría fp 1?
      </p>
    ),
    steps: [
      { tex: String.raw`n = \frac{60\cdot 50}{2} = 1\,500\ \text{r/min}`, say: "La red fija la velocidad del generador, y con ella la de todo el grupo." },
      { tex: String.raw`n_1 = 1\,500 + 35 = 1\,535\ \text{r/min} \;\Rightarrow\; f \approx 51{,}17\ \text{Hz}`, say: "Para par nominal, el campo del motor va 35 revoluciones por delante." },
      { tex: String.raw`M_n = \frac{22\,000}{2\pi\cdot 1\,465/60} \approx 143{,}4\ \text{N·m},\quad P = 143{,}4\cdot\frac{2\pi\cdot 1\,500}{60} \approx 22{,}53\ \text{kW}`, say: "Lo que da el motor en el eje llega a la red por el generador." },
      { tex: String.raw`p = \frac{22{,}53}{25} \approx 0{,}901:\quad \sin\delta = \frac{0{,}901\cdot 1{,}1}{1{,}3} \approx 0{,}762 \;\Rightarrow\; \delta \approx 49{,}7^\circ`, say: "Pasamos a por unidad en la base del generador." },
      { tex: String.raw`q = \frac{1{,}3\cdot 0{,}647 - 1}{1{,}1} \approx -0{,}144 \;\Rightarrow\; Q \approx -3{,}6\ \text{kvar}`, say: "Sale negativa: con esta excitación el generador absorbe algo de reactiva." },
      { tex: String.raw`\text{fp 1}:\ E_0 = |1 + j\,0{,}901\cdot 1{,}1| \approx 1{,}408`, say: "Para no intercambiar reactiva hay que subir la excitación.", note: "Con 1,408 el ángulo baja a unos 45 grados." },
    ],
    answer: "51,17 Hz; 22,53 kW; 49,7 grados y absorbe 3,6 kvar; para fp 1, E0 = 1,408 p.u.",
    answerTex: String.raw`P \approx 22{,}53\ \text{kW};\ \delta \approx 49{,}7^\circ;\ Q \approx -3{,}6\ \text{kvar}`,
  },
  {
    title: "Una cinta a media velocidad",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        Un motor de 4 polos, 400 V, 50 Hz, da su par nominal a 1 425 r/min. Mueve una cinta de par constante igual al nominal. ¿Qué frecuencia y qué tensión
        debe dar el variador para que gire a 700 r/min? ¿Con qué frecuencia arranca dando justo el par nominal?
      </p>
    ),
    steps: [
      { tex: String.raw`n_1 - n = 1\,500 - 1\,425 = 75\ \text{r/min}`, say: "Con flujo nominal y par nominal, el rotor se retrasa siempre 75 r/min." },
      { tex: String.raw`n_1 = 700 + 75 = 775\ \text{r/min} \;\Rightarrow\; f = \frac{2\cdot 775}{60} \approx 25{,}8\ \text{Hz}`, say: "Calculamos la velocidad del campo y la frecuencia." },
      { tex: String.raw`U = 400\cdot\frac{25{,}8}{50} \approx 207\ \text{V}`, say: "La tensión baja en la misma proporción que la frecuencia." },
      { tex: String.raw`n = 0:\ n_1 = 75\ \text{r/min} \;\Rightarrow\; f = 2{,}5\ \text{Hz},\ U = 20\ \text{V}`, say: "Con el rotor parado basta un campo a 75 r/min: arranca con par y corriente nominales." },
    ],
    answer: "25,8 Hz y 207 V; arranca con 2,5 Hz y 20 V",
    answerTex: String.raw`f \approx 25{,}8\ \text{Hz},\ U \approx 207\ \text{V};\quad \text{arranque}: 2{,}5\ \text{Hz},\ 20\ \text{V}`,
  },
  {
    title: "Un ventilador más despacio",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Un ventilador movido directamente por un motor gira a 1 450 r/min y pide 11 kW. Con un variador se baja a 1 160 r/min. Despreciando los cambios de
        rendimiento, ¿qué par y qué potencia pide ahora? ¿A qué frecuencia aproximada trabaja el variador?
      </p>
    ),
    steps: [
      { tex: String.raw`\frac{n'}{n} = \frac{1\,160}{1\,450} = 0{,}8`, say: "Calculamos la relación de velocidades." },
      { tex: String.raw`M' = 0{,}8^2\,M = 0{,}64\,M,\quad P' = 0{,}8^3\cdot 11 \approx 5{,}6\ \text{kW}`, say: "Con el 80 % de velocidad, la potencia baja casi a la mitad." },
      { tex: String.raw`f \approx 0{,}8\cdot 50 = 40\ \text{Hz}`, say: "Como el deslizamiento es pequeño, la frecuencia baja casi en la misma proporción." },
    ],
    answer: "64 % del par, 5,6 kW y unos 40 Hz",
    answerTex: String.raw`M' = 0{,}64\,M;\quad P' \approx 5{,}6\ \text{kW};\quad f \approx 40\ \text{Hz}`,
  },
  {
    title: "Motor síncrono sobreexcitado",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un motor síncrono con reactancia síncrona de 1 p.u. en una red de 1 p.u. absorbe P = 0,5 con E₀ = 1,4. Calcula el ángulo de carga, la reactiva, la
        corriente y el factor de potencia.
      </p>
    ),
    steps: [
      { tex: String.raw`\sin\delta = -\frac{0{,}5\cdot 1}{1{,}4\cdot 1} \;\Rightarrow\; \delta \approx -20{,}9^\circ`, say: "E0 va por detrás de la tensión: la máquina absorbe activa." },
      { tex: String.raw`Q = 1{,}4\cos 20{,}9^\circ - 1 \approx 0{,}308`, say: "Cede reactiva a la red porque está sobreexcitado." },
      { tex: String.raw`I = \sqrt{0{,}5^2 + 0{,}308^2} \approx 0{,}587,\quad \cos\varphi = \frac{0{,}5}{0{,}587} \approx 0{,}852`, say: "El factor de potencia es capacitivo: la corriente va adelantada a la tensión." },
    ],
    answer: "Menos 20,9 grados, cede 0,308, corriente 0,587 y factor de potencia 0,852 capacitivo",
    answerTex: String.raw`\delta \approx -20{,}9^\circ;\ Q \approx 0{,}308;\ I \approx 0{,}587;\ \cos\varphi \approx 0{,}852`,
  },
  {
    title: "Factor de potencia unidad en una fábrica",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        Una fábrica consume 400 kW con factor de potencia 0,8 inductivo. Se instala un motor síncrono que absorbe 100 kW. ¿Cuánta reactiva tiene que ceder
        para que el conjunto trabaje con factor de potencia 1? ¿De qué potencia aparente debe ser el motor y con qué factor de potencia trabaja?
      </p>
    ),
    steps: [
      { tex: String.raw`Q_{inst} = 400\cdot\tan(\arccos 0{,}8) = 300\ \text{kvar}`, say: "Calculamos la reactiva que absorbe la fábrica." },
      { tex: String.raw`Q_{motor} = 300\ \text{kvar}`, say: "Para factor de potencia 1, el motor tiene que ceder toda esa reactiva." },
      { tex: String.raw`S_{motor} = \sqrt{100^2 + 300^2} \approx 316\ \text{kVA},\quad \cos\varphi = \frac{100}{316} \approx 0{,}32`, say: "El motor trabaja muy sobreexcitado: casi todo su tamaño se va en reactiva." },
    ],
    answer: "Cede 300 kvar; motor de 316 kVA con factor de potencia 0,32 capacitivo",
    answerTex: String.raw`Q_m = 300\ \text{kvar};\quad S_m \approx 316\ \text{kVA},\ \cos\varphi \approx 0{,}32`,
  },
  {
    title: "El par nominal a la red",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un motor de 4 polos, 22 kW, 1 470 r/min, con variador, mueve un generador síncrono de 4 polos conectado a una red de 50 Hz. ¿A qué frecuencia hay que
        poner el variador para que el motor dé su par nominal? ¿Qué potencia llega a la red, sin contar pérdidas?
      </p>
    ),
    steps: [
      { tex: String.raw`n = \frac{60\cdot 50}{2} = 1\,500\ \text{r/min}`, say: "La red fija la velocidad del grupo." },
      { tex: String.raw`n_1 = 1\,500 + 30 = 1\,530\ \text{r/min} \;\Rightarrow\; f = 51\ \text{Hz}`, say: "Con par nominal, el campo del motor va 30 r/min por delante del rotor." },
      { tex: String.raw`M_n = \frac{22\,000}{2\pi\cdot 1\,470/60} \approx 142{,}9\ \text{N·m}`, say: "Calculamos el par nominal de placa." },
      { tex: String.raw`P = 142{,}9\cdot\frac{2\pi\cdot 1\,500}{60} \approx 22{,}45\ \text{kW}`, say: "Algo más que la placa: gira más deprisa que su velocidad nominal con el mismo par." },
    ],
    answer: "51 Hz y unos 22,45 kW a la red",
    answerTex: String.raw`f = 51\ \text{Hz};\quad P \approx 22{,}45\ \text{kW}`,
  },
  {
    title: "Motor de imanes: corriente de par",
    level: "basico",
    lesson: 6,
    statement: (
      <p>
        Un motor síncrono de imanes de 8 polos tiene un flujo de imanes de 0,2 Wb. ¿Qué corriente de eje q necesita para dar 30 N·m? ¿Qué corriente total pide
        con corriente de eje d nula y con menos 10 A?
      </p>
    ),
    steps: [
      { tex: String.raw`I_q = \frac{30}{1{,}5\cdot 4\cdot 0{,}2} = 25\ \text{A}`, say: "Ocho polos son cuatro pares de polos." },
      { tex: String.raw`I_d = 0:\quad I = 25\ \text{A}`, say: "Toda la corriente da par." },
      { tex: String.raw`I_d = -10\ \text{A}:\quad I = \sqrt{10^2 + 25^2} \approx 26{,}9\ \text{A}`, say: "El mismo par con más corriente: solo merece la pena para debilitar el flujo a alta velocidad." },
    ],
    answer: "Iq = 25 A; 25 A con Id nula y 26,9 A con Id de menos 10 A",
    answerTex: String.raw`I_q = 25\ \text{A};\quad I = 25\ \text{A}\ (I_d = 0);\quad I \approx 26{,}9\ \text{A}\ (I_d = -10\ \text{A})`,
  },
];

export default function MotoresIIEjercicios() {
  return (
    <ExerciseNotebook
      id="me5-ejercicios"
      title="Motores II"
      level="Máquinas Eléctricas · Tema 5"
      exercises={EXERCISES}
      figures={EXERCISES.map(() => null)}
    />
  );
}
