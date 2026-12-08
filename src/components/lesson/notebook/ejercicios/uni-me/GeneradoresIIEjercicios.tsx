"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";

/**
 * University · Máquinas Eléctricas · Tema 4 Generadores II: ejercicios resueltos en pizarra.
 * Un ejercicio por tipo de problema del tema (4.1–4.7 de `docs/university/maquinas-electricas-temario.md`),
 * con enunciados y datos propios.
 */
export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Reactiva máxima a una potencia dada",
    level: "medio",
    lesson: 1,
    statement: (
      <p>
        Un generador síncrono de 120 MVA, 15 kV, tiene X<sub>s</sub> = 1,1 p.u. y un factor de potencia nominal de 0,8 inductivo. Está conectado a una
        red de 1 p.u. y su turbina le da 84 MW. ¿Cuánta reactiva puede ceder como máximo sin sobrecargar el inducido ni el inductor? ¿Cuál de los dos limita?
      </p>
    ),
    steps: [
      { tex: String.raw`E_{0,\max} = |1 + j1{,}1\,(0{,}8 - j0{,}6)| = |1{,}66 + j0{,}88| \approx 1{,}879`, say: "La excitación máxima es la del punto nominal: S igual a uno con factor de potencia 0,8." },
      { tex: String.raw`p = \frac{84}{120} = 0{,}7`, say: "Pasamos la potencia de la turbina a por unidad." },
      { tex: String.raw`\text{inducido}:\ q \le \sqrt{1 - 0{,}7^2} \approx 0{,}714`, say: "El círculo del inducido tiene radio uno y centro en el origen." },
      { tex: String.raw`\text{inductor}:\ q \le \sqrt{\left(\frac{1{,}879}{1{,}1}\right)^2 - 0{,}7^2} - \frac{1}{1{,}1} \approx 1{,}558 - 0{,}909 = 0{,}649`, say: "El círculo del inductor tiene radio E0 máxima entre Xs y su centro está en menos uno entre Xs." },
      { tex: String.raw`Q_{\max} = 0{,}649\cdot 120 \approx 77{,}9\ \text{Mvar}`, say: "Manda el menor de los dos: el inductor.", note: "El inducido aún admitiría unos 85,7 Mvar." },
    ],
    answer: "Unos 77,9 Mvar; limita el inductor",
    answerTex: String.raw`Q_{\max} \approx 77{,}9\ \text{Mvar}\ (\text{inductor})`,
  },
  {
    title: "Escoger la placa del generador",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Una central tiene que entregar 45 MW con 28 Mvar a una red de 1 p.u. Se puede comprar un generador de 55 o de 60 MVA, con X<sub>s</sub> = 1 p.u.
        en su propia base y factor de potencia nominal de 0,85 o de 0,9. ¿Qué combinaciones sirven? ¿Cuál es la más pequeña?
      </p>
    ),
    steps: [
      { tex: String.raw`S = \sqrt{45^2 + 28^2} = 53\ \text{MVA}`, say: "Las dos potencias nominales cubren el punto pedido." },
      { tex: String.raw`E_{0,\max}(0{,}85) = |1{,}527 + j0{,}85| \approx 1{,}747,\quad E_{0,\max}(0{,}9) = |1{,}436 + j0{,}9| \approx 1{,}695`, say: "La excitación nominal solo depende del factor de potencia nominal y de Xs." },
      { tex: String.raw`55\ \text{MVA}:\ E_0 = |1 + 0{,}509 + j0{,}818| \approx 1{,}717`, say: "En la base de 55 MVA, el punto es p 0,818 y q 0,509." },
      { tex: String.raw`1{,}695 < 1{,}717 < 1{,}747`, say: "Con 55 MVA hace falta factor de potencia nominal 0,85: con 0,9 el rotor no llega." },
      { tex: String.raw`60\ \text{MVA}:\ E_0 = |1 + 0{,}467 + j0{,}75| \approx 1{,}647 < 1{,}695`, say: "En la base de 60 MVA el punto pide menos excitación y sirve con cualquiera de los dos.", note: "Más estátor y menos rotor, o al revés: se escoge por precio." },
    ],
    answer: "Sirven 55 MVA con fp 0,85 y 60 MVA con fp 0,85 o 0,9; la más pequeña es 55 MVA con fp 0,85",
    answerTex: String.raw`55\ \text{MVA},\ \cos\varphi_n = 0{,}85`,
  },
  {
    title: "Se abre una de las dos líneas",
    level: "medio",
    lesson: 3,
    statement: (
      <p>
        Un generador con su transformador suma X = 0,9 p.u. y se une a una red de 1 p.u. por dos líneas iguales de 0,5 p.u. Con E<sub>0</sub> = 1,5 p.u.
        entrega P = 0,95 p.u. Calcula el ángulo de carga antes y después de abrirse una línea. ¿Pierde el sincronismo? ¿Qué potencia máxima aguantaría esa falta?
      </p>
    ),
    steps: [
      { tex: String.raw`X = 0{,}9 + \frac{0{,}5}{2} = 1{,}15:\quad \sin\delta = \frac{0{,}95\cdot 1{,}15}{1{,}5} \approx 0{,}728 \;\Rightarrow\; \delta \approx 46{,}7^\circ`, say: "Con las dos líneas en paralelo la reactancia de la línea se reduce a la mitad." },
      { tex: String.raw`X' = 0{,}9 + 0{,}5 = 1{,}4:\quad \sin\delta' = \frac{0{,}95\cdot 1{,}4}{1{,}5} \approx 0{,}887 \;\Rightarrow\; \delta' \approx 62{,}5^\circ`, say: "Con una sola línea la curva baja, pero el seno sigue por debajo de uno: no pierde el sincronismo." },
      { tex: String.raw`P'_{\max} = \frac{1{,}5}{1{,}4} \approx 1{,}071`, say: "Es la potencia máxima con una línea: por encima, la falta lo sacaría de sincronismo.", note: "El margen es estrecho: 62,5 grados está lejos de los 30 o 40 habituales." },
    ],
    answer: "46,7 grados antes y 62,5 grados después; no pierde el sincronismo; aguantaría hasta 1,071 p.u.",
    answerTex: String.raw`\delta \approx 46{,}7^\circ,\ \delta' \approx 62{,}5^\circ;\quad P'_{\max} \approx 1{,}071`,
  },
  {
    title: "Generador en una red débil: la tensión manda",
    level: "reto",
    lesson: 3,
    statement: (
      <p>
        Un generador se conecta a un nudo de 20 kV cuya potencia de cortocircuito es de 60 MVA, con X/R = 2. La tensión del nudo no puede subir más del
        4 %. Con la aproximación ΔU ≈ (R·P + X·Q)/U, calcula la potencia máxima que puede inyectar con factor de potencia unidad. Si se quieren inyectar
        12 MW, ¿qué reactiva tiene que absorber y con qué factor de potencia trabaja?
      </p>
    ),
    steps: [
      { tex: String.raw`Z = \frac{20^2}{60} \approx 6{,}667\ \Omega,\quad R = \frac{Z}{\sqrt5} \approx 2{,}981\ \Omega,\quad X = 2R \approx 5{,}963\ \Omega`, say: "La impedancia de la red sale de su potencia de cortocircuito; con X igual a dos R se reparte." },
      { tex: String.raw`\Delta U_{\max} = 0{,}04\cdot 20 = 0{,}8\ \text{kV}`, say: "La subida admisible, en kilovoltios." },
      { tex: String.raw`Q = 0:\ P_{\max} = \frac{0{,}8\cdot 20}{2{,}981} \approx 5{,}37\ \text{MW}`, say: "Con factor de potencia unidad solo cuenta la caída en la resistencia." },
      { tex: String.raw`2{,}981\cdot 12 + 5{,}963\,Q = 16 \;\Rightarrow\; Q \approx -3{,}32\ \text{Mvar}`, say: "Para dar 12 megavatios, el generador tiene que absorber reactiva: la caída en la reactancia compensa la de la resistencia." },
      { tex: String.raw`\cos\varphi = \frac{12}{\sqrt{12^2 + 3{,}32^2}} \approx 0{,}964`, say: "Trabaja subexcitado: absorbe reactiva de la red.", note: "En una red débil la potencia la limita la tensión, no el calentamiento." },
    ],
    answer: "5,37 MW con fp 1; para 12 MW absorbe 3,32 Mvar con fp 0,964",
    answerTex: String.raw`P_{\max} \approx 5{,}37\ \text{MW};\quad Q \approx -3{,}32\ \text{Mvar},\ \cos\varphi \approx 0{,}964`,
  },
  {
    title: "Aerogenerador de jaula y su batería de condensadores",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        Un generador de inducción de jaula de 6 polos, 690 V, 50 Hz, entrega 1,5 MW a 1 015 r/min con factor de potencia 0,9. Calcula su
        deslizamiento nominal y la velocidad a la que entrega 900 kW. ¿Qué capacidad por fase debe tener una batería en triángulo que compense toda su reactiva nominal?
      </p>
    ),
    steps: [
      { tex: String.raw`n_1 = \frac{60\cdot 50}{3} = 1\,000\ \text{r/min},\quad s_n = \frac{1\,000 - 1\,015}{1\,000} = -0{,}015`, say: "Con seis polos el campo gira a mil revoluciones; el deslizamiento es negativo porque genera." },
      { tex: String.raw`s = -0{,}015\cdot\frac{0{,}9}{1{,}5} = -0{,}009 \;\Rightarrow\; n = 1\,009\ \text{r/min}`, say: "En la zona lineal la potencia es proporcional al deslizamiento." },
      { tex: String.raw`Q = 1{,}5\cdot\tan(\arccos 0{,}9) \approx 0{,}726\ \text{Mvar}`, say: "Es la reactiva que absorbe a plena potencia." },
      { tex: String.raw`C = \frac{Q}{3\,U^2\cdot 2\pi\cdot 50} = \frac{726\,500}{3\cdot 690^2\cdot 314{,}2} \approx 1\,619\ \mu\text{F}`, say: "En triángulo cada condensador ve la tensión de línea.", note: "En estrella haría falta el triple de capacidad." },
    ],
    answer: "s = -0,015; 1 009 r/min; unos 1 619 microfaradios por fase",
    answerTex: String.raw`s_n = -0{,}015;\ n = 1\,009\ \text{r/min};\ C \approx 1\,619\ \mu\text{F}`,
  },
  {
    title: "El rotor del DFIG por debajo y por encima del sincronismo",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un generador doblemente alimentado de 4 polos, 50 Hz, entrega 2 MW por el estátor. La tensión del rotor parado es de 1 800 V. Calcula la
        potencia y la frecuencia del rotor, la potencia total entregada a la red y la tensión del convertidor cuando gira a 1 200 r/min y cuando gira a 1 800 r/min.
      </p>
    ),
    steps: [
      { tex: String.raw`1\,200\ \text{r/min}:\ s = \frac{1\,500 - 1\,200}{1\,500} = 0{,}2`, say: "Por debajo del sincronismo el deslizamiento es positivo." },
      { tex: String.raw`P_r = -0{,}2\cdot 2 = -0{,}4\ \text{MW},\quad P_{total} = 2 - 0{,}4 = 1{,}6\ \text{MW}`, say: "El convertidor tiene que meter 0,4 megavatios en el rotor: a la red llegan 1,6." },
      { tex: String.raw`1\,800\ \text{r/min}:\ s = -0{,}2,\quad P_r = 0{,}4\ \text{MW},\quad P_{total} = 2{,}4\ \text{MW}`, say: "Por encima del sincronismo el rotor también entrega potencia." },
      { tex: String.raw`f_2 = 0{,}2\cdot 50 = 10\ \text{Hz},\quad U_r \approx 0{,}2\cdot 1\,800 = 360\ \text{V}`, say: "En los dos casos el rotor trabaja a la misma frecuencia y tensión: solo cambia el sentido de la potencia." },
    ],
    answer: "A 1 200 r/min el rotor toma 0,4 MW y la red recibe 1,6 MW; a 1 800 r/min da 0,4 MW y la red recibe 2,4 MW; en los dos casos 10 Hz y 360 V",
    answerTex: String.raw`P_{total} = 1{,}6\ \text{y}\ 2{,}4\ \text{MW};\ f_2 = 10\ \text{Hz},\ U_r \approx 360\ \text{V}`,
  },
  {
    title: "De la pala al convertidor del rotor",
    level: "reto",
    lesson: 6,
    statement: (
      <p>
        Una turbina de palas de 45 m trabaja en su óptimo, λ = 7,5 y C<sub>p</sub> = 0,46, con viento de 10 m/s (ρ = 1,225 kg/m³). Mueve, con una
        multiplicadora de relación 100, un DFIG de 4 polos, 50 Hz, cuya tensión del rotor parado es de 2 000 V. Despreciando pérdidas, calcula la potencia,
        la velocidad de las palas y del generador, la potencia por el estátor y por el rotor, y la frecuencia y la tensión del convertidor.
      </p>
    ),
    steps: [
      { tex: String.raw`P = \tfrac12\cdot 1{,}225\cdot\pi\cdot 45^2\cdot 10^3\cdot 0{,}46 \approx 1{,}79\ \text{MW}`, say: "El viento lleva unos 3,9 megavatios; la turbina saca el 46 %." },
      { tex: String.raw`n_t = \frac{60}{2\pi}\cdot\frac{7{,}5\cdot 10}{45} \approx 15{,}92\ \text{r/min}`, say: "La velocidad de la punta es siete veces y media la del viento." },
      { tex: String.raw`n = 100\cdot 15{,}92 \approx 1\,592\ \text{r/min},\quad s = \frac{1\,500 - 1\,592}{1\,500} \approx -0{,}061`, say: "La multiplicadora lleva el generador por encima del sincronismo." },
      { tex: String.raw`P_s = \frac{1{,}79}{1 + 0{,}061} \approx 1{,}69\ \text{MW},\quad P_r = 0{,}061\cdot 1{,}69 \approx 0{,}103\ \text{MW}`, say: "La potencia total es uno menos s por la del estátor: el rotor entrega el resto." },
      { tex: String.raw`f_2 = 0{,}061\cdot 50 \approx 3{,}05\ \text{Hz},\quad U_r \approx 0{,}061\cdot 2\,000 \approx 122\ \text{V}`, say: "El convertidor trabaja a pocos hercios y con poca tensión.", note: "Con más viento, el óptimo pide más velocidad y el rotor da más potencia." },
    ],
    answer: "1,79 MW; 15,92 r/min en las palas y 1 592 r/min en el generador; 1,69 MW por el estátor y 0,103 MW por el rotor; 3,05 Hz y 122 V",
    answerTex: String.raw`P \approx 1{,}79\ \text{MW};\ n \approx 1\,592\ \text{r/min};\ P_r \approx 0{,}103\ \text{MW};\ f_2 \approx 3{,}05\ \text{Hz}`,
  },
  {
    title: "Q máxima con poca y con mucha P",
    level: "medio",
    lesson: 1,
    statement: (
      <p>
        Un generador con reactancia síncrona de 1,2 p.u. tiene placa de 1 p.u. con factor de potencia 0,85. Calcula la reactiva máxima que puede ceder a una
        red de 1 p.u. con P = 0,3 y con P = 0,9.
      </p>
    ),
    steps: [
      { tex: String.raw`E_{0,\max} = |1 + j1{,}2\,(0{,}85 - j0{,}527)| = |1{,}632 + j1{,}02| \approx 1{,}925`, say: "La excitación máxima es la del punto nominal." },
      { tex: String.raw`\text{inductor: centro } {-0{,}833},\ \text{radio } \frac{1{,}925}{1{,}2} \approx 1{,}604`, say: "Dibujamos la circunferencia del límite del rotor." },
      { tex: String.raw`P = 0{,}3:\ Q_{ind} = \sqrt{1{,}604^2 - 0{,}3^2} - 0{,}833 \approx 0{,}742,\quad Q_S = \sqrt{1 - 0{,}09} \approx 0{,}954`, say: "Con poca activa manda el inductor: la máxima es 0,742." },
      { tex: String.raw`P = 0{,}9:\ Q_{ind} \approx 0{,}494,\quad Q_S = \sqrt{1 - 0{,}81} \approx 0{,}436`, say: "Ahora manda el inducido: la máxima es 0,436." },
    ],
    answer: "0,742 p.u. con P = 0,3 (inductor) y 0,436 p.u. con P = 0,9 (inducido)",
    answerTex: String.raw`P = 0{,}3:\ Q_{\max} \approx 0{,}742;\quad P = 0{,}9:\ Q_{\max} \approx 0{,}436`,
  },
  {
    title: "Escoger potencia y factor de potencia",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Una central tiene que entregar 50 MW con 30 Mvar a una red de 1 p.u. Hay generadores de 60 y de 75 MVA, con reactancia síncrona de 1 p.u. y factor de
        potencia nominal de 0,85 o de 0,9. ¿Cuál se escoge?
      </p>
    ),
    steps: [
      { tex: String.raw`S = \sqrt{50^2 + 30^2} \approx 58{,}3\ \text{MVA} \;\Rightarrow\; 60\ \text{MVA}`, say: "El inducido tiene que poder con el punto pedido." },
      { tex: String.raw`p = 0{,}833,\ q = 0{,}5:\quad E_0 = |1 + 0{,}5 + j0{,}833| \approx 1{,}716`, say: "Calculamos la excitación necesaria, en la base de 60 MVA." },
      { tex: String.raw`\text{fp } 0{,}9:\ E_{0,\max} = |1{,}436 + j0{,}9| \approx 1{,}695 < 1{,}716`, say: "Con factor de potencia nominal 0,9 el rotor no llega." },
      { tex: String.raw`\text{fp } 0{,}85:\ E_{0,\max} = |1{,}527 + j0{,}85| \approx 1{,}748 > 1{,}716`, say: "Con 0,85 sí llega." },
    ],
    answer: "60 MVA con factor de potencia nominal 0,85",
    answerTex: String.raw`S_n = 60\ \text{MVA},\ \cos\varphi_n = 0{,}85`,
  },
  {
    title: "Se abre una de las dos líneas",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un generador con su transformador suma 1 p.u. de reactancia y se une a una red de 1 p.u. por dos líneas de 0,4 p.u. cada una. Con E₀ = 1,6 da
        P = 0,9. ¿Qué pasa si se abre una línea? ¿Hasta qué potencia aguantaría esa pérdida?
      </p>
    ),
    steps: [
      { tex: String.raw`X = 1 + \frac{0{,}4}{2} = 1{,}2:\quad \sin\delta = \frac{0{,}9\cdot 1{,}2}{1{,}6} = 0{,}675 \;\Rightarrow\; \delta \approx 42{,}5^\circ`, say: "Calculamos el ángulo antes de la falta." },
      { tex: String.raw`X' = 1{,}4:\quad \sin\delta' = \frac{0{,}9\cdot 1{,}4}{1{,}6} \approx 0{,}788 \;\Rightarrow\; \delta' \approx 51{,}9^\circ`, say: "Con una sola línea el ángulo sube, pero hay solución: sigue en sincronismo." },
      { tex: String.raw`P'_{\max} = \frac{1{,}6}{1{,}4} \approx 1{,}143`, say: "Por encima de esa potencia, perder una línea lo sacaría de sincronismo." },
    ],
    answer: "Pasa de 42,5 a 51,9 grados y sigue en sincronismo; aguanta hasta 1,143 p.u.",
    answerTex: String.raw`\delta: 42{,}5^\circ \to 51{,}9^\circ;\quad P'_{\max} \approx 1{,}143`,
  },
  {
    title: "Aerogenerador de jaula con viento flojo",
    level: "basico",
    lesson: 4,
    statement: (
      <p>
        Un generador de inducción de 4 polos, 50 Hz, entrega 2 MW a 1 530 r/min. Con viento flojo la turbina le da 1,5 MW. ¿A qué velocidad gira? Si su
        factor de potencia es 0,88, ¿qué reactiva tiene que dar la batería de condensadores?
      </p>
    ),
    steps: [
      { tex: String.raw`s_n = \frac{1\,500 - 1\,530}{1\,500} = -0{,}02`, say: "Deslizamiento nominal, negativo porque genera." },
      { tex: String.raw`s = -0{,}02\cdot\frac{1{,}5}{2} = -0{,}015 \;\Rightarrow\; n = 1\,522{,}5\ \text{r/min}`, say: "En la zona lineal la potencia es proporcional al deslizamiento." },
      { tex: String.raw`Q = 1{,}5\cdot\tan(\arccos 0{,}88) \approx 0{,}81\ \text{Mvar}`, say: "Calculamos la reactiva que absorbe: es la que tiene que dar la batería." },
    ],
    answer: "1 522,5 r/min y unos 0,81 Mvar de condensadores",
    answerTex: String.raw`n = 1\,522{,}5\ \text{r/min};\quad Q \approx 0{,}81\ \text{Mvar}`,
  },
  {
    title: "DFIG por encima del sincronismo",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un generador doblemente alimentado de 4 polos, 50 Hz, gira a 1 650 r/min y su estátor entrega 1,5 MW. La tensión del rotor parado es de 1 900 V.
        Calcula la potencia y la frecuencia del convertidor del rotor, la potencia total y la tensión que debe dar el convertidor.
      </p>
    ),
    steps: [
      { tex: String.raw`s = \frac{1\,500 - 1\,650}{1\,500} = -0{,}1`, say: "Supersíncrono: el rotor va un 10 % por delante del campo." },
      { tex: String.raw`P_r = 0{,}1\cdot 1{,}5 = 0{,}15\ \text{MW},\quad P_{total} = 1{,}65\ \text{MW}`, say: "El rotor añade el 10 % a lo que da el estátor." },
      { tex: String.raw`f_2 = 0{,}1\cdot 50 = 5\ \text{Hz},\quad U_r \approx 0{,}1\cdot 1\,900 = 190\ \text{V}`, say: "El convertidor trabaja a baja frecuencia y baja tensión." },
    ],
    answer: "0,15 MW a 5 Hz y 190 V; 1,65 MW en total",
    answerTex: String.raw`P_r = 0{,}15\ \text{MW};\ f_2 = 5\ \text{Hz};\ U_r \approx 190\ \text{V};\ P_{total} = 1{,}65\ \text{MW}`,
  },
  {
    title: "Turbina de 40 m",
    level: "basico",
    lesson: 6,
    statement: (
      <p>
        Una turbina de palas de 40 m trabaja con velocidad específica 8 y coeficiente de potencia 0,45 con viento de 12 m/s. Su generador de 4 polos gira a
        1 650 r/min. Calcula la potencia, la velocidad de las palas y la relación de la multiplicadora (densidad del aire 1,225 kg/m³).
      </p>
    ),
    steps: [
      { tex: String.raw`P = \tfrac12\cdot 1{,}225\cdot\pi\cdot 40^2\cdot 12^3\cdot 0{,}45 \approx 2{,}39\ \text{MW}`, say: "Calculamos la potencia que la turbina saca del viento." },
      { tex: String.raw`\omega = \frac{8\cdot 12}{40} = 2{,}4\ \text{rad/s} \;\Rightarrow\; n \approx 22{,}9\ \text{r/min}`, say: "Velocidad de las palas para trabajar en el óptimo." },
      { tex: String.raw`i = \frac{1\,650}{22{,}9} \approx 72`, say: "La multiplicadora sube la velocidad unas 72 veces." },
    ],
    answer: "2,39 MW, 22,9 r/min y multiplicadora de 72",
    answerTex: String.raw`P \approx 2{,}39\ \text{MW};\ n \approx 22{,}9\ \text{r/min};\ i \approx 72`,
  },
];

export default function GeneradoresIIEjercicios() {
  return (
    <ExerciseNotebook
      id="me4-ejercicios"
      title="Generadores II"
      level="Máquinas Eléctricas · Tema 4"
      exercises={EXERCISES}
      figures={EXERCISES.map(() => null)}
    />
  );
}
