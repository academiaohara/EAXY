import type { TestQuestion } from "../types";

/** Tema 3. Motores de inducción I. */
export const TEMA_3: TestQuestion[] = [
  {
    id: "t3-sincronismo",
    lesson: "campo-giratorio",
    q: "Un motor de inducción de 4 polos se alimenta a 50 Hz. ¿A qué velocidad gira su campo?",
    options: ["3 000 r/min", "1 500 r/min", "1 000 r/min", "750 r/min"],
    answer: 1,
    steps: [
      {
        say: "El campo del estátor gira a la velocidad de sincronismo:",
        tex: String.raw`n_1 = \frac{60 \cdot f}{p}`,
      },
      {
        say: "4 polos son 2 pares:",
        tex: String.raw`p = \frac{4}{2} = 2 \paso{Sustituyo} n_1 = \frac{60 \cdot 50}{2} = 1\,500 \text{ r/min}`,
      },
    ],
  },
  {
    id: "t3-no-sincronismo",
    lesson: "construccion-placa",
    q: "¿Por qué un motor de inducción no llega nunca a la velocidad de sincronismo?",
    options: [
      "Solo por el rozamiento de los rodamientos y del ventilador",
      "Porque el campo se frena al acercarse el rotor a su velocidad",
      "Porque en sincronismo el rotor no corta flujo y se queda sin par",
      "Porque el núcleo se saturaría al llegar a esa velocidad",
    ],
    answer: 2,
    steps: [
      {
        say: "El par nace de las corrientes del rotor, y estas, de la tensión que induce el campo al pasar por delante de las barras.",
      },
      {
        say: "Esa tensión depende de la velocidad relativa del campo respecto al rotor, que se mide con el deslizamiento:",
        tex: String.raw`s = \frac{n_1 - n}{n_1}; \quad E_{2s} = s \cdot E_2`,
      },
      {
        say: "En el sincronismo el deslizamiento es cero: no hay tensión, ni corriente, ni par.",
        tex: String.raw`n = n_1 \paso{Sustituyo} s = 0 \;\Rightarrow\; E_{2s} = 0 \;\Rightarrow\; M = 0`,
      },
      {
        say: "Como siempre hay algo de par resistente, aunque solo sean los rozamientos, el rotor se queda un poco por debajo, lo justo para que el par lo iguale.",
      },
    ],
  },
  {
    id: "t3-fases",
    lesson: "campo-giratorio",
    q: "Se intercambian dos fases de la alimentación de un motor en marcha. ¿Qué ocurre?",
    options: ["El campo cambia de sentido: el motor frena y gira al revés", "Nada: el campo y el motor siguen girando en el mismo sentido", "Se para y ya no vuelve a arrancar por sí solo", "Gira al doble de velocidad en el mismo sentido"],
    answer: 0,
    steps: [
      {
        say: "El campo gira en el orden en que las fases llegan a su máximo. Con a, b, c gira de a hacia b; al cambiar dos fases, el orden pasa a a, c, b y el campo gira al revés.",
      },
      {
        say: "El rotor sigue girando en el sentido de antes, contra el campo: su deslizamiento pasa de casi 0 a casi 2.",
        tex: String.raw`s = \frac{n_1 - n}{n_1} \paso{El campo gira al revés} s = \frac{-n_1 - n}{-n_1} = \frac{n_1 + n}{n_1} \approx 2`,
      },
      {
        say: "Con deslizamiento mayor que 1, el par se opone al giro: el motor frena a contracorriente y, si no se desconecta al pararse, arranca en sentido contrario.",
      },
    ],
  },
  {
    id: "t3-frecuencia-rotor",
    lesson: "campo-giratorio",
    q: "Un motor gira con deslizamiento $s$ en una red de frecuencia $f$. ¿Qué frecuencia tienen las corrientes del rotor?",
    options: ["$f$", "$(1 - s)\\,f$", "$0$", "$s\\,f$"],
    answer: 3,
    steps: [
      {
        say: "El campo gira a la de sincronismo y el rotor un poco más despacio: el rotor lo ve pasar a la diferencia de las dos.",
        tex: String.raw`n_1 - n = s \cdot n_1`,
      },
      {
        say: "La frecuencia que ve el rotor se calcula como la de la red, pero con esa velocidad relativa:",
        tex: String.raw`f_2 = \frac{p \cdot (n_1 - n)}{60} \paso{Sustituyo la diferencia} f_2 = s \cdot \frac{p \cdot n_1}{60} = s \cdot f`,
      },
    ],
  },
  {
    id: "t3-dos-formas",
    lesson: "campo-giratorio",
    q: "Un campo magnético giratorio se puede crear…",
    options: [
      "con un imán que gira, pero nunca con bobinas fijas",
      "con bobinas fijas y corrientes trifásicas, o con un imán que gira",
      "solo con corriente continua en bobinas fijas",
      "solo con un rotor de jaula alimentado en trifásica a través de anillos",
    ],
    answer: 1,
    steps: [
      {
        say: "Moviendo el campo: un imán o un electroimán de continua que gira, como el rotor de una máquina síncrona.",
      },
      {
        say: "Sin mover nada: tres bobinas a 120° en el espacio, con tres corrientes desfasadas 120° en el tiempo. Cada una da un campo pulsante en su eje; la c, igual que la b pero con 240°:",
        tex: String.raw`B_a = B_m \cdot \cos(\omega t) \cdot \cos\theta
          B_b = B_m \cdot \cos(\omega t - 120^\circ) \cdot \cos(\theta - 120^\circ)`,
      },
      {
        say: "Cada producto de cosenos se parte en dos mitades: una gira en un sentido y la otra en el contrario.",
        tex: String.raw`B_a = \frac{B_m}{2} \cdot \cos(\omega t - \theta) + \frac{B_m}{2} \cdot \cos(\omega t + \theta)`,
      },
      {
        say: "Las mitades que giran con las fases son iguales en las tres bobinas y se suman; las otras están desfasadas 120° y se anulan. Queda un campo de amplitud constante que gira a la velocidad de sincronismo:",
        tex: String.raw`B = 3 \cdot \frac{B_m}{2} \cdot \cos(\omega t - \theta) + 0 = \frac{3}{2} \cdot B_m \cdot \cos(\omega t - \theta)`,
      },
    ],
  },
  {
    id: "t3-armonicos",
    lesson: "campo-giratorio",
    q: "El porcentaje de armónicos de espacio de la fuerza magnetomotriz de un devanado…",
    options: [
      "crece con la corriente que recorre el devanado",
      "desaparece en vacío, cuando la corriente magnetizante es pequeña",
      "depende de cómo está hecho el devanado, no de la corriente",
      "solo depende de la frecuencia de alimentación",
    ],
    answer: 2,
    steps: [
      {
        say: "La fuerza magnetomotriz es la corriente por una función que solo depende de cómo están repartidos los conductores:",
        tex: String.raw`F(\theta) = N \cdot i \cdot D(\theta)`,
      },
      {
        say: "Descomponiendo esa forma D en serie de Fourier salen la fundamental y los armónicos de espacio:",
        tex: String.raw`D(\theta) = \sum_k a_k \cdot \cos(k \cdot \theta)`,
      },
      {
        say: "La corriente multiplica a todos los términos por igual, así que al dividir se va:",
        tex: String.raw`\frac{F_k}{F_1} = \frac{\cancel{N} \cdot \cancel{i} \cdot a_k}{\cancel{N} \cdot \cancel{i} \cdot a_1} \paso{Se van N e i} \frac{F_k}{F_1} = \frac{a_k}{a_1}`,
      },
    ],
  },
  {
    id: "t3-distribuido",
    lesson: "campo-giratorio",
    q: "¿Para qué se reparte cada fase en varias ranuras por polo y se acorta el paso de las bobinas?",
    options: [
      "Para que la fuerza magnetomotriz se parezca más a una senoide",
      "Para ahorrar cobre en las cabezas de las bobinas",
      "Para aumentar la corriente de vacío y con ella el flujo del entrehierro",
      "Para cambiar el número de polos del devanado",
    ],
    answer: 0,
    steps: [
      {
        say: "Con una sola bobina por polo y fase, la fuerza magnetomotriz es un rectángulo, lleno de armónicos.",
      },
      {
        say: "Repartida en varias ranuras sale una escalera, y cada escalón la acerca a la senoide.",
      },
      {
        say: "Acortar el paso es cerrar cada bobina un ángulo α (eléctrico) antes de llegar al polo siguiente. Sus dos lados quedan desfasados, y para el armónico k el desfase es k veces mayor. Su tensión queda multiplicada por el factor de acortamiento:",
        tex: String.raw`k_{a,k} = \cos\left(k \cdot \frac{\alpha}{2}\right)`,
      },
      {
        say: "Por ejemplo, acortando 30°: la fundamental apenas pierde y el quinto armónico baja a la cuarta parte.",
        tex: String.raw`k_{a,1} = \cos 15^\circ \approx 0{,}97; \quad k_{a,5} = \cos 75^\circ \approx 0{,}26`,
      },
    ],
  },
  {
    id: "t3-r2s",
    lesson: "circuito-equivalente-par",
    q: "En el circuito equivalente del motor de inducción, ¿qué elemento recoge la jaula y la carga mecánica?",
    options: ["La rama magnetizante", "La reactancia de dispersión del estátor", "$R_1$", "La resistencia $R'_2/s$"],
    answer: 3,
    steps: [
      {
        say: "En el circuito equivalente, el rotor aparece como una resistencia que depende del deslizamiento:",
        tex: String.raw`\frac{R^{\,\prime}_2}{s}`,
      },
      {
        say: "Se puede partir en dos sumandos:",
        tex: String.raw`\frac{R^{\,\prime}_2}{s} \paso{Sumo y resto la resistencia del rotor} R^{\,\prime}_2 + R^{\,\prime}_2 \cdot \frac{1 - s}{s}`,
      },
      {
        say: "La primera parte es la resistencia real de la jaula: sus pérdidas. La segunda es la resistencia de carga: su potencia es la mecánica interna.",
        tex: String.raw`P_{mi} = 3 \cdot R^{\,\prime}_2 \cdot \frac{1 - s}{s} \cdot {I^{\,\prime}_2}^2`,
      },
    ],
  },
  {
    id: "t3-arranque",
    lesson: "circuito-equivalente-par",
    q: "En el arranque directo de un motor de jaula…",
    options: [
      "la corriente es parecida a la nominal, pero el par de arranque es muy bajo",
      "la corriente es varias veces la nominal, con factor de potencia bajo",
      "el par es nulo hasta que el rotor empieza a girar",
      "el deslizamiento vale 0 porque el rotor está parado",
    ],
    answer: 1,
    steps: [
      {
        say: "En el arranque el rotor está parado: el deslizamiento vale 1 y la resistencia de carga desaparece.",
        tex: String.raw`s = 1 \paso{Sustituyo} \frac{R^{\,\prime}_2}{s} = R^{\,\prime}_2; \quad R^{\,\prime}_2 \cdot \frac{1 - s}{s} = 0`,
      },
      {
        say: "Solo limitan la corriente las resistencias y las reactancias de dispersión, que juntas forman la impedancia de cortocircuito:",
        tex: String.raw`Z_{cc} = \sqrt{(R_1 + R^{\,\prime}_2)^2 + (X_1 + X^{\,\prime}_2)^2}
          I_{arr} \approx \frac{U_1}{Z_{cc}}`,
      },
      {
        say: "Sale de 5 a 8 veces la nominal. Y como las reactancias pesan más que las resistencias, la corriente va muy retrasada: factor de potencia de 0,2 a 0,4.",
        tex: String.raw`\cos\varphi_{arr} = \frac{R_1 + R^{\,\prime}_2}{Z_{cc}}`,
      },
    ],
  },
  {
    id: "t3-jaula-pierde",
    lesson: "balance-potencias",
    q: "¿Qué parte de la potencia del entrehierro se pierde en la jaula?",
    options: ["$(1 - s)$ veces", "La mitad", "$s$ veces", "Nada, si la jaula es de cobre"],
    answer: 2,
    steps: [
      {
        say: "La potencia del entrehierro es la que pasa del estátor al rotor, la que consume toda la resistencia del rotor:",
        tex: String.raw`P_a = 3 \cdot \frac{R^{\,\prime}_2}{s} \cdot {I^{\,\prime}_2}^2`,
      },
      {
        say: "Las pérdidas en la jaula son las de su resistencia real:",
        tex: String.raw`P_{Cu2} = 3 \cdot R^{\,\prime}_2 \cdot {I^{\,\prime}_2}^2 \paso{Comparo con la del entrehierro} P_{Cu2} = s \cdot P_a`,
      },
    ],
  },
  {
    id: "t3-s-pequeno",
    lesson: "construccion-placa",
    q: "¿Por qué los motores se diseñan con un deslizamiento nominal pequeño?",
    options: [
      "Porque la jaula pierde la fracción $s$ de la potencia que le llega",
      "Porque así giran más despacio y dan más par",
      "Para tener más par de arranque con la misma corriente",
      "Para no necesitar ventilador aunque trabajen muchas horas seguidas",
    ],
    answer: 0,
    steps: [
      {
        say: "De la potencia del entrehierro, la jaula se queda con la fracción s:",
        tex: String.raw`P_{Cu2} = s \cdot P_a`,
      },
      {
        say: "Solo pasa a mecánica la fracción 1 − s, y aún faltan las pérdidas del estátor y las mecánicas. El rendimiento no puede pasar de:",
        tex: String.raw`\eta = \frac{P_{\text{útil}}}{P_1} < \frac{P_{mi}}{P_a} = 1 - s`,
      },
      {
        say: "Con un deslizamiento del 2 al 5 %, la jaula pierde poco y se calienta poco. Una jaula con más resistencia daría más par de arranque, pero trabajaría con más deslizamiento y mucho calor en el rotor.",
      },
    ],
  },
  {
    id: "t3-vacio",
    lesson: "construccion-placa",
    q: "En proporción a la nominal, la corriente de vacío de un motor es mucho mayor que la de un transformador. ¿Por qué?",
    options: ["Por las pérdidas mecánicas del rozamiento y la ventilación", "Porque el rotor es de jaula y está en cortocircuito", "Por la frecuencia de las corrientes del rotor", "Porque el flujo tiene que cruzar el entrehierro"],
    answer: 3,
    steps: [
      {
        say: "En los dos casos la corriente de vacío es, sobre todo, la magnetizante: la que crea el flujo.",
      },
      {
        say: "El flujo de un motor cruza dos veces el entrehierro, y el aire necesita miles de veces más fuerza magnetomotriz que el hierro. Casi toda se gasta allí:",
        tex: String.raw`N \cdot I_\mu \approx 2 \cdot \frac{B}{\mu_0} \cdot g`,
      },
      {
        say: "Aunque el entrehierro sea de décimas de milímetro, la corriente magnetizante ronda del 25 al 40 % de la nominal, frente al 1 a 3 % de un transformador, que no tiene entrehierro.",
      },
    ],
  },
  {
    id: "t3-tension-par",
    lesson: "caracteristica-lineal",
    q: "La tensión de alimentación baja un 10 %. ¿Cuánto baja el par del motor a un mismo deslizamiento?",
    options: ["Un 10 %", "Un 19 %", "Nada", "Sube un 10 %"],
    answer: 1,
    steps: [
      {
        say: "El par es la potencia del entrehierro entre la velocidad del campo, y del circuito equivalente sale:",
        tex: String.raw`M = \frac{3 \cdot U_1^2 \cdot R^{\,\prime}_2 / s}{\omega_1 \cdot \left[(R_1 + R^{\,\prime}_2 / s)^2 + X_{cc}^2\right]}`,
      },
      {
        say: "A deslizamiento fijo el par va con el cuadrado de la tensión. Con un 10 % menos:",
        tex: String.raw`M \sim U_1^2 \paso{U pasa a 0,9 U} \frac{M^{\,\prime}}{M} = 0{,}9^2 = 0{,}81`,
      },
      {
        say: "El par baja un 19 %, casi el doble que la tensión.",
      },
    ],
  },
  {
    id: "t3-tension-desliz",
    lesson: "caracteristica-lineal",
    q: "Un motor mueve una carga de par constante y baja la tensión. ¿Qué pasa con el deslizamiento?",
    options: ["Baja, y con él las pérdidas en la jaula", "No cambia, porque el par es el mismo", "Sube, y con él las pérdidas en la jaula", "Se anula, y el motor se para"],
    answer: 2,
    steps: [
      {
        say: "En la zona de trabajo el deslizamiento es pequeño y la resistencia de carga domina: el par es casi proporcional al deslizamiento y al cuadrado de la tensión.",
        tex: String.raw`M \approx \frac{3 \cdot U^2}{\omega_1 \cdot R^{\,\prime}_2} \cdot s = k \cdot U^2 \cdot s`,
      },
      {
        say: "Si el par de la carga no cambia, el producto tiene que mantenerse:",
        tex: String.raw`k \cdot U^2 \cdot s = k \cdot U^{\,\prime 2} \cdot s^{\,\prime} \paso{Despejo el nuevo deslizamiento} s^{\,\prime} = s \cdot \left(\frac{U}{U^{\,\prime}}\right)^2`,
      },
      {
        say: "Con el mismo par, la potencia del entrehierro no cambia, y la jaula se queda una fracción mayor de ella: sus pérdidas suben un 23 %.",
        tex: String.raw`P_a = M \cdot \omega_1 \paso{Mismo par} P_{Cu2} = s^{\,\prime} \cdot P_a \approx 1{,}23 \cdot s \cdot P_a`,
      },
    ],
  },
  {
    id: "t3-estrella-triangulo",
    lesson: "estrella-triangulo",
    q: "En el arranque estrella-triángulo, la corriente de línea y el par de arranque son…",
    options: ["un tercio de los del arranque directo", "la mitad de los del arranque directo", "$\\sqrt{3}$ veces menores que en arranque directo", "iguales a los del arranque directo"],
    answer: 0,
    steps: [
      {
        say: "En triángulo cada bobina recibe la tensión de línea; en estrella, la de línea entre raíz de tres.",
        tex: String.raw`U_Y = \frac{U_L}{\sqrt{3}}`,
      },
      {
        say: "Con el rotor parado la impedancia de cada bobina es la misma, así que su corriente baja en la misma proporción que su tensión:",
        tex: String.raw`I_{bob,Y} = \frac{I_{bob,\Delta}}{\sqrt{3}}`,
      },
      {
        say: "En triángulo, la de línea es raíz de tres veces la de bobina; en estrella son iguales:",
        tex: String.raw`\frac{I_{L,Y}}{I_{L,\Delta}} = \frac{I_{bob,Y}}{\sqrt{3} \cdot I_{bob,\Delta}} \paso{Sustituyo la de estrella} \frac{I_{bob,\Delta} / \sqrt{3}}{\sqrt{3} \cdot I_{bob,\Delta}} = \frac{1}{3}`,
      },
      {
        say: "El par va con el cuadrado de la tensión de cada bobina:",
        tex: String.raw`\frac{M_Y}{M_\Delta} = \left(\frac{U_Y}{U_L}\right)^2 = \left(\frac{1}{\sqrt{3}}\right)^2 = \frac{1}{3}`,
      },
    ],
  },
  {
    id: "t3-placa",
    lesson: "estrella-triangulo",
    q: "Un motor de placa 230/400 V se instala en una red de 400 V. ¿Cómo se conecta?",
    options: [
      "En triángulo, y puede arrancar en estrella-triángulo",
      "En triángulo, sin poder arrancar en estrella",
      "En estrella o en triángulo, da igual",
      "En estrella, y no admite arranque estrella-triángulo",
    ],
    answer: 3,
    steps: [
      {
        say: "Placa 230/400 V quiere decir que cada bobina es de 230 V: en triángulo con 230 V de línea, o en estrella con 400 V de línea.",
        tex: String.raw`U_{bob} = \frac{U_L}{\sqrt{3}} \paso{En estrella, con 400 V} \frac{400}{\sqrt{3}} \approx 230 \text{ V}`,
      },
      {
        say: "En una red de 400 V tiene que ir en estrella, para que cada bobina reciba sus 230 V.",
      },
      {
        say: "El arranque estrella-triángulo acaba en triángulo, donde sus bobinas recibirían 400 V, raíz de tres veces su tensión: no lo admite.",
      },
    ],
  },
  {
    id: "t3-bobinado",
    lesson: "construccion-placa",
    q: "Frente a un motor de jaula, el de rotor bobinado…",
    options: [
      "es más barato y robusto, porque no tiene barras en cortocircuito",
      "admite resistencias en el rotor para arrancar mejor, a cambio de escobillas",
      "no necesita alimentar el estátor, porque es el rotor bobinado el que crea el campo",
      "tiene menos corriente de vacío y mejor factor de potencia",
    ],
    answer: 1,
    steps: [
      {
        say: "El rotor bobinado tiene tres fases, como el estátor, que salen al exterior por anillos rozantes y escobillas.",
      },
      {
        say: "Así se puede añadir resistencia al rotor en el arranque. El deslizamiento del par máximo crece con ella:",
        tex: String.raw`s_M \approx \frac{R^{\,\prime}_2 + R^{\,\prime}_{ad}}{X_{cc}}`,
        figure: "par-deslizamiento",
      },
      {
        say: "Mientras sM no pase de 1, cuanto más cerca del arranque esté el par máximo, más par hay a s = 1. Y con más resistencia sube la impedancia de arranque: menos corriente.",
      },
      {
        say: "A cambio, anillos y escobillas piden mantenimiento y encarecen el motor. La jaula es más barata, robusta y sin mantenimiento.",
      },
    ],
  },
  {
    id: "t3-ventilador",
    lesson: "construccion-placa",
    q: "Un motor autoventilado trabaja muchas horas a baja velocidad, con un variador y su par nominal. ¿Qué riesgo hay?",
    options: ["Que se embale cuando la carga deje de frenarlo", "Que baje su corriente y pierda par en el eje", "Que se caliente de más: su ventilador sopla menos", "Ninguno: con su par nominal trabaja dentro de su clase"],
    answer: 2,
    steps: [
      {
        say: "En un motor autoventilado el ventilador va en el propio eje: su caudal es proporcional a la velocidad.",
      },
      {
        say: "Con el par nominal y el flujo nominal, la corriente es la nominal, y las pérdidas en el cobre también, a cualquier velocidad:",
        tex: String.raw`M = M_n \paso{Mismo flujo, misma corriente} I \approx I_n \paso{Pérdidas con su cuadrado} P_{Cu} \approx P_{Cu,n}`,
      },
      {
        say: "Las mismas pérdidas con mucho menos aire: la temperatura pasa de la clase térmica.",
      },
    ],
  },
  {
    id: "t3-ip",
    lesson: "construccion-placa",
    q: "¿Qué indica el grado IP55 en la placa de un motor?",
    options: [
      "Su grado de protección frente a polvo y agua",
      "Su clase térmica, la temperatura que aguanta el aislamiento",
      "Su clase de rendimiento a plena carga",
      "Su tamaño constructivo, la altura del eje",
    ],
    answer: 0,
    steps: [
      {
        say: "IP es el grado de protección de la envolvente: dos cifras, cada una contra una cosa.",
      },
      {
        say: "La primera, de 0 a 6, protege contra sólidos: un 5 es protegido contra el polvo (entra algo, pero no estorba).",
      },
      {
        say: "La segunda, de 0 a 9, protege contra el agua: un 5 es protegido contra chorros de agua desde cualquier dirección.",
      },
    ],
  },
  {
    id: "t3-tamano",
    lesson: "construccion-placa",
    q: "¿Qué identifica el tamaño constructivo de un motor, por ejemplo «160»?",
    options: ["La potencia nominal en el eje, en kW", "El número de polos del devanado", "La velocidad nominal, en r/min", "La altura del eje, en milímetros"],
    answer: 3,
    steps: [
      {
        say: "Las carcasas de los motores están normalizadas: el tamaño es la altura del eje sobre la base de las patas, en milímetros.",
      },
      {
        say: "Un tamaño 160 tiene el eje a 160 mm de su base, sea del fabricante que sea.",
      },
    ],
  },
  {
    id: "t3-polos-tamano",
    lesson: "construccion-placa",
    q: "Dos motores de la misma potencia, uno de 2 polos y otro de 6. ¿Cuál es más grande?",
    options: ["El de 2 polos: gira más deprisa y da más potencia", "El de 6 polos: gira más despacio y necesita más par", "Son iguales: la potencia es la misma", "Depende solo de la tensión de alimentación"],
    answer: 1,
    steps: [
      {
        say: "2 polos son 1 par y 6 polos son 3 pares. A 50 Hz, el primero gira cerca de 3 000 r/min y el segundo cerca de 1 000:",
        tex: String.raw`n_1 = \frac{60 \cdot 50}{1} = 3\,000; \quad n_1 = \frac{60 \cdot 50}{3} = 1\,000`,
      },
      {
        say: "Para la misma potencia, el par va al revés que la velocidad:",
        tex: String.raw`M = \frac{P}{\omega} \paso{Misma potencia} \frac{M_6}{M_2} = \frac{\omega_2}{\omega_6} = \frac{3\,000}{1\,000} = 3`,
      },
      {
        say: "El tamaño de una máquina lo decide el par, que crece con el volumen del rotor: el de 6 polos es más grande.",
      },
    ],
  },
];
