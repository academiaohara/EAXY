"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { CarcasaFig, CircularFig, CoaxialFig, CortezaFig, DosPilasFig, HuecoFig, LejanasFig, MitadFig, PilaFig, SerieFig, TresCapasFig, TresDielFig } from "./ConductoresFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que además cambia la figura (desde el estado `from`). */
const f = (from: number, tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Una carga en el hueco", level: "basico", lesson: 1, kind: "Conductor en equilibrio",
    statement: "Una corteza conductora esférica de radios 10 y 20 cm tiene una carga neta de −1 nC. En el centro de su hueco hay una carga puntual de +4 nC. Halla: a) la carga de cada cara; b) el campo a 15 cm y a 30 cm del centro; c) el potencial de la corteza. Toma $k = 9\\cdot10^9$ en unidades del SI.",
    datos: true,
    steps: [
      f(0, r`q_{int} = -q = -4\ \text{nC}`, "Una Gauss dentro del metal debe encerrar carga nula.", "a) Cargas"),
      f(1, r`q_{ext} = Q - q_{int} = -1 - (-4) = 3\ \text{nC}`, "Las dos caras suman la carga de la corteza."),
      f(2, r`E(15\ \text{cm}) = 0`, "Ese punto está dentro del metal.", "b) Campo"),
      f(3, r`E(30\ \text{cm}) = \dfrac{k\,q_{ext}}{r^2} = \dfrac{9\cdot10^9\cdot 3\cdot10^{-9}}{0{,}3^2} = 300\ \text{V/m}`, "Fuera se encierran 4 − 1 = 3 nC."),
      s(r`V = \dfrac{k\,q_{ext}}{R_2} = \dfrac{9\cdot10^9\cdot 3\cdot10^{-9}}{0{,}2} = 135\ \text{V}`, "La corteza tiene el potencial de su cara exterior.", "c) Potencial"),
    ],
    answer: "−4 nC y +3 nC; 0 y 300 V/m; 135 V",
  },
  {
    title: "Carcasa, bola y batería", level: "medio", lesson: 2, kind: "Cortezas concéntricas", source: "Examen final",
    statement: "Una carcasa conductora esférica de radios 20 y 30 cm tiene una carga de +3 nC. a) Halla la carga de cada cara y su potencial. b) Se coloca dentro, concéntrica, una bola de acero de 10 cm de radio con carga q, y el potencial de la bola queda en 165 V. Halla q y las cargas de cada cara. c) Halla el potencial de la carcasa y el campo a 15 cm del centro. d) La carcasa se conecta al borne positivo de una batería de 60 V, con el negativo a tierra. Halla las nuevas cargas. Toma $k = 9\\cdot10^9$ en unidades del SI.",
    datos: true,
    steps: [
      f(0, r`q_{int} = 0; \quad q_{ext} = 3\ \text{nC}; \quad V = \dfrac{k\,Q}{R_e} = \dfrac{9\cdot10^9\cdot 3\cdot10^{-9}}{0{,}3} = 90\ \text{V}`, "Con el hueco vacío, toda la carga está fuera.", "a) Carcasa sola"),
      f(1, r`q_{int} = -q; \quad q_{ext} = Q + q`, "La bola induce cargas en las dos caras.", "b) Con la bola"),
      s(r`V_{bola} = \dfrac{k\,q}{a} - \dfrac{k\,q}{b} + \dfrac{k\,(Q+q)}{c}`, "Sumamos las tres caras esféricas."),
      s(r`165 = 90\,q - 45\,q + 30\,(3+q) = 75\,q + 90`, "Ponemos los datos, con q en nC."),
      f(4, r`q = 1\ \text{nC}; \quad q_{int} = -1\ \text{nC}; \quad q_{ext} = 4\ \text{nC}`, "Despejamos y repartimos."),
      s(r`V_{carc} = \dfrac{k\,q_{ext}}{c} = \dfrac{9\cdot 4}{0{,}3} = 120\ \text{V}; \quad E = \dfrac{k\,q}{r^2} = \dfrac{9\cdot 1}{0{,}15^2} = 400\ \text{V/m}`, "A 15 cm solo encierra la bola.", "c) Potencial y campo"),
      f(6, r`V_{carc} = \dfrac{k\,q_{ext}}{c} = 60 \Rightarrow q_{ext} = \dfrac{60\cdot 0{,}3}{9\cdot10^9} = 2\ \text{nC}`, "La batería fija el potencial de la carcasa.", "d) Con la batería"),
      s(r`q_{int} = -1\ \text{nC}; \quad q_{carc} = -1 + 2 = 1\ \text{nC}; \quad q_{bola} = 1\ \text{nC}`, "La bola está aislada: no cambia."),
    ],
    answer: "90 V; q = 1 nC; 120 V y 400 V/m; al final, −1 nC dentro y +2 nC fuera",
  },
  {
    title: "Esfera A dentro de la corteza B", level: "medio", lesson: 2, kind: "Cortezas concéntricas", source: "Examen final",
    statement: "Una esfera conductora A de radio R y carga +Q está dentro de una corteza conductora concéntrica B, de radios 2R y 3R y carga −3Q. Halla: a) la carga de cada cara; b) el campo en cada región; c) el potencial de cada conductor; d) las cargas si se unen con un hilo. e) Después se quita el hilo y, con B aislada, se conecta A a tierra: halla las cargas y el potencial de B.",
    datos: true,
    steps: [
      f(0, r`q_A = Q; \quad q_{int} = -Q; \quad q_{ext} = -3Q + Q = -2Q`, "Repartimos de dentro afuera.", "a) Cargas"),
      s(r`E(R<r<2R) = \dfrac{kQ}{r^2}; \quad E(r>3R) = -\dfrac{2kQ}{r^2}`, "Gauss; dentro de A y en el metal de B, E = 0.", "b) Campo"),
      s(r`V_B = \dfrac{k\,(Q - Q - 2Q)}{3R} = -\dfrac{2kQ}{3R}`, "Desde B, las tres caras se ven con radio 3R.", "c) Potenciales"),
      s(r`V_A = \dfrac{kQ}{R} - \dfrac{kQ}{2R} - \dfrac{2kQ}{3R} = -\dfrac{kQ}{6R}`, "Cada cara divide entre su radio."),
      f(4, r`q_A = 0; \quad q_{int} = 0; \quad q_{ext} = -2Q; \quad V = -\dfrac{2kQ}{3R}`, "Unidos son un solo conductor: la carga va fuera.", "d) Unidos"),
      f(5, r`V_A = \dfrac{kq}{R} - \dfrac{kq}{2R} + \dfrac{k\,(q-2Q)}{3R} = 0`, "Ahora A está a tierra y B conserva −2Q.", "e) A a tierra"),
      f(6, r`\dfrac{5}{6}\,q = \dfrac{2}{3}\,Q \Rightarrow q = \dfrac{4Q}{5}; \quad q_{int} = -\dfrac{4Q}{5}; \quad q_{ext} = -\dfrac{6Q}{5}`, "Despejamos la carga de A."),
      s(r`V_B = \dfrac{k\,q_{ext}}{3R} = -\dfrac{2kQ}{5R}`, "Fuera solo manda la carga total."),
    ],
    answer: "A: 4Q/5; caras de B: −4Q/5 y −6Q/5; potencial de B al final −2kQ/(5R)",
    answerTex: r`q_A = \dfrac{4Q}{5}; \quad q_B = -\dfrac{4Q}{5} \text{ y } -\dfrac{6Q}{5}; \quad V_B = -\dfrac{2kQ}{5R}`,
  },
  {
    title: "Dos cortezas, pila y tierra", level: "medio", lesson: 3, kind: "Pila, tierra y cable", source: "Examen final",
    statement: "Una esfera conductora de 10 cm de radio con +3 nC está dentro de una corteza conductora descargada de radios 15 y 20 cm, y todo ello dentro de otra corteza de radios 25 y 30 cm conectada al borne positivo de 180 V (negativo a tierra). a) Halla la carga de cada cara. b) Halla el potencial de la esfera y de la corteza intermedia. c) Se desconecta la pila y se conecta a tierra la corteza intermedia: halla las cargas. Toma $k = 9\\cdot10^9$ en unidades del SI.",
    datos: true,
    steps: [
      f(0, r`V_3 = \dfrac{k\,q_{30}}{0{,}3} = 180 \Rightarrow q_{30} = 6\ \text{nC}`, "Fuera de todo, V solo depende de la carga total.", "a) Cargas"),
      f(1, r`q_{15} = -3; \quad q_{20} = +3; \quad q_{25} = -3\ \text{nC}`, "Cada cara interior anula lo que encierra."),
      s(r`V_2 = k\left(\dfrac{3}{0{,}2} - \dfrac{3}{0{,}25} + \dfrac{6}{0{,}3}\right) = 207\ \text{V}`, "Cargas en nC; dentro de 20 cm quedan 3 nC.", "b) Potenciales"),
      s(r`V_1 = V_2 + \dfrac{3k}{0{,}1} - \dfrac{3k}{0{,}15} = 207 + 90 = 297\ \text{V}`, "Añadimos las dos caras interiores."),
      f(4, r`V_2 = k\left(\dfrac{x}{0{,}2} - \dfrac{x}{0{,}25} + \dfrac{3+x}{0{,}3}\right) = 0`, "x es la carga a 20 cm; la corteza de fuera conserva 3 nC.", "c) A tierra"),
      s(r`\dfrac{13}{3}\,x + 10 = 0 \Rightarrow x = -\dfrac{30}{13} \approx -2{,}31\ \text{nC}`, "Despejamos."),
      f(6, r`q_{15} = -3; \quad q_{20} \approx -2{,}31; \quad q_{25} \approx 2{,}31; \quad q_{30} \approx 0{,}69\ \text{nC}`, "La esfera sigue con 3 nC."),
    ],
    answer: "3, −3, 3, −3 y 6 nC; 297 V y 207 V; después 3, −3, −2,31, 2,31 y 0,69 nC",
  },
  {
    title: "Capa aislante y corteza con pila", level: "reto", lesson: 3, kind: "Pila, tierra y cable", source: "Examen parcial",
    statement: "Una capa esférica no conductora de radios R y 2R tiene una carga Q repartida uniformemente en su volumen. Alrededor hay una corteza conductora concéntrica de radios 3R y 4R, conectada a una pila de potencial ε (el otro borne, a tierra). Con la constante K conocida, halla: a) la carga de cada cara del conductor; b) el potencial en C (a 9R/2) y en B (a 5R/2); c) el campo en A (a 3R/2).",
    datos: true,
    steps: [
      f(0, r`q_3 = -Q`, "En el metal E = 0: la cara interior compensa Q.", "a) Cargas"),
      f(1, r`V_{cond} = \dfrac{K\,q_4}{4R} = \varepsilon \Rightarrow q_4 = \dfrac{4R\,\varepsilon}{K}`, "Dentro se anula Q + q₃: fuera solo queda la cara exterior."),
      s(r`V_C = \dfrac{K\,q_4}{9R/2} = \dfrac{8\,\varepsilon}{9}`, "C está fuera de todo.", "b) Potenciales"),
      s(r`V_B = \varepsilon + \int_{5R/2}^{3R} \dfrac{KQ}{r^2}\,dr = \varepsilon + KQ\left(\dfrac{2}{5R} - \dfrac{1}{3R}\right) = \varepsilon + \dfrac{KQ}{15R}`, "Bajamos desde el conductor integrando el campo del hueco."),
      s(r`q_A = Q\,\dfrac{(3R/2)^3 - R^3}{(2R)^3 - R^3} = \dfrac{19\,Q}{56}`, "Solo cuenta la carga hasta el radio de A.", "c) Campo en A"),
      s(r`E_A = \dfrac{K\,q_A}{(3R/2)^2} = \dfrac{19\,KQ}{126\,R^2}`, "Gauss, con el campo hacia fuera si Q es positiva."),
    ],
    answer: "−Q y 4Rε/K; 8ε/9 y ε + KQ/(15R); 19KQ/(126R²)",
    answerTex: r`-Q,\ \dfrac{4R\varepsilon}{K}; \quad V_C = \dfrac{8\varepsilon}{9}, \ V_B = \varepsilon + \dfrac{KQ}{15R}; \quad E_A = \dfrac{19KQ}{126R^2}`,
  },
  {
    title: "Dos pilas, tierra y otra esfera", level: "reto", lesson: 3, kind: "Pila, tierra y cable", source: "Examen final",
    statement: "Una esfera conductora de radio 1 m está dentro de una capa conductora concéntrica de radios 2 y 4 m. La esfera se conecta al borne negativo de una pila de 150 V y la capa al borne negativo de otra de 100 V (los positivos, a tierra). a) Halla la carga de cada cara. b) Se quitan las pilas y se conecta la esfera a tierra: halla las cargas y el potencial de la capa. c) Se desconecta la esfera de tierra, se saca de la capa sin que pierda carga y, lejos de todo, se une con un hilo muy largo a otra esfera descargada de radio 0,5 m: halla cargas y potencial. Expresa las cargas con k = 1/(4πε₀).",
    datos: true,
    steps: [
      f(0, r`V_{capa} = \dfrac{k\,q_3}{4} = -100 \Rightarrow q_3 = -\dfrac{400}{k}`, "Fuera de la capa solo pesa la carga total, que es q₃.", "a) Con las pilas"),
      f(1, r`V_{esf} = \dfrac{k\,q_1}{1} - \dfrac{k\,q_1}{2} - 100 = -150 \Rightarrow q_1 = -\dfrac{100}{k}, \; q_2 = \dfrac{100}{k}`, "La cara interior de la capa tiene −q₁."),
      s(r`Q_{capa} = q_2 + q_3 = -\dfrac{300}{k}`, "Al quitar la pila, la capa conserva esta carga.", "b) Esfera a tierra"),
      s(r`k\,q_1 - \dfrac{k\,q_1}{2} + \dfrac{k\,q_1 - 300}{4} = 0`, "Imponemos V = 0 en la esfera."),
      f(4, r`q_1 = \dfrac{100}{k}; \; q_2 = -\dfrac{100}{k}; \; q_3 = -\dfrac{200}{k}`, "Despejamos y repartimos la carga de la capa."),
      s(r`V_{capa} = \dfrac{k\,q_3}{4} = -50\ \text{V}`, "La capa está aislada: su potencial ha cambiado."),
      f(6, r`q_a + q_b = \dfrac{100}{k}; \quad \dfrac{k\,q_a}{1} = \dfrac{k\,q_b}{0{,}5}`, "Se conserva la carga y se igualan los potenciales.", "c) Dos esferas"),
      f(7, r`q_a = \dfrac{200}{3k}; \; q_b = \dfrac{100}{3k}; \quad V = \dfrac{k\,q_a}{1} = \dfrac{200}{3}\ \text{V}`, "La carga se reparte en proporción a los radios."),
    ],
    answer: "−100/k, 100/k y −400/k; 100/k, −100/k, −200/k y −50 V; 200/(3k) y 100/(3k) a 200/3 V",
    answerTex: r`\dfrac{-100,\ 100,\ -400}{k}; \quad \dfrac{100,\ -100,\ -200}{k},\ -50\ \text{V}; \quad \dfrac{200}{3k},\ \dfrac{100}{3k},\ \dfrac{200}{3}\ \text{V}`,
  },
  {
    title: "Dos esferas lejanas y un campo", level: "basico", lesson: 4, kind: "Esferas alejadas unidas", source: "Examen final",
    statement: "Dos esferas conductoras cargadas, de radios 6 y 15 cm y muy alejadas, se unen con un cable largo. Después, el campo junto a la superficie de la mayor vale 560 V/m. Halla la carga final de cada una. Toma $k = 9\\cdot10^9$ en unidades del SI.",
    datos: true,
    steps: [
      s(r`E = \dfrac{k\,q_1}{R_1^2} \Rightarrow q_1 = \dfrac{E\,R_1^2}{k}`, "El campo de la grande da su carga."),
      f(1, r`q_1 = \dfrac{560\cdot 0{,}15^2}{9\cdot10^9} = 1{,}4\cdot10^{-9}\ \text{C}`, "Ponemos los datos."),
      s(r`\dfrac{k\,q_1}{R_1} = \dfrac{k\,q_2}{R_2} \Rightarrow q_2 = q_1\,\dfrac{R_2}{R_1}`, "El cable iguala los potenciales."),
      f(3, r`q_2 = 1{,}4\cdot10^{-9}\cdot\dfrac{6}{15} = 5{,}6\cdot10^{-10}\ \text{C}`, "La pequeña lleva menos carga."),
    ],
    answer: "Grande: 1,4 nC; pequeña: 0,56 nC",
  },
  {
    title: "De serie a paralelo", level: "medio", lesson: 5, kind: "Condensadores", source: "Examen final",
    statement: "Dos condensadores de capacidades $C_1$ y $C_2 = 2C_1$ se cargan en serie con una batería de 450 V y almacenan en total 0,0675 J. Después se desconectan de la batería y entre sí, y se unen en paralelo (armaduras del mismo signo). Halla: a) las capacidades; b) la nueva energía.",
    datos: true,
    steps: [
      s(r`C_{eq} = \dfrac{C_1\cdot 2C_1}{C_1 + 2C_1} = \dfrac{2\,C_1}{3}`, "Los dos están en serie.", "a) Capacidades"),
      s(r`U = \tfrac12 C_{eq} V^2 \Rightarrow C_1 = \dfrac{3\,U}{V^2} = \dfrac{3\cdot 0{,}0675}{450^2} = 10^{-6}\ \text{F}`, "Despejamos C₁; C₂ es el doble, 2 µF."),
      f(2, r`Q = C_{eq} V = \dfrac{2}{3}\cdot10^{-6}\cdot 450 = 3\cdot10^{-4}\ \text{C}`, "En serie, los dos tienen la misma carga.", "b) Energía"),
      f(3, r`C = C_1 + C_2 = 3\cdot10^{-6}\ \text{F}; \quad Q_T = 2Q = 6\cdot10^{-4}\ \text{C}`, "En paralelo se suman capacidades y cargas."),
      f(4, r`V = \dfrac{Q_T}{C} = 200\ \text{V}; \quad U = \tfrac12 Q_T V = 0{,}06\ \text{J}`, "Los dos acaban con la misma tensión."),
    ],
    answer: "1 y 2 µF; 0,06 J", answerTex: r`1 \text{ y } 2\ \text{µF}; \quad 0{,}06\ \text{J}`,
  },
  {
    title: "Carga de un cable coaxial", level: "medio", lesson: 5, kind: "Condensadores", source: "Examen final",
    statement: "Un cable coaxial tiene un alambre central de 0,5 cm de diámetro y una funda cilíndrica fina de 1,5 cm de diámetro conectada a tierra. El alambre está a 8000 V. Halla la carga por unidad de longitud del alambre. Toma $k = 9\\cdot10^9$ en unidades del SI.",
    datos: true,
    steps: [
      f(0, r`E = \dfrac{\lambda}{2\pi\varepsilon_0\,r} = \dfrac{2k\,\lambda}{r}`, "Gauss en un cilindro entre alambre y funda."),
      s(r`V = \int_a^b E\,dr = 2k\,\lambda\,\ln\dfrac{b}{a}`, "La funda está a 0 V: integramos del alambre a ella."),
      f(2, r`\dfrac{b}{a} = \dfrac{1{,}5}{0{,}5} = 3`, "El cociente de diámetros es el de radios."),
      s(r`\lambda = \dfrac{V}{2k\,\ln 3} = \dfrac{8000}{18\cdot10^9\cdot\ln 3} \approx 4{,}0\cdot10^{-7}\ \text{C/m}`, "Despejamos, con ln 3 ≈ 1,1."),
    ],
    answer: "λ ≈ 4,0·10⁻⁷ C/m",
    answerTex: r`\lambda = \dfrac{8000}{18\cdot10^9\,\ln 3} \approx 4{,}0\cdot10^{-7}\ \text{C/m}`,
  },
  {
    title: "Dieléctrico en media separación", level: "medio", lesson: 6, kind: "Dieléctricos y chapas", source: "Examen final",
    statement: "Un condensador plano de aire, con placas de área S separadas d, se carga y se desconecta. Se introduce un dieléctrico de grosor d/2, paralelo a las placas, y la energía pasa a ser 2/3 de la inicial. Halla su permitividad relativa.",
    datos: true,
    steps: [
      f(0, r`C = \dfrac{\varepsilon_0\,S}{d/2 + d/(2\,\varepsilon_r)} = C_0\,\dfrac{2\,\varepsilon_r}{\varepsilon_r + 1}`, "Media separación de aire y media de material, en serie."),
      f(1, r`U = \dfrac{Q^2}{2C} \Rightarrow \dfrac{U}{U_0} = \dfrac{C_0}{C} = \dfrac{2}{3}`, "Sin batería la carga es la misma."),
      s(r`\dfrac{\varepsilon_r + 1}{2\,\varepsilon_r} = \dfrac{2}{3}`, "Sustituimos el cociente de capacidades."),
      s(r`3\,\varepsilon_r + 3 = 4\,\varepsilon_r \Rightarrow \varepsilon_r = 3`, "Despejamos."),
    ],
    answer: "εr = 3", answerTex: r`\varepsilon_r = 3`,
  },
  {
    title: "Armaduras circulares y dos capas", level: "reto", lesson: 6, kind: "Dieléctricos y chapas", source: "Examen final",
    statement: "Un condensador de armaduras circulares de radio $R = 10/\\sqrt{\\pi}$ cm separadas 1 cm tiene dos capas de dieléctrico: una de grosor d/3 con εr = 3 y otra de grosor 2d/3 con εr = 6. a) Halla su capacidad. b) Cargado con 200 V, se desconecta y se une en paralelo a otro condensador descargado de igual geometría lleno con εr = 9: halla tensión y cargas. c) En otra experiencia se carga a 400 V, se desconecta y se cambia la primera capa por una chapa metálica igual de gruesa: halla la nueva tensión. Deja las capacidades y las cargas en función de ε₀.",
    datos: true,
    steps: [
      s(r`S = \pi R^2 = 0{,}01\ \text{m}^2; \quad C_1 = \dfrac{\varepsilon_0 S}{d/9 + 2d/18} = \dfrac{9\,\varepsilon_0 S}{2d} = 4{,}5\,\varepsilon_0\ \text{F}`, "Las dos capas van en serie.", "a) Capacidad"),
      s(r`Q_0 = C_1 V = 4{,}5\,\varepsilon_0\cdot 200 = 900\,\varepsilon_0\ \text{C}`, "Es la carga que se conserva.", "b) En paralelo"),
      f(2, r`C_2 = \dfrac{9\,\varepsilon_0 S}{d} = 9\,\varepsilon_0\ \text{F}`, "El segundo tiene un solo material."),
      f(3, r`V = \dfrac{Q_0}{C_1 + C_2} = \dfrac{900}{13{,}5} = \dfrac{200}{3}\ \text{V}`, "Misma tensión en los dos."),
      f(4, r`Q_1 = C_1 V = 300\,\varepsilon_0; \quad Q_2 = C_2 V = 600\,\varepsilon_0\ \text{C}`, "Repartimos la carga."),
      f(5, r`Q = C_1\cdot 400 = 1800\,\varepsilon_0\ \text{C}`, "Desconectado, la carga queda fija.", "c) Con la chapa"),
      f(6, r`C' = \dfrac{\varepsilon_0 S}{(2d/3)/6} = \dfrac{9\,\varepsilon_0 S}{d} = 9\,\varepsilon_0\ \text{F}`, "En el metal no cae tensión."),
      f(7, r`V' = \dfrac{Q}{C'} = \dfrac{1800}{9} = 200\ \text{V}`, "La capacidad se ha doblado: la tensión es la mitad."),
    ],
    answer: "4,5 ε₀ F; 200/3 V, 300 ε₀ y 600 ε₀ C; 200 V",
    answerTex: r`C_1 = 4{,}5\,\varepsilon_0\ \text{F}; \quad \dfrac{200}{3}\ \text{V},\ 300\,\varepsilon_0,\ 600\,\varepsilon_0\ \text{C}; \quad 200\ \text{V}`,
  },
  {
    title: "Tres dieléctricos y una chapa", level: "reto", lesson: 7, kind: "Con batería o sin ella", source: "Examen final",
    statement: "Un condensador plano de placas de 100 cm² tiene tres dieléctricos en serie de 1 mm cada uno, con εr = 2, 4 y 6, y está cargado con 12 V. a) Halla carga, campo en cada capa y energía. b) Sin desconectar, la segunda capa se cambia por una chapa de aluminio igual de gruesa: halla las mismas magnitudes. c) Repítelo desconectando el generador antes del cambio y halla también la tensión. Deja las cargas y las energías en función de ε₀.",
    datos: true,
    steps: [
      s(r`C = \dfrac{\varepsilon_0 S}{a\,(1/2 + 1/4 + 1/6)} = \dfrac{10\,\varepsilon_0}{11/12} = \dfrac{120\,\varepsilon_0}{11}\ \text{F}`, "Con a = 1 mm, el grosor de cada capa: S/a = 0,01/0,001 = 10 m.", "a) Con las tres capas"),
      s(r`Q = C V = \dfrac{1440\,\varepsilon_0}{11}\ \text{C}`, "Carga con 12 V."),
      f(2, r`E_i = \dfrac{Q}{\varepsilon_0\,\varepsilon_i S}: \; E_1 = \dfrac{72000}{11}, \; E_2 = \dfrac{36000}{11}, \; E_3 = \dfrac{24000}{11}\ \text{V/m}; \quad U = \tfrac12 QV = \dfrac{8640\,\varepsilon_0}{11}\ \text{J}`, "Más permitividad, menos campo."),
      f(3, r`C' = \dfrac{10\,\varepsilon_0}{1/2 + 1/6} = 15\,\varepsilon_0; \quad Q' = 12\,C' = 180\,\varepsilon_0\ \text{C}`, "Con batería se mantienen los 12 V.", "b) Chapa con batería"),
      s(r`E_1 = \dfrac{180}{0{,}01\cdot 2} = 9000, \; E_2 = 0, \; E_3 = 3000\ \text{V/m}`, "La ε₀ se cancela; en el metal no hay campo."),
      s(r`U' = \tfrac12 Q' V = 1080\,\varepsilon_0\ \text{J}`, "La energía sube: la pila aporta."),
      f(6, r`Q = \dfrac{1440\,\varepsilon_0}{11}; \; E_1 = \dfrac{72000}{11}, \; E_2 = 0, \; E_3 = \dfrac{24000}{11}\ \text{V/m}`, "Sin batería, la carga es la del principio.", "c) Chapa sin batería"),
      s(r`V = a\,(E_1 + E_3) = \dfrac{96}{11}\ \text{V}`, "Sumamos la tensión de las dos capas."),
      s(r`U = \tfrac12 QV = \dfrac{69120\,\varepsilon_0}{121} \approx 571\,\varepsilon_0\ \text{J}`, "La energía baja."),
    ],
    answer: "a) 1440ε₀/11 C; b) 180ε₀ C y 1080ε₀ J; c) 96/11 V y 571ε₀ J aprox.",
    answerTex: r`Q = \dfrac{1440\varepsilon_0}{11}; \quad Q' = 180\varepsilon_0,\ U' = 1080\varepsilon_0; \quad V = \dfrac{96}{11}\ \text{V},\ U \approx 571\varepsilon_0`,
  },
  ...delLibro(EJ_OYE, "oye2-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Una carga en el hueco": HuecoFig,
  "Carcasa, bola y batería": CarcasaFig,
  "Esfera A dentro de la corteza B": CortezaFig,
  "Dos cortezas, pila y tierra": TresCapasFig,
  "Capa aislante y corteza con pila": PilaFig,
  "Dos pilas, tierra y otra esfera": DosPilasFig,
  "Dos esferas lejanas y un campo": LejanasFig,
  "De serie a paralelo": SerieFig,
  "Carga de un cable coaxial": CoaxialFig,
  "Dieléctrico en media separación": MitadFig,
  "Armaduras circulares y dos capas": CircularFig,
  "Tres dieléctricos y una chapa": TresDielFig,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function ConductoresEjercicios() {
  return <ExerciseNotebook id="oye2-ejercicios" title="Conductores y condensadores" level="Ondas y Electromagnetismo; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
