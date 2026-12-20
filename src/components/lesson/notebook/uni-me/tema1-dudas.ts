import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 10 lecciones del Tema 1 (Transformadores). */

export const L01_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · La tensión fija el flujo
  [
    {
      id: "444",
      label: "¿De dónde sale el factor $4{,}44$ en la fórmula?",
      message: "Viene de derivar un flujo senoidal y pasar de valor máximo a valor eficaz.",
      detail: [
        String.raw`Si el flujo es $\Phi(t) = \Phi_{\max}\sin(\omega t)$, su derivada vale $\omega\Phi_{\max}\cos(\omega t)$ con $\omega = 2\pi f$. El valor máximo de la fem inducida en $N_1$ espiras es $2\pi f N_1 \Phi_{\max}$.`,
        String.raw`Como la tensión nominal $U_1$ es un valor eficaz, se divide entre $\sqrt{2}$: $\frac{2\pi}{\sqrt{2}} \approx 4{,}4429 \approx 4{,}44$.`,
      ],
    },
    {
      id: "rt",
      label: "¿Qué es $r_t$ y por qué otros libros la llaman $m$ o $a$?",
      message: "$r_t$ es la relación de transformación nominal entre primario y secundario.",
      detail: [
        String.raw`Se define como $r_t = \frac{N_1}{N_2} = \frac{U_{1n}}{U_{20}}$: si $r_t > 1$ el transformador es reductor, y si $r_t < 1$ es elevador.`,
        String.raw`Es solo una cuestión de convenio: en apuntes españoles suele aparecer como $r_t$ o $m$, mientras que los libros anglosajones usan $a$.`,
      ],
    },
    {
      id: "carga",
      label: "¿Por qué el flujo no cambia cuando conecto una carga?",
      message: "Porque la tensión de la red impone la fem que debe inducir el flujo en el primario.",
      detail: [
        String.raw`Al pedir corriente por el secundario, esa corriente desmagnetizaría el núcleo si el primario no reaccionara; pero la red mantiene $U_1$ fija, así que el primario absorbe justo la corriente necesaria para cancelar la fmm del secundario.`,
        String.raw`Solo cambia un poco el flujo por la pequeña caída de tensión en la resistencia e inductancia de dispersión del primario.`,
      ],
    },
  ],
  // Hoja 1 · El codo de saturación
  [
    {
      id: "banda-roja",
      label: "¿Por qué la zona roja empieza justo tras el codo y no en $2\\,I_{0n}$?",
      message: "Porque la saturación empieza en cuanto la curva se aplana, no al duplicarse la corriente.",
      detail: [
        String.raw`El punto marcado en $\approx 2\,I_{0n}$ es solo un ejemplo ya dentro de la zona saturada para cuantificar el salto ($+7\,\%$ de flujo duplica $I_0$).`,
        String.raw`Desde que se rebasa el codo a la derecha de $I_{0n}$, la pendiente cae bruscamente y todo ese tramo ya está saturado.`,
      ],
    },
    {
      id: "deformada",
      label: "¿Por qué se deforma la corriente de vacío al saturar?",
      message: "Porque para que el flujo siga siendo senoidal hacen falta picos de corriente muy agudos.",
      detail: [
        String.raw`La tensión de red es senoidal, así que el flujo $\Phi(t)$ también debe serlo. Cuando la cresta de $\Phi(t)$ entra en la zona plana de la curva $B\text{–}H$, el núcleo pide muchísima más corriente solo en los máximos.`,
        String.raw`El resultado es una corriente puntiaguda, rica en armónicos impares (sobre todo el tercero).`,
      ],
    },
    {
      id: "frecuencia",
      label: "¿Por qué menos espiras o menos frecuencia también saturan el núcleo?",
      message: String.raw`Porque $\Phi_{\max} = \frac{U_1}{4{,}44\,f\,N_1}$: $f$ y $N_1$ están en el denominador.`,
      detail: [
        String.raw`Si bajas la frecuencia sin bajar proporcionalmente la tensión (por ejemplo, conectar a 50 Hz un equipo de 60 Hz a su tensión nominal), el flujo sube un $20\,\%$ y dispara la corriente de vacío.`,
      ],
    },
  ],
  // Hoja 2 · Por qué el núcleo es de hierro
  [
    {
      id: "foucault",
      label: "¿Qué significa chapa laminada y aislada para frenar Foucault?",
      message: "Evita que el bloque de hierro actúe como una espira en cortocircuito para el flujo alterno.",
      detail: [
        String.raw`El flujo alterno induce corrientes parásitas (de Foucault) dentro del propio acero conductor, que no hacen trabajo útil y calientan el núcleo.`,
        String.raw`Apilando láminas finas (de unas décimas de milímetro) barnizadas entre sí, las corrientes quedan encerradas en cada lámina, con mucha más resistencia y pérdidas mucho menores.`,
      ],
    },
    {
      id: "grano",
      label: "¿Qué es el grano orientado y qué se gana con él?",
      message: "Son chapas con los cristales alineados en la dirección del flujo para imanarse más fácil.",
      detail: [
        String.raw`Al alinear la estructura cristalina durante el laminado, la chapa alcanza una inducción $B$ más alta antes de llegar al codo (en torno a $1{,}6\text{–}1{,}7\text{ T}$ frente a $1{,}2\text{–}1{,}3\text{ T}$).`,
        String.raw`Como $\Phi = B\cdot S_{Fe}$, soportar más inducción sin saturar permite fabricar el núcleo con menos sección de hierro y menos peso.`,
      ],
    },
    {
      id: "silicio",
      label: "¿Por qué acero al silicio y no hierro puro?",
      message: "Añadir silicio sube la resistividad eléctrica del acero y estrecha el ciclo de histéresis.",
      detail: [
        String.raw`Al subir la resistividad (con un $3\text{–}4\,\%$ de silicio), bajan todavía más las corrientes de Foucault, y al estrechar el lazo $B\text{–}H$ disminuyen las pérdidas por histéresis en cada ciclo.`,
      ],
    },
  ],
  // Hoja 3 · La corriente de conexión
  [
    {
      id: "paso-cero",
      label: "¿Por qué el peor instante de cierre es cuando la tensión pasa por cero?",
      message: "Porque el flujo es la integral de la tensión y acumula todo el semiciclo positivo en el mismo sentido.",
      detail: [
        String.raw`En régimen permanente, cuando la tensión pasa por cero el flujo está en su pico negativo $-\Phi_{\max}$. Si al cerrar parte de cero (o de $+\Phi_r$), tras medio ciclo habrá subido $2\,\Phi_{\max}$ desde su punto de partida y alcanzará casi $2\,\Phi_{\max} + \Phi_r$.`,
        String.raw`En cambio, si se cierra en el máximo de tensión, el flujo parte de cero hacia un régimen cuyo valor instantáneo también era cero, y no hay transitorio.`,
      ],
    },
    {
      id: "picos-un-lado",
      label: "¿Por qué los picos de conexión salen solo hacia un sentido?",
      message: "Porque la componente continua del flujo desplaza la onda hacia un único extremo de saturación.",
      detail: [
        String.raw`Mientras esa componente aperiódica no se amortigua en las resistencias del primario, el núcleo solo se satura en los máximos de un signo y apenas llega a saturar en el semiciclo contrario.`,
      ],
    },
  ],
  // Hoja 4 · Cómo se calcula: flujo y espiras
  [
    {
      id: "seccion-neta",
      label: "¿Qué diferencia hay entre la sección geométrica y la sección neta $S_{Fe}$?",
      message: "La sección neta descuenta el espacio que ocupan el barniz aislante y las holguras entre chapas.",
      detail: [
        String.raw`Se calcula como $S_{Fe} = k_a \cdot S_{\text{geom}}$, donde el factor de apilamiento $k_a$ suele rondar $0{,}90\text{–}0{,}97$.`,
        String.raw`El flujo solo cuenta en el hierro real; usar la sección bruta daría una inducción $B_{\max}$ menor que la verdadera.`,
      ],
    },
    {
      id: "redondeo-espiras",
      label: "¿Por qué se redondea $N_2$ al entero superior y se recalcula $U_2$?",
      message: "Porque en un devanado no existen fracciones de espira.",
      detail: [
        String.raw`Al cambiar ligeramente el número entero de espiras, cambia la relación real $N_1/N_2$ y con ella la tensión exacta que aparece en vacío en el secundario.`,
      ],
    },
  ],
  // Hoja 5 · Reto: elige la toma
  [
    {
      id: "pista-l1",
      label: "Dame una pista para elegir la toma",
      message: "La red está un $5\,\%$ por encima de $6\text{ kV}$, así que el primario necesita un $5\,\%$ más de espiras.",
      detail: [
        String.raw`Si con $6\text{ kV}$ hacían falta $600$ espiras para tener $10\text{ V/espira}$, con $6{,}3\text{ kV}$ hacen falta $6\,300 / 10 = 630$ espiras para mantener el mismo flujo nominal y dar $230\text{ V}$ en las $23$ espiras del secundario.`,
      ],
    },
    {
      id: "mas-espiras",
      label: "¿Por qué añadir espiras en el primario baja el flujo si la red no cambia?",
      message: "Porque cada espira soporta menos voltios y necesita menos flujo para inducirlos.",
      detail: [
        String.raw`Con $U_1$ y $f$ fijas, $\Phi_{\max} = \frac{U_1}{4{,}44\,f\,N_1}$: al subir $N_1$ un $5\,\%$, la tensión por espira vuelve al valor nominal y el núcleo sale de la zona de saturación.`,
      ],
    },
  ],
];

