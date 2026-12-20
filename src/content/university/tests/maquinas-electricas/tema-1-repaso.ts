import { paso, porque, pregunta, r, repartir, type RepasoEntry } from "./repaso";

/** Tema 1. Transformadores: preguntas de los PDF de test (colecciones y exámenes de otros años). */
const ENTRIES: RepasoEntry[] = [
  pregunta(
    "t1r-cc-secundario",
    "trifasicos-cortocircuito",
    "Se tiene un transformador trifásico de 2500 kVA, 20/6 kV, Yd, $\\varepsilon_{cc} = 6\\,\\%$. Si se produce un cortocircuito en sus bornes, estando alimentado a 21 kV, la corriente que circulará por cada uno de los arrollamientos del secundario será, aproximadamente:",
    ["2430 A", "4000 A", "4200 A", "2315 A"],
    0,
    [
      paso("Calculamos la corriente nominal de línea del secundario, a 6 kV:", r`I_{2n} = \frac{S_n}{\sqrt3 \cdot U_{2n}} = \frac{2\,500\,000}{\sqrt3 \cdot 6\,000} \approx 240{,}6\ \text{A}`),
      paso("En cortocircuito, a tensión nominal, la corriente es la nominal entre ε_cc. Como la red da 21 kV, un 5 % más, la corriente sube en la misma proporción:", r`I_{cc} = \frac{I_{2n}}{\varepsilon_{cc}} \cdot \frac{21}{20} = \frac{240{,}6}{0{,}06} \cdot 1{,}05 \approx 4\,210\ \text{A}`),
      paso("Esa es la corriente de línea. El secundario está en triángulo: por cada arrollamiento pasa √3 veces menos.", r`I_{bobina} = \frac{4\,210}{\sqrt3} \approx 2\,430\ \text{A}`),
    ],
    [
      null,
      "Es la corriente de cortocircuito a 20 kV, sin la subida del 5 %, y además de línea.",
      "Es la corriente de línea. Por cada bobina del triángulo pasa √3 veces menos.",
      "Es la corriente por bobina con 20 kV. La red da 21 kV, un 5 % más.",
    ],
    [
      porque(2, "t1r-cc-secundario-tension", "¿Por qué la corriente de cortocircuito sube con la tensión de la red?", [
        ["En cortocircuito solo limita la impedancia de cortocircuito, que es fija."],
        ["Con una impedancia fija, la corriente es proporcional a la tensión.", r`I_{cc} = \frac{U_1}{Z_{cc}}`],
      ], "Un 5 % más de tensión da un 5 % más de corriente."),
    ],
  ),
  pregunta(
    "t1r-induccion-baja",
    "flujo-tension-espiras",
    "¿Qué ocurre si disminuimos la inducción máxima para la que diseñamos el circuito magnético de un transformador?",
    ["Que aumentan las pérdidas magnéticas específicas", "Que disminuye el tamaño del transformador", "Que aumenta el tamaño del transformador", "Que soportará peor los cortocircuitos"],
    2,
    [
      paso("El flujo lo fija la tensión, las espiras y la frecuencia: no depende del diseño del núcleo.", r`\Phi_{máx} = \frac{U}{4{,}44 \cdot f \cdot N}`),
      paso("El flujo es la inducción por la sección. Con menos inducción hace falta más sección para el mismo flujo:", r`\Phi_{máx} = B_{máx} \cdot S_{Fe} \paso{despejamos la sección} S_{Fe} = \frac{\Phi_{máx}}{B_{máx}}`),
      paso("Más sección es más hierro y bobinas más largas: el transformador crece."),
    ],
    [
      "Las pérdidas por kilo bajan con la inducción: se reducen, no aumentan.",
      "Con menos inducción hace falta más sección para el mismo flujo: crece.",
      null,
      "La resistencia al cortocircuito depende de los devanados y de la tensión de cortocircuito, no de la inducción del núcleo.",
    ],
    [
      porque(2, "t1r-induccion-baja-flujo", "¿Por qué el flujo no baja también?", [
        ["La tensión inducida tiene que igualar a la de la red."],
        ["Con la misma tensión, frecuencia y espiras, el flujo es el mismo.", r`U = 4{,}44 \cdot f \cdot N \cdot \Phi_{máx}`],
      ], "Si baja la inducción, lo que cambia es la sección."),
    ],
  ),
  pregunta(
    "t1r-toma-2063",
    "tomas-regulacion",
    "Un transformador trifásico de 20000 ± 2,5 % ± 5 %/420 V tiene una caída de tensión a plena carga, $\\cos\\varphi = 0{,}8$ inductivo, igual a un 3 %. Si, con esa carga, se quieren tener 400 V en el secundario con una tensión de alimentación de 20,63 kV, la toma necesaria es",
    ["La nominal", "−5 %", "+2,5 %", "+5 %"],
    3,
    [
      paso("La caída se mide sobre la tensión nominal del secundario. Calculamos la tensión de vacío que hace falta:", r`U_{20} = U_2 + \Delta u \cdot U_{2n} = 400 + 0{,}03 \cdot 420 = 412{,}6\ \text{V}`),
      paso("La relación de transformación tiene que llevar 20,63 kV a 412,6 V. Con el secundario fijo en 420 V, buscamos la tensión del primario de la toma:", r`\frac{U_{1t}}{420} = \frac{20\,630}{412{,}6} \paso{despejamos} U_{1t} = 21\,000\ \text{V}`),
      paso("21 000 V es 20 000 V más un 5 %: la toma +5 %."),
    ],
    [
      "Con la toma nominal quedarían 20 630 · 420/20 000 = 433 V en vacío y unos 421 V en carga.",
      "Con −5 % el secundario subiría aún más: la toma negativa quita espiras al primario.",
      "Con +2,5 % quedarían unos 410 V en carga: falta otro 2,5 %.",
      null,
    ],
    [
      porque(2, "t1r-toma-2063-signo", "¿Por qué hay que poner más espiras en el primario?", [
        ["La red da 20,63 kV, más que la nominal: sin tocar nada el secundario se pasa."],
        ["Más espiras en el primario bajan la tensión del secundario.", r`U_{20} = U_1 \cdot \frac{N_2}{N_1}`],
      ], "Sobra tensión en la red: se suben las espiras del primario."),
    ],
  ),
  pregunta(
    "t1r-zigzag-potencia",
    "grupos-conexion",
    "Cada una de las fases del secundario de un transformador trifásico consta de dos semidevanados, cuya tensión y corriente nominales son 133 V y 217 A. Si se conecta en zigzag, la potencia nominal del transformador será:",
    ["86,6 kVA", "150 kVA", "173 kVA", "75 kVA"],
    1,
    [
      paso("En zigzag, cada fase suma dos semidevanados de columnas distintas, desfasados 60°. La suma vale √3 veces uno:", r`U_{fase} = \sqrt3 \cdot 133 \approx 230\ \text{V} \paso{en estrella} U_{línea} = \sqrt3 \cdot 230 \approx 400\ \text{V}`),
      paso("Por la línea pasa la corriente de los semidevanados, que están en serie:", r`I_{línea} = 217\ \text{A}`),
      paso("La potencia del transformador es la de sus terminales:", r`S = \sqrt3 \cdot U_{línea} \cdot I_{línea} = \sqrt3 \cdot 400 \cdot 217 \approx 150\ \text{kVA}`),
    ],
    [
      "Sería la potencia contando las tensiones de los semidevanados en fase, sin el factor √3 de la suma.",
      null,
      "Es la suma de las potencias de los seis semidevanados. Como se suman desfasados, el zigzag aprovecha menos cobre: solo da 150 kVA.",
      "Es la mitad de 150 kVA: como si solo trabajara un semidevanado por fase.",
    ],
    [
      porque(1, "t1r-zigzag-potencia-suma", "¿Por qué dos semidevanados de 133 V no dan 266 V?", [
        ["Cada semidevanado está en una columna distinta: sus tensiones están desfasadas 60°."],
        ["Dos vectores iguales a 60° suman √3 veces uno, no el doble.", r`|\vec U_a - \vec U_b| = \sqrt3 \cdot 133`],
      ], "Por eso el zigzag necesita un 15 % más de espiras."),
    ],
  ),
  pregunta(
    "t1r-paralelo-550",
    "transformadores-paralelo",
    "Se tienen dos transformadores de iguales tensiones nominales. Uno de ellos es de 150 kVA y tiene una tensión de cortocircuito igual a 4 %. El otro es de 600 kVA y $\\varepsilon_{cc} = 6\\,\\%$. ¿Cuál será la máxima potencia que podrá transformar el conjunto sin que ninguna unidad trabaje sobrecargada?",
    ["550 kVA", "750 kVA", "700 kVA", "600 kVA"],
    0,
    [
      paso("En paralelo los dos tienen la misma caída: el índice de carga por la tensión de cortocircuito es igual en los dos.", r`c_A \cdot \varepsilon_{ccA} = c_B \cdot \varepsilon_{ccB}`),
      paso("El de menor tensión de cortocircuito llega antes a plena carga. Con él al 100 %, el otro queda en:", r`c_A = 1 \paso{igualamos caídas} c_B = \frac{4}{6} \approx 0{,}667`),
      paso("Sumamos lo que da cada uno:", r`S = 1 \cdot 150 + 0{,}667 \cdot 600 = 550\ \text{kVA}`),
    ],
    [
      null,
      "Sería la suma de las potencias nominales: solo se alcanza si los dos tienen la misma tensión de cortocircuito.",
      "Saldría poniendo el de 600 kVA a plena carga, pero entonces el de 150 kVA se sobrecargaría un 50 %.",
      "Es la potencia del grande solo, sin el pequeño.",
    ],
    [
      porque(1, "t1r-paralelo-550-caida", "¿Por qué tienen la misma caída de tensión?", [
        ["Están conectados a la misma red y a la misma carga."],
        ["Sus secundarios están unidos: la tensión de salida es la misma en los dos.", r`\Delta u_A = \Delta u_B`],
      ], "Misma caída: se reparten la carga al revés que su tensión de cortocircuito."),
    ],
  ),
  pregunta(
    "t1r-grano-orientado",
    "flujo-tension-espiras",
    "Dos transformadores son idénticos en todas sus características, pero el núcleo de uno está constituido por chapas laminadas en frío (grano orientado) y el otro, por chapas laminadas en caliente. Si se alimentan de la misma red",
    [
      "Son iguales la corriente de vacío y las pérdidas magnéticas",
      "Las pérdidas magnéticas son menores en el de grano orientado y la corriente de vacío es la misma",
      "La corriente de vacío es menor en el de grano orientado y las pérdidas magnéticas son las mismas",
      "Tanto la corriente de vacío como las pérdidas magnéticas son menores en el de grano orientado",
    ],
    3,
    [
      paso("Con la misma tensión, frecuencia y espiras, el flujo es el mismo en los dos.", r`\Phi_{máx} = \frac{U}{4{,}44 \cdot f \cdot N}`),
      paso("La chapa de grano orientado se imana más fácil en la dirección del laminado: necesita menos corriente para el mismo flujo."),
      paso("Además su ciclo de histéresis es más estrecho: pierde menos energía en cada ciclo. Bajan las dos cosas."),
    ],
    [
      "El flujo es el mismo, pero la chapa no: la de grano orientado necesita menos corriente y pierde menos.",
      "Su mayor permeabilidad también baja la corriente magnetizante.",
      "Su ciclo de histéresis más estrecho también baja las pérdidas.",
      null,
    ],
    [
      porque(2, "t1r-grano-orientado-permeable", "¿Por qué una chapa más permeable pide menos corriente?", [
        ["La corriente magnetizante es la que crea el flujo contra la reluctancia del núcleo.", r`N \cdot I = \Phi \cdot R_m`],
        ["Más permeabilidad es menos reluctancia.", r`R_m = \frac{l}{\mu \cdot S}`],
      ], "Mismo flujo, menos reluctancia: menos corriente."),
    ],
  ),
  pregunta(
    "t1r-banco-cc",
    "circuito-equivalente-ensayos",
    "Al realizar el ensayo de cortocircuito normalizado por el arrollamiento de mayor tensión a un transformador monofásico de 132/20 kV, se obtienen los siguientes resultados: 13,2 kV, 303 A, 250 kW. Los resultados del mismo ensayo realizado a un banco trifásico con conexión Yd por el lado de menor tensión, serán:",
    ["2 kV, 2 kA, 750 kW", "3,5 kV, 2 kA, 750 kW", "3,5 kV, 3,5 kA, 750 kW", "2 kV, 3,5 kA, 750 kW"],
    3,
    [
      paso("La tensión de cortocircuito es el 10 % de la nominal. Por el lado de 20 kV, cada monofásico necesita 2 kV y lleva la corriente nominal de ese lado:", r`\varepsilon_{cc} = \frac{13{,}2}{132} = 10\,\% \paso{lado de 20 kV} U = 2\ \text{kV}; \quad I = 303 \cdot \frac{132}{20} = 2\,000\ \text{A}`),
      paso("El lado de menor tensión está en triángulo: la tensión de línea es la de cada bobina y la corriente de línea, √3 veces la de bobina.", r`U_{línea} = 2\ \text{kV}; \quad I_{línea} = \sqrt3 \cdot 2\,000 \approx 3{,}5\ \text{kA}`),
      paso("La potencia es la de los tres monofásicos:", r`P = 3 \cdot 250 = 750\ \text{kW}`),
    ],
    [
      "La corriente de 2 kA es la de cada bobina; por la línea del triángulo pasa √3 veces más.",
      "En triángulo la tensión de línea es la de bobina: 2 kV, no 3,5 kV.",
      "En triángulo la tensión de línea es la de bobina: 2 kV, no 3,5 kV.",
      null,
    ],
    [
      porque(1, "t1r-banco-cc-corriente", "¿Por qué la corriente sube a 2000 A?", [
        ["El ensayo normalizado se hace con la corriente nominal del lado por el que se mide."],
        ["La corriente nominal es inversa a la tensión: de 132 a 20 kV se multiplica por 6,6.", r`I_{20} = I_{132} \cdot \frac{132}{20}`],
      ], "Misma potencia, menos tensión: más corriente."),
    ],
  ),
  pregunta(
    "t1r-tomas-espiras",
    "tomas-regulacion",
    "Si en un transformador con tomas de regulación en el primario se aumenta el número de espiras de dicho devanado y no se modifica la tensión de alimentación, sucederá que",
    [
      "se mantendrá constante la inducción en el núcleo y que aumentará la tensión secundaria",
      "se incrementará la inducción en el núcleo y por lo tanto aumentará la tensión secundaria",
      "se reducirá la inducción en el núcleo y por lo tanto se reducirá la tensión secundaria",
      "se reducirá la inducción en el núcleo y por lo tanto aumentará la tensión secundaria",
    ],
    2,
    [
      paso("Con la misma tensión y más espiras en el primario, el flujo baja:", r`\Phi_{máx} = \frac{U_1}{4{,}44 \cdot f \cdot N_1} \paso{N_1 mayor} \Phi_{máx} \text{ menor}`),
      paso("El secundario no ha cambiado de espiras: con menos flujo induce menos tensión.", r`U_{20} = 4{,}44 \cdot f \cdot N_2 \cdot \Phi_{máx}`),
    ],
    [
      "La inducción cambia: con más espiras en el primario, el flujo baja.",
      "Con más espiras el flujo baja, no sube.",
      null,
      "Con menos flujo y las mismas espiras en el secundario, su tensión baja.",
    ],
    [
      porque(2, "t1r-tomas-espiras-relacion", "¿No es más fácil verlo con la relación de transformación?", [
        ["La tensión de vacío del secundario es la del primario por la relación de espiras.", r`U_{20} = U_1 \cdot \frac{N_2}{N_1}`],
        ["Más espiras en el primario es una relación mayor: menos tensión."],
      ], "Las dos lecturas dicen lo mismo: el secundario baja."),
    ],
  ),
  pregunta(
    "t1r-capacitiva-cuando",
    "caida-tension-ferranti",
    "Si se carga un transformador con una carga capacitiva, la tensión en bornes será…",
    [
      "… siempre mayor que la de vacío",
      "… mayor que la de vacío si la corriente capacitiva es lo suficientemente elevada",
      "… mayor que la de vacío si la corriente es lo suficientemente pequeña",
      "… mayor que la de vacío si el factor de potencia es suficientemente capacitivo",
    ],
    3,
    [
      paso("La caída de Kapp tiene una parte de la resistencia y otra de la reactancia. Con carga capacitiva el seno es negativo:", r`\Delta u = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi - \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`),
      paso("La caída es negativa, y la tensión sube, solo si la parte de la reactancia gana a la de la resistencia:", r`\varepsilon_{Xcc} \cdot \operatorname{sen}\varphi > \varepsilon_{Rcc} \cdot \cos\varphi \paso{despejamos} \operatorname{tg}\varphi > \frac{\varepsilon_{Rcc}}{\varepsilon_{Xcc}}`),
      paso("Eso depende del ángulo, no de la corriente: el índice de carga multiplica a todo y no cambia el signo."),
    ],
    [
      "Con un factor de potencia capacitivo muy cercano a 1, pesa más la resistencia y la tensión baja.",
      "La corriente multiplica a toda la caída: cambia su tamaño, no su signo.",
      "La corriente multiplica a toda la caída: cambia su tamaño, no su signo.",
      null,
    ],
    [
      porque(3, "t1r-capacitiva-cuando-signo", "¿Por qué la corriente no decide si sube o baja?", [
        ["El índice de carga multiplica a los dos términos."],
        ["El signo lo da el paréntesis, que solo depende del ángulo.", r`\Delta u = c \cdot (\dots)`],
      ], "La corriente decide cuánto; el factor de potencia decide hacia dónde."),
    ],
  ),
  pregunta(
    "t1r-ambiente-40",
    "calentamiento",
    "Si una máquina eléctrica va a funcionar con temperaturas ambientes superiores a la normalizada (40 °C)",
    [
      "Está prohibido dicho funcionamiento",
      "Ha de ser alimentada, necesariamente, a una tensión inferior a la nominal para que no se caliente",
      "No podrá alcanzar la corriente nominal si no se admite el sobrecalentamiento de sus devanados",
      "Aumentará el valor total de sus pérdidas",
    ],
    2,
    [
      paso("El aislamiento soporta una temperatura máxima. La placa supone un ambiente de 40 °C: el resto es el calentamiento admisible.", r`\theta_{máx} = \theta_{amb} + \Delta\theta`),
      paso("Con más ambiente queda menos calentamiento admisible: hay que generar menos pérdidas en el cobre, que dependen de la corriente.", r`P_{cu} = R \cdot I^2 \paso{menos margen} I < I_n`),
    ],
    [
      "Se puede funcionar; solo hay que bajar la carga.",
      "Lo que calienta es la corriente; la tensión puede seguir siendo la nominal.",
      null,
      "Las pérdidas dependen de la carga y de la tensión, no del ambiente. Lo que cambia es el margen de temperatura.",
    ],
    [
      porque(2, "t1r-ambiente-40-corriente", "¿Por qué se reduce la corriente y no la tensión?", [
        ["Las pérdidas en el cobre crecen con el cuadrado de la corriente y son las que más calientan en carga."],
        ["Las del hierro dependen de la tensión, y con tensión nominal ya están en su valor de placa."],
      ], "Se baja la corriente, es decir, la potencia."),
    ],
  ),
  pregunta(
    "t1r-caida-sin-datos",
    "caida-tension-ferranti",
    "Sean dos transformadores A y B, de la misma potencia nominal, pero con las pérdidas en el ensayo de cortocircuito mayores en el A que en el B. ¿Cuál de los dos presentará una mayor caída de tensión relativa si ambos consumen la misma corriente?",
    ["El A", "El B", "Ambos tienen igual caída de tensión", "No hay datos suficientes"],
    3,
    [
      paso("La caída tiene una parte de la resistencia y otra de la reactancia:", r`\Delta u = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`),
      paso("Las pérdidas en cortocircuito solo dan la parte resistiva: A tiene más ε_Rcc. Pero no sabemos su ε_Xcc ni el factor de potencia de la carga."),
    ],
    [
      "Más pérdidas solo dicen que su parte resistiva es mayor; la reactiva puede ser menor.",
      "Tampoco: sin la parte reactiva de cada uno no se puede comparar.",
      "Con resistencias distintas solo serían iguales por casualidad.",
      null,
    ],
    [
      porque(2, "t1r-caida-sin-datos-reactiva", "¿Por qué no basta con la resistencia?", [
        ["Con carga inductiva, la parte de la reactancia suele pesar más que la de la resistencia."],
        ["Si B tiene mucha más ε_Xcc, puede caer más aunque pierda menos.", r`\varepsilon_{Xcc} \cdot \operatorname{sen}\varphi`],
      ], "Hace falta la tensión de cortocircuito completa y la carga."),
    ],
  ),
  pregunta(
    "t1r-mitad-potencia-caida",
    "caida-tension-ferranti",
    "Sean dos transformadores, A y B, el A con la mitad de potencia nominal que el B, y los dos con la misma tensión relativa de cortocircuito. Si ambos consumen la misma corriente, ¿cuál tendrá una mayor caída de tensión relativa?",
    ["El A", "El B", "Ambos tienen igual caída de tensión", "No hay datos suficientes"],
    0,
    [
      paso("La caída relativa es proporcional al índice de carga:", r`\Delta u = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`),
      paso("Con la misma corriente, A, de la mitad de potencia, trabaja con el doble de índice de carga:", r`c_A = \frac{I}{I_{nA}} = \frac{I}{I_{nB}/2} = 2 \cdot c_B`),
      paso("Con la misma tensión de cortocircuito, A cae el doble."),
    ],
    [
      null,
      "B trabaja con la mitad de índice de carga: cae menos.",
      "La misma corriente es distinto índice de carga, porque sus corrientes nominales son distintas.",
      "Basta: tienen la misma tensión de cortocircuito y A carga el doble.",
    ],
    [
      porque(2, "t1r-mitad-potencia-caida-indice", "¿Por qué la corriente nominal de A es la mitad?", [
        ["Tienen las mismas tensiones: la corriente nominal es proporcional a la potencia.", r`I_n = \frac{S_n}{\sqrt3 \cdot U_n}`],
        ["La mitad de potencia es la mitad de corriente nominal."],
      ], "Misma corriente, doble índice de carga para A."),
    ],
  ),
  pregunta(
    "t1r-cc-por-secundario",
    "circuito-equivalente-ensayos",
    "Un transformador trifásico de 20000/400 V, 160 kVA, rendimiento 97 % y tensión relativa de cortocircuito del 4 %, ¿a qué tensión se ha alimentado por su secundario si al cortocircuitar el primario la corriente en este ha sido la nominal?",
    ["$400/\\sqrt3$ V", "400 V", "$16/\\sqrt3$ V", "16 V"],
    3,
    [
      paso("Para que circule la corriente nominal con un lado en cortocircuito hace falta la tensión de cortocircuito, sea cual sea el lado por el que se alimente:", r`U = \varepsilon_{cc} \cdot U_n`),
      paso("Por el lado de 400 V es el 4 % de su tensión de línea:", r`U = 0{,}04 \cdot 400 = 16\ \text{V}`),
    ],
    [
      "Con 400/√3 V en cortocircuito circularían 14 veces la nominal.",
      "Sería la tensión nominal: en cortocircuito daría 25 veces la corriente nominal.",
      "Es la tensión de fase; los 4 % se dan sobre la tensión de línea, 400 V.",
      null,
    ],
    [
      porque(1, "t1r-cc-por-secundario-lado", "¿Por qué da igual el lado?", [
        ["La tensión de cortocircuito en por ciento es la misma vista desde los dos lados."],
        ["Solo cambia la tensión de referencia: 20 000 V por un lado, 400 V por el otro.", r`0{,}04 \cdot 20\,000 = 800\ \text{V}; \quad 0{,}04 \cdot 400 = 16\ \text{V}`],
      ], "El rendimiento es un dato que sobra."),
    ],
  ),
  pregunta(
    "t1r-saturacion-permeabilidad",
    "flujo-tension-espiras",
    "Cuando la chapa magnética se satura sucede que",
    [
      "la permeabilidad se reduce y la corriente de excitación aumenta más rápido que la tensión",
      "la permeabilidad aumenta y la corriente de excitación aumenta más rápido que la tensión",
      "la permeabilidad se reduce y la corriente de excitación aumenta más despacio que la tensión",
      "la permeabilidad aumenta y la corriente de excitación aumenta más despacio que la tensión",
    ],
    0,
    [
      paso("Pasado el codo, la inducción apenas sube aunque crezca mucho el campo: la permeabilidad, su cociente, baja.", r`\mu = \frac{B}{H} \paso{codo} \mu \text{ baja}`),
      paso("La tensión fija el flujo. Para un poco más de flujo hace falta mucho más campo, es decir, mucha más corriente.", r`N \cdot I = H \cdot l`),
    ],
    [
      null,
      "En saturación la permeabilidad baja: la chapa se imana cada vez peor.",
      "Con menos permeabilidad la corriente crece más deprisa que la tensión, no más despacio.",
      "Las dos partes están al revés de lo que pasa en saturación.",
    ],
    [
      porque(2, "t1r-saturacion-permeabilidad-codo", "¿Por qué la corriente se dispara?", [
        ["Por encima del codo, cada tesla más cuesta mucho más campo."],
        ["La corriente es proporcional al campo, así que crece mucho más que la tensión.", r`I = \frac{H \cdot l}{N}`],
      ], "Por eso los transformadores no se diseñan dentro de la saturación."),
    ],
  ),
  pregunta(
    "t1r-conexiones-posibles",
    "grupos-conexion",
    "Indíquense las conexiones que es posible realizar en un transformador",
    ["Dy7", "Yz0", "Yy11", "Todas son posibles"],
    0,
    [
      paso("Si los dos lados tienen el mismo tipo de conexión en cuanto a estrella o triángulo, las tensiones de línea solo pueden desfasarse 0°, 120° o 240°: índice par."),
      paso("Si uno es estrella o zigzag y el otro triángulo, o estrella y zigzag, aparece un desfase de 30°: índice impar."),
      paso("Dy7 tiene índice impar con conexiones distintas: es posible. Yz0 e Yy11 no lo son."),
    ],
    [
      null,
      "Estrella y zigzag dan índices impares, como 1, 5, 7 u 11.",
      "Estrella y estrella solo dan índices pares, como 0, 4, 6 u 8.",
      "Yz0 e Yy11 no son posibles: no cumplen la regla del índice par o impar.",
    ],
    [
      porque(2, "t1r-conexiones-posibles-30", "¿De dónde salen esos 30° de más?", [
        ["En estrella la tensión de línea va 30° adelantada respecto a la de su fase."],
        ["En triángulo la tensión de línea es la de bobina, sin ese desfase: al mezclarlos aparecen 30°."],
      ], "Distinta conexión, índice impar; misma conexión, índice par."),
    ],
  ),
  pregunta(
    "t1r-autotrafo-corriente",
    "grupos-conexion",
    "Un transformador monofásico de 50 kVA, 2200/220 V, se conecta como autotransformador con $U_{1n} = 2200$ V y polaridad aditiva. ¿Cuál es la corriente nominal del primario?",
    ["13,1 A", "250 A", "11,9 A", "227,3 A"],
    1,
    [
      paso("Con polaridad aditiva las dos bobinas se suman en el secundario:", r`U_2 = 2\,200 + 220 = 2\,420\ \text{V}`),
      paso("Por el secundario pasa la corriente nominal de la bobina de 220 V, que está en serie:", r`I_2 = \frac{50\,000}{220} \approx 227{,}3\ \text{A} \paso{potencia} S = 2\,420 \cdot 227{,}3 = 550\ \text{kVA}`),
      paso("Por el primario, a 2200 V, entra esa misma potencia:", r`I_1 = \frac{550\,000}{2\,200} = 250\ \text{A}`),
    ],
    [
      "Sería 50 kVA entre 2200 V con algo de más: no cuenta la potencia que pasa directamente.",
      null,
      "Saldría con la potencia del transformador sin conectar como autotransformador.",
      "Es la corriente del secundario, la de la bobina de 220 V.",
    ],
    [
      porque(2, "t1r-autotrafo-corriente-550", "¿Cómo puede dar 550 kVA un transformador de 50 kVA?", [
        ["Solo 50 kVA pasan por el núcleo: el resto va directamente por conducción, porque primario y secundario están unidos."],
        ["La potencia que pasa crece cuanto más se parecen las dos tensiones.", r`S_{auto} = S_n \cdot \frac{U_2}{U_2 - U_1} = 50 \cdot \frac{2\,420}{220}`],
      ], "Por eso el autotransformador es tan económico."),
    ],
  ),
  pregunta(
    "t1r-fdp-reduce-caida",
    "caida-tension-ferranti",
    "¿Qué diferencia hay en la tensión de salida de un transformador que alimenta una carga inductiva, si el factor de potencia se reduce, conservándose la carga?",
    [
      "Ninguna: la tensión se mantiene constante y es igual para ambos factores de potencia ya que la corriente no varía",
      "La tensión a la salida es menor",
      "La tensión a la salida es mayor",
      "Depende del valor de la corriente",
    ],
    1,
    [
      paso("Con la misma corriente, la caída depende del ángulo:", r`\Delta u = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`),
      paso("En un transformador ε_Xcc es mucho mayor que ε_Rcc. Al bajar el factor de potencia crece el seno, que multiplica a la parte grande: la caída aumenta."),
    ],
    [
      "La caída depende del ángulo de la corriente, no solo de su valor.",
      null,
      "Con carga inductiva, más ángulo es más caída: la tensión baja.",
      "Con la carga fija, lo que decide es el ángulo.",
    ],
    [
      porque(2, "t1r-fdp-reduce-caida-maximo", "¿Siempre aumenta la caída al bajar el factor de potencia?", [
        ["La caída es máxima cuando el ángulo de la carga iguala al del triángulo de cortocircuito.", r`\operatorname{tg}\varphi = \frac{\varepsilon_{Xcc}}{\varepsilon_{Rcc}}`],
        ["Ese ángulo es muy grande, de unos 80°: en las cargas normales, más ángulo es más caída."],
      ], "En la práctica, sí."),
    ],
  ),
  pregunta(
    "t1r-rfe-primario",
    "circuito-equivalente-ensayos",
    "Los resultados de un ensayo de vacío de un transformador monofásico de 20 kVA, 2000/200 V, son (200 V; 4 A; 120 W). ¿Cuál es el valor de la resistencia de pérdidas en el hierro vista desde el lado primario?",
    ["3,33 Ω", "3,33 kΩ", "7,5 Ω", "33,3 kΩ"],
    3,
    [
      paso("El ensayo se hizo por el lado de 200 V. La resistencia del hierro consume toda la potencia a esa tensión:", r`R_{Fe2} = \frac{U^2}{P_0} = \frac{200^2}{120} \approx 333\ \Omega`),
      paso("Para verla desde el primario la multiplicamos por la relación al cuadrado:", r`R_{Fe1} = 333 \cdot \left(\frac{2\,000}{200}\right)^2 \approx 33{,}3\ \text{k}\Omega`),
    ],
    [
      "Saldría dividiendo por la relación al cuadrado en vez de multiplicar.",
      "Sale multiplicando por la relación de transformación, no por su cuadrado.",
      "Sale con la corriente, pero la resistencia del hierro solo se lleva la parte activa.",
      null,
    ],
    [
      porque(2, "t1r-rfe-primario-cuadrado", "¿Por qué se multiplica por la relación al cuadrado?", [
        ["Al pasar al primario, la tensión se multiplica por la relación y la corriente se divide."],
        ["Una impedancia es tensión entre corriente: se multiplica dos veces.", r`Z_1 = \frac{r_t \cdot U_2}{I_2 / r_t} = r_t^2 \cdot Z_2`],
      ], "Del lado de alta, las impedancias son mayores."),
    ],
  ),
  pregunta(
    "t1r-ensayos-nominales",
    "circuito-equivalente-ensayos",
    "Con respecto a los resultados de unos ensayos de vacío y cortocircuito nominales de un transformador, se cumple",
    [
      "que alimentando el transformador en vacío con tensiones mucho mayores, la reactancia magnetizante podría ser mayor que la del ensayo",
      "que durante un cortocircuito a tensión nominal las pérdidas eléctricas serían superiores a las del ensayo",
      "que cuando se reduce la tensión en el ensayo de cortocircuito a la mitad de la necesaria en el ensayo nominal, el factor de potencia del transformador es aproximadamente el doble",
      "Todas las anteriores son ciertas",
    ],
    1,
    [
      paso("En el ensayo nominal de cortocircuito circula la corriente nominal. En un cortocircuito a tensión nominal circula la nominal entre ε_cc, mucho más:", r`I_{cc} = \frac{I_n}{\varepsilon_{cc}}`),
      paso("Las pérdidas en el cobre van con el cuadrado de la corriente: son muchísimo mayores que en el ensayo.", r`P = P_{cc} \cdot \left(\frac{1}{\varepsilon_{cc}}\right)^2`),
    ],
    [
      "Con más tensión el núcleo se satura y la reactancia magnetizante baja, no sube.",
      null,
      "El factor de potencia de cortocircuito depende de R_cc y X_cc, no de la tensión: no cambia.",
      "La primera y la tercera son falsas.",
    ],
    [
      porque(2, "t1r-ensayos-nominales-cuantas", "¿Cuánto mayores serían?", [
        ["Con un 5 % de tensión de cortocircuito, la corriente sería 20 veces la nominal."],
        ["Las pérdidas, 400 veces las del ensayo.", r`\left(\frac{1}{0{,}05}\right)^2 = 400`],
      ], "Por eso un cortocircuito hay que despejarlo enseguida."),
    ],
  ),
  pregunta(
    "t1r-refrigeracion-coeficiente",
    "calentamiento",
    "El coeficiente global de transferencia térmica de un transformador de potencia con refrigeración forzada es el doble que con refrigeración natural. Con esta última refrigeración, las pérdidas magnéticas nominales son la cuarta parte de las correspondientes eléctricas. ¿Qué relación habrá entre las potencias asignadas con refrigeración forzada y natural?",
    ["2,25", "2", "1,5", "1"],
    2,
    [
      paso("Con la misma temperatura, si el coeficiente se duplica se pueden evacuar el doble de pérdidas. Con natural son P_0 más 4 · P_0:", r`P_{nat} = P_0 + 4 \cdot P_0 = 5 \cdot P_0 \paso{el doble} P_{forz} = 10 \cdot P_0`),
      paso("Las magnéticas no cambian; las eléctricas crecen con el cuadrado del índice de carga:", r`P_0 + c^2 \cdot 4 \cdot P_0 = 10 \cdot P_0 \paso{despejamos} c^2 = 2{,}25`),
      paso("La potencia crece con el índice de carga, no con su cuadrado:", r`c = \sqrt{2{,}25} = 1{,}5`),
    ],
    [
      "Es la relación de las pérdidas en el cobre; la de potencias es su raíz.",
      "Sería si todas las pérdidas crecieran con el cuadrado de la carga, o si no hubiera pérdidas en el hierro.",
      null,
      "La refrigeración forzada sí permite más potencia.",
    ],
    [
      porque(2, "t1r-refrigeracion-coeficiente-fijas", "¿Por qué las magnéticas no se duplican también?", [
        ["Las pérdidas en el hierro dependen de la tensión y la frecuencia, que no cambian."],
        ["Toda la capacidad extra de evacuar calor se la quedan las del cobre.", r`4 \cdot c^2 = 10 - 1`],
      ], "Por eso la potencia crece menos que el doble."),
    ],
  ),
  pregunta(
    "t1r-ecc-130",
    "valores-por-unidad",
    "A un transformador trifásico con tensión relativa de cortocircuito igual al 6,0 %, con tensión nominal 20/0,4 kV y potencia nominal 110 kVA, se le incrementa su potencia nominal a 130 kVA como consecuencia de las mejoras realizadas en su refrigeración. ¿Cuál es la tensión relativa de cortocircuito resultante?",
    ["7,1 %", "5,1 %", "6,0 %", "Ninguna de las anteriores es cierta"],
    0,
    [
      paso("La impedancia de cortocircuito en ohmios no cambia: los devanados son los mismos."),
      paso("La tensión de cortocircuito es la caída en esa impedancia con la corriente nominal, que ahora es mayor:", r`\varepsilon_{cc} = \frac{Z_{cc} \cdot I_n}{U_n} \paso{I_n por 130/110} \varepsilon_{cc}' = 6 \cdot \frac{130}{110} \approx 7{,}1\,\%`),
    ],
    [
      null,
      "Sería dividir por 130/110: la corriente nominal sube, no baja.",
      "Con la misma impedancia y más corriente nominal, la caída nominal crece.",
      "Sí lo es: 7,1 %.",
    ],
    [
      porque(2, "t1r-ecc-130-base", "¿Por qué cambia si el transformador es el mismo?", [
        ["El por unidad depende de la base. Al cambiar la potencia nominal cambia la base."],
        ["La impedancia en por unidad es proporcional a la potencia base.", r`z = Z \cdot \frac{S_b}{U_b^2}`],
      ], "Mismos ohmios, más potencia base: más por ciento."),
    ],
  ),
  pregunta(
    "t1r-dy1-desfase",
    "grupos-conexion",
    "En un transformador Dy1 alimentando una carga con factor de potencia 0,866, ¿cuál es el ángulo de desfase de la corriente con respecto a la tensión del primario?",
    ["60°", "0°", "30°", "Ninguna de las anteriores es cierta"],
    0,
    [
      paso("El índice 1 dice que la tensión del secundario va 30° retrasada respecto a la del primario.", r`1 \cdot 30^\circ = 30^\circ`),
      paso("Con factor de potencia 0,866 inductivo, la corriente va otros 30° retrasada respecto a la tensión del secundario:", r`\varphi = \arccos 0{,}866 = 30^\circ`),
      paso("Se suman los dos retrasos:", r`30^\circ + 30^\circ = 60^\circ`),
    ],
    [
      null,
      "Saldría si la carga fuera capacitiva y los 30° se compensaran con los del grupo.",
      "Es solo uno de los dos desfases, el del grupo o el de la carga.",
      "Sí: 60°, con la carga inductiva.",
    ],
    [
      porque(1, "t1r-dy1-desfase-reloj", "¿Cómo se lee el índice horario?", [
        ["Cada hora del reloj son 30°."],
        ["El índice dice cuántas horas va retrasada la tensión de baja respecto a la de alta.", r`\text{Dy1}: 1 \cdot 30^\circ`],
      ], "Dy1: la de baja va 30° por detrás."),
    ],
  ),
  pregunta(
    "t1r-alimentar-secundario",
    "caida-tension-ferranti",
    "Un transformador de tensión nominal 20000/400 V, alimentado a su tensión nominal por el primario, tiene una tensión en el secundario igual a 390 V. Para el mismo índice de carga, ¿cuál será la tensión del primario si se alimenta por el secundario a su tensión nominal?",
    ["19500 V", "19990 V", "20000 V", "20010 V"],
    0,
    [
      paso("Alimentado por el primario, la caída es del 2,5 %:", r`\Delta u = \frac{400 - 390}{400} = 2{,}5\,\%`),
      paso("Con el mismo índice de carga y la misma carga, la caída en por ciento es la misma, aunque se alimente por el otro lado. Ahora cae sobre los 20 000 V:", r`U_1 = 20\,000 \cdot (1 - 0{,}025) = 19\,500\ \text{V}`),
    ],
    [
      null,
      "Saldría con una caída de solo 10 V sobre 20 000 V, sin pasar la caída a por ciento.",
      "Con carga hay caída: no puede quedar la nominal.",
      "Con carga la tensión baja, no sube.",
    ],
    [
      porque(2, "t1r-alimentar-secundario-simetria", "¿Por qué la caída es la misma alimentando por el otro lado?", [
        ["En por unidad, el circuito equivalente del transformador es el mismo visto desde los dos lados."],
        ["Con la misma corriente en por unidad, cae el mismo por ciento.", r`\Delta u = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`],
      ], "El 2,5 % se aplica ahora a los 20 000 V."),
    ],
  ),
  pregunta(
    "t1r-rendimiento-fdp",
    "rendimiento",
    "¿Para qué factor de potencia el rendimiento es máximo a plena carga?",
    ["0,8 inductivo", "1,0", "0,8 capacitivo", "No es posible determinarlo"],
    1,
    [
      paso("A plena carga las pérdidas son las mismas sea cual sea el factor de potencia: las del hierro y las del cobre con la corriente nominal.", r`P_p = P_0 + P_{cc}`),
      paso("La potencia entregada es máxima con factor de potencia 1:", r`\eta = \frac{S_n \cdot \cos\varphi}{S_n \cdot \cos\varphi + P_p} \paso{cos = 1} \eta \text{ máximo}`),
    ],
    [
      "Con 0,8 se entrega menos activa con las mismas pérdidas.",
      null,
      "Con 0,8 capacitivo pasa lo mismo que con inductivo: menos activa, mismas pérdidas.",
      "Sí se puede: las pérdidas no dependen del factor de potencia.",
    ],
    [
      porque(1, "t1r-rendimiento-fdp-perdidas", "¿Por qué las pérdidas no dependen del factor de potencia?", [
        ["Las del hierro dependen de la tensión; las del cobre, del valor de la corriente."],
        ["A plena carga la corriente es la nominal, tenga el ángulo que tenga.", r`P_{cu} = 3 \cdot R \cdot I^2`],
      ], "El ángulo cambia la activa útil, no las pérdidas."),
    ],
  ),
  pregunta(
    "t1r-reluctancia",
    "flujo-tension-espiras",
    "Un camino magnético en un núcleo con una reluctancia elevada implica que",
    ["la permeabilidad del material es baja", "el flujo inducido para una determinada tensión es mayor que con una reluctancia baja", "que la sección del núcleo es grande", "ninguna de las anteriores es cierta"],
    0,
    [
      paso("La reluctancia crece con la longitud y baja con la permeabilidad y la sección:", r`R_m = \frac{l}{\mu \cdot S}`),
      paso("Una reluctancia elevada puede venir de una permeabilidad baja; las otras opciones van al revés."),
    ],
    [
      null,
      "El flujo lo fija la tensión, no la reluctancia.",
      "Una sección grande baja la reluctancia.",
      "La primera es cierta.",
    ],
    [
      porque(2, "t1r-reluctancia-flujo", "¿Qué cambia entonces con la reluctancia?", [
        ["El flujo sigue fijado por la tensión."],
        ["Lo que cambia es la corriente que hace falta para crearlo.", r`N \cdot I = \Phi \cdot R_m`],
      ], "Más reluctancia, más corriente magnetizante."),
    ],
  ),
  pregunta(
    "t1r-fmm-dispersion",
    "circuito-equivalente-ensayos",
    "En un transformador con devanados concéntricos, la fuerza magnetomotriz que crea el flujo de dispersión",
    [
      "es máxima en el espacio entre las bobinas, y depende de la corriente de carga",
      "es máxima en el exterior de las bobinas, y depende de la corriente de carga",
      "es máxima en el espacio entre las bobinas, y depende de la corriente de vacío",
      "es máxima en el exterior de las bobinas, y depende de la corriente de vacío",
    ],
    0,
    [
      paso("Primario y secundario llevan corrientes opuestas. Dentro de la bobina interior la fuerza magnetomotriz crece; en el hueco entre las dos vale la de una bobina entera; dentro de la exterior baja a cero."),
      paso("Es máxima en el hueco y vale las espiras por la corriente de carga:", r`F_{máx} = N_1 \cdot I_1 \approx N_2 \cdot I_2`),
    ],
    [
      null,
      "Por fuera las dos bobinas se compensan: la fuerza magnetomotriz es casi nula.",
      "Con corrientes opuestas, lo que queda en el hueco es la de carga, no la de vacío.",
      "Por fuera se compensan, y la que importa es la de carga.",
    ],
    [
      porque(2, "t1r-fmm-dispersion-carga", "¿Por qué depende de la carga y no del vacío?", [
        ["La corriente de vacío crea el flujo común, que va por el núcleo."],
        ["La dispersión la crean las corrientes de carga, que son las que se oponen entre las dos bobinas.", r`X_{cc} = k \cdot N^2`],
      ], "Por eso la caída en la reactancia de dispersión crece con la carga."),
    ],
  ),
  pregunta(
    "t1r-paralelo-misma-ecc",
    "transformadores-paralelo",
    "Si se conectan en paralelo dos transformadores de distinta potencia",
    [
      "es mejor que el más pequeño tenga mayor tensión relativa de cortocircuito",
      "es mejor que el más grande tenga mayor tensión relativa de cortocircuito",
      "es mejor que los dos tengan la misma tensión relativa de cortocircuito",
      "la tensión relativa de cortocircuito no influye para nada",
    ],
    2,
    [
      paso("En paralelo se igualan las caídas: el índice de carga es inverso a la tensión de cortocircuito.", r`c_A \cdot \varepsilon_{ccA} = c_B \cdot \varepsilon_{ccB}`),
      paso("Con la misma tensión de cortocircuito los dos van al mismo índice de carga: llegan a la vez a plena carga y se aprovechan los dos enteros."),
    ],
    [
      "Así el pequeño iría menos cargado: el conjunto no llegaría a la suma de potencias.",
      "Así el grande iría menos cargado y se desaprovecharía la mayor parte.",
      null,
      "Influye en cómo se reparten la carga.",
    ],
    [
      porque(2, "t1r-paralelo-misma-ecc-suma", "¿Qué se gana si llegan a la vez?", [
        ["Si uno llega antes a plena carga, el otro se queda con margen sin usar."],
        ["Con el mismo índice, la potencia máxima es la suma de las dos.", r`S_{máx} = S_A + S_B`],
      ], "Se aprovechan los dos enteros."),
    ],
  ),
  pregunta(
    "t1r-60hz-fdp",
    "flujo-tension-espiras",
    "Si un transformador de 132/66 kV, 50 Hz, se conecta a una red de 132 kV, 60 Hz, sin carga en su secundario, en comparación con la alimentación a 132 kV, 50 Hz",
    ["Mejora su factor de potencia", "Consume más potencia reactiva", "Tiene un 20 % más de pérdidas en el cobre", "Induce una tensión mayor en el secundario, comparado con la tensión inducida conectado a 50 Hz"],
    0,
    [
      paso("Con la misma tensión y más frecuencia, el flujo baja:", r`\frac{\Phi_{60}}{\Phi_{50}} = \frac{50}{60} \approx 0{,}83`),
      paso("Al bajar el flujo el núcleo se aleja del codo: la corriente magnetizante baja mucho y la reactiva con ella. Las pérdidas en el hierro bajan menos."),
      paso("Con menos reactiva y una activa parecida, el factor de potencia de vacío mejora.", r`\cos\varphi_0 = \frac{P_0}{\sqrt{P_0^2 + Q_0^2}}`),
    ],
    [
      null,
      "Con menos flujo consume menos reactiva.",
      "En vacío casi no hay pérdidas en el cobre, y no dependen de la frecuencia.",
      "La tensión del secundario sigue la del primario: 66 kV igual.",
    ],
    [
      porque(2, "t1r-60hz-fdp-codo", "¿Por qué la corriente magnetizante baja más que el flujo?", [
        ["El transformador trabaja cerca del codo de saturación."],
        ["Allí, un poco menos de flujo ahorra mucha corriente.", r`\mu \text{ sube al alejarse del codo}`],
      ], "Baja el flujo un 17 % y la corriente bastante más."),
    ],
  ),
  pregunta(
    "t1r-banco-1-1",
    "grupos-conexion",
    "Un banco trifásico compuesto por transformadores monofásicos de relación de transformación 1:1, cumplirá que:",
    ["Es un transformador elevador de tensión en conexión Dy", "Es un transformador reductor de tensión en conexión Dy", "Es un transformador de relación de transformación 1:1 en conexión Dy", "No se puede afirmar que sea completamente cierta ninguna de las anteriores"],
    0,
    [
      paso("En el triángulo, cada bobina tiene la tensión de línea. Con relación 1:1, cada bobina de la estrella tiene esa misma tensión:", r`U_{fase,y} = U_{línea,D}`),
      paso("En estrella, la tensión de línea es √3 veces la de fase: el banco eleva √3 veces.", r`U_{línea,y} = \sqrt3 \cdot U_{línea,D}`),
    ],
    [
      null,
      "La estrella multiplica por √3: eleva, no reduce.",
      "La relación 1:1 es la de cada monofásico. La del banco, entre tensiones de línea, es 1:√3.",
      "La primera es cierta.",
    ],
    [
      porque(2, "t1r-banco-1-1-raiz", "¿Por qué la tensión de línea de la estrella es √3 veces la de fase?", [
        ["La tensión entre dos líneas es la diferencia de dos tensiones de fase desfasadas 120°."],
        ["Esa diferencia vale √3 veces una de ellas.", r`|\vec U_a - \vec U_b| = \sqrt3 \cdot U_f`],
      ], "Por eso el Dy con monofásicos 1:1 eleva."),
    ],
  ),
  pregunta(
    "t1r-icc-menos-potencia",
    "circuito-equivalente-ensayos",
    "Si se comparan los resultados del ensayo de cortocircuito nominal de dos transformadores con tensiones y potencias nominales iguales, y con relación entre impedancias de cortocircuito $X_{cc}/R_{cc}$ igual, ¿cuál tendrá una corriente de cortocircuito mayor?",
    [
      "Aquel que muestre un consumo mayor de corriente",
      "El que en el ensayo consuma más potencia",
      "Aquel que en el ensayo de cortocircuito nominal consuma menos corriente",
      "El que durante el ensayo consuma menos potencia",
    ],
    3,
    [
      paso("En el ensayo nominal los dos consumen su corriente nominal, que es la misma: la corriente no los distingue."),
      paso("La potencia mide la resistencia de cortocircuito. Con la misma relación X_cc/R_cc, menos R_cc es menos Z_cc:", r`P_{cc} = 3 \cdot R_{cc} \cdot I_n^2; \quad Z_{cc} = R_{cc} \cdot \sqrt{1 + (X_{cc}/R_{cc})^2}`),
      paso("Con menos impedancia, más corriente de cortocircuito.", r`I_{cc} = \frac{U_n}{\sqrt3 \cdot Z_{cc}}`),
    ],
    [
      "En el ensayo nominal los dos consumen la misma corriente, la nominal.",
      "Más potencia es más resistencia y, con la misma relación, más impedancia: menos corriente.",
      "Los dos consumen la misma corriente en el ensayo nominal.",
      null,
    ],
    [
      porque(2, "t1r-icc-menos-potencia-relacion", "¿Para qué sirve que la relación X_cc/R_cc sea igual?", [
        ["Así la resistencia y la reactancia van en proporción."],
        ["Con eso, conocer la resistencia basta para comparar la impedancia completa.", r`Z_{cc} = k \cdot R_{cc}`],
      ], "Menos potencia en el ensayo, menos impedancia."),
    ],
  ),
  pregunta(
    "t1r-estrella-triangulo-perdidas",
    "trifasicos-cortocircuito",
    "Entregando la misma potencia a una carga, ¿qué conexión provoca más pérdidas en un transformador?",
    ["Conexión en estrella", "Conexión en triángulo", "Las dos dan las mismas pérdidas", "No es posible determinarlo sin más datos"],
    2,
    [
      paso("Cada bobina se diseña para su tensión y su corriente. En triángulo tiene √3 veces más tensión y √3 veces menos corriente, con √3 veces más espiras de sección √3 veces menor."),
      paso("Su resistencia es 3 veces mayor y su corriente al cuadrado, 3 veces menor: las pérdidas son las mismas.", r`R_D \cdot I_D^2 = 3 \cdot R_Y \cdot \frac{I_Y^2}{3} = R_Y \cdot I_Y^2`),
    ],
    [
      "En estrella hay más corriente, pero las bobinas son más gruesas y cortas: se compensa.",
      "En triángulo hay menos corriente, pero las bobinas tienen más resistencia: se compensa.",
      null,
      "Sí se puede: con el mismo cobre las pérdidas son iguales.",
    ],
    [
      porque(2, "t1r-estrella-triangulo-perdidas-cobre", "¿Por qué la resistencia es 3 veces mayor?", [
        ["Hay √3 veces más espiras, así que el hilo es √3 veces más largo."],
        ["Con el mismo cobre, el hilo es √3 veces más fino: la resistencia sube otras √3 veces.", r`R = \frac{l}{\sigma \cdot S}`],
      ], "√3 por √3 son 3."),
    ],
  ),
  pregunta(
    "t1r-fdp-primario",
    "caida-tension-ferranti",
    "En un transformador monofásico que alimenta una carga con factor de potencia 0,8 inductivo, el factor de potencia visto desde el lado primario será",
    ["Mayor que 0,8", "Igual a 0,8", "Menor que 0,8", "Depende del valor relativo de la corriente consumida por la carga con ese factor de potencia"],
    2,
    [
      paso("El transformador añade a la carga sus propias pérdidas y su propia reactiva: la de la reactancia de dispersión y la magnetizante."),
      paso("En proporción, añade mucha más reactiva que activa: el ángulo crece y el factor de potencia baja.", r`\cos\varphi_1 = \frac{P_2 + P_p}{\sqrt{(P_2 + P_p)^2 + (Q_2 + Q_t)^2}}`),
    ],
    [
      "Para subir haría falta que el transformador diera reactiva, y la consume.",
      "Sería un transformador ideal, sin reactancias.",
      null,
      "Con cualquier carga inductiva el transformador añade reactiva: siempre baja.",
    ],
    [
      porque(2, "t1r-fdp-primario-reactiva", "¿Por qué añade más reactiva que activa?", [
        ["Su reactancia de dispersión es varias veces su resistencia."],
        ["Y la rama magnetizante consume reactiva casi pura.", r`X_{cc} > R_{cc}`],
      ], "El transformador es una carga inductiva más."),
    ],
  ),
  pregunta(
    "t1r-yd-monofasica",
    "grupos-conexion",
    "En una conexión estrella-triángulo, con relación de transformación 1:1, en la que se cargan sólo dos fases del secundario con una carga monofásica de 1 A, ¿cuál es la carga en las fases del primario?",
    ["1 A en dos fases y 0 A en la otra", "0,578 A en una fase, 1,154 A en la segunda, y 0 A en la tercera", "0,578 A en dos fases y 1,154 A en la tercera", "0,333 A en cada una de las tres fases"],
    2,
    [
      paso("En el triángulo, la carga entre dos líneas la lleva sobre todo la bobina que está entre ellas, dos tercios, y el tercio restante pasa por las otras dos en serie:", r`I_{ab} = \frac{2}{3}; \quad I_{bc} = I_{ca} = \frac{1}{3}\ \text{A}`),
      paso("Con relación 1:1 entre líneas, cada bobina del primario tiene √3 veces menos espiras que la del triángulo: lleva √3 veces más corriente.", r`\frac{2}{3} \cdot \sqrt3 \approx 1{,}154; \quad \frac{1}{3} \cdot \sqrt3 \approx 0{,}578\ \text{A}`),
    ],
    [
      "Así sería si el secundario también estuviera en estrella.",
      "Por las tres bobinas del triángulo pasa corriente: ninguna fase del primario queda a cero.",
      null,
      "La corriente no se reparte por igual: la bobina de la fase cargada lleva el doble.",
    ],
    [
      porque(1, "t1r-yd-monofasica-reparto", "¿Por qué se reparte dos tercios y un tercio?", [
        ["Entre las dos líneas cargadas hay dos caminos: una bobina sola o las otras dos en serie."],
        ["El camino de dos bobinas tiene el doble de impedancia: lleva la mitad que el otro.", r`\frac{2}{3} + \frac{1}{3} = 1`],
      ], "Así ninguna fase del primario queda en vacío."),
    ],
  ),
  pregunta(
    "t1r-corriente-hierro-angulo",
    "circuito-equivalente-ensayos",
    "En un transformador con factor de potencia en la carga 0,87 inductivo, la corriente que da las pérdidas en el hierro en el circuito equivalente…",
    [
      "Se encuentra entre 45° y 90° en retraso con respecto a la tensión del secundario",
      "Se encuentra entre 0 y 45° en retraso con respecto a la tensión del secundario",
      "Se encuentra entre 45° y 90° en adelanto con respecto a la tensión del secundario",
      "Se encuentra entre 0 y 45° en adelanto con respecto a la tensión del secundario",
    ],
    3,
    [
      paso("La corriente de pérdidas en el hierro está en fase con la tensión de la rama de vacío, que es la del secundario más la caída en el transformador.", r`\vec I_{Fe} = \frac{\vec E_1}{R_{Fe}}`),
      paso("Con carga inductiva, esa tensión va un poco adelantada respecto a la del secundario: solo unos grados."),
    ],
    [
      "Está en fase con la tensión de la rama de vacío, que va por delante de la del secundario.",
      "La tensión de la rama de vacío va adelantada, no retrasada.",
      "La caída es pequeña: el adelanto es de unos pocos grados.",
      null,
    ],
    [
      porque(2, "t1r-corriente-hierro-angulo-pequeno", "¿Por qué el adelanto es tan pequeño?", [
        ["La caída en el transformador es de unos pocos por ciento de la tensión."],
        ["Sumada a la tensión del secundario, apenas la gira.", r`\vec E_1 = \vec U_2 + Z_{cc} \cdot \vec I_2`],
      ], "Unos pocos grados por delante."),
    ],
  ),
  pregunta(
    "t1r-resistiva-adelanta",
    "caida-tension-ferranti",
    "Tomando como referencia la tensión del secundario, la tensión del primario de un transformador con carga puramente resistiva…",
    [
      "… adelantaría a la tensión que se tendría en el primario si la misma carga tuviera carácter inductivo",
      "… iría en retraso con respecto a la tensión que se tendría en el primario si la misma carga tuviera carácter inductivo",
      "… estaría en fase con la tensión que se tendría en el primario cuando la carga tiene carácter inductivo",
      "Ninguna de las anteriores es cierta",
    ],
    0,
    [
      paso("La tensión del primario es la del secundario más la caída en la impedancia de cortocircuito, casi toda reactancia:", r`\vec U_1 = \vec U_2 + (R_{cc} + j \cdot X_{cc}) \cdot \vec I`),
      paso("Con carga resistiva la corriente está en fase con la tensión: la caída en la reactancia queda a 90° y gira mucho la tensión del primario hacia delante."),
      paso("Con carga inductiva la corriente se retrasa y esa caída se pone casi en fase: suma longitud pero gira menos. La resistiva adelanta más."),
    ],
    [
      null,
      "Es al revés: con carga inductiva la caída en la reactancia gira menos la tensión.",
      "El ángulo de la caída cambia con la carga, así que el del primario también.",
      "La primera es cierta.",
    ],
    [
      porque(2, "t1r-resistiva-adelanta-giro", "¿Por qué la caída a 90° gira más la tensión?", [
        ["Un vector perpendicular a otro lo gira sin alargarlo mucho."],
        ["Uno en fase lo alarga sin girarlo.", r`\vec U_1 = \vec U_2 + j \cdot X_{cc} \cdot \vec I`],
      ], "Resistiva: gira; inductiva: alarga."),
    ],
  ),
  pregunta(
    "t1r-saturado-inductiva",
    "caida-tension-ferranti",
    "Si se toma como constante la tensión secundaria de un transformador, ¿cuándo estará más saturado?",
    ["Cuando la carga sea puramente capacitiva", "Cuando la carga sea puramente resistiva", "Cuando la carga sea puramente inductiva", "No depende del tipo de carga"],
    2,
    [
      paso("El flujo lo fija la tensión de la rama de vacío, que es la del secundario más la caída:", r`\vec E_1 = \vec U_2 + Z_{cc} \cdot \vec I`),
      paso("Con carga inductiva la caída se suma casi en fase: E_1 es la mayor de las tres. Con más tensión, más flujo y más saturación."),
    ],
    [
      "Con carga capacitiva la caída resta: E_1 es menor que U_2.",
      "Con carga resistiva la caída queda casi perpendicular: E_1 apenas sube.",
      null,
      "El tipo de carga decide si la caída suma o resta.",
    ],
    [
      porque(2, "t1r-saturado-inductiva-primario", "¿Por qué hay que mirar E_1 y no U_2?", [
        ["El flujo del núcleo lo induce la rama de vacío."],
        ["Para que U_2 sea fijo, con carga inductiva hay que dar más tensión en el primario.", r`\Phi_{máx} = \frac{E_1}{4{,}44 \cdot f \cdot N_1}`],
      ], "Más tensión en el primario, más flujo."),
    ],
  ),
  pregunta(
    "t1r-serie-condiciones",
    "grupos-conexion",
    "¿Qué condiciones deben cumplir dos transformadores trifásicos conectados en serie?",
    ["Tener el mismo índice horario", "Tener las mismas tensiones nominales", "Ninguna de las anteriores es necesaria", "Las dos son necesarias"],
    2,
    [
      paso("En serie, el secundario del primero alimenta al primario del segundo: cada uno solo tiene que aceptar la tensión del anterior."),
      paso("Sus desfases simplemente se suman y sus tensiones pueden ser distintas. Las condiciones de índice y de tensión son del paralelo, donde dos secundarios se unen."),
    ],
    [
      "El índice horario igual es condición del paralelo. En serie los desfases se suman.",
      "En serie cada uno puede tener sus tensiones: una red de 220 a 20 kV y otra de 20 a 0,4 kV.",
      null,
      "Ninguna de las dos hace falta en serie.",
    ],
    [
      porque(2, "t1r-serie-condiciones-paralelo", "¿Por qué en paralelo sí hace falta el mismo índice?", [
        ["En paralelo los dos secundarios se unen."],
        ["Si sus tensiones están desfasadas, la diferencia hace circular una corriente enorme entre ellos.", r`\Delta U = 2 \cdot U \cdot \operatorname{sen}\frac{\theta}{2}`],
      ], "En serie no hay dos tensiones que unir."),
    ],
  ),
  pregunta(
    "t1r-zcc-ohmios",
    "valores-por-unidad",
    "En un transformador trifásico $\\varepsilon_{cc} = 1 + j6\\,\\%$, 20000/400 V y 1200 kVA, ¿qué valor en ohmios tiene la impedancia de cortocircuito vista desde el lado de 20 kV?",
    ["3,3 + j20,0 Ω", "1,3 + j8,0 mΩ", "1,0 + j6,0 Ω", "Ninguna de las anteriores"],
    0,
    [
      paso("Calculamos la impedancia base del lado de 20 kV:", r`Z_b = \frac{U_b^2}{S_b} = \frac{20\,000^2}{1\,200\,000} \approx 333\ \Omega`),
      paso("Multiplicamos la impedancia en por unidad por la base:", r`Z_{cc} = (0{,}01 + j \cdot 0{,}06) \cdot 333 \approx 3{,}3 + j \cdot 20{,}0\ \Omega`),
    ],
    [
      null,
      "Es la impedancia vista desde el lado de 400 V.",
      "Son los por cientos, sin pasar a ohmios.",
      "La primera es correcta.",
    ],
    [
      porque(1, "t1r-zcc-ohmios-base", "¿Por qué la base es U² entre S?", [
        ["La impedancia base es la que, con la tensión base, deja pasar la corriente base."],
        ["En trifásico, con tensiones de línea, queda U² entre S.", r`Z_b = \frac{U_b / \sqrt3}{S_b / (\sqrt3 \cdot U_b)} = \frac{U_b^2}{S_b}`],
      ], "Es la impedancia por fase en estrella equivalente."),
    ],
  ),
  pregunta(
    "t1r-xmu-400",
    "circuito-equivalente-ensayos",
    "En un transformador trifásico $\\varepsilon_{cc} = 1 + j6\\,\\%$, 20000/400 V y 1200 kVA, el factor de potencia medido en el ensayo nominal en vacío es 0,35. Si la potencia en el mismo ensayo es 6,75 kW, ¿qué valor en ohmios tiene la reactancia magnetizante vista desde el lado de 400 V?",
    ["22,1 kΩ", "8,86 Ω", "7,4 kΩ", "3,0 Ω"],
    1,
    [
      paso("Sacamos la potencia reactiva del ensayo:", r`S_0 = \frac{6{,}75}{0{,}35} \approx 19{,}3\ \text{kVA} \paso{Pitágoras} Q_0 = \sqrt{19{,}3^2 - 6{,}75^2} \approx 18{,}1\ \text{kvar}`),
      paso("La reactancia magnetizante, por fase en estrella equivalente, consume esa reactiva con la tensión de línea de 400 V:", r`X_\mu = \frac{U^2}{Q_0} = \frac{400^2}{18\,100} \approx 8{,}86\ \Omega`),
    ],
    [
      "Es la reactancia vista desde el lado de 20 kV.",
      null,
      "Es la resistencia del hierro vista desde 20 kV, no la reactancia magnetizante.",
      "Es la resistencia del hierro vista desde 400 V.",
    ],
    [
      porque(2, "t1r-xmu-400-reactiva", "¿Por qué la reactancia se calcula con la reactiva y no con la aparente?", [
        ["En la rama de vacío, la resistencia del hierro y la reactancia magnetizante están en paralelo."],
        ["La reactancia solo consume la reactiva; la activa se la lleva la resistencia.", r`X_\mu = \frac{U^2}{Q_0}; \quad R_{Fe} = \frac{U^2}{P_0}`],
      ], "Cada elemento, con su potencia."),
    ],
  ),
  pregunta(
    "t1r-toma-b",
    "transformadores-paralelo",
    "Se pretende conectar dos transformadores A (20000 ± 2,5 % ± 5,0 %/400 V) y B (20000/400 ± 2,5 % ± 5,0 % V) en paralelo a una red de 20 kV. El A tiene su toma de regulación en +2,5 %. ¿Cuál será la toma de regulación más adecuada en el B para evitar daños?",
    ["+5,0 %", "+2,5 %", "0,0 %", "−2,5 %"],
    3,
    [
      paso("A tiene las tomas en el primario. En +2,5 % su relación es:", r`r_A = \frac{20\,500}{400} = 51{,}25`),
      paso("B tiene las tomas en el secundario. Para igualar la relación, su secundario tiene que bajar:", r`\frac{20\,000}{400 \cdot (1 + t)} = 51{,}25 \paso{despejamos} 1 + t \approx 0{,}976`),
      paso("Es −2,4 %: la toma más cercana es −2,5 %."),
    ],
    [
      "Subiría el secundario de B: las relaciones se separarían aún más.",
      "En B la toma está en el secundario: +2,5 % sube su tensión, cuando la de A ha bajado.",
      "Con B en la nominal, las relaciones difieren un 2,5 % y circula corriente entre los dos.",
      null,
    ],
    [
      porque(2, "t1r-toma-b-lado", "¿Por qué el signo es el contrario en B?", [
        ["Más espiras en el primario bajan la tensión del secundario."],
        ["Para bajarla con tomas en el secundario hay que quitarle espiras al secundario.", r`U_{20} = U_1 \cdot \frac{N_2}{N_1}`],
      ], "Mismo efecto, toma de signo contrario."),
    ],
  ),
  pregunta(
    "t1r-paralelo-caida-mitad",
    "transformadores-paralelo",
    "Dos transformadores trifásicos idénticos, con características $\\varepsilon_{cc} = 1 + j6\\,\\%$, 20000/400 V y 1200 kVA, se conectan en paralelo. Cuando uno de ellos alimenta en solitario una carga de factor de potencia 0,5 inductivo, la caída de tensión es un 4,8 %. ¿Cuál será la caída con los dos en paralelo alimentando esa misma carga?",
    ["2,4 %", "4,8 %", "9,6 %", "Ninguna de las anteriores es cierta"],
    0,
    [
      paso("Al ser idénticos, se reparten la carga a partes iguales: cada uno trabaja con la mitad del índice de carga.", r`c' = \frac{c}{2}`),
      paso("La caída es proporcional al índice de carga:", r`\Delta u' = \frac{4{,}8}{2} = 2{,}4\,\%`),
    ],
    [
      null,
      "Con dos transformadores cada uno lleva la mitad: cae la mitad.",
      "Repartir la carga reduce la caída, no la aumenta.",
      "Sí lo es: 2,4 %.",
    ],
    [
      porque(2, "t1r-paralelo-caida-mitad-una", "¿No se suman las caídas de los dos?", [
        ["Están en paralelo: la caída es la misma en los dos, no se suma."],
        ["Es como dos impedancias iguales en paralelo: la mitad de impedancia.", r`Z_{eq} = \frac{Z_{cc}}{2}`],
      ], "La mitad de impedancia, la mitad de caída."),
    ],
  ),
  pregunta(
    "t1r-carga-rendimiento",
    "rendimiento",
    "¿A qué carga trabaja un transformador cuyos ensayos nominales de vacío y cortocircuito dieron 3,2 y 17,8 kW, si su rendimiento es del 98,7 % cuando cede 1384,6 kW? Considérense constantes las pérdidas en el núcleo.",
    ["63 %", "117 %", "72 %", "92 %"],
    3,
    [
      paso("Con el rendimiento sacamos las pérdidas totales:", r`P_p = P_2 \cdot \left(\frac{1}{\eta} - 1\right) = 1\,384{,}6 \cdot \left(\frac{1}{0{,}987} - 1\right) \approx 18{,}2\ \text{kW}`),
      paso("Quitamos las del hierro y despejamos el índice de carga de las del cobre:", r`c^2 \cdot 17{,}8 = 18{,}2 - 3{,}2 \paso{despejamos} c = \sqrt{0{,}84} \approx 0{,}92`),
    ],
    [
      "Sale sin quitar las pérdidas en el hierro o con otra cuenta; con 63 % las pérdidas serían 10 kW.",
      "Con el 117 % las pérdidas en el cobre serían 24 kW.",
      "Con el 72 % las pérdidas en el cobre serían 9 kW.",
      null,
    ],
    [
      porque(1, "t1r-carga-rendimiento-perdidas", "¿De dónde sale la fórmula de las pérdidas?", [
        ["La absorbida es la cedida entre el rendimiento."],
        ["Las pérdidas son la diferencia.", r`P_p = \frac{P_2}{\eta} - P_2`],
      ], "Unos 18,2 kW en total."),
    ],
  ),
  pregunta(
    "t1r-rcc-primario",
    "circuito-equivalente-ensayos",
    "Un transformador trifásico de 100 kVA, 21000/400 V, tiene unas pérdidas en el cobre iguales a 0,53 kW cuando trabaja a un 60 % de carga. ¿Cuál es la resistencia de cortocircuito vista desde el primario?",
    ["65 Ω", "59 Ω", "46 Ω", "72 Ω"],
    0,
    [
      paso("Pasamos las pérdidas a plena carga, que van con el cuadrado del índice:", r`P_{cc} = \frac{0{,}53}{0{,}6^2} \approx 1{,}47\ \text{kW}`),
      paso("Calculamos la corriente nominal del primario y la resistencia por fase:", r`I_{1n} = \frac{100\,000}{\sqrt3 \cdot 21\,000} \approx 2{,}75\ \text{A} \paso{por fase} R_{cc} = \frac{P_{cc}}{3 \cdot I_{1n}^2} \approx 65\ \Omega`),
    ],
    [
      null,
      "Sale dividiendo por 0,6 en vez de por 0,6 al cuadrado, o con otra corriente.",
      "Sale usando las pérdidas a 60 % como si fueran las nominales.",
      "No corresponde a las pérdidas nominales de 1,47 kW.",
    ],
    [
      porque(1, "t1r-rcc-primario-cuadrado", "¿Por qué se divide entre 0,6 al cuadrado?", [
        ["Las pérdidas en el cobre van con el cuadrado de la corriente."],
        ["Al 60 % de carga son el 36 % de las nominales.", r`P_{cu} = c^2 \cdot P_{cc}`],
      ], "Las nominales son 1,47 kW."),
    ],
  ),
  pregunta(
    "t1r-sobrecarga-corta",
    "calentamiento",
    "¿Puede un motor trifásico de inducción de 400 V, 50 kW, desarrollar 60 kW?",
    [
      "En ningún caso, pues se producirá un cortocircuito entre los conductores estatóricos",
      "En ningún caso, pues se producirá una sobretensión en el devanado estatórico",
      "Sin ningún problema, alimentándolo a 480 V",
      "Sí, durante poco tiempo, si no se superan las temperaturas máximas de la máquina",
    ],
    3,
    [
      paso("La potencia nominal es la que la máquina aguanta indefinidamente sin pasar de la temperatura de su aislamiento."),
      paso("La máquina tarda en calentarse: durante poco tiempo puede dar más, mientras ninguna parte llegue a su temperatura máxima."),
    ],
    [
      "Una sobrecarga calienta los devanados; no provoca por sí sola un cortocircuito.",
      "La sobrecarga es de corriente, no de tensión.",
      "Más tensión sin más frecuencia satura la máquina; no es la forma de dar más potencia.",
      null,
    ],
    [
      porque(2, "t1r-sobrecarga-corta-inercia", "¿Por qué tarda en calentarse?", [
        ["La máquina tiene mucha masa: almacena calor antes de subir de temperatura."],
        ["La temperatura sube poco a poco hacia su valor final, con una constante de tiempo de minutos u horas.", r`\theta(t) = \theta_f \cdot (1 - e^{-t/T})`],
      ], "Una sobrecarga corta no da tiempo a llegar al límite."),
    ],
  ),
  pregunta(
    "t1r-clase-termica",
    "calentamiento",
    "¿Qué indica la clase térmica de un aislamiento?",
    [
      "El tipo de funcionamiento para el que está diseñado",
      "El tiempo máximo que durará el aislamiento si se respetan las condiciones aconsejadas por el fabricante",
      "Aquella temperatura que, si no se sobrepasa, garantiza que el aislamiento durará un tiempo especificado",
      "Aquella temperatura que, de ser sobrepasada, significa la destrucción del aislamiento",
    ],
    2,
    [
      paso("El aislamiento envejece más deprisa cuanto más caliente trabaja."),
      paso("La clase térmica, como la F de 155 °C, es la temperatura máxima con la que el aislamiento dura la vida prevista. Pasarla un poco no lo destruye: le acorta la vida."),
    ],
    [
      "Eso es el servicio, continuo o intermitente, no la clase térmica.",
      "La clase da una temperatura, no un tiempo.",
      null,
      "Pasarla no lo destruye de golpe: acelera su envejecimiento.",
    ],
    [
      porque(2, "t1r-clase-termica-vida", "¿Cuánto se acorta la vida al pasarse?", [
        ["Como regla práctica, cada 10 °C de más reducen la vida del aislamiento a la mitad."],
        ["Por eso pasarla un rato no es grave, pero mucho tiempo sí.", r`\text{vida} \approx \frac{\text{vida}_n}{2^{\Delta\theta / 10}}`],
      ], "La clase térmica es la temperatura de la vida prevista."),
    ],
  ),
];

export const { questions: TEMA_1_REPASO, doubts: DUDAS_TEMA_1_REPASO, why: OPCIONES_TEMA_1_REPASO } = repartir(ENTRIES);
