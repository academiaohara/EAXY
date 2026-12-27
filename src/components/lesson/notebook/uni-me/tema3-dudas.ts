import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 3 (Motores I). */

export const M01_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Un campo que gira solo
  [
    {
      id: "como-gira",
      label: "¿Cómo puede girar el campo si las bobinas del estátor están quietas?",
      message: "Porque cada bobina late en una dirección fija y la suma vectorial de las tres mantiene módulo constante y cambia de ángulo.",
      detail: [
        String.raw`Las tres fases están desfasadas $120^\circ$ en el espacio y alimentadas con corrientes desfasadas $120^\circ$ en el tiempo. En cada instante domina una fase distinta y el vector resultante $\vec{B}$ rota de manera continua a velocidad síncrona $n_1 = \frac{60\,f}{p}$.`,
      ],
    },
    {
      id: "invertir-sentido",
      label: "¿Por qué al intercambiar dos fases cualesquiera el motor gira al revés?",
      message: "Porque inviertes la secuencia de máximos entre las bobinas (por ejemplo, pasa de $U \to V \to W$ a $U \to W \to V$).",
      detail: [
        String.raw`Si permutas dos bornes en la caja de conexiones, la corriente alcanza antes su máximo en la bobina opuesta y el campo giratorio recorre el entrehierro en sentido contrario, arrastrando al rotor con él.`,
      ],
    },
    {
      id: "pares-polos",
      label: "¿En la fórmula $n_1 = 60f/p$, $p$ es el número de polos o de pares de polos?",
      message: "En notación europea $p$ son los pares de polos: un motor de 4 polos tiene $p = 2$.",
      detail: [
        String.raw`A $50\text{ Hz}$ un motor de $2$ polos ($p=1$) tiene sincronismo a $3\,000\text{ r/min}$; uno de $4$ polos ($p=2$) a $1\,500\text{ r/min}$; y uno de $6$ polos ($p=3$) a $1\,000\text{ r/min}$.`,
        String.raw`Algunos textos anglosajones usan $P$ para el total de polos y escriben $\frac{120\,f}{P}$, que da exactamente el mismo número.`,
      ],
    },
  ],
  // Hoja 1 · El rotor se queda atrás
  [
    {
      id: "por-que-no-alcanza",
      label: "¿Por qué un motor de inducción nunca alcanza la velocidad de sincronismo?",
      message: "Porque si girase a $n_1$ no habría movimiento relativo entre campo y jaula, ni fem inducida, ni par.",
      detail: [
        String.raw`Por la ley de Faraday, la tensión inducida en las barras del rotor es proporcional a la velocidad relativa $n_1 - n$. Si $n = n_1$, la corriente del rotor cae a cero y desaparece la fuerza de Laplace que lo impulsa.`,
        String.raw`Incluso en vacío necesita un pequeño deslizamiento ($s > 0$) para vencer rozamientos y ventilación.`,
      ],
    },
    {
      id: "frecuencia-rotor",
      label: "¿Por qué las corrientes del rotor tienen una frecuencia tan baja ($f_2 = s f$)?",
      message: "Porque desde el rotor el campo giratorio no pasa a $n_1$, sino a la velocidad relativa $n_1 - n$.",
      detail: [
        String.raw`En marcha nominal a $1\,440\text{ r/min}$ ($s = 0{,}04$) y red de $50\text{ Hz}$, el rotor solo ve pasar $0{,}04 \cdot 50 = 2\text{ ciclos por segundo}$. A frecuencia tan baja su reactancia $X_2 = 2\pi f_2 L_2$ es minúscula.`,
      ],
    },
  ],
  // Hoja 2 · Dos formas de crear un campo giratorio
  [
    {
      id: "inducido-vs-iman",
      label: "¿Qué diferencia esencial hay entre el rotor de una máquina síncrona y el de inducción?",
      message: "El rotor síncrono lleva su propio campo (imán o electroimán de c. c.) y gira a $n_1$; el de inducción necesita deslizar para inducirse.",
      detail: [
        String.raw`En la máquina síncrona el par aparece por alineación magnética entre dos campos que giran exactamente a la misma velocidad ($n = n_1$). En la asíncrona el estátor induce las corrientes de la jaula por efecto transformador, lo que exige $n < n_1$ en régimen motor.`,
      ],
    },
    {
      id: "generador-asincrono",
      label: "¿Puede una máquina de inducción funcionar también como generador?",
      message: "Sí: si una turbina empuja el rotor por encima del sincronismo ($n > n_1$), el deslizamiento se vuelve negativo y entrega potencia a la red.",
      detail: [
        String.raw`Aunque siga necesitando reactiva de la red o de condensadores para mantener el flujo magnetizante, al superar $n_1$ se invierte la fem del rotor y el par electromagnético pasa a frenar la turbina.`,
      ],
    },
  ],
  // Hoja 3 · Devanados distribuidos y armónicos
  [
    {
      id: "paso-acortado",
      label: "¿Qué se consigue repartiendo la fase en varias ranuras y acortando el paso?",
      message: "Suavizar la onda rectangular de fuerza magnetomotriz para que se parezca lo más posible a una senoide.",
      detail: [
        String.raw`Los escalones reducen drásticamente los armónicos de espacio ($5^\circ$, $7^\circ$, $11^\circ$…), que de otro modo provocarían pares parásitos, zumbidos y pérdidas adicionales en la jaula.`,
      ],
    },
    {
      id: "armonicos-corriente",
      label: "¿Cambian los armónicos de espacio cuando aumenta la carga del motor?",
      message: "No en proporción: la forma geométrica de la FMM la fija el bobinado; la corriente solo escala la amplitud total.",
      detail: [
        String.raw`Si sube la corriente del estátor, tanto el término fundamental como el $5^\circ$ o $7^\circ$ armónico espacial crecen en el mismo porcentaje, manteniendo idéntico su contenido relativo.`,
      ],
    },
  ],
  // Hoja 4 · Cómo se calcula: deslizamiento y frecuencia del rotor
  [
    {
      id: "deducir-polos",
      label: "Si el enunciado no da los polos pero dice $n_n = 1\,450\\text{ r/min}$ a $50\\text{ Hz}$, ¿cómo saco $n_1$?",
      message: "Busca la velocidad síncrona inmediatamente superior de $3\,000 / p$ ($3\,000$, $1\,500$, $1\,000$, $750$…).",
      detail: [
        String.raw`Como en marcha normal de motor el deslizamiento está entre el $1\,\%$ y el $6\,\%$, $1\,450\text{ r/min}$ corresponde sin duda a $n_1 = 1\,500\text{ r/min}$ ($4$ polos, $p = 2$).`,
      ],
    },
    {
      id: "porcentaje-s",
      label: "¿En las fórmulas pongo $s$ en tanto por uno o en tanto por ciento?",
      message: "Siempre en tanto por uno (adimensional): por ejemplo, $4\,\%$ entra como $s = 0{,}04$.",
      detail: [
        String.raw`Tanto en $f_2 = s\,f$ como en $n = n_1(1 - s)$ o en $R'_2/s$, usar $4$ en vez de $0{,}04$ multiplicaría el resultado por un factor $100$ erróneo.`,
      ],
    },
  ],
  // Hoja 5 · Reto: 2 Hz en el rotor
  [
    {
      id: "pista-m1",
      label: "Dame una pista para ajustar la velocidad del rotor",
      message: String.raw`Calcula primero $n_1 = \frac{60 \cdot 50}{2} = 1\,500\text{ r/min}$ y luego despeja $s = \frac{f_2}{f}$.`,
      detail: [
        String.raw`Con $f_2 = 2\text{ Hz}$ y $f = 50\text{ Hz}$, el deslizamiento es $s = \frac{2}{50} = 0{,}04$ ($4\,\%$). Por tanto, el rotor gira un $4\,\%$ por debajo de $1\,500\text{ r/min}$.`,
      ],
    },
    {
      id: "sentido-deslizamiento",
      label: "¿Por qué a $1\,500\\text{ r/min}$ dice que no se induce nada?",
      message: "Porque a $1\,500\text{ r/min}$ el deslizamiento es $s = 0$ y $f_2 = 0\text{ Hz}$.",
      detail: [
        String.raw`Para tener $f_2 = 2\text{ Hz}$ en la jaula, el rotor tiene que ir algo más despacio que el campo giratorio.`,
      ],
    },
  ],
];

