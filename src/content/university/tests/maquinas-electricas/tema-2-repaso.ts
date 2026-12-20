import { paso, porque, pregunta, r, repartir, type RepasoEntry } from "./repaso";

/** Tema 2. Generadores síncronos: preguntas de los PDF de test (colecciones y exámenes de otros años). */
const ENTRIES: RepasoEntry[] = [
  pregunta(
    "t2r-fem-vacio",
    "maquina-sincrona",
    "En una máquina síncrona en vacío con la excitación constante, ¿se induce una fuerza electromotriz al girar el rotor a velocidad constante?",
    [
      "Sí, y es alterna en el devanado del rotor",
      "Sí, pero solo si el campo del estátor gira más rápido que el rotor",
      "Sí, y es alterna en el devanado del estátor",
      "No, si el estátor no se carga",
    ],
    2,
    [
      paso("La excitación con continua crea un campo fijo respecto al rotor. Al girar el rotor, ese campo gira con él."),
      paso("Cada bobina del estátor ve pasar polos norte y sur: su flujo cambia y se induce una tensión alterna, aunque no haya carga.", r`E_0 = 4{,}44 \cdot f \cdot N \cdot \Phi`),
    ],
    [
      "El rotor gira con su propio campo: no ve variar el flujo y no se induce nada en él.",
      "En vacío no hay corriente en el estátor, así que no hay campo del estátor.",
      null,
      "La tensión se induce aunque no haya carga: es la fuerza electromotriz de vacío.",
    ],
    [
      porque(2, "t2r-fem-vacio-sin-carga", "¿Por qué no hace falta carga?", [
        ["Para inducir tensión basta que el flujo cambie en la bobina."],
        ["La carga solo hace falta para que circule corriente.", r`E = N \cdot \frac{\Delta\Phi}{\Delta t}`],
      ], "En vacío se mide la tensión de vacío en los bornes."),
    ],
  ),
  pregunta(
    "t2r-motor-generador",
    "maquina-sincrona",
    "Las máquinas síncronas",
    [
      "solo pueden funcionar como generador, cediendo reactiva cuando están sobreexcitadas",
      "solo pueden funcionar como motor cediendo reactiva",
      "pueden funcionar como motor o generador, cediendo reactiva",
      "pueden funcionar como motor o generador, absorbiendo o cediendo reactiva",
    ],
    3,
    [
      paso("Si el eje empuja, cede activa: es generador. Si el eje frena, absorbe activa: es motor."),
      paso("La reactiva la decide la excitación: sobreexcitada cede reactiva y subexcitada la absorbe, sea motor o generador."),
    ],
    [
      "También puede funcionar como motor, y subexcitada absorbe reactiva.",
      "También puede funcionar como generador, y subexcitada absorbe reactiva.",
      "Subexcitada absorbe reactiva.",
      null,
    ],
    [
      porque(2, "t2r-motor-generador-cuadrantes", "¿Activa y reactiva se controlan por separado?", [
        ["La activa la decide el par en el eje."],
        ["La reactiva, la excitación. Por eso puede trabajar en los cuatro cuadrantes."],
      ], "Cualquier combinación de signos es posible."),
    ],
  ),
  pregunta(
    "t2r-angulo-30",
    "circuito-diagrama-fasorial",
    "En un generador síncrono de rotor cilíndrico, con un ángulo de par de 30°, la fuerza electromotriz de vacío y la tensión en bornes son iguales en módulo cuando",
    [
      "la corriente adelanta a la tensión y el factor de potencia es cos 30°",
      "la tensión adelanta a la corriente y el factor de potencia es cos 15°",
      "la tensión adelanta a la corriente y el factor de potencia es cos 30°",
      "la corriente adelanta a la tensión y el factor de potencia es cos 15°",
    ],
    3,
    [
      paso("La fuerza electromotriz es la tensión más la caída en la reactancia síncrona:", r`\vec E_0 = \vec U + j \cdot X_s \cdot \vec I`),
      paso("Si E_0 y U tienen el mismo módulo y forman 30°, el triángulo es isósceles. La caída forma 105° con la tensión:", r`\frac{180^\circ - 30^\circ}{2} = 75^\circ \paso{ángulo de la caída} 180^\circ - 75^\circ = 105^\circ`),
      paso("La caída va 90° por delante de la corriente: la corriente va 15° por delante de la tensión.", r`105^\circ - 90^\circ = 15^\circ`),
    ],
    [
      "El adelanto es de 15°, la mitad del ángulo de par.",
      "Con E_0 igual a U el generador está subexcitado: la corriente adelanta.",
      "Con E_0 igual a U la corriente adelanta, y 15°.",
      null,
    ],
    [
      porque(3, "t2r-angulo-30-subexcitado", "¿Por qué la corriente va adelantada?", [
        ["Un generador cede reactiva solo si E_0 es bastante mayor que U."],
        ["Con E_0 igual a U no llega: absorbe reactiva, y la corriente se adelanta.", r`Q = \frac{U \cdot (E_0 \cdot \cos\delta - U)}{X_s} < 0`],
      ], "Absorbe reactiva: está subexcitado."),
    ],
  ),
  pregunta(
    "t2r-activa-maxima",
    "potencia-activa-reactiva",
    "Se aumenta la excitación de un generador síncrono conectado a una red de potencia infinita:",
    ["aumentará la potencia activa", "disminuirá la potencia activa", "aumentará la potencia activa máxima", "disminuirá la potencia activa máxima"],
    2,
    [
      paso("La activa la fija la turbina: la excitación no la cambia."),
      paso("La activa máxima, con el ángulo a 90°, crece con la fuerza electromotriz:", r`P_{máx} = \frac{3 \cdot E_0 \cdot U}{X_s}`),
    ],
    [
      "Sin más potencia en la turbina, la activa no sube.",
      "La activa no cambia: la sigue dando la turbina.",
      null,
      "Con más E_0 la máxima sube, no baja.",
    ],
    [
      porque(2, "t2r-activa-maxima-estabilidad", "¿Para qué sirve subir la activa máxima?", [
        ["Más margen entre la activa que da y la máxima."],
        ["El generador aguanta mejor un golpe de carga sin perder el sincronismo."],
      ], "Sobreexcitar mejora la estabilidad."),
    ],
  ),
  pregunta(
    "t2r-reducir-p-q-cte",
    "potencia-activa-reactiva",
    "Un generador sobreexcitado está conectado a una red de potencia infinita. Para disminuir la potencia activa que entrega, sin variar la reactiva, hay que",
    [
      "disminuir la potencia en el eje y la excitación",
      "disminuir la potencia en el eje y no variar la excitación",
      "disminuir la excitación y no variar la potencia en el eje",
      "disminuir la velocidad de sincronismo",
    ],
    0,
    [
      paso("La activa solo baja si baja la potencia en el eje. Al bajarla, baja el ángulo de par."),
      paso("Con menos ángulo, si no se toca la excitación, la reactiva cedida sube. Para mantenerla hay que bajar también la excitación.", r`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`),
    ],
    [
      null,
      "Con la misma excitación y menos ángulo, la reactiva cedida aumenta.",
      "La excitación no cambia la activa: hay que tocar la turbina.",
      "En una red de potencia infinita la velocidad la impone la frecuencia de la red.",
    ],
    [
      porque(2, "t2r-reducir-p-q-cte-coseno", "¿Por qué sube la reactiva al bajar el ángulo?", [
        ["El coseno crece al bajar el ángulo."],
        ["Con E_0 fija, E_0 · cos δ crece y con él la reactiva.", r`\delta \text{ menor} \paso{luego} \cos\delta \text{ mayor}`],
      ], "Hay que compensarlo bajando E_0."),
    ],
  ),
  pregunta(
    "t2r-turbina-mitad-q",
    "potencia-activa-reactiva",
    "Un generador síncrono, con $X_s = 1$ pu, está conectado a una red de potencia infinita de su tensión nominal. Funciona con la corriente nominal y factor de potencia 1. Si la potencia de la turbina se reduce a la mitad sin actuar sobre la excitación, la reactiva",
    ["será nula", "valdrá 0,32 pu y será absorbida por el alternador", "valdrá 0,32 pu y será cedida por el alternador", "valdrá 0,5 pu y será cedida por el alternador"],
    2,
    [
      paso("Calculamos la fuerza electromotriz del punto de partida:", r`\vec E_0 = 1 + j \cdot 1 \cdot 1 \paso{módulo} E_0 = \sqrt2 \approx 1{,}414`),
      paso("Con la mitad de activa y la misma excitación, sacamos el ángulo:", r`0{,}5 = 1{,}414 \cdot \operatorname{sen}\delta \paso{despejamos} \operatorname{sen}\delta \approx 0{,}354; \quad \cos\delta \approx 0{,}935`),
      paso("Calculamos la reactiva:", r`Q = E_0 \cdot \cos\delta - U = 1{,}414 \cdot 0{,}935 - 1 \approx 0{,}32\ \text{pu}`),
    ],
    [
      "Con la misma excitación y menos ángulo, la reactiva deja de ser nula.",
      "Es positiva: E_0 · cos δ es mayor que U, así que cede.",
      null,
      "Sería la activa nueva, no la reactiva.",
    ],
    [
      porque(3, "t2r-turbina-mitad-q-signo", "¿Cómo sabemos que la cede?", [
        ["Si E_0 · cos δ es mayor que U, el generador está sobreexcitado para ese punto."],
        ["Un generador sobreexcitado cede reactiva.", r`1{,}32 > 1`],
      ], "0,32 pu cedida."),
    ],
  ),
  pregunta(
    "t2r-turbina-20",
    "potencia-activa-reactiva",
    "Un generador síncrono con $X_s = 1$ pu está conectado a una red de potencia infinita de su tensión nominal, cediendo la mitad de su corriente nominal con factor de potencia 1. Si se aumenta un 20 % la potencia de la turbina y se modifica la excitación hasta tener factor de potencia 0,8, ¿cuál será la corriente?",
    ["0,5 pu", "0,625 pu", "0,75 pu", "1 pu"],
    2,
    [
      paso("Calculamos la activa de partida y la nueva:", r`P = 1 \cdot 0{,}5 \cdot 1 = 0{,}5 \paso{un quinto más} P' = 0{,}6\ \text{pu}`),
      paso("Con la tensión nominal y factor de potencia 0,8:", r`I = \frac{P'}{U \cdot \cos\varphi} = \frac{0{,}6}{0{,}8} = 0{,}75\ \text{pu}`),
    ],
    [
      "Es la corriente de partida.",
      "Sale con la activa de partida, 0,5, en lugar de 0,6.",
      null,
      "No llega: con 0,6 de activa y factor de potencia 0,8 son 0,75.",
    ],
    [
      porque(2, "t2r-turbina-20-xs", "¿Por qué no hace falta X_s?", [
        ["La tensión la fija la red y la activa, la turbina."],
        ["Con el factor de potencia, la corriente sale sin pasar por la máquina.", r`P = U \cdot I \cdot \cos\varphi`],
      ], "X_s solo haría falta para la excitación."),
    ],
  ),
  pregunta(
    "t2r-mas-excitacion",
    "circuito-diagrama-fasorial",
    "Indíquese en cuál de los siguientes casos es mayor la corriente de excitación necesaria en un alternador síncrono que funciona acoplado a una red de potencia infinita:",
    ["$I = 1$ pu; $\\cos\\varphi = 1$", "$I = 1$ pu; $\\cos\\varphi = 0{,}9$ capacitivo", "$I = 1$ pu; $\\cos\\varphi = 0{,}9$ inductivo", "$I = 0{,}8$ pu; $\\cos\\varphi = 1$"],
    2,
    [
      paso("La fuerza electromotriz es la tensión más la caída en la reactancia síncrona:", r`\vec E_0 = \vec U + j \cdot X_s \cdot \vec I`),
      paso("Con corriente retrasada, factor de potencia inductivo, la caída se pone casi en fase con la tensión y se suma: E_0 sale mayor."),
      paso("Con la misma corriente, el caso inductivo pide más excitación que el de factor de potencia 1 o el capacitivo."),
    ],
    [
      "Con factor de potencia 1 la caída queda a 90°: suma menos.",
      "Con corriente adelantada la caída resta: es el que menos excitación pide.",
      null,
      "Con menos corriente y factor de potencia 1, menos aún.",
    ],
    [
      porque(2, "t2r-mas-excitacion-reactiva", "¿Hay una forma rápida de verlo?", [
        ["Ceder reactiva cuesta excitación."],
        ["Con factor de potencia inductivo el generador cede reactiva: es el más sobreexcitado."],
      ], "Inductivo: sobreexcitado."),
    ],
  ),
  pregunta(
    "t2r-fdp1-bornes",
    "transformador-linea",
    "Un alternador síncrono conectado a una red de potencia infinita a través de un transformador funciona con factor de potencia unitario en sus bornes. Entonces se puede asegurar que",
    ["$E_0$ valdrá menos de 1 pu", "la tensión en bornes del alternador valdrá más de 1 pu", "la red entregará potencia reactiva", "el alternador absorberá potencia reactiva"],
    2,
    [
      paso("Con factor de potencia 1 en sus bornes, el alternador no cede ni absorbe reactiva."),
      paso("El transformador consume reactiva en su reactancia de cortocircuito. Si no la da el alternador, la da la red.", r`Q_t = X_{cc} \cdot I^2`),
    ],
    [
      "Con factor de potencia 1 la fuerza electromotriz es mayor que la tensión en bornes.",
      "Con la red entregando reactiva, la tensión en bornes queda por debajo de la de la red.",
      null,
      "Con factor de potencia 1 en bornes no absorbe ni cede reactiva.",
    ],
    [
      porque(2, "t2r-fdp1-bornes-trafo", "¿Por qué consume reactiva el transformador?", [
        ["Su impedancia de cortocircuito es casi toda reactancia."],
        ["Por ella pasa la corriente de carga y consume reactiva con su cuadrado.", r`Q_t = X_{cc} \cdot I^2`],
      ], "Alguien tiene que darla: aquí, la red."),
    ],
  ),
  pregunta(
    "t2r-estabilidad-cc",
    "motor-estabilidad",
    "Se quiere asegurar la estabilidad de un alternador que sufre un cortocircuito en bornes. Para ello habrá que",
    ["disminuir la excitación", "disminuir la tensión de la red", "aumentar la corriente de excitación", "aumentar la velocidad a la que es accionado"],
    2,
    [
      paso("Durante el cortocircuito el generador apenas puede entregar activa, pero la turbina sigue empujando: el rotor se acelera y el ángulo crece."),
      paso("Subir la excitación sube la activa máxima: el generador puede devolver antes esa energía y frenar el rotor.", r`P_{máx} = \frac{3 \cdot E_0 \cdot U}{X_s}`),
    ],
    [
      "Con menos excitación baja la activa máxima: se pierde estabilidad.",
      "Con menos tensión de red también baja la activa máxima.",
      null,
      "Acelerar el rotor aumenta el ángulo: empeora.",
    ],
    [
      porque(2, "t2r-estabilidad-cc-forzado", "¿Se hace en la práctica?", [
        ["Sí: el regulador de tensión aplica una excitación muy alta durante el defecto."],
        ["Se llama forzar la excitación."],
      ], "Es una de las misiones del regulador."),
    ],
  ),
  pregunta(
    "t2r-reactiva-recta",
    "construccion-ensayos",
    "¿Por qué razón la característica reactiva de una máquina síncrona es recta?",
    [
      "Porque la reacción de inducido es longitudinal desmagnetizante",
      "Porque las excitaciones utilizadas para el ensayo son pequeñas",
      "Porque la reactancia de dispersión tiene un valor reducido, comparada con la reactancia síncrona",
      "Porque no lo es: tiene la forma curva de la de vacío",
    ],
    3,
    [
      paso("La característica reactiva se mide a corriente constante con carga reactiva pura, a tensión cercana a la nominal: el circuito magnético trabaja saturado."),
      paso("Es la curva de vacío desplazada por el triángulo de Potier: tiene su misma forma curva."),
    ],
    [
      "Eso explica que sea paralela a la de vacío, no que sea recta.",
      "Se mide con tensión cercana a la nominal: las excitaciones son grandes.",
      "La dispersión fija el tamaño del triángulo de Potier, no la forma de la curva.",
      null,
    ],
    [
      porque(2, "t2r-reactiva-recta-cc", "¿Y la de cortocircuito sí es recta?", [
        ["Sí: en cortocircuito la tensión interna es pequeña y la máquina no se satura."],
        ["En la reactiva la tensión es grande y la máquina se satura."],
      ], "Recta la de cortocircuito; curva la reactiva."),
    ],
  ),
  pregunta(
    "t2r-longitudinal",
    "construccion-ensayos",
    "¿En cuál de los siguientes casos la reacción de inducido no es totalmente longitudinal?",
    ["En un condensador síncrono", "En el ensayo de cortocircuito", "En el ensayo de característica reactiva, con carga inductiva", "En los tres casos es totalmente longitudinal"],
    3,
    [
      paso("La reacción de inducido es longitudinal cuando la corriente está a 90° de la fuerza electromotriz."),
      paso("En los tres casos la carga es reactiva pura: la propia reactancia de la máquina, una carga inductiva o la red recibiendo reactiva. Con la resistencia despreciable, la corriente queda a 90°."),
    ],
    [
      "El condensador síncrono no da activa: su corriente está a 90°.",
      "En cortocircuito solo limita la reactancia síncrona: la corriente queda a 90°.",
      "El ensayo se hace con carga reactiva pura.",
      null,
    ],
    [
      porque(1, "t2r-longitudinal-eje", "¿Qué significa longitudinal?", [
        ["Que el campo del estátor actúa en el eje de los polos, a favor o en contra de la excitación."],
        ["Pasa cuando la corriente está a 90° de E_0."],
      ], "Solo resta o suma flujo, sin girarlo."),
    ],
  ),
];

export const { questions: TEMA_2_REPASO, doubts: DUDAS_TEMA_2_REPASO, why: OPCIONES_TEMA_2_REPASO } = repartir(ENTRIES);
