import type { TestQuestion } from "../types";

/** Tema 4. Generadores: diagrama de capacidad, red y eólica. */
export const TEMA_4: TestQuestion[] = [
  {
    id: "t4-inducido",
    lesson: "diagrama-capacidad",
    q: "En el diagrama de capacidad de un generador síncrono, ¿qué forma tiene el límite del inducido?",
    options: [
      "Una recta horizontal en la potencia nominal",
      "Una circunferencia centrada en el origen",
      "Una circunferencia centrada en $Q = -3U^2/X_s$",
      "Una recta vertical en la reactiva nominal",
    ],
    answer: 1,
    steps: [
      {
        say: "El diagrama de capacidad dibuja la potencia activa y la reactiva que puede dar el generador, con la tensión de la red fija.",
      },
      {
        say: "La corriente del inducido no puede pasar de la nominal. Con la tensión fija, eso limita la potencia aparente:",
        tex: String.raw`S = 3 \cdot U \cdot I \le 3 \cdot U \cdot I_n = S_n`,
      },
      {
        say: "La potencia aparente es la hipotenusa de la activa y la reactiva:",
        tex: String.raw`S^2 = P^2 + Q^2 \paso{No puede pasar de la nominal} P^2 + Q^2 \le S_n^2`,
      },
      {
        say: "Es el interior de una circunferencia centrada en el origen y de radio la potencia nominal.",
        figure: "diagrama-capacidad",
      },
    ],
  },
  {
    id: "t4-poca-p",
    lesson: "diagrama-capacidad",
    q: "Un generador entrega poca potencia activa y quiere ceder mucha reactiva. ¿Qué lo limita?",
    options: ["La corriente máxima del inducido, el estátor", "La potencia máxima de la turbina", "La corriente máxima del inductor, el rotor", "La frecuencia de la red"],
    answer: 2,
    steps: [
      {
        say: "Para ceder mucha reactiva hace falta una tensión interna grande:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`,
      },
      {
        say: "La excitación máxima da una tensión interna máxima. En el diagrama es otra circunferencia, centrada en reactiva negativa:",
        tex: String.raw`\text{centro: } \left(0,\; -\frac{3 \cdot U^2}{X_s}\right); \quad \text{radio} = \frac{3 \cdot E_{0,\text{máx}} \cdot U}{X_s}`,
      },
      {
        say: "Con poca activa y mucha reactiva, esa circunferencia queda por dentro de la del inducido: se llega antes a la corriente máxima del rotor que a la nominal del estátor. Sobre el eje de la reactiva, el rotor da como mucho:",
        tex: String.raw`P = 0 \paso{Centro más radio} Q_{\text{máx}} = \frac{3 \cdot U \cdot (E_{0,\text{máx}} - U)}{X_s} < S_n`,
        figure: "diagrama-capacidad",
      },
    ],
  },
  {
    id: "t4-subexcitado",
    lesson: "diagrama-capacidad",
    q: "Cuando el generador absorbe reactiva (subexcitado), ¿qué límite aparece?",
    options: ["El de la turbina: no puede dar más activa", "El calentamiento del rotor por exceso de excitación", "Ninguno: subexcitado la máquina va más holgada", "El de estabilidad: $E_0$ pequeña y $\\delta$ cerca de 90°"],
    answer: 3,
    steps: [
      {
        say: "Absorber reactiva es trabajar subexcitado: la tensión interna es pequeña.",
        tex: String.raw`Q < 0 \iff E_0 \cdot \cos\delta < U`,
      },
      {
        say: "La potencia máxima depende de ella, así que también es pequeña:",
        tex: String.raw`P_{\text{máx}} = \frac{3 \cdot E_0 \cdot U}{X_s}`,
      },
      {
        say: "Con la misma activa, el seno del ángulo crece y el ángulo se acerca a 90°:",
        tex: String.raw`\operatorname{sen}\delta = \frac{P}{P_{\text{máx}}} \paso{Menos potencia máxima} \delta \to 90^\circ`,
      },
      {
        say: "Pasados los 90°, más ángulo da menos potencia y el generador pierde el sincronismo. Por eso aparece el límite de estabilidad, con un margen de seguridad, en la zona de reactiva negativa del diagrama.",
        figure: "diagrama-capacidad",
      },
    ],
  },
  {
    id: "t4-fp-nominal",
    lesson: "potencia-factor-nominales",
    q: "Elegir para un generador un factor de potencia nominal más bajo (0,8 en vez de 0,9)…",
    options: [
      "reduce el tamaño del rotor, porque la máquina cede menos potencia activa",
      "permite más potencia activa con el mismo estátor",
      "no cambia nada: la potencia aparente es la misma",
      "permite ceder más reactiva, pero pide un rotor más grande y caro",
    ],
    answer: 3,
    steps: [
      {
        say: "El punto nominal tiene la potencia aparente nominal y su factor de potencia: cuanto más bajo, más reactiva.",
        tex: String.raw`Q_n = S_n \cdot \operatorname{sen}\varphi_n \paso{Con factor 0,8 y con 0,9} 0{,}6 \cdot S_n \quad \text{frente a} \quad 0{,}44 \cdot S_n`,
      },
      {
        say: "Más reactiva en el punto nominal exige más tensión interna, es decir, más excitación:",
        tex: String.raw`E_0 \cdot \cos\delta = U + \frac{Q_n \cdot X_s}{3 \cdot U}`,
      },
      {
        say: "Más corriente de excitación pide más cobre y más hierro en el rotor: un rotor más grande y caro.",
      },
    ],
  },
  {
    id: "t4-sn",
    lesson: "potencia-factor-nominales",
    q: "¿Qué fija sobre todo la potencia aparente nominal de un generador síncrono?",
    options: ["La potencia máxima de la turbina", "El tamaño del estátor, el inducido", "La frecuencia de la red a la que se conecta", "El número de polos del rotor"],
    answer: 1,
    steps: [
      {
        say: "La potencia aparente nominal es la tensión por la corriente nominal del inducido:",
        tex: String.raw`S_n = 3 \cdot U_n \cdot I_n`,
      },
      {
        say: "La tensión la fija la red; la corriente máxima, la sección del cobre del estátor y su refrigeración.",
      },
    ],
  },
  {
    id: "t4-linea",
    lesson: "perder-una-linea",
    q: "Un generador llega a la red por dos líneas en paralelo y se abre una. ¿Qué ocurre?",
    options: [
      "Baja el ángulo de carga, porque la línea que queda pierde menos potencia",
      "No cambia nada: la otra línea lleva toda la potencia",
      "Sube la reactancia hasta la red y, con ella, el ángulo de carga",
      "Sube la frecuencia del generador y se acelera",
    ],
    answer: 2,
    steps: [
      {
        say: "Entre la tensión interna y la red hay tres reactancias en serie: la síncrona, la del transformador y la de las líneas. Dos líneas iguales en paralelo valen la mitad de una:",
        tex: String.raw`X = X_s + X_T + \frac{X_L}{2} \paso{Se abre una línea} X^{\,\prime} = X_s + X_T + X_L`,
      },
      {
        say: "La potencia máxima va al revés que la reactancia total: baja.",
        tex: String.raw`P^{\,\prime}_{\text{máx}} = \frac{3 \cdot E_0 \cdot U}{X^{\,\prime}} < P_{\text{máx}}`,
      },
      {
        say: "La turbina sigue dando la misma potencia, así que el ángulo de carga crece:",
        tex: String.raw`\operatorname{sen}\delta^{\,\prime} = \frac{P}{P^{\,\prime}_{\text{máx}}} > \operatorname{sen}\delta`,
      },
    ],
  },
  {
    id: "t4-aislada",
    lesson: "perder-una-linea",
    q: "Un grupo electrógeno alimenta él solo una instalación aislada. ¿Quién fija la frecuencia y la tensión?",
    options: [
      "La velocidad fija la frecuencia y la excitación, la tensión",
      "La carga, según la potencia activa y reactiva que pide en cada momento",
      "La red de distribución más cercana",
      "La excitación fija las dos, frecuencia y tensión",
    ],
    answer: 0,
    steps: [
      {
        say: "Sin red, nadie impone la frecuencia: sale de la velocidad del grupo.",
        tex: String.raw`f = \frac{p \cdot n}{60}`,
      },
      {
        say: "Si entra carga, el grupo frena y la frecuencia baja: el regulador de velocidad abre la admisión del motor hasta recuperarla.",
      },
      {
        say: "La tensión en bornes depende de la tensión interna y de la caída con la carga: la excitación la ajusta para mantenerla.",
        tex: String.raw`\vec U = \vec E_0 - j \cdot X_s \cdot \vec I`,
      },
    ],
  },
  {
    id: "t4-jaula-q",
    lesson: "generador-jaula",
    q: "Un generador de inducción de jaula conectado a la red…",
    options: [
      "puede ceder reactiva a la red si se sobreexcita su rotor",
      "regula la tensión de la red como un alternador",
      "no intercambia reactiva, solo entrega activa",
      "siempre absorbe reactiva y se compensa con condensadores",
    ],
    answer: 3,
    steps: [
      {
        say: "Una máquina de jaula no tiene devanado de excitación: su campo lo crea la corriente magnetizante que toma el estátor.",
        tex: String.raw`I_\mu \approx 0{,}3 \cdot I_n`,
      },
      {
        say: "Esa corriente va 90° retrasada respecto a la tensión: es reactiva, y viene de la red tanto si trabaja como motor como si trabaja como generador.",
        tex: String.raw`Q_\mu = 3 \cdot U \cdot I_\mu > 0 \text{ absorbida}`,
      },
      {
        say: "Por eso siempre absorbe reactiva, y se compensa con condensadores en bornes.",
      },
    ],
  },
  {
    id: "t4-por-que-sincronos",
    lesson: "generador-jaula",
    q: "¿Por qué las centrales que sostienen la red usan generadores síncronos y no de inducción?",
    options: [
      "Porque los de inducción no pueden regular su reactiva ni la tensión",
      "Porque los de inducción son más caros",
      "Porque los de inducción no pueden girar por encima del sincronismo",
      "Porque los de inducción necesitan escobillas",
    ],
    answer: 0,
    steps: [
      {
        say: "La red necesita, además de potencia activa, quien regule la tensión entregando o absorbiendo reactiva.",
      },
      {
        say: "El síncrono ajusta su reactiva con la excitación, en los dos sentidos:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`,
      },
      {
        say: "El de inducción no tiene excitación propia: solo puede consumir reactiva, y no sostiene la tensión.",
      },
    ],
  },
  {
    id: "t4-genera",
    lesson: "generador-jaula",
    q: "Para que una máquina de inducción conectada a la red genere, ¿a qué velocidad tiene que girar?",
    options: ["Por debajo del sincronismo: deslizamiento positivo", "Justo en sincronismo: deslizamiento nulo", "Por encima del sincronismo: deslizamiento negativo", "A cualquier velocidad, si se le da par"],
    answer: 2,
    steps: [
      {
        say: "Todo depende del deslizamiento:",
        tex: String.raw`s = \frac{n_1 - n}{n_1}`,
      },
      {
        say: "Por debajo del sincronismo es positivo: el campo arrastra al rotor y la máquina es motor.",
      },
      {
        say: "Si una turbina lleva el rotor por encima, el deslizamiento es negativo y la resistencia de carga del circuito equivalente también:",
        tex: String.raw`n > n_1 \paso{Sustituyo} s < 0 \paso{En la resistencia de carga} R^{\,\prime}_2 \cdot \frac{1 - s}{s} < 0`,
      },
      {
        say: "Su potencia, la mecánica interna, sale negativa: en vez de darla al eje, la máquina la recibe de la turbina y la devuelve a la red como eléctrica.",
        tex: String.raw`P_{mi} = 3 \cdot R^{\,\prime}_2 \cdot \frac{1 - s}{s} \cdot {I^{\,\prime}_2}^2 < 0`,
      },
    ],
  },
  {
    id: "t4-dfig-super",
    lesson: "doblemente-alimentado",
    q: "En un generador doblemente alimentado que gira por encima del sincronismo, el convertidor del rotor…",
    options: ["absorbe potencia de la red para magnetizar el rotor", "también entrega potencia a la red", "no lleva potencia", "trabaja a 50 Hz"],
    answer: 1,
    steps: [
      {
        say: "Como en cualquier máquina de inducción, de la potencia del entrehierro la fracción s va al circuito del rotor. Llamamos P_s a la del estátor, casi igual que la del entrehierro, y contamos como positiva la que el rotor entrega:",
        tex: String.raw`P_r = -s \cdot P_s`,
      },
      {
        say: "Por encima del sincronismo el deslizamiento es negativo, así que la del rotor sale positiva:",
        tex: String.raw`s < 0 \paso{Sustituyo} P_r = -s \cdot P_s > 0`,
      },
      {
        say: "El rotor también entrega potencia: sale por el convertidor y se suma a la del estátor. Con s = −0,2, la red recibe un 20 % más que lo que da el estátor.",
        tex: String.raw`P_{red} = P_s + P_r = (1 - s) \cdot P_s \paso{Con s = −0,2} P_{red} = 1{,}2 \cdot P_s`,
      },
    ],
  },
  {
    id: "t4-dfig-convertidor",
    lesson: "doblemente-alimentado",
    q: "¿Por qué el convertidor de un DFIG puede ser mucho más pequeño que la potencia del aerogenerador?",
    options: [
      "Porque trabaja a 50 Hz y con la tensión de la red",
      "Porque el rotor no lleva corriente en régimen normal",
      "Porque el estátor también pasa por él y así se reparte la carga entre los dos",
      "Porque solo lleva la potencia del rotor, $|s|$ veces la del estátor",
    ],
    answer: 3,
    steps: [
      {
        say: "El estátor va directo a la red; el convertidor solo está en el circuito del rotor, cuya potencia es una fracción de la del estátor:",
        tex: String.raw`|P_r| = |s| \cdot P_s`,
      },
      {
        say: "Con un margen de velocidad de un 30 % alrededor del sincronismo:",
        tex: String.raw`|s| \le 0{,}3 \paso{Sustituyo} |P_r| \le 0{,}3 \cdot P_s`,
      },
      {
        say: "Basta un convertidor de un tercio de la potencia, más o menos: mucho más barato que uno de potencia completa.",
      },
    ],
  },
  {
    id: "t4-viento",
    lesson: "turbina-eolica",
    q: "Si la velocidad del viento se duplica, la potencia que lleva el aire…",
    options: ["se duplica", "se multiplica por 4", "se multiplica por 8", "no cambia"],
    answer: 2,
    steps: [
      {
        say: "La potencia del viento es la energía cinética del aire que atraviesa el rotor en cada segundo, con d la densidad del aire y A el área que barren las palas:",
        tex: String.raw`P = \frac{1}{2} \cdot d \cdot A \cdot v^3`,
      },
      {
        say: "Al duplicar la velocidad, todo lo demás se simplifica:",
        tex: String.raw`\frac{P^{\,\prime}}{P} = \left(\frac{2 \cdot \cancel{v}}{\cancel{v}}\right)^3 \paso{Se va v} 2^3 = 8`,
      },
    ],
  },
  {
    id: "t4-betz",
    lesson: "turbina-eolica",
    q: "Sobre el coeficiente de potencia $C_p$ de una turbina eólica:",
    options: [
      "no pasa de 16/27 y es máximo a una velocidad específica concreta",
      "puede llegar a 1 con unas palas bien diseñadas",
      "no depende de la velocidad de las palas, solo de la velocidad del viento",
      "es la relación de transmisión de la multiplicadora",
    ],
    answer: 0,
    steps: [
      {
        say: "El coeficiente de potencia es la parte de la potencia del viento que capta la turbina:",
        tex: String.raw`C_p = \frac{P_{\text{turbina}}}{P_{\text{viento}}}`,
      },
      {
        say: "Para captarla toda tendría que parar el aire, y el aire parado no dejaría pasar al que viene detrás. El máximo teórico es el límite de Betz:",
        tex: String.raw`C_{p,\text{máx}} = \frac{16}{27} \approx 0{,}59`,
      },
      {
        say: "Depende de la velocidad específica, la de la punta de la pala entre la del viento, y cada pala tiene la suya óptima:",
        tex: String.raw`\lambda = \frac{\omega \cdot R}{v}`,
      },
    ],
  },
  {
    id: "t4-multiplicadora",
    lesson: "turbina-eolica",
    q: "¿Para qué sirve la multiplicadora de un aerogenerador?",
    options: ["Para cambiar la frecuencia de la red a la que necesita el generador", "Para subir la lenta velocidad de las palas a la del generador", "Para compensar la reactiva que absorbe el generador", "Para bajar la velocidad del generador a la de las palas"],
    answer: 1,
    steps: [
      {
        say: "Las palas grandes giran despacio, unas 10 a 20 r/min: si giraran más, la punta superaría la velocidad específica óptima.",
      },
      {
        say: "Un generador de 4 polos a 50 Hz necesita en torno a 1 500 r/min:",
        tex: String.raw`n_1 = \frac{60 \cdot 50}{2} = 1\,500 \text{ r/min}`,
      },
      {
        say: "La multiplicadora sube la velocidad en esa relación:",
        tex: String.raw`i = \frac{n_{gen}}{n_{palas}} \paso{Con 15 r/min en las palas} i = \frac{1\,500}{15} = 100`,
      },
    ],
  },
];