export const M02_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Un transformador con el secundario girando
  [
    {
      id: "rama-carga",
      label: "¿Por qué la resistencia del rotor vale $R'_2/s$ en vez de $R'_2$?",
      message: "Porque la frecuencia y la fem del rotor cambian con $s$, pero al referirlo al estátor la potencia del entrehierro equivale a disipar en $R'_2/s$.",
      detail: [
        String.raw`Descomponiendo $\frac{R'_2}{s} = R'_2 + R'_2\frac{1 - s}{s}$, el primer término modela las pérdidas reales por efecto Joule en la jaula y el segundo representa la potencia mecánica útil entregada al eje.`,
      ],
    },
    {
      id: "sin-rfe",
      label: "¿Por qué este circuito omite la resistencia $R_{Fe}$ que sí tenía el transformador?",
      message: "Para simplificar el cálculo del par: las pérdidas en el hierro se descuentan aparte en el balance de potencias o dentro de las pérdidas fijas.",
      detail: [
        String.raw`La rama en paralelo conserva $X_\mu$ para generar el flujo y la corriente de magnetización, que en motores es mucho mayor que en transformadores.`,
      ],
    },
  ],
  // Hoja 1 · La curva par–velocidad
  [
    {
      id: "par-maximo",
      label: "¿De qué depende el par máximo y por qué no depende de $R'_2$?",
      message: String.raw`El valor del par máximo $M_{\max} = \frac{3\,U_{th}^2}{2\,\omega_1\left[R_{th} + \sqrt{R_{th}^2 + (X_{th} + X'_2)^2}\right]}$ no depende de $R'_2$, solo de la tensión y de las reactancias.`,
      detail: [
        String.raw`Cambiar la resistencia del rotor únicamente desplaza la velocidad (el deslizamiento $s_{\max}$) a la que ocurre ese máximo, sin cambiar su altura.`,
      ],
    },
    {
      id: "zona-estable",
      label: "¿Por qué la zona estable de trabajo está a la derecha del par máximo?",
      message: "Porque en ese tramo la pendiente es negativa: si la carga frena al motor, el motor responde dando más par.",
      detail: [
        String.raw`A la izquierda del par máximo (cerca del arranque) un frenazo hace caer el par del motor, lo que frena aún más el eje hasta calarlo si la carga no cede.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: par y corriente
  [
    {
      id: "u-fase-thevenin",
      label: "¿En el cálculo de Thévenin uso tensión de línea o de fase?",
      message: "Siempre de fase ($U_f = U_L / \\sqrt{3}$ si está en estrella), porque el circuito equivalente es monofásico.",
      detail: [
        String.raw`Luego la fórmula del par multiplica por $3$ delante de $U_{th}^2$ para sumar la contribución de las tres fases de la máquina.`,
      ],
    },
    {
      id: "arranque-s1",
      label: "¿Cómo se calculan el par y la corriente de arranque con el mismo circuito?",
      message: "Simplemente imponiendo $n = 0$, es decir, $s = 1$, de forma que $R'_2/s = R'_2$.",
      detail: [
        String.raw`A rotor parado la resistencia ficticia de carga mecánica $R'_2\frac{1-s}{s}$ vale cero y toda la potencia que pasa al rotor se disipa en el cobre de la jaula.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el punto de trabajo del ventilador
  [
    {
      id: "pista-m2",
      label: "Dame una pista para encontrar el punto de trabajo estable",
      message: "El equilibrio mecánico se alcanza exactamente donde la curva azul del motor corta a la curva naranja del ventilador.",
      detail: [
        String.raw`Si estás por debajo de esa velocidad, el par del motor supera al del ventilador y el grupo acelera hacia la derecha. Si te pasas, falta par y el ventilador frena el eje hasta el corte.`,
      ],
    },
    {
      id: "estabilidad-ventilador",
      label: "¿Cómo sé si el equilibrio es estable?",
      message: "Cuando la diferencia $M_{\\text{motor}} - M_{\\text{carga}}$ vale cero y la pendiente del motor es menor que la de la carga.",
      detail: [
        String.raw`A la derecha del corte el par del ventilador supera al del motor y devuelve la velocidad hacia atrás; a la izquierda ocurre lo contrario.`,
      ],
    },
  ],
];

export const M03_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · De la red al eje
  [
    {
      id: "orden-perdidas",
      label: "¿Por qué $P_{Cu1}$ y $P_{Fe}$ van antes del entrehierro y $P_{Cu2}$ después?",
      message: "Porque las pérdidas del estátor salen antes de que la potencia cruce el aire; las de la jaula ocurren ya en el rotor.",
      detail: [
        String.raw`La potencia que entra por bornes es $P_1 = \sqrt{3}\,U\,I\cos\varphi$. Tras restar $P_{Cu1} + P_{Fe}$ queda $P_a$, que es la única potencia electromagnética transmitida a través del entrehierro.`,
      ],
    },
    {
      id: "potencia-placa",
      label: "¿Qué potencia figura en la placa de características del motor?",
      message: "Siempre la potencia útil mecánica en el eje $P_u$, nunca la eléctrica absorbida $P_1$.",
      detail: [
        String.raw`Para hallar la potencia eléctrica que toma de la red y calcular la corriente de línea hay que dividir por el rendimiento: $P_1 = \frac{P_u}{\eta}$.`,
      ],
    },
  ],
  // Hoja 1 · La jaula se lleva s·Pa
  [
    {
      id: "mismo-par",
      label: "¿Por qué $P_a / \\omega_1$ da exactamente el mismo par que $P_{mi} / \\omega$?",
      message: "Porque $\\omega = \\omega_1(1 - s)$ y $P_{mi} = P_a(1 - s)$, de modo que el factor $(1 - s)$ se cancela.",
      detail: [
        String.raw`Por acción y reacción, el par que hace el campo del estátor sobre el rotor es igual al par electromagnético que recibe el rotor, aunque parte de la potencia de entrehierro ($s\,P_a$) se pierda en forma de calor en las barras.`,
      ],
    },
    {
      id: "calor-deslizamiento",
      label: "¿Por qué un deslizamiento grande recalienta el rotor aunque el par sea el mismo?",
      message: String.raw`Porque las pérdidas en la jaula son $P_{Cu2} = s\,P_a$: duplicar $s$ a igual par duplica el calor en el rotor.`,
      detail: [
        String.raw`Por eso los motores de jaula estándar no pueden trabajar en régimen continuo con deslizamientos del $15\text{–}20\,\%$: fundirían o dañarían el aislamiento cercano.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: balance de potencias
  [
    {
      id: "omega-rad",
      label: "¿En qué unidades va $\\omega$ al calcular el par $M = P / \\omega$?",
      message: "En radianes por segundo ($\text{rad/s}$): $\\omega = \\frac{2\\pi\\,n}{60}$, para que el par salga en $\\text{N}\\cdot\\text{m}$.",
      detail: [
        String.raw`Con la potencia en vatios ($\text{W}$) y la velocidad angular en $\text{rad/s}$, la relación $M = P / \omega$ da directamente $\text{N}\cdot\text{m}$.`,
      ],
    },
    {
      id: "cuando-pmec",
      label: "¿Qué hago si en el problema desprecian $P_{mec}$ o dicen «pérdidas de vacío»?",
      message: "Si desprecian rozamientos y ventilación, entonces $P_{mi} = P_u$. Si dan $P_0 = P_{Fe} + P_{mec}$, suele especificarse cuánto corresponde a cada parte.",
      detail: [
        String.raw`Lee con cuidado qué pérdidas están incluidas en cada ensayo: $P_{Fe}$ sale de $P_1$ hacia $P_a$, mientras que $P_{mec}$ sale al final desde $P_{mi}$ hacia $P_u$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: reparte la potencia del entrehierro
  [
    {
      id: "pista-m3",
      label: "Dame una pista para colocar la frontera en la lupa",
      message: String.raw`Calcula el deslizamiento $s = \frac{1\,500 - 1\,440}{1\,500}$: esa misma fracción de $P_a$ es la que se pierde en la jaula.`,
      detail: [
        String.raw`A $1\,440\text{ r/min}$ con $4$ polos ($n_1 = 1\,500\text{ r/min}$), el deslizamiento es $s = 0{,}04$ ($4\,\%$). Por tanto, en la lupa debes fijar el $4\,\%$ a la jaula ($480\text{ W}$) y el $96\,\%$ restante ($11\,520\text{ W}$) al eje.`,
      ],
    },
    {
      id: "lupa-20",
      label: "¿Por qué la barra inferior solo llega hasta el $20\\,\\%$?",
      message: "Porque en un motor real de inducción el deslizamiento de trabajo es tan pequeño que en la barra completa apenas se vería.",
      detail: [
        String.raw`Ampliando el último quinto de $P_a$ puedes ajustar con precisión porcentajes del orden de $1\text{–}6\,\%$ sin confundirlos visualmente.`,
      ],
    },
  ],
];

export const M04_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Cerca del sincronismo, una recta
  [
    {
      id: "cuando-lineal",
      label: "¿Hasta qué deslizamiento es buena aproximación la recta $M / M_n = s / s_n$?",
      message: "Desde el vacío hasta algo por encima del par nominal (típico $s$ hasta el $5\text{–}8\,\%$); cerca del par máximo ya se curva.",
      detail: [
        String.raw`Mientras $R'_2/s \gg (R_{th} + X_{th} + X'_2)$, el denominador de la fórmula de par queda dominado por $(R'_2/s)^2$, y el cociente $(R'_2/s) / (R'_2/s)^2$ resulta lineal en $s$.`,
      ],
    },
    {
      id: "corriente-lineal",
      label: "¿La corriente del rotor también crece proporcionalmente a $s$ en esta zona?",
      message: "Sí: como $E'_2$ es casi constante frente a $R'_2/s$, la corriente $I'_2 \\approx U_{th} / (R'_2/s)$ crece de forma casi lineal con $s$.",
      detail: [
        String.raw`En la corriente total del estátor $\vec{I}_1 = \vec{I}_0 + \vec{I}'_2$ hay que tener en cuenta la componente magnetizante $\vec{I}_0$ en cuadratura, por lo que $I_1$ no es proporcional a la carga cerca del vacío.`,
      ],
    },
  ],
  // Hoja 1 · Si baja la tensión
  [
    {
      id: "caida-cuadratica",
      label: "¿Por qué si la tensión baja un $10\\,\\%$ el par cae casi un $19\\,\\%$?",
      message: "Porque el par electromagnético es proporcional al cuadrado de la tensión ($0{,}9^2 = 0{,}81$).",
      detail: [
        String.raw`Al bajar la tensión cae el flujo y también la fem inducida en la jaula; el producto de ambos da un factor $U^2$. Por eso los motores sufren mucho en líneas débiles o arranques largos.`,
      ],
    },
    {
      id: "calienta-tension-baja",
      label: "¿Por qué una tensión más baja calienta más el motor si mueve la misma carga?",
      message: "Porque para dar el mismo par con menos flujo tiene que aumentar el deslizamiento y circular más corriente.",
      detail: [
        String.raw`Con $M$ fijo, $s \propto 1/U^2$ y el calor en la jaula ($s\,P_a$) y en el cobre del estátor ($I_1^2 R_1$) sube con rapidez.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: velocidad con otra carga u otra tensión
  [
    {
      id: "formula-combinada",
      label: "¿Puedo combinar un cambio de par de carga y un cambio de tensión en un solo paso?",
      message: String.raw`Sí: usando $\frac{s'}{s} = \frac{M'}{M}\left(\frac{U}{U'}\right)^2$ mientras ambos puntos sigan en la zona lineal.`,
      detail: [
        String.raw`Comprueba al final que el nuevo deslizamiento $s'$ sigue siendo pequeño (por debajo de $\sim 8\text{–}10\,\%$); si creciera mucho habría que pasar al circuito equivalente completo.`,
      ],
    },
    {
      id: "carga-cuadratica",
      label: "¿Qué cambia si la carga no es de par constante sino un ventilador ($M \\propto n^2$)?",
      message: "Que al caer un poco la velocidad también baja el par que pide el ventilador, así que el deslizamiento sube algo menos.",
      detail: [
        String.raw`En cambio, en cintas transportadoras o elevadores el par resistente es constante y todo el reajuste de par tiene que venir de aumentar $s$.`,
      ],
    },
  ],
  // Hoja 3 · Reto: la tensión cae al 80 %
  [
    {
      id: "pista-m4",
      label: "Dame una pista para hallar la nueva velocidad con el $80\\,\\%$ de tensión",
      message: String.raw`Calcula el deslizamiento nominal $s_n = \frac{1\,500 - 1\,452}{1\,500} = 0{,}032$ y divídelo entre $0{,}8^2 = 0{,}64$.`,
      detail: [
        String.raw`Para mantener el par nominal ($M' = M_n$) con tensión $0{,}8\,U_n$, el deslizamiento debe subir a $s' = \frac{0{,}032}{0{,}64} = 0{,}05$ ($5\,\%$). A ese deslizamiento la velocidad baja a $1\,500\,(1 - 0{,}05) = 1\,425\text{ r/min}$.`,
      ],
    },
    {
      id: "recta-m4",
      label: "¿Por qué la recta morada tiene menor pendiente que la azul?",
      message: "Porque al caer la tensión al $80\\,\\%$, a cualquier deslizamiento el motor solo entrega el $64\\,\\%$ del par que daba a tensión nominal.",
      detail: [
        String.raw`Para alcanzar otra vez la línea horizontal de la carga ($M/M_n = 1$), el punto de trabajo tiene que deslizarse hacia la izquierda hasta un deslizamiento mayor.`,
      ],
    },
  ],
];

export const M05_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Dos tensiones en la placa
  [
    {
      id: "cual-tension-bobina",
      label: "¿Cómo recuerdo qué número de la placa es la tensión de cada bobina?",
      message: "Siempre la tensión menor de la placa: en «230/400 V» cada devanado aguanta $230\text{ V}$; en «400/690 V» aguanta $400\text{ V}$.",
      detail: [
        String.raw`El número mayor ($\sqrt{3}$ veces el menor) es simplemente la tensión de línea a la que se puede conectar ese motor cuando lo pones en estrella.`,
      ],
    },
    {
      id: "potencia-igual-yd",
      label: "¿Da más potencia el motor en triángulo que en estrella si está bien conectado?",
      message: "No: si cada conexión se usa en su red correspondiente (p. ej. estrella en $400\text{ V}$ y triángulo en $230\text{ V}$ para un 230/400 V), la potencia y el par son los mismos.",
      detail: [
        String.raw`En ambos casos cada bobina ve exactamente sus $230\text{ V}$ y lleva su misma corriente nominal de bobina; lo que cambia es la corriente que pide de la línea.`,
      ],
    },
  ],
  // Hoja 1 · Arranque estrella-triángulo
  [
    {
      id: "por-que-un-tercio",
      label: "¿Por qué la corriente de línea en estrella cae a un tercio y no a $1/\\sqrt{3}$?",
      message: "Porque por cada bobina baja $\\sqrt{3}$ veces al bajar la tensión, y además en estrella $I_L = I_{\\text{bob}}$ mientras en triángulo $I_L = \\sqrt{3}\\,I_{\\text{bob}}$.",
      detail: [
        String.raw`Al multiplicar ambos factores $\frac{1}{\sqrt{3}} \cdot \frac{1}{\sqrt{3}}$, la corriente tomada de la red en el arranque queda dividida exactamente entre $3$.`,
      ],
    },
    {
      id: "arrancar-con-carga",
      label: "¿Por qué a veces no se puede arrancar en estrella-triángulo?",
      message: "Porque el par de arranque también cae a un tercio; si la carga pide más par al arrancar, el motor se queda clavado.",
      detail: [
        String.raw`El arrancador estrella-triángulo es ideal para bombas o ventiladores que arrancan casi en vacío, pero no para cintas cargadas o compresores con alto par resistente inicial.`,
      ],
    },
  ],
  // Hoja 2 · Otros cambios de placa
  [
    {
      id: "60-a-50hz",
      label: "¿Por qué al pasar de $60\\text{ Hz}$ a $50\\text{ Hz}$ hay que bajar la tensión en $5/6$?",
      message: "Para mantener constante el cociente $U/f$, que es el que fija el flujo magnético en el entrehierro.",
      detail: [
        String.raw`Si mantuvieras la tensión de $60\text{ Hz}$ en una red de $50\text{ Hz}$, el flujo subiría un $20\,\%$, saturaría el hierro y dispararía la corriente magnetizante.`,
        String.raw`Bajando $U$ a $5/6$, el par nominal se conserva, mientras que la velocidad y la potencia útil ($P = M\omega$) quedan multiplicadas por $5/6$.`,
      ],
    },
    {
      id: "media-carga",
      label: "¿Se puede calcular la corriente a media carga suponiendo el mismo $\\cos\\varphi$ y $\\eta$ de placa?",
      message: "No es exacto: a poca carga la componente magnetizante $I_0$ pesa mucho más y el factor de potencia baja notablemente.",
      detail: [
        String.raw`Por eso los catálogos publican el rendimiento y $\cos\varphi$ específicos al $75\,\%$ y al $50\,\%$ de carga; solo con ellos se estima bien $I$ a carga parcial.`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: arranque directo y estrella-triángulo
  [
    {
      id: "kI-kM",
      label: "¿Qué significan las relaciones $I_a/I_n$ y $M_a/M_n$ en los catálogos?",
      message: "Son múltiplos respecto a los valores nominales en arranque directo (p. ej. $I_a/I_n = 6{,}5$ y $M_a/M_n = 2{,}1$).",
      detail: [
        String.raw`Para hallar corriente y par en estrella-triángulo se calculan primero los de arranque directo en triángulo y después se dividen ambos entre $3$.`,
      ],
    },
    {
      id: "momento-conmutacion",
      label: "¿Cuándo se conmuta de estrella a triángulo durante el arranque?",
      message: "Cuando el motor ya ha acelerado cerca de su velocidad de régimen en estrella (típicamente al $75\text{–}85\,\%$ de $n_n$).",
      detail: [
        String.raw`Si se cambia demasiado pronto sigue habiendo un pico fuerte de corriente al cerrar en triángulo; si se tarda demasiado con carga, puede no terminar de acelerar.`,
      ],
    },
  ],
  // Hoja 4 · Reto: conecta el motor
  [
    {
      id: "pista-m5",
      label: "Dame una pista para elegir arranque y marcha",
      message: "Un motor de «400/690 V» tiene sus bobinas aisladas para $400\\text{ V}$, así que en una red de $400\\text{ V}$ su conexión de trabajo debe ser triángulo.",
      detail: [
        String.raw`Como en marcha trabaja en triángulo, podemos arrancarlo en estrella para reducir la corriente y el par iniciales a un tercio, y conmutar luego a triángulo.`,
      ],
    },
    {
      id: "dejarlo-en-estrella",
      label: "¿Qué pasaría si dejara un motor 400/690 V siempre en estrella en una red de 400 V?",
      message: "Cada bobina recibiría $400/\\sqrt{3} \\approx 231\\text{ V}$ en vez de $400\\text{ V}$, y su par máximo caería a un tercio.",
      detail: [
        String.raw`Al intentar dar la potencia nominal con el par reducido, el deslizamiento y la corriente por las bobinas subirían demasiado y el motor se quemaría.`,
      ],
    },
  ],
];

export const M06_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Jaula o rotor bobinado
  [
    {
      id: "resistencias-bobinado",
      label: "¿Por qué añadir resistencias en el rotor bobinado aumenta el par de arranque?",
      message: "Porque sube la resistencia total del circuito rotórico y desplaza el par máximo hacia deslizamientos mayores (cerca de $s = 1$).",
      detail: [
        String.raw`Además de dar mucho más par en el instante inicial, la impedancia adicional limita la corriente absorbida de la red durante el arranque. Una vez en marcha, las resistencias se cortocircuitan para evitar pérdidas.`,
      ],
    },
    {
      id: "jaula-doble",
      label: "¿Cómo consiguen algunas jaulas arrancar bien sin anillos rozantes?",
      message: "Mediante barras profundas o doble jaula, aprovechando que en el arranque $f_2 = 50\\text{ Hz}$ y el efecto pelicular empuja la corriente a la parte exterior más resistiva.",
      detail: [
        String.raw`En marcha normal ($f_2 \approx 2\text{ Hz}$) la reactancia es casi nula y la corriente reparte por toda la barra de baja resistencia.`,
      ],
    },
  ],
  // Hoja 1 · Deslizamiento pequeño, rendimiento alto
  [
    {
      id: "cota-rendimiento",
      label: "¿Por qué el rendimiento nunca puede superar $1 - s$?",
      message: String.raw`Porque incluso ignorando el estátor, el hierro y los rozamientos, la relación solo entre eje y entrehierro ya vale $\frac{P_{mi}}{P_a} = 1 - s$.`,
      detail: [
        String.raw`Si un motor gira con $s = 0{,}20$ ($20\,\%$ de deslizamiento), al menos un $20\,\%$ de la potencia que cruza el entrehierro se pierde en la jaula, haciendo imposible superar el $80\,\%$ de rendimiento.`,
      ],
    },
    {
      id: "s-cero",
      label: "¿Por qué a $s = 0$ el rendimiento teórico sería $100\\,\\%$ pero el par es cero?",
      message: "Porque el cociente $P_{mi}/P_a$ tiende a $1$, pero tanto $P_a$ como el par se anulan al desaparecer las corrientes inducidas.",
      detail: [
        String.raw`Un motor real trabaja en un punto de equilibrio muy próximo a $s = 0$ ($1\text{–}5\,\%$) donde aún induce suficiente corriente para dar el par nominal con pérdidas bajas.`,
      ],
    },
  ],
  // Hoja 2 · La corriente de vacío y el entrehierro
  [
    {
      id: "entrehierro-trafo",
      label: "¿Por qué un motor pide $1/3$ de $I_n$ en vacío mientras un transformador solo pide un $2\\text{–}4\\,\\%$?",
      message: "Porque el flujo del motor tiene que atravesar dos veces el aire del entrehierro entre estátor y rotor.",
      detail: [
        String.raw`La permeabilidad magnética del aire es miles de veces menor que la del acero al silicio; aunque el entrehierro mida apenas unas décimas de milímetro, domina la reluctancia del circuito magnético.`,
      ],
    },
    {
      id: "cosphi-vacio",
      label: "¿Por qué el factor de potencia de un motor es tan malo cuando trabaja en vacío?",
      message: "Porque la corriente activa es minúscula (solo pérdidas) mientras la corriente reactiva magnetizante $I_\\mu$ sigue siendo grande y casi fija.",
      detail: [
        String.raw`Al ser $I_\mu$ casi perpendicular a la tensión, $\cos\varphi$ en vacío suele caer por debajo de $0{,}2\text{–}0{,}3$, aunque el motor esté sano.`,
      ],
    },
  ],
  // Hoja 3 · Refrigeración y grado IP
  [
    {
      id: "variador-baja-vel",
      label: "¿Por qué un motor autoventilado se sobrecalienta si gira despacio con variador?",
      message: "Porque el ventilador va solidario al eje: a la mitad de velocidad el caudal de aire cae drásticamente mientras el par y la corriente pueden seguir siendo nominales.",
      detail: [
        String.raw`Si va a trabajar mucho tiempo a baja frecuencia con par constante, hace falta reducir el par admisible o instalar un motoventilador independiente (refrigeración forzada).`,
      ],
    },
    {
      id: "cifras-ip",
      label: "¿Qué indica exactamente cada cifra de un grado de protección como IP55?",
      message: "La primera cifra ($0\text{–}6$) indica protección frente a sólidos y polvo; la segunda ($0\text{–}9$) frente al agua.",
      detail: [
        String.raw`En IP55 el primer $5$ garantiza protección contra depósitos perjudiciales de polvo y el segundo $5$ frente a chorros de agua desde cualquier dirección.`,
      ],
    },
  ],
  // Hoja 4 · Tamaño constructivo
  [
    {
      id: "altura-eje",
      label: "¿Para qué sirve normalizar la altura de eje $H$ (63, 71, 80, 132…)?",
      message: "Para garantizar intercambiabilidad mecánica: dos motores de distintos fabricantes con igual tamaño tienen la misma altura de eje y patas equivalentes.",
      detail: [
        String.raw`Así se puede sustituir un motor averiado por otro de otra marca sin rehacer la bancada ni realinear desde cero los acoplamientos.`,
      ],
    },
    {
      id: "tamano-par",
      label: "¿Por qué un motor de $11\\text{ kW}$ y $6$ polos es mucho más grande que uno de $11\\text{ kW}$ y $2$ polos?",
      message: "Porque el tamaño físico de una máquina eléctrica lo manda el par ($M = P/\\omega$), no la potencia.",
      detail: [
        String.raw`Al girar a un tercio de la velocidad ($1\,000$ frente a $3\,000\text{ r/min}$), el motor de $6$ polos debe producir el triple de par para entregar los mismos $11\text{ kW}$, y el par es proporcional al volumen del rotor ($D^2 L$).`,
      ],
    },
  ],
];
