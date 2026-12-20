import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Máquinas Eléctricas: dudas de alumno de cada ejercicio del cuaderno `me1-ejercicios`, que son los problemas
 * de Transformadores de los apuntes de la asignatura (`src/components/lesson/notebook/ejercicios/uni-me/TransformadoresApuntes.tsx`).
 * Una entrada por ejercicio, con `index` desde 0 en el orden del cuaderno. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Grado en Ingeniería; Máquinas Eléctricas";

function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

function duda(id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt {
  return { id: `me1-${id}`, question, steps, result: { say: result, ...(resultTex ? { tex: resultTex } : {}) } };
}

function ejercicio(index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts {
  return {
    id: `me1-${slug}`,
    setId: "me1-ejercicios",
    index,
    course: COURSE,
    sections: sections.map(([at, doubt]) => ({ at, doubts: [doubt] })),
  };
}

const KAPP = r`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi)`;
const DU = r`\Delta u = \frac{U_{20} - U_2}{U_{2n}}`;

export const DUDAS_UNI_ME1: ExerciseDoubts[] = [
  // ── Problemas de clase A.1 ────────────────────────────────────────────
  ejercicio(0, "ap-clase-a1", [
    ["enunciado", duda("ap-c1-que-fija", "¿Qué fija cada ensayo y por qué lado se hace?", [
      paso("Miramos el vacío: se hizo a 400 V, la tensión nominal de baja; ahí se fija la tensión.", r`U_0 = U_{2n} = 400\ \text{V}`),
      paso("Miramos el cortocircuito: 2,7 A es la corriente nominal de alta; ahí se fija la corriente.", r`I_{cc} = I_{1n} \approx 2{,}7\ \text{A}`),
    ], "Vacío por baja con su tensión nominal; cortocircuito por alta con su corriente nominal.")],
    [1, duda("ap-c1-in", "¿Por qué aparece raíz de tres en las corrientes nominales?", [
      paso("Recordamos que en trifásico la potencia es raíz de tres por tensión y corriente de línea.", r`S_n = \sqrt3\,U_n\,I_n`),
      paso("Despejamos la corriente en cada lado.", r`I_{1n} = \frac{100\,000}{\sqrt3\cdot 21\,000} \approx 2{,}75\ \text{A}`),
    ], "Coincide con los 2,7 A del ensayo: confirma que se hizo por alta y con corriente nominal.")],
    [2, duda("ap-c1-separar-i0", "¿Por qué separamos la corriente de vacío en dos?", [
      paso("Recordamos que la rama de vacío tiene una resistencia y una reactancia en paralelo.", r`\vec I_0 = \vec I_{Fe} + \vec I_\mu`),
      paso("Proyectamos con el ángulo de vacío: la parte en fase calienta el hierro y la otra magnetiza.", r`I_{Fe} = I_0\cos\varphi_0,\quad I_\mu = I_0\sin\varphi_0`),
    ], "El coseno es tan pequeño, 0,038, que casi toda la corriente de vacío es magnetizante.")],
    [3, duda("ap-c1-fase", "¿Por qué dividimos 400 entre raíz de tres?", [
      paso("Trabajamos por fase en una estrella equivalente: cada rama ve la tensión de fase.", r`U_{fase} = \frac{400}{\sqrt3} \approx 230{,}9\ \text{V}`),
      paso("Dividimos esa tensión entre la corriente de cada rama.", r`R_{Fe} = \frac{230{,}9}{0{,}347} \approx 666\ \Omega`),
    ], "Los parámetros del circuito equivalente trifásico son siempre por fase.")],
    [4, duda("ap-c1-pcc-3", "¿Por qué dividimos P_cc entre 3?", [
      paso("Recordamos que el vatímetro mide la potencia de las tres fases.", r`P_{cc} = 3\,R_{cc}\,I_{1n}^2`),
      paso("Despejamos la resistencia de una fase.", r`R_{cc} = \frac{1\,480/3}{2{,}7^2} \approx 67{,}7\ \Omega`),
    ], "Por fase: un tercio de la potencia y la corriente de línea, que en estrella es la de fase.")],
    [5, duda("ap-c1-relativas", "¿Para qué pasamos a tensiones relativas si ya tenemos ohmios?", [
      paso("Vemos que la caída de tensión se escribe más fácil en tanto por ciento.", KAPP),
      paso("Comprobamos que es lo mismo que los ohmios, dividido por la impedancia base.", r`\varepsilon_{Rcc} = \frac{R_{cc}}{Z_b} = \frac{67{,}7}{4\,410} \approx 1{,}5\,\%`),
    ], "Son los mismos datos en otra forma, más cómoda para la caída y el cortocircuito.")],
    [6, duda("ap-c1-c1", "¿Por qué el índice de carga es 1?", [
      paso("Leemos el enunciado: suministra la corriente nominal secundaria.", r`I_2 = I_{2n}`),
      paso("Calculamos el índice de carga como cociente de corrientes.", r`c = \frac{I_2}{I_{2n}} = 1`),
    ], "Plena carga: c = 1.")],
    [7, duda("ap-c1-du-un", "¿Por qué la caída se divide entre U_2n y no entre U_20?", [
      paso("Usamos la definición de los apuntes: la caída relativa a la tensión nominal.", DU),
      paso("Despejamos la tensión de vacío.", r`U_{20} = 365{,}1 + 0{,}037\cdot 400 \approx 380\ \text{V}`),
    ], "Se toma U_2n como referencia; con caídas pequeñas apenas cambia el resultado.")],
    [8, duda("ap-c1-rt", "¿Por qué multiplicamos por 21 000/400?", [
      paso("Recordamos que en vacío las tensiones van en la relación de transformación.", r`r_t = \frac{U_{1n}}{U_{2n}} = 52{,}5`),
      paso("Pasamos la tensión de vacío de baja a alta.", r`U_1 = 52{,}5\cdot 380 = 19\,950\ \text{V}`),
    ], "Hay que alimentar algo por debajo de la nominal, porque se pide menos tensión en la carga.")],
    [9, duda("ap-c1-eta", "¿Por qué el numerador lleva 365,1 V y no 400 V?", [
      paso("Calculamos la potencia útil con la tensión real de la carga.", r`P_2 = \sqrt3\cdot 365{,}1\cdot 144{,}3\cdot 0{,}8 \approx 73\,000\ \text{W}`),
      paso("Sumamos las pérdidas del hierro y del cobre a plena carga.", r`P_1 = 73\,000 + 240 + 1\,480 = 74\,720\ \text{W}`),
    ], "La potencia que sale se calcula con la tensión que realmente tiene la carga.")],
    [10, duda("ap-c1-icc-u1", "¿Por qué multiplicamos por 19,95/21?", [
      paso("Recordamos que la corriente de corto es la tensión aplicada entre la impedancia.", r`I_{cc} = \frac{U_1}{Z_{cc}}`),
      paso("Comparamos con el corto a tensión nominal: la corriente baja en la misma proporción que la tensión.", r`I_{cc} = \frac{I_n}{\varepsilon_{cc}}\cdot\frac{U_1}{U_{1n}}`),
    ], "Con 19,95 kV en vez de 21 kV, la corriente de corto es un 5 % menor.")],
    [11, duda("ap-c1-copt", "¿Por qué el rendimiento máximo está donde las pérdidas son iguales?", [
      paso("Escribimos las pérdidas por vatio entregado y derivamos respecto a c.", r`\frac{d}{dc}\left(\frac{P_0}{c} + c\,P_{cc}\right) = 0`),
      paso("Despejamos c.", r`c^2 P_{cc} = P_0 \;\Rightarrow\; c = \sqrt{\frac{240}{1\,480}} \approx 0{,}40`),
    ], "Las pérdidas fijas y las variables se igualan en el máximo.")],
    [12, duda("ap-c1-corriente", "¿Cuál de las dos corrientes es la que piden?", [
      paso("Vemos que el índice de carga vale igual para los dos lados.", r`c = \frac{I_2}{I_{2n}} = \frac{I_1}{I_{1n}}`),
      paso("Damos las dos: en baja y en alta.", r`I_2 \approx 58\ \text{A},\quad I_1 \approx 1{,}1\ \text{A}`),
    ], "Cualquiera vale si se dice de qué lado es; los apuntes la dan como c = 0,4.")],
    [13, duda("ap-c1-2p0", "¿Por qué en el denominador hay 2P_0?", [
      paso("Recordamos que en el máximo las pérdidas del cobre igualan a las del hierro.", r`c_{opt}^2 P_{cc} = P_0`),
      paso("Sumamos las dos.", r`P_{Fe} + P_{Cu} = 2P_0 = 480\ \text{W}`),
    ], "Con 0,40 de carga pierde 480 W y rinde un 98,4 %, más que a plena carga.")],
    ["resultado", duda("ap-c1-comparar", "¿Por qué el rendimiento máximo es mayor que el de plena carga?", [
      paso("Comparamos las pérdidas: a plena carga son 1 720 W; en el máximo, 480 W.", r`\frac{1\,720}{73\,000} \approx 2{,}4\,\% > \frac{480}{29\,400} \approx 1{,}6\,\%`),
      paso("Vemos que a plena carga dominan las del cobre, que crecen con el cuadrado.", r`P_{cc} = 1\,480 > P_0 = 240`),
    ], "Este transformador rinde mejor al 40 % de carga que al 100 %.")],
  ]),

  // ── Problemas extra 4 ─────────────────────────────────────────────────
  ejercicio(1, "ap-extra-4", [
    ["enunciado", duda("ap-e4-pu", "¿Qué significa 0,02 por unidad?", [
      paso("Recordamos que por unidad es la fracción de la impedancia base.", r`r_{cc} = \frac{R_{cc}}{Z_b} = 0{,}02`),
      paso("Vemos que coincide con la tensión relativa resistiva.", r`\varepsilon_{Rcc} = 2\,\%`),
    ], "Por unidad y tanto por uno son lo mismo.")],
    [1, duda("ap-e4-c", "¿Por qué c = 0,8?", [
      paso("Dividimos la potencia de la carga entre la nominal.", r`c = \frac{60}{75}`),
      paso("Calculamos.", r`c = 0{,}8`),
    ], "Va al 80 % de carga.")],
    [2, duda("ap-e4-caida", "¿Por qué usamos 0,02 y 0,06 directamente?", [
      paso("Sustituimos los valores por unidad en la caída.", r`0{,}8\,(0{,}016 + 0{,}036)`),
      paso("Multiplicamos.", r`0{,}8\cdot 0{,}052 = 0{,}0416`),
    ], "La caída sale ya en tanto por uno: 4,16 %.")],
    [3, duda("ap-e4-pcc", "¿Por qué P_cc = r_cc·S_n?", [
      paso("Escribimos las pérdidas por unidad con corriente nominal.", r`p_{cc} = r_{cc}\cdot i^2 = 0{,}02\cdot 1^2`),
      paso("Multiplicamos por la potencia base.", r`P_{cc} = 0{,}02\cdot 75 = 1{,}5\ \text{MW}`),
    ], "Por unidad, potencia = resistencia con corriente 1.")],
    [4, duda("ap-e4-i1n", "¿Por qué la corriente del ensayo es la nominal de alta?", [
      paso("Leemos el enunciado: ensayo nominal desde el primario.", r`I = I_{1n}`),
      paso("Calculamos.", r`I_{1n} = \frac{75\cdot 10^6}{\sqrt3\cdot 230\,000} \approx 188{,}3\ \text{A}`),
    ], "Nominal significa con la corriente nominal.")],
    [5, duda("ap-e4-ucc", "¿Por qué la tensión es ε_cc·U_1n?", [
      paso("Calculamos la impedancia total por unidad.", r`z_{cc} = \sqrt{0{,}02^2 + 0{,}06^2} \approx 0{,}0632`),
      paso("Multiplicamos por la tensión base de alta.", r`U_{cc} = 0{,}0632\cdot 230 \approx 14{,}5\ \text{kV}`),
    ], "Con corriente 1, la tensión por unidad es la impedancia.")],
    [6, duda("ap-e4-ramas", "¿Por qué dividimos 1 entre 100 y entre 20?", [
      paso("Recordamos que en vacío nominal la tensión es 1 por unidad.", r`u = 1`),
      paso("Dividimos entre cada rama.", r`i_{Fe} = \frac{1}{100},\quad i_\mu = \frac{1}{20}`),
    ], "Corriente por unidad = tensión entre impedancia.")],
    [7, duda("ap-e4-i0", "¿Por qué la corriente base es la de baja?", [
      paso("Leemos el enunciado: el vacío se hace desde el secundario.", r`I_b = I_{2n}`),
      paso("Multiplicamos.", r`0{,}051\cdot 376{,}5 \approx 19{,}2\ \text{A}`),
    ], "Por cada lado se usa su corriente base.")],
    [8, duda("ap-e4-p0", "¿Por qué P_0 = i_Fe·S_n?", [
      paso("Escribimos la potencia por unidad: tensión por corriente en fase.", r`p_0 = u\cdot i_{Fe} = 0{,}01`),
      paso("Multiplicamos por la base.", r`P_0 = 0{,}01\cdot 75 = 0{,}75\ \text{MW}`),
    ], "Solo la corriente del hierro consume potencia activa.")],
    ["resultado", duda("ap-e4-lados", "¿Por qué el cortocircuito por alta y el vacío por baja?", [
      paso("Comparamos las tensiones: 14,5 kV en el corto, 115 kV en vacío.", r`U_{cc} < U_{1n}`),
      paso("Vemos que cada ensayo se hace en el lado más cómodo de alimentar.", r`I_{1n} = 188\ \text{A} < I_{2n} = 377\ \text{A}`),
    ], "El corto pide poca tensión y corriente nominal; el vacío, tensión nominal y poca corriente.")],
  ]),

  // ── Problemas de clase A.2 ────────────────────────────────────────────
  ejercicio(2, "ap-clase-a2", [
    ["enunciado", duda("ap-c2-lado", "¿Cómo sabemos por qué lado se hizo el ensayo?", [
      paso("Calculamos las dos corrientes nominales.", r`I_{1n} \approx 2{,}6\ \text{A},\quad I_{2n} \approx 137{,}5\ \text{A}`),
      paso("Comparamos con 72,2 A: solo puede ser de baja, y es algo más de la mitad de la nominal.", r`72{,}2 \approx 0{,}525\,I_{2n}`),
    ], "Por baja y con el 52,5 % de la corriente nominal: hay que normalizarlo.")],
    [1, duda("ap-c2-factor", "¿Para qué sirve el 0,525?", [
      paso("Vemos qué fracción de la corriente nominal se usó en el ensayo.", r`\frac{I_{ens}}{I_{2n}} = \frac{72{,}2}{137{,}5} \approx 0{,}525`),
      paso("Usamos esa fracción para pasar las medidas a corriente nominal.", r`U_{cc} = \frac{U_{ens}}{0{,}525}`),
    ], "Es el factor para llevar el ensayo a la corriente nominal.")],
    [2, duda("ap-c2-cuadrado", "¿Por qué la potencia se divide entre 0,525 al cuadrado?", [
      paso("Recordamos que las pérdidas del ensayo son las del cobre, R·I².", r`P = R_{cc}\,I^2`),
      paso("Escalamos la corriente: la potencia escala con el cuadrado.", r`P_{cc} = \frac{827}{0{,}275} \approx 3\,000\ \text{W}`),
    ], "Tensión con el factor y potencia con su cuadrado.")],
    [3, duda("ap-c2-u2n", "¿Por qué dividimos U_cc entre 420 y no entre 22 000?", [
      paso("Recordamos que el ensayo se hizo por baja: su tensión es de ese lado.", r`\varepsilon_{cc} = \frac{U_{cc}}{U_{2n}} = \frac{26{,}65}{420}`),
      paso("Comprobamos que la tensión relativa es la misma desde los dos lados.", r`\varepsilon_{cc} \approx 6{,}35\,\%`),
    ], "Se divide por la tensión nominal del mismo lado en que se midió.")],
    [4, duda("ap-c2-c", "¿Por qué c = 0,8?", [
      paso("Leemos el enunciado: trabaja al 80 % de su carga nominal.", r`c = 0{,}8`),
      paso("Sustituimos en la caída con carga inductiva.", r`0{,}8\,(2{,}4 + 3{,}36) \approx 4{,}6\,\%`),
    ], "El índice de carga es la fracción de la carga nominal.")],
    [5, duda("ap-c2-sumar", "¿Por qué sumamos la caída a 400 V?", [
      paso("Escribimos la caída: la tensión de vacío es la de carga más la caída.", r`U_{20} = U_2 + \Delta u\,U_{2n}`),
      paso("Pasamos a alta con la relación de transformación.", r`U_1 = \frac{22\,000}{420}\cdot 419{,}3 \approx 21{,}96\ \text{kV}`),
    ], "Para tener 400 V en carga, en vacío tendría que haber unos 419 V.")],
    [6, duda("ap-c2-misma-caida", "¿Por qué usamos la misma caída que en el apartado a?", [
      paso("Vemos que la carga es la misma: mismo índice y mismo factor de potencia.", r`c = 0{,}8,\quad \cos\varphi = 0{,}8`),
      paso("Calculamos la tensión de vacío con 22 kV.", r`U_{20} = \frac{22\,000}{22\,000/420} = 420\ \text{V}`),
    ], "La caída depende de la carga; lo que cambia es la tensión de partida.")],
    [7, duda("ap-c2-capacitiva", "¿Por qué ahora el término reactivo resta?", [
      paso("Recordamos que en una carga capacitiva la corriente adelanta: el seno es negativo.", r`\sin\varphi = -0{,}6`),
      paso("Sustituimos en la caída.", r`0{,}8\,(2{,}4 - 3{,}36) \approx -0{,}77\,\%`),
    ], "La caída en la reactancia suma a la tensión en vez de restar.")],
    [8, duda("ap-c2-ferranti", "¿Cómo puede salir más de 420 V?", [
      paso("Restamos una caída negativa.", r`U_2 = 420 - (-0{,}0077)\cdot 420 \approx 423{,}2\ \text{V}`),
      paso("Comparamos con la tensión de vacío.", r`423{,}2 > 420`),
    ], "Es el efecto Ferranti: con carga capacitiva la tensión sube.")],
    ["resultado", duda("ap-c2-tres", "¿Qué enseñan los tres resultados juntos?", [
      paso("Comparamos las tensiones en la carga con 22 kV en alta.", r`400{,}7\ \text{V (ind.)} < 420\ \text{V (vacío)} < 423{,}2\ \text{V (cap.)}`),
      paso("Vemos que la carga inductiva baja la tensión y la capacitiva la sube.", KAPP),
    ], "El mismo transformador da tensiones distintas según el tipo de carga.")],
  ]),

  // ── Problemas de clase A.3 ────────────────────────────────────────────
  ejercicio(3, "ap-clase-a3", [
    ["enunciado", duda("ap-c3-idea", "¿Cómo sacamos la impedancia si no nos dan el ensayo de cortocircuito?", [
      paso("Vemos que nos dan una medida en carga: tensión de entrada, tensión de salida y corriente.", r`U_1 = 9\,135\ \text{V},\ U_2 = 338{,}7\ \text{V},\ I_2 = 216{,}5\ \text{A}`),
      paso("Usamos la caída de tensión, que depende de ε_Rcc y ε_Xcc.", KAPP),
    ], "La caída medida da una ecuación; P_cc da ε_Rcc, y despejamos ε_Xcc.")],
    [1, duda("ap-c3-u20", "¿Por qué calculamos U_20 con 9 135 V?", [
      paso("Recordamos que la tensión de vacío depende de la tensión real de alimentación.", r`U_{20} = \frac{U_1}{r_t}`),
      paso("Sustituimos la relación nominal.", r`U_{20} = 9\,135\cdot\frac{400}{10\,500} = 348\ \text{V}`),
    ], "No es 400 V: el transformador está alimentado por debajo de su tensión nominal.")],
    [2, duda("ap-c3-caida", "¿Por qué la caída es U_20 − U_2?", [
      paso("Recordamos que la caída es lo que se pierde entre vacío y carga.", DU),
      paso("Sustituimos.", r`\frac{348 - 338{,}7}{400} \approx 2{,}33\,\%`),
    ], "La diferencia entre vacío y carga es la caída en la impedancia serie.")],
    [3, duda("ap-c3-c", "¿Por qué el índice de carga sale con las corrientes?", [
      paso("Recordamos que c compara la corriente con la nominal.", r`c = \frac{I_2}{I_{2n}}`),
      paso("Sustituimos.", r`c = \frac{216{,}5}{288{,}7} = 0{,}75`),
    ], "Va al 75 % de su corriente nominal.")],
    [4, duda("ap-c3-pcc", "¿Por qué las pérdidas eléctricas nominales son P_cc?", [
      paso("Recordamos que en el ensayo de cortocircuito, con corriente nominal, solo hay pérdidas en el cobre.", r`P_{cc} = P_{Cu,n} = 2\,340\ \text{W}`),
      paso("Dividimos entre la potencia nominal.", r`\varepsilon_{Rcc} = \frac{2\,340}{200\,000} = 1{,}17\,\%`),
    ], "Pérdidas eléctricas nominales y P_cc son lo mismo.")],
    [5, duda("ap-c3-despejar", "¿Cómo despejamos ε_Xcc?", [
      paso("Dividimos la caída entre c.", r`\frac{2{,}33}{0{,}75} \approx 3{,}1`),
      paso("Restamos la parte resistiva y dividimos entre el seno.", r`\varepsilon_{Xcc} = \frac{3{,}1 - 0{,}936}{0{,}6} \approx 3{,}6\,\%`),
    ], "Es una ecuación de primer grado.")],
    [6, duda("ap-c3-base", "¿Por qué la base es la de alta?", [
      paso("Leemos el enunciado: la impedancia se pide vista desde AT.", r`Z_{b1} = \frac{U_{1n}^2}{S_n}`),
      paso("Multiplicamos cada tensión relativa por esa base.", r`R_{cc} = 0{,}0117\cdot 551{,}3 \approx 6{,}45\ \Omega`),
    ], "Desde baja saldría 400²/200 000 = 0,8 Ω de base: unos 689 veces menos.")],
    ["resultado", duda("ap-c3-complejo", "¿Por qué la damos como número complejo?", [
      paso("Escribimos la impedancia serie: resistencia en la parte real y reactancia en la imaginaria.", r`Z_{cc} = R_{cc} + j\,X_{cc}`),
      paso("Calculamos el módulo si lo piden.", r`|Z_{cc}| = \sqrt{6{,}45^2 + 19{,}9^2} \approx 20{,}9\ \Omega`),
    ], "La forma compleja guarda las dos partes; el módulo es ε_cc por la base.")],
  ]),

  // ── Problemas propuestos A.1 ──────────────────────────────────────────
  ejercicio(4, "ap-prop-a1", [
    ["enunciado", duda("ap-p1-lado", "¿Qué tiene de raro este problema?", [
      paso("Vemos que se alimenta por el lado de 20 kV y entrega en 132 kV.", r`20\ \text{kV} \to 132\ \text{kV}`),
      paso("Cambiamos los papeles: la salida es el lado de alta.", r`\Delta u = \frac{U_{10} - U_1}{U_{1n}}`),
    ], "Es un transformador elevador, como el de una central.")],
    [1, duda("ap-p1-s", "¿Por qué la aparente es la raíz de P² + Q²?", [
      paso("Recordamos el triángulo de potencias.", r`S^2 = P^2 + Q^2`),
      paso("Sustituimos.", r`S = \sqrt{96^2 + 72^2} = 120\ \text{MVA}`),
    ], "Y el factor de potencia es 96/120 = 0,8.")],
    [2, duda("ap-p1-erc", "¿Por qué ε_Rcc es tan pequeña?", [
      paso("Dividimos las pérdidas entre la potencia.", r`\frac{0{,}75}{150} = 0{,}5\,\%`),
      paso("Comparamos con la total: casi todo es reactiva.", r`\varepsilon_{Xcc} \approx 14{,}99\,\% \approx \varepsilon_{cc}`),
    ], "En los grandes transformadores la impedancia es casi solo reactancia.")],
    [3, duda("ap-p1-caida", "¿Cómo sale 7,5 %?", [
      paso("Sustituimos en la fórmula de la caída.", r`0{,}8\,(0{,}4 + 8{,}994)`),
      paso("Multiplicamos.", r`0{,}8\cdot 9{,}39 \approx 7{,}5\,\%`),
    ], "Una caída grande por la alta reactancia.")],
    [4, duda("ap-p1-alta", "¿Por qué ahora la caída se suma en el lado de 132 kV?", [
      paso("Vemos que la carga está en el lado de 132 kV: ese es el lado de salida.", r`U_1 = 132\ \text{kV}`),
      paso("Sumamos la caída para obtener la tensión de vacío de ese lado.", r`U_{10} = 132\,(1 + 0{,}0752) \approx 141{,}9\ \text{kV}`),
    ], "La caída siempre se suma en el lado de la carga.")],
    [5, duda("ap-p1-baja", "¿Por qué dividimos por 132/20?", [
      paso("Pasamos la tensión de vacío al lado de alimentación con la relación nominal.", r`U_2 = U_{10}\,\frac{20}{132}`),
      paso("Calculamos.", r`U_2 \approx 21{,}5\ \text{kV}`),
    ], "Hay que alimentar un 7,5 % por encima de los 20 kV nominales.")],
    [6, duda("ap-p1-pcu", "¿Por qué el cobre pierde 480 kW?", [
      paso("Escalamos las pérdidas nominales con el cuadrado de la carga.", r`P_{Cu} = c^2 P_{cc}`),
      paso("Sustituimos.", r`0{,}64\cdot 750 = 480\ \text{kW}`),
    ], "Al 80 % de carga, el 64 % de las pérdidas nominales.")],
    [7, duda("ap-p1-eta", "¿Por qué el rendimiento es tan alto?", [
      paso("Sumamos las pérdidas: menos de un megavatio.", r`0{,}25 + 0{,}48 = 0{,}73\ \text{MW}`),
      paso("Comparamos con la potencia: menos del 1 %.", r`\frac{0{,}73}{96} \approx 0{,}76\,\%`),
    ], "Los grandes transformadores rinden por encima del 99 %.")],
    ["resultado", duda("ap-p1-yd", "¿Influye la conexión Yd?", [
      paso("Vemos que todas las cuentas son con valores de línea y relativos.", r`\Delta u,\ \eta`),
      paso("Recordamos que la conexión cambia las tensiones de fase, no las de línea.", r`r_t = \frac{132}{20}`),
    ], "Para la caída y el rendimiento no influye.")],
  ]),

  // ── Problemas propuestos A.2 ──────────────────────────────────────────
  ejercicio(5, "ap-prop-a2", [
    ["enunciado", duda("ap-p2-idea", "¿Cómo sacamos dos incógnitas de dos caídas?", [
      paso("Escribimos la caída con cada carga: dos ecuaciones lineales.", KAPP),
      paso("Vemos que las incógnitas son ε_Rcc y ε_Xcc.", r`c = 1\ \text{en las dos}`),
    ], "Un sistema de dos ecuaciones con dos incógnitas.")],
    [1, duda("ap-p2-ec1", "¿Por qué c = 1?", [
      paso("Leemos el enunciado: a plena carga.", r`c = 1`),
      paso("Sustituimos el coseno 0,8 y el seno 0,6.", r`6 = 0{,}8\,\varepsilon_{Rcc} + 0{,}6\,\varepsilon_{Xcc}`),
    ], "Plena carga es c = 1.")],
    [2, duda("ap-p2-ec2", "¿Por qué el segundo término lleva un menos?", [
      paso("Recordamos que la carga capacitiva tiene seno negativo.", r`\sin\varphi = -0{,}28`),
      paso("Escribimos la segunda ecuación.", r`-0{,}8 = 0{,}96\,\varepsilon_{Rcc} - 0{,}28\,\varepsilon_{Xcc}`),
    ], "La caída negativa es el efecto Ferranti.")],
    [3, duda("ap-p2-sistema", "¿Cómo se resuelve el sistema?", [
      paso("Despejamos ε_Rcc de la primera.", r`\varepsilon_{Rcc} = \frac{6 - 0{,}6\,\varepsilon_{Xcc}}{0{,}8} = 7{,}5 - 0{,}75\,\varepsilon_{Xcc}`),
      paso("Sustituimos en la segunda y despejamos.", r`-\varepsilon_{Xcc} = -8 \;\Rightarrow\; \varepsilon_{Xcc} = 8\,\%`),
    ], "Por sustitución sale ε_Xcc = 8 % y ε_Rcc = 1,5 %.")],
    [4, duda("ap-p2-fp1", "¿Por qué con factor de potencia 1 solo queda la parte resistiva?", [
      paso("Sustituimos coseno 1 y seno 0.", r`\Delta u = c\,\varepsilon_{Rcc}`),
      paso("Calculamos.", r`0{,}8\cdot 1{,}5 = 1{,}2\,\%`),
    ], "Con carga resistiva, la caída casi solo viene de la resistencia.")],
    [5, duda("ap-p2-p2", "¿Por qué la potencia va en función de S_n?", [
      paso("Vemos que no nos dan potencias: todo es relativo.", r`P_2 = \sqrt3\,U_2\,c\,I_{2n}`),
      paso("Escribimos U_2 como fracción de la nominal.", r`P_2 = 0{,}988\cdot 0{,}8\,S_n`),
    ], "Al dividir, S_n se va: no hace falta saberla.")],
    [6, duda("ap-p2-pfe", "¿Por qué P_Fe = P_Cu?", [
      paso("Leemos el enunciado: en ese punto las pérdidas eléctricas igualan a las magnéticas.", r`P_{Fe} = P_{Cu}`),
      paso("Calculamos las del cobre.", r`0{,}64\cdot 0{,}015\,S_n = 0{,}0096\,S_n`),
    ], "Es el punto de rendimiento máximo.")],
    [7, duda("ap-p2-eta", "¿Por qué sumamos dos veces 0,0096?", [
      paso("Sumamos las del hierro y las del cobre, que son iguales.", r`P_{Fe} + P_{Cu} = 2\cdot 0{,}0096\,S_n`),
      paso("Dividimos.", r`\frac{0{,}7904}{0{,}8096} \approx 97{,}6\,\%`),
    ], "Las dos pérdidas son iguales en este punto.")],
    ["resultado", duda("ap-p2-comprobar", "¿Cómo comprobamos ε_Rcc y ε_Xcc?", [
      paso("Sustituimos en la primera caída.", r`1{,}5\cdot 0{,}8 + 8\cdot 0{,}6 = 6\,\%`),
      paso("Sustituimos en la segunda.", r`1{,}5\cdot 0{,}96 - 8\cdot 0{,}28 = -0{,}8\,\%`),
    ], "Las dos se cumplen.")],
  ]),

  // ── Problemas propuestos A.3 ──────────────────────────────────────────
  ejercicio(6, "ap-prop-a3", [
    ["enunciado", duda("ap-p3-idea", "¿De dónde sacamos ε_Xcc si no hay ensayo de cortocircuito?", [
      paso("Vemos que conocemos la potencia entregada: de ella sale la tensión en la carga.", r`P_2 = 392{,}4\ \text{kW}`),
      paso("Usamos la caída para despejar ε_Xcc.", KAPP),
    ], "La potencia da la tensión; la tensión, la caída; la caída, ε_Xcc.")],
    [1, duda("ap-p3-erc", "¿Por qué 10 kW son el 1 %?", [
      paso("Dividimos entre la potencia nominal.", r`\frac{10}{1\,000} = 0{,}01`),
      paso("Recordamos que las pérdidas eléctricas nominales son las del ensayo de cortocircuito.", r`P_{cc} = 10\ \text{kW}`),
    ], "ε_Rcc = P_cc/S_n.")],
    [2, duda("ap-p3-u2", "¿Cómo despejamos U_2?", [
      paso("Escribimos la potencia con media corriente nominal.", r`P_2 = \sqrt3\,U_2\cdot 0{,}5\,I_{2n}\cdot 0{,}8`),
      paso("Despejamos.", r`U_2 = \frac{392\,400}{952{,}6} \approx 412\ \text{V}`),
    ], "Con la potencia y la corriente conocidas, la tensión es lo único que falta.")],
    [3, duda("ap-p3-420", "¿Por qué la tensión de vacío es 420 V?", [
      paso("Leemos el enunciado: alimentado a tensión nominal.", r`U_1 = U_{1n} \;\Rightarrow\; U_{20} = U_{2n} = 420\ \text{V}`),
      paso("Calculamos la caída.", r`\frac{420 - 412}{420} \approx 1{,}9\,\%`),
    ], "Con tensión nominal en alta, en vacío hay la nominal de baja.")],
    [4, duda("ap-p3-exc", "¿Cómo sale ε_Xcc = 5 %?", [
      paso("Dividimos la caída entre c.", r`\frac{1{,}9}{0{,}5} = 3{,}8`),
      paso("Restamos la parte resistiva y dividimos entre el seno.", r`\frac{3{,}8 - 0{,}8}{0{,}6} = 5\,\%`),
    ], "Y la total es la hipotenusa: 5,1 %.")],
    [5, duda("ap-p3-eta", "¿Por qué 0,5²·10?", [
      paso("Escalamos las pérdidas del cobre con la carga al cuadrado.", r`P_{Cu} = c^2 P_{cc} = 0{,}25\cdot 10 = 2{,}5\ \text{kW}`),
      paso("Sumamos las del hierro y dividimos.", r`\eta = \frac{392{,}4}{398{,}9} \approx 98{,}4\,\%`),
    ], "A media carga el cobre pierde la cuarta parte.")],
    [6, duda("ap-p3-icc", "¿Por qué dividimos entre 0,051?", [
      paso("Recordamos que en un corto solo frena la impedancia serie.", r`I_{cc} = \frac{I_n}{\varepsilon_{cc}}`),
      paso("Sustituimos.", r`\frac{28{,}9}{0{,}051} \approx 566\ \text{A}`),
    ], "Unas 20 veces la corriente nominal.")],
    [7, duda("ap-p3-delta", "¿Por qué dividimos entre raíz de tres?", [
      paso("Vemos que el primario está en triángulo (D).", r`I_L = \sqrt3\,I_{bob}`),
      paso("Despejamos la corriente de cada devanado.", r`I_{bob} = \frac{566}{\sqrt3} \approx 327\ \text{A}`),
    ], "En triángulo cada devanado lleva menos que la línea.")],
    ["resultado", duda("ap-p3-estrella", "¿Y si el primario estuviera en estrella?", [
      paso("Recordamos que en estrella la bobina lleva la corriente de línea.", r`I_{bob} = I_L`),
      paso("Comparamos.", r`566\ \text{A en estrella frente a}\ 327\ \text{A en triángulo}`),
    ], "La conexión decide la corriente por devanado, no la de línea.")],
  ]),

  // ── Problemas propuestos A.4 ──────────────────────────────────────────
  ejercicio(7, "ap-prop-a4", [
    ["enunciado", duda("ap-p4-zcc", "¿Qué significa z_cc = 0,5 + j13 %?", [
      paso("Leemos la parte real como la resistiva y la imaginaria como la reactiva.", r`\varepsilon_{Rcc} = 0{,}5\,\%,\quad \varepsilon_{Xcc} = 13\,\%`),
      paso("Calculamos el módulo si hace falta.", r`\varepsilon_{cc} = \sqrt{0{,}5^2 + 13^2} \approx 13{,}01\,\%`),
    ], "Nos dan directamente las dos partes.")],
    [1, duda("ap-p4-media", "¿Por qué c = 0,5?", [
      paso("Leemos el enunciado: trabaja a media carga.", r`c = 0{,}5`),
      paso("Sustituimos en la caída.", r`0{,}5\,(0{,}4 + 7{,}8) = 4{,}1\,\%`),
    ], "Media carga es la mitad de la corriente nominal.")],
    [2, duda("ap-p4-u1", "¿Por qué multiplicamos por 38 la caída?", [
      paso("Usamos la definición: la caída es relativa a la tensión nominal de baja.", r`U_{20} = U_2 + \Delta u\,U_{2n}`),
      paso("Sustituimos y pasamos a alta.", r`U_1 = 37{,}56\cdot\frac{230}{38} \approx 227{,}3\ \text{kV}`),
    ], "La caída en kilovoltios es 0,041·38 ≈ 1,56 kV.")],
    [3, duda("ap-p4-pcu", "¿Por qué las pérdidas son ε_Rcc·S_n?", [
      paso("Recordamos que ε_Rcc es P_cc entre S_n.", r`P_{cc} = \varepsilon_{Rcc}\,S_n = 0{,}005\cdot 120 = 0{,}6\ \text{MW}`),
      paso("Escalamos a media carga.", r`P_{Cu} = 0{,}25\cdot 0{,}6 = 0{,}15\ \text{MW}`),
    ], "Al 50 % de carga, el 25 % de las pérdidas nominales.")],
    [4, duda("ap-p4-i2n", "¿Para qué la corriente nominal?", [
      paso("Calculamos la corriente nominal de baja.", r`I_{2n} = \frac{120\cdot 10^6}{\sqrt3\cdot 38\,000} \approx 1\,823\ \text{A}`),
      paso("Vemos que a media carga circulan unos 912 A.", r`I_2 = 0{,}5\cdot 1\,823`),
    ], "La necesitamos para calcular la potencia entregada.")],
    [5, duda("ap-p4-p1", "¿Por qué sumamos las pérdidas a la potencia entregada?", [
      paso("Calculamos lo que entrega a la carga.", r`P_2 = \sqrt3\cdot 36\cdot 0{,}912\cdot 0{,}8 \approx 45{,}47\ \text{MW}`),
      paso("Sumamos el hierro y el cobre.", r`P_1 = 45{,}47 + 0{,}1 + 0{,}15 \approx 45{,}72\ \text{MW}`),
    ], "Lo que entra es lo que sale más lo que se pierde.")],
    [6, duda("ap-p4-u20", "¿Por qué la caída ahora es tan pequeña?", [
      paso("Calculamos la tensión de vacío con 222 kV.", r`U_{20} = 222\cdot\frac{38}{230} \approx 36{,}68\ \text{kV}`),
      paso("Restamos los 36 kV pedidos.", r`\Delta u = \frac{0{,}68}{38} \approx 1{,}79\,\%`),
    ], "Con menos tensión en alta, solo cabe una caída pequeña.")],
    [7, duda("ap-p4-ec1", "¿Por qué hay dos incógnitas?", [
      paso("Vemos que no sabemos ni la corriente ni el factor de potencia.", r`c,\ \varphi`),
      paso("Escribimos la caída con las dos.", r`c\,(0{,}005\cos\varphi + 0{,}13\sin\varphi) = 0{,}0179`),
    ], "Hace falta una segunda ecuación.")],
    [8, duda("ap-p4-ec2", "¿De dónde sale 0,6·c²?", [
      paso("Escribimos las pérdidas del cobre con c.", r`P_{Cu} = c^2 P_{cc} = 0{,}6\,c^2\ \text{MW}`),
      paso("Imponemos la misma potencia absorbida.", r`P_2 + 0{,}1 + 0{,}6\,c^2 = 45{,}72`),
    ], "El balance de potencias es la segunda ecuación.")],
    [9, duda("ap-p4-tantear", "¿Cómo se resuelve un sistema así?", [
      paso("Despejamos c de la primera en función de φ.", r`c = \frac{0{,}0179}{0{,}005\cos\varphi + 0{,}13\sin\varphi}`),
      paso("Probamos ángulos en la segunda hasta que cuadra.", r`\varphi \approx 16{,}9^\circ \;\Rightarrow\; c \approx 0{,}419`),
    ], "Se resuelve por tanteo o con la calculadora.")],
    ["resultado", duda("ap-p4-fp", "¿Por qué el factor de potencia sale más alto que 0,8?", [
      paso("Vemos que la caída tiene que ser pequeña: hace falta poco seno.", r`0{,}13\sin\varphi\ \text{pequeño}`),
      paso("Comparamos con el apartado a.", r`\cos\varphi = 0{,}957 > 0{,}8`),
    ], "Para dar la misma potencia con menos caída, la carga tiene que ser casi resistiva.")],
  ]),

  // ── Problemas propuestos A.7 ──────────────────────────────────────────
  ejercicio(8, "ap-prop-a7", [
    ["enunciado", duda("ap-p7-datos", "¿Qué significan r_cc y x_cc?", [
      paso("Leemos las dos partes de la tensión de cortocircuito.", r`\varepsilon_{Rcc} = 1\,\%,\quad \varepsilon_{Xcc} = 5\,\%`),
      paso("Calculamos el total si hace falta.", r`\varepsilon_{cc} = \sqrt{1 + 25} \approx 5{,}1\,\%`),
    ], "Son las caídas relativas en la resistencia y en la reactancia.")],
    [1, duda("ap-p7-c", "¿Por qué c = 0,75?", [
      paso("Calculamos la corriente de la carga.", r`I_2 = \frac{5\,715\,000}{\sqrt3\cdot 400\cdot 0{,}8} \approx 10{,}3\ \text{kA}`),
      paso("Dividimos entre la nominal.", r`c = \frac{10{,}3}{13{,}75} \approx 0{,}75`),
    ], "Va al 75 % de su corriente nominal.")],
    [2, duda("ap-p7-caida", "¿Cómo sale 2,85 %?", [
      paso("Sumamos las dos partes con su función.", r`1\cdot 0{,}8 + 5\cdot 0{,}6 = 3{,}8`),
      paso("Multiplicamos por c.", r`0{,}75\cdot 3{,}8 = 2{,}85\,\%`),
    ], "Con carga inductiva los dos términos suman.")],
    [3, duda("ap-p7-u1", "¿Por qué queda por debajo de 20 kV?", [
      paso("Calculamos la tensión de vacío necesaria.", r`U_{20} = 400 + 12 = 412\ \text{V} < 420\ \text{V}`),
      paso("Pasamos a alta.", r`U_1 \approx 19{,}6\ \text{kV}`),
    ], "Se pide 400 V en la carga, menos que los 420 V nominales.")],
    [4, duda("ap-p7-pcc", "¿De dónde sale P_cc = 100 kW?", [
      paso("Multiplicamos la parte resistiva por la potencia.", r`P_{cc} = 0{,}01\cdot 10\,000 = 100\ \text{kW}`),
      paso("Escalamos con c².", r`P_{Cu} = 0{,}5625\cdot 100 \approx 56{,}3\ \text{kW}`),
    ], "ε_Rcc·S_n son las pérdidas del cobre nominales.")],
    [5, duda("ap-p7-eta", "¿Cómo sale 98,7 %?", [
      paso("Sumamos las pérdidas.", r`20 + 56{,}3 = 76{,}3\ \text{kW}`),
      paso("Dividimos.", r`\frac{5\,715}{5\,791{,}3} \approx 98{,}7\,\%`),
    ], "Pierde un 1,3 % de lo que entra.")],
    [6, duda("ap-p7-ecc", "¿Por qué el total es la raíz?", [
      paso("Recordamos que las dos caídas están a 90°.", r`\varepsilon_{cc}^2 = \varepsilon_{Rcc}^2 + \varepsilon_{Xcc}^2`),
      paso("Calculamos.", r`\sqrt{26} \approx 5{,}1\,\%`),
    ], "Se suman como los catetos de un triángulo.")],
    [7, duda("ap-p7-icc", "¿Por qué multiplicamos por 19,6/20?", [
      paso("Recordamos que la corriente de corto va con la tensión aplicada.", r`I_{cc} = \frac{U_1}{Z_{cc}}`),
      paso("Corregimos el corto nominal con la tensión real.", r`269{,}6\cdot 0{,}98 \approx 264\ \text{kA}`),
    ], "Alimentado a 19,6 kV la corriente de corto es un 2 % menor.")],
    ["resultado", duda("ap-p7-enorme", "¿264 kA no es muchísimo?", [
      paso("Comparamos con la corriente nominal.", r`\frac{264}{13{,}75} \approx 19{,}2`),
      paso("Vemos que es la nominal entre ε_cc: unas 20 veces.", r`\frac{1}{0{,}051} \approx 19{,}6`),
    ], "Es mucho, porque la corriente nominal de baja ya es enorme; por eso hacen falta protecciones.")],
  ]),

  // ── Problemas de clase A.6 ────────────────────────────────────────────
  ejercicio(9, "ap-clase-a6", [
    ["enunciado", duda("ap-c6-dyn", "¿Influye que sea Dyn11 en las cuentas?", [
      paso("Vemos que las cuentas van con tensiones y corrientes de línea.", r`S = \sqrt3\,U_L\,I_L`),
      paso("Recordamos que el índice horario solo desfasa las tensiones de baja.", r`11 \cdot 30^\circ = 330^\circ`),
    ], "No para la caída ni las tomas; importaría para conectarlo en paralelo con otro.")],
    [1, duda("ap-c6-erc", "¿De dónde sale el 1 %?", [
      paso("Dividimos las pérdidas eléctricas nominales entre la potencia.", r`\varepsilon_{Rcc} = \frac{6\,300}{630\,000} = 0{,}01`),
      paso("Usamos el triángulo para la reactiva.", r`\varepsilon_{Xcc} = \sqrt{36 - 1} \approx 5{,}9\,\%`),
    ], "La parte reactiva es casi toda la tensión de cortocircuito.")],
    [2, duda("ap-c6-i2", "¿Por qué la corriente se calcula con 395 V?", [
      paso("Recordamos que la potencia de la carga es con su tensión real.", r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi`),
      paso("Despejamos y comparamos con la nominal.", r`I_2 \approx 800\ \text{A},\quad c \approx 0{,}88`),
    ], "La corriente depende de la tensión que tiene la carga.")],
    [3, duda("ap-c6-caida", "¿Cómo sale 3,83 %?", [
      paso("Multiplicamos cada parte por su función.", r`1\cdot 0{,}8 + 5{,}9\cdot 0{,}6 = 4{,}35`),
      paso("Multiplicamos por el índice de carga.", r`0{,}88\cdot 4{,}35 \approx 3{,}83\,\%`),
    ], "Con carga inductiva los dos términos suman.")],
    [4, duda("ap-c6-u20", "¿Para qué calculamos la tensión de vacío?", [
      paso("Sumamos la caída a la tensión que queremos en la carga.", r`U_{20} = 395 + 15{,}3 \approx 410{,}3\ \text{V}`),
      paso("Vemos que es la tensión de vacío que tiene que dar la toma.", r`U_{20} = \frac{U_1}{r_t}`),
    ], "La toma se elige para conseguir esa tensión de vacío.")],
    [5, duda("ap-c6-elegir", "¿Por qué sale justo −2,5 %?", [
      paso("Dividimos la relación necesaria entre la nominal.", r`\frac{85{,}3}{87{,}5} \approx 0{,}975`),
      paso("Comparamos con las tomas.", r`0{,}975 = 1 - 0{,}025`),
    ], "Coincide con una toma, así que la tensión será prácticamente 395 V.")],
    [6, duda("ap-c6-toma5", "¿Por qué con −5 % la caída tiene que ser mayor?", [
      paso("Calculamos la tensión de vacío con menos espiras en alta.", r`U_{20} = \frac{35\,000}{83{,}1} \approx 421\ \text{V}`),
      paso("Imponemos que en la carga sigan 395 V.", r`\Delta u = \frac{421 - 395}{400} = 6{,}5\,\%`),
    ], "Más tensión de vacío y la misma en carga exige más caída.")],
    [7, duda("ap-c6-despejar-c", "¿Por qué despejamos c de la caída?", [
      paso("Escribimos la caída con el mismo factor de potencia.", r`6{,}5 = c\cdot 4{,}35`),
      paso("Despejamos y multiplicamos por la nominal.", r`c \approx 1{,}5 \;\Rightarrow\; I_2 \approx 1{,}5\cdot 909 \approx 1\,360\ \text{A}`),
    ], "La caída es proporcional a la carga: más caída, más corriente.")],
    [8, duda("ap-c6-c1", "¿Por qué c = 1 en el apartado c?", [
      paso("Leemos el enunciado: la corriente tiene que ser la nominal.", r`I_2 = I_{2n} \;\Rightarrow\; c = 1`),
      paso("Calculamos la caída y la tensión de vacío.", r`\Delta u = 4{,}35\,\%,\quad U_{20} = 412{,}4\ \text{V}`),
    ], "Con plena carga la caída es la mayor.")],
    [9, duda("ap-c6-u1", "¿Por qué multiplicamos por 0,95·87,5?", [
      paso("Escribimos la relación de la toma −5 %.", r`r_t = 0{,}95\cdot 87{,}5 \approx 83{,}1`),
      paso("Pasamos la tensión de vacío a alta.", r`U_1 = 83{,}1\cdot 412{,}4 \approx 34{,}28\ \text{kV}`),
    ], "Con esa toma basta alimentar un poco por debajo de 35 kV.")],
    ["resultado", duda("ap-c6-resumen", "¿Qué relación hay entre los tres apartados?", [
      paso("Vemos que en los tres la carga está a 395 V con factor de potencia 0,8.", r`U_2 = 395\ \text{V}`),
      paso("Comparamos: la toma y la tensión de la red deciden cuánta carga cabe.", r`c = 0{,}88;\ 1{,}5;\ 1`),
    ], "Tensión de red, toma y carga están ligadas por la caída de tensión.")],
  ]),

  // ── Problemas extra 3 ─────────────────────────────────────────────────
  ejercicio(10, "ap-extra-3", [
    ["enunciado", duda("ap-e3-idea", "¿Qué tiene que ver el rendimiento máximo con la tensión?", [
      paso("Vemos que el rendimiento máximo fija el índice de carga.", r`c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`),
      paso("Con c ya podemos calcular la caída.", KAPP),
    ], "El dato del rendimiento máximo es una forma de dar c.")],
    [1, duda("ap-e3-copt", "¿Por qué sale justo 0,8?", [
      paso("Dividimos las pérdidas.", r`\frac{3{,}2}{5} = 0{,}64`),
      paso("Hacemos la raíz.", r`\sqrt{0{,}64} = 0{,}8`),
    ], "En ese punto el cobre pierde 3,2 kW, lo mismo que el hierro.")],
    [2, duda("ap-e3-erc", "¿De dónde sale el 5,9 %?", [
      paso("Calculamos la parte resistiva.", r`\varepsilon_{Rcc} = \frac{5}{500} = 1\,\%`),
      paso("Usamos el triángulo.", r`\sqrt{36 - 1} \approx 5{,}9\,\%`),
    ], "Casi toda la tensión de cortocircuito es reactiva.")],
    [3, duda("ap-e3-u2", "¿Por qué 400·(1 − Δu)?", [
      paso("Vemos que con tensión nominal y toma central en vacío hay 400 V.", r`U_{20} = 400\ \text{V}`),
      paso("Restamos la caída.", r`400\,(1 - 0{,}035) \approx 386\ \text{V}`),
    ], "En carga quedan 386 V.")],
    [4, duda("ap-e3-p2", "¿Por qué usamos 386 V y no 400 V?", [
      paso("Calculamos la potencia con la tensión real de la carga.", r`P_2 = \sqrt3\cdot 386\cdot 577\cdot 0{,}8`),
      paso("Sustituimos c·I_2n = 0,8·721,7 ≈ 577 A.", r`P_2 \approx 309\ \text{kW}`),
    ], "La potencia entregada lleva la tensión que tiene la carga.")],
    [5, duda("ap-e3-toma", "¿Por qué dividimos 400 entre 1,025?", [
      paso("Vemos que la toma +2,5 % añade espiras en alta.", r`r_t = 1{,}025\,r_{tn}`),
      paso("Dejamos la tensión nominal en alta: la de vacío baja.", r`U_{20} = \frac{400}{1{,}025} \approx 390{,}2\ \text{V}`),
    ], "Más espiras en alta bajan la tensión de baja.")],
    [6, duda("ap-e3-plena", "¿Por qué la caída es mayor ahora?", [
      paso("Vemos que trabaja a plena carga: c = 1.", r`\Delta u = 1\cdot 4{,}35\,\%`),
      paso("Restamos en voltios.", r`0{,}0435\cdot 400 = 17{,}4\ \text{V}`),
    ], "Con más carga y menos tensión de vacío, la salida baja hasta 372,8 V.")],
    ["resultado", duda("ap-e3-toma-mal", "¿Era buena idea la toma +2,5 %?", [
      paso("Comparamos con la toma central a plena carga.", r`400 - 17{,}4 = 382{,}6\ \text{V}`),
      paso("Vemos que la toma +2,5 % la deja aún más baja.", r`372{,}8 < 382{,}6`),
    ], "No: para compensar la caída habría que usar la toma −2,5 %.")],
  ]),

  // ── Problemas extra 5 ─────────────────────────────────────────────────
  ejercicio(11, "ap-extra-5", [
    ["enunciado", duda("ap-e5-tomas", "¿Qué significa 35 ± 3 × 2,5 %?", [
      paso("Leemos que hay tres tomas de 2,5 % a cada lado.", r`\pm 2{,}5;\ \pm 5;\ \pm 7{,}5\,\%`),
      paso("Vemos que la −7,5 % es la de menos espiras.", r`r_t = 0{,}925\,\frac{35}{10{,}5}`),
    ], "Siete posiciones en total.")],
    [1, duda("ap-e5-u20", "¿Por qué sube a 11,35 kV?", [
      paso("Dividimos la tensión de alta entre la relación de la toma.", r`U_{20} = \frac{35}{3{,}333\cdot 0{,}925}`),
      paso("Calculamos.", r`U_{20} = \frac{10{,}5}{0{,}925} \approx 11{,}35\ \text{kV}`),
    ], "Con menos espiras en alta, sube la tensión de baja.")],
    [2, duda("ap-e5-caida", "¿Por qué dividimos entre 10,5 y no entre 11,35?", [
      paso("Usamos la definición: la caída es relativa a la tensión nominal.", DU),
      paso("Sustituimos.", r`\frac{0{,}6}{10{,}5} \approx 5{,}7\,\%`),
    ], "La referencia siempre es U_2n.")],
    [3, duda("ap-e5-exc", "¿De dónde sale 7,95 %?", [
      paso("Calculamos la parte resistiva.", r`\frac{40}{2\,000} = 2\,\%`),
      paso("Usamos el triángulo.", r`\sqrt{8{,}2^2 - 4} \approx 7{,}95\,\%`),
    ], "Casi toda la tensión de cortocircuito es reactiva.")],
    [4, duda("ap-e5-c", "¿Por qué despejamos c?", [
      paso("Escribimos la caída con c como incógnita.", r`5{,}73 = c\,(2\cdot 0{,}8 + 7{,}95\cdot 0{,}6)`),
      paso("Dividimos.", r`c = \frac{5{,}73}{6{,}37} \approx 0{,}9`),
    ], "La caída es proporcional a la carga.")],
    [5, duda("ap-e5-p2", "¿Por qué aparece 10,75/10,5?", [
      paso("Escribimos la potencia con la corriente c·I_2n.", r`P_2 = \sqrt3\,U_2\,c\,I_{2n}\cos\varphi`),
      paso("Sustituimos I_2n = S_n/(√3·U_2n).", r`P_2 = \frac{U_2}{U_{2n}}\,c\,S_n\cos\varphi`),
    ], "La tensión real es un 2,4 % mayor que la nominal.")],
    [6, duda("ap-e5-eta", "¿Por qué 0,9²·40?", [
      paso("Escalamos las pérdidas del cobre.", r`0{,}81\cdot 40 = 32{,}4\ \text{kW}`),
      paso("Dividimos.", r`\frac{1\,472}{1\,514{,}4} \approx 97{,}2\,\%`),
    ], "Hierro 10 kW y cobre 32,4 kW.")],
    [7, duda("ap-e5-qcc", "¿Por qué Q_cc es c²·ε_Xcc·S_n?", [
      paso("Escribimos la reactiva de la reactancia serie.", r`Q_{cc} = X_{cc}\,I^2 = c^2\,X_{cc}\,I_n^2`),
      paso("Usamos que X_cc·I_n² = ε_Xcc·S_n.", r`Q_{cc} = 0{,}81\cdot 0{,}0795\cdot 2\,000 \approx 129\ \text{kvar}`),
    ], "Igual que las pérdidas del cobre, cambiando R por X.")],
    [8, duda("ap-e5-fp", "¿Por qué baja a 0,78?", [
      paso("Sumamos activas y reactivas.", r`P_1 = 1\,514\ \text{kW},\quad Q_1 = 1\,104 + 129 = 1\,233\ \text{kvar}`),
      paso("Calculamos el coseno.", r`\frac{1\,514}{1\,953} \approx 0{,}78`),
    ], "El transformador añade reactiva y empeora el factor de potencia.")],
    ["resultado", duda("ap-e5-errata", "¿Por qué no coincide con el 0,77 de los apuntes?", [
      paso("Revisamos la cuenta de los apuntes: ponen 36 kW de cobre.", r`0{,}9^2\cdot 40 = 32{,}4 \ne 36`),
      paso("Repetimos con 32,4 kW y todo cuadra.", r`\cos\varphi_1 \approx 0{,}776`),
    ], "Es una errata de los apuntes; el rendimiento sí lo calculan bien.")],
  ]),

  // ── Problemas extra 10 ────────────────────────────────────────────────
  ejercicio(12, "ap-extra-10", [
    ["enunciado", duda("ap-e10-datos", "¿Qué corriente nos dan?", [
      paso("Leemos que consume 371,8 A: es corriente de alta.", r`I_1 = 371{,}8\ \text{A}`),
      paso("Comparamos con la nominal de alta.", r`I_{1n} \approx 437{,}4\ \text{A}`),
    ], "Nos da el índice de carga.")],
    [1, duda("ap-e10-c", "¿Por qué c sale de las corrientes de alta?", [
      paso("Recordamos que el índice de carga vale igual en los dos lados.", r`c = \frac{I_1}{I_{1n}} = \frac{I_2}{I_{2n}}`),
      paso("Calculamos.", r`c = \frac{371{,}8}{437{,}4} = 0{,}85`),
    ], "Va al 85 % de carga.")],
    [2, duda("ap-e10-20kv", "¿Por qué la tensión de vacío es 20 kV?", [
      paso("Vemos que la red está a 60 kV, por debajo de los 66 nominales.", r`U_{20} = 60\cdot\frac{22}{66}`),
      paso("Calculamos.", r`U_{20} = 20\ \text{kV}`),
    ], "La red baja deja la tensión de vacío por debajo de 22 kV.")],
    [3, duda("ap-e10-caida", "¿Por qué la caída es tan grande?", [
      paso("Vemos que la tensión de cortocircuito es alta: 12 % reactiva.", r`\varepsilon_{Xcc} = 12\,\%`),
      paso("Calculamos.", r`0{,}85\,(2{,}4 + 7{,}2) = 8{,}16\,\%`),
    ], "Una caída del 8 % deja la carga a 18,2 kV.")],
    [4, duda("ap-e10-p2", "¿Por qué I_2n es 1 312 A?", [
      paso("Calculamos la corriente nominal de baja.", r`I_{2n} = \frac{50\cdot 10^6}{\sqrt3\cdot 22\,000} \approx 1\,312\ \text{A}`),
      paso("Calculamos la potencia.", r`P_2 \approx 28{,}13\ \text{MW}`),
    ], "Va al 85 % de esa corriente.")],
    [5, duda("ap-e10-eta", "¿Por qué el rendimiento es tan bajo?", [
      paso("Comparamos las pérdidas: el hierro es casi un megavatio.", r`0{,}844 + 1{,}084 \approx 1{,}93\ \text{MW}`),
      paso("Dividimos.", r`\frac{28{,}13}{30{,}06} \approx 93{,}6\,\%`),
    ], "Para un transformador de 50 MVA son pérdidas muy altas.")],
    [6, duda("ap-e10-q1", "¿Por qué la reactiva sale de S_1?", [
      paso("Calculamos la aparente con lo que se mide en la red.", r`S_1 = \sqrt3\cdot 60\cdot 0{,}3718 \approx 38{,}64\ \text{MVA}`),
      paso("Restamos la activa en cuadratura.", r`Q_1 = \sqrt{38{,}64^2 - 30{,}06^2} \approx 24{,}3\ \text{Mvar}`),
    ], "Usamos la tensión y la corriente medidas en la red.")],
    [7, duda("ap-e10-copt", "¿Por qué P_cc es 1,5 MW?", [
      paso("Multiplicamos la parte resistiva por la potencia.", r`P_{cc} = 0{,}03\cdot 50 = 1{,}5\ \text{MW}`),
      paso("Hacemos la raíz del cociente.", r`\sqrt{\frac{0{,}844}{1{,}5}} = 0{,}75`),
    ], "Con c = 0,75, la corriente de alta es unos 328 A.")],
    [8, duda("ap-e10-u20", "¿Por qué sumamos la caída a 19,26 kV?", [
      paso("Usamos la definición de la caída.", r`U_{20} = U_2 + \Delta u\,U_{2n}`),
      paso("Sustituimos con c = 0,75.", r`19{,}26 + 0{,}072\cdot 22 \approx 20{,}84\ \text{kV}`),
    ], "Esa es la tensión de vacío que tiene que dar la toma.")],
    [9, duda("ap-e10-toma", "¿Por qué −5 % si haría falta −4 %?", [
      paso("Comparamos con las tomas disponibles.", r`0{,}96:\ \text{entre}\ 0{,}95\ \text{y}\ 0{,}975`),
      paso("Calculamos la tensión con cada una.", r`-5\,\%:\ 19{,}47\ \text{kV};\quad -2{,}5\,\%:\ 18{,}93\ \text{kV}`),
    ], "La de −5 % queda más cerca de 19,26 kV.")],
    ["resultado", duda("ap-e10-resumen", "¿Por qué hace falta una toma negativa?", [
      paso("Vemos que la red está un 9 % por debajo de lo nominal.", r`\frac{60}{66} \approx 0{,}91`),
      paso("Quitamos espiras en alta para subir la tensión de baja.", r`t < 0`),
    ], "Con la red baja, las tomas negativas compensan.")],
  ]),
  // ── Problemas propuestos A.5 ──────────────────────────────────────────
  ejercicio(15, "ap-prop-a5", [
    ["enunciado", duda("ap-p5-idea", "¿Qué nos falta y qué tenemos?", [
      paso("Vemos que tenemos el rendimiento: con él sale todo lo que entra.", r`P_1 = \frac{P_2}{\eta}`),
      paso("Separamos las pérdidas: el cobre sale de la carga y el hierro es lo que falta.", r`P_{Fe} = P_1 - P_2 - P_{Cu}`),
    ], "El rendimiento cierra el balance.")],
    [1, duda("ap-p5-i2", "¿Por qué calculamos dos corrientes?", [
      paso("Calculamos la corriente de la carga con su tensión real.", r`I_2 = \frac{461\,000}{\sqrt3\cdot 400\cdot 0{,}85} \approx 782{,}8\ \text{A}`),
      paso("Calculamos la nominal con la tensión nominal.", r`I_{2n} = \frac{630\,000}{\sqrt3\cdot 420} \approx 866\ \text{A}`),
    ], "El cociente es el índice de carga.")],
    [2, duda("ap-p5-pcu", "¿Por qué el ensayo normalizado da P_cc?", [
      paso("Recordamos que el ensayo normalizado se hace con la corriente nominal.", r`P_{cc} = 6{,}5\ \text{kW}`),
      paso("Escalamos con el cuadrado de c.", r`P_{Cu} = 0{,}817\cdot 6{,}5 \approx 5{,}31\ \text{kW}`),
    ], "Normalizado significa con corriente nominal.")],
    [3, duda("ap-p5-p1", "¿Por qué dividimos entre el rendimiento?", [
      paso("Definimos el rendimiento.", r`\eta = \frac{P_2}{P_1}`),
      paso("Despejamos.", r`P_1 = \frac{461}{0{,}986} \approx 467{,}5\ \text{kW}`),
    ], "Lo que entra es lo que sale entre el rendimiento.")],
    [4, duda("ap-p5-s1", "¿Por qué S_1 es c·S_n?", [
      paso("Vemos que en el primario hay tensión nominal.", r`U_1 = U_{1n}`),
      paso("Despreciamos la corriente de vacío: la del primario es c veces la nominal.", r`S_1 = \sqrt3\,U_{1n}\,c\,I_{1n} = c\,S_n`),
    ], "Con la aparente y la activa sale la reactiva.")],
    [5, duda("ap-p5-pfe", "¿Por qué el hierro es lo que falta?", [
      paso("Escribimos el balance de potencias.", r`P_1 = P_2 + P_{Fe} + P_{Cu}`),
      paso("Despejamos.", r`P_{Fe} = 467{,}5 - 461 - 5{,}31 \approx 1{,}2\ \text{kW}`),
    ], "Del rendimiento salen las pérdidas totales; restando las del cobre quedan las del hierro.")],
    [6, duda("ap-p5-fp", "¿Por qué el factor de potencia baja de 0,85 a 0,82?", [
      paso("Dividimos la activa entre la aparente.", r`\cos\varphi_1 = \frac{467{,}5}{570} \approx 0{,}82`),
      paso("Recordamos que el transformador consume reactiva en su reactancia.", r`Q_1 > Q_2`),
    ], "La red ve un factor de potencia algo peor que la carga.")],
    ["resultado", duda("ap-p5-comprobar", "¿Cuadra la reactiva?", [
      paso("Calculamos la reactiva de la carga.", r`Q_2 = 461\cdot\frac{0{,}527}{0{,}85} \approx 286\ \text{kvar}`),
      paso("Restamos de la absorbida: el resto es la del transformador.", r`326 - 286 = 40\ \text{kvar}`),
    ], "El transformador consume unos 40 kvar en su dispersión y su magnetización.")],
  ]),

  // ── Problemas propuestos A.6 ──────────────────────────────────────────
  ejercicio(16, "ap-prop-a6", [
    ["enunciado", duda("ap-p6-cadena", "¿Cómo encadenamos los rendimientos?", [
      paso("Seguimos la potencia desde la carga hacia la red.", r`P_u \to P_2 \to P_1`),
      paso("Dividimos en cada paso por el rendimiento de esa máquina.", r`P_1 = \frac{P_u}{\eta_{motor}\,\eta_{trafo}}`),
    ], "Cada máquina pierde algo; vamos hacia atrás dividiendo.")],
    [1, duda("ap-p6-motor", "¿Por qué dividimos 200 entre 0,96?", [
      paso("Recordamos que 200 kW es lo que el motor da en el eje.", r`P_u = 200\ \text{kW}`),
      paso("Dividimos entre su rendimiento.", r`P_2 = \frac{200}{0{,}96} \approx 208{,}3\ \text{kW}`),
    ], "El motor toma más de lo que entrega.")],
    [2, duda("ap-p6-trafo", "¿Por qué volvemos a dividir?", [
      paso("Vemos que el transformador también tiene pérdidas.", r`\eta_{trafo} = 98{,}5\,\%`),
      paso("Dividimos.", r`P_1 = \frac{208{,}3}{0{,}985} \approx 211{,}5\ \text{kW}`),
    ], "Lo que toma de la red cubre las pérdidas de las dos máquinas.")],
    [3, duda("ap-p6-21kv", "¿Por qué usamos 21 kV y no 20 kV?", [
      paso("Leemos el enunciado: está conectado a 21 kV.", r`U_1 = 21\ \text{kV}`),
      paso("Despejamos la corriente.", r`I_1 = \frac{211\,500}{\sqrt3\cdot 21\,000\cdot 0{,}8} \approx 7{,}3\ \text{A}`),
    ], "La corriente depende de la tensión real.")],
    [4, duda("ap-p6-i2", "¿Por qué multiplicamos por 20 000/420?", [
      paso("Recordamos que las corrientes van al revés que las tensiones.", r`\frac{I_2}{I_1} = \frac{U_{1n}}{U_{2n}}`),
      paso("Multiplicamos.", r`I_2 = 7{,}27\cdot 47{,}6 \approx 346\ \text{A}`),
    ], "La relación de corrientes es la de espiras.")],
    [5, duda("ap-p6-q", "¿Se consume o se entrega reactiva?", [
      paso("Vemos que el factor de potencia de la red es inductivo.", r`\sin\varphi_1 = 0{,}6 > 0`),
      paso("Calculamos.", r`Q_1 = \sqrt3\cdot 21\,000\cdot 7{,}27\cdot 0{,}6 \approx 159\ \text{kvar}`),
    ], "Se consume de la red: el motor de inducción necesita magnetizarse.")],
    ["resultado", duda("ap-p6-carga", "¿Va cargado el transformador?", [
      paso("Calculamos la aparente.", r`S_1 = \frac{211{,}5}{0{,}8} \approx 264\ \text{kVA}`),
      paso("Comparamos con la nominal.", r`\frac{264}{300} \approx 0{,}88`),
    ], "Va al 88 % de su potencia nominal.")],
  ]),

  // ── Problemas extra 2 ─────────────────────────────────────────────────
  ejercicio(17, "ap-extra-2", [
    ["enunciado", duda("ap-e2-despreciables", "¿Qué supone que las pérdidas magnéticas sean despreciables?", [
      paso("Tomamos la rama de vacío como si no existiera.", r`P_0 \approx 0`),
      paso("Sumamos solo las pérdidas del cobre.", r`P_1 = P_2 + c^2 P_{cc}`),
    ], "Simplifica el balance de potencias.")],
    [1, duda("ap-e2-c1", "¿Por qué c = 1?", [
      paso("Leemos el enunciado: absorbe la corriente nominal del secundario.", r`I_2 = I_{2n}`),
      paso("Calculamos el índice de carga.", r`c = 1`),
    ], "Plena carga.")],
    [2, duda("ap-e2-u2", "¿Por qué partimos de 420 V?", [
      paso("Vemos que se alimenta a tensión nominal en la toma central.", r`U_{20} = U_{2n} = 420\ \text{V}`),
      paso("Restamos la caída.", r`420\,(1 - 0{,}044) \approx 401{,}5\ \text{V}`),
    ], "Toma central y tensión nominal dan la tensión nominal en vacío.")],
    [3, duda("ap-e2-q2", "¿Por qué Q_2 lleva el seno?", [
      paso("Recordamos que la reactiva es la parte en cuadratura.", r`Q = \sqrt3\,U\,I\sin\varphi`),
      paso("Usamos el seno 0,6.", r`Q_2 = 612\cdot\frac{0{,}6}{0{,}8} \approx 459\ \text{kvar}`),
    ], "Q = P·tg φ con tg φ = 0,75.")],
    [4, duda("ap-e2-p1", "¿Por qué P_cc es 8 kW?", [
      paso("Multiplicamos la parte resistiva por la potencia.", r`P_{cc} = 0{,}01\cdot 800 = 8\ \text{kW}`),
      paso("Sumamos.", r`P_1 = 612 + 8 = 620\ \text{kW}`),
    ], "A plena carga, el cobre pierde las nominales.")],
    [5, duda("ap-e2-q1", "¿Por qué la aparente del primario es la nominal?", [
      paso("Vemos que hay tensión nominal en alta.", r`U_1 = U_{1n}`),
      paso("Despreciamos la corriente de vacío: la del primario es la nominal.", r`I_1 = I_{1n} \;\Rightarrow\; S_1 = S_n`),
    ], "Con S_1 y P_1 sale Q_1.")],
    [6, duda("ap-e2-toma", "¿Por qué la toma +2,5 % baja la tensión?", [
      paso("Vemos que hay un 2,5 % más de espiras en alta.", r`r_t = 1{,}025\,\frac{20\,000}{420}`),
      paso("Dejamos la misma tensión en alta: baja la de vacío.", r`U_{20} = \frac{420}{1{,}025} \approx 409{,}8\ \text{V}`),
    ], "Más espiras en alta, menos voltios por espira.")],
    [7, duda("ap-e2-p2", "¿Por qué baja la potencia si la corriente es la misma?", [
      paso("Comparamos las tensiones en la carga.", r`391{,}3 < 401{,}5\ \text{V}`),
      paso("Calculamos la nueva potencia.", r`P_2 \approx 596\ \text{kW}`),
    ], "Misma corriente con menos tensión es menos potencia.")],
    ["resultado", duda("ap-e2-q-trafo", "¿Cuánta reactiva consume el transformador?", [
      paso("Restamos la de la carga de la absorbida.", r`506 - 459 = 47\ \text{kvar}`),
      paso("Comparamos con c²·ε_Xcc·S_n.", r`1\cdot 0{,}06\cdot 800 = 48\ \text{kvar}`),
    ], "Unos 48 kvar, los de su reactancia de dispersión.")],
  ]),

  // ── Problemas extra 9 ─────────────────────────────────────────────────
  ejercicio(18, "ap-extra-9", [
    ["enunciado", duda("ap-e9-sin-sn", "¿Por qué no nos dan la potencia nominal?", [
      paso("Vemos que nos dan la corriente y el índice de carga.", r`I_2 = 1\,963\ \text{A},\quad c = 0{,}85`),
      paso("Dividimos y sale la nominal.", r`I_{2n} = \frac{1\,963}{0{,}85}`),
    ], "Hay que sacarla: es de 1 600 kVA.")],
    [1, duda("ap-e9-caida", "¿Cómo sale 4,25 %?", [
      paso("Sumamos las dos partes con su función.", r`1\cdot 0{,}8 + 7\cdot 0{,}6 = 5`),
      paso("Multiplicamos por c.", r`0{,}85\cdot 5 = 4{,}25\,\%`),
    ], "Con carga inductiva los dos términos suman.")],
    [2, duda("ap-e9-u20", "¿Por qué 370 V?", [
      paso("Vemos que está alimentado a 18,5 kV en la toma nominal.", r`U_{20} = 18\,500\cdot\frac{400}{20\,000}`),
      paso("Restamos la caída.", r`U_2 = 370 - 0{,}0425\cdot 400 = 353\ \text{V}`),
    ], "Con la red baja, la carga queda muy por debajo de 400 V.")],
    [3, duda("ap-e9-perdidas", "¿Cómo salen las pérdidas del rendimiento?", [
      paso("Despejamos lo que entra.", r`P_1 = \frac{P_2}{\eta} \approx 983\ \text{kW}`),
      paso("Restamos lo que sale.", r`983 - 960 \approx 23\ \text{kW}`),
    ], "Las pérdidas son la diferencia.")],
    [4, duda("ap-e9-sn", "¿Por qué S_n con 400 V?", [
      paso("Usamos la tensión nominal, no la real: la potencia nominal es de placa.", r`S_n = \sqrt3\,U_{2n}\,I_{2n}`),
      paso("Calculamos.", r`\sqrt3\cdot 400\cdot 2\,309 \approx 1\,600\ \text{kVA}`),
    ], "Un transformador de 1 600 kVA.")],
    [5, duda("ap-e9-qcc", "¿Por qué la reactiva del transformador es solo Q_cc?", [
      paso("Escribimos la reactiva de la dispersión.", r`Q_{cc} = c^2\,\varepsilon_{Xcc}\,S_n`),
      paso("Vemos que la de magnetización no se puede calcular: no nos dan la corriente de vacío.", r`Q_0 \approx 0`),
    ], "La despreciamos frente a la de dispersión.")],
    [6, duda("ap-e9-q1", "¿Por qué no usamos la tangente de la carga?", [
      paso("Sumamos la reactiva de la carga y la del transformador.", r`Q_1 = Q_2 + Q_{cc}`),
      paso("Vemos que con P_1·tg φ supondríamos que el transformador no consume reactiva.", r`Q_1 \ne P_1\tan\varphi`),
    ], "Los apuntes la calculan así y sale 0,8; es una simplificación.")],
    [7, duda("ap-e9-fp", "¿Por qué baja de 0,8?", [
      paso("Calculamos el coseno con lo que entra.", r`\frac{983}{1\,268} \approx 0{,}775`),
      paso("Comparamos con el de la carga.", r`0{,}775 < 0{,}8`),
    ], "El transformador añade reactiva.")],
    [8, duda("ap-e9-toma", "¿Por qué la tensión sube tanto con la toma −5 %?", [
      paso("Vemos que la red está a 20 kV y la toma quita espiras.", r`U_{20} = \frac{400}{0{,}95} \approx 421{,}1\ \text{V}`),
      paso("Calculamos el índice de carga con la nueva corriente.", r`c = \frac{1\,155}{2\,309} = 0{,}5`),
    ], "Más tensión de red y menos espiras: sube la tensión de vacío.")],
    [9, duda("ap-e9-u2", "¿Cómo sale 411,1 V?", [
      paso("Calculamos la caída con c = 0,5.", r`0{,}5\cdot 5 = 2{,}5\,\%`),
      paso("Restamos en voltios.", r`421{,}1 - 10 \approx 411{,}1\ \text{V}`),
    ], "Con menos carga, menos caída.")],
    [10, duda("ap-e9-pcc", "¿De dónde sacamos P_cc?", [
      paso("Restamos el hierro de las pérdidas del apartado a.", r`P_{Cu} = 23 - 11{,}56 \approx 11{,}44\ \text{kW}`),
      paso("Escalamos a plena carga.", r`P_{cc} = \frac{11{,}44}{0{,}85^2} \approx 15{,}8\ \text{kW}`),
    ], "Coincide con ε_Rcc·S_n = 16 kW: cuadra.")],
    [11, duda("ap-e9-s1", "¿Por qué sumamos el hierro si los apuntes no lo hacen?", [
      paso("Recordamos que las pérdidas del hierro existen con cualquier carga.", r`P_{Fe} = 11{,}56\ \text{kW}`),
      paso("Calculamos la aparente con todo.", r`S_1 = \sqrt{673^2 + 521^2} \approx 852\ \text{kVA}`),
    ], "Sin el hierro saldría 842,5 kVA, como en los apuntes.")],
    ["resultado", duda("ap-e9-errata", "¿Qué erratas tienen los apuntes en este problema?", [
      paso("Revisamos el apartado b: usan la tangente de la carga.", r`Q_1 = P_1\tan\varphi`),
      paso("Revisamos el e: olvidan el hierro y escriben MVA.", r`842{,}48\ \text{MVA} \to \text{kVA}`),
    ], "Las corregimos: 81 kvar, factor de potencia 0,775 y unos 852 kVA.")],
  ]),

  // ── Problemas de clase A.4 ────────────────────────────────────────────
  ejercicio(19, "ap-clase-a4", [
    ["enunciado", duda("ap-c4-paralelo", "¿Qué tienen que cumplir para ir en paralelo?", [
      paso("Exigimos la misma relación de transformación: los dos son 22 000/400 V.", r`r_{tA} = r_{tB}`),
      paso("Vemos que el reparto depende de las impedancias de cortocircuito.", r`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB}`),
    ], "Misma relación y mismo grupo; la impedancia decide el reparto.")],
    [1, duda("ap-c4-misma-caida", "¿Por qué tienen la misma caída?", [
      paso("Vemos que los dos están conectados a las mismas barras a la entrada y a la salida.", r`U_{1A} = U_{1B},\quad U_{2A} = U_{2B}`),
      paso("Escribimos la caída de cada uno, proporcional a c por su impedancia.", r`\Delta u \approx c\,\varepsilon_{cc}`),
    ], "Misma tensión a los dos lados implica misma caída.")],
    [2, duda("ap-c4-suma", "¿Por qué sumamos las potencias aparentes?", [
      paso("Suponemos que los dos tienen el mismo ángulo de impedancia: sus corrientes van en fase.", r`\vec S_L = \vec S_A + \vec S_B`),
      paso("Sumamos los módulos y despejamos c.", r`1{,}44 = 1{,}8\,c \;\Rightarrow\; c = 0{,}8`),
    ], "Es la aproximación habitual de los apuntes.")],
    [3, duda("ap-c4-proporcional", "¿Por qué el reparto va en proporción a la potencia?", [
      paso("Vemos que con impedancias iguales los dos van al mismo índice de carga.", r`c_A = c_B = 0{,}8`),
      paso("Multiplicamos por cada potencia nominal.", r`S_A = 0{,}8\cdot 1,\quad S_B = 0{,}8\cdot 0{,}8`),
    ], "Es el reparto ideal: ninguno se sobrecarga antes que el otro.")],
    [4, duda("ap-c4-mas-cargado", "¿Por qué va más cargado el de menor impedancia?", [
      paso("Igualamos las caídas.", r`5{,}5\,c_A = 4{,}5\,c_B`),
      paso("Despejamos: para la misma caída, el de impedancia menor necesita más corriente.", r`c_B = 1{,}222\,c_A`),
    ], "Su camino ofrece menos oposición: por él pasa más carga.")],
    [5, duda("ap-c4-resolver", "¿Cómo sale c_A = 0,728?", [
      paso("Sustituimos c_B en la suma de potencias.", r`1{,}44 = c_A + 0{,}978\,c_A = 1{,}978\,c_A`),
      paso("Dividimos.", r`c_A = \frac{1{,}44}{1{,}978} \approx 0{,}728`),
    ], "Una ecuación de primer grado.")],
    [6, duda("ap-c4-casi-iguales", "¿Por qué dan casi lo mismo si uno es más grande?", [
      paso("Vemos que B, más pequeño, tiene menos impedancia y va más cargado.", r`c_B \approx 0{,}89 > c_A \approx 0{,}728`),
      paso("Multiplicamos: las dos potencias se acercan.", r`0{,}728 \approx 0{,}712\ \text{MVA}`),
    ], "La impedancia compensa la diferencia de tamaño.")],
    [7, duda("ap-c4-limite", "¿Por qué el límite es c_B = 1?", [
      paso("Comparamos los índices: B siempre va más cargado.", r`c_B = 1{,}222\,c_A > c_A`),
      paso("Ponemos B al 100 % y calculamos A.", r`c_A = \frac{4{,}5}{5{,}5} \approx 0{,}818`),
    ], "El primero que llega a plena carga marca el máximo.")],
    [8, duda("ap-c4-perdida", "¿Cuánta potencia se desaprovecha?", [
      paso("Restamos de la instalada.", r`1\,800 - 1\,618 = 182\ \text{kVA}`),
      paso("Calculamos el porcentaje.", r`\frac{182}{1\,800} \approx 10\,\%`),
    ], "Un 10 % de la potencia instalada no se puede usar.")],
    ["resultado", duda("ap-c4-iguales", "¿Cómo se aprovecharía todo?", [
      paso("Imponemos que los dos lleguen a plena carga a la vez.", r`c_A = c_B = 1`),
      paso("Vemos que eso exige la misma impedancia.", r`\varepsilon_{ccA} = \varepsilon_{ccB} \;\Rightarrow\; S_{\max} = 1\,800\ \text{kVA}`),
    ], "Con impedancias iguales se usaría toda la potencia instalada.")],
  ]),

  // ── Problemas de clase A.5 ────────────────────────────────────────────
  ejercicio(20, "ap-clase-a5", [
    ["enunciado", duda("ap-c5-esquema", "¿Cómo planteamos un esquema con tantos elementos?", [
      paso("Dibujamos el unifilar: red, A, línea y B en paralelo con C hasta la carga.", r`\text{red} \to A \to L \to B\parallel C`),
      paso("Pasamos todo a por unidad en una base común: así desaparecen las relaciones de transformación.", r`z_T = z_A + z_L + z_B\parallel z_C`),
    ], "Por unidad todo queda como una impedancia en serie.")],
    [1, duda("ap-c5-bases", "¿Por qué 6 MVA y tres tensiones base?", [
      paso("Elegimos la potencia de A: así su impedancia no cambia.", r`S_b = 6\ \text{MVA}`),
      paso("Tomamos la tensión nominal de cada zona.", r`66;\ 22;\ 0{,}4\ \text{kV}`),
    ], "La potencia base es una sola; las tensiones, una por zona.")],
    [2, duda("ap-c5-linea", "¿Por qué la línea va con la base de 22 kV?", [
      paso("Vemos que la línea está entre A y B, en la zona de 22 kV.", r`Z_b = \frac{22^2}{6} \approx 80{,}67\ \Omega`),
      paso("Dividimos su impedancia.", r`z_L = \frac{0{,}3 + j\,0{,}1}{80{,}67}`),
    ], "Cada elemento usa la base de su zona.")],
    [3, duda("ap-c5-cambio", "¿Por qué multiplicamos por 3?", [
      paso("Recordamos el cambio de base: la impedancia por unidad va con la potencia base.", r`z_{nueva} = z\,\frac{S_b}{S_n} = z\,\frac{6}{2}`),
      paso("Aplicamos a B.", r`z_B = (1 + j\,5)\cdot 3 = 3 + j\,15\,\%`),
    ], "Un transformador pequeño visto en una base grande tiene más impedancia por unidad.")],
    [4, duda("ap-c5-paralelo", "¿Por qué el paralelo sale tan fácil?", [
      paso("Vemos que z_C = 1,6·z_B: tienen el mismo ángulo.", r`z_C = 1{,}6\,z_B`),
      paso("Aplicamos producto entre suma.", r`\frac{z_B\cdot 1{,}6\,z_B}{2{,}6\,z_B} = \frac{1{,}6}{2{,}6}\,z_B \approx 0{,}615\,z_B`),
    ], "Con el mismo ángulo el paralelo es un número por z_B.")],
    [5, duda("ap-c5-serie", "¿Por qué sumamos partes reales e imaginarias por separado?", [
      paso("Recordamos que las impedancias en serie se suman como complejos.", r`(a + j\,b) + (c + j\,d) = (a + c) + j\,(b + d)`),
      paso("Sumamos las tres.", r`z_T \approx 4{,}22 + j\,18{,}35\,\%`),
    ], "La parte real es la resistiva total y la imaginaria, la reactiva.")],
    [6, duda("ap-c5-c", "¿Por qué c = 3,5/6?", [
      paso("Recordamos que la impedancia total está en la base de 6 MVA.", r`c = \frac{S}{S_b}`),
      paso("Sustituimos la carga.", r`c = \frac{3{,}5}{6} \approx 0{,}583`),
    ], "El índice de carga tiene que ir en la misma base que la impedancia.")],
    [7, duda("ap-c5-rt-total", "¿Por qué la relación es 66 000/400?", [
      paso("Vemos que hay dos transformadores en cadena: A y B∥C.", r`r_t = \frac{66}{22}\cdot\frac{22}{0{,}4} = \frac{66\,000}{400} = 165`),
      paso("Pasamos la tensión de vacío de baja a la red.", r`U_1 = 165\cdot 423{,}6 \approx 70\ \text{kV}`),
    ], "Por unidad, la relación total es el producto de las relaciones.")],
    [8, duda("ap-c5-rt-necesaria", "¿Qué significa 0,944?", [
      paso("Calculamos la relación que daría justo 390 V con 66 kV.", r`r_t = \frac{66\,000}{423{,}6} \approx 155{,}8`),
      paso("Comparamos con la nominal.", r`\frac{155{,}8}{165} \approx 0{,}944`),
    ], "Haría falta un 5,6 % menos de espiras en alta de A.")],
    [9, duda("ap-c5-toma", "¿Por qué −5 % y no −2,5 %?", [
      paso("Comparamos las tomas con 0,944.", r`|0{,}95 - 0{,}944| = 0{,}006 < |0{,}975 - 0{,}944| = 0{,}031`),
      paso("Elegimos la más cercana.", r`t = -5\,\%`),
    ], "La de −5 % es la que más se acerca a lo necesario.")],
    [10, duda("ap-c5-reparto", "¿Por qué el reparto usa los módulos de z_B y z_C?", [
      paso("Igualamos las caídas de B y C, cada uno en su propia base.", r`c_B\,|z_B| = c_C\,|z_C|`),
      paso("Calculamos los módulos.", r`|z_B| \approx 5{,}10\,\%,\quad |z_C| \approx 8{,}16\,\%`),
    ], "Como tienen el mismo ángulo, basta con los módulos.")],
    [11, duda("ap-c5-cc", "¿Cómo salen c_C y c_B?", [
      paso("Sustituimos c_B = 1,6·c_C en la suma de potencias.", r`3{,}5 = 2\cdot 1{,}6\,c_C + 2\,c_C = 5{,}2\,c_C`),
      paso("Despejamos.", r`c_C \approx 0{,}673,\quad c_B \approx 1{,}077`),
    ], "B va por encima de su nominal.")],
    [12, duda("ap-c5-sobrecarga", "¿Es un problema que B pase de 2 MVA?", [
      paso("Comparamos con su potencia nominal.", r`2{,}15 > 2\ \text{MVA}`),
      paso("Calculamos la sobrecarga.", r`c_B - 1 \approx 7{,}7\,\%`),
    ], "Sí: B se calentaría por encima de lo previsto aunque el conjunto tenga 4 MVA.")],
    ["resultado", duda("ap-c5-resumen", "¿Por qué la toma de A no cambia el reparto entre B y C?", [
      paso("Vemos que B y C están en paralelo detrás de A: reciben la misma tensión.", r`U_B = U_C`),
      paso("Recordamos que el reparto solo depende de sus impedancias.", r`c_B\,|z_B| = c_C\,|z_C|`),
    ], "La toma de A sube o baja la tensión de los dos a la vez; el reparto sigue igual.")],
  ]),

  // ── Problemas propuestos A.8 ──────────────────────────────────────────
  ejercicio(21, "ap-prop-a8", [
    ["enunciado", duda("ap-p8-modulos", "¿Qué valor de z_cc usamos en el paralelo?", [
      paso("Vemos que nos dan las impedancias como complejos.", r`1 + j\,6\,\%,\quad 1 + j\,4{,}5\,\%`),
      paso("Usamos su módulo para igualar caídas.", r`|\varepsilon_{cc}| = \sqrt{\varepsilon_R^2 + \varepsilon_X^2}`),
    ], "El reparto aproximado va con los módulos.")],
    [1, duda("ap-p8-c", "¿Por qué c = 0,8?", [
      paso("Calculamos la corriente nominal de baja.", r`I_{2n} = \frac{800\,000}{\sqrt3\cdot 420} \approx 1\,100\ \text{A}`),
      paso("Dividimos la de la carga.", r`c = \frac{880}{1\,100} = 0{,}8`),
    ], "Va al 80 % de carga.")],
    [2, duda("ap-p8-u2", "¿Por qué la tensión en carga es 420·(1 − Δu)?", [
      paso("Vemos que con tensión nominal en alta, en vacío hay 420 V.", r`U_{20} = 420\ \text{V}`),
      paso("Restamos la caída.", r`U_2 = 420\,(1 - 0{,}0352) \approx 405{,}2\ \text{V}`),
    ], "La caída se resta a la tensión de vacío.")],
    [3, duda("ap-p8-pcu", "¿Por qué P_cc es 8 kW?", [
      paso("Multiplicamos la parte resistiva por la potencia.", r`P_{cc} = 0{,}01\cdot 800 = 8\ \text{kW}`),
      paso("Escalamos con c².", r`P_{Cu} = 0{,}64\cdot 8 = 5{,}12\ \text{kW}`),
    ], "La parte real de z_cc da las pérdidas del cobre.")],
    [4, duda("ap-p8-p1", "¿Por qué sumamos 1,6 kW?", [
      paso("Recordamos que las pérdidas magnéticas son las del hierro.", r`P_{Fe} = 1{,}6\ \text{kW}`),
      paso("Sumamos todo.", r`P_1 = 494 + 1{,}6 + 5{,}12 \approx 501\ \text{kW}`),
    ], "Los apuntes lo redondean a 500 kW.")],
    [5, duda("ap-p8-modulo", "¿Por qué hacemos la raíz?", [
      paso("Calculamos el módulo de cada impedancia.", r`\sqrt{1 + 36} \approx 6{,}08,\quad \sqrt{1 + 20{,}25} \approx 4{,}61`),
      paso("Usamos los módulos para igualar caídas.", r`c_1\cdot 6{,}08 = c_2\cdot 4{,}61`),
    ], "La caída va con el módulo de la impedancia.")],
    [6, duda("ap-p8-c2", "¿Por qué c_2 = 1?", [
      paso("Vemos que el de 630 kVA tiene menos impedancia: va más cargado.", r`c_2 = \frac{6{,}08}{4{,}61}\,c_1 > c_1`),
      paso("Lo ponemos a plena carga.", r`c_2 = 1 \;\Rightarrow\; c_1 \approx 0{,}758`),
    ], "Limita el que primero llega a su nominal.")],
    [7, duda("ap-p8-smax", "¿Por qué la potencia activa es 989 kW?", [
      paso("Sumamos las aparentes.", r`S = 0{,}758\cdot 800 + 630 \approx 1\,236\ \text{kVA}`),
      paso("Multiplicamos por el factor de potencia.", r`P = 1\,236\cdot 0{,}8 \approx 989\ \text{kW}`),
    ], "Los apuntes dan 1 240 kVA o 990 kW.")],
    [8, duda("ap-p8-eta1", "¿Por qué el rendimiento lleva 0,758²?", [
      paso("Escalamos las pérdidas del cobre con el índice de carga de ese transformador.", r`P_{Cu1} = 0{,}758^2\cdot 8 \approx 4{,}6\ \text{kW}`),
      paso("Calculamos la potencia útil.", r`P_1 = 0{,}758\cdot 800\cdot 0{,}8 \approx 485\ \text{kW}`),
    ], "Cada transformador tiene su propio índice de carga.")],
    [9, duda("ap-p8-eta2", "¿Por qué el segundo rinde menos?", [
      paso("Calculamos sus pérdidas a plena carga.", r`1{,}4 + 6{,}3 = 7{,}7\ \text{kW}`),
      paso("Comparamos: va a plena carga, donde el cobre pierde más.", r`\frac{7{,}7}{504} \approx 1{,}5\,\%`),
    ], "Va al 100 %; el otro al 76 %, más cerca de su máximo rendimiento.")],
    ["resultado", duda("ap-p8-mejorar", "¿Cómo se aprovecharían los 1 430 kVA?", [
      paso("Imponemos que los dos lleguen a la vez a plena carga.", r`c_1 = c_2 = 1`),
      paso("Vemos que hace falta el mismo módulo de impedancia.", r`|\varepsilon_{cc1}| = |\varepsilon_{cc2}|`),
    ], "Con impedancias distintas se pierden unos 190 kVA.")],
  ]),

  // ── Problemas extra 1 ─────────────────────────────────────────────────
  ejercicio(22, "ap-extra-1", [
    ["enunciado", duda("ap-e1-toma", "¿Qué cambia la toma −2,5 %?", [
      paso("Vemos que el devanado de alta tiene un 2,5 % menos de espiras.", r`r_t = 0{,}975\,\frac{20\,000}{420}`),
      paso("Dejamos la misma tensión en alta: sube la de baja.", r`U_{20} = \frac{420}{0{,}975}`),
    ], "La tensión de vacío sube un 2,6 %.")],
    [1, duda("ap-e1-u20", "¿Cómo sale 430,8 V?", [
      paso("Dividimos la tensión de alta entre la relación de la toma.", r`U_{20} = \frac{20\,000}{47{,}62\cdot 0{,}975}`),
      paso("Calculamos.", r`U_{20} \approx 430{,}8\ \text{V}`),
    ], "Más que los 420 V nominales.")],
    [2, duda("ap-e1-c", "¿Por qué la nominal es 1 100 A?", [
      paso("Calculamos con la potencia y la tensión nominal de baja.", r`I_{2n} = \frac{800\,000}{\sqrt3\cdot 420} \approx 1\,100\ \text{A}`),
      paso("Dividimos la de la carga.", r`c = \frac{880}{1\,100} = 0{,}8`),
    ], "Va al 80 % de carga.")],
    [3, duda("ap-e1-u2", "¿Por qué restamos la caída de 430,8?", [
      paso("Usamos la tensión de vacío de esta toma.", r`U_2 = U_{20} - \Delta u\,U_{2n}`),
      paso("Sustituimos.", r`430{,}8 - 0{,}0352\cdot 420 \approx 416\ \text{V}`),
    ], "La caída en voltios es la misma; cambia la tensión de partida.")],
    [4, duda("ap-e1-p1", "¿Por qué sale más que en el propuesto A.8?", [
      paso("Comparamos la tensión en la carga: con la toma es mayor.", r`416\ \text{V} > 405{,}2\ \text{V}`),
      paso("Multiplicamos por la misma corriente: más tensión es más potencia.", r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi`),
    ], "514 kW frente a 501 kW: la carga recibe más tensión.")],
    [5, duda("ap-e1-ratio", "¿Por qué dividimos 4,61 entre 6,08?", [
      paso("Igualamos las caídas.", r`c_1\cdot 6{,}08 = c_2\cdot 4{,}61`),
      paso("Despejamos el cociente.", r`\frac{c_1}{c_2} = \frac{4{,}61}{6{,}08} \approx 0{,}758`),
    ], "T1 va al 75,8 % de lo que va T2.")],
    [6, duda("ap-e1-st", "¿Por qué T2 va a plena carga?", [
      paso("Vemos que c_2 > c_1 siempre.", r`c_2 = 1{,}32\,c_1`),
      paso("Ponemos T2 al 100 % y sumamos.", r`S_T = 0{,}758\cdot 800 + 630 \approx 1\,236\ \text{kVA}`),
    ], "El de menor impedancia marca el límite.")],
    ["resultado", duda("ap-e1-toma-paralelo", "¿Se pueden poner en paralelo con tomas distintas?", [
      paso("Comparamos las relaciones: T1 en −2,5 % y T2 sin tomas.", r`r_{t1} \ne r_{t2}`),
      paso("Vemos que circularía corriente entre ellos incluso en vacío.", r`\Delta U \approx 2{,}5\,\%`),
    ], "Para el paralelo, T1 tendría que estar en su toma central; el apartado b lo supone así.")],
  ]),

  // ── Problemas de repaso; 1 ────────────────────────────────────────────
  ejercicio(13, "rep-1", [
    ["enunciado", duda("rep1-dyn", "¿Influye que sea Dyn11 en las cuentas?", [
      paso("Trabajamos por fase o con tensiones de línea: el índice horario solo fija el desfase.", r`\Delta u = \frac{U_{20} - U_2}{U_{2n}}`),
      paso("Usamos las tensiones de línea del secundario en todas las cuentas.", r`U_{2n} = 420\ \text{V}`),
    ], "No cambia nada en estas cuentas.")],
    [1, duda("rep1-c", "¿Por qué el índice de carga sale de la corriente?", [
      paso("Recordamos que el índice de carga compara corrientes, no potencias.", r`c = \frac{I_2}{I_{2n}}`),
      paso("Sacamos la corriente con la potencia, la tensión y el factor de potencia de la carga.", r`I_2 = \frac{P_2}{\sqrt3\,U_2\cos\varphi}`),
    ], "Sale c de 0,81.")],
    [2, duda("rep1-eta", "¿Por qué las pérdidas del cobre van con c al cuadrado?", [
      paso("Escribimos las pérdidas del cobre con la corriente.", r`P_{cu} = 3R\,I^2`),
      paso("Comparamos con las nominales.", r`P_{cu} = c^2\,P_{cc}`),
    ], "Con c de 0,81 son unos 5,25 kW.")],
    [3, duda("rep1-eps", "¿Por qué la parte resistiva es el 1 %?", [
      paso("Dividimos las pérdidas nominales del cobre entre la potencia nominal.", r`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n} = \frac{8}{800}`),
      paso("Completamos el triángulo con la tensión de cortocircuito.", r`\varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`),
    ], "Quedan 1 % y 4,9 %.")],
    [4, duda("rep1-u20", "¿Por qué la tensión de vacío es 420 V?", [
      paso("Alimentamos a la tensión nominal y en la toma nominal.", r`U_{20} = \frac{22\,000}{22\,000/420}`),
      paso("Calculamos la caída respecto a la nominal del secundario.", r`\Delta u = \frac{420 - 407{,}3}{420}`),
    ], "La caída es del 3 %.")],
    [5, duda("rep1-p2", "¿Por qué usamos la tensión de la carga y no la nominal?", [
      paso("Calculamos la potencia con lo que hay en bornes de la carga.", r`P_2 = \sqrt3\,U_2\,I_2\cos\varphi`),
      paso("Ponemos la corriente con el índice de carga.", r`I_2 = c\,I_{2n}`),
    ], "Salen unos 600 kW.")],
    [6, duda("rep1-u20c", "¿Por qué sumamos la caída a 411,5 V?", [
      paso("Vemos que en vacío la tensión sería la de carga más la caída.", r`U_{20} = U_2 + \Delta u\,U_{2n}`),
      paso("Calculamos la caída con el nuevo índice de carga.", r`c = \frac{825}{1\,100}`),
    ], "Hacen falta unos 422 V en vacío.")],
    [7, duda("rep1-toma", "¿Por qué la toma es negativa si la red está baja?", [
      paso("Necesitamos más tensión en el secundario con menos en el primario: bajamos la relación.", r`r_t = \frac{U_1}{U_{20}}`),
      paso("Comparamos con la relación nominal.", r`\frac{r_t}{r_{tn}} = 0{,}95`),
    ], "Menos espiras en el primario, toma de menos cinco por ciento.")],
    ["resultado", duda("rep1-res", "¿Por qué el rendimiento es tan alto?", [
      paso("Sumamos todas las pérdidas.", r`2 + 5{,}25 \approx 7{,}25\ \text{kW}`),
      paso("Comparamos con la potencia cedida.", r`\frac{7{,}25}{542{,}3} \approx 1{,}3\,\%`),
    ], "Las pérdidas son poco más del uno por ciento.")],
  ]),

  // ── Problemas de repaso; 2 ────────────────────────────────────────────
  ejercicio(14, "rep-2", [
    ["enunciado", duda("rep2-cap", "¿Qué cambia con una carga capacitiva?", [
      paso("Recordamos la fórmula de Kapp con el signo del seno.", KAPP),
      paso("Vemos que con carga capacitiva el seno cambia de signo.", r`\sin\varphi < 0`),
    ], "La caída puede salir negativa: la tensión sube con la carga.")],
    [1, duda("rep2-eps", "¿Cuál es la z de cortocircuito, el 5 o el 6 %?", [
      paso("Leemos el enunciado: el transformador tiene el 6 %.", r`\varepsilon_{cc} = 6\,\%`),
      paso("Separamos la parte resistiva con las pérdidas.", r`\varepsilon_{Rcc} = \frac{10}{1\,000} = 1\,\%`),
    ], "Usamos el 6 % del enunciado.")],
    [2, duda("rep2-du", "¿Por qué la caída sale negativa?", [
      paso("Restamos la parte de la reactancia, que pesa más.", r`0{,}8 - 5{,}92\cdot 0{,}6 < 0`),
      paso("Multiplicamos por el índice de carga.", r`c = 0{,}8`),
    ], "Sale menos 2,2 %.")],
    [3, duda("rep2-u1", "¿Por qué la tensión de vacío es menor que 420 V?", [
      paso("Despejamos la tensión de vacío con la caída negativa.", DU),
      paso("Pasamos al primario con la relación nominal.", r`U_1 = U_{20}\,\frac{22\,000}{420}`),
    ], "Basta alimentar a 21,52 kV.")],
    [4, duda("rep2-c", "¿Por qué el índice de carga es 0,5?", [
      paso("Comparamos la aparente con la nominal, a la tensión nominal.", r`c = \frac{S}{S_n} = \frac{500}{1\,000}`),
      paso("Calculamos la caída con carga inductiva.", KAPP),
    ], "Sale una caída del 2,17 %.")],
    [5, duda("rep2-toma", "¿Cómo elegimos la toma?", [
      paso("Despejamos la relación necesaria.", r`r_t = \frac{21\,350}{429{,}1}`),
      paso("Comparamos con la relación nominal.", r`1 + t = \frac{49{,}75}{52{,}38}`),
    ], "Sale justo la toma de menos cinco por ciento.")],
    ["resultado", duda("rep2-res", "¿Qué tensión quedaría en la carga con esa toma?", [
      paso("Calculamos la tensión de vacío con la toma.", r`U_{20} = \frac{21\,350}{22\,000\cdot 0{,}95/420} \approx 429\ \text{V}`),
      paso("Restamos la caída.", r`429 - 0{,}0217\cdot 420 \approx 420\ \text{V}`),
    ], "Quedan los 420 V pedidos.")],
  ]),
];
