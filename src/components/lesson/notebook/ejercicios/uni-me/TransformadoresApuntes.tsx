import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { equivalente, paralelo, redABC, trianguloCc, unifilar } from "./trafos-apuntes-figuras";

/**
 * Problemas de Transformadores de los apuntes de la asignatura (`Apuntes/Máquinas eléctricas/Primer parcial/A`):
 * «Problemas clase» A.1 a A.6, «Problemas propuestos» A.1 a A.8 y los problemas extra 1 a 5, 9 y 10. El enunciado es
 * el de los apuntes y la resolución sigue su mismo camino, con la ecuación en símbolos antes de los números. Donde la
 * resolución de los apuntes tiene una errata, se corrige y se avisa en una nota.
 */

const r = String.raw;

export const APUNTES_EXERCISES: ExerciseSpec[] = [
  {
    title: "Ensayos, circuito equivalente y rendimiento máximo",
    level: "reto",
    lesson: 2,
    source: "Problemas de clase; A.1",
    kind: "Ensayos y circuito equivalente",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 21 000/400 V, 100 kVA, dio los siguientes resultados en sus ensayos: vacío, 240 W, 400 V y 9,2 A;
          cortocircuito, 1 480 W, 945 V y 2,7 A. El transformador suministra la corriente nominal secundaria a 365,1 V con factor de potencia 0,8
          inductivo. Calcule:
        </p>
        <p>a) Los parámetros del circuito equivalente.</p>
        <p>b) La tensión de alimentación del transformador.</p>
        <p>c) El rendimiento.</p>
        <p>d) La corriente que circulará, por primario y secundario, si se produce un cortocircuito en bornes de este último.</p>
        <p>e) La corriente para que el rendimiento sea máximo.</p>
        <p>f) El máximo rendimiento que se puede lograr alimentando a 365,1 V una carga de factor de potencia 0,8 inductivo.</p>
      </>
    ),
    steps: [
      {
        part: "a) Parámetros del circuito equivalente",
        tex: r`I_{1n} = \frac{S_n}{\sqrt3\,U_{1n}} = \frac{100\,000}{\sqrt3\cdot 21\,000} \approx 2{,}75\ \text{A},\quad I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{100\,000}{\sqrt3\cdot 400} \approx 144{,}3\ \text{A}`,
        say: "Calculamos las corrientes nominales: el vacío se hizo por baja y el cortocircuito por alta, con la corriente nominal.",
        note: "En el vacío lo que se fija es la tensión; en el cortocircuito, la corriente.",
      },
      {
        tex: r`\cos\varphi_0 = \frac{P_0}{\sqrt3\,U_0\,I_0} = \frac{240}{\sqrt3\cdot 400\cdot 9{,}2} \approx 0{,}0377,\quad I_{Fe} = I_0\cos\varphi_0 \approx 0{,}35\ \text{A},\quad I_\mu = I_0\sin\varphi_0 \approx 9{,}2\ \text{A}`,
        say: "Del vacío separamos la corriente de pérdidas y la magnetizante.",
      },
      {
        tex: r`R_{Fe} = \frac{U_0/\sqrt3}{I_{Fe}} = \frac{230{,}9}{0{,}347} \approx 666\ \Omega,\quad X_\mu = \frac{U_0/\sqrt3}{I_\mu} = \frac{230{,}9}{9{,}19} \approx 25{,}1\ \Omega`,
        say: "Dividimos la tensión de fase entre cada corriente: es la rama de vacío vista desde baja.",
        note: "Desde alta se multiplican por (21 000/400)², unas 2 756 veces: R_Fe de unos 1,84 megaohmios y X_mu de unos 69,2 kiloohmios.",
        fig: { from: 0 },
      },
      {
        tex: r`R_{cc} = \frac{P_{cc}/3}{I_{1n}^2} = \frac{1\,480/3}{2{,}7^2} \approx 67{,}7\ \Omega,\quad Z_{cc} = \frac{U_{cc}/\sqrt3}{I_{1n}} = \frac{545{,}6}{2{,}7} \approx 202\ \Omega,\quad X_{cc} = \sqrt{Z_{cc}^2 - R_{cc}^2} \approx 190{,}4\ \Omega`,
        say: "Del cortocircuito sacamos la rama serie por fase, vista desde alta.",
      },
      {
        tex: r`\varepsilon_{cc} = \frac{U_{cc}}{U_{1n}} = \frac{945}{21\,000} = 4{,}5\,\%,\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{1\,480}{100\,000} = 1{,}48\,\%,\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2} \approx 4{,}25\,\%`,
        say: "Pasamos también a tensiones relativas, que usaremos en la caída.",
      },
      {
        part: "b) Tensión de alimentación",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 1\cdot(1{,}48\cdot 0{,}8 + 4{,}25\cdot 0{,}6) \approx 3{,}7\,\%`,
        say: "Con la corriente nominal, c = 1: calculamos la caída con carga inductiva.",
      },
      {
        tex: r`\Delta u = \frac{U_{20} - U_2}{U_{2n}} \;\Rightarrow\; U_{20} = U_2 + \Delta u\,U_{2n} = 365{,}1 + 0{,}037\cdot 400 \approx 380\ \text{V}`,
        say: "Despejamos la tensión que habría en vacío.",
      },
      {
        tex: r`U_1 = r_t\,U_{20} = \frac{21\,000}{400}\cdot 380 = 19\,950\ \text{V}`,
        say: "La pasamos a alta con la relación de transformación.",
        fig: { from: 3 },
      },
      {
        part: "c) Rendimiento",
        tex: r`\eta = \frac{P_2}{P_2 + P_{Fe} + P_{Cu}} = \frac{\sqrt3\cdot 365{,}1\cdot 144{,}3\cdot 0{,}8}{\sqrt3\cdot 365{,}1\cdot 144{,}3\cdot 0{,}8 + 240 + 1\,480} = \frac{73\,000}{74\,720} \approx 97{,}7\,\%`,
        say: "A plena carga las pérdidas del cobre son las del ensayo de cortocircuito.",
        note: "Tomamos las del hierro del ensayo de vacío aunque la tensión sea algo menor que la nominal.",
      },
      {
        part: "d) Cortocircuito en bornes de baja",
        tex: r`I_{cc} = \frac{I_n}{\varepsilon_{cc}}\,\frac{U_1}{U_{1n}}:\quad I_{1cc} = \frac{2{,}75}{0{,}045}\cdot\frac{19{,}95}{21} \approx 58\ \text{A},\quad I_{2cc} = \frac{144{,}3}{0{,}045}\cdot\frac{19{,}95}{21} \approx 3{,}05\ \text{kA}`,
        say: "El transformador está alimentado a 19,95 kV, no a la nominal: la corriente de corto baja en esa proporción.",
      },
      {
        part: "e) Corriente de rendimiento máximo",
        tex: r`P_{Cu} = P_{Fe} \;\Rightarrow\; c^2 P_{cc} = P_0 \;\Rightarrow\; c_{opt} = \sqrt{\frac{P_0}{P_{cc}}} = \sqrt{\frac{240}{1\,480}} \approx 0{,}40`,
        say: "El rendimiento es máximo cuando las pérdidas del cobre igualan a las del hierro.",
      },
      {
        tex: r`I_2 = c_{opt}\,I_{2n} = 0{,}40\cdot 144{,}3 \approx 58\ \text{A},\quad I_1 = c_{opt}\,I_{1n} \approx 1{,}1\ \text{A}`,
        say: "Multiplicamos el índice de carga por las corrientes nominales.",
      },
      {
        part: "f) Rendimiento máximo",
        tex: r`\eta_{\max} = \frac{\sqrt3\,U_2\,c\,I_{2n}\cos\varphi}{\sqrt3\,U_2\,c\,I_{2n}\cos\varphi + 2P_0} = \frac{\sqrt3\cdot 365{,}1\cdot 0{,}40\cdot 144{,}3\cdot 0{,}8}{\sqrt3\cdot 365{,}1\cdot 0{,}40\cdot 144{,}3\cdot 0{,}8 + 480} \approx 98{,}4\,\%`,
        say: "En ese punto las pérdidas totales son el doble de las de vacío.",
      },
    ],
    answer: "R_Fe = 666 ohmios y X_mu = 25,1 ohmios desde baja; R_cc = 67,7 ohmios y X_cc = 190 ohmios desde alta; 19,95 kV; 97,7 %; 58 A y 3,05 kA; c = 0,4 (58 A); 98,4 %",
    answerTex: r`R_{cc} \approx 67{,}7\ \Omega,\ X_{cc} \approx 190\ \Omega;\ U_1 \approx 19{,}95\ \text{kV};\ \eta \approx 97{,}7\,\%;\ I_{1cc} \approx 58\ \text{A},\ I_{2cc} \approx 3{,}05\ \text{kA};\ c_{opt} \approx 0{,}4;\ \eta_{\max} \approx 98{,}4\,\%`,
  },
  {
    title: "Datos por unidad y ensayos de un 75 MVA",
    level: "medio",
    lesson: 2,
    source: "Problemas extra; 4",
    kind: "Ensayos y circuito equivalente",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 75 MVA, 230/115 kV tiene resistencia y reactancia de cortocircuito iguales a 0,02 p.u. y 0,06 p.u.,
          respectivamente. La resistencia de pérdidas en el hierro es igual a 100 p.u. y la reactancia magnetizante, a 20 p.u. Determínese:
        </p>
        <p>a) La caída de tensión relativa cuando alimenta una carga de 60 MVA con factor de potencia 0,8 inductivo, a 115 kV.</p>
        <p>b) Los valores del ensayo de cortocircuito nominal realizado desde el primario.</p>
        <p>c) Los valores del ensayo de vacío nominal realizado desde el secundario.</p>
      </>
    ),
    steps: [
      {
        part: "a) Caída de tensión",
        tex: r`c = \frac{S_2}{S_{n}} = \frac{60}{75} = 0{,}8`,
        say: "Calculamos el índice de carga.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(0{,}02\cdot 0{,}8 + 0{,}06\cdot 0{,}6) = 4{,}16\,\%`,
        say: "Por unidad, la resistencia y la reactancia son directamente las tensiones relativas.",
      },
      {
        part: "b) Ensayo de cortocircuito desde el primario",
        tex: r`P_{cc} = \varepsilon_{Rcc}\,S_n = 0{,}02\cdot 75 = 1{,}5\ \text{MW}`,
        say: "Las pérdidas del ensayo son la resistencia por unidad por la potencia nominal.",
      },
      {
        tex: r`I_{1n} = \frac{S_n}{\sqrt3\,U_{1n}} = \frac{75\cdot 10^6}{\sqrt3\cdot 230\,000} \approx 188{,}3\ \text{A}`,
        say: "El ensayo nominal se hace con la corriente nominal de alta.",
      },
      {
        tex: r`\varepsilon_{cc} = \sqrt{0{,}02^2 + 0{,}06^2} \approx 0{,}0632,\quad U_{cc} = \varepsilon_{cc}\,U_{1n} = 0{,}0632\cdot 230 \approx 14{,}5\ \text{kV}`,
        say: "La tensión del ensayo es la impedancia por unidad por la tensión nominal de alta.",
        fig: { from: 0 },
      },
      {
        part: "c) Ensayo de vacío desde el secundario",
        tex: r`i_{Fe} = \frac{u}{r_{Fe}} = \frac{1}{100} = 0{,}01,\quad i_\mu = \frac{u}{x_\mu} = \frac{1}{20} = 0{,}05,\quad i_0 = \sqrt{0{,}01^2 + 0{,}05^2} \approx 0{,}051`,
        say: "Con tensión de 1 por unidad, calculamos las dos corrientes de la rama de vacío.",
      },
      {
        tex: r`I_{2n} = \frac{75\cdot 10^6}{\sqrt3\cdot 115\,000} \approx 376{,}5\ \text{A},\quad I_0 = i_0\,I_{2n} = 0{,}051\cdot 376{,}5 \approx 19{,}2\ \text{A}`,
        say: "Pasamos a amperios con la corriente base del secundario.",
        fig: { from: 5 },
      },
      {
        tex: r`P_0 = i_{Fe}\,u\,S_n = 0{,}01\cdot 1\cdot 75 = 0{,}75\ \text{MW},\quad U_0 = U_{2n} = 115\ \text{kV}`,
        say: "Las pérdidas del vacío son las de la resistencia del hierro.",
      },
    ],
    answer: "4,16 %; 14,5 kV, 188,3 A y 1,5 MW; 115 kV, 19,2 A y 0,75 MW",
    answerTex: r`\Delta u = 4{,}16\,\%;\quad U_{cc} \approx 14{,}5\ \text{kV},\ I_{1n} \approx 188{,}3\ \text{A},\ P_{cc} = 1{,}5\ \text{MW};\quad I_0 \approx 19{,}2\ \text{A},\ P_0 = 0{,}75\ \text{MW}`,
  },
  {
    title: "Ensayo no normalizado y carga capacitiva",
    level: "medio",
    lesson: 3,
    source: "Problemas de clase; A.2",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 22 000/420 V, 100 kVA, dio los siguientes resultados en un ensayo de cortocircuito: 827 W, 14 V y 72,2 A.
        </p>
        <p>a) ¿Cuál será la tensión de alimentación necesaria para que el transformador trabaje a un 80 % de su carga nominal, alimentando una carga de factor de potencia 0,8 inductivo, a 400 V?</p>
        <p>b) ¿Cuánto valdrá la tensión en la carga, si el transformador se alimenta a 22 kV?</p>
        <p>c) ¿Y si la carga fuera capacitiva, en vez de inductiva?</p>
      </>
    ),
    steps: [
      {
        part: "Ensayo normalizado",
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{100\,000}{\sqrt3\cdot 420} \approx 137{,}5\ \text{A},\quad \frac{I_{ens}}{I_{2n}} = \frac{72{,}2}{137{,}5} \approx 0{,}525`,
        say: "Vemos que 72,2 A es una corriente de baja y no es la nominal: el ensayo no está normalizado.",
      },
      {
        tex: r`U_{cc} = \frac{U_{ens}}{0{,}525} = \frac{14}{0{,}525} \approx 26{,}65\ \text{V},\quad P_{cc} = \frac{P_{ens}}{0{,}525^2} = \frac{827}{0{,}525^2} \approx 3\,000\ \text{W}`,
        say: "Lo adaptamos al ensayo normalizado: la tensión va con la corriente y la potencia con su cuadrado.",
      },
      {
        tex: r`\varepsilon_{cc} = \frac{U_{cc}}{U_{2n}} = \frac{26{,}65}{420} \approx 6{,}35\,\%,\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = 3\,\%,\quad \varepsilon_{Xcc} = \sqrt{6{,}35^2 - 3^2} \approx 5{,}6\,\%`,
        say: "Calculamos las tensiones relativas, con la tensión nominal del lado del ensayo.",
      },
      {
        part: "a) Tensión de alimentación",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(3\cdot 0{,}8 + 5{,}6\cdot 0{,}6) \approx 4{,}6\,\%`,
        say: "Calculamos la caída al 80 % de carga con carga inductiva.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 400 + 0{,}046\cdot 420 \approx 419{,}3\ \text{V},\quad U_1 = r_t\,U_{20} = \frac{22\,000}{420}\cdot 419{,}3 \approx 21{,}96\ \text{kV}`,
        say: "Sumamos la caída a la tensión de la carga y pasamos a alta.",
        fig: { from: 0 },
      },
      {
        part: "b) Tensión en la carga con 22 kV",
        tex: r`U_{20} = \frac{U_1}{r_t} = 420\ \text{V},\quad U_2 = U_{20} - \Delta u\,U_{2n} = 420 - 0{,}046\cdot 420 \approx 400{,}7\ \text{V}`,
        say: "Con la tensión nominal en alta, en vacío habría 420 V; restamos la misma caída.",
      },
      {
        part: "c) Carga capacitiva",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(3\cdot 0{,}8 - 5{,}6\cdot 0{,}6) \approx -0{,}77\,\%`,
        say: "Con carga capacitiva el término de la reactancia resta y gana: la caída sale negativa.",
      },
      {
        tex: r`U_2 = U_{20} - \Delta u\,U_{2n} = 420 + 0{,}0077\cdot 420 \approx 423{,}2\ \text{V}`,
        say: "La tensión en la carga sube por encima de la de vacío: efecto Ferranti.",
        fig: { from: 5 },
      },
    ],
    answer: "21,96 kV; 400,7 V; 423,2 V con carga capacitiva",
    answerTex: r`U_1 \approx 21{,}96\ \text{kV};\quad U_2 \approx 400{,}7\ \text{V};\quad U_2 \approx 423{,}2\ \text{V (capacitiva)}`,
  },
  {
    title: "Impedancia de cortocircuito desde una medida en carga",
    level: "medio",
    lesson: 3,
    source: "Problemas de clase; A.3",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <p>
        Un transformador trifásico de 10 500/400 V, 200 kVA, tiene unas pérdidas eléctricas y magnéticas nominales iguales, respectivamente, a 2 340 y
        360 W. Cuando la carga absorbe 216,5 A con factor de potencia 0,8 inductivo y el transformador se alimenta a 9 135 V, la tensión secundaria
        vale 338,7 V. Calcule el valor de la impedancia de cortocircuito visto desde el lado de AT.
      </p>
    ),
    steps: [
      {
        tex: r`U_{20} = \frac{U_1}{r_t} = 9\,135\cdot\frac{400}{10\,500} = 348\ \text{V}`,
        say: "Calculamos la tensión que habría en vacío con esa alimentación.",
      },
      {
        tex: r`\Delta u = \frac{U_{20} - U_2}{U_{2n}} = \frac{348 - 338{,}7}{400} \approx 2{,}33\,\%`,
        say: "La diferencia con la tensión medida es la caída interna.",
      },
      {
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{200\,000}{\sqrt3\cdot 400} \approx 288{,}7\ \text{A},\quad c = \frac{I_2}{I_{2n}} = \frac{216{,}5}{288{,}7} = 0{,}75`,
        say: "Calculamos el índice de carga con la corriente de la carga.",
      },
      {
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{2\,340}{200\,000} = 1{,}17\,\%`,
        say: "Las pérdidas eléctricas nominales son las del ensayo de cortocircuito: dan la parte resistiva.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi):\quad 2{,}33 = 0{,}75\,(1{,}17\cdot 0{,}8 + 0{,}6\,\varepsilon_{Xcc}) \;\Rightarrow\; \varepsilon_{Xcc} \approx 3{,}6\,\%`,
        say: "Despejamos la parte reactiva de la fórmula de la caída.",
      },
      {
        tex: r`Z_{b1} = \frac{U_{1n}^2}{S_n} = \frac{10\,500^2}{200\,000} \approx 551{,}3\ \Omega,\quad R_{cc} = \varepsilon_{Rcc}\,Z_{b1} \approx 6{,}45\ \Omega,\quad X_{cc} = \varepsilon_{Xcc}\,Z_{b1} \approx 19{,}9\ \Omega`,
        say: "Multiplicamos cada parte por la impedancia base de alta.",
        note: "En los apuntes sale 19,84 ohmios porque redondean la caída a 2,3 %.",
        fig: { from: 0 },
      },
    ],
    answer: "Z_cc = 6,45 + j19,9 ohmios desde alta",
    answerTex: r`Z_{cc} \approx 6{,}45 + j\,19{,}9\ \Omega`,
  },
  {
    title: "Alimentado por el lado de baja",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; A.1",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          Cuando se realizan los ensayos de un transformador trifásico de 150 MVA, 132/20 kV, conexión Yd, z<sub>cc</sub> = 15 %, los vatímetros dan
          los siguientes resultados: vacío (con tensión nominal), 250 kW; cortocircuito (con corriente nominal), 750 kW.
        </p>
        <p>a) ¿A qué tensión habrá de ser alimentado, por el lado de menor tensión, para que suministre 96 MW y 72 Mvar, a 132 kV?</p>
        <p>b) ¿Cuánto valdrá el rendimiento en ese punto?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión de alimentación por baja",
        tex: r`S = \sqrt{P^2 + Q^2} = \sqrt{96^2 + 72^2} = 120\ \text{MVA},\quad c = \frac{S}{S_n} = \frac{120}{150} = 0{,}8,\quad \cos\varphi = \frac{P}{S} = 0{,}8`,
        say: "Calculamos la potencia aparente de la carga, el índice de carga y el factor de potencia.",
      },
      {
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{0{,}75}{150} = 0{,}5\,\%,\quad \varepsilon_{Xcc} = \sqrt{15^2 - 0{,}5^2} \approx 14{,}99\,\%`,
        say: "Separamos las partes resistiva y reactiva.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(0{,}5\cdot 0{,}8 + 14{,}99\cdot 0{,}6) \approx 7{,}5\,\%`,
        say: "Calculamos la caída de tensión.",
      },
      {
        tex: r`U_{10} = U_1 + \Delta u\,U_{1n} = 132 + 0{,}0752\cdot 132 \approx 141{,}9\ \text{kV}`,
        say: "Ahora la salida es el lado de 132 kV: su tensión de vacío tiene que cubrir la caída.",
      },
      {
        tex: r`U_2 = \frac{U_{10}}{r_t} = 141{,}9\cdot\frac{20}{132} \approx 21{,}5\ \text{kV}`,
        say: "Pasamos al lado de 20 kV, que es por donde se alimenta.",
        fig: { from: 0 },
      },
      {
        part: "b) Rendimiento",
        tex: r`P_{Cu} = c^2 P_{cc} = 0{,}8^2\cdot 750 = 480\ \text{kW}`,
        say: "Calculamos las pérdidas del cobre con el índice de carga.",
      },
      {
        tex: r`\eta = \frac{P}{P + P_0 + P_{Cu}} = \frac{96}{96 + 0{,}25 + 0{,}48} \approx 99{,}25\,\%`,
        say: "Calculamos el rendimiento.",
        fig: { from: 5 },
      },
    ],
    answer: "21,5 kV; 99,25 %",
    answerTex: r`U \approx 21{,}5\ \text{kV};\quad \eta \approx 99{,}25\,\%`,
  },
  {
    title: "Tensiones de cortocircuito desde dos caídas",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; A.2",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          A plena carga, la caída de tensión interna en un transformador trifásico es igual al 6 % cuando el factor de potencia de la carga es 0,8
          inductivo. Con la misma corriente y factor de potencia 0,96 capacitivo, la caída asciende a −0,8 % (efecto Ferranti). El transformador está
          alimentado en todo momento a su tensión nominal. Calcúlese:
        </p>
        <p>a) Las componentes de la tensión de cortocircuito del transformador (r<sub>cc</sub> y x<sub>cc</sub>).</p>
        <p>b) La caída de tensión interna para un índice de carga 0,8 y factor de potencia unitario.</p>
        <p>c) El rendimiento en las condiciones del apartado anterior, sabiendo que, en ese punto, las pérdidas eléctricas son iguales a las magnéticas.</p>
      </>
    ),
    steps: [
      {
        part: "a) Componentes de la tensión de cortocircuito",
        tex: r`c = 1,\ \text{inductiva}:\quad 6 = \varepsilon_{Rcc}\cdot 0{,}8 + \varepsilon_{Xcc}\cdot 0{,}6`,
        say: "Escribimos la caída a plena carga con la primera carga.",
      },
      {
        tex: r`\sin\varphi = \sqrt{1 - 0{,}96^2} = 0{,}28,\ \text{capacitiva}:\quad -0{,}8 = \varepsilon_{Rcc}\cdot 0{,}96 - \varepsilon_{Xcc}\cdot 0{,}28`,
        say: "Escribimos la segunda, con el término de la reactancia restando.",
      },
      {
        tex: r`\varepsilon_{Rcc} = 7{,}5 - 0{,}75\,\varepsilon_{Xcc} \;\Rightarrow\; 7{,}2 - 0{,}72\,\varepsilon_{Xcc} - 0{,}28\,\varepsilon_{Xcc} = -0{,}8 \;\Rightarrow\; \varepsilon_{Xcc} = 8\,\%,\ \varepsilon_{Rcc} = 1{,}5\,\%`,
        say: "Resolvemos el sistema por sustitución.",
        fig: { from: 0 },
      },
      {
        part: "b) Caída con c = 0,8 y factor de potencia 1",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(1{,}5\cdot 1 + 8\cdot 0) = 1{,}2\,\%`,
        say: "Con factor de potencia 1 el seno es cero: solo queda la parte resistiva.",
      },
      {
        part: "c) Rendimiento",
        tex: r`U_2 = U_{2n}\,(1 - \Delta u) = 0{,}988\,U_{2n},\quad P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi = 0{,}988\cdot 0{,}8\,S_n \approx 0{,}7904\,S_n`,
        say: "Escribimos la potencia útil en función de la potencia nominal.",
      },
      {
        tex: r`P_{Cu} = c^2\,\varepsilon_{Rcc}\,S_n = 0{,}8^2\cdot 0{,}015\,S_n = 0{,}0096\,S_n = P_{Fe}`,
        say: "Calculamos las pérdidas del cobre; las del hierro son iguales.",
      },
      {
        tex: r`\eta = \frac{P_2}{P_2 + P_{Fe} + P_{Cu}} = \frac{0{,}7904}{0{,}7904 + 2\cdot 0{,}0096} \approx 97{,}6\,\%`,
        say: "Dividimos: la potencia nominal se va de arriba y de abajo.",
      },
    ],
    answer: "1,5 % y 8 %; 1,2 %; 97,6 %",
    answerTex: r`\varepsilon_{Rcc} = 1{,}5\,\%,\ \varepsilon_{Xcc} = 8\,\%;\quad \Delta u = 1{,}2\,\%;\quad \eta \approx 97{,}6\,\%`,
  },
  {
    title: "Parámetros de un Dy desde la potencia entregada",
    level: "medio",
    lesson: 6,
    source: "Problemas propuestos; A.3",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 20 000/420 V, conexión Dy, 1 000 kVA, tiene unas pérdidas eléctricas nominales iguales a 10 kW. Las pérdidas
          magnéticas nominales valen 4 kW. Cuando cede la mitad de su corriente nominal por el secundario con factor de potencia 0,8 inductivo,
          alimentado a tensión nominal, la potencia que entrega a la carga asciende a 392,4 kW.
        </p>
        <p>a) ¿Cuánto valdrán la resistencia, reactancia e impedancia de cortocircuito del transformador (r<sub>cc</sub>, x<sub>cc</sub> y z<sub>cc</sub>)?</p>
        <p>b) ¿Cuál será el valor del rendimiento en el punto definido?</p>
        <p>c) ¿Qué corriente circulará por cada uno de los devanados primarios, en régimen permanente, si se produce un cortocircuito en bornes del secundario?</p>
      </>
    ),
    steps: [
      {
        part: "a) Componentes de la tensión de cortocircuito",
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{10}{1\,000} = 1\,\%`,
        say: "Las pérdidas eléctricas nominales dan la parte resistiva.",
      },
      {
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} \approx 1\,375\ \text{A},\quad P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi \;\Rightarrow\; U_2 = \frac{392\,400}{\sqrt3\cdot 0{,}5\cdot 1\,375\cdot 0{,}8} \approx 412\ \text{V}`,
        say: "Despejamos la tensión en la carga de la potencia que entrega.",
      },
      {
        tex: r`\Delta u = \frac{U_{20} - U_2}{U_{2n}} = \frac{420 - 412}{420} \approx 1{,}9\,\%`,
        say: "Alimentado a tensión nominal, en vacío habría 420 V: la diferencia es la caída.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi):\quad 1{,}9 = 0{,}5\,(1\cdot 0{,}8 + 0{,}6\,\varepsilon_{Xcc}) \;\Rightarrow\; \varepsilon_{Xcc} = 5\,\%,\quad \varepsilon_{cc} = \sqrt{1^2 + 5^2} \approx 5{,}1\,\%`,
        say: "Despejamos la parte reactiva y completamos el triángulo.",
        fig: { from: 0 },
      },
      {
        part: "b) Rendimiento",
        tex: r`\eta = \frac{P_2}{P_2 + P_0 + c^2 P_{cc}} = \frac{392{,}4}{392{,}4 + 4 + 0{,}5^2\cdot 10} \approx 98{,}4\,\%`,
        say: "Con la mitad de la corriente, las pérdidas del cobre son la cuarta parte de las nominales.",
      },
      {
        part: "c) Corriente por cada devanado primario",
        tex: r`I_{1n} = \frac{S_n}{\sqrt3\,U_{1n}} = \frac{1\,000\,000}{\sqrt3\cdot 20\,000} \approx 28{,}9\ \text{A},\quad I_{1cc} = \frac{I_{1n}}{\varepsilon_{cc}} = \frac{28{,}9}{0{,}051} \approx 566\ \text{A}`,
        say: "Calculamos la corriente de cortocircuito de línea en alta.",
      },
      {
        tex: r`I_{bob} = \frac{I_{1cc}}{\sqrt3} = \frac{566}{\sqrt3} \approx 327\ \text{A}`,
        say: "El primario está en triángulo: cada devanado lleva la de línea entre raíz de tres.",
      },
    ],
    answer: "1 %, 5 % y 5,1 %; 98,4 %; 327 A por devanado",
    answerTex: r`\varepsilon_{Rcc} = 1\,\%,\ \varepsilon_{Xcc} = 5\,\%,\ \varepsilon_{cc} \approx 5{,}1\,\%;\quad \eta \approx 98{,}4\,\%;\quad I_{bob} \approx 327\ \text{A}`,
  },
  {
    title: "Tensión, pérdidas y carga equivalente de un 120 MVA",
    level: "reto",
    lesson: 5,
    source: "Problemas propuestos; A.4",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          Para un transformador trifásico de características nominales 120 MVA, 230/38 kV, z<sub>cc</sub> = 0,5 + j13 %, P<sub>Fe</sub> = 100 kW,
          se pide:
        </p>
        <p>a) Si la tensión en el secundario es igual a 36 kV, ¿cuál será la tensión en el primario, si el transformador trabaja a media carga y el factor de potencia es igual a 0,8, con carácter inductivo?</p>
        <p>b) ¿Cuánto suman las pérdidas eléctricas en las condiciones anteriores?</p>
        <p>c) ¿Cuál es la potencia que se absorbe por el primario?</p>
        <p>d) Si la tensión de alimentación vale 222 kV, ¿con qué carga (I<sub>2</sub> y cos φ) se entregará la misma potencia que en el apartado a), con la misma tensión secundaria (36 kV)?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión en el primario",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}5\,(0{,}5\cdot 0{,}8 + 13\cdot 0{,}6) = 4{,}1\,\%`,
        say: "Calculamos la caída a media carga.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 36 + 0{,}041\cdot 38 \approx 37{,}56\ \text{kV},\quad U_1 = r_t\,U_{20} = 37{,}56\cdot\frac{230}{38} \approx 227{,}3\ \text{kV}`,
        say: "Sumamos la caída y pasamos a alta.",
        fig: { from: 0 },
      },
      {
        part: "b) Pérdidas eléctricas",
        tex: r`P_{Cu} = c^2\,\varepsilon_{Rcc}\,S_n = 0{,}5^2\cdot 0{,}005\cdot 120 = 0{,}15\ \text{MW}`,
        say: "Las pérdidas del cobre nominales son la parte resistiva por la potencia nominal; a media carga, la cuarta parte.",
      },
      {
        part: "c) Potencia absorbida",
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{120\cdot 10^6}{\sqrt3\cdot 38\,000} \approx 1\,823\ \text{A}`,
        say: "Calculamos la corriente nominal de baja.",
      },
      {
        tex: r`P_1 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi + P_{Fe} + P_{Cu} = \sqrt3\cdot 36\cdot 0{,}5\cdot 1{,}823\cdot 0{,}8 + 0{,}1 + 0{,}15 \approx 45{,}72\ \text{MW}`,
        say: "Sumamos la potencia entregada y las pérdidas.",
      },
      {
        part: "d) Carga con 222 kV",
        tex: r`U_{20} = \frac{U_1}{r_t} = 222\cdot\frac{38}{230} \approx 36{,}68\ \text{kV},\quad \Delta u = \frac{U_{20} - U_2}{U_{2n}} = \frac{36{,}68 - 36}{38} \approx 1{,}79\,\%`,
        say: "Con 222 kV en alta, calculamos la caída que deja 36 kV en la carga.",
      },
      {
        tex: r`c\,(0{,}005\cos\varphi + 0{,}13\sin\varphi) = 0{,}0179`,
        say: "La caída nos da una primera ecuación con dos incógnitas: c y el ángulo.",
      },
      {
        tex: r`\sqrt3\cdot 36\cdot c\cdot 1{,}823\cos\varphi + 0{,}1 + 0{,}6\,c^2 = 45{,}72\ \text{MW}`,
        say: "La misma potencia absorbida nos da la segunda.",
      },
      {
        tex: r`\cos\varphi \approx 0{,}957,\quad c \approx 0{,}419 \;\Rightarrow\; I_2 = c\,I_{2n} \approx 763\ \text{A}`,
        say: "Resolvemos tanteando el ángulo: despejamos c de la primera y probamos en la segunda hasta que cuadra.",
        note: "La solución de los apuntes da 762,3 A y 0,95.",
      },
    ],
    answer: "227,3 kV; 150 kW; 45,72 MW; unos 763 A con factor de potencia 0,957",
    answerTex: r`U_1 \approx 227{,}3\ \text{kV};\quad P_{Cu} = 150\ \text{kW};\quad P_1 \approx 45{,}72\ \text{MW};\quad I_2 \approx 763\ \text{A},\ \cos\varphi \approx 0{,}957`,
  },
  {
    title: "Tensión de alimentación y cortocircuito de un 10 MVA",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; A.7",
    kind: "Caída de tensión, alimentación y rendimiento",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 10 000 kVA, 20 000/420 V, con r<sub>cc</sub> = 1 % y x<sub>cc</sub> = 5 %, entrega 5 715 kW a 400 V a una carga
          con factor de potencia 0,8 inductivo.
        </p>
        <p>a) ¿Cuál ha de ser la tensión de alimentación?</p>
        <p>b) ¿Cuánto valdrá el rendimiento, si las pérdidas en el hierro son 20 kW?</p>
        <p>c) ¿Cuál será el valor de la corriente de cortocircuito permanente secundaria?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión de alimentación",
        tex: r`I_2 = \frac{P_2}{\sqrt3\,U_2\cos\varphi} = \frac{5\,715\,000}{\sqrt3\cdot 400\cdot 0{,}8} \approx 10{,}3\ \text{kA},\quad I_{2n} = \frac{10^7}{\sqrt3\cdot 420} \approx 13{,}75\ \text{kA},\quad c \approx 0{,}75`,
        say: "Calculamos la corriente de la carga y el índice de carga.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}75\,(1\cdot 0{,}8 + 5\cdot 0{,}6) = 2{,}85\,\%`,
        say: "Calculamos la caída.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 400 + 0{,}0285\cdot 420 \approx 412\ \text{V},\quad U_1 = r_t\,U_{20} = \frac{20\,000}{420}\cdot 412 \approx 19{,}6\ \text{kV}`,
        say: "Sumamos la caída y pasamos a alta.",
        fig: { from: 0 },
      },
      {
        part: "b) Rendimiento",
        tex: r`P_{cc} = \varepsilon_{Rcc}\,S_n = 0{,}01\cdot 10\,000 = 100\ \text{kW},\quad P_{Cu} = c^2 P_{cc} = 0{,}75^2\cdot 100 \approx 56{,}3\ \text{kW}`,
        say: "Las pérdidas del cobre nominales salen de la parte resistiva.",
      },
      {
        tex: r`\eta = \frac{P_2}{P_2 + P_{Fe} + P_{Cu}} = \frac{5\,715}{5\,715 + 20 + 56{,}3} \approx 98{,}7\,\%`,
        say: "Calculamos el rendimiento.",
      },
      {
        part: "c) Corriente de cortocircuito secundaria",
        tex: r`\varepsilon_{cc} = \sqrt{\varepsilon_{Rcc}^2 + \varepsilon_{Xcc}^2} = \sqrt{1^2 + 5^2} \approx 5{,}1\,\%`,
        say: "Calculamos la tensión de cortocircuito total.",
      },
      {
        tex: r`I_{2cc} = \frac{I_{2n}}{\varepsilon_{cc}}\,\frac{U_1}{U_{1n}} = \frac{13{,}75}{0{,}051}\cdot\frac{19{,}6}{20} \approx 264\ \text{kA}`,
        say: "El transformador sigue alimentado a 19,6 kV: la corriente de corto baja en esa proporción.",
      },
    ],
    answer: "19,6 kV; 98,7 %; 264 kA",
    answerTex: r`U_1 \approx 19{,}6\ \text{kV};\quad \eta \approx 98{,}7\,\%;\quad I_{2cc} \approx 264\ \text{kA}`,
  },
  {
    title: "Tomas en un Dyn11 de 630 kVA",
    level: "medio",
    lesson: 4,
    source: "Problemas de clase; A.6",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <>
        <p>
          Se tiene un transformador trifásico de 630 kVA, 35 000 ± 2,5 % ± 5,0 %/400 V, Dyn11, z<sub>cc</sub> = 6 %, con unas pérdidas magnéticas y
          eléctricas nominales iguales, respectivamente, a 840 W y 6 300 W.
        </p>
        <p>a) ¿En qué toma tendrá que funcionar el transformador para que, alimentado a 35 kV, la tensión secundaria sea lo más cercana posible a 395 V, sabiendo que por el secundario se ceden 438 kW con factor de potencia 0,8 inductivo?</p>
        <p>b) En las mismas condiciones de carga, ¿cuál sería la corriente secundaria, si el transformador se alimenta a 35 kV por su toma −5 %?</p>
        <p>c) ¿Con qué tensión habría que alimentar el transformador, en su toma −5 %, para que la corriente fuera la nominal?</p>
      </>
    ),
    steps: [
      {
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{6\,300}{630\,000} = 1\,\%,\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2} = \sqrt{6^2 - 1^2} \approx 5{,}9\,\%`,
        say: "Separamos la tensión de cortocircuito en su parte resistiva y su parte reactiva.",
      },
      {
        part: "a) Toma para 395 V",
        tex: r`I_2 = \frac{P_2}{\sqrt3\,U_2\cos\varphi} = \frac{438\,000}{\sqrt3\cdot 395\cdot 0{,}8} \approx 800\ \text{A},\quad I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} \approx 909\ \text{A},\quad c = \frac{800}{909} \approx 0{,}88`,
        say: "Calculamos la corriente de la carga y el índice de carga.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}88\,(1\cdot 0{,}8 + 5{,}9\cdot 0{,}6) \approx 3{,}83\,\%`,
        say: "Calculamos la caída de tensión.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 395 + 0{,}0383\cdot 400 \approx 410{,}3\ \text{V}`,
        say: "Calculamos la tensión de vacío que hace falta.",
      },
      {
        tex: r`r_t = \frac{U_1}{U_{20}} = \frac{35\,000}{410{,}3} \approx 85{,}3,\quad \frac{r_t}{r_{tn}} = \frac{85{,}3}{87{,}5} \approx 0{,}975 \;\Rightarrow\; t = -2{,}5\,\%`,
        say: "Comparamos la relación necesaria con la nominal: coincide con una toma.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente con la toma −5 %",
        tex: r`U_{20} = \frac{U_1}{0{,}95\,r_{tn}} = \frac{35\,000}{0{,}95\cdot 87{,}5} \approx 421\ \text{V},\quad \Delta u = \frac{U_{20} - U_2}{U_{2n}} = \frac{421 - 395}{400} = 6{,}5\,\%`,
        say: "Con la toma −5 % sube la tensión de vacío; si la carga sigue a 395 V, la caída tiene que ser mayor.",
      },
      {
        tex: r`c = \frac{\Delta u}{\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi} = \frac{6{,}5}{4{,}35} \approx 1{,}5,\quad I_2 = c\,I_{2n} \approx 1\,360\ \text{A}`,
        say: "Despejamos el índice de carga de la caída.",
        note: "Saldría un 50 % por encima de la nominal: el transformador iría sobrecargado.",
      },
      {
        part: "c) Alimentación para la corriente nominal",
        tex: r`c = 1:\ \Delta u = 1\cdot(1\cdot 0{,}8 + 5{,}9\cdot 0{,}6) = 4{,}35\,\%,\quad U_{20} = U_2 + \Delta u\,U_{2n} = 395 + 0{,}0435\cdot 400 = 412{,}4\ \text{V}`,
        say: "Con la corriente nominal, c = 1: calculamos la caída y la tensión de vacío.",
      },
      {
        tex: r`U_1 = 0{,}95\,r_{tn}\,U_{20} = 0{,}95\cdot 87{,}5\cdot 412{,}4 \approx 34{,}28\ \text{kV}`,
        say: "La pasamos a alta con la relación de la toma −5 %.",
      },
    ],
    answer: "Toma −2,5 %; unos 1 360 A; 34,28 kV",
    answerTex: r`t = -2{,}5\,\%;\quad I_2 \approx 1\,360\ \text{A};\quad U_1 \approx 34{,}28\ \text{kV}`,
  },
  {
    title: "Rendimiento máximo y toma +2,5 %",
    level: "basico",
    lesson: 4,
    source: "Problemas extra; 3",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 500 kVA y 22 000 ± 2,5 %/400 V está alimentado a su tensión nominal. Los ensayos nominales de vacío y
          cortocircuito han dado unas pérdidas iguales a 3,2 y 5 kW. La tensión relativa de cortocircuito es del 6 %.
        </p>
        <p>a) Funcionando a máximo rendimiento en la toma central, alimentando una carga con factor de potencia 0,8 inductivo, ¿cuál es la tensión del secundario?</p>
        <p>b) En las condiciones anteriores, ¿cuál es la potencia activa entregada a la carga?</p>
        <p>c) Si el transformador trabaja a plena carga con el mismo factor de potencia, ¿cuál será la tensión de salida del transformador si se utiliza la toma +2,5 %?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión a máximo rendimiento",
        tex: r`c_{opt} = \sqrt{\frac{P_0}{P_{cc}}} = \sqrt{\frac{3{,}2}{5}} = 0{,}8`,
        say: "El rendimiento es máximo cuando las pérdidas del cobre igualan a las del hierro.",
      },
      {
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{5}{500} = 1\,\%,\quad \varepsilon_{Xcc} = \sqrt{6^2 - 1^2} \approx 5{,}9\,\%`,
        say: "Separamos las tensiones de cortocircuito.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(1\cdot 0{,}8 + 5{,}9\cdot 0{,}6) \approx 3{,}5\,\%,\quad U_2 = U_{2n}\,(1 - \Delta u) \approx 386\ \text{V}`,
        say: "Calculamos la caída y la tensión del secundario.",
        fig: { from: 0 },
      },
      {
        part: "b) Potencia entregada",
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} \approx 721{,}7\ \text{A},\quad P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi = \sqrt3\cdot 386\cdot 0{,}8\cdot 721{,}7\cdot 0{,}8 \approx 309\ \text{kW}`,
        say: "Calculamos la potencia con la tensión real y la corriente de ese punto.",
      },
      {
        part: "c) Plena carga con la toma +2,5 %",
        tex: r`U_{20} = \frac{U_{2n}}{1 + t} = \frac{400}{1{,}025} \approx 390{,}2\ \text{V}`,
        say: "Con la toma +2,5 % hay más espiras en alta: la tensión de vacío baja.",
      },
      {
        tex: r`\Delta u = 1\cdot(1\cdot 0{,}8 + 5{,}9\cdot 0{,}6) \approx 4{,}35\,\%,\quad U_2 = U_{20} - \Delta u\,U_{2n} = 390{,}2 - 17{,}4 \approx 372{,}8\ \text{V}`,
        say: "A plena carga, c = 1: restamos la caída.",
      },
    ],
    answer: "386 V; 309 kW; 372,8 V",
    answerTex: r`U_2 \approx 386\ \text{V};\quad P_2 \approx 309\ \text{kW};\quad U_2 \approx 372{,}8\ \text{V}`,
  },
  {
    title: "Carga que deja 10,75 kV con la toma −7,5 %",
    level: "reto",
    lesson: 4,
    source: "Problemas extra; 5",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <p>
        Un transformador de 2 000 kVA, 35 ± 3 × 2,5 %/10,5 kV, con 40 y 10 kW de pérdidas en los ensayos nominales de cortocircuito y vacío,
        respectivamente, tiene una tensión relativa de cortocircuito igual a 8,2 %. Conectado a 35 kV, ¿cuál será la carga que, con factor de potencia
        0,8 inductivo, hará que en el secundario haya 10,75 kV, si el transformador está en la toma −7,5 %? ¿Cuál es el rendimiento en ese caso y el
        factor de potencia visto desde el primario?
      </p>
    ),
    steps: [
      {
        part: "Carga",
        tex: r`U_{20} = \frac{U_1}{r_t} = \frac{35}{35\cdot 0{,}925/10{,}5} \approx 11{,}35\ \text{kV}`,
        say: "Con la toma −7,5 % calculamos la tensión de vacío.",
      },
      {
        tex: r`\Delta u = \frac{U_{20} - U_2}{U_{2n}} = \frac{11{,}35 - 10{,}75}{10{,}5} \approx 5{,}7\,\%`,
        say: "La diferencia con los 10,75 kV pedidos es la caída que tiene que haber.",
      },
      {
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{40}{2\,000} = 2\,\%,\quad \varepsilon_{Xcc} = \sqrt{8{,}2^2 - 2^2} \approx 7{,}95\,\%`,
        say: "Separamos las tensiones de cortocircuito.",
      },
      {
        tex: r`c = \frac{\Delta u}{\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi} = \frac{5{,}73}{1{,}6 + 4{,}77} \approx 0{,}9`,
        say: "Despejamos el índice de carga de la caída.",
        fig: { from: 0 },
      },
      {
        part: "Rendimiento y factor de potencia",
        tex: r`P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi = \frac{U_2}{U_{2n}}\,c\,S_n\cos\varphi = \frac{10{,}75}{10{,}5}\cdot 0{,}9\cdot 2\,000\cdot 0{,}8 \approx 1\,472\ \text{kW}`,
        say: "Escribimos la potencia útil con la potencia nominal.",
      },
      {
        tex: r`\eta = \frac{P_2}{P_2 + P_0 + c^2 P_{cc}} = \frac{1\,472}{1\,472 + 10 + 0{,}9^2\cdot 40} \approx 97{,}2\,\%`,
        say: "Calculamos el rendimiento.",
      },
      {
        tex: r`Q_2 = P_2\tan\varphi \approx 1\,104\ \text{kvar},\quad Q_{cc} = c^2\,\varepsilon_{Xcc}\,S_n = 0{,}81\cdot 0{,}0795\cdot 2\,000 \approx 129\ \text{kvar}`,
        say: "Para el primario sumamos también la reactiva de la reactancia de dispersión.",
      },
      {
        tex: r`\cos\varphi_1 = \frac{P_1}{\sqrt{P_1^2 + Q_1^2}} = \frac{1\,514}{\sqrt{1\,514^2 + 1\,233^2}} \approx 0{,}78`,
        say: "Calculamos el factor de potencia con lo que entra por el primario.",
        note: "En los apuntes sale 0,77 porque toman c²·P_cc = 36 kW, cuando 0,9²·40 = 32,4 kW.",
      },
    ],
    answer: "c = 0,9; 97,2 %; factor de potencia de unos 0,78 en el primario",
    answerTex: r`c \approx 0{,}9;\quad \eta \approx 97{,}2\,\%;\quad \cos\varphi_1 \approx 0{,}78`,
  },
  {
    title: "Trifásico de 50 MVA conectado a 60 kV",
    level: "reto",
    lesson: 4,
    source: "Problemas extra; 10",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <>
        <p>
          Se tiene un transformador trifásico de 50 MVA, 66 ± 2,5 % ± 5,0 %/22 kV, ε<sub>cc</sub> = 3 + j12 %, que en el ensayo en vacío nominal dio unas
          pérdidas iguales a 844 kW. Se conecta en su toma central a 60 kV, consumiendo 371,8 A para alimentar una carga con factor de potencia 0,8
          inductivo.
        </p>
        <p>a) ¿Cuáles son la tensión en la carga, el rendimiento y la potencia reactiva consumida de la red?</p>
        <p>b) ¿Con qué corriente funcionará con máximo rendimiento?</p>
        <p>c) ¿Qué toma de regulación sería necesaria para que la tensión fuera 19,26 kV con el mismo consumo de corriente?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión, rendimiento y reactiva",
        tex: r`I_{1n} = \frac{S_n}{\sqrt3\,U_{1n}} = \frac{50\cdot 10^6}{\sqrt3\cdot 66\,000} \approx 437{,}4\ \text{A},\quad c = \frac{I_1}{I_{1n}} = \frac{371{,}8}{437{,}4} = 0{,}85`,
        say: "Calculamos el índice de carga con la corriente que toma de la red.",
      },
      {
        tex: r`U_{20} = \frac{U_1}{r_t} = 60\cdot\frac{22}{66} = 20\ \text{kV}`,
        say: "Con 60 kV y la toma central, en vacío habría 20 kV.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}85\,(3\cdot 0{,}8 + 12\cdot 0{,}6) = 8{,}16\,\%,\quad U_2 = U_{20} - \Delta u\,U_{2n} \approx 18{,}2\ \text{kV}`,
        say: "Calculamos la caída y la tensión en la carga.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi = \sqrt3\cdot 18{,}2\cdot 0{,}85\cdot 1{,}312\cdot 0{,}8 \approx 28{,}13\ \text{MW}`,
        say: "Calculamos la potencia entregada, con I_2n de unos 1 312 A.",
      },
      {
        tex: r`\eta = \frac{P_2}{P_2 + P_0 + c^2\,\varepsilon_{Rcc}\,S_n} = \frac{28{,}13}{28{,}13 + 0{,}844 + 0{,}85^2\cdot 1{,}5} \approx 93{,}6\,\%`,
        say: "Las pérdidas del cobre nominales son 0,03·50 = 1,5 MW.",
        note: "En los apuntes se redondea a 93,5 %.",
      },
      {
        tex: r`P_1 \approx 30{,}06\ \text{MW},\quad S_1 = \sqrt3\,U_1\,I_1 = \sqrt3\cdot 60\cdot 0{,}3718 \approx 38{,}64\ \text{MVA},\quad Q_1 = \sqrt{S_1^2 - P_1^2} \approx 24{,}3\ \text{Mvar}`,
        say: "La reactiva de la red sale de la aparente que entra, con la tensión y la corriente de la red.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente de rendimiento máximo",
        tex: r`c_{opt} = \sqrt{\frac{P_0}{P_{cc}}} = \sqrt{\frac{0{,}844}{1{,}5}} = 0{,}75,\quad I_1 = c_{opt}\,I_{1n} = 0{,}75\cdot 437{,}4 \approx 328\ \text{A}`,
        say: "Igualamos las pérdidas del cobre a las del hierro.",
      },
      {
        part: "c) Toma para 19,26 kV",
        tex: r`\Delta u = 0{,}75\,(3\cdot 0{,}8 + 12\cdot 0{,}6) = 7{,}2\,\%,\quad U_{20} = U_2 + \Delta u\,U_{2n} = 19{,}26 + 0{,}072\cdot 22 \approx 20{,}84\ \text{kV}`,
        say: "Con la corriente del apartado b calculamos la caída y la tensión de vacío necesaria.",
        note: "En la resolución de los apuntes se usa 0,075 en lugar de 0,072.",
      },
      {
        tex: r`\frac{r_t}{r_{tn}} = \frac{60/20{,}84}{66/22} \approx 0{,}96 \;\Rightarrow\; t \approx -4\,\%:\ \text{toma}\ -5\,\%`,
        say: "Comparamos con la relación nominal y elegimos la toma más cercana.",
        note: "Con −5 % quedan unos 19,47 kV y con −2,5 %, unos 18,93 kV: la de −5 % se acerca más.",
      },
    ],
    answer: "18,2 kV; 93,6 %; 24,3 Mvar; 328 A; toma −5 %",
    answerTex: r`U_2 \approx 18{,}2\ \text{kV};\ \eta \approx 93{,}6\,\%;\ Q_1 \approx 24{,}3\ \text{Mvar};\quad I_1 \approx 328\ \text{A};\quad t = -5\,\%`,
  },
  {
    title: "Rendimiento, potencia y toma de un Dyn11 de 800 kVA",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 1",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <>
        <p>
          Se tiene un transformador trifásico de 800 kVA, 22000 ± 2,5 % ± 5,0 %/420 V, z<sub>cc</sub> = 5 %, Dyn11, cuyas pérdidas eléctricas nominales
          ascienden a 8 kW. Este transformador alimenta una carga cuyo factor de potencia es 0,86 inductivo.
        </p>
        <p>a) ¿Cuánto valdrá el rendimiento del transformador si cede 542,3 kW a la carga a una tensión de 408,6 V, sabiendo que las pérdidas magnéticas ascienden a 2 kW?</p>
        <p>b) ¿Qué potencia cederá por el secundario si se alimenta a 22 kV por su toma nominal y la tensión secundaria vale 407,3 V?</p>
        <p>c) ¿En qué toma tendrá que funcionar el transformador para que, alimentado a 21 kV, ceda 825 A a 411,5 V?</p>
      </>
    ),
    steps: [
      {
        part: "a) Rendimiento",
        tex: r`I_{2n} = \frac{800\cdot 10^3}{\sqrt3\cdot 420} \approx 1\,100\ \text{A},\quad I_2 = \frac{P_2}{\sqrt3\,U_2\cos\varphi} = \frac{542\,300}{\sqrt3\cdot 408{,}6\cdot 0{,}86} \approx 891\ \text{A},\quad c \approx 0{,}81`,
        say: "Calculamos el índice de carga con la corriente que cede.",
      },
      {
        tex: r`\eta = \frac{P_2}{P_2 + P_0 + c^2\,P_{cc}} = \frac{542{,}3}{542{,}3 + 2 + 0{,}81^2\cdot 8} \approx 98{,}7\,\%`,
        say: "Sumamos las pérdidas del hierro y las del cobre a ese índice de carga.",
        fig: { from: 0 },
      },
      {
        part: "b) Potencia con la toma nominal",
        tex: r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = 1\,\%,\quad \varepsilon_{Xcc} = \sqrt{5^2 - 1^2} \approx 4{,}9\,\%`,
        say: "Separamos la tensión de cortocircuito en sus dos componentes.",
      },
      {
        tex: r`\Delta u = \frac{420 - 407{,}3}{420} \approx 3{,}02\,\% = c\,(1\cdot 0{,}86 + 4{,}9\cdot 0{,}51) \;\Rightarrow\; c \approx 0{,}90`,
        say: "Con 22 kV y la toma nominal, en vacío habría 420 V: de la caída sacamos el índice de carga.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi = \sqrt3\cdot 407{,}3\cdot 0{,}90\cdot 1\,100\cdot 0{,}86 \approx 600\ \text{kW}`,
        say: "Con el índice de carga calculamos la potencia que cede.",
        note: "Los apuntes redondean el índice de carga a 0,89 y dan 594 kW.",
        fig: { from: 2 },
      },
      {
        part: "c) Toma para 21 kV",
        tex: r`c = \frac{825}{1\,100} = 0{,}75,\quad \Delta u = 0{,}75\,(0{,}86 + 4{,}9\cdot 0{,}51) \approx 2{,}52\,\%,\quad U_{20} = 411{,}5 + 0{,}0252\cdot 420 \approx 422{,}1\ \text{V}`,
        say: "Con la nueva corriente calculamos la caída y la tensión de vacío que hace falta.",
      },
      {
        tex: r`r_t = \frac{21\,000}{422{,}1} \approx 49{,}75,\quad \frac{r_t}{r_{tn}} = \frac{49{,}75}{22\,000/420} \approx 0{,}95 \;\Rightarrow\; \text{toma}\ -5\,\%`,
        say: "Comparamos con la relación nominal: sale justo la toma de menos cinco por ciento.",
        fig: { from: 5 },
      },
    ],
    answer: "98,7 %; unos 600 kW; toma −5 %",
    answerTex: r`\eta \approx 98{,}7\,\%;\quad P_2 \approx 600\ \text{kW};\quad \text{toma}\ -5\,\%`,
  },
  {
    title: "Carga capacitiva y toma de un Dyn11 de 1000 kVA",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 2",
    kind: "Tomas de regulación",
    datos: true,
    statement: (
      <>
        <p>
          Se tiene un transformador trifásico de 1000 kVA, 22000 ± 2,5 % ± 5,0 %/420 V, z<sub>cc</sub> = 6 %, Dyn11, cuyas pérdidas eléctricas y
          magnéticas nominales ascienden, respectivamente, a 10 y 1,7 kW.
        </p>
        <p>a) ¿A qué tensión habrá de ser alimentado para que ceda el 80 % de su corriente nominal secundaria a 420 V a una carga con factor de potencia 0,8 capacitivo, si la toma es la nominal?</p>
        <p>b) ¿En qué toma tendrá que funcionar el transformador para que, alimentado a 21,35 kV, ceda 500 kVA a 420 V a una carga con factor de potencia 0,8 inductivo?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión con carga capacitiva",
        tex: r`\varepsilon_{Rcc} = \frac{10}{1\,000} = 1\,\%,\quad \varepsilon_{Xcc} = \sqrt{6^2 - 1^2} \approx 5{,}92\,\%`,
        say: "Separamos la tensión de cortocircuito en sus dos componentes.",
        note: "En la resolución de los apuntes aparece z_cc = 5 %, pero las cuentas usan el 6 % del enunciado.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(1\cdot 0{,}8 - 5{,}92\cdot 0{,}6) \approx -2{,}2\,\%`,
        say: "Con carga capacitiva la parte de la reactancia resta: la caída sale negativa.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 420 - 0{,}022\cdot 420 \approx 410{,}8\ \text{V},\quad U_1 = U_{20}\,r_t = 410{,}8\cdot\frac{22\,000}{420} \approx 21{,}52\ \text{kV}`,
        say: "La tensión de vacío queda por debajo de la de la carga; con la toma nominal pasamos al primario.",
        fig: { from: 0 },
      },
      {
        part: "b) Toma para 21,35 kV",
        tex: r`c = \frac{500}{1\,000} = 0{,}5,\quad \Delta u = 0{,}5\,(0{,}8 + 5{,}92\cdot 0{,}6) \approx 2{,}17\,\%,\quad U_{20} = 420 + 0{,}0217\cdot 420 \approx 429{,}1\ \text{V}`,
        say: "Ahora la carga es inductiva: calculamos la caída y la tensión de vacío necesaria.",
      },
      {
        tex: r`r_t = \frac{21\,350}{429{,}1} \approx 49{,}75 = \frac{22\,000\,(1 + t)}{420} \;\Rightarrow\; 1 + t \approx 0{,}95 \;\Rightarrow\; \text{toma}\ -5\,\%`,
        say: "Despejamos la toma de la relación de transformación.",
        fig: { from: 3 },
      },
    ],
    answer: "21,52 kV; toma −5 %",
    answerTex: r`U_1 \approx 21{,}52\ \text{kV};\quad \text{toma}\ -5\,\%`,
  },
  {
    title: "Pérdidas y potencias de un 630 kVA desde el rendimiento",
    level: "medio",
    lesson: 5,
    source: "Problemas propuestos; A.5",
    kind: "Balance de potencias activa y reactiva",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador de 22 000/420 V, 630 kVA, cuyas pérdidas en un ensayo de cortocircuito normalizado son 6,5 kW, entrega 461 kW a 400 V por su
          secundario a una carga con factor de potencia 0,85 inductivo, cuando es alimentado a su tensión nominal, siendo el rendimiento igual a 98,6
          %. Calcúlense:
        </p>
        <p>a) Las pérdidas en el cobre.</p>
        <p>b) Las potencias activa y reactiva consumidas por el transformador.</p>
        <p>c) Las pérdidas en el hierro.</p>
        <p>d) El factor de potencia visto desde el lado primario.</p>
      </>
    ),
    steps: [
      {
        part: "a) Pérdidas en el cobre",
        tex: r`I_2 = \frac{P_2}{\sqrt3\,U_2\cos\varphi} = \frac{461\,000}{\sqrt3\cdot 400\cdot 0{,}85} \approx 782{,}8\ \text{A},\quad I_{2n} = \frac{630\,000}{\sqrt3\cdot 420} \approx 866\ \text{A}`,
        say: "Calculamos la corriente de la carga y la nominal.",
      },
      {
        tex: r`c = \frac{I_2}{I_{2n}} \approx 0{,}904,\quad P_{Cu} = c^2 P_{cc} = 0{,}904^2\cdot 6{,}5 \approx 5{,}31\ \text{kW}`,
        say: "Con el índice de carga escalamos las pérdidas del ensayo.",
      },
      {
        part: "b) Potencias que toma de la red",
        tex: r`P_1 = \frac{P_2}{\eta} = \frac{461}{0{,}986} \approx 467{,}5\ \text{kW}`,
        say: "La activa absorbida es la entregada entre el rendimiento.",
      },
      {
        tex: r`S_1 \approx c\,S_n = 0{,}904\cdot 630 \approx 570\ \text{kVA},\quad Q_1 = \sqrt{S_1^2 - P_1^2} = \sqrt{570^2 - 467{,}5^2} \approx 326\ \text{kvar}`,
        say: "Con tensión nominal y corriente c·I_1n, la aparente que entra es c·S_n.",
        note: "Son la activa y la reactiva que toma de la red: las de la carga más las del propio transformador.",
        fig: { from: 0 },
      },
      {
        part: "c) Pérdidas en el hierro",
        tex: r`P_{Fe} = P_1 - P_2 - P_{Cu} = 467{,}5 - 461 - 5{,}31 \approx 1{,}2\ \text{kW}`,
        say: "Lo que falta para cuadrar el balance son las pérdidas del hierro.",
      },
      {
        part: "d) Factor de potencia en el primario",
        tex: r`\cos\varphi_1 = \frac{P_1}{S_1} = \frac{467{,}5}{570} \approx 0{,}82`,
        say: "Dividimos la activa entre la aparente que entra.",
      },
    ],
    answer: "5,31 kW; 467,5 kW y 326 kvar; 1,2 kW; 0,82",
    answerTex: r`P_{Cu} \approx 5{,}31\ \text{kW};\quad P_1 \approx 467{,}5\ \text{kW},\ Q_1 \approx 326\ \text{kvar};\quad P_{Fe} \approx 1{,}2\ \text{kW};\quad \cos\varphi_1 \approx 0{,}82`,
  },
  {
    title: "Transformador que alimenta un motor de 200 kW",
    level: "basico",
    lesson: 5,
    source: "Problemas propuestos; A.6",
    kind: "Balance de potencias activa y reactiva",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico con características nominales 300 kVA, 20 000/420 V, z<sub>cc</sub> = 5 %, conectado a 21 kV, alimenta un motor de
          inducción trifásico que arrastra una carga de 200 kW, con un rendimiento del 96 %. En ese punto de funcionamiento, el rendimiento del
          transformador es de 98,5 % y el factor de potencia, visto desde el lado de media tensión, es 0,8.
        </p>
        <p>a) ¿Qué corriente consume el transformador de la red de media tensión?</p>
        <p>b) ¿Qué corriente consume el motor del secundario del transformador?</p>
        <p>c) ¿Qué potencia reactiva se está consumiendo/entregando de/a la red de media tensión?</p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente de la red de media tensión",
        tex: r`P_2 = \frac{P_u}{\eta_{motor}} = \frac{200}{0{,}96} \approx 208{,}3\ \text{kW}`,
        say: "Lo que toma el motor del transformador es su potencia útil entre su rendimiento.",
      },
      {
        tex: r`P_1 = \frac{P_2}{\eta_{trafo}} = \frac{208{,}3}{0{,}985} \approx 211{,}5\ \text{kW}`,
        say: "Lo que toma el transformador de la red, entre el rendimiento del transformador.",
      },
      {
        tex: r`I_1 = \frac{P_1}{\sqrt3\,U_1\cos\varphi_1} = \frac{211\,500}{\sqrt3\cdot 21\,000\cdot 0{,}8} \approx 7{,}3\ \text{A}`,
        say: "Despejamos la corriente con la tensión real de la red, 21 kV.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente del motor",
        tex: r`I_2 = r_t\,I_1 = \frac{20\,000}{420}\cdot 7{,}27 \approx 346\ \text{A}`,
        say: "Pasamos la corriente a baja con la relación de transformación.",
        note: "Despreciamos la corriente de vacío: las corrientes van en la relación nominal.",
        fig: { from: 3 },
      },
      {
        part: "c) Potencia reactiva",
        tex: r`Q_1 = \sqrt3\,U_1\,I_1\sin\varphi_1 = \sqrt3\cdot 21\,000\cdot 7{,}27\cdot 0{,}6 \approx 159\ \text{kvar}`,
        say: "Con factor de potencia inductivo, la reactiva se consume de la red.",
      },
    ],
    answer: "7,3 A; 346 A; unos 160 kvar consumidos de la red",
    answerTex: r`I_1 \approx 7{,}3\ \text{A};\quad I_2 \approx 346\ \text{A};\quad Q_1 \approx 159\ \text{kvar}`,
  },
  {
    title: "Potencias cedidas y absorbidas con dos tomas",
    level: "medio",
    lesson: 5,
    source: "Problemas extra; 2",
    kind: "Balance de potencias activa y reactiva",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 20 000 ± 2,5 % ± 5 %/420 V, 800 kVA, ε<sub>cc</sub> = 1 + j6 %, tiene unas pérdidas magnéticas despreciables.
        </p>
        <p>a) Alimentado a su tensión nominal en la toma central, ¿qué potencias (activa y reactiva) cederá a la carga, si esta tiene un factor de potencia 0,8 inductivo y absorbe una corriente igual a la nominal del secundario?</p>
        <p>b) En las mismas condiciones anteriores, ¿cuáles serán las potencias (activa y reactiva) absorbidas en el primario?</p>
        <p>c) Repítase el apartado a, pero suponiendo que el transformador se alimenta a 20 kV por la toma +2,5 %.</p>
      </>
    ),
    steps: [
      {
        part: "a) Potencias cedidas a la carga",
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{800\,000}{\sqrt3\cdot 420} \approx 1\,100\ \text{A},\quad c = 1`,
        say: "La carga toma la corriente nominal: c = 1.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 1\cdot(1\cdot 0{,}8 + 6\cdot 0{,}6) = 4{,}4\,\%,\quad U_2 = U_{20} - \Delta u\,U_{2n} = 420 - 0{,}044\cdot 420 \approx 401{,}5\ \text{V}`,
        say: "Con tensión nominal y toma central, en vacío hay 420 V; restamos la caída.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi = \sqrt3\cdot 401{,}5\cdot 1\,100\cdot 0{,}8 \approx 612\ \text{kW},\quad Q_2 = \sqrt3\,U_2\,I_2\sin\varphi \approx 459\ \text{kvar}`,
        say: "Calculamos la activa y la reactiva de la carga.",
        fig: { from: 0 },
      },
      {
        part: "b) Potencias absorbidas en el primario",
        tex: r`P_1 = P_2 + P_0 + c^2 P_{cc} = 612 + 0 + 1^2\cdot 8 = 620\ \text{kW}`,
        say: "Las pérdidas magnéticas son despreciables: solo sumamos las del cobre, 0,01·800 = 8 kW.",
      },
      {
        tex: r`S_1 = \sqrt3\,U_{1n}\,I_{1n} = S_n = 800\ \text{kVA},\quad Q_1 = \sqrt{S_1^2 - P_1^2} = \sqrt{800^2 - 620^2} \approx 506\ \text{kvar}`,
        say: "En el primario hay tensión y corriente nominales: la aparente es la nominal.",
        note: "Lo comprobamos sumando reactivas: 459 + 0,06·800 = 507 kvar.",
      },
      {
        part: "c) Toma +2,5 %",
        tex: r`U_{20} = \frac{U_1}{r_t} = \frac{20\,000}{20\,000\cdot 1{,}025/420} \approx 409{,}8\ \text{V},\quad U_2 = U_{20} - \Delta u\,U_{2n} = 409{,}8 - 0{,}044\cdot 420 \approx 391{,}3\ \text{V}`,
        say: "Con más espiras en alta baja la tensión de vacío; la caída es la misma.",
      },
      {
        tex: r`P_2 = \sqrt3\cdot 391{,}3\cdot 1\,100\cdot 0{,}8 \approx 596\ \text{kW},\quad Q_2 = P_2\,\frac{\sin\varphi}{\cos\varphi} \approx 447\ \text{kvar}`,
        say: "Recalculamos las potencias con la nueva tensión.",
      },
    ],
    answer: "612 kW y 459 kvar; 620 kW y 506 kvar; 596 kW y 447 kvar",
    answerTex: r`P_2 \approx 612\ \text{kW},\ Q_2 \approx 459\ \text{kvar};\quad P_1 = 620\ \text{kW},\ Q_1 \approx 506\ \text{kvar};\quad P_2 \approx 596\ \text{kW},\ Q_2 \approx 447\ \text{kvar}`,
  },
  {
    title: "Pérdidas, reactiva y otra toma de un 1 600 kVA",
    level: "reto",
    lesson: 5,
    source: "Problemas extra; 9",
    kind: "Balance de potencias activa y reactiva",
    datos: true,
    statement: (
      <p>
        Un transformador trifásico 20 000 ± 2,5 % ± 5,0 %/400 V, ε<sub>cc</sub> = 1 + j7 %, trabaja al 85 % de carga en su toma nominal, cediendo 1
        963 A a una carga con factor de potencia 0,8 inductivo. Las pérdidas en el hierro se pueden considerar constantes e iguales a 11,56 kW. El
        rendimiento es igual al 97,66 %. Si la tensión a la que está conectado es 18,5 kV, calcúlense (a) las pérdidas totales, (b) la potencia
        reactiva consumida por el transformador, y (c) el factor de potencia en el primario. Conectado a 20 kV en la toma −5,0 %, (d) ¿cuál será la
        tensión del secundario si la corriente cedida a la carga con el mismo factor de potencia fuera 1 155 A?, y (e) ¿qué potencia aparente se
        consumirá por el primario?
      </p>
    ),
    steps: [
      {
        part: "a) Pérdidas totales",
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}85\,(1\cdot 0{,}8 + 7\cdot 0{,}6) = 4{,}25\,\%`,
        say: "Calculamos la caída al 85 % de carga.",
      },
      {
        tex: r`U_{20} = \frac{U_1}{r_t} = 18\,500\cdot\frac{400}{20\,000} = 370\ \text{V},\quad U_2 = U_{20} - \Delta u\,U_{2n} = 370 - 17 = 353\ \text{V}`,
        say: "Con 18,5 kV en alta calculamos la tensión en la carga.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi \approx 960\ \text{kW},\quad P_{perd} = \frac{P_2}{\eta} - P_2 = \frac{960}{0{,}9766} - 960 \approx 23\ \text{kW}`,
        say: "Las pérdidas son lo que entra menos lo que sale.",
        fig: { from: 0 },
      },
      {
        part: "b) Reactiva del transformador",
        tex: r`I_{2n} = \frac{I_2}{c} = \frac{1\,963}{0{,}85} \approx 2\,309\ \text{A},\quad S_n = \sqrt3\,U_{2n}\,I_{2n} = \sqrt3\cdot 400\cdot 2\,309 \approx 1\,600\ \text{kVA}`,
        say: "Sacamos la potencia nominal, que el enunciado no da.",
      },
      {
        tex: r`Q_{cc} = c^2\,\varepsilon_{Xcc}\,S_n = 0{,}85^2\cdot 0{,}07\cdot 1\,600 \approx 81\ \text{kvar}`,
        say: "La reactiva que consume es la de su reactancia de dispersión.",
        note: "La de magnetización no se puede calcular con estos datos y la despreciamos. En los apuntes se toma Q_1 = P_1·tg de la carga, lo que supone que el transformador no consume reactiva.",
      },
      {
        part: "c) Factor de potencia en el primario",
        tex: r`P_1 = 960 + 23 = 983\ \text{kW},\quad Q_1 = Q_2 + Q_{cc} = 960\cdot 0{,}75 + 81 \approx 801\ \text{kvar}`,
        say: "Sumamos activas y reactivas por separado.",
      },
      {
        tex: r`\cos\varphi_1 = \frac{P_1}{\sqrt{P_1^2 + Q_1^2}} = \frac{983}{\sqrt{983^2 + 801^2}} \approx 0{,}775`,
        say: "Calculamos el factor de potencia de lo que entra.",
      },
      {
        part: "d) Tensión con la toma −5 %",
        tex: r`U_{20} = \frac{U_1}{r_t} = \frac{20\,000}{0{,}95\cdot 20\,000/400} \approx 421{,}1\ \text{V},\quad c = \frac{1\,155}{2\,309} = 0{,}5`,
        say: "Calculamos la tensión de vacío con la nueva toma y el nuevo índice de carga.",
      },
      {
        tex: r`\Delta u = 0{,}5\,(1\cdot 0{,}8 + 7\cdot 0{,}6) = 2{,}5\,\%,\quad U_2 = U_{20} - \Delta u\,U_{2n} = 421{,}1 - 10 \approx 411{,}1\ \text{V}`,
        say: "Restamos la caída.",
      },
      {
        part: "e) Aparente del primario",
        tex: r`P_{cc} = \frac{P_{perd} - P_{Fe}}{0{,}85^2} \approx 15{,}8\ \text{kW},\quad P_1 = \sqrt3\cdot 411{,}1\cdot 1\,155\cdot 0{,}8 + 11{,}56 + 0{,}5^2\cdot 15{,}8 \approx 673\ \text{kW}`,
        say: "Sacamos las pérdidas del cobre nominales del apartado a y sumamos todas las pérdidas.",
      },
      {
        tex: r`Q_1 = Q_2 + c^2\,\varepsilon_{Xcc}\,S_n \approx 493 + 28 = 521\ \text{kvar},\quad S_1 = \sqrt{P_1^2 + Q_1^2} \approx 852\ \text{kVA}`,
        say: "Sumamos las reactivas y calculamos la aparente.",
        note: "En los apuntes sale 842,5 (escrito «MVA», pero son kVA) porque no suman las pérdidas del hierro.",
      },
    ],
    answer: "23 kW; 81 kvar; 0,775; 411,1 V; unos 852 kVA",
    answerTex: r`P_{perd} \approx 23\ \text{kW};\quad Q_{cc} \approx 81\ \text{kvar};\quad \cos\varphi_1 \approx 0{,}775;\quad U_2 \approx 411{,}1\ \text{V};\quad S_1 \approx 852\ \text{kVA}`,
  },
  {
    title: "Reparto entre transformadores de 1 y 0,8 MVA",
    level: "basico",
    lesson: 7,
    source: "Problemas de clase; A.4",
    kind: "Transformadores en paralelo",
    datos: true,
    statement: (
      <>
        <p>
          Dos transformadores de 22 000/400 V y potencias nominales 1 MVA y 0,8 MVA se conectan en paralelo para suministrar potencia a una carga
          de 1,44 MVA con factor de potencia 0,8 inductivo.
        </p>
        <p>a) Si ambos transformadores tienen la misma impedancia de cortocircuito, ¿qué potencia cederá cada uno?</p>
        <p>b) ¿Y si las impedancias valen 5,5 % y 4,5 %?</p>
        <p>c) En este último caso, ¿cuál es la máxima potencia que pueden suministrar?</p>
      </>
    ),
    steps: [
      {
        part: "a) Misma impedancia de cortocircuito",
        tex: r`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB},\quad \varepsilon_{ccA} = \varepsilon_{ccB} \;\Rightarrow\; c_A = c_B = c`,
        say: "En paralelo los dos tienen la misma caída: con la misma impedancia, van igual de cargados.",
      },
      {
        tex: r`S_L = c\,S_{nA} + c\,S_{nB}:\quad 1{,}44 = c\cdot 1 + c\cdot 0{,}8 \;\Rightarrow\; c = 0{,}8`,
        say: "Las dos potencias suman la de la carga.",
      },
      {
        tex: r`S_A = c\,S_{nA} = 0{,}8\ \text{MVA},\quad S_B = c\,S_{nB} = 0{,}64\ \text{MVA}`,
        say: "Cada uno da el 80 % de su potencia nominal.",
      },
      {
        part: "b) Impedancias de 5,5 % y 4,5 %",
        tex: r`5{,}5\,c_A = 4{,}5\,c_B \;\Rightarrow\; c_B = \frac{5{,}5}{4{,}5}\,c_A \approx 1{,}222\,c_A`,
        say: "Igualamos las caídas: el de menor impedancia va más cargado.",
      },
      {
        tex: r`1{,}44 = c_A\cdot 1 + 1{,}222\,c_A\cdot 0{,}8 \;\Rightarrow\; c_A \approx 0{,}728,\quad c_B \approx 0{,}89`,
        say: "Sustituimos en la suma de potencias.",
      },
      {
        tex: r`S_A = c_A\,S_{nA} \approx 0{,}728\ \text{MVA},\quad S_B = c_B\,S_{nB} \approx 0{,}712\ \text{MVA}`,
        say: "Pasamos los índices de carga a potencias.",
        fig: { from: 0 },
      },
      {
        part: "c) Potencia máxima",
        tex: r`c_B = 1 \;\Rightarrow\; c_A = \frac{4{,}5}{5{,}5} \approx 0{,}818`,
        say: "B, con menor impedancia, llega antes a plena carga: ahí está el límite.",
      },
      {
        tex: r`S_{\max} = c_A\,S_{nA} + S_{nB} = 818 + 800 \approx 1\,618\ \text{kVA}`,
        say: "Sumamos lo que da cada uno en ese punto.",
        note: "En los apuntes se redondea a 820 + 800 = 1 620 kVA. Con impedancias iguales se llegaría a 1 800 kVA.",
        fig: { from: 6 },
      },
    ],
    answer: "0,8 y 0,64 MVA; 0,728 y 0,712 MVA; como mucho unos 1 618 kVA",
    answerTex: r`S_A = 0{,}8,\ S_B = 0{,}64\ \text{MVA};\quad S_A \approx 0{,}728,\ S_B \approx 0{,}712\ \text{MVA};\quad S_{\max} \approx 1\,618\ \text{kVA}`,
  },
  {
    title: "Red con transformador de tomas y dos en paralelo",
    level: "reto",
    lesson: 8,
    source: "Problemas de clase; A.5",
    kind: "Transformadores en paralelo",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador A de 6 MVA, 66 ± 2,5 % ± 5,0 %/22 kV, z<sub>cc</sub> = 2 + j9 %, conectado a una red de 66 kV, suministra potencia, a
          través de una línea de impedancia 0,3 + j0,1 Ω, a dos transformadores, B y C, de distribución que se encuentran en paralelo. Ambos tienen
          los mismos valores nominales de potencias y tensiones, 2 MVA y 22/0,4 kV, pero difieren en su impedancia: 1 + j5 % el B, y 1,6 + j8 % el C.
          La carga en el secundario de B y C es 3,5 MVA con factor de potencia 0,8 inductivo.
        </p>
        <p>a) ¿Cuál será la tensión de la red si la tensión en la carga es 390 V y el transformador A funciona en su toma nominal?</p>
        <p>b) Cuando la tensión de la red es 66 kV, ¿en qué toma debe funcionar A para que la tensión en la carga se aproxime lo más posible a 390 V?</p>
        <p>c) ¿Cómo se reparten la carga B y C?</p>
      </>
    ),
    steps: [
      {
        part: "Esquema por unidad",
        tex: r`S_b = 6\ \text{MVA};\quad U_b = 66;\ 22;\ 0{,}4\ \text{kV}`,
        say: "Elegimos como base la potencia de A y la tensión nominal de cada zona.",
      },
      {
        tex: r`z_L = \frac{Z_L}{Z_b} = \frac{0{,}3 + j\,0{,}1}{22^2/6} = \frac{0{,}3 + j\,0{,}1}{80{,}67} \approx 0{,}372 + j\,0{,}124\,\%`,
        say: "La línea está en la zona de 22 kV: la dividimos por su impedancia base.",
      },
      {
        tex: r`z^{(6)} = z^{(2)}\,\frac{S_b}{S_n}:\quad z_B = (1 + j\,5)\cdot 3 = 3 + j\,15\,\%,\quad z_C = (1{,}6 + j\,8)\cdot 3 = 4{,}8 + j\,24\,\%`,
        say: "Pasamos B y C de su base de 2 MVA a la de 6 MVA.",
      },
      {
        tex: r`z_B \parallel z_C = \frac{z_B\,z_C}{z_B + z_C} \approx 1{,}85 + j\,9{,}23\,\%`,
        say: "Calculamos el paralelo de B y C.",
        note: "z_C es 1,6 veces z_B con el mismo ángulo, así que el paralelo es z_B·1,6/2,6.",
      },
      {
        tex: r`z_T = z_A + z_L + z_B \parallel z_C = (2 + j\,9) + (0{,}372 + j\,0{,}124) + (1{,}85 + j\,9{,}23) \approx 4{,}22 + j\,18{,}35\,\%`,
        say: "Todo queda en serie entre la red y la carga: sumamos.",
        fig: { from: 0 },
      },
      {
        part: "a) Tensión de la red con la toma nominal",
        tex: r`\Delta u = c\,(\varepsilon_{R}\cos\varphi + \varepsilon_{X}\sin\varphi) = \frac{3{,}5}{6}\,(4{,}22\cdot 0{,}8 + 18{,}35\cdot 0{,}6) \approx 8{,}4\,\%`,
        say: "Calculamos la caída de todo el conjunto, con el índice de carga en la base de 6 MVA.",
      },
      {
        tex: r`U_{20} = U_2 + \Delta u\,U_{2n} = 390 + 0{,}084\cdot 400 \approx 423{,}6\ \text{V},\quad U_1 = r_t\,U_{20} = \frac{66\,000}{400}\cdot 423{,}6 \approx 70\ \text{kV}`,
        say: "Sumamos la caída y pasamos a la red con la relación total, 66 000/400.",
      },
      {
        part: "b) Toma de A con la red a 66 kV",
        tex: r`r_t = \frac{U_1}{U_{20}} = \frac{66\,000}{423{,}6} \approx 155{,}8,\quad \frac{r_t}{r_{tn}} = \frac{155{,}8}{165} \approx 0{,}944`,
        say: "Calculamos la relación que haría falta y la comparamos con la nominal.",
      },
      {
        tex: r`\text{tomas}:\ 0{,}95;\ 0{,}975;\ 1;\ 1{,}025;\ 1{,}05 \;\Rightarrow\; t = -5\,\%`,
        say: "Elegimos la toma más cercana a 0,944.",
        note: "Con ella, U_20 = 66 000/(165·0,95), unos 421,1 V, y la carga recibe unos 387,5 V.",
      },
      {
        part: "c) Reparto entre B y C",
        tex: r`c_B\,|z_B| = c_C\,|z_C|:\quad c_B\sqrt{1^2 + 5^2} = c_C\sqrt{1{,}6^2 + 8^2} \;\Rightarrow\; c_B = 1{,}6\,c_C`,
        say: "Igualamos las caídas de B y C, cada uno en su base.",
      },
      {
        tex: r`S_L = c_B\,S_{nB} + c_C\,S_{nC}:\quad 3{,}5 = 2\cdot 1{,}6\,c_C + 2\,c_C \;\Rightarrow\; c_C \approx 0{,}673,\quad c_B \approx 1{,}077`,
        say: "Sustituimos en la suma de potencias.",
      },
      {
        tex: r`S_B = c_B\,S_{nB} \approx 2{,}15\ \text{MVA},\quad S_C = c_C\,S_{nC} \approx 1{,}35\ \text{MVA}`,
        say: "Pasamos a potencias.",
        note: "B queda sobrecargado un 7,7 %: el reparto depende de las impedancias, no de las potencias.",
        fig: { from: 5 },
      },
    ],
    answer: "Unos 70 kV; toma −5 %; B da 2,15 MVA y C 1,35 MVA",
    answerTex: r`U_1 \approx 70\ \text{kV};\quad t = -5\,\%;\quad S_B \approx 2{,}15\ \text{MVA},\ S_C \approx 1{,}35\ \text{MVA}`,
  },
  {
    title: "Potencia absorbida y paralelo con un 630 kVA",
    level: "medio",
    lesson: 7,
    source: "Problemas propuestos; A.8",
    kind: "Transformadores en paralelo",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 20 000/420 V, 800 kVA, z<sub>cc</sub> = 1 + j6 %, tiene unas pérdidas magnéticas nominales iguales a 1,6 kW.
          Alimentado a su tensión nominal, cede 880 A a una carga con factor de potencia 0,8 inductivo. ¿Cuál será el valor de la potencia que
          absorberá de la red en esas condiciones?
        </p>
        <p>
          Se coloca en paralelo con el transformador anterior otro de 20 000/420 V, 630 kVA, z<sub>cc</sub> = 1 + j4,5 %, con unas pérdidas
          magnéticas iguales a 1,4 kW. ¿Cuánto valdrá la máxima potencia que podrá suministrar el conjunto, para un factor de potencia de la carga 0,8
          inductivo? ¿Cuánto valdrá el rendimiento de ambos transformadores en ese punto?
        </p>
      </>
    ),
    steps: [
      {
        part: "Potencia absorbida",
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{800\,000}{\sqrt3\cdot 420} \approx 1\,100\ \text{A},\quad c = \frac{I_2}{I_{2n}} = \frac{880}{1\,100} = 0{,}8`,
        say: "Calculamos el índice de carga.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(1\cdot 0{,}8 + 6\cdot 0{,}6) = 3{,}52\,\%,\quad U_2 = U_{2n}\,(1 - \Delta u) \approx 405{,}2\ \text{V}`,
        say: "Calculamos la caída y la tensión en la carga.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi = \sqrt3\cdot 405{,}2\cdot 880\cdot 0{,}8 \approx 494\ \text{kW},\quad P_{Cu} = c^2\,\varepsilon_{Rcc}\,S_n = 0{,}8^2\cdot 8 = 5{,}12\ \text{kW}`,
        say: "Calculamos la potencia entregada y las pérdidas del cobre.",
      },
      {
        tex: r`P_1 = P_2 + P_{Fe} + P_{Cu} = 494 + 1{,}6 + 5{,}12 \approx 501\ \text{kW}`,
        say: "Sumamos las pérdidas a la potencia entregada.",
      },
      {
        part: "Potencia máxima en paralelo",
        tex: r`|\varepsilon_{cc1}| = \sqrt{1^2 + 6^2} \approx 6{,}08\,\%,\quad |\varepsilon_{cc2}| = \sqrt{1^2 + 4{,}5^2} \approx 4{,}61\,\%`,
        say: "Calculamos el módulo de la tensión de cortocircuito de cada uno.",
      },
      {
        tex: r`c_1\,\varepsilon_{cc1} = c_2\,\varepsilon_{cc2},\quad c_2 = 1 \;\Rightarrow\; c_1 = \frac{4{,}61}{6{,}08} \approx 0{,}758`,
        say: "El de 630 kVA, con menos impedancia, llega antes a plena carga.",
      },
      {
        tex: r`S_{\max} = c_1\,S_{n1} + c_2\,S_{n2} = 0{,}758\cdot 800 + 630 \approx 1\,236\ \text{kVA},\quad P = S\cos\varphi \approx 989\ \text{kW}`,
        say: "Sumamos lo que da cada uno en ese punto.",
        fig: { from: 0 },
      },
      {
        part: "Rendimientos en ese punto",
        tex: r`\eta_1 = \frac{c_1\,S_{n1}\cos\varphi}{c_1\,S_{n1}\cos\varphi + P_{Fe1} + c_1^2 P_{cc1}} = \frac{0{,}758\cdot 800\cdot 0{,}8}{0{,}758\cdot 800\cdot 0{,}8 + 1{,}6 + 0{,}758^2\cdot 8} \approx 98{,}7\,\%`,
        say: "Calculamos el rendimiento del de 800 kVA.",
      },
      {
        tex: r`\eta_2 = \frac{630\cdot 0{,}8}{630\cdot 0{,}8 + 1{,}4 + 1^2\cdot 6{,}3} \approx 98{,}5\,\%`,
        say: "Y el del de 630 kVA, que va a plena carga.",
      },
    ],
    answer: "Unos 501 kW; 1 236 kVA (989 kW); 98,7 % y 98,5 %",
    answerTex: r`P_1 \approx 501\ \text{kW};\quad S_{\max} \approx 1\,236\ \text{kVA};\quad \eta_1 \approx 98{,}7\,\%,\ \eta_2 \approx 98{,}5\,\%`,
  },
  {
    title: "Toma −2,5 % y paralelo",
    level: "medio",
    lesson: 7,
    source: "Problemas extra; 1",
    kind: "Transformadores en paralelo",
    datos: true,
    statement: (
      <>
        <p>
          Un transformador trifásico de 20 000 ± 2,5 % ± 5 %/420 V, 800 kVA, ε<sub>cc</sub> = 1 + j6 %, tiene unas pérdidas magnéticas nominales
          iguales a 1,6 kW. Alimentado a su tensión nominal en la toma −2,5 %, cede 880 A a una carga con factor de potencia 0,8 inductivo.
        </p>
        <p>a) ¿Cuál será el valor de la potencia que absorberá de la red en esas condiciones?</p>
        <p>b) Se coloca en paralelo con el transformador anterior otro de 20 000/420 V, 630 kVA, ε<sub>cc</sub> = 1 + j4,5 %, con unas pérdidas magnéticas iguales a 1,4 kW. ¿Cuánto valdrá la máxima potencia que podrá suministrar el conjunto, para un factor de potencia de la carga 0,8 inductivo?</p>
      </>
    ),
    steps: [
      {
        part: "a) Potencia absorbida",
        tex: r`U_{20} = \frac{U_1}{r_t} = \frac{20\,000}{20\,000\cdot 0{,}975/420} \approx 430{,}8\ \text{V}`,
        say: "Con la toma −2,5 % hay menos espiras en alta: sube la tensión de vacío.",
      },
      {
        tex: r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}} = \frac{800\,000}{\sqrt3\cdot 420} \approx 1\,100\ \text{A},\quad c = \frac{880}{1\,100} = 0{,}8`,
        say: "Calculamos el índice de carga.",
      },
      {
        tex: r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi) = 0{,}8\,(1\cdot 0{,}8 + 6\cdot 0{,}6) = 3{,}52\,\%,\quad U_2 = U_{20} - \Delta u\,U_{2n} \approx 416\ \text{V}`,
        say: "Calculamos la caída y la tensión en la carga.",
      },
      {
        tex: r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi \approx 507{,}2\ \text{kW},\quad P_1 = P_2 + P_0 + c^2 P_{cc} = 507{,}2 + 1{,}6 + 0{,}8^2\cdot 8 \approx 514\ \text{kW}`,
        say: "Sumamos las pérdidas a la potencia entregada; las del cobre nominales son 0,01·800 = 8 kW.",
        fig: { from: 0 },
      },
      {
        part: "b) Potencia máxima en paralelo",
        tex: r`c_1\,|\varepsilon_{cc1}| = c_2\,|\varepsilon_{cc2}|:\quad \frac{c_1}{c_2} = \frac{\sqrt{1^2 + 4{,}5^2}}{\sqrt{1^2 + 6^2}} = \frac{4{,}61}{6{,}08} \approx 0{,}758`,
        say: "Igualamos las caídas: T2, con menos impedancia, se carga antes.",
      },
      {
        tex: r`c_2 = 1:\quad S_T = c_1\,S_{n1} + c_2\,S_{n2} = 0{,}758\cdot 800 + 630 \approx 1\,236\ \text{kVA}`,
        say: "Ponemos T2 a plena carga y sumamos.",
        note: "En la resolución de los apuntes T2 aparece como 680 kVA en los datos, pero el enunciado y la cuenta usan 630.",
        fig: { from: 4 },
      },
    ],
    answer: "514 kW; 1 236 kVA",
    answerTex: r`P_1 \approx 514\ \text{kW};\quad S_T \approx 1\,236\ \text{kVA}`,
  },
];

const ask = (t: string, then: string, at: number) => ({ t, then, at });

export const APUNTES_FIGURES: (ExerciseFigure | null)[] = [
  equivalente({
    label: "Circuito equivalente por fase del transformador de 100 kVA",
    title: [{ t: "21 000/400 V; 100 kVA; por fase" }],
    u1: [ask("U_1 = ?", "U_1 ≈ 19,95 kV", 8)],
    rfe: [ask("R_Fe = ?", "R_Fe ≈ 666 Ω", 3)],
    xmu: [ask("X_μ = ?", "X_μ ≈ 25,1 Ω", 3)],
    rcc: [ask("R_cc = ?", "R_cc ≈ 67,7 Ω", 4)],
    xcc: [ask("X_cc = ?", "X_cc ≈ 190 Ω", 4)],
    u2: [{ t: "U_2 = 365,1 V" }, { t: "I_2 = I_2n" }, { t: "cos φ = 0,8 ind" }],
  }),
  equivalente({
    label: "Circuito equivalente por unidad del transformador de 75 MVA",
    title: [{ t: "75 MVA; 230/115 kV; por unidad" }],
    u1: [ask("U_cc = ?", "U_cc ≈ 14,5 kV", 5)],
    rfe: [{ t: "r_Fe = 100" }],
    xmu: [{ t: "x_μ = 20" }],
    rcc: [{ t: "r_cc = 0,02" }],
    xcc: [{ t: "x_cc = 0,06" }],
    u2: [ask("I_0 = ?", "I_0 ≈ 19,2 A", 7)],
  }),
  unifilar({
    label: "Transformador de 100 kVA y su carga",
    title: [{ t: "Ensayo cc: 827 W; 14 V; 72,2 A (por baja)" }],
    left: [ask("U_1 = ?", "U_1 ≈ 21,96 kV", 5)],
    trafo: [{ t: "100 kVA" }, { t: "22 000/420 V" }],
    trafoBelow: [ask("ε_cc = ?", "ε_cc ≈ 6,35 %", 3)],
    right: [{ t: "U_2 = 400 V" }, ask("con 22 kV: U_2 = ?", "con 22 kV: 400,7 V", 6)],
    load: [{ t: "c = 0,8" }, { t: "cos φ = 0,8" }, ask("cap.: U_2 = ?", "cap.: 423,2 V", 8)],
  }),
  unifilar({
    label: "Transformador de 200 kVA con la medida en carga",
    left: [{ t: "U_1 = 9 135 V" }],
    trafo: [{ t: "200 kVA" }, { t: "10 500/400 V" }],
    trafoBelow: [{ t: "P_cc = 2 340 W" }, ask("Z_cc = ?", "Z_cc ≈ 6,45 + j19,9 Ω", 6)],
    right: [{ t: "U_2 = 338,7 V" }],
    load: [{ t: "I_2 = 216,5 A" }, { t: "cos φ = 0,8 ind" }],
  }),
  unifilar({
    label: "Transformador de 150 MVA alimentado por baja",
    feedLabel: "20 kV",
    loadLabel: "Red 132 kV",
    left: [ask("U = ?", "U ≈ 21,5 kV", 5)],
    trafo: [{ t: "150 MVA; Yd" }, { t: "132/20 kV" }],
    trafoBelow: [{ t: "z_cc = 15 %" }, ask("η = ?", "η ≈ 99,25 %", 7)],
    right: [{ t: "132 kV" }],
    load: [{ t: "96 MW" }, { t: "72 Mvar" }],
  }),
  trianguloCc({
    label: "Triángulo de las tensiones de cortocircuito",
    title: [{ t: "6 % con 0,8 ind; −0,8 % con 0,96 cap" }],
    er: [ask("ε_Rcc = ?", "ε_Rcc = 1,5 %", 3)],
    ex: [ask("ε_Xcc = ?", "ε_Xcc = 8 %", 3)],
    ecc: [{ t: "ε_cc" }],
  }),
  unifilar({
    label: "Transformador Dy de 1 000 kVA",
    left: [{ t: "U_1 = U_1n" }],
    trafo: [{ t: "1 000 kVA; Dy" }, { t: "20 000/420 V" }],
    trafoBelow: [ask("ε_cc = ?", "ε_cc ≈ 1 + j5 %", 4)],
    right: [ask("U_2 = ?", "U_2 ≈ 412 V", 2)],
    load: [{ t: "I_2 = 0,5 I_2n" }, { t: "392,4 kW" }, { t: "cos φ = 0,8" }],
  }),
  unifilar({
    label: "Transformador de 120 MVA",
    left: [ask("U_1 = ?", "U_1 ≈ 227,3 kV", 2)],
    trafo: [{ t: "120 MVA" }, { t: "230/38 kV" }],
    trafoBelow: [{ t: "z_cc = 0,5 + j13 %" }, { t: "P_Fe = 100 kW" }],
    right: [{ t: "U_2 = 36 kV" }],
    load: [{ t: "c = 0,5" }, { t: "cos φ = 0,8 ind" }],
  }),
  unifilar({
    label: "Transformador de 10 MVA",
    left: [ask("U_1 = ?", "U_1 ≈ 19,6 kV", 3)],
    trafo: [{ t: "10 000 kVA" }, { t: "20 000/420 V" }],
    trafoBelow: [{ t: "ε_cc = 1 + j5 %" }],
    right: [{ t: "U_2 = 400 V" }],
    load: [{ t: "5 715 kW" }, { t: "cos φ = 0,8" }],
  }),
  unifilar({
    label: "Transformador de 630 kVA con tomas",
    left: [{ t: "U_1 = 35 kV" }],
    trafo: [{ t: "630 kVA; Dyn11" }, { t: "35 000 ± 2,5 % ± 5 %/400 V" }],
    trafoBelow: [ask("toma = ?", "toma −2,5 %", 5), { t: "z_cc = 6 %" }],
    right: [{ t: "U_2 = 395 V" }],
    load: [{ t: "438 kW" }, { t: "cos φ = 0,8 ind" }],
  }),
  unifilar({
    label: "Transformador de 500 kVA a máximo rendimiento",
    left: [{ t: "U_1 = 22 kV" }],
    trafo: [{ t: "500 kVA" }, { t: "22 000 ± 2,5 %/400 V" }],
    trafoBelow: [{ t: "P_0 = 3,2 kW; P_cc = 5 kW" }, { t: "ε_cc = 6 %" }],
    right: [ask("U_2 = ?", "U_2 ≈ 386 V", 3)],
    load: [ask("c = ?", "c = 0,8", 1), { t: "cos φ = 0,8" }],
  }),
  unifilar({
    label: "Transformador de 2 000 kVA en la toma −7,5 %",
    left: [{ t: "U_1 = 35 kV" }],
    trafo: [{ t: "2 000 kVA" }, { t: "35 ± 3 × 2,5 %/10,5 kV" }],
    trafoBelow: [{ t: "toma −7,5 %" }, { t: "ε_cc = 8,2 %" }],
    right: [{ t: "U_2 = 10,75 kV" }],
    load: [ask("c = ?", "c ≈ 0,9", 4), { t: "cos φ = 0,8" }],
  }),
  unifilar({
    label: "Transformador de 50 MVA a 60 kV",
    title: [{ t: "66 ± 2,5 % ± 5 %/22 kV; toma central" }],
    left: [{ t: "U_1 = 60 kV" }, { t: "I_1 = 371,8 A" }],
    trafo: [{ t: "50 MVA" }],
    trafoBelow: [{ t: "ε_cc = 3 + j12 %" }, { t: "P_0 = 844 kW" }],
    right: [ask("U_2 = ?", "U_2 ≈ 18,2 kV", 3)],
    load: [{ t: "cos φ = 0,8" }, ask("Q_1 = ?", "Q_1 ≈ 24,3 Mvar", 6)],
  }),
  unifilar({
    label: "Transformador Dyn11 de 800 kVA con tomas",
    left: [{ t: "U_1" }],
    feed: [ask("toma = ?", "toma −5 %", 7)],
    trafo: [{ t: "800 kVA" }, { t: "22 000 ± 2,5 % ± 5 %/420 V" }],
    trafoBelow: [{ t: "z_cc = 5 %; P_cc = 8 kW" }],
    right: [{ t: "U_2" }],
    load: [{ t: "cos φ = 0,86" }, ask("η = ?", "η ≈ 98,7 %", 2), ask("P_2 = ?", "P_2 ≈ 600 kW", 5)],
  }),
  unifilar({
    label: "Transformador Dyn11 de 1 000 kVA con tomas",
    left: [ask("U_1 = ?", "U_1 ≈ 21,52 kV", 3)],
    trafo: [{ t: "1 000 kVA" }, { t: "22 000 ± 2,5 % ± 5 %/420 V" }],
    trafoBelow: [{ t: "z_cc = 6 %; P_cc = 10 kW" }],
    right: [{ t: "U_2 = 420 V" }],
    load: [{ t: "80 %; 0,8 cap." }, ask("toma = ?", "−5 % con 500 kVA", 5)],
  }),
  unifilar({
    label: "Transformador de 630 kVA con rendimiento conocido",
    left: [{ t: "U_1n" }, ask("P_1, Q_1 = ?", "467,5 kW; 326 kvar", 4)],
    trafo: [{ t: "630 kVA" }, { t: "22 000/420 V" }],
    trafoBelow: [{ t: "P_cc = 6,5 kW" }, { t: "η = 98,6 %" }],
    right: [{ t: "U_2 = 400 V" }],
    load: [{ t: "461 kW" }, { t: "cos φ = 0,85" }],
  }),
  unifilar({
    label: "Transformador de 300 kVA que alimenta un motor",
    feedLabel: "Red 21 kV",
    loadLabel: "Motor",
    motor: true,
    left: [ask("I_1 = ?", "I_1 ≈ 7,3 A", 3), { t: "cos φ_1 = 0,8" }],
    trafo: [{ t: "300 kVA" }, { t: "20 000/420 V" }],
    trafoBelow: [{ t: "η = 98,5 %" }],
    right: [ask("I_2 = ?", "I_2 ≈ 346 A", 4)],
    load: [{ t: "200 kW útiles" }, { t: "η = 96 %" }],
  }),
  unifilar({
    label: "Transformador de 800 kVA a plena carga",
    left: [{ t: "U_1 = 20 kV" }],
    trafo: [{ t: "800 kVA" }, { t: "20 000 ± 2,5 % ± 5 %/420 V" }],
    trafoBelow: [{ t: "ε_cc = 1 + j6 %" }, { t: "P_Fe ≈ 0" }],
    right: [ask("U_2 = ?", "U_2 ≈ 401,5 V", 2)],
    load: [{ t: "I_2 = I_2n" }, ask("P_2, Q_2 = ?", "612 kW; 459 kvar", 3)],
  }),
  unifilar({
    label: "Transformador al 85 % de carga",
    left: [{ t: "U_1 = 18,5 kV" }],
    trafo: [{ t: "20 000 ± 2,5 % ± 5 %/400 V" }],
    trafoBelow: [{ t: "ε_cc = 1 + j7 %" }, { t: "η = 97,66 %" }],
    right: [ask("U_2 = ?", "U_2 = 353 V", 2)],
    load: [{ t: "1 963 A" }, { t: "cos φ = 0,8" }, ask("pérdidas = ?", "pérdidas ≈ 23 kW", 3)],
  }),
  paralelo({
    label: "Dos transformadores de 1 y 0,8 MVA en paralelo",
    title: [{ t: "22 000/400 V" }],
    a: [{ t: "1 MVA; z_cc = 5,5 %" }, ask("S_A = ?", "S_A ≈ 0,728 MVA", 6)],
    b: [{ t: "0,8 MVA; z_cc = 4,5 %" }, ask("S_B = ?", "S_B ≈ 0,712 MVA", 6)],
    load: [{ t: "1,44 MVA" }, { t: "cos φ = 0,8" }, ask("S_máx = ?", "S_máx ≈ 1 618 kVA", 8)],
  }),
  redABC({
    label: "Red, transformador A, línea y transformadores B y C en paralelo",
    red: [ask("U_red = ?", "≈ 70 kV", 7)],
    a: [{ t: "6 MVA" }, { t: "2 + j9 %" }, ask("toma = ?", "toma −5 %", 9)],
    linea: [{ t: "0,3 + j0,1 Ω" }],
    b: [{ t: "B; 2 MVA; 1 + j5 %" }, ask("S_B = ?", "S_B ≈ 2,15 MVA", 12)],
    c: [{ t: "C; 2 MVA; 1,6 + j8 %" }, ask("S_C = ?", "S_C ≈ 1,35 MVA", 12)],
    load: [{ t: "3,5 MVA" }, { t: "cos φ = 0,8" }, { t: "390 V" }],
    title: [ask("z_T = ?", "z_T ≈ 4,22 + j18,35 % (base 6 MVA)", 5)],
  }),
  paralelo({
    label: "Transformadores de 800 y 630 kVA en paralelo",
    title: [{ t: "20 000/420 V" }],
    aName: "1",
    bName: "2",
    a: [{ t: "800 kVA; 1 + j6 %" }, ask("c_1 = ?", "c_1 ≈ 0,758", 6)],
    b: [{ t: "630 kVA; 1 + j4,5 %" }, { t: "c_2 = 1" }],
    load: [{ t: "cos φ = 0,8" }, ask("S_máx = ?", "S_máx ≈ 1 236 kVA", 7)],
  }),
  paralelo({
    label: "Transformador con toma −2,5 % y otro en paralelo",
    title: [{ t: "20 000/420 V" }],
    aName: "T1",
    bName: "T2",
    a: [{ t: "800 kVA; 1 + j6 %; toma −2,5 %" }, ask("P_1 = ?", "P_1 ≈ 514 kW", 4)],
    b: [{ t: "630 kVA; 1 + j4,5 %" }],
    load: [{ t: "cos φ = 0,8" }, ask("S_T = ?", "S_T ≈ 1 236 kVA", 6)],
  }),
];
