import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 2 (Generadores I). */

export const G01_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Un rotor que gira con el campo
  [
    {
      id: "porque-sincrona",
      label: "¿Por qué la velocidad de giro es exactamente $60\\,f / p$ y no algo menor?",
      message: "Porque el rotor es un electroimán de corriente continua que debe ir clavado con el campo giratorio del estátor.",
      detail: [
        String.raw`En una revolución mecánica completa, un par de polos pasa por dos polos del estátor (un ciclo eléctrico) y $p$ pares de polos recorren $p$ ciclos eléctricos.`,
        String.raw`Por eso $f = p\cdot \frac{n}{60}$, de donde sale $n = \frac{60\,f}{p}$ en $\text{r/min}$. Si el rotor girase a otra velocidad, los polos norte y sur no se mantendrían alineados y el par medio sería nulo.`,
      ],
    },
    {
      id: "excitacion-e0",
      label: "¿Qué cambia al variar la corriente de excitación del rotor si $n$ es fija?",
      message: "Cambia la amplitud del flujo magnético del rotor y, con ella, la fem inducida $E_0$.",
      detail: [
        String.raw`Al estar acoplado a una red de frecuencia fija, la velocidad $n$ no varía, pero al aumentar la corriente continua del inductor crece el flujo por polo $\Phi$ y sube $E_0 = 4{,}44\,f\,N\,k_w\,\Phi$.`,
      ],
    },
  ],
  // Hoja 1 · Turbo o hidráulico
  [
    {
      id: "fuerza-centrifuga",
      label: "¿Por qué el turboalternador no usa polos salientes a $3\\,000\\text{ r/min}$?",
      message: "Porque a esa velocidad los polos salientes sufrirían esfuerzos centrífugos enormes y generarían ruido y pérdidas por ventilación.",
      detail: [
        String.raw`Un rotor cilíndrico macizo, largo y de diámetro reducido reparte mejor las tensiones mecánicas del acero forjado y presenta un entrehierro uniforme.`,
        String.raw`Las turbinas hidráulicas giran mucho más lentas ($100\text{–}500\text{ r/min}$), así que necesitan muchos pares de polos y admiten rotores anchos y cortos de polos salientes.`,
      ],
    },
    {
      id: "mismo-modelo",
      label: "¿Por qué se modelan igual con $X_s$ si tienen distinta geometría de entrehierro?",
      message: "En primera aproximación (modelo de rotor cilíndrico) se desprecia la anisotropía magnética para trabajar con una única reactancia $X_s$.",
      detail: [
        String.raw`En los polos salientes la reluctancia es distinta según el eje directo ($d$) y en cuadratura ($q$), lo que se estudia en la teoría de las dos reacciones ($X_d, X_q$). En este tema basta la reactancia síncrona equivalente $X_s$.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: polos, velocidad y frecuencia
  [
    {
      id: "polos-pares",
      label: "¿Cómo evitar confundir el número de polos ($2p$) con los pares de polos ($p$)?",
      message: "En $n_s = \\frac{60\\,f}{p}$ siempre va el número de **pares** de polos $p$; el número total de polos es $2p$.",
      detail: [
        String.raw`Un rotor de $4$ polos tiene $p = 2$ pares y gira a $\frac{60\cdot 50}{2} = 1\,500\text{ r/min}$. Comprueba siempre que $2p$ sea un número entero par ($2, 4, 6, 8\dots$).`,
      ],
    },
    {
      id: "aislado-vs-red",
      label: "¿Qué diferencia hay entre girar aislado y conectado a una red infinita?",
      message: "Aislado, la turbina fija la velocidad y con ella la frecuencia; en red, la red impone $f$ y $n_s$.",
      detail: [
        String.raw`Si el alternador alimenta una carga aislada, acelerar la turbina sube la frecuencia $f = p\,n/60$. Una vez sincronizado con una red de potencia infinita, la red bloquea la velocidad a $n_s$ y el par extra de la turbina se convierte en potencia activa entregada.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el alternador de una central
  [
    {
      id: "pista-g01",
      label: "Dame una pista para montar el rotor de la turbina Kaplan",
      message: String.raw`Despeja los pares de polos de $p = \frac{60\,f}{n}$ con $f = 50\text{ Hz}$ y $n = 300\text{ r/min}$.`,
      detail: [
        String.raw`El cociente vale $p = \frac{60 \cdot 50}{300} = 10$ pares de polos ($20$ polos en total). Pulsa **+ par** desde los $2$ pares iniciales hasta alcanzar los $20$ polos.`,
      ],
    },
    {
      id: "menos-polos",
      label: "¿Por qué con menos de $10$ pares la velocidad $n$ sale demasiado alta?",
      message: "Porque velocidad y número de pares de polos son inversamente proporcionales.",
      detail: [
        String.raw`Para mantener $50\text{ Hz}$ con menos polos cada polo tiene que pasar más rápido por las bobinas del estátor, exigiendo una velocidad mayor de la que puede dar la turbina hidráulica.`,
      ],
    },
  ],
];

export const G02_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Una fuente detrás de una reactancia
  [
    {
      id: "despreciar-rs",
      label: "¿Por qué se desprecia la resistencia del estátor $R_s$ frente a $X_s$?",
      message: "Porque en alternadores síncronos de potencia $R_s$ suele ser unas cien veces menor que $X_s$.",
      detail: [
        String.raw`Mientras la reactancia síncrona ronda $0{,}8\text{–}1{,}8\text{ p.u.}$, la resistencia del inducido apenas alcanza $0{,}005\text{–}0{,}02\text{ p.u.}$, así que la caída $R_s\vec{I}$ es despreciable en el diagrama fasorial y el balance de potencia.`,
      ],
    },
    {
      id: "que-es-xs",
      label: "¿Qué representa físicamente la reactancia síncrona $X_s$?",
      message: "Agrupa dos efectos inductivos: la dispersión del estátor $X_\sigma$ y la reacción de inducido $X_{ri}$.",
      detail: [
        String.raw`La corriente del estátor crea su propio flujo que se suma o resta al flujo del rotor (reacción de inducido), además de un flujo de dispersión que solo abraza al estátor. En régimen lineal ambos efectos son proporcionales a $\vec{I}$ y se resumen en $jX_s\vec{I}$.`,
      ],
    },
  ],
  // Hoja 1 · El diagrama fasorial
  [
    {
      id: "signo-jxi",
      label: "¿Por qué la caída $jX_s\\vec{I}$ va adelantada $90^\\circ$ respecto a $\\vec{I}$?",
      message: "Porque multiplicar un fasor por la unidad imaginaria $j$ equivale a girarlo $+90^\\circ$ en sentido antihorario.",
      detail: [
        String.raw`En una inductancia pura, la tensión en bornes adelanta $90^\circ$ a la corriente. Por eso, si $\vec{I}$ está retrasada $-\varphi$ respecto a $\vec{U}$, el vector $jX_s\vec{I}$ apunta en la dirección $90^\circ - \varphi$.`,
      ],
    },
    {
      id: "significado-delta",
      label: "¿Qué representa físicamente el ángulo de carga $\\delta$?",
      message: "Es el adelanto angular eléctrico entre el campo del rotor ($\\vec{E}_0$) y el campo resultante en el entrehierro ($\\vec{U}$).",
      detail: [
        String.raw`Cuando la turbina empuja el rotor hacia delante, los polos del rotor se adelantan un ángulo eléctrico $\delta$ respecto al campo giratorio de la red, y ese desfase es el que genera el par resistente electromagnético.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: E₀ y el ángulo de carga
  [
    {
      id: "tension-simple",
      label: "¿Por qué en la conversión a voltios se divide $U_n$ entre $\\sqrt{3}$?",
      message: "Porque el circuito equivalente y los fasores representan una sola fase (estrella equivalente).",
      detail: [
        String.raw`La tensión nominal de placa $U_n$ es siempre tensión de línea (compuesta). Al pasar de por unidad a voltios por fase, se multiplica por la tensión base simple $U_{\text{fase},b} = \frac{U_n}{\sqrt{3}}$.`,
      ],
    },
    {
      id: "inductivo-o-capacitivo",
      label: "¿Qué cambia en $\\vec{I} = I\\angle -\\varphi$ si el factor de potencia es capacitivo?",
      message: "La corriente adelanta a $\\vec{U}$, así que su ángulo pasa a ser positivo ($+\\varphi$) y requiere menor $E_0$.",
      detail: [
        String.raw`Con $\vec{I} = I\angle +\varphi$, el término $jX_s\vec{I}$ apunta hacia atrás en el eje real ($90^\circ + \varphi$), reduciendo el módulo de $\vec{E}_0$ respecto a la tensión de red.`,
      ],
    },
  ],
  // Hoja 3 · Reto: dibuja E₀
  [
    {
      id: "pista-g02",
      label: "Dame una pista para situar la punta de $\\vec{E}_0$",
      message: String.raw`Descompón $jX_s\vec{I}$ a partir de la punta de $\vec{U} = 1 + j0$: su parte real es $X_s I\sin\varphi$ y su parte imaginaria $X_s I\cos\varphi$.`,
      detail: [
        String.raw`Con $\cos\varphi = 0{,}8$ inductivo, $\sin\varphi = 0{,}6$ y $X_s I = 1{,}25 \cdot 0{,}8 = 1{,}0\text{ p.u.}$ Por tanto $\vec{E}_0 = 1 + 0{,}6 + j\,0{,}8 = 1{,}6 + j\,0{,}8$.`,
      ],
    },
    {
      id: "porque-e0-mayor",
      label: "¿Por qué con carga inductiva hace falta tanta $E_0$ ($1{,}79\\text{ p.u.}$)?",
      message: "Porque la corriente retrasada produce una reacción de inducido desmagnetizante que el rotor debe compensar.",
      detail: [
        String.raw`Al entregar corriente inductiva, la caída $jX_s\vec{I}$ tiene una fuerte componente horizontal en fase con $\vec{U}$, obligando a sobreexcitar el rotor para sostener $U = 1\text{ p.u.}$ en bornes.`,
      ],
    },
  ],
];

export const G03_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Altura y avance de E₀
  [
    {
      id: "altura-es-p",
      label: "¿Por qué la altura de $\\vec{E}_0$ es proporcional a la potencia activa $P$?",
      message: String.raw`Porque la parte activa de la corriente vale $I\cos\varphi = \frac{E_0\sin\delta}{X_s}$, y $E_0\sin\delta$ es justo la coordenada vertical de $\vec{E}_0$.`,
      detail: [
        String.raw`De $\vec{I} = \frac{\vec{E}_0 - \vec{U}}{jX_s} = \frac{E_y}{X_s} - j\frac{E_x - U}{X_s}$, la parte real de $\vec{I}$ (en fase con $\vec{U}$) es $E_y / X_s$. Multiplicando por $U$ queda $P = \frac{U E_y}{X_s} = \frac{E_0 U}{X_s}\sin\delta$.`,
      ],
    },
    {
      id: "avance-es-q",
      label: "¿Por qué el generador solo cede reactiva cuando $E_0\\cos\\delta > U$?",
      message: String.raw`Porque la componente reactiva de la corriente es $I_{\text{react}} = \frac{E_x - U}{X_s}$ en retraso respecto a $\vec{U}$.`,
      detail: [
        String.raw`Si $E_x = E_0\cos\delta > U$, la máquina entrega corriente inductiva ($Q > 0$, sobreexcitada). Si $E_x < U$, absorbe reactiva de la red ($Q < 0$, subexcitada) para completar su propio flujo.`,
      ],
    },
  ],
  // Hoja 1 · La turbina fija P, la excitación fija Q
  [
    {
      id: "por-que-horizontal",
      label: "¿Por qué cambiar la excitación no cambia $P$ cuando la turbina está fija?",
      message: "Porque la potencia activa eléctrica debe igualar en régimen permanente a la potencia mecánica que entra por el eje.",
      detail: [
        String.raw`Si la válvula de la turbina no se mueve, la potencia mecánica $P$ no cambia. Al subir $E_0$, el ángulo $\delta$ disminuye automáticamente de modo que $E_0\sin\delta$ permanece constante y el fasor desliza sobre una recta horizontal.`,
      ],
    },
    {
      id: "sub-vs-sobre",
      label: "¿Qué diferencia práctica hay entre trabajar sobreexcitado y subexcitado?",
      message: "Sobreexcitado el alternador apoya la tensión de la red cediendo $Q$; subexcitado la absorbe y reduce su margen de estabilidad.",
      detail: [
        String.raw`En la práctica, las centrales suelen trabajar sobreexcitadas ($\cos\varphi \approx 0{,}8\text{–}0{,}95$ inductivo) porque las cargas industriales y las líneas consumen reactiva.`,
      ],
    },
  ],
  // Hoja 2 · El regulador de tensión
  [
    {
      id: "limites-calentamiento",
      label: "¿Qué limita al generador en sobreexcitación y qué lo limita en subexcitación?",
      message: "En sobreexcitación manda el calentamiento del rotor; en subexcitación, el límite de estabilidad y el calentamiento del extremo del estátor.",
      detail: [
        String.raw`Al sobreexcitar crece mucho la corriente continua del inductor ($I_e^2 R_e$). Al subexcitar $E_0$ baja, $\delta$ se acerca a $90^\circ$ y el flujo de dispersión adicional recalienta las cabezas de bobina del estátor.`,
      ],
    },
    {
      id: "avr-y-gobernador",
      label: "¿Pueden interferir entre sí el regulador de tensión y el de velocidad de la turbina?",
      message: "En régimen permanente están prácticamente desacoplados: la excitación controla $Q$ y $U$, y la turbina controla $P$ y $f$.",
      detail: [
        String.raw`Como la resistencia del estátor es despreciable, los pequeños cambios en $E_0$ alteran el avance horizontal ($Q$) sin exigir potencia mecánica adicional salvo las pérdidas mínimas.`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: P, Q y δ
  [
    {
      id: "cuidado-cos-delta",
      label: "¿Por qué $Q$ depende de $E_0\\cos\\delta - U$ y no simplemente de $E_0 - U$?",
      message: "Porque $\\vec{E}_0$ y $\\vec{U}$ están desfasadas el ángulo $\\delta$; lo que cuenta es la proyección de $\\vec{E}_0$ sobre $\\vec{U}$.",
      detail: [
        String.raw`Incluso con $E_0 > U$, si el ángulo $\delta$ es grande puede cumplirse $E_0\cos\delta < U$ y el generador estar absorbiendo reactiva de la red.`,
      ],
    },
    {
      id: "unidad-pu-o-trifasica",
      label: "¿Cómo paso de $Q$ en por unidad a megavoltamperios reactivos ($\\text{Mvar}$)?",
      message: "Multiplicando el valor en por unidad por la potencia aparente nominal trifásica $S_n$.",
      detail: [
        String.raw`En p.u., tanto $P$ como $Q$ comparten la misma potencia base $S_b = S_n$, así que $P\,[\text{MW}] = p\cdot S_n\,[\text{MVA}]$ y $Q\,[\text{Mvar}] = q\cdot S_n\,[\text{MVA}]$.`,
      ],
    },
  ],
  // Hoja 4 · Reto: factor de potencia unidad
  [
    {
      id: "pista-g03",
      label: "Dame una pista para conseguir factor de potencia unidad",
      message: String.raw`Factor de potencia unidad significa $Q = 0$, es decir, la proyección horizontal $E_0\cos\delta$ debe coincidir justo con $U = 1$.`,
      detail: [
        String.raw`Mueve la punta de $\vec{E}_0$ sobre la recta horizontal $P = 0{,}8$ hasta que su abscisa sea $x = 1{,}00$. Allí $E_0 = \sqrt{1^2 + 1^2} \approx 1{,}414\text{ p.u.}$, $\delta = 45^\circ$ y la barra de reactiva marca $0{,}000$.`,
      ],
    },
    {
      id: "corriente-en-fase",
      label: "¿Cómo queda la corriente $\\vec{I}$ respecto a $\\vec{U}$ cuando $Q = 0$?",
      message: String.raw`Totalmente en fase con $\vec{U}$: el vector $jX_s\vec{I}$ es vertical puro, perpendicular a $\vec{U}$.`,
      detail: [
        String.raw`Como $\vec{E}_0 - \vec{U} = j1$ apunta verticalmente hacia arriba, $\vec{I} = \frac{j1}{j1{,}25} = 0{,}8\angle 0^\circ$, el mínimo módulo de corriente posible para esa potencia activa.`,
      ],
    },
  ],
];

export const G04_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Lo que hay entre el generador y la red
  [
    {
      id: "porque-sumar-x",
      label: "¿Por qué se suman $X_s$ y $X_{ext}$ directamente en serie?",
      message: "Porque la misma corriente $\\vec{I}$ recorre el estátor del generador, el transformador elevador y la línea hasta la red.",
      detail: [
        String.raw`En por unidad con una base común de potencia y tensión (la relación del transformador coincide con las tensiones base), no aparece $r_t$ y la caída total desde $\vec{U}_{red}$ hasta $\vec{E}_0$ es simplemente $j(X_s + X_{ext})\vec{I}$.`,
      ],
    },
    {
      id: "posicion-ub",
      label: "¿Por qué $\\vec{U}_b$ cae siempre alineada sobre el segmento entre $\\vec{U}_{red}$ y $\\vec{E}_0$?",
      message: String.raw`Porque tanto $\vec{U}_b - \vec{U}_{red} = jX_{ext}\vec{I}$ como $\vec{E}_0 - \vec{U}_{red} = j(X_s + X_{ext})\vec{I}$ tienen exactamente la misma dirección.`,
      detail: [
        String.raw`Ambos vectores son múltiplos positivos de $j\vec{I}$, así que $\vec{U}_b$ divide al segmento $jX\vec{I}$ en la proporción $\frac{X_{ext}}{X_s + X_{ext}}$ medida desde la punta de $\vec{U}_{red}$.`,
      ],
    },
  ],
  // Hoja 1 · La reactiva que se queda por el camino
  [
    {
      id: "formula-xext-i2",
      label: "¿De dónde sale que la línea y el transformador consumen $X_{ext}\\,I^2$?",
      message: "Es la potencia reactiva absorbida por una inductancia pura $X_{ext}$ atravesada por una corriente de módulo $I$.",
      detail: [
        String.raw`Cada fase absorbe $X_{ext}I^2$ en p.u. (o $3 X_{ext}I^2$ en trifásico con magnitudes de fase). Como no hemos incluido resistencia en serie, la potencia activa $P$ llega íntegra, pero el generador debe producir toda la reactiva de la red más $X_{ext}I^2$.`,
      ],
    },
    {
      id: "red-debil-scc",
      label: "¿Cómo se calcula $X_{ext}$ si la red no es infinita y nos dan su $S_{cc}$?",
      message: String.raw`A partir de la impedancia equivalente de Thévenin de la red: $X_{red} = \frac{U^2}{S_{cc}}$, que en p.u. vale $x_{red} = \frac{S_b}{S_{cc}}$.`,
      detail: [
        String.raw`Esa reactancia de red se suma en serie con la de la línea y el transformador, reduciendo la potencia máxima que puede evacuar la central.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: tensión y reactiva en bornes
  [
    {
      id: "conjugado-potencia",
      label: "¿Por qué la corriente desde $P$ y $Q$ lleva signo menos ($P - jQ$)?",
      message: String.raw`Porque la potencia compleja es $\vec{S} = P + jQ = \vec{U}\cdot\vec{I}^*$, así que al despejar el conjugado sale $\vec{I} = \frac{P - jQ}{U_{red}}$.`,
      detail: [
        String.raw`Con $\vec{U}_{red} = U_{red}\angle 0^\circ$ y $Q > 0$ (carga inductiva que recibe reactiva), la corriente tiene parte imaginaria negativa: va retrasada respecto a la tensión de red.`,
      ],
    },
    {
      id: "orden-calculo",
      label: "¿Conviene calcular primero $\\vec{U}_b$ o directamente $\\vec{E}_0$?",
      message: "Al revés desde la red: con $\\vec{I}$ conocida sacas $\\vec{U}_b = \\vec{U}_{red} + jX_{ext}\\vec{I}$ y luego $\\vec{E}_0 = \\vec{U}_{red} + j(X_s + X_{ext})\\vec{I}$.",
      detail: [
        String.raw`También puedes verificar el balance de reactiva comprobando que $\operatorname{Im}(\vec{U}_b\vec{I}^*)$ coincide con $Q_{red} + X_{ext}I^2$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: 1,05 p.u. en bornes
  [
    {
      id: "pista-g04",
      label: "Dame una pista para llevar los bornes a $1{,}05\\text{ p.u.}$",
      message: "La excitación inicial ($x = 1{,}40$) deja los bornes por encima de $1{,}05\\text{ p.u.}$; baja la excitación hacia la izquierda.",
      detail: [
        String.raw`Arrastra la punta de $\vec{E}_0$ sobre $P = 0{,}8$ hacia la izquierda hasta que el punto naranja $\vec{U}_b$ caiga sobre el arco verde de $1{,}05\text{ p.u.}$ (alrededor de $x = 1{,}18\text{–}1{,}19$).`,
      ],
    },
    {
      id: "porque-sube-ub",
      label: "¿Por qué al ceder reactiva la tensión en bornes $U_b$ supera a $U_{red}$?",
      message: "Porque la caída $jX_{ext}\\vec{I}$ tiene una componente positiva en el eje real que se suma a $U_{red}$.",
      detail: [
        String.raw`Para mantener $U_b = 1{,}05\text{ p.u.}$ en salida de central con $U_{red} = 1\text{ p.u.}$, el generador necesita aportar cierta reactiva que compense la caída en la línea.`,
      ],
    },
  ],
];

export const G05_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · La curva potencia–ángulo
  [
    {
      id: "por-que-90",
      label: "¿Por qué a partir de $\\delta = 90^\\circ$ el generador pierde el sincronismo?",
      message: "Porque la pendiente $\\frac{dP}{d\\delta}$ pasa a ser negativa: si el rotor se acelera un poco, entrega menos par eléctrico y se embala.",
      detail: [
        String.raw`Entre $0^\circ$ y $90^\circ$, un aumento de $\delta$ aumenta la potencia eléctrica que frena al rotor y restaura el equilibrio. Más allá de $90^\circ$, el par mecánico de la turbina supera siempre al eléctrico y el rotor se dispara fuera de paso.`,
      ],
    },
    {
      id: "transitoria-vs-estatica",
      label: "¿En operación real se trabaja cerca de $\\delta = 90^\\circ$?",
      message: "No: en régimen normal se trabaja en torno a $20^\\circ\text{–}40^\\circ$ para conservar margen ante perturbaciones.",
      detail: [
        String.raw`El límite de $90^\circ$ es el límite de **estabilidad estática** (cambios muy lentos). Ante un cortocircuito o una maniobra brusca, el rotor oscila y hace falta un amplio margen de **estabilidad transitoria**.`,
      ],
    },
  ],
  // Hoja 1 · Funcionando como motor
  [
    {
      id: "motor-sobreexcitado",
      label: "¿Cómo puede un motor consumir potencia activa y a la vez ceder reactiva?",
      message: "El sentido de $P$ lo marca el signo de $\\delta$ y el sentido de $Q$ lo marca la magnitud $E_0\\cos\\delta$ frente a $U$.",
      detail: [
        String.raw`Aunque el eje frene al rotor ($\delta < 0$, $P < 0$), si la excitación es suficientemente alta para que $E_0\cos\delta > U$, la corriente adelanta a la tensión (como un condensador para la red) y el motor cede reactiva.`,
      ],
    },
    {
      id: "condensador-sincrono",
      label: "¿Qué es un condensador síncrono y para qué se usa en la red?",
      message: "Es una máquina síncrona girando en vacío ($P \\approx 0$, $\\delta \\approx 0$) dedicada únicamente a regular reactiva y aportar inercia.",
      detail: [
        String.raw`Variando su corriente de excitación puede inyectar o absorber reactiva de forma continua sin quemar combustible ni mover turbina, estabilizando la tensión de la red.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: límite de estabilidad y motor
  [
    {
      id: "signo-p-motor",
      label: "¿Qué signo pongo a $P$ en la fórmula de $\\sin\\delta$ si funciona como motor?",
      message: "En el convenio de generador, un motor absorbe activa y lleva $P < 0$, lo que da directamente $\\delta < 0$.",
      detail: [
        String.raw`Con $\delta < 0$, $\vec{E}_0$ queda por debajo del eje real (retrasada respecto a $\vec{U}$). La expresión $Q = \frac{E_0 U\cos\delta - U^2}{X_s}$ no cambia porque $\cos(-\delta) = \cos\delta$.`,
      ],
    },
    {
      id: "e0-min-formula",
      label: "¿Por qué la excitación mínima para entregar $P$ es $E_{0,\\min} = \\frac{P\\,X_s}{U}$?",
      message: "Porque la máxima potencia que puede sostener una excitación $E_0$ se da en $\\sin 90^\\circ = 1$.",
      detail: [
        String.raw`Despejando $E_0$ de $P_{\max} = \frac{E_0 U}{X_s} = P$, cualquier valor por debajo de ese $E_{0,\min}$ hace imposible equilibrar la potencia de la turbina.`,
      ],
    },
  ],
  // Hoja 3 · Reto: la mínima excitación
  [
    {
      id: "pista-g05",
      label: "Dame una pista para encontrar la mínima excitación sin perder el paso",
      message: String.raw`Para $P = 0{,}6$, el límite de estabilidad está justo en $\delta = 90^\circ$, es decir, cuando $\vec{E}_0$ queda completamente vertical sobre $x = 0$.`,
      detail: [
        String.raw`Calculando, $E_{0,\min} = \frac{P\,X_s}{U} = 0{,}6 \cdot 1{,}25 = 0{,}75\text{ p.u.}$ Arrastra el punto hacia la izquierda hasta $x = 0{,}00$ sin cruzar la línea roja.`,
      ],
    },
    {
      id: "que-pasa-si-paso",
      label: "¿Por qué al pasar a $x < 0$ el diagrama indica pérdida de sincronismo?",
      message: "Porque $\\delta$ rebasa los $90^\\circ$, entra en la zona inestable de la curva $P\\text{–}\\delta$ y el generador se embala.",
      detail: [
        String.raw`Aunque el módulo $E_0 = \sqrt{E_x^2 + 0{,}75^2}$ volvería a crecer matemáticamente, en la realidad la máquina pierde el sincronismo en cuanto $\delta$ supera $90^\circ$.`,
      ],
    },
  ],
];

export const G06_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Macizo o de chapa
  [
    {
      id: "foucault-rotor",
      label: "¿Por qué el rotor sí puede ser macizo si también lleva campo magnético?",
      message: "Porque el rotor gira exactamente a la misma velocidad que el campo: en régimen permanente ve un flujo constante, no alterno.",
      detail: [
        String.raw`Solo hay corrientes de Foucault importantes cuando el flujo varía en el hierro ($\frac{d\Phi}{dt} \ne 0$). Eso ocurre en el estátor (donde el campo gira frente a los dientes) y solo de forma superficial en las zapatas del rotor debido al dentado del estátor o desequilibrios.`,
      ],
    },
    {
      id: "par-y-tamano",
      label: "¿Por qué más par obliga a hacer la máquina mucho más grande?",
      message: "Porque el par electromagnético que puede dar una máquina eléctrica es proporcional al volumen del rotor ($D^2 L$).",
      detail: [
        String.raw`La inducción magnética en el entrehierro y la densidad lineal de corriente están limitadas por la saturación del hierro y la refrigeración. Para dar el mismo $P = M\omega$ a $100\text{ r/min}$ que a $3\,000\text{ r/min}$, hace falta $30$ veces más par y un volumen mucho mayor.`,
      ],
    },
  ],
  // Hoja 1 · La forma de onda
  [
    {
      id: "paso-acortado",
      label: "¿Qué consigue acortar el paso de las bobinas del estátor y distribuirlas?",
      message: "Reduce el factor de devanado de los armónicos espaciales superiores sin apenas reducir la onda fundamental.",
      detail: [
        String.raw`Al distribuir las espiras en varias ranuras por polo y fase y acortar el paso respecto al paso polar (por ejemplo a $5/6$), se cancelan casi por completo los armónicos $3.^\circ$, $5.^\circ$ y $7.^\circ$, obteniendo una tensión muy próxima a una senoide pura.`,
      ],
    },
    {
      id: "zapata-curva",
      label: "¿Cómo logra la zapata perfilada una inducción senoidal en el entrehierro?",
      message: "Aumentando gradualmente la longitud del entrehierro hacia los bordes del polo para aumentar allí la reluctancia.",
      detail: [
        String.raw`Con una fuerza magnetomotriz constante en el polo, $B \propto 1/\delta_{\text{entrehierro}}$: así la inducción es máxima en el centro y decrece suavemente hacia los extremos.`,
      ],
    },
  ],
  // Hoja 2 · Devanado amortiguador
  [
    {
      id: "arranque-motor-sincrono",
      label: "¿Cómo permite el devanado amortiguador arrancar un motor síncrono?",
      message: "Funciona exactamente igual que la jaula de ardilla de un motor asíncrono hasta acercar el rotor a la velocidad de sincronismo.",
      detail: [
        String.raw`Durante el arranque se mantiene cortocircuitado o con resistencia el devanado de excitación y el campo del estátor induce corrientes en las barras amortiguadoras que generan par de arranque. Cerca de $n_s$ se conecta la excitación continua y el rotor se engancha en sincronismo.`,
      ],
    },
    {
      id: "sin-corriente-regimen",
      label: "¿Produce pérdidas el devanado amortiguador en funcionamiento normal equilibrado?",
      message: "No: en sincronismo puro y carga equilibrada no corta flujo y no circula corriente por sus barras.",
      detail: [
        String.raw`Solo actúa cuando hay deslizamiento momentáneo (oscilaciones pendulares) o cuando aparecen corrientes inversas por cargas desequilibradas.`,
      ],
    },
  ],
  // Hoja 3 · Ensayos de vacío y cortocircuito
  [
    {
      id: "no-satura-cc",
      label: "¿Por qué la característica de cortocircuito es una recta si la máquina tiene hierro?",
      message: "Porque la corriente de cortocircuito es casi puramente inductiva y su reacción de inducido desmagnetiza el núcleo.",
      detail: [
        String.raw`Aunque se aplique mucha excitación $I_e$, la fmm del estátor se opone casi en línea recta a la del rotor, dejando en el entrehierro un flujo neto muy pequeño (solo el necesario para vencer $Z_\sigma I_{cc}$), muy por debajo del codo de saturación.`,
      ],
    },
    {
      id: "xs-saturada-vs-no",
      label: "¿Por qué $X_s$ calculada en la recta del entrehierro es mayor que la saturada?",
      message: "Porque en la recta del entrehierro (sin saturación) hace falta menos $I_e$ para una misma $E_0$, o dicho al revés, la misma $I_e$ daría más $E_0$.",
      detail: [
        String.raw`A medida que la máquina se satura ($E_0$ real por debajo de la línea de entrehierro), el cociente $E_0(I_e)/I_{cc}(I_e)$ disminuye. Por eso en problemas reales se distingue entre la reactancia síncrona no saturada y la saturada.`,
      ],
    },
  ],
  // Hoja 4 · Característica reactiva y Potier
  [
    {
      id: "porque-inductiva-pura",
      label: "¿Por qué el ensayo de la característica reactiva se hace con carga puramente inductiva?",
      message: "Porque con $\\varphi = 90^\\circ$ la caída $jX_\sigma\\vec{I}$ y la reacción de inducido están alineadas directamente en resta con $\\vec{E}_0$.",
      detail: [
        String.raw`Al desaparecer el desfase angular entre fasores, la diferencia entre la curva de vacío y la reactiva se reduce a una simple traslación rígida de catetos ortogonales: el triángulo de Potier.`,
      ],
    },
    {
      id: "para-que-sirve-potier",
      label: "¿Para qué sirve el triángulo de Potier si ya tenemos $X_s$?",
      message: "Para calcular con precisión la corriente de excitación $I_e$ en carga teniendo en cuenta la saturación real del hierro.",
      detail: [
        String.raw`El método de $X_s$ constante sobreestima $E_0$ cuando el núcleo está saturado. Potier separa la caída lineal de dispersión $X_\sigma I$ (que no satura) de la reacción de inducido equivalente $\alpha I$, permitiendo leer el flujo real sobre la curva de vacío.`,
      ],
    },
  ],
];