export const L02_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · El circuito equivalente
  [
    {
      id: "reducir",
      label: "¿Por qué $U'_2 = r_t U_2$ e $I'_2 = I_2/r_t$ al pasar al primario?",
      message: "Para sustituir el transformador ideal por una unión directa conservando la potencia.",
      detail: [
        String.raw`Al multiplicar la tensión por $r_t$ y dividir la corriente por $r_t$, el producto $U'_2 I'_2 = U_2 I_2$ sigue siendo idéntico, y las impedancias quedan multiplicadas por $r_t^2$.`,
      ],
    },
    {
      id: "aproximado",
      label: "¿Por qué se puede mover la rama de vacío a la entrada sin apenas error?",
      message: "Porque la corriente de vacío $I_0$ suele ser solo un $1\text{–}3\,\%$ de la nominal.",
      detail: [
        String.raw`La caída que provoca $I_0$ en $R_1 + jX_1$ es despreciable, y pasar la rama paralelo a los bornes de entrada permite separar limpiamente la rama de vacío de la rama serie.`,
      ],
    },
  ],
  // Hoja 1 · Dos ensayos, dos ramas
  [
    {
      id: "vacio-cc",
      label: "¿Por qué el ensayo de vacío mide solo el hierro y el de corto solo el cobre?",
      message: "Porque en vacío falta la corriente de carga y en cortocircuito falta la tensión nominal.",
      detail: [
        String.raw`En vacío ($I_2 = 0$), por el primario solo pasa $I_0$, muy pequeña, de modo que $I_0^2 R_1$ es despreciable frente a $P_{Fe}$.`,
        String.raw`En cortocircuito basta una tensión del orden del $4\text{–}8\,\%$ de $U_n$ para alcanzar $I_n$. Como las pérdidas en el hierro van con $U^2$, caen por debajo del $1\,\%$ de su valor nominal y casi todo lo que marca el vatímetro es cobre.`,
      ],
    },
    {
      id: "escalado",
      label: "¿Por qué $U_{cc}$ escala con $I$ pero $P_{cc}$ escala con $I^2$?",
      message: "Porque la caída en la impedancia es lineal ($U = Z\cdot I$) y las pérdidas por efecto Joule son cuadráticas ($P = R\cdot I^2$).",
      detail: [
        String.raw`Si haces el ensayo al $80\,\%$ de $I_n$, la tensión medida será $0{,}8\,U_{cc}$, pero la potencia medida será $0{,}8^2\,P_{cc} = 0{,}64\,P_{cc}$.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: parámetros desde los ensayos
  [
    {
      id: "lado-ensayo",
      label: "¿Cómo sé desde qué lado quedan $R_{Fe}$, $X_\mu$ y $R_{cc}$?",
      message: "Siempre quedan referidos al lado donde se conectaron los aparatos de medida.",
      detail: [
        String.raw`Si el ensayo de vacío se hace por baja tensión (lo más seguro y cómodo en laboratorio), $R_{Fe}$ y $X_\mu$ salen en el lado de baja. Para pasarlas al de alta se multiplican por $r_t^2$.`,
      ],
    },
    {
      id: "eps-unidades",
      label: "¿Qué diferencia hay entre $\\varepsilon_{cc}$ en tanto por uno y en tanto por ciento?",
      message: "Solo un factor $100$: en fórmulas va en tanto por uno (p. ej. $0{,}045$), en placas en tanto por ciento ($4{,}5\,\%$).",
      detail: [
        String.raw`Si usas $\varepsilon_{cc} = \frac{U_{cc}}{U_n}$ directamente, obtienes un número menor que $1$. Si lo multiplicas por $100$, lo expresas en $\%$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: ensayo de cortocircuito
  [
    {
      id: "pista-l2",
      label: "Dame una pista para ajustar el regulador",
      message: String.raw`Calcula primero la corriente nominal del primario $I_{1n} = \frac{S_n}{U_{1n}}$ y la tensión $U_{cc} = \varepsilon_{cc}\,U_{1n}$.`,
      detail: [
        String.raw`Con $S_n = 100\text{ kVA}$ y $U_{1n} = 10\,000\text{ V}$, resulta $I_{1n} = 10\text{ A}$. La tensión de cortocircuito del ensayo normalizado ($\varepsilon_{cc} = 4{,}5\,\%$) es $0{,}045 \cdot 10\,000 = 450\text{ V}$.`,
      ],
    },
    {
      id: "poca-tension",
      label: "¿Por qué hace falta tan poca tensión para alcanzar la corriente nominal?",
      message: "Porque con el secundario en cortocircuito no hay fem opuesta de carga y solo frena la impedancia interna $Z_{cc}$.",
      detail: [
        String.raw`Si aplicaras los $10\,000\text{ V}$ nominales en esas condiciones, circularía más de $22$ veces la corriente nominal y se destruiría el devanado.`,
      ],
    },
  ],
];

export const L03_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · El triángulo de Kapp
  [
    {
      id: "90-grados",
      label: "¿Por qué $X_{cc}\\cdot I$ va $90^\\circ$ por delante de $R_{cc}\\cdot I$?",
      message: "Porque la reactancia es una bobina ($jX_{cc}$) y adelanta la tensión $90^\\circ$ respecto a la corriente.",
      detail: [
        String.raw`En el fasor suma $\vec{U}_1 = \vec{U}'_2 + R_{cc}\vec{I} + jX_{cc}\vec{I}$, la caída resistiva va en fase con $\vec{I}$ y la inductiva es perpendicular a ella.`,
      ],
    },
    {
      id: "proyeccion",
      label: "¿Por qué basta la proyección horizontal para calcular $\\Delta u$?",
      message: "Porque el triángulo de Kapp mide apenas un $4\text{–}6\,\%$ del fasor $U'_2$ y apenas gira el ángulo total.",
      detail: [
        String.raw`Como el desfase entre $\vec{U}_1$ y $\vec{U}'_2$ es minúsculo, la componente perpendicular a $U'_2$ casi no cambia la longitud de la hipotenusa.`,
      ],
    },
  ],
  // Hoja 1 · Carga capacitiva: efecto Ferranti
  [
    {
      id: "ferranti",
      label: "¿Cómo puede ser mayor la tensión en carga que en vacío?",
      message: "Con carga capacitiva adelantada, la caída inductiva $X_{cc}I$ apunta en sentido contrario y levanta a $U'_2$.",
      detail: [
        String.raw`En $\vec{U}_1 = \vec{U}'_2 + (R_{cc}+jX_{cc})\vec{I}$, si $\vec{I}$ va muy adelantada, $jX_{cc}\vec{I}$ apunta casi hacia atrás respecto a $\vec{U}_1$. Así, $|U'_2|$ acaba siendo mayor que $|U_1|$.`,
      ],
    },
    {
      id: "cero-caida",
      label: "¿Con cualquier carga capacitiva sube la tensión?",
      message: "No: tiene que compensar primero la caída resistiva $\\varepsilon_{Rcc}\\cos\\varphi$.",
      detail: [
        String.raw`Si el ángulo capacitivo es pequeño, $\varepsilon_{Rcc}\cos\varphi$ sigue ganando a $\varepsilon_{Xcc}|\sin\varphi|$ y la tensión todavía cae un poco. Solo hay efecto Ferranti pasado el ángulo donde $\tan|\varphi| = \frac{\varepsilon_{Rcc}}{\varepsilon_{Xcc}}$.`,
      ],
    },
  ],
  // Hoja 2 · El flujo de dispersión
  [
    {
      id: "compromiso-ecc",
      label: "¿Por qué no se diseña el transformador con $\\varepsilon_{cc} \\approx 0$ para no tener caída?",
      message: "Porque entonces la corriente de cortocircuito en bornes sería enorme e inmanejable.",
      detail: [
        String.raw`Como $I_{cc} = I_n / \varepsilon_{cc}$, reducir $\varepsilon_{cc}$ a la mitad duplica la corriente de falta y cuadruplica los esfuerzos mecánicos sobre los devanados.`,
      ],
    },
    {
      id: "dispersion",
      label: "¿Qué diferencia física hay entre el flujo común y el de dispersión?",
      message: "El flujo común abraza los dos devanados por el hierro; el de dispersión solo abraza al suyo cerrándose por el aire.",
      detail: [
        String.raw`Al pasar en gran parte por el aire o el aceite (que no saturan), las reactancias de dispersión $X_1$ y $X'_2$ son constantes aunque varíe la corriente.`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: tensión en carga
  [
    {
      id: "signo-phi",
      label: "¿Cómo no equivocarse con el signo de $\\sin\\varphi$?",
      message: "Si la carga es inductiva, la reactancia aumenta la caída ($+$); si es capacitiva, la reduce ($-$).",
      detail: [
        String.raw`Si usas la fórmula con valor absoluto $|\sin\varphi|$, escribe $+$ para carga inductiva y $-$ para capacitiva. Si usas $\varphi < 0$ para capacitiva, el propio signo de $\sin\varphi$ ya resta.`,
      ],
    },
    {
      id: "u1-o-u2",
      label: "¿Cuándo multiplico por $(1 - \\Delta u)$ y cuándo por $(1 + \\Delta u)$?",
      message: "En el secundario en carga la tensión baja, así que lleva $(1 - \\Delta u)$; si fijas $U_2$, sube el primario con $(1 + \\Delta u)$.",
      detail: [
        String.raw`Recuerda que $\Delta u = \frac{U_{20} - U_2}{U_{20}}$: con $\Delta u > 0$, la tensión de salida $U_2$ es menor que la de vacío $U_{20}$.`,
      ],
    },
  ],
  // Hoja 4 · Reto: sin caída a plena carga
  [
    {
      id: "pista-l3",
      label: "Dame una pista para anular la caída de tensión",
      message: String.raw`Necesitas que la carga sea capacitiva ($\varphi < 0$) hasta cumplir $\varepsilon_{Rcc}\cos\varphi = \varepsilon_{Xcc}|\sin\varphi|$.`,
      detail: [
        String.raw`Eso da $\tan|\varphi| = \frac{\varepsilon_{Rcc}}{\varepsilon_{Xcc}}$: mueve la punta de $I$ hacia arriba (ángulos negativos) hasta que $\Delta u$ se acerque a $0{,}00\,\%$ y $U_2$ marque $400\text{ V}$.`,
      ],
    },
    {
      id: "resistiva",
      label: "¿Por qué con carga puramente resistiva ($\\varphi = 0^\\circ$) sigue habiendo caída?",
      message: "Porque aunque $\\sin 0^\\circ = 0$ y no proyecte $X_{cc}$, la resistencia $R_{cc}$ sigue restando toda su caída.",
      detail: [
        String.raw`En $\varphi = 0^\circ$ queda $\Delta u = c\,\varepsilon_{Rcc} > 0$. Para anular esa caída hace falta un poco de corriente capacitiva que compense el término resistivo.`,
      ],
    },
  ],
];

export const L04_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Cambiar espiras para corregir la tensión
  [
    {
      id: "tomas-en-alta",
      label: "¿Por qué las tomas de regulación se colocan en el devanado de alta tensión?",
      message: "Porque en alta hay menos corriente y más espiras: los contactos sufren menos y el ajuste es más fino.",
      detail: [
        String.raw`Al tener el lado de alta mucha menor intensidad, el conmutador es más compacto y barato. Además, al haber muchas espiras, cambiar un $2{,}5\,\%$ corresponde a un número entero cómodo de espiras.`,
      ],
    },
    {
      id: "toma-positiva",
      label: "¿Por qué una toma positiva ($+5\\,\\%$) baja la tensión de salida?",
      message: "Porque añade un $5\\,\\%$ más de espiras en el primario, aumentando la relación de transformación $r_t$.",
      detail: [
        String.raw`Al dividir la tensión de red entre más espiras del primario, hay menos voltios por espira y por tanto menos tensión en el secundario (justo lo que hace falta cuando la red viene alta).`,
      ],
    },
  ],
  // Hoja 1 · Cómo se calcula: toma y corriente
  [
    {
      id: "sin-carga-o-con",
      label: "¿Qué relación se usa para hallar $I_1$ desde $I_2$: la nominal o la de la toma?",
      message: "La de la toma elegida: la relación de transformación real pasa a ser $\\frac{U_{red}}{U_{20}}$.",
      detail: [
        String.raw`Como $U_{20}$ es la tensión en vacío real que da el secundario con esa toma y $U_{red}$, igualando potencias aparentes queda $I_1 = I_2\,\frac{U_{20}}{U_{red}}$.`,
      ],
    },
    {
      id: "signo-t",
      label: "¿Qué signo lleva $t$ en $(1 + t)$?",
      message: "Positivo si añades espiras ($+2{,}5\,\% \to t = +0{,}025$) y negativo si quitas ($-5\,\% \to t = -0{,}05$).",
      detail: [
        String.raw`El factor $(1 + t)$ multiplica siempre a $N_1$ o a $U_{1n}$, porque representa las espiras activas respecto a las de la toma principal.`,
      ],
    },
  ],
  // Hoja 2 · Reto: 400 V en la carga
  [
    {
      id: "pista-l4",
      label: "Dame una pista para elegir la toma del conmutador",
      message: "La red sube un $5\,\%$, pero también hay una caída del $3\,\%$ en carga que conviene compensar.",
      detail: [
        String.raw`Si pones $+5\,\%$, en vacío te quedarás en $400\text{ V}$ y con la caída del $3\,\%$ bajarás a $388\text{ V}$. Prueba $+2{,}5\,\%$ para que el secundario en vacío quede un poco por encima de $400\text{ V}$ y en carga caiga justo dentro de la banda verde.`,
      ],
    },
    {
      id: "sin-tension",
      label: "¿Se puede girar ese conmutador con el transformador en servicio?",
      message: "No: un cambiador de tomas estándar se maniobra sin tensión.",
      detail: [
        String.raw`Para cambiar de toma bajo carga hace falta un regulador en carga (OLTC) con resistencias o reactancias de paso que no abran el circuito ni cortocircuiten espiras durante el salto.`,
      ],
    },
  ],
];

export const L05_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Pérdidas fijas y variables
  [
    {
      id: "por-que-fijas",
      label: "¿Por qué las pérdidas en el hierro son fijas aunque cambie la carga?",
      message: "Porque dependen de la tensión y la frecuencia, que apenas varían con la carga.",
      detail: [
        String.raw`El flujo máximo en el núcleo lo impone $U_1$ (salvo la pequeña caída serie), así que las pérdidas por histéresis y Foucault son prácticamente iguales en vacío que a plena carga: $P_{Fe} \approx P_0$.`,
      ],
    },
    {
      id: "cuadrado-carga",
      label: "¿Por qué las pérdidas en el cobre crecen con $c^2$?",
      message: "Porque la corriente es proporcional a $c$ y el calentamiento Joule va con $I^2$.",
      detail: [
        String.raw`Si el índice de carga es $c = I/I_n$, entonces $P_{Cu} = R_{cc} I^2 = R_{cc}(c I_n)^2 = c^2 P_{cc}$.`,
      ],
    },
  ],
  // Hoja 1 · Dónde está el máximo
  [
    {
      id: "derivada-max",
      label: "¿Por qué el rendimiento máximo ocurre justo cuando $P_{Cu} = P_{Fe}$?",
      message: "Porque en ese punto la proporción entre pérdidas totales y potencia útil es mínima.",
      detail: [
        String.raw`Al escribir $\eta = \frac{1}{1 + \frac{P_0}{c S_n\cos\varphi} + \frac{c P_{cc}}{S_n\cos\varphi}}$, maximizar $\eta$ equivale a minimizar $\frac{P_0}{c} + c P_{cc}$. Derivando respecto a $c$ e igualando a cero resulta $c^2 P_{cc} = P_0$.`,
      ],
    },
    {
      id: "cos-phi",
      label: "¿Por qué $c_{opt}$ no depende de $\\cos\\varphi$, aunque $\\eta_{\\max}$ sí dependa?",
      message: "Porque el factor de potencia multiplica a la potencia útil en el numerador, pero no cambia las pérdidas.",
      detail: [
        String.raw`Con $\cos\varphi = 0{,}8$ el rendimiento máximo será más bajo que con $\cos\varphi = 1$, pero el máximo de la curva cae exactamente en la misma carga $c_{opt} = \sqrt{P_0 / P_{cc}}$.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: rendimiento
  [
    {
      id: "p2-en-kw",
      label: "¿Qué hago si el enunciado ya me da la carga en kW en lugar de kVA?",
      message: String.raw`Si te dan la potencia activa $P_2$, la divides por $\cos\varphi$ para sacar $S$ y luego $c = \frac{S}{S_n}$.`,
      detail: [
        String.raw`Recuerda que $S_n$ viene en kVA y el cobre depende de la corriente total ($S$), no solo de la parte activa ($P_2$).`,
      ],
    },
    {
      id: "2p0",
      label: "¿Por qué en la fórmula de $\\eta_{\\max}$ aparece $2P_0$ en el denominador?",
      message: "Porque en el rendimiento máximo el cobre pierde exactamente lo mismo que el hierro: $P_{Cu} = P_0$.",
      detail: [
        String.raw`La suma de pérdidas $P_0 + c_{opt}^2 P_{cc}$ se convierte simplemente en $P_0 + P_0 = 2P_0$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el punto de máximo rendimiento
  [
    {
      id: "pista-l5",
      label: "Dame una pista para encontrar el máximo",
      message: "Arrastra el punto hasta que la barra de pérdidas en el cobre iguale los $400\\text{ W}$ de la barra del hierro.",
      detail: [
        String.raw`Numéricamente corresponde a $c_{opt} = \sqrt{\frac{400}{1\,500}} \approx 0{,}52$. Verás que en ese punto el porcentaje $\eta$ marca su pico.`,
      ],
    },
    {
      id: "copt-bajo",
      label: "¿Por qué los transformadores de distribución suelen tener el máximo cerca de $c \\approx 0{,}5$?",
      message: "Porque pasan muchas horas al día a media carga o menos, y así rinden mejor en el conjunto del día.",
      detail: [
        String.raw`A cambio, se diseñan con $P_0$ bastante menor que $P_{cc}$ para no desperdiciar energía en vacío durante la noche.`,
      ],
    },
  ],
];

export const L06_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Línea y bobina: estrella y triángulo
  [
    {
      id: "raiz-de-3",
      label: "¿Por qué siempre aparece $\\sqrt{3}$ entre línea y fase?",
      message: "Porque en un sistema trifásico equilibrado las fases están desfasadas $120^\\circ$.",
      detail: [
        String.raw`Al restar dos tensiones de fase a $120^\\circ$ para obtener la tensión de línea (en estrella) o dos corrientes de fase a $120^\\circ$ para obtener la de línea (en triángulo), la diagonal del triángulo mide $\sqrt{3} \approx 1{,}732$ veces el lado.`,
      ],
    },
    {
      id: "potencia-comun",
      label: "¿Por qué la potencia es $\\sqrt{3}\\,U_L\\,I_L$ tanto en estrella como en triángulo?",
      message: "Porque la potencia de las tres fases es $3\\,U_{bob}\\,I_{bob}$, y el $\\sqrt{3}$ siempre compensa al $3$.",
      detail: [
        String.raw`En estrella $3\cdot\frac{U_L}{\sqrt{3}}\cdot I_L = \sqrt{3}U_L I_L$; en triángulo $3\cdot U_L\cdot\frac{I_L}{\sqrt{3}} = \sqrt{3}U_L I_L$.`,
      ],
    },
  ],
  // Hoja 1 · Cortocircuito en bornes
  [
    {
      id: "icc-formula",
      label: "¿De dónde sale $I_{cc} = I_n / \\varepsilon_{cc}$?",
      message: "De comparar el cortocircuito con tensión $U_n$ frente al ensayo de cortocircuito con tensión $U_{cc}$.",
      detail: [
        String.raw`Si con $U_{cc} = \varepsilon_{cc} U_n$ ya circula $I_n$, al aplicar toda la tensión nominal $U_n$ la corriente sube en la misma proporción: $I_{cc} = I_n \frac{U_n}{U_{cc}} = \frac{I_n}{\varepsilon_{cc}}$.`,
      ],
    },
    {
      id: "red-infinita",
      label: "¿Qué significa «red de potencia infinita»?",
      message: "Que la red que alimenta al primario mantiene $U_n$ constante incluso durante el cortocircuito.",
      detail: [
        String.raw`En una red real con cierta impedancia de línea, la tensión en el primario caería un poco y la corriente de falta sería algo menor; el cálculo con red infinita da la cota máxima de seguridad.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: corrientes de línea y de bobina
  [
    {
      id: "linea-en-trifasico",
      label: "¿Las tensiones de placa de un transformador trifásico son siempre de línea?",
      message: "Sí: si no se dice lo contrario, $U_{1n}$ y $U_{2n}$ son tensiones compuestas (de línea).",
      detail: [
        String.raw`Por eso $I_n = \frac{S_n}{\sqrt{3}\,U_n}$ da siempre la corriente nominal de línea. Solo después, según sea estrella o triángulo, pasas a la tensión o corriente de cada bobina.`,
      ],
    },
    {
      id: "bobina-en-cc",
      label: "¿También se divide por $\\sqrt{3}$ la corriente de cortocircuito dentro de una bobina en triángulo?",
      message: "Sí, en cortocircuito trifásico simétrico vale la misma relación entre línea y bobina.",
      detail: [
        String.raw`Si la corriente de línea en falta vale $I_{cc}$, cada fase del triángulo soporta $I_{cc}/\sqrt{3}$, mientras que en estrella cada bobina lleva la $I_{cc}$ entera.`,
      ],
    },
  ],
  // Hoja 3 · Reto: conecta el Dyn
  [
    {
      id: "pista-l6",
      label: "Dame una pista para elegir la conexión de alta y baja",
      message: "Busca qué conexión aguanta $20\\text{ kV}$ en cada bobina de alta y cuál saca el hilo neutro de $230\\text{ V}$ en baja.",
      detail: [
        String.raw`En alta, el triángulo (D) pone los $20\\text{ kV}$ de línea en cada bobina; en baja, la estrella (y) saca el neutro para dar $400/\\sqrt{3} \\approx 230\\text{ V}$ entre fase y neutro.`,
      ],
    },
    {
      id: "sin-neutro",
      label: "¿Por qué un secundario en triángulo no puede dar $230\\text{ V}$?",
      message: "Porque las tres bobinas forman un anillo cerrado sin punto común al que conectar el neutro.",
      detail: [
        String.raw`Para tener dos tensiones a la vez ($400\\text{ V}$ entre fases y $230\\text{ V}$ fase-neutro) hace falta una estrella (o un zigzag) con el punto neutro accesible.`,
      ],
    },
  ],
];

export const L07_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Condiciones para acoplar
  [
    {
      id: "circulacion",
      label: "¿Por qué circula corriente en vacío si no coinciden las relaciones de transformación?",
      message: "Porque los dos secundarios intentan imponer tensiones distintas sobre las mismas barras de baja.",
      detail: [
        String.raw`Esa diferencia $\Delta U$ queda aplicada directamente sobre la suma de las pequeñas impedancias de cortocircuito $Z_{ccA} + Z_{ccB}$ y genera una corriente que gira entre ambos transformadores aunque la carga sea nula.`,
      ],
    },
    {
      id: "grupo-distinto",
      label: "¿Qué pasa si se acoplan dos transformadores con distinto índice horario?",
      message: "Un cortocircuito directo entre los secundarios aunque las tensiones tengan el mismo módulo.",
      detail: [
        String.raw`Si un secundario está desfasado aunque solo sea $30^\circ$ respecto al otro, la diferencia vectorial de sus tensiones es enorme ($2U\sin 15^\circ \approx 0{,}52\,U$) y destruye los devanados al cerrar el interruptor.`,
      ],
    },
  ],
  // Hoja 1 · Cómo se reparten la carga
  [
    {
      id: "menor-ecc",
      label: "¿Por qué va más cargado el transformador que tiene menor $\\varepsilon_{cc}$?",
      message: "Porque ofrece menos impedancia relativa al paso de la corriente y todos comparten la misma caída $\\Delta u$.",
      detail: [
        String.raw`Como $\Delta u \approx c_A\varepsilon_{ccA} = c_B\varepsilon_{ccB}$, si A tiene $\varepsilon_{cc}$ más pequeña que B, su índice de carga $c_A$ tiene que ser mayor para producir la misma caída de tensión.`,
      ],
    },
    {
      id: "smax-menor",
      label: "¿Por qué la potencia máxima del conjunto es menor que $S_A + S_B$?",
      message: "Porque uno llega al $100\\,\\%$ de su capacidad antes de que el otro pueda aprovechar toda la suya.",
      detail: [
        String.raw`Solo cuando $\varepsilon_{ccA} = \varepsilon_{ccB}$ los dos llegan al $100\,\%$ a la vez y se suma $S_A + S_B$ completa.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: reparto en paralelo
  [
    {
      id: "cual-satura-antes",
      label: "¿Siempre llega primero al $100\\,\\%$ el de menor potencia nominal?",
      message: "No: llega antes el de menor $\\varepsilon_{cc}$, tenga más o menos potencia nominal que el otro.",
      detail: [
        String.raw`Un transformador grande con $\varepsilon_{cc} = 4\,\%$ se cargará al $100\,\%$ antes que uno pequeño con $\varepsilon_{cc} = 6\,\%$, porque lo que manda en $c_A\varepsilon_{ccA} = c_B\varepsilon_{ccB}$ es la tensión de cortocircuito relativa.`,
      ],
    },
    {
      id: "angulos-distintos",
      label: "¿Qué cambia si los ángulos de cortocircuito $\\varphi_{cc}$ no son iguales?",
      message: "Entonces las corrientes $I_A$ e $I_B$ tienen distinto ángulo y su suma aritmética ya no es exacta.",
      detail: [
        String.raw`En la fórmula escalar se asume que $R_{cc}/X_{cc}$ es parecido en ambos; si difiere mucho, habría que sumar las corrientes de forma fasorial (compleja).`,
      ],
    },
  ],
  // Hoja 3 · Reto: carga máxima del conjunto
  [
    {
      id: "pista-l7",
      label: "Dame una pista para encontrar la carga máxima",
      message: String.raw`A tiene menor $\varepsilon_{cc}$ ($4\,\% < 5\,\%$), así que A manda el límite: sube la carga hasta que la barra de A marque justo $100\,\%$.`,
      detail: [
        String.raw`Con $c_A = 1$, $c_B = \frac{4}{5} = 0{,}8$ ($80\,\%$). La potencia total máxima es $400\cdot 1 + 600\cdot 0{,}8 = 880\text{ kVA}$.`,
      ],
    },
    {
      id: "carga-de-b",
      label: "¿Al $80\\,\\%$ de B le queda margen todavía, pero no se puede subir más?",
      message: "Exacto: si subieras de $880\\text{ kVA}$, B aguantaría pero A pasaría del $100\\,\\%$ y se sobrecargaría.",
      detail: [
        String.raw`En paralelo no puedes elegir cuánta corriente va por cada máquina; el reparto lo fija la igualdad de caídas de tensión entre barras.`,
      ],
    },
  ],
];

export const L08_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Una base para todo el sistema
  [
    {
      id: "desaparece-rt",
      label: "¿Por qué al usar bases distintas en cada zona desaparece $r_t$?",
      message: "Porque el cambio de tensión base entre una zona y la siguiente ya coincide con la relación $r_t$.",
      detail: [
        String.raw`Si el transformador es de $66/20\text{ kV}$ y eliges $U_{b1}=66\text{ kV}$ y $U_{b2}=20\text{ kV}$, una tensión de $1\text{ p.u.}$ en un lado sigue siendo $1\text{ p.u.}$ en el otro, y las impedancias base ya llevan incorporado el factor $r_t^2$.`,
      ],
    },
    {
      id: "zb-sin-raiz3",
      label: "¿Por qué en trifásica $Z_b = U_b^2 / S_b$ no lleva $\\sqrt{3}$?",
      message: "Porque la tensión de línea lleva un $\\sqrt{3}$ que se cancela con el del cálculo trifásico.",
      detail: [
        String.raw`En el equivalente monofásico por fase, $Z_b = \frac{U_{f,b}}{I_b} = \frac{U_b / \sqrt{3}}{S_b / (\sqrt{3} U_b)} = \frac{U_b^2}{S_b}$. Los dos $\sqrt{3}$ desaparecen al dividirse.`,
      ],
    },
  ],
  // Hoja 1 · Cambiar de base
  [
    {
      id: "ecc-como-pu",
      label: "¿Por qué la $\\varepsilon_{cc}$ del catálogo es directamente la impedancia en p.u. propia?",
      message: "Porque por definición $\\varepsilon_{cc} = \\frac{Z_{cc} I_n}{U_n} = \\frac{Z_{cc}}{U_n/I_n} = \\frac{Z_{cc}}{Z_{b,propia}}$.",
      detail: [
        String.raw`Es la impedancia de cortocircuito dividida entre la impedancia base nominal del propio transformador, así que solo hace falta cambiarla de $(S_n, U_n)$ a la base común $(S_b, U_b)$.`,
      ],
    },
    {
      id: "xred",
      label: "¿De dónde sale $x_{red} = S_b / S_{cc}$?",
      message: "De recordar que la potencia de cortocircuito de la red es $S_{cc} = \\frac{U_b^2}{X_{red}}$.",
      detail: [
        String.raw`Dividiendo $X_{red} = \frac{U_b^2}{S_{cc}}$ entre $Z_b = \frac{U_b^2}{S_b}$, se simplifica $U_b^2$ y queda directamente $x_{red} = \frac{S_b}{S_{cc}}$.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: cortocircuito por unidad
  [
    {
      id: "ub-al-volver",
      label: "¿Qué tensión base $U_b$ uso al pasar de $i_{cc}$ en p.u. a amperios?",
      message: "La tensión base de la zona concreta donde se produce el cortocircuito.",
      detail: [
        String.raw`En p.u. la corriente de falta es un único número válido en todo el circuito, pero al multiplicarlo por $I_b = \frac{S_b}{\sqrt{3}\,U_b}$ obtienes los amperios reales del tramo correspondiente a esa $U_b$.`,
      ],
    },
    {
      id: "base-distinta-un",
      label: "¿Qué pasa si la tensión nominal del transformador no coincide exactamente con la $U_b$ de esa zona?",
      message: "Entonces en el cambio de base hay que mantener el factor completo $\\left(\\frac{U_{n}}{U_b}\\right)^2$.",
      detail: [
        String.raw`Solo cuando $U_b$ de cada zona coincide con la relación nominal de los transformadores se simplifica la fórmula a $x_T = \varepsilon_{cc}\frac{S_b}{S_n}$.`,
      ],
    },
  ],
];

export const L09_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Lo que limita la potencia es la temperatura
  [
    {
      id: "punto-caliente",
      label: "¿Por qué se suma $\\Delta\\theta_{pc}$ si ya está contado el calentamiento medio?",
      message: "Porque el interior de las bobinas evacua peor el calor y está más caliente que el valor medio.",
      detail: [
        String.raw`Lo que medimos por variación de resistencia es el calentamiento medio del cobre ($\Delta\theta$), pero el aislamiento empieza a degradarse por su punto más caliente ($\Delta\theta_{pc}$ grados por encima).`,
      ],
    },
    {
      id: "manda-aislamiento",
      label: "¿Por qué la potencia nominal la marca la temperatura y no la sección del cobre?",
      message: "Porque el cobre soporta mucho calor sin fundirse, pero el barniz y el papel aislante envejecen rápido.",
      detail: [
        String.raw`Si se supera la temperatura de la clase térmica durante mucho tiempo, el aislamiento se vuelve quebradizo, pierde rigidez dieléctrica y acaba provocando un cortocircuito entre espiras.`,
      ],
    },
  ],
  // Hoja 1 · Ambiente, altitud y sobrecargas
  [
    {
      id: "altitud",
      label: "¿Por qué por encima de $1\\,000\\text{ m}$ hay que reducir la potencia?",
      message: "Porque en altura el aire es menos denso y tiene menor capacidad para llevarse el calor.",
      detail: [
        String.raw`Aunque el termómetro marque los mismos $40^\circ\text{C}$, cada metro cúbico de aire contiene menos masa para absorber calor por convección, así que $\Delta\theta$ sube para las mismas pérdidas.`,
      ],
    },
    {
      id: "sobrecarga-corta",
      label: "¿Cómo aguanta sobrecargas breves sin estropearse si pasa de la corriente nominal?",
      message: "Porque el aceite y el acero tienen mucha inercia térmica y tardan en subir de temperatura.",
      detail: [
        String.raw`El calor no llega de golpe al límite de la clase: si el pico dura pocos minutos y luego vuelve a carga baja, la curva exponencial no alcanza la temperatura crítica.`,
      ],
    },
  ],
  // Hoja 2 · Refrigeración
  [
    {
      id: "onan-onaf",
      label: "¿Qué significan exactamente las siglas ONAN y ONAF?",
      message: "Indican refrigerante y tipo de circulación: primero el interior (aceite) y luego el exterior (aire).",
      detail: [
        String.raw`O = aceite mineral («Oil»), A = aire («Air»), N = circulación natural («Natural») y F = forzada con ventiladores o bombas («Forced»).`,
        String.raw`Por eso ONAN es aceite natural y aire natural, mientras que ONAF añade ventiladores externos para forzar el aire sobre los radiadores.`,
      ],
    },
    {
      id: "dos-potencias",
      label: "¿Por qué una máquina ONAN/ONAF tiene dos potencias en la placa?",
      message: "Porque los ventiladores permiten evacuar más pérdidas manteniendo la misma temperatura límite del aislamiento.",
      detail: [
        String.raw`La máquina eléctrica es exactamente la misma; al refrigerar mejor, admite más corriente (a menudo un $25\text{–}35\,\%$ más de kVA) sin superar su clase térmica.`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: carga admisible
  [
    {
      id: "kelvin-celsius",
      label: "¿Por qué el calentamiento $\\Delta\\theta$ se pone en $\\text{K}$ si el ambiente viene en $^\\circ\\text{C}$?",
      message: "Porque los incrementos de temperatura miden exactamente lo mismo en kelvin que en grados Celsius.",
      detail: [
        String.raw`Un salto de $65\text{ K}$ equivale a subir $65\,^\circ\text{C}$ sobre los $40\,^\circ\text{C}$ del ambiente, llegando a $105\,^\circ\text{C}$. Usar K sirve para distinguir diferencias de temperatura frente a temperaturas absolutas.`,
      ],
    },
    {
      id: "ambiente-frio",
      label: "¿Se puede cargar por encima del $100\\,\\%$ si hace frío en invierno?",
      message: "Térmicamente sí, porque $\\Delta\\theta_{adm}$ es mayor, pero dentro de los límites que marque la norma.",
      detail: [
        String.raw`Con ambiente bajo queda más margen hasta $\theta_{\text{clase}}$, aunque nunca se suele rebasar el tope mecánico o de bornes y casquillos que fije el fabricante.`,
      ],
    },
  ],
  // Hoja 4 · Reto: un verano de 50 °C
  [
    {
      id: "pista-l9",
      label: "Dame una pista para ajustar la carga a $50\\,^\\circ\\text{C}$",
      message: "Arrastra $c$ hacia la izquierda hasta que la temperatura total de la columna no pase de $130{,}0\\,^\\circ\\text{C}$.",
      detail: [
        String.raw`Con $50\,^\circ\text{C}$ de ambiente y $10\text{ K}$ de punto caliente, el calentamiento medio admisible baja de $80\text{ K}$ a $70\text{ K}$. Busca el mayor valor de $c$ que quede justo por debajo de $130\,^\circ\text{C}$ ($c = 0{,}91$).`,
      ],
    },
    {
      id: "no-proporcional",
      label: "¿Si el margen baja un $12{,}5\\,\\%$, por qué la carga admisible baja menos?",
      message: "Porque al bajar la corriente las pérdidas del cobre caen con $c^2$, mucho más rápido que $c$.",
      detail: [
        String.raw`Por eso basta bajar la carga un $9\,\%$ ($c = 0{,}91$) para que $c^2 P_{cc}$ baje casi un $17\,\%$ y compense que $P_0$ siga fija.`,
      ],
    },
  ],
];

export const L10_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Índice horario
  [
    {
      id: "multiplos-30",
      label: "¿Por qué los desfases entre alta y baja son siempre múltiplos de $30^\\circ$?",
      message: "Porque al combinar estrella, triángulo y zigzag solo salen ángulos entre fases de $30^\\circ$, $60^\\circ$, $120^\\circ$ o $180^\\circ$.",
      detail: [
        String.raw`Las tensiones simples y compuestas en un sistema trifásico simétrico forman un patrón hexagonal regular donde los giros posibles saltan de $30^\circ$ en $30^\circ$, igual que las $12$ horas de un reloj ($360^\circ / 12 = 30^\circ$).`,
      ],
    },
    {
      id: "dy11-adelanta",
      label: "¿Por qué Dy11 adelanta $30^\\circ$ si en el reloj el $11$ está antes que el $12$?",
      message: "Porque el fasor gira en sentido antihorario, así que pasar por las $11$ significa ir un paso por delante de las $12$.",
      detail: [
        String.raw`Si los fasores giran en contra de las agujas del reloj, un fasor apuntando a las $11$ ($120^\circ$) va $30^\circ$ adelantado respecto al de las $12$ ($90^\circ$), mientras que las $5$ ($-60^\circ$) están retrasadas $150^\circ$ (o adelantadas $210^\circ$).`,
      ],
    },
  ],
  // Hoja 1 · Dyn y zigzag en distribución
  [
    {
      id: "terceros-armonicos",
      label: "¿Por qué el triángulo de alta atrapa los terceros armónicos?",
      message: "Porque los tres terceros armónicos están en fase entre sí y encuentran un lazo cerrado por donde circular.",
      detail: [
        String.raw`Al ser múltiplos de $3$ ($3\cdot 120^\circ = 360^\circ$), en las tres fases van sincronizados. En el lazo cerrado del triángulo circulan sin salir a las líneas de alta, aportando el pico de corriente magnetizante sin deformar las tensiones.`,
      ],
    },
    {
      id: "zigzag-cobre",
      label: "¿Por qué la conexión en zigzag necesita un $15\\,\\%$ más de cobre?",
      message: "Porque cada fase suma dos medias bobinas desfasadas $120^\\circ$, no alineadas.",
      detail: [
        String.raw`Si dos mitades de tensión $U_m$ se suman a $120^\circ$ (o $60^\circ$ invertidas), la resultante mide $\sqrt{3}\,U_m$ en vez de $2\,U_m$: hacen falta $\frac{2}{\sqrt{3}} \approx 1{,}155$ veces más espiras para lograr la misma tensión de salida.`,
      ],
    },
  ],
  // Hoja 2 · Banco en V
  [
    {
      id: "como-sigue-trifasico",
      label: "¿Cómo mantiene tres tensiones equilibradas si falta uno de los tres transformadores?",
      message: "Porque dos de las tensiones de línea ya fijan automáticamente la tercera.",
      detail: [
        String.raw`En cualquier triángulo equilibrado se cumple $\vec{U}_{AB} + \vec{U}_{BC} + \vec{U}_{CA} = 0$. Aunque falte el tercer transformador en la rama $CA$, entre los bornes $C$ y $A$ sigue habiendo exactamente $-\vec{U}_{AB} - \vec{U}_{BC}$.`,
      ],
    },
    {
      id: "porcentaje-577",
      label: "¿Por qué da el $57{,}7\\,\\%$ de los tres y no el $66{,}7\\,\\%$?",
      message: "Porque además de faltar un transformador, los dos que quedan ya no trabajan como triángulo sino en serie con la línea.",
      detail: [
        String.raw`Cada unidad soporta ahora la corriente de línea entera $I_L$ en lugar de $I_L/\sqrt{3}$. Su límite pasa de $3S_1$ a $\sqrt{3}S_1$, que es $\frac{\sqrt{3}}{3} \approx 57{,}7\,\%$ del banco completo.`,
      ],
    },
  ],
  // Hoja 3 · Autotransformador
  [
    {
      id: "conduccion-induccion",
      label: "¿Cómo pasa la potencia «por conducción» en un autotransformador?",
      message: "Porque el primario y el secundario comparten parte del mismo hilo de cobre.",
      detail: [
        String.raw`La corriente que entra desde la red fluye directamente hacia la salida sin tener que convertirse íntegramente en flujo magnético y volver a inducirse. Solo la fracción $(1 - U_2/U_1)$ de la potencia pasa por el campo magnético.`,
      ],
    },
    {
      id: "sin-aislamiento",
      label: "¿Por qué es peligroso usarlo para bajar a $230\\text{ V}$?",
      message: "Porque no hay aislamiento galvánico entre alta y baja tensión.",
      detail: [
        String.raw`Si se rompe o se abre la parte común del devanado (el extremo unido al neutro), toda la tensión de alta aparecería de golpe en los enchufes de baja tensión.`,
      ],
    },
  ],
];
