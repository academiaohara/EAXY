import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 4 (Generadores II). */

export const W01_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Dos límites que se calientan
  [
    {
      id: "inducido-circulo",
      label: "¿Por qué el límite del inducido es una circunferencia centrada en el origen?",
      message: "Porque la corriente del estátor fija la potencia aparente máxima $|S| = \\sqrt{P^2 + Q^2} \\le S_n$.",
      detail: [
        String.raw`Con tensión de red $U$ constante, limitar la corriente del estátor a $I_n$ equivale a limitar la potencia aparente $S = \sqrt{3}\,U\,I \le S_n$.`,
        String.raw`En el plano $P\text{–}Q$, todos los puntos con $P^2 + Q^2 = S_n^2$ forman una circunferencia de centro $(0, 0)$ y radio $S_n$.`,
      ],
    },
    {
      id: "centro-inductor",
      label: "¿Por qué el círculo del inductor está desplazado a $Q = -U^2/X_s$?",
      message: "Porque con $E_0 = 0$ y tensión $U$ fija, la máquina absorbe una reactiva $Q = -U^2/X_s$.",
      detail: [
        String.raw`De las ecuaciones de potencia en régimen permanente $P = \frac{E_0 U}{X_s}\sin\delta$ y $Q = \frac{E_0 U}{X_s}\cos\delta - \frac{U^2}{X_s}$, despejar $\sin\delta$ y $\cos\delta$ y sumar sus cuadrados da $P^2 + \left(Q + \frac{U^2}{X_s}\right)^2 = \left(\frac{E_0 U}{X_s}\right)^2$.`,
        String.raw`Cuando $E_0$ alcanza su tope térmico $E_{0,\max}$, el radio queda fijado en $\frac{E_{0,\max} U}{X_s}$ alrededor del punto $(Q = -U^2/X_s,\; P = 0)$.`,
      ],
    },
    {
      id: "corte-nominal",
      label: "¿Por qué los dos círculos se cortan justo en el punto nominal?",
      message: "Porque $E_{0,\max}$ se define como la excitación necesaria para dar $S_n$ con el $\\cos\\varphi_n$ de la placa.",
      detail: [
        String.raw`En el punto nominal ($P_n = S_n\cos\varphi_n$, $Q_n = S_n\sin\varphi_n$), tanto la corriente del estátor como la corriente de excitación del rotor alcanzan exactamente su valor nominal.`,
      ],
    },
  ],
  // Hoja 1 · Dónde manda cada uno
  [
    {
      id: "zona-inductor-inducido",
      label: "¿Cómo sé rápidamente qué límite manda para una potencia activa $P$?",
      message: "Por encima de $Q_n$ manda el inductor; por debajo hasta la zona subexcitada manda el inducido.",
      detail: [
        String.raw`Si la máquina cede mucha reactiva (por debajo del $\cos\varphi_n$, es decir, $P < P_n$ y $Q > Q_n$), hace falta mucha excitación y el rotor se calienta antes que el estátor.`,
        String.raw`Si $P > P_n$, el círculo del inducido queda por dentro del del inductor y la corriente del estátor impone el tope.`,
      ],
    },
    {
      id: "limite-estabilidad",
      label: "¿Por qué aparece un límite de estabilidad cuando $Q$ es negativa?",
      message: "Porque al subexcitar se reduce $E_0$ y el ángulo $\\delta$ se acerca a $90^\\circ$ para mantener la misma $P$.",
      detail: [
        String.raw`En teoría, el límite estático de sincronismo ocurre en $\delta = 90^\circ$ ($Q = -U^2/X_s$, recta horizontal si se traza sobre el centro desplazado, o con un margen práctico de seguridad).`,
        String.raw`Si se pierde excitación demasiado rápido, cualquier pequeña perturbación hace que la máquina pierda el paso y se embale.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: Q máxima con los dos límites
  [
    {
      id: "signo-seno-e0max",
      label: "¿Por qué en $E_{0,\\max}$ aparece $-j\\sin\\varphi_n$ en la corriente nominal?",
      message: "Porque la placa nominal está definida con factor de potencia inductivo (el generador cede reactiva).",
      detail: [
        String.raw`Tomando $\vec{U} = U\angle 0^\circ$ como referencia, una corriente retrasada un ángulo $\varphi_n$ vale $\vec{I}_n = I_n(\cos\varphi_n - j\sin\varphi_n)$.`,
        String.raw`Al multiplicar por $jX_s$, el término reactivo $+X_s I_n\sin\varphi_n$ se suma en fase con $U$, exigiendo una fem interna $E_{0,\max}$ mayor que $U$.`,
      ],
    },
    {
      id: "min-dos-limites",
      label: "¿Basta calcular solo uno de los dos círculos si ya intuyo cuál manda?",
      message: "Conviene calcular ambos límites y tomar el menor para no pasar por alto un punto cercano al cruce.",
      detail: [
        String.raw`Con $Q_{\text{inducido}} = \sqrt{S_n^2 - P^2}$ y $Q_{\text{inductor}} = \sqrt{(E_{0,\max}U/X_s)^2 - P^2} - U^2/X_s$, el valor admisible es siempre $Q_{\max} = \min(Q_{\text{inducido}}, Q_{\text{inductor}})$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: toda la reactiva posible
  [
    {
      id: "pista-w1",
      label: "Dame una pista para encontrar la reactiva máxima",
      message: "Con $P = 0{,}6 < 0{,}85$ manda el círculo rojo del inductor: acerca el punto justo hasta tocarlo sin pasarte.",
      detail: [
        String.raw`El inducido permitiría $\sqrt{1 - 0{,}6^2} = 0{,}80$, pero la excitación máxima $E_{0,\max} \approx 1{,}925\text{ p.u.}$ limita antes.`,
        String.raw`Despejando $Q$ en el círculo del rotor sale $Q_{\max} \approx 0{,}654$; como el paso es $0{,}01$, el mayor valor válido sin superar $E_{0,\max}$ es $Q = 0{,}65$.`,
      ],
    },
    {
      id: "porque-no-08",
      label: "¿Por qué no puedo llegar a $Q = 0{,}80$ si $S = \\sqrt{0{,}6^2 + 0{,}8^2} = 1$?",
      message: "Porque con $Q = 0{,}80$ el estátor iría a corriente nominal, pero el rotor necesitaría $E_0 > E_{0,\max}$.",
      detail: [
        String.raw`A $P = 0{,}6$ y $Q = 0{,}8$, haría falta $E_0 = \sqrt{(1 + 1{,}2\cdot 0{,}8)^2 + (1{,}2\cdot 0{,}6)^2} \approx 2{,}09\text{ p.u.}$, muy por encima del tope térmico de la bobina rotórica ($1{,}925\text{ p.u.}$).`,
      ],
    },
  ],
];

export const W02_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Lo que fija la placa
  [
    {
      id: "sn-vs-fp",
      label: "¿Por qué un factor de potencia nominal más bajo encarece el rotor?",
      message: "Porque exige diseñar el devanado de excitación para una $E_{0,\\max}$ mayor con la misma $S_n$.",
      detail: [
        String.raw`Con $\cos\varphi_n = 0{,}80$ la componente reactiva nominal es $\sin\varphi_n = 0{,}60$, frente a $0{,}436$ para $\cos\varphi_n = 0{,}90$.`,
        String.raw`Generar ese extra de reactiva obliga a aumentar las espiras o la sección de cobre del rotor y la capacidad de refrigeración de la excitatriz.`,
      ],
    },
    {
      id: "turbina-vs-placa",
      label: "¿La turbina limita la potencia aparente $S_n$ o solo la potencia activa $P$?",
      message: "La turbina fija la potencia activa máxima en el eje; el alternador se dimensiona en MVA para cubrir $P$ y $Q$.",
      detail: [
        String.raw`En una central suelen coincidir la potencia mecánica de la turbina con $P_n = S_n\cos\varphi_n$, de modo que la máquina pueda dar toda su potencia activa mientras cede la reactiva de diseño.`,
      ],
    },
  ],
  // Hoja 1 · El regulador de tensión
  [
    {
      id: "avr-vs-gob",
      label: "¿Por qué el regulador de tensión mueve $Q$ y el de velocidad mueve $P$?",
      message: "En una máquina síncrona acoplada a red rígida, la excitación controla el flujo reactivo y el par mecánico controla la potencia activa.",
      detail: [
        String.raw`Al abrir más la admisión de la turbina sube el par y el ángulo $\delta$ (entrega más $P$); al subir $I_{\text{exc}}$ crece $E_0\cos\delta$ por encima de $U$ y el generador inyecta más $Q$.`,
        String.raw`En el control en lazo cerrado, el regulador automático de tensión (AVR) compara la tensión medida $U_b$ con la consigna y ajusta $I_{\text{exc}}$ dentro de los límites del rotor.`,
      ],
    },
    {
      id: "margen-q",
      label: "¿Qué ocurre en la red si varios generadores alcanzan el tope de su AVR a la vez?",
      message: "Dejan de sostener la tensión de barras y cualquier aumento de demanda reactiva provoca un colapso de tensión.",
      detail: [
        String.raw`Cuando el AVR llega al limitador de sobreexcitación, $E_0$ queda clavada en $E_{0,\max}$ y la tensión en bornes cae al crecer la carga inductiva. Por eso el operador exige reserva rotante de reactiva.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: elegir la placa
  [
    {
      id: "cambio-base-placa",
      label: "¿Por qué $p = P/S_n$ y $q = Q/S_n$ cambian cuando probamos otro tamaño $S_n$?",
      message: "Porque $X_s$ en p.u. viene dada en la base propia de cada máquina candidata ($S_n$).",
      detail: [
        String.raw`Una demanda fija de $80\text{ MW}$ y $45\text{ Mvar}$ representa $p = 0{,}80$ y $q = 0{,}45$ en una máquina de $100\text{ MVA}$, pero sube a $p = 0{,}889$ y $q = 0{,}50$ en una de $90\text{ MVA}$.`,
        String.raw`Por eso una máquina más grande necesita menos $E_0$ en su propia base para entregar los mismos MW y Mvar.`,
      ],
    },
    {
      id: "orden-criterio",
      label: "¿Qué manda primero: elegir la $S_n$ mínima o el $\\cos\\varphi_n$ más alto?",
      message: "Primero $S_n \\ge \\sqrt{P^2+Q^2}$ más pequeña posible, y luego el mayor $\\cos\\varphi_n$ cuyo $E_{0,\\max}$ cubra el punto.",
      detail: [
        String.raw`Si la máquina elegida es la menor en MVA, se comprueba qué factores de potencia nominales cumplen $E_{0,\max} \ge E_0$. Si ninguno llega, hay que subir al siguiente tamaño de estátor.`,
      ],
    },
  ],
  // Hoja 3 · Reto: la placa justa
  [
    {
      id: "pista-w2",
      label: "Dame una pista para elegir la placa justa",
      message: "Calcula primero $S = \\sqrt{80^2 + 45^2} \\approx 91{,}8\\text{ MVA}$ y busca luego el mayor fp cuyo rotor llegue a $E_0$.",
      detail: [
        String.raw`Con $91{,}8\text{ MVA}$, tanto $80$ como $90\text{ MVA}$ sobrecargan el estátor, así que la mínima válida es $100\text{ MVA}$.`,
        String.raw`En la base de $100\text{ MVA}$, el punto pedido exige $E_0 \approx 1{,}815\text{ p.u.}$: $\text{fp} = 0{,}95$ solo da $1{,}765$ y no llega, mientras que $\text{fp} = 0{,}90$ da $1{,}867$ y cubre el punto sin sobredimensionar el rotor.`,
      ],
    },
    {
      id: "porque-no-110",
      label: "¿Por qué no vale $110\\text{ MVA}$ con $\\text{fp} = 0{,}95$ si también cubre el punto?",
      message: "Aunque cubre el punto pedido, el estátor de $110\\text{ MVA}$ es más grande y caro que el de $100\\text{ MVA}$.",
      detail: [
        String.raw`El criterio de diseño busca la máquina más pequeña que cumpla $S_n \ge 91{,}8\text{ MVA}$ y solo después optimiza el $\cos\varphi_n$ del rotor.`,
      ],
    },
  ],
];

export const W03_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Dos líneas y una de reserva
  [
    {
      id: "paralelo-xl",
      label: "¿Por qué al abrir una de dos líneas iguales la reactancia no se duplica?",
      message: "Porque la reactancia total incluye también al generador y su transformador ($X_g + X_t$), que siguen en serie.",
      detail: [
        String.raw`Con dos líneas en paralelo de reactancia $X_L$, el conjunto vale $X_g + X_L/2$. Al abrir una queda $X_g + X_L$.`,
        String.raw`Aunque la reactancia de línea pase al doble, el salto porcentual de la reactancia total depende del peso de $X_g$ en la suma.`,
      ],
    },
    {
      id: "salto-delta",
      label: "¿Por qué al bajar la curva $P\\text{–}\\delta$ la máquina pasa a un ángulo $\\delta$ mayor?",
      message: "Porque la turbina sigue empujando la misma potencia mecánica $P$ y el generador necesita mayor $\\sin\\delta$.",
      detail: [
        String.raw`De $P = \frac{E_0 U}{X'}\sin\delta'$, al subir $X'$ manteniendo constantes $P$, $E_0$ y $U$, $\sin\delta'$ crece en la misma proporción que la reactancia total.`,
        String.raw`Si $P > P'_{\max} = \frac{E_0 U}{X'}$, no existe ningún ángulo real que iguale la potencia eléctrica a la mecánica y el rotor acelera perdiendo el sincronismo.`,
      ],
    },
  ],
  // Hoja 1 · Red aislada o débil
  [
    {
      id: "red-debil-scc",
      label: "¿Qué indica la potencia de cortocircuito $S_{cc}$ sobre la fuerza de una red?",
      message: "Mide cuán pequeña es la impedancia equivalente vista desde el punto de conexión: a menor $S_{cc}$, mayor $X_{\\text{red}}$.",
      detail: [
        String.raw`Como $X_{\text{red}} = \frac{U^2}{S_{cc}}$ (o en p.u. $x_{\text{red}} = \frac{S_b}{S_{cc}}$), una red débil tiene una impedancia grande porque está lejos de grandes centrales o conectada por líneas largas.`,
        String.raw`Al inyectar corriente $I$, la caída $jX_{\text{red}}I$ altera con fuerza la tensión en el punto de conexión.`,
      ],
    },
    {
      id: "aislada-vs-infinita",
      label: "¿En qué cambia la operación de un generador en red aislada frente a la red interconectada?",
      message: "En red aislada es el propio generador quien impone $f$ y $U$; en red infinita esas dos magnitudes vienen dadas.",
      detail: [
        String.raw`En una instalación aislada, cambiar la excitación varía la tensión de las cargas (no la reactiva impuesta por la red), y cambiar la potencia de la turbina varía la frecuencia si la carga no se ajusta.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: perder una línea
  [
    {
      id: "linea-distinta",
      label: "¿Qué cambia si las dos líneas en paralelo no tienen la misma reactancia?",
      message: "Antes de la falta usas $X_{L1}\\parallel X_{L2} = \\frac{X_{L1}X_{L2}}{X_{L1}+X_{L2}}$ y tras abrir una queda la reactancia de la superviviente.",
      detail: [
        String.raw`Para garantizar la seguridad ante cualquier fallo ($N-1$), se comprueba el peor caso: la apertura de la línea de menor reactancia, que deja la $X'$ más grande.`,
      ],
    },
    {
      id: "limite-estatico-90",
      label: "¿Es seguro trabajar en la práctica justo a $\\delta = 89^\\circ$ tras abrir una línea?",
      message: "No es recomendable en la red real, donde se deja un margen de estabilidad, pero marca la cota estática teórica.",
      detail: [
        String.raw`El límite estático $P'_{\max} = E_0 U / X'$ corresponde a $\delta = 90^\circ$. Por encima de $90^\circ$ la curva baja y el par sincronizante se vuelve negativo.`,
        String.raw`Además, la oscilación transitoria al abrir el interruptor exige un margen extra (criterio de las áreas) que se estudia aparte.`,
      ],
    },
  ],
  // Hoja 3 · Reto: la turbina al límite seguro
  [
    {
      id: "pista-w3",
      label: "Dame una pista para llevar la turbina al límite seguro",
      message: "Calcula la potencia máxima con una sola línea: $P'_{\\max} = \\frac{E_0 U}{X_g + X_L} = \\frac{1{,}6}{1{,}0 + 0{,}4}$.",
      detail: [
        String.raw`Resulta $P'_{\max} = \frac{1{,}6}{1{,}4} \approx 1{,}143\text{ p.u.}$ Como la turbina sube en pasos de $0{,}05$, el punto seguro más alto sin rebasar esa curva roja es $P = 1{,}10\text{ p.u.}$ ($\delta_1 \approx 74{,}3^\circ$).`,
      ],
    },
    {
      id: "que-pasa-en-115",
      label: "¿Por qué en $P = 1{,}15$ la máquina aún funciona con dos líneas pero falla al perder una?",
      message: "Porque $1{,}15 < P_{\\max}(2\\text{ líneas}) = 1{,}333$, pero $1{,}15 > P'_{\\max}(1\\text{ línea}) = 1{,}143$.",
      detail: [
        String.raw`Antes de la falta estaría estable a $\delta_2 \approx 59{,}6^\circ$, pero en cuanto se abriera una de las dos líneas perdería el sincronismo.`,
      ],
    },
  ],
];

export const W04_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Más rápido que el campo
  [
    {
      id: "deslizamiento-negativo",
      label: "¿Qué significa físicamente que el deslizamiento sea negativo?",
      message: "Que el rotor gira más rápido que el campo magnético del estátor ($n > n_1$) y corta las líneas de flujo al revés.",
      detail: [
        String.raw`Al invertirse el sentido relativo de giro del rotor respecto al campo, se invierte la fem inducida en las barras y la componente activa de la corriente rotórica.`,
        String.raw`El par electromagnético pasa a frenar el rotor ($M < 0$), oponiéndose al par motor de la turbina y convirtiendo potencia mecánica en eléctrica.`,
      ],
    },
    {
      id: "zona-lineal-scig",
      label: "¿Por qué la característica par–velocidad es casi recta cerca de $n_1$?",
      message: "Porque para deslizamientos pequeños ($|s| \\approx 1\\text{–}3\\,\\%$) domina $R'_2/s$ frente a la reactancia de cortocircuito.",
      detail: [
        String.raw`En la fórmula de Thévenin, si $|R'_2/s| \gg X_{cc}$, el par resulta $M \approx \frac{3 U_{th}^2}{\omega_1 R'_2}\,s$, directamente proporcional al deslizamiento $s$.`,
      ],
    },
  ],
  // Hoja 1 · La reactiva la pone la red
  [
    {
      id: "scig-absorbe-q",
      label: "¿Por qué un SCIG no puede ceder potencia reactiva ni en régimen de generador?",
      message: "Porque carece de fuente de continua en el rotor y solo puede crear su campo tomando corriente magnetizante de la red.",
      detail: [
        String.raw`La jaula de ardilla está cortocircuitada sobre sí misma: todas las corrientes del rotor nacen por inducción desde el entrehierro.`,
        String.raw`Tanto por debajo como por encima de $n_1$, el flujo magnético requiere absorber $Q_\mu = U^2/X_m$ más la reactiva de dispersión $I^2 X_{cc}$ desde el estátor.`,
      ],
    },
    {
      id: "bateria-condensadores",
      label: "¿La batería de condensadores permite que el SCIG funcione en una red aislada?",
      message: "Solo con control de carga muy delicado, porque tensión y frecuencia pasan a depender del equilibrio entre $Q_C$ y la curva de saturación.",
      detail: [
        String.raw`En conexión a red, los condensadores simplemente compensan la reactiva local para acercar el factor de potencia a $1$ y reducir pérdidas y caídas en la línea.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: generador de jaula
  [
    {
      id: "p-proporcional-s",
      label: "¿Por qué usamos $s/s_n = P/P_n$ en lugar de calcular todo el circuito equivalente?",
      message: "Porque en la zona normal de trabajo el deslizamiento es muy pequeño y tanto el par como la velocidad varían linealmente.",
      detail: [
        String.raw`Como $n$ apenas varía entre $1\,500$ y $1\,530\text{ r/min}$ ($\pm 2\,\%$), la potencia $P = M\omega$ es prácticamente proporcional al deslizamiento $s$.`,
      ],
    },
    {
      id: "triangulo-vs-estrella-cap",
      label: "¿Por qué importa si los condensadores de compensación van en triángulo o en estrella?",
      message: "Porque en triángulo cada condensador soporta la tensión de línea $U_L$ y necesita tres veces menos capacidad que en estrella.",
      detail: [
        String.raw`La potencia reactiva trifásica es $Q_C = 3\,\omega\,C\,U_C^2$. Como $U_{C,\triangle} = \sqrt{3}\,U_{C,Y}$, al elevar al cuadrado resulta $C_\triangle = C_Y / 3$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: 1 MW a la red
  [
    {
      id: "pista-w4",
      label: "Dame una pista para ajustar la velocidad a $1\\text{ MW}$",
      message: "A $1\\,530\\text{ r/min}$ ($+30\\text{ r/min}$ sobre $n_1$) entrega $2\\text{ MW}$; para la mitad de potencia necesita la mitad de adelanto sobre $n_1$.",
      detail: [
        String.raw`La máquina tiene $4$ polos a $50\text{ Hz}$, luego $n_1 = 1\,500\text{ r/min}$. Con $2\text{ MW}$ trabaja a $s_n = -2\,\%$ ($30\text{ r/min}$ por encima de $n_1$).`,
        String.raw`Para entregar $1\text{ MW}$ hace falta $s = -1\,\%$, es decir, $n = 1\,500\,(1 + 0{,}01) = 1\,515\text{ r/min}$.`,
      ],
    },
    {
      id: "debajo-1500",
      label: "¿Qué ocurre si llevo la turbina por debajo de $1\,500\\text{ r/min}$?",
      message: "El deslizamiento se vuelve positivo y la máquina pasa a actuar como motor, consumiendo potencia de la red.",
      detail: [
        String.raw`A $1\,490\text{ r/min}$, por ejemplo, tiene $s = +0{,}67\,\%$ y absorbe unos $0{,}67\text{ MW}$ de la red para arrastrar el eje.`,
      ],
    },
  ],
];

export const W05_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Un convertidor en el rotor
  [
    {
      id: "frecuencia-rotor-dfig",
      label: "¿Cómo mantiene el estátor $50\\text{ Hz}$ si la velocidad de la turbina cambia?",
      message: "Porque el convertidor inyecta en el rotor corrientes a frecuencia $f_2 = |s|\\,f$ que compensan la diferencia mecánica.",
      detail: [
        String.raw`El campo del rotor gira respecto al propio rotor a la velocidad $n_2 = s\,n_1$. Sumada a la velocidad mecánica del rotor $n = (1-s)n_1$, el campo resultante gira siempre respecto al estátor a $n + n_2 = n_1$ ($50\text{ Hz}$).`,
      ],
    },
    {
      id: "convertidor-pequeno",
      label: "¿Por qué el convertidor de un DFIG suele dimensionarse solo al $25\\text{–}30\\,\\%$ de la potencia total?",
      message: "Porque la potencia que atraviesa el rotor es proporcional al deslizamiento ($|s|\\,P_s$) y solo se opera hasta $|s| \\approx 0{,}3$.",
      detail: [
        String.raw`Frente a un generador síncrono con convertidor total (que debe procesar el $100\,\%$ de la potencia), el DFIG ahorra coste, volumen y pérdidas en la electrónica de potencia.`,
      ],
    },
  ],
  // Hoja 1 · Cuánta potencia pasa por el rotor
  [
    {
      id: "signo-pr-supersincrono",
      label: "¿Por qué con $s < 0$ el rotor entrega potencia y con $s > 0$ la absorbe?",
      message: "Porque en régimen supersíncrono la potencia mecánica $P_m = (1-s)P_s$ supera a la del estátor y el exceso sale por el rotor.",
      detail: [
        String.raw`Despreciando pérdidas, $P_r = -s\,P_s$: si $s < 0$ ($n > n_1$), $P_r > 0$ y sale hacia la red sumándose a $P_s$; si $s > 0$ ($n < n_1$), $P_r < 0$ y el convertidor toma potencia de la red para inyectarla en los anillos.`,
      ],
    },
    {
      id: "dfig-reactiva",
      label: "¿Un DFIG también tiene que tomar reactiva de la red como el SCIG?",
      message: "No necesariamente: el convertidor del lado del rotor puede inyectar corriente magnetizante y regular $Q$ en el estátor.",
      detail: [
        String.raw`Al imponer amplitud y fase de la corriente rotórica a frecuencia de deslizamiento, el DFIG controla de forma independiente el par (potencia activa) y el factor de potencia en bornes.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: el convertidor del rotor
  [
    {
      id: "ur0-que-es",
      label: "¿Qué significa $U_{r0}$ en la fórmula $U_r = |s|\\,U_{r0}$?",
      message: "Es la tensión inducida en el rotor con el eje parado ($s = 1$) y el estátor a su tensión nominal.",
      detail: [
        String.raw`Como la fem inducida en el rotor depende de la velocidad relativa entre el campo del estátor y el rotor, al girar a deslizamiento $s$ la tensión entre anillos se reduce al factor $|s|\,U_{r0}$.`,
      ],
    },
    {
      id: "potencia-estator-vs-total",
      label: "¿Si el enunciado da la potencia total $P_{\\text{total}}$, cómo saco $P_s$ y $P_r$?",
      message: "Usa $P_s = \\frac{P_{\\text{total}}}{1 - s}$ y después $P_r = -s\\,P_s$.",
      detail: [
        String.raw`Por ejemplo, si $P_{\text{total}} = 2{,}4\text{ MW}$ y $s = -0{,}2$, por el estátor salen $2{,}4 / 1{,}2 = 2{,}0\text{ MW}$ y por el rotor los $0{,}4\text{ MW}$ restantes.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el rotor a 10 Hz
  [
    {
      id: "pista-w5",
      label: "Dame una pista para ajustar el rotor a $10\\text{ Hz}$ entregando potencia",
      message: "Con $f = 50\\text{ Hz}$, que el rotor vaya a $10\\text{ Hz}$ exige $|s| = 10/50 = 0{,}2$.",
      detail: [
        String.raw`Hay dos velocidades con $f_2 = 10\text{ Hz}$: $1\,200\text{ r/min}$ ($s = +0{,}2$) y $1\,800\text{ r/min}$ ($s = -0{,}2$).`,
        String.raw`Como el reto pide que el rotor **entregue** potencia a la red, debes ir al lado supersíncrono ($s < 0$): $n = 1\,500\,(1 + 0{,}2) = 1\,800\text{ r/min}$.`,
      ],
    },
    {
      id: "porque-no-1200",
      label: "¿Por qué $1\\,200\\text{ r/min}$ no vale si también marca $10\\text{ Hz}$?",
      message: "Porque por debajo del sincronismo ($s = +0{,}2$) el convertidor mete potencia en el rotor en lugar de sacarla.",
      detail: [
        String.raw`A $1\,200\text{ r/min}$, el $20\,\%$ de la potencia del estátor circula desde la red hacia el rotor para compensar la baja velocidad mecánica.`,
      ],
    },
  ],
];

export const W06_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · La potencia del viento
  [
    {
      id: "cubo-velocidad",
      label: "¿Por qué la potencia del viento crece con $v^3$ y no con $v^2$?",
      message: "Porque la energía cinética por kilo va con $v^2$, pero la masa de aire que cruza el rotor cada segundo también crece con $v$.",
      detail: [
        String.raw`El caudal másico que atraviesa el disco de área $A$ es $\dot{m} = \rho A v$. Multiplicado por la energía cinética específica $\frac{1}{2}v^2$ resulta $P_{\text{viento}} = \frac{1}{2}\rho A v^3$.`,
        String.raw`Eso explica que pasar de $5$ a $10\text{ m/s}$ multiplique por $8$ la potencia disponible, y por qué las turbinas limitan potencia por encima de la velocidad nominal.`,
      ],
    },
    {
      id: "limite-betz",
      label: "¿Por qué ninguna turbina puede aprovechar el $100\\,\\%$ de la potencia del viento ($C_p \\le 0{,}593$)?",
      message: "Porque si el rotor frenara el aire por completo ($v_2 = 0$), el aire se detendría delante de las palas y dejaría de entrar flujo.",
      detail: [
        String.raw`Para extraer energía hace falta frenar el viento, pero manteniendo paso para que siga circulando. El equilibrio óptimo de cantidad de movimiento da una velocidad aguas abajo $v_2 = v_1/3$ y el tope teórico $C_{p,\max} = 16/27 \approx 0{,}593$.`,
      ],
    },
  ],
  // Hoja 1 · Velocidad específica y multiplicadora
  [
    {
      id: "lambda-optimo",
      label: "¿Qué ocurre si las palas giran demasiado despacio o demasiado deprisa para el viento que hay?",
      message: String.raw`Si giran muy lentas ($\lambda$ bajo) el aire pasa entre palas sin ceder energía; si giran muy rápidas ($\lambda$ alto) actúan como un muro.`,
      detail: [
        String.raw`La velocidad específica $\lambda = \frac{\omega R}{v}$ mide el cociente entre la velocidad tangencial de la punta de la pala y la del viento.`,
        String.raw`Cada perfil aerodinámico alcanza su máximo $C_p$ en un $\lambda_{\text{opt}}$ concreto (en torno a $7\text{–}8$ en turbinas tripala modernas).`,
      ],
    },
    {
      id: "multiplicadora",
      label: "¿Por qué hace falta una multiplicadora entre el rotor eólico y el generador?",
      message: String.raw`Porque las palas giran a unas $10\text{–}20\text{ r/min}$ mientras un generador eléctrico estándar trabaja a $1\,000\text{–}1\,500\text{ r/min}$.`,
      detail: [
        String.raw`Para generar directamente a $15\text{ r/min}$ sin multiplicadora haría falta un generador síncrono multipolar de diámetro enorme (cientos de polos). Una multiplicadora de relación $i \approx 80\text{–}100$ permite usar un generador compacto.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: potencia, palas y multiplicadora
  [
    {
      id: "omega-y-rpm",
      label: "¿Cómo paso de $\\omega$ en $\\text{rad/s}$ a vueltas por minuto $n$ sin equivocarme?",
      message: "Cada vuelta son $2\\pi$ radianes y cada minuto $60$ segundos, así que $n = \\frac{60\\,\\omega}{2\\pi}$.",
      detail: [
        String.raw`Comprueba el orden de magnitud: en un aerogenerador grande, $\omega \approx 1{,}5\text{ rad/s}$ equivale a $n \approx 14{,}3\text{ r/min}$. Si te salen miles de r/min en las palas, revisa el despeje.`,
      ],
    },
    {
      id: "densidad-aire",
      label: "¿Cambia mucho la potencia si el parque eólico está en alta montaña o hace mucho calor?",
      message: "Sí: la densidad $\\rho$ baja con la altitud y la temperatura, reduciendo proporcionalmente la potencia extraída.",
      detail: [
        String.raw`A $1\,500\text{ m}$ de altitud $\rho$ cae cerca de un $15\,\%$ respecto a los $1{,}225\text{ kg/m}^3$ del nivel del mar, y la potencia cae en la misma proporción.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el mejor rendimiento
  [
    {
      id: "pista-w6",
      label: "Dame una pista para encontrar la velocidad óptima de las palas",
      message: String.raw`Busca la cima de la curva $C_p(\lambda)$ en torno a $\lambda \approx 8{,}1$ con $R = 50\text{ m}$ y $v = 10\text{ m/s}$.`,
      detail: [
        String.raw`Con $\lambda \approx 8{,}1$ resulta $\omega = \frac{8{,}1 \cdot 10}{50} = 1{,}62\text{ rad/s}$, es decir, $n = \frac{60 \cdot 1{,}62}{2\pi} \approx 15{,}47\text{ r/min}$.`,
        String.raw`En pasos de $0{,}5\text{ r/min}$, el punto de máximo $C_p$ ($0{,}480$) y máxima potencia ($2{,}31\text{ MW}$) está en $n = 15{,}5\text{ r/min}$.`,
      ],
    },
    {
      id: "punta-de-pala",
      label: "¿A qué velocidad real se mueve la punta de una pala de $50\\text{ m}$ en ese punto?",
      message: "Multiplica $\\lambda \\cdot v$: con $\\lambda \\approx 8{,}1$ y viento de $10\\text{ m/s}$, la punta va a $81\\text{ m/s}$ ($\\approx 292\\text{ km/h}$).",
      detail: [
        String.raw`Ese límite acústico y mecánico de velocidad en la punta explica por qué el diámetro del rotor obliga a bajar las r/min en turbinas cada vez más grandes.`,
      ],
    },
  ],
];
