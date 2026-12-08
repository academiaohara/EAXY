import type { TestQuestion } from "../types";

/** Tema 1. Transformadores. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "t1-frecuencia",
    lesson: "flujo-tension-espiras",
    q: "Un transformador de 50 Hz se conecta a su tensión nominal, pero a una red de 40 Hz. ¿Qué le pasa al flujo del núcleo?",
    options: ["Se mantiene: lo fija la tensión", "Baja un 20 %", "Sube un 25 % y el núcleo se acerca a la saturación", "Depende solo de la carga"],
    answer: 2,
    steps: [
      {
        say: "Por la ley de Faraday, un flujo senoidal induce en las N espiras del primario una tensión eficaz:",
        tex: String.raw`U = 4{,}44 \cdot f \cdot N \cdot \Phi_{\text{máx}}`,
      },
      {
        say: "La caída en el devanado es pequeña: la tensión inducida casi iguala a la de la red. Por eso el flujo no lo elige el transformador, lo impone la tensión. Despejamos el flujo:",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U}{4{,}44 \cdot f \cdot N}`,
      },
      {
        say: "Comparo las dos frecuencias. Dividir por una fracción es multiplicar por su inversa, y la tensión y las espiras son las mismas en los dos casos:",
        tex: String.raw`\frac{\Phi_{40}}{\Phi_{50}} = \frac{\cancel{U}}{\cancel{4{,}44} \cdot 40 \cdot \cancel{N}} \cdot \frac{\cancel{4{,}44} \cdot 50 \cdot \cancel{N}}{\cancel{U}} \paso{Se van U, N y el 4,44} \frac{\Phi_{40}}{\Phi_{50}} = \frac{50}{40} = 1{,}25`,
      },
      {
        say: "El flujo sube un 25 %. El núcleo, diseñado para trabajar cerca del codo de saturación, se satura y la corriente de vacío se dispara.",
        figure: "curva-saturacion",
      },
    ],
  },
  {
    id: "t1-ferromagnetico",
    lesson: "flujo-tension-espiras",
    q: "¿Por qué el núcleo de un transformador es de material ferromagnético?",
    options: [
      "Para aislar eléctricamente el primario del secundario",
      "Para crear el flujo con poca corriente magnetizante y guiarlo de un devanado al otro",
      "Para reducir las pérdidas en el cobre",
      "Para aumentar la tensión de cortocircuito",
    ],
    answer: 1,
    steps: [
      {
        say: "El transformador funciona con un flujo que va y viene y abraza a las dos bobinas. Cuánto flujo hace falta no lo elegimos: lo fija la tensión de la red.",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U}{4{,}44 \cdot f \cdot N}`,
      },
      {
        say: "Ese flujo lo crea la corriente de vacío del primario. Funciona como un circuito eléctrico: N · I empuja el flujo y la reluctancia del camino se opone.",
        tex: String.raw`\Phi = \frac{N \cdot I}{R_m}; \quad R_m = \frac{l}{\mu \cdot S}`,
      },
      {
        say: "Despejamos la corriente. Con el flujo fijo, cuanto más permeable es el núcleo, menos corriente hace falta:",
        tex: String.raw`I = \frac{\Phi \cdot R_m}{N}
I = \frac{\Phi \cdot l}{N \cdot \mu \cdot S}`,
      },
      {
        say: "El hierro tiene una permeabilidad unas 3000 veces la del aire. Con núcleo de hierro, la corriente magnetizante es unas 3000 veces menor que con un núcleo de aire:",
        tex: String.raw`\mu_{Fe} \approx 3\,000 \cdot \mu_0
I_{Fe} = \frac{\Phi \cdot l}{N \cdot 3\,000 \cdot \mu_0 \cdot S} = \frac{I_{aire}}{3\,000}`,
      },
      {
        say: "Además, el flujo va por donde menos reluctancia encuentra: casi todo se queda dentro del hierro y llega a la otra bobina. El núcleo crea el flujo con poca corriente y lo guía de un devanado al otro.",
      },
    ],
  },
  {
    id: "t1-conexion",
    lesson: "flujo-tension-espiras",
    q: "La corriente de conexión de un transformador en vacío es mayor cuando…",
    options: [
      "se conecta con la carga nominal puesta",
      "la red tiene poca potencia de cortocircuito",
      "se cierra en el máximo de la tensión",
      "se cierra cuando la tensión pasa por cero y el remanente tiene el mismo sentido que el flujo que va a crecer",
    ],
    answer: 3,
    steps: [
      {
        say: "Contamos el tiempo desde que la tensión pasa por cero. La tensión es N por la derivada del flujo, así que el flujo es su integral entre N y va 90° por detrás:",
        tex: String.raw`u = U_{\text{máx}} \cdot \operatorname{sen}(\omega t) \paso{Integro y divido entre N} \Phi = -\Phi_{\text{máx}} \cdot \cos(\omega t)`,
      },
      {
        say: "En ese instante el flujo de régimen estaría en su mínimo, −Φmáx. Pero al conectar el flujo no puede saltar: parte del remanente Φr. La tensión le impone la misma subida que en régimen, así que toda la senoide queda desplazada hacia arriba. Medio ciclo después llega al pico:",
        tex: String.raw`\Phi = \Phi_r + \Phi_{\text{máx}} - \Phi_{\text{máx}} \cdot \cos(\omega t)
\omega t = 180^\circ \paso{El coseno vale menos uno} \Phi_{\text{pico}} = \Phi_r + 2 \cdot \Phi_{\text{máx}}`,
        figure: "flujo-conexion",
      },
      {
        say: "Casi el doble de flujo lleva el núcleo muy por encima del codo: la corriente de conexión llega a muchas veces la nominal y se amortigua en unos ciclos.",
      },
      {
        say: "Si se cierra en el máximo de tensión, el flujo de régimen vale cero justo en ese instante: el flujo arranca donde debe y entra directamente en régimen, sin pico.",
      },
    ],
  },
  {
    id: "t1-vacio",
    lesson: "circuito-equivalente-ensayos",
    q: "¿Qué se obtiene del ensayo de vacío?",
    options: [
      "Las pérdidas en el hierro y la rama de magnetización",
      "Las pérdidas en el cobre",
      "La tensión de cortocircuito",
      "La resistencia de los devanados",
    ],
    answer: 0,
    steps: [
      {
        say: "Se alimenta el primario a tensión nominal con el secundario abierto y se miden la tensión, la corriente de vacío y la potencia.",
      },
      {
        say: "La corriente de vacío es muy pequeña y las pérdidas en el cobre van con su cuadrado: casi toda la potencia medida es del hierro.",
        tex: String.raw`P_0 = P_{Fe} + R_1 \cdot I_0^2 \paso{I0 es un pequeño porcentaje de la nominal} P_0 \approx P_{Fe}`,
      },
      {
        say: "Con la potencia sale el ángulo de la corriente de vacío, que se reparte en una parte activa y otra magnetizante:",
        tex: String.raw`\cos\varphi_0 = \frac{P_0}{U_1 \cdot I_0}; \quad I_{Fe} = I_0 \cdot \cos\varphi_0; \quad I_\mu = I_0 \cdot \operatorname{sen}\varphi_0`,
      },
      {
        say: "Cada parte define una rama del circuito equivalente:",
        tex: String.raw`R_{Fe} = \frac{U_1}{I_{Fe}}; \quad X_\mu = \frac{U_1}{I_\mu}`,
      },
    ],
  },
  {
    id: "t1-cortocircuito",
    lesson: "circuito-equivalente-ensayos",
    q: "¿Por qué en el ensayo de cortocircuito se miden casi solo pérdidas en el cobre?",
    options: [
      "Porque el secundario está abierto",
      "Porque se hace con tensión reducida: el flujo es pequeño y las pérdidas en el hierro son despreciables",
      "Porque se hace a frecuencia reducida",
      "Porque el núcleo está saturado",
    ],
    answer: 1,
    steps: [
      {
        say: "Con el secundario en cortocircuito se sube poco a poco la tensión del primario hasta que circula la corriente nominal.",
      },
      {
        say: "Basta un pequeño porcentaje de la tensión nominal, la tensión de cortocircuito:",
        tex: String.raw`U_{cc} = \varepsilon_{cc} \cdot U_{1n}; \quad \varepsilon_{cc} \approx 4 \text{ a } 12\,\%`,
      },
      {
        say: "El flujo es proporcional a la tensión, y las pérdidas en el hierro, más o menos a su cuadrado. Con un 5 % de la tensión, el hierro pierde un 0,25 % de lo que pierde a tensión nominal:",
        tex: String.raw`\frac{P_{Fe,cc}}{P_{Fe,n}} = \left(\frac{U_{cc}}{U_{1n}}\right)^2 = 0{,}05^2 = 0{,}0025`,
      },
      {
        say: "Lo que se mide es el cobre a corriente nominal, y de ahí sale la resistencia de cortocircuito:",
        tex: String.raw`P_{cc} \approx R_{cc} \cdot I_{1n}^2 \paso{Despejo} R_{cc} = \frac{P_{cc}}{I_{1n}^2}`,
      },
    ],
  },
  {
    id: "t1-laminado",
    lesson: "circuito-equivalente-ensayos",
    q: "El núcleo se hace de chapas finas aisladas entre sí. ¿Qué se consigue?",
    options: [
      "Reducir la histéresis",
      "Aumentar la permeabilidad",
      "Cortar los caminos de las corrientes de Foucault y reducir sus pérdidas",
      "Reducir el flujo de dispersión",
    ],
    answer: 2,
    steps: [
      {
        say: "El hierro es conductor: el flujo alterno induce tensiones dentro de él y circulan corrientes en planos perpendiculares al flujo, las de Foucault.",
      },
      {
        say: "Con chapas finas y aisladas, cada corriente queda encerrada en su chapa: su camino es estrecho y tiene mucha resistencia.",
      },
      {
        say: "Sus pérdidas crecen con el cuadrado del espesor de la chapa:",
        tex: String.raw`P_F \sim e^2 \cdot f^2 \cdot B_m^2`,
      },
      {
        say: "La histéresis no depende del espesor sino del material: se reduce con acero al silicio de grano orientado.",
      },
    ],
  },
  {
    id: "t1-ferranti",
    lesson: "caida-tension-ferranti",
    q: "Con una carga capacitiva, la tensión del secundario sube por encima de la de vacío. ¿Por qué?",
    options: [
      "Porque bajan las pérdidas en el hierro",
      "Porque aumenta la relación de transformación",
      "Porque la corriente de vacío se anula",
      "Porque el término de la reactancia en la caída de tensión es negativo y supera al resistivo",
    ],
    answer: 3,
    steps: [
      {
        say: "La caída de tensión relativa, con la aproximación de Kapp, es:",
        tex: String.raw`\varepsilon_c = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`,
      },
      {
        say: "Con carga capacitiva el ángulo es negativo y el seno cambia de signo:",
        tex: String.raw`\varphi < 0 \paso{El seno es negativo} \varepsilon_c = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi - \varepsilon_{Xcc} \cdot \operatorname{sen}|\varphi|)`,
      },
      {
        say: "En un transformador la reactancia de dispersión pesa más que la resistencia; si gana el término reactivo, la caída sale negativa:",
        tex: String.raw`\varepsilon_{Xcc} \cdot \operatorname{sen}|\varphi| > \varepsilon_{Rcc} \cdot \cos\varphi \paso{Caída negativa} U_2 > U_{20}`,
      },
      {
        say: "La tensión en carga sube por encima de la de vacío: es el efecto Ferranti.",
      },
    ],
  },
  {
    id: "t1-dispersion",
    lesson: "caida-tension-ferranti",
    q: "El flujo de dispersión de un transformador…",
    options: [
      "limita la corriente de cortocircuito, pero aumenta la caída de tensión en carga",
      "aumenta la corriente de cortocircuito",
      "no influye en su funcionamiento",
      "reduce las pérdidas en el hierro",
    ],
    answer: 0,
    steps: [
      {
        say: "El flujo de dispersión es el que abraza a un solo devanado. En el circuito equivalente aparece como la reactancia de cortocircuito:",
        tex: String.raw`X_{cc} = X_1 + X^{\,\prime}_2`,
      },
      {
        say: "En un cortocircuito en bornes, solo la impedancia de cortocircuito limita la corriente. La escribimos con la tensión de cortocircuito y sustituimos:",
        tex: String.raw`Z_{cc} = \frac{\varepsilon_{cc} \cdot U_{1n}}{I_n}
I_{cc} = \frac{U_{1n}}{Z_{cc}} = \frac{\cancel{U_{1n}}}{\varepsilon_{cc} \cdot \cancel{U_{1n}} / I_n} = \frac{I_n}{\varepsilon_{cc}}`,
      },
      {
        say: "En carga, la misma reactancia produce caída de tensión:",
        tex: String.raw`\varepsilon_c \approx c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`,
      },
      {
        say: "Más dispersión: menos corriente de falta, pero más caída. Por eso la tensión de cortocircuito se elige como un compromiso.",
      },
    ],
  },
  {
    id: "t1-toma",
    lesson: "tomas-regulacion",
    q: "La red da algo más tensión que la nominal del primario. ¿Qué toma se elige para que el secundario no se pase y el núcleo no sature?",
    options: ["Una negativa: menos espiras en alta", "Una positiva: más espiras en alta", "Siempre la central", "Ninguna: se ajusta en el lado de baja"],
    answer: 1,
    steps: [
      {
        say: "El flujo lo fija la tensión por espira del primario:",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U_1}{4{,}44 \cdot f \cdot N_1}`,
      },
      {
        say: "Si la tensión de la red sube, para que el flujo no cambie las espiras de alta tienen que subir en la misma proporción: una toma positiva.",
        tex: String.raw`\frac{U_{red}}{N^{\,\prime}_1} = \frac{U_{1n}}{N_1} \paso{Despejo las espiras} N^{\,\prime}_1 = N_1 \cdot \frac{U_{red}}{U_{1n}}`,
      },
      {
        say: "Con la tensión por espira de siempre, el secundario vuelve a su tensión nominal:",
        tex: String.raw`U_2 = U_{red} \cdot \frac{N_2}{N^{\,\prime}_1} \paso{Sustituyo las nuevas espiras} U_2 = U_{1n} \cdot \frac{N_2}{N_1}`,
      },
      {
        say: "Con una toma negativa sería al revés: menos espiras, más tensión por espira, más flujo y más tensión en el secundario.",
      },
    ],
  },
  {
    id: "t1-rend-max",
    lesson: "rendimiento",
    q: "El rendimiento de un transformador es máximo cuando…",
    options: ["trabaja a plena carga", "está en vacío", "las pérdidas en el cobre igualan a las del hierro", "el factor de potencia es 0,8"],
    answer: 2,
    steps: [
      {
        say: "El rendimiento es la potencia útil entre la útil más las pérdidas:",
        tex: String.raw`\eta = \frac{c \cdot S_n \cdot \cos\varphi}{c \cdot S_n \cdot \cos\varphi + P_0 + c^2 \cdot P_{cc}}`,
      },
      {
        say: "Divido arriba y abajo por c: el rendimiento es máximo cuando es mínimo lo que suman las pérdidas divididas por c.",
        tex: String.raw`\eta = \frac{S_n \cdot \cos\varphi}{S_n \cdot \cos\varphi + P_0 / c + c \cdot P_{cc}} \paso{El numerador no depende de c} \frac{P_0}{c} + c \cdot P_{cc} \;\to\; \text{mínimo}`,
      },
      {
        say: "Derivo respecto a c e igualo a cero:",
        tex: String.raw`-\frac{P_0}{c^2} + P_{cc} = 0 \paso{Despejo c} c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`,
      },
      {
        say: "Elevamos al cuadrado y pasamos Pcc al otro lado. A la izquierda quedan las pérdidas en el cobre con ese índice de carga, y a la derecha, las del hierro: son iguales.",
        tex: String.raw`c_{opt}^2 = \frac{P_0}{P_{cc}} \paso{Paso Pcc al otro lado} c_{opt}^2 \cdot P_{cc} = P_0`,
      },
    ],
  },
  {
    id: "t1-perdidas-fijas",
    lesson: "rendimiento",
    q: "¿Qué pérdidas de un transformador no dependen de la carga?",
    options: ["Las del cobre", "Las del hierro", "Ninguna", "Las de los dos tipos, a partes iguales"],
    answer: 1,
    steps: [
      {
        say: "Las pérdidas en el hierro son las de histéresis y las de Foucault, y dependen del flujo y de la frecuencia.",
        tex: String.raw`P_{Fe} = P_h + P_F`,
      },
      {
        say: "El flujo lo fija la tensión, que no cambia con la carga: son las mismas en vacío que a plena carga.",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U_1}{4{,}44 \cdot f \cdot N_1} = \text{cte}`,
      },
      {
        say: "Las del cobre van con el cuadrado de la corriente, es decir, del índice de carga:",
        tex: String.raw`P_{Cu} = R_{cc} \cdot I^2 \paso{I es c veces la nominal} P_{Cu} = c^2 \cdot P_{cc}`,
      },
    ],
  },
  {
    id: "t1-bobina-triangulo",
    lesson: "trifasicos-cortocircuito",
    q: "En un transformador triángulo-estrella, cada bobina del lado en triángulo lleva…",
    options: ["la corriente de línea", "la corriente de línea por $\\sqrt{3}$", "ninguna corriente en vacío", "la corriente de línea entre $\\sqrt{3}$"],
    answer: 3,
    steps: [
      {
        say: "En triángulo, cada bobina está conectada entre dos fases: su tensión es la de línea.",
        tex: String.raw`U_{bob} = U_L`,
      },
      {
        say: "En cada vértice se juntan dos bobinas, así que la corriente de línea es la diferencia de dos corrientes de bobina desfasadas 120°:",
        tex: String.raw`\vec I_L = \vec I_{ab} - \vec I_{ca} \paso{Restar dos fasores iguales a 120°} I_L = \sqrt{3} \cdot I_{bob}`,
      },
      {
        say: "Despejando, cada bobina lleva la de línea entre raíz de tres:",
        tex: String.raw`I_{bob} = \frac{I_L}{\sqrt{3}}`,
      },
      {
        say: "En el lado en estrella es al revés: la corriente de bobina es la de línea, y la tensión, la de línea entre raíz de tres.",
      },
    ],
  },
  {
    id: "t1-paralelo-reparto",
    lesson: "transformadores-paralelo",
    q: "Dos transformadores en paralelo tienen distinta tensión de cortocircuito. ¿Cuál se carga más en proporción a su potencia?",
    options: ["El de mayor potencia", "El de menor tensión de cortocircuito", "El de mayor tensión de cortocircuito", "Los dos por igual"],
    answer: 1,
    steps: [
      {
        say: "En paralelo, los dos tienen la misma tensión de entrada y la misma de salida: la misma caída de tensión.",
      },
      {
        say: "La caída de cada uno es su índice de carga por su tensión de cortocircuito (sin contar la pequeña diferencia de ángulos):",
        tex: String.raw`\varepsilon_A = c_A \cdot \varepsilon_{ccA}; \quad \varepsilon_B = c_B \cdot \varepsilon_{ccB}`,
      },
      {
        say: "Igualamos las dos caídas y despejamos: los índices de carga van al revés que las tensiones de cortocircuito.",
        tex: String.raw`c_A \cdot \varepsilon_{ccA} = c_B \cdot \varepsilon_{ccB} \paso{Paso las tensiones al otro lado} \frac{c_A}{c_B} = \frac{\varepsilon_{ccB}}{\varepsilon_{ccA}}`,
      },
      {
        say: "El de menor tensión de cortocircuito lleva más carga en proporción a su potencia y llega antes a su nominal, sea cual sea su tamaño.",
      },
    ],
  },
  {
    id: "t1-pu",
    lesson: "valores-por-unidad",
    q: "Expresada por unidad sobre sus valores nominales, la impedancia de cortocircuito de un transformador…",
    options: ["es la misma vista desde alta o desde baja", "cambia según el lado desde el que se mire", "depende de la carga", "vale siempre 1"],
    answer: 0,
    steps: [
      {
        say: "Una impedancia de baja se pasa a alta multiplicándola por el cuadrado de la relación de transformación:",
        tex: String.raw`Z^{\,\prime}_{cc} = m^2 \cdot Z_{cc}`,
      },
      {
        say: "La impedancia base de cada lado es su tensión nominal al cuadrado entre la potencia nominal, que es la misma en los dos lados:",
        tex: String.raw`Z_b = \frac{U_n^2}{S_n} \paso{U1n es m veces U2n} Z_{b1} = m^2 \cdot Z_{b2}`,
      },
      {
        say: "Calculamos el por unidad desde alta: la m al cuadrado aparece arriba y abajo y se va. Queda lo mismo que si lo calculamos desde baja.",
        tex: String.raw`z_{cc} = \frac{\cancel{m^2} \cdot Z_{cc}}{\cancel{m^2} \cdot Z_{b2}} \paso{Simplifico} z_{cc} = \frac{Z_{cc}}{Z_{b2}}`,
      },
      {
        say: "Y vale justo la tensión de cortocircuito relativa, porque la impedancia base es la tensión nominal entre la corriente nominal:",
        tex: String.raw`z_{cc} = \frac{Z_{cc}}{U_n / I_n} = \frac{Z_{cc} \cdot I_n}{U_n} = \frac{U_{cc}}{U_n} = \varepsilon_{cc}`,
      },
    ],
  },
  {
    id: "t1-altitud",
    lesson: "calentamiento",
    q: "Un transformador refrigerado por aire se instala a 2 000 m de altitud. ¿Qué pasa?",
    options: [
      "Admite más carga porque el aire es más frío",
      "Nada: la potencia nominal no depende del lugar",
      "Debe trabajar con menos carga: el aire, menos denso, refrigera peor",
      "Solo cambia su tensión de cortocircuito",
    ],
    answer: 2,
    steps: [
      {
        say: "La potencia nominal no la limita la electricidad sino la temperatura: el aislamiento no puede pasar de su clase.",
      },
      {
        say: "El calor que se lleva el aire depende de la masa de aire que pasa:",
        tex: String.raw`P_{\text{evacuada}} = \text{caudal} \cdot \text{densidad} \cdot c_p \cdot \Delta T`,
      },
      {
        say: "A 2 000 m el aire es menos denso: con el mismo caudal se lleva menos calor y el transformador se calienta más con la misma carga.",
      },
      {
        say: "Las normas dan la potencia hasta 1 000 m; por encima hay que reducir la carga para que la temperatura no pase del límite.",
      },
    ],
  },
  {
    id: "t1-onaf",
    lesson: "calentamiento",
    q: "Un transformador ONAN/ONAF tiene dos potencias en placa. Si se paran los ventiladores…",
    options: ["puede seguir con la potencia mayor", "debe bajar a la potencia ONAN", "mejora su rendimiento", "se desconecta siempre por sí solo"],
    answer: 1,
    steps: [
      {
        say: "ONAN: aceite y aire en circulación natural. ONAF: el aire lo mueven ventiladores.",
      },
      {
        say: "Para no pasar del calentamiento admisible, las pérdidas no pueden superar el calor que se saca:",
        tex: String.raw`P_0 + c^2 \cdot P_{cc} \le P_{\text{evacuada}}`,
      },
      {
        say: "Con ventiladores se saca más calor y se admite más corriente. Sin ellos se evacúa menos: solo puede seguir con la potencia ONAN, la menor de las dos.",
      },
    ],
  },
  {
    id: "t1-indice",
    lesson: "grupos-conexion",
    q: "¿Qué indica el número de un grupo de conexión como Dy11?",
    options: ["Las espiras de baja", "El desfase entre las tensiones de alta y baja, en múltiplos de 30°", "La relación de transformación", "La tensión de cortocircuito en %"],
    answer: 1,
    steps: [
      {
        say: "La primera letra es la conexión de alta (D, triángulo) y la segunda la de baja (y, estrella).",
      },
      {
        say: "El número es el índice horario: el retraso de la tensión de baja respecto a la de alta, en múltiplos de 30°, como las horas de un reloj.",
        tex: String.raw`\theta = 11 \cdot 30^\circ = 330^\circ`,
      },
      {
        say: "Un retraso de 330° es lo mismo que un adelanto de 30°: en un Dy11 la tensión de baja va 30° por delante de la de alta.",
        tex: String.raw`-330^\circ \paso{Sumo una vuelta} -330^\circ + 360^\circ = 30^\circ`,
      },
    ],
  },
  {
    id: "t1-paralelo-indice",
    lesson: "grupos-conexion",
    q: "¿Qué condición es imprescindible para conectar en paralelo dos transformadores trifásicos?",
    options: ["La misma potencia", "La misma refrigeración", "La misma tensión de cortocircuito exacta", "El mismo índice horario"],
    answer: 3,
    steps: [
      {
        say: "En paralelo, los secundarios se unen borne a borne: sus tensiones tienen que coincidir en módulo y en fase.",
      },
      {
        say: "Con índices distintos, las tensiones estarían desfasadas al menos 30°, y entre ellas habría una diferencia de tensión:",
        tex: String.raw`\Delta U = 2 \cdot U \cdot \operatorname{sen}\frac{30^\circ}{2} \approx 0{,}52 \cdot U`,
      },
      {
        say: "Esa diferencia solo la limitan las dos impedancias de cortocircuito, que son pequeñas:",
        tex: String.raw`I_c = \frac{\Delta U}{Z_{ccA} + Z_{ccB}} \paso{Con un 6 % cada una} I_c \approx \frac{0{,}52}{0{,}12} \cdot I_n \approx 4 \cdot I_n`,
      },
      {
        say: "La potencia puede ser distinta, y las tensiones de cortocircuito conviene que sean parecidas, pero no tienen que ser iguales.",
      },
    ],
  },
  {
    id: "t1-dyn",
    lesson: "grupos-conexion",
    q: "¿Por qué la conexión Dyn es la habitual en los transformadores de distribución?",
    options: [
      "Porque el triángulo de alta da el neutro",
      "Porque es la que tiene menos pérdidas",
      "Porque la estrella de baja da el neutro y el triángulo de alta reparte los desequilibrios y deja circular los terceros armónicos",
      "Porque su índice horario es 0",
    ],
    answer: 2,
    steps: [
      {
        say: "La estrella de baja tiene un punto común, el neutro (la n): así se dan las dos tensiones, entre fase y neutro y entre fases.",
        tex: String.raw`U_{fase} = \frac{U_L}{\sqrt{3}} = \frac{400}{\sqrt{3}} \approx 230 \text{ V}`,
      },
      {
        say: "El triángulo de alta deja circular por dentro los terceros armónicos de la corriente magnetizante: el flujo y las tensiones salen senoidales.",
      },
      {
        say: "Una carga entre fase y neutro en baja carga una bobina, y la bobina de alta de su misma columna la compensa: no queda flujo sin equilibrar. En la red de alta esa carga se reparte entre dos líneas.",
      },
      {
        say: "Su índice horario no es 0: es Dyn11 o Dyn5, según cómo se conecte.",
      },
    ],
  },
  {
    id: "t1-zigzag",
    lesson: "grupos-conexion",
    q: "¿Para qué se usa la conexión zigzag en el lado de baja?",
    options: [
      "Para soportar bien cargas desequilibradas y disponer de neutro",
      "Para ahorrar cobre",
      "Para eliminar el flujo de dispersión",
      "Para poder ponerlo en paralelo con cualquier grupo",
    ],
    answer: 0,
    steps: [
      {
        say: "En zigzag, cada fase se forma con dos medias bobinas puestas en columnas distintas, y tiene neutro.",
      },
      {
        say: "Una carga entre fase y neutro reparte su fuerza magnetomotriz entre dos columnas, donde se compensa con la de alta: soporta bien los desequilibrios.",
      },
      {
        say: "Las dos medias bobinas están desfasadas 60°, así que suman menos que su suma aritmética:",
        tex: String.raw`U_{fase} = \sqrt{3} \cdot U_{1/2} \quad \text{en vez de} \quad 2 \cdot U_{1/2} \paso{Cuánto cobre de más} \frac{2}{\sqrt{3}} \approx 1{,}15`,
      },
    ],
  },
  {
    id: "t1-banco-v",
    lesson: "grupos-conexion",
    q: "Un banco de tres monofásicos de 100 kVA en triángulo pierde uno y queda en V. ¿Cuánta potencia puede dar sin sobrecargar los otros dos?",
    options: ["200 kVA", "150 kVA", "Unos 173 kVA", "300 kVA"],
    answer: 2,
    steps: [
      {
        say: "En triángulo completo cada transformador lleva la de línea entre raíz de tres. En V quedan dos, y cada uno lleva directamente la corriente de línea:",
        tex: String.raw`I_{bob} = I_L`,
      },
      {
        say: "Para no sobrecargarlos, la corriente de línea no puede pasar de la nominal de uno de ellos:",
        tex: String.raw`I_L = I_1 = \frac{S_1}{U_L}`,
      },
      {
        say: "La potencia trifásica es entonces:",
        tex: String.raw`S = \sqrt{3} \cdot U_L \cdot I_L \paso{Sustituyo la corriente} S = \sqrt{3} \cdot S_1 = \sqrt{3} \cdot 100 \approx 173 \text{ kVA}`,
      },
      {
        say: "Es un 58 % de los 300 kVA del banco completo, no dos tercios:",
        tex: String.raw`\frac{173}{300} \approx 0{,}58`,
      },
    ],
  },
  {
    id: "t1-auto",
    lesson: "grupos-conexion",
    q: "Frente a un transformador de dos devanados de la misma potencia, el autotransformador…",
    options: [
      "aísla mejor los dos lados",
      "es más económico, sobre todo si las dos tensiones son parecidas, pero no los aísla",
      "tiene más impedancia de cortocircuito",
      "solo compensa con relaciones de transformación muy grandes",
    ],
    answer: 1,
    steps: [
      {
        say: "En el autotransformador una parte del devanado es común a los dos lados: parte de la potencia pasa por conducción, sin transformarse.",
      },
      {
        say: "Solo se transforma la potencia propia, que es la que fija su tamaño:",
        tex: String.raw`S_{\text{propia}} = S \cdot \left(1 - \frac{U_2}{U_1}\right)`,
      },
      {
        say: "Por ejemplo, de 400 a 360 kV solo se transforma una décima parte:",
        tex: String.raw`S \cdot \left(1 - \frac{360}{400}\right) = 0{,}1 \cdot S`,
      },
      {
        say: "A cambio no hay aislamiento entre los dos lados: un defecto en el devanado común puede llevar la alta al lado de baja.",
      },
    ],
  },
];
