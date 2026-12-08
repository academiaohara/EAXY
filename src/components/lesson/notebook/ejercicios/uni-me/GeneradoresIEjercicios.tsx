"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";

/**
 * University · Máquinas Eléctricas · Tema 2 Generadores I: ejercicios resueltos en pizarra.
 * Un ejercicio por tipo de problema del tema (2.1–2.7 de `docs/university/maquinas-electricas-temario.md`),
 * con enunciados y datos propios.
 */
export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Generador en una red de potencia infinita",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Un generador síncrono trifásico de 50 MVA, 13,8 kV, conexión en estrella, tiene una reactancia síncrona de 3,2 Ω por fase y resistencia
        despreciable. Conectado a una red de potencia infinita de 13,8 kV, entrega 40 MW con factor de potencia 0,85 inductivo. Calcula la corriente,
        la fuerza electromotriz E<sub>0</sub> (de fase y de línea), el ángulo de carga y la potencia reactiva que cede.
      </p>
    ),
    steps: [
      { tex: String.raw`I = \frac{40\cdot 10^6}{\sqrt3\cdot 13\,800\cdot 0{,}85} \approx 1\,969\ \text{A}`, say: "Calculamos la corriente de línea, que en estrella es también la de fase." },
      { tex: String.raw`U = \frac{13\,800}{\sqrt3} \approx 7\,967\ \text{V},\quad I \approx 1\,673 - j1\,037\ \text{A}`, say: "Ponemos la tensión de fase sobre el eje y la corriente retrasada, porque cede reactiva." },
      { tex: String.raw`jX_s\,I = j3{,}2\,(1\,673 - j1\,037) \approx 3\,319 + j5\,355\ \text{V}`, say: "La caída en la reactancia síncrona va adelantada noventa grados a la corriente." },
      { tex: String.raw`E_0 \approx 11\,286 + j5\,355 \;\Rightarrow\; E_0 \approx 12\,492\ \text{V},\quad \delta \approx 25{,}4^\circ`, say: "Sumamos a la tensión de red y sacamos módulo y ángulo de carga." },
      { tex: String.raw`E_{0,\text{línea}} = \sqrt3\cdot 12\,492 \approx 21{,}64\ \text{kV}`, say: "La tensión de línea interna es raíz de tres veces la de fase." },
      { tex: String.raw`Q = \frac{40}{0{,}85}\,\sin\varphi \approx 47{,}06\cdot 0{,}527 \approx 24{,}8\ \text{Mvar}`, say: "La reactiva cedida sale de la potencia aparente y el ángulo de la carga.", note: "Comprueba: 3 U E0 sen(delta) / Xs da otra vez 40 MW." },
    ],
    answer: "1 969 A; E0 = 12 492 V de fase (21,64 kV de línea); 25,4 grados; 24,8 Mvar",
    answerTex: String.raw`I \approx 1\,969\ \text{A};\ E_0 \approx 12\,492\ \text{V}\ (21{,}64\ \text{kV});\ \delta \approx 25{,}4^\circ;\ Q \approx 24{,}8\ \text{Mvar}`,
  },
  {
    title: "Cambios de excitación con la turbina fija",
    level: "medio",
    lesson: 3,
    statement: (
      <p>
        Un generador con X<sub>s</sub> = 1,1 p.u. está en una red de 1 p.u. y la turbina le da P = 0,7 p.u. Con E<sub>0</sub> = 1,6 p.u., calcula δ y Q.
        Sin tocar la turbina, se sube la excitación un 20 %: ¿qué cambia? ¿Con qué E<sub>0</sub> trabajaría con factor de potencia 1? ¿Y qué pasa si se
        baja hasta E<sub>0</sub> = 1 p.u.?
      </p>
    ),
    steps: [
      { tex: String.raw`\sin\delta = \frac{0{,}7\cdot 1{,}1}{1{,}6} \approx 0{,}481 \;\Rightarrow\; \delta \approx 28{,}8^\circ`, say: "El ángulo de carga sale de la potencia activa." },
      { tex: String.raw`Q = \frac{1{,}6\cos 28{,}8^\circ - 1}{1{,}1} \approx 0{,}366`, say: "Cede reactiva: está sobreexcitado." },
      { tex: String.raw`E_0' = 1{,}92:\quad \delta' \approx 23{,}6^\circ,\quad Q' \approx 0{,}690`, say: "Con más excitación y la misma turbina, el ángulo baja y la reactiva cedida casi se duplica." },
      { tex: String.raw`Q = 0:\ E_0\cos\delta = 1,\ E_0\sin\delta = 0{,}77 \;\Rightarrow\; E_0 = \sqrt{1 + 0{,}77^2} \approx 1{,}262`, say: "Para factor de potencia unidad, la punta de la tensión interna queda justo encima de la de red." },
      { tex: String.raw`E_0 = 1:\quad \delta \approx 50{,}4^\circ,\quad Q \approx -0{,}329`, say: "Por debajo de ese valor, la reactiva sale negativa: absorbe de la red.", note: "Subexcitado: la red lo ve como una carga capacitiva." },
    ],
    answer: "28,8 grados y Q = 0,366; con un 20 % más, 23,6 grados y 0,690; fp 1 con E0 = 1,262; con E0 = 1 absorbe 0,329",
    answerTex: String.raw`\delta \approx 28{,}8^\circ,\ Q \approx 0{,}366;\ \delta' \approx 23{,}6^\circ,\ Q' \approx 0{,}690;\ E_0 \approx 1{,}262;\ Q \approx -0{,}329`,
  },
  {
    title: "Generador que entrega a través de una línea",
    level: "medio",
    lesson: 4,
    statement: (
      <p>
        Un generador con X<sub>s</sub> = 1 p.u. está unido a una red de 1 p.u. por una línea de reactancia 0,3 p.u. La red recibe P = 0,8 p.u. con factor de
        potencia 1. Calcula la tensión en bornes del generador, su factor de potencia en bornes y E<sub>0</sub>.
      </p>
    ),
    steps: [
      { tex: String.raw`I = \frac{0{,}8}{1} = 0{,}8 + j0`, say: "Con factor de potencia unidad en la red, la corriente va en fase con su tensión." },
      { tex: String.raw`U_b = 1 + j0{,}3\cdot 0{,}8 = 1 + j0{,}24 \;\Rightarrow\; U_b \approx 1{,}028`, say: "La tensión en bornes es la de red más la caída en la línea." },
      { tex: String.raw`S_b = U_b\,I^{*} = 0{,}8 + j0{,}192`, say: "En bornes, el generador ya cede la reactiva que consume la línea." },
      { tex: String.raw`\cos\varphi_b = \frac{0{,}8}{\sqrt{0{,}8^2 + 0{,}192^2}} \approx 0{,}972`, say: "Por eso su factor de potencia en bornes es algo inductivo." },
      { tex: String.raw`E_0 = 1 + j1{,}3\cdot 0{,}8 = 1 + j1{,}04 \;\Rightarrow\; E_0 \approx 1{,}443,\quad \delta \approx 46{,}1^\circ`, say: "Desde la red se suma toda la reactancia: la síncrona y la de la línea." },
    ],
    answer: "Bornes 1,028 p.u. con fp 0,972 inductivo; E0 = 1,443 p.u. y 46,1 grados",
    answerTex: String.raw`U_b \approx 1{,}028;\ \cos\varphi_b \approx 0{,}972;\ E_0 \approx 1{,}443,\ \delta \approx 46{,}1^\circ`,
  },
  {
    title: "Factor de potencia en bornes y en la red",
    level: "medio",
    lesson: 4,
    statement: (
      <p>
        Un generador con X<sub>s</sub> = 1,2 p.u. alimenta la red a través de un transformador elevador de reactancia 0,1 p.u. En sus bornes hay 1 p.u. y
        entrega P = 0,9 p.u. con factor de potencia 0,9 inductivo. Calcula la tensión y el factor de potencia en la red, y E<sub>0</sub>.
      </p>
    ),
    steps: [
      { tex: String.raw`I = \frac{0{,}9}{0{,}9} = 1,\quad I = 0{,}9 - j0{,}436`, say: "Tomamos la tensión de bornes como referencia y calculamos la corriente." },
      { tex: String.raw`U_{red} = 1 - j0{,}1\,(0{,}9 - j0{,}436) \approx 0{,}956 - j0{,}09`, say: "Hacia la red, la caída del transformador se resta." },
      { tex: String.raw`U_{red} \approx 0{,}961`, say: "La red queda algo por debajo de la tensión de bornes." },
      { tex: String.raw`S_{red} = U_{red}\,I^{*} \approx 0{,}9 + j0{,}336 \;\Rightarrow\; \cos\varphi_{red} \approx 0{,}937`, say: "La activa llega entera; de la reactiva, el transformador se queda 0,1 por I al cuadrado." },
      { tex: String.raw`E_0 = 1 + j1{,}2\,(0{,}9 - j0{,}436) \approx 1{,}523 + j1{,}08 \;\Rightarrow\; E_0 \approx 1{,}867`, say: "La tensión interna se calcula desde los bornes con la reactancia síncrona." },
    ],
    answer: "Red a 0,961 p.u. con fp 0,937 inductivo; E0 = 1,867 p.u.",
    answerTex: String.raw`U_{red} \approx 0{,}961;\ \cos\varphi_{red} \approx 0{,}937;\ E_0 \approx 1{,}867`,
  },
  {
    title: "Red de potencia de cortocircuito finita",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        Un generador de 200 MVA con X<sub>s</sub> = 1,5 p.u. se conecta, con un transformador de 200 MVA y reactancia del 12 %, a un nudo de 132 kV cuya
        potencia de cortocircuito es 2 000 MVA. Con E<sub>0</sub> = 1,8 p.u. entrega 160 MW. Calcula el ángulo de carga, la tensión del nudo, la
        reactiva que recibe la red y la potencia máxima que podría entregar con esa excitación.
      </p>
    ),
    steps: [
      { tex: String.raw`x_{red} = \frac{200}{2\,000} = 0{,}1,\quad X = 1{,}5 + 0{,}12 + 0{,}1 = 1{,}72`, say: "La red se sustituye por una fuente de 1 por unidad detrás de su reactancia equivalente, en la base de 200 MVA." },
      { tex: String.raw`\sin\delta = \frac{0{,}8\cdot 1{,}72}{1{,}8} \approx 0{,}764 \;\Rightarrow\; \delta \approx 49{,}9^\circ`, say: "Con 160 MW, la potencia es 0,8 por unidad." },
      { tex: String.raw`I = \frac{E_0 - 1}{jX} \approx 0{,}8 - j0{,}093`, say: "La corriente sale de la diferencia de tensiones entre toda la reactancia." },
      { tex: String.raw`U_{nudo} = 1 + j0{,}1\,(0{,}8 - j0{,}093) \approx 1{,}009 + j0{,}08 \;\Rightarrow\; U_{nudo} \approx 1{,}012`, say: "El nudo no es fijo: sube un poco porque está detrás de la reactancia de la red." },
      { tex: String.raw`Q_{red} \approx 0{,}093\cdot 200 \approx 18{,}7\ \text{Mvar}`, say: "La red recibe una reactiva pequeña: casi toda la que da el generador la consumen las reactancias." },
      { tex: String.raw`P_{\max} = \frac{1{,}8\cdot 1}{1{,}72} \approx 1{,}047 \;\Rightarrow\; 209\ \text{MW}`, say: "Con noventa grados de ángulo de carga se alcanza el límite.", note: "La red débil suma reactancia y reduce la potencia máxima." },
    ],
    answer: "49,9 grados; nudo a 1,012 p.u.; la red recibe 18,7 Mvar; como mucho 209 MW",
    answerTex: String.raw`\delta \approx 49{,}9^\circ;\ U_{nudo} \approx 1{,}012;\ Q_{red} \approx 18{,}7\ \text{Mvar};\ P_{\max} \approx 209\ \text{MW}`,
  },
  {
    title: "La máquina pasa a motor",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        Una máquina síncrona con X<sub>s</sub> = 0,9 p.u., en una red de 1 p.u., funciona como motor y absorbe P = 0,5 p.u. ¿Qué E<sub>0</sub> hace falta para
        que trabaje con factor de potencia 1? ¿Y para que además ceda 0,3 p.u. de reactiva a la red? Si se desacopla la carga, ¿qué excitación la
        convierte en un condensador síncrono de 0,6 p.u.?
      </p>
    ),
    steps: [
      { tex: String.raw`E_0\sin\delta = \frac{-0{,}5\cdot 0{,}9}{1} = -0{,}45`, say: "Como motor la potencia es negativa: la tensión interna queda por detrás de la de red." },
      { tex: String.raw`Q = 0:\ E_0 = \sqrt{1 + 0{,}45^2} \approx 1{,}097,\quad \delta \approx -24{,}2^\circ`, say: "Sin intercambiar reactiva, su proyección sobre la red vale 1." },
      { tex: String.raw`Q = 0{,}3:\ E_0\cos\delta = 1 + 0{,}3\cdot 0{,}9 = 1{,}27`, say: "Para ceder reactiva hay que avanzar la punta más allá de la tensión de red." },
      { tex: String.raw`E_0 = \sqrt{1{,}27^2 + 0{,}45^2} \approx 1{,}347,\quad \delta \approx -19{,}5^\circ,\quad I \approx 0{,}583`, say: "Está sobreexcitado: consume activa y da reactiva." },
      { tex: String.raw`P = 0,\ Q = 0{,}6:\ E_0 = 1 + 0{,}6\cdot 0{,}9 = 1{,}54`, say: "Sin carga, el ángulo es cero y solo cuenta la reactiva.", note: "Así se compensa el factor de potencia de una instalación." },
    ],
    answer: "E0 = 1,097 con fp 1; 1,347 para ceder 0,3; 1,54 como condensador",
    answerTex: String.raw`E_0 \approx 1{,}097\ (Q = 0);\quad E_0 \approx 1{,}347\ (Q = 0{,}3);\quad E_0 = 1{,}54\ (P = 0)`,
  },
  {
    title: "Excitación mínima y margen de estabilidad",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Un generador con X<sub>s</sub> = 1,3 p.u. da P = 0,7 p.u. a una red de 1 p.u. ¿Cuál es la mínima E<sub>0</sub> con la que no pierde el sincronismo?
        Si trabaja con E<sub>0</sub> = 1,4 p.u., calcula su ángulo de carga, su reactiva y cuánta potencia más podría pedirle la turbina.
      </p>
    ),
    steps: [
      { tex: String.raw`P = \frac{E_0\,U}{X_s}\sin 90^\circ \;\Rightarrow\; E_{0,\min} = 0{,}7\cdot 1{,}3 = 0{,}91`, say: "En el límite de estabilidad estática el ángulo es de noventa grados." },
      { tex: String.raw`\sin\delta = \frac{0{,}7\cdot 1{,}3}{1{,}4} = 0{,}65 \;\Rightarrow\; \delta \approx 40{,}5^\circ`, say: "Con más excitación el ángulo queda lejos del límite." },
      { tex: String.raw`Q = \frac{1{,}4\cos 40{,}5^\circ - 1}{1{,}3} \approx 0{,}049`, say: "Cede muy poca reactiva: está cerca de factor de potencia 1." },
      { tex: String.raw`P_{\max} = \frac{1{,}4}{1{,}3} \approx 1{,}077 \;\Rightarrow\; 1{,}077 - 0{,}7 \approx 0{,}377`, say: "La reserva hasta el límite es la diferencia con la potencia máxima.", note: "Más excitación da más margen de estabilidad." },
    ],
    answer: "E0 mínima 0,91; con 1,4: 40,5 grados, Q = 0,049 y margen de 0,377 p.u.",
    answerTex: String.raw`E_{0,\min} = 0{,}91;\quad \delta \approx 40{,}5^\circ,\ Q \approx 0{,}049;\ \Delta P \approx 0{,}377`,
  },
  {
    title: "Polos y velocidad de dos centrales",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        Una turbina Francis gira a 428,6 r/min y una de vapor a 3 000 r/min. ¿Cuántos polos tiene cada alternador para dar 50 Hz? ¿Qué frecuencia daría el
        hidráulico, aislado de la red, si girase a 500 r/min?
      </p>
    ),
    steps: [
      { tex: String.raw`p = \frac{60\cdot 50}{428{,}6} \approx 7 \;\Rightarrow\; 14\ \text{polos}`, say: "Calculamos los pares de polos de la turbina hidráulica." },
      { tex: String.raw`p = \frac{60\cdot 50}{3\,000} = 1 \;\Rightarrow\; 2\ \text{polos}`, say: "La turbina de vapor necesita el mínimo de polos." },
      { tex: String.raw`f = \frac{7\cdot 500}{60} \approx 58{,}3\ \text{Hz}`, say: "Aislado de la red, la frecuencia sigue a la velocidad.", note: "Conectado a la red, la red impone 50 Hz y la velocidad." },
    ],
    answer: "14 polos el hidráulico y 2 el de vapor; 58,3 Hz a 500 r/min",
    answerTex: String.raw`14\ \text{y}\ 2\ \text{polos};\quad f \approx 58{,}3\ \text{Hz}`,
  },
  {
    title: "Excitación a plena carga",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Un generador de 100 MVA, 11 kV, en estrella, con reactancia síncrona de 1,2 p.u., entrega su potencia nominal con factor de potencia 0,8 inductivo a una
        red de 11 kV. Calcula E₀ y el ángulo de carga.
      </p>
    ),
    steps: [
      { tex: String.raw`I = 1,\quad \varphi = 36{,}87^\circ \;\Rightarrow\; \vec I = 0{,}8 - j0{,}6`, say: "En por unidad, la corriente nominal vale 1, retrasada respecto a la tensión." },
      { tex: String.raw`\vec E_0 = 1 + j1{,}2\,(0{,}8 - j0{,}6) = 1{,}72 + j0{,}96`, say: "Sumamos la caída en la reactancia síncrona." },
      { tex: String.raw`E_0 \approx 1{,}97\ \text{p.u.},\quad \delta \approx 29{,}2^\circ`, say: "Sacamos el módulo y el ángulo de carga." },
      { tex: String.raw`E_0 \approx 1{,}97\cdot\frac{11\,000}{\sqrt3} \approx 12\,509\ \text{V}`, say: "Pasamos a voltios por fase: casi el doble de la tensión de fase en bornes." },
    ],
    answer: "E0 = 1,97 p.u. (12 509 V por fase) y 29,2 grados",
    answerTex: String.raw`E_0 \approx 1{,}97\ \text{p.u.} \approx 12\,509\ \text{V};\quad \delta \approx 29{,}2^\circ`,
  },
  {
    title: "Más excitación con la misma turbina",
    level: "basico",
    lesson: 3,
    statement: (
      <p>
        Un generador con reactancia síncrona de 1 p.u., en una red de 1 p.u., da P = 0,6 con E₀ = 1,5. Calcula el ángulo de carga y la reactiva. Después se
        sube la excitación hasta E₀ = 1,8 sin tocar la turbina: ¿qué cambia?
      </p>
    ),
    steps: [
      { tex: String.raw`\sin\delta = \frac{0{,}6\cdot 1}{1{,}5\cdot 1} = 0{,}4 \;\Rightarrow\; \delta \approx 23{,}6^\circ`, say: "El ángulo sale de la potencia activa." },
      { tex: String.raw`Q = 1{,}5\cos 23{,}6^\circ - 1 \approx 0{,}375`, say: "Cede reactiva: está sobreexcitado." },
      { tex: String.raw`\sin\delta' = \frac{0{,}6}{1{,}8} \approx 0{,}333 \;\Rightarrow\; \delta' \approx 19{,}5^\circ`, say: "Con la misma potencia y más excitación, el ángulo baja." },
      { tex: String.raw`Q' = 1{,}8\cos 19{,}5^\circ - 1 \approx 0{,}697`, say: "La reactiva cedida casi se duplica; la activa no cambia." },
    ],
    answer: "23,6 grados y Q = 0,375; con E0 = 1,8: 19,5 grados y Q = 0,697",
    answerTex: String.raw`\delta \approx 23{,}6^\circ,\ Q \approx 0{,}375;\quad \delta' \approx 19{,}5^\circ,\ Q' \approx 0{,}697`,
  },
  {
    title: "Bornes de un generador con transformador elevador",
    level: "medio",
    lesson: 4,
    statement: (
      <p>
        Un generador con reactancia síncrona de 1,1 p.u. entrega a una red de 1 p.u., a través de un transformador de 0,1 p.u., P = 0,8 con factor de potencia
        0,9 inductivo medido en la red. Calcula la tensión, la reactiva y el factor de potencia en bornes, y E₀.
      </p>
    ),
    steps: [
      { tex: String.raw`I = \frac{0{,}8}{0{,}9} \approx 0{,}889,\quad \vec I \approx 0{,}8 - j0{,}387`, say: "Calculamos la corriente que llega a la red." },
      { tex: String.raw`\vec U_b = 1 + j0{,}1\,(0{,}8 - j0{,}387) \approx 1{,}039 + j0{,}08,\quad U_b \approx 1{,}042`, say: "La tensión en bornes es la de red más la caída en el transformador." },
      { tex: String.raw`Q_b = 0{,}387 + 0{,}1\cdot 0{,}889^2 \approx 0{,}466`, say: "La reactiva en bornes incluye la que consume el transformador." },
      { tex: String.raw`\cos\varphi_b = \frac{0{,}8}{\sqrt{0{,}8^2 + 0{,}466^2}} \approx 0{,}864`, say: "En bornes el factor de potencia es peor que en la red." },
      { tex: String.raw`\vec E_0 = 1 + j1{,}2\,(0{,}8 - j0{,}387) \approx 1{,}465 + j0{,}96,\quad E_0 \approx 1{,}75`, say: "Desde la red se suma toda la reactancia: 1,1 más 0,1." },
    ],
    answer: "1,042 p.u. en bornes, Q = 0,466, factor de potencia 0,864 y E0 = 1,75",
    answerTex: String.raw`U_b \approx 1{,}042;\ Q_b \approx 0{,}466;\ \cos\varphi_b \approx 0{,}864;\ E_0 \approx 1{,}75`,
  },
  {
    title: "Excitación mínima y paso a motor",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Una máquina síncrona con reactancia síncrona de 1 p.u. está en una red de 1 p.u. Como generador da P = 0,5: ¿cuál es la mínima E₀ antes de perder el
        sincronismo? Después pasa a motor y absorbe 0,4 con E₀ = 1,3: calcula el ángulo y la reactiva.
      </p>
    ),
    steps: [
      { tex: String.raw`E_{0,\min} = \frac{0{,}5\cdot 1}{1} = 0{,}5`, say: "En el límite el ángulo es de 90 grados y la turbina pide toda la potencia máxima." },
      { tex: String.raw`\sin\delta = \frac{-0{,}4\cdot 1}{1{,}3} \;\Rightarrow\; \delta \approx -17{,}9^\circ`, say: "Como motor la potencia es negativa: E0 va detrás de la tensión de red." },
      { tex: String.raw`Q = 1{,}3\cos 17{,}9^\circ - 1 \approx 0{,}237`, say: "Aunque consume activa, cede reactiva a la red porque está sobreexcitado." },
    ],
    answer: "E0 mínima 0,5; como motor, menos 17,9 grados y cede Q = 0,237",
    answerTex: String.raw`E_{0,\min} = 0{,}5;\quad \delta \approx -17{,}9^\circ,\ Q \approx 0{,}237`,
  },
];

export default function GeneradoresIEjercicios() {
  return (
    <ExerciseNotebook
      id="me2-ejercicios"
      title="Generadores I"
      level="Máquinas Eléctricas · Tema 2"
      exercises={EXERCISES}
      figures={EXERCISES.map(() => null)}
    />
  );
}
