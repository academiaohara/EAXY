import type { TestQuestion } from "../types";

/** Tema 2. Máquinas síncronas. */
export const TEMA_2: TestQuestion[] = [
  {
    id: "t2-velocidad",
    lesson: "maquina-sincrona",
    q: "Un alternador de 50 Hz tiene 24 polos. ¿A qué velocidad gira conectado a la red?",
    options: ["3 000 r/min", "250 r/min", "125 r/min", "500 r/min"],
    answer: 1,
    steps: [
      {
        say: "Conectado a la red gira a la velocidad de sincronismo, que depende de la frecuencia y de los pares de polos:",
        tex: String.raw`n = \frac{60 \cdot f}{p}`,
      },
      {
        say: "24 polos son 12 pares:",
        tex: String.raw`p = \frac{24}{2} = 12 \paso{Sustituyo} n = \frac{60 \cdot 50}{12} = 250 \text{ r/min}`,
      },
    ],
  },
  {
    id: "t2-turbo",
    lesson: "maquina-sincrona",
    q: "¿Por qué los turboalternadores tienen rotor cilíndrico de 2 o 4 polos?",
    options: [
      "Porque sus turbinas son rápidas y el rotor sufre una fuerza centrífuga enorme",
      "Porque así no necesitan excitación y el rotor no se calienta",
      "Porque sus turbinas son lentas y bastan pocos polos para dar la frecuencia de red",
      "Para poder tener muchos polos y bajar la velocidad de giro",
    ],
    answer: 0,
    steps: [
      {
        say: "Las turbinas de vapor y de gas rinden mejor a mucha velocidad: a 50 Hz giran a 3 000 o 1 500 r/min, y eso pide 1 o 2 pares de polos.",
        tex: String.raw`n = \frac{60 \cdot f}{p} \paso{Despejo los pares de polos} p = \frac{60 \cdot f}{n}
p = \frac{60 \cdot 50}{3\,000} = 1; \quad p = \frac{60 \cdot 50}{1\,500} = 2`,
      },
      {
        say: "A esas velocidades la fuerza centrífuga sobre cada trozo del rotor es enorme: crece con el radio y con el cuadrado de la velocidad.",
        tex: String.raw`F = m \cdot \omega^2 \cdot r`,
      },
      {
        say: "Por eso el rotor es un cilindro macizo, largo y de poco diámetro, con el devanado metido en ranuras: unos polos salientes no lo aguantarían.",
      },
    ],
  },
  {
    id: "t2-fasorial",
    lesson: "circuito-diagrama-fasorial",
    q: "El circuito equivalente por fase de un generador síncrono de rotor cilíndrico es…",
    options: [
      "una rama magnetizante en paralelo",
      "$E_0$ en paralelo con la reactancia síncrona",
      "solo una resistencia",
      "$E_0$ en serie con la reactancia síncrona",
    ],
    answer: 3,
    steps: [
      {
        say: "En vacío, el flujo del rotor induce en cada fase del estátor la tensión interna, que solo depende de la excitación y de la velocidad.",
        tex: String.raw`E_0 = 4{,}44 \cdot f \cdot N \cdot k_w \cdot \Phi`,
      },
      {
        say: "En carga, la corriente del inducido crea su propio campo, la reacción de inducido, y además hay flujo de dispersión. Las dos caídas son proporcionales a la corriente y van 90° por delante de ella: eso es lo que hace una reactancia en serie. Juntas forman la reactancia síncrona.",
        tex: String.raw`X_s = X_\sigma + X_a`,
      },
      {
        say: "Sin contar la pequeña resistencia del inducido, por fase queda una fuente con una reactancia en serie:",
        tex: String.raw`\vec E_0 = \vec U + j \cdot X_s \cdot \vec I \paso{Despejo la tensión en bornes} \vec U = \vec E_0 - j \cdot X_s \cdot \vec I`,
        figure: "fasorial-sincrona",
      },
    ],
  },
  {
    id: "t2-cede-q",
    lesson: "circuito-diagrama-fasorial",
    q: "Un generador síncrono cede reactiva a la red cuando…",
    options: ["$E_0 \\cos\\delta$ es mayor que $U$", "$E_0$ es menor que $U$", "$\\delta$ pasa de 90°", "está subexcitado"],
    answer: 0,
    steps: [
      {
        say: "Del circuito equivalente, con la tensión de red como referencia, la reactiva que el generador entrega es:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`,
      },
      {
        say: "La cede, es decir, sale positiva, cuando lo es el paréntesis:",
        tex: String.raw`Q > 0 \iff E_0 \cdot \cos\delta - U > 0 \paso{Paso U al otro lado} E_0 \cdot \cos\delta > U`,
      },
      {
        say: "Eso es trabajar sobreexcitado: la tensión interna, proyectada sobre la de la red, la supera.",
      },
    ],
  },
  {
    id: "t2-excitacion",
    lesson: "potencia-activa-reactiva",
    q: "Un generador está en una red de potencia infinita. Se aumenta la excitación sin tocar la turbina. ¿Qué pasa?",
    options: ["Aumenta la potencia activa y el ángulo de carga", "Aumenta la frecuencia de la tensión generada", "Aumenta la reactiva cedida y baja el ángulo de carga", "Baja la reactiva cedida y sube el ángulo de carga"],
    answer: 2,
    steps: [
      {
        say: "La potencia activa la fija la turbina: si no se toca, no cambia. Y como U y X_s tampoco cambian:",
        tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta = \text{cte} \paso{U y X_s son fijas} E_0 \cdot \operatorname{sen}\delta = \text{cte}`,
      },
      {
        say: "Al subir la excitación crece la tensión interna; para que su producto por el seno se mantenga, el seno, y con él el ángulo, baja.",
        tex: String.raw`E_0 \text{ sube} \;\Rightarrow\; \operatorname{sen}\delta \text{ baja}`,
      },
      {
        say: "Con más tensión interna y menos ángulo crece su proyección sobre la tensión de red, y con ella la reactiva cedida:",
        tex: String.raw`E_0 \cdot \cos\delta \text{ sube} \paso{Lo llevo a la reactiva} Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s} \text{ sube}`,
      },
    ],
  },
  {
    id: "t2-mas-p",
    lesson: "potencia-activa-reactiva",
    q: "¿Qué hay que hacer para que un generador conectado a la red entregue más potencia activa?",
    options: ["Subir la corriente de excitación", "Abrir más la admisión de la turbina", "Subir la frecuencia del generador", "Bajar la corriente de excitación"],
    answer: 1,
    steps: [
      {
        say: "La potencia activa que entrega a la red es:",
        tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta`,
      },
      {
        say: "Al abrir la admisión, la turbina da más par que el que frena el generador: el rotor se adelanta un poco y el ángulo crece hasta que los pares se igualan otra vez.",
        tex: String.raw`M_{turb} > M_{gen} \paso{El rotor se adelanta} \delta \text{ sube} \paso{Más seno} P \text{ sube}`,
      },
    ],
  },
  {
    id: "t2-regulador",
    lesson: "potencia-activa-reactiva",
    q: "El regulador de tensión de un alternador actúa sobre…",
    options: ["la admisión de vapor o agua de la turbina", "la frecuencia", "las tomas del transformador", "la corriente de excitación del rotor"],
    answer: 3,
    steps: [
      {
        say: "El regulador mide la tensión en bornes y la compara con la consigna.",
      },
      {
        say: "Lo único que mueve la tensión interna con la velocidad fija es el flujo, y el flujo lo da la corriente de excitación del rotor:",
        tex: String.raw`E_0 = 4{,}44 \cdot f \cdot N \cdot k_w \cdot \Phi(I_e)`,
      },
      {
        say: "Actuando sobre ella controla la tensión y la reactiva, y ayuda a la estabilidad. La turbina la gobierna otro lazo, el regulador de velocidad.",
      },
    ],
  },
  {
    id: "t2-sobreexcitado",
    lesson: "potencia-activa-reactiva",
    q: "Un generador sobreexcitado entrega mucha reactiva. ¿Qué devanado limita?",
    options: ["El inductor (rotor), por la gran corriente de excitación", "El amortiguador", "Ninguno: la reactiva no calienta", "El devanado de la excitatriz auxiliar, que da la corriente al rotor"],
    answer: 0,
    steps: [
      {
        say: "Para ceder mucha reactiva hace falta una tensión interna grande:",
        tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s} \paso{Despejo la tensión interna} E_0 \cdot \cos\delta = U + \frac{Q \cdot X_s}{3 \cdot U}`,
      },
      {
        say: "La tensión interna sale de la corriente de excitación, según la curva de vacío. Pasado el codo de saturación, cada voltio más cuesta aún más corriente.",
        tex: String.raw`E_0 \text{ grande} \paso{Por la curva de vacío} I_e \text{ muy grande}`,
      },
      {
        say: "Esa corriente recorre el devanado inductor del rotor y lo calienta con sus pérdidas: es el límite cuando se cede mucha reactiva.",
        tex: String.raw`P_{Cu,\,rotor} = R_e \cdot I_e^2`,
      },
    ],
  },
  {
    id: "t2-trafo",
    lesson: "transformador-linea",
    q: "Un generador da factor de potencia 1 en el punto de conexión, a través de un transformador elevador. ¿Cómo trabaja en sus bornes?",
    options: [
      "También con factor de potencia 1, como en la conexión",
      "Subexcitado, absorbiendo la reactiva que le sobra a la red en ese punto",
      "Sobreexcitado, para dar la reactiva que consume el transformador",
      "Con menos tensión en bornes que la tensión de la red",
    ],
    answer: 2,
    steps: [
      {
        say: "En el punto de conexión, factor de potencia 1: la red no recibe reactiva.",
        tex: String.raw`Q_{red} = 0`,
      },
      {
        say: "El transformador tiene su reactancia de dispersión, que consume reactiva con la corriente que pasa:",
        tex: String.raw`Q_T = 3 \cdot X_T \cdot I^2`,
      },
      {
        say: "Esa reactiva la tiene que dar el generador:",
        tex: String.raw`Q_{gen} = Q_{red} + Q_T \paso{La red no recibe nada} Q_{gen} = 3 \cdot X_T \cdot I^2 > 0`,
      },
      {
        say: "Ceder reactiva es trabajar sobreexcitado. En sus bornes el factor de potencia ya no es 1: la corriente va algo retrasada respecto a la tensión, como si alimentara una carga inductiva.",
      },
    ],
  },
  {
    id: "t2-limite",
    lesson: "motor-estabilidad",
    q: "¿Cuál es el límite de estabilidad estática de una máquina síncrona de rotor cilíndrico?",
    options: ["$\\delta = 45^\\circ$", "$\\delta = 90^\\circ$", "$\\delta = 180^\\circ$", "$\\delta = 30^\\circ$"],
    answer: 1,
    steps: [
      {
        say: "La potencia que intercambia con la red una máquina de rotor cilíndrico es:",
        tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta`,
      },
      {
        say: "El seno es máximo en 90°: ahí está la potencia máxima.",
        tex: String.raw`\operatorname{sen} 90^\circ = 1 \paso{Sustituyo} P_{\text{máx}} = \frac{3 \cdot E_0 \cdot U}{X_s}`,
      },
      {
        say: "Por debajo de 90°, si la turbina empuja más, el ángulo crece y la potencia también: se equilibra. Por encima, más ángulo da menos potencia, el rotor sigue acelerando y pierde el sincronismo.",
        figure: "potencia-angulo",
      },
    ],
  },
  {
    id: "t2-motor",
    lesson: "motor-estabilidad",
    q: "Cuando una máquina síncrona funciona como motor…",
    options: [
      "$E_0$ va por delante de $U$: el ángulo de carga es positivo",
      "$\\delta$ vale 0: $E_0$ y $U$ están en fase",
      "$E_0$ va por detrás de $U$: el ángulo de carga es negativo",
      "$E_0$ es nula: el rotor no necesita excitación",
    ],
    answer: 2,
    steps: [
      {
        say: "La misma expresión vale para motor y generador, tomando como positiva la potencia entregada a la red:",
        tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta`,
      },
      {
        say: "Como motor absorbe potencia: es negativa. Todo lo demás es positivo, así que el seno, y el ángulo, son negativos.",
        tex: String.raw`P < 0 \paso{E_0, U y X_s son positivas} \operatorname{sen}\delta < 0 \;\Rightarrow\; \delta < 0`,
      },
      {
        say: "La tensión interna va por detrás de la de la red: el rotor va retrasado respecto al campo giratorio, que tira de él.",
      },
    ],
  },
  {
    id: "t2-subexcitar",
    lesson: "motor-estabilidad",
    q: "Subexcitar un generador…",
    options: ["aumenta su margen de estabilidad, porque baja el ángulo de carga", "aumenta la reactiva que cede a la red y mejora su tensión", "no cambia nada mientras la turbina siga igual", "lo acerca al límite de estabilidad, porque baja la potencia máxima"],
    answer: 3,
    steps: [
      {
        say: "La potencia máxima que puede intercambiar con la red depende de la tensión interna:",
        tex: String.raw`P_{\text{máx}} = \frac{3 \cdot E_0 \cdot U}{X_s}`,
      },
      {
        say: "Al bajar la excitación baja la tensión interna y, con ella, la potencia máxima.",
      },
      {
        say: "Con la misma potencia de turbina, el seno del ángulo tiene que crecer:",
        tex: String.raw`P = P_{\text{máx}} \cdot \operatorname{sen}\delta \paso{Despejo el seno} \operatorname{sen}\delta = \frac{P}{P_{\text{máx}}} \text{ sube}`,
      },
      {
        say: "El ángulo se acerca a 90°: queda menos margen ante cualquier perturbación.",
        figure: "potencia-angulo",
      },
    ],
  },
  {
    id: "t2-macizo",
    lesson: "construccion-ensayos",
    q: "¿Qué parte de una máquina síncrona puede hacerse de acero macizo?",
    options: ["El estátor, porque está quieto", "Las dos, si la máquina es lenta", "El rotor, sobre todo el cilíndrico", "Ninguna: las dos van de chapas"],
    answer: 2,
    steps: [
      {
        say: "Las corrientes de Foucault solo aparecen donde el flujo cambia: por eso las piezas con flujo alterno se hacen de chapa.",
      },
      {
        say: "El rotor gira a la misma velocidad que el campo: en régimen ve un flujo constante y puede ser de acero macizo, que aguanta mejor la fuerza centrífuga.",
        tex: String.raw`n = n_1 \paso{Sin movimiento relativo} \frac{d\Phi_{\text{rotor}}}{dt} = 0`,
      },
      {
        say: "El estátor ve pasar el campo: su flujo es alterno, a la frecuencia de la red, y tiene que ser de chapa.",
      },
      {
        say: "Las zapatas de los polos salientes suelen hacerse de chapa porque las ranuras del estátor rizan el flujo en su cara: por eso el macizo es sobre todo el cilíndrico.",
      },
    ],
  },
  {
    id: "t2-onda-salientes",
    lesson: "construccion-ensayos",
    q: "En una máquina de polos salientes, ¿cómo se consigue que la tensión inducida sea casi senoidal?",
    options: [
      "Con un entrehierro variable, más estrecho en el centro del polo",
      "Repartiendo el devanado de excitación en varias ranuras de cada polo",
      "Subiendo la excitación",
      "Con el devanado amortiguador",
    ],
    answer: 0,
    steps: [
      {
        say: "La tensión inducida en cada conductor es proporcional a la inducción que pasa por delante de él:",
        tex: String.raw`e = B \cdot l \cdot v`,
      },
      {
        say: "Al girar, la forma de la tensión en el tiempo es la forma de la inducción a lo largo del entrehierro.",
      },
      {
        say: "Casi toda la fuerza magnetomotriz se gasta en el entrehierro, así que la inducción va al revés que su anchura:",
        tex: String.raw`B \approx \mu_0 \cdot \frac{N \cdot I_e}{g}`,
      },
      {
        say: "Por eso la cara del polo se talla con el entrehierro más estrecho en el centro y más ancho hacia los bordes. Si crece como 1 / cos, la inducción sale senoidal:",
        tex: String.raw`g(x) \approx \frac{g_0}{\cos x} \paso{Sustituyo en B} B(x) \approx \mu_0 \cdot \frac{N \cdot I_e}{g_0} \cdot \cos x`,
      },
    ],
  },
  {
    id: "t2-onda-cilindrico",
    lesson: "construccion-ensayos",
    q: "¿Y en una máquina de rotor cilíndrico, con entrehierro constante?",
    options: ["Con imanes permanentes repartidos por el rotor", "Con el devanado de excitación repartido en varias ranuras", "Con zapatas polares de perfil curvado en cada uno de los polos", "Con un entrehierro que varía a lo largo del polo"],
    answer: 1,
    steps: [
      {
        say: "Con el entrehierro constante, la forma de la inducción la da la fuerza magnetomotriz del rotor en cada punto:",
        tex: String.raw`B(x) \approx \mu_0 \cdot \frac{F(x)}{g}`,
      },
      {
        say: "Si todo el devanado de excitación estuviera en una sola ranura por polo, la fuerza magnetomotriz sería rectangular.",
      },
      {
        say: "Repartido en varias ranuras, cada una suma un escalón: sale una escalera muy cercana a una senoide.",
      },
    ],
  },
  {
    id: "t2-pendulares",
    lesson: "construccion-ensayos",
    q: "Sobre las oscilaciones pendulares de un generador síncrono:",
    options: [
      "solo aparecen si la máquina tiene devanado amortiguador",
      "aparecen con amortiguador o sin él, y este las frena",
      "las provoca el amortiguador al cambiar la carga",
      "solo aparecen en motores, nunca en generadores",
    ],
    answer: 1,
    steps: [
      {
        say: "Tras un cambio brusco de carga, el ángulo de carga tiene que pasar a un valor nuevo.",
      },
      {
        say: "El rotor tiene inercia y el par sincronizante tira de él hacia el ángulo nuevo como un muelle: se pasa y oscila a su alrededor.",
        tex: String.raw`J \cdot \frac{d^2 \Delta\delta}{dt^2} + D \cdot \frac{d\Delta\delta}{dt} + K \cdot \Delta\delta = 0`,
      },
      {
        say: "Las oscilaciones aparecen con amortiguador o sin él. El amortiguador aporta el término de D, proporcional a la velocidad relativa: sin él durarían mucho más.",
      },
    ],
  },
  {
    id: "t2-par-amortiguador",
    lesson: "construccion-ensayos",
    q: "El par que da el devanado amortiguador es proporcional a…",
    options: ["la corriente de excitación del rotor", "el ángulo de carga, el desfase entre $E_0$ y la tensión $U$", "el deslizamiento del rotor respecto al sincronismo", "la tensión de la red a la que se conecta"],
    answer: 2,
    steps: [
      {
        say: "Las barras del amortiguador están unidas en cortocircuito por sus extremos, como una jaula.",
      },
      {
        say: "Solo se induce tensión en ellas si el rotor se mueve respecto al campo, y crece con esa diferencia de velocidad:",
        tex: String.raw`e \sim n_1 - n`,
      },
      {
        say: "Para diferencias pequeñas la corriente, y con ella el par, es proporcional a esa diferencia, como en un motor de inducción con poco deslizamiento:",
        tex: String.raw`M_a \approx D \cdot (n_1 - n)`,
      },
    ],
  },
  {
    id: "t2-amortiguador-regimen",
    lesson: "construccion-ensayos",
    q: "En régimen permanente y en sincronismo, por el devanado amortiguador…",
    options: ["no circula corriente", "circula la corriente nominal", "solo circula la de excitación", "solo circula la reactiva de la máquina"],
    answer: 0,
    steps: [
      {
        say: "En sincronismo el rotor gira a la misma velocidad que el campo:",
        tex: String.raw`n = n_1`,
      },
      {
        say: "Las barras no cortan líneas de campo: no se induce tensión, ni corriente, ni par.",
        tex: String.raw`e \sim n_1 - n \paso{Las dos velocidades son iguales} e = 0`,
      },
    ],
  },
  {
    id: "t2-amortiguador-cuando",
    lesson: "construccion-ensayos",
    q: "¿Cuándo trabaja el devanado amortiguador de una máquina síncrona?",
    options: ["Siempre, también en régimen permanente equilibrado", "En los transitorios y con cargas desequilibradas", "Solo cuando la máquina está sobreexcitada", "Solo en vacío"],
    answer: 1,
    steps: [
      {
        say: "El amortiguador es una jaula: solo se induce corriente en ella si el campo se mueve respecto al rotor.",
      },
      {
        say: "En régimen equilibrado el campo gira con el rotor y no trabaja. En un transitorio el rotor oscila respecto al campo, y la jaula frena esas oscilaciones.",
      },
      {
        say: "Con una carga desequilibrada aparece un campo inverso, que gira al revés: respecto al rotor va al doble de la velocidad de sincronismo e induce corriente en la jaula.",
      },
    ],
  },
  {
    id: "t2-cortocircuito",
    lesson: "construccion-ensayos",
    q: "¿Por qué la característica de cortocircuito de una síncrona es una recta?",
    options: [
      "Porque la resistencia del inducido es grande y limita la corriente",
      "Porque se ensaya a velocidad reducida para no calentar en exceso la máquina",
      "Porque la excitación es alterna y sigue a la corriente",
      "Porque la reacción de inducido desmagnetiza y el núcleo no llega a saturar",
    ],
    answer: 3,
    steps: [
      {
        say: "En cortocircuito la tensión en bornes es cero, y la corriente solo la limita la reactancia síncrona: es casi puramente inductiva.",
        tex: String.raw`\vec U = 0 \paso{En el circuito equivalente} \vec I_{cc} = \frac{\vec E_0}{j \cdot X_s}`,
      },
      {
        say: "Una corriente así crea una reacción de inducido longitudinal y desmagnetizante: su campo se opone de frente al del rotor.",
      },
      {
        say: "El flujo que queda es pequeño, muy por debajo del codo: el hierro no satura. Entonces E_0 crece en proporción a la excitación y la reactancia síncrona no cambia, así que la corriente también es proporcional:",
        tex: String.raw`E_0 \sim I_e \paso{X_s no cambia} I_{cc} = \frac{E_0}{X_s} \sim I_e`,
      },
    ],
  },
  {
    id: "t2-potier",
    lesson: "construccion-ensayos",
    q: "El triángulo de Potier relaciona la curva de vacío con…",
    options: ["la característica de cortocircuito, con el inducido en corto", "la curva $P$–$\\delta$ de la máquina conectada a la red", "las curvas en V, a potencia activa constante", "la característica reactiva, con carga inductiva pura"],
    answer: 3,
    steps: [
      {
        say: "La característica reactiva es la tensión en bornes frente a la excitación, con corriente nominal y carga inductiva pura.",
      },
      {
        say: "Con carga inductiva pura todo queda alineado: la reacción de inducido se opone de frente a la excitación, y la caída en la dispersión se suma en línea recta. La tensión que queda tras la reacción de inducido, E_r, es la de bornes más esa caída:",
        tex: String.raw`E_r = U + X_\sigma \cdot I_n`,
      },
      {
        say: "Por eso la reactiva es la curva de vacío desplazada: hacia abajo, la caída en la dispersión; hacia la derecha, la excitación que se gasta en la reacción de inducido.",
        tex: String.raw`\text{vertical: } X_\sigma \cdot I_n; \quad \text{horizontal: } I_{e,a}`,
      },
    ],
  },
  {
    id: "t2-potier-obtiene",
    lesson: "construccion-ensayos",
    q: "¿Qué se obtiene del triángulo de Potier?",
    options: [
      "La reactancia síncrona no saturada de la máquina",
      "La reactancia de dispersión y la reacción de inducido",
      "El ángulo de carga para la corriente nominal",
      "Las pérdidas en el hierro y en el cobre a plena carga",
    ],
    answer: 1,
    steps: [
      {
        say: "El triángulo se forma entre la curva de vacío y la característica reactiva, que es la de vacío desplazada: tiene un cateto vertical y otro horizontal.",
      },
      {
        say: "El vertical es la caída en la reactancia de dispersión con la corriente nominal. Dividiendo por ella sale X_σ:",
        tex: String.raw`X_\sigma = \frac{\text{cateto vertical}}{I_n}`,
      },
      {
        say: "El horizontal es la excitación que se gasta en compensar la reacción de inducido con la corriente nominal.",
      },
    ],
  },
  {
    id: "t2-tamano",
    lesson: "construccion-ensayos",
    q: "Para la misma potencia, un alternador hidráulico frente a un turboalternador es…",
    options: ["más pequeño, porque tiene más polos en el rotor", "igual, porque la potencia es la misma", "más grande, porque gira despacio y necesita más par", "más pequeño, porque gira despacio y pierde menos"],
    answer: 2,
    steps: [
      {
        say: "La potencia mecánica es par por velocidad angular:",
        tex: String.raw`P = M \cdot \omega \paso{Despejo el par} M = \frac{P}{\omega}`,
      },
      {
        say: "Una turbina hidráulica gira a unos cientos de r/min, frente a las 3 000 de un turbo: para la misma potencia necesita mucho más par.",
        tex: String.raw`\frac{M_{hidr}}{M_{turbo}} = \frac{\omega_{turbo}}{\omega_{hidr}} \paso{Por ejemplo, 3 000 frente a 150 r/min} \frac{3\,000}{150} = 20`,
      },
      {
        say: "El par que puede dar una máquina crece con el volumen de su rotor: el alternador hidráulico es mucho más grande, con muchos polos y gran diámetro.",
      },
    ],
  },
];
