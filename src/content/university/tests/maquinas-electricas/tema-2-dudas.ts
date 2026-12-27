import { duda, type TestDoubts } from "./duda";

/** Tema 2. Máquinas síncronas: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "t2-velocidad": [
    {
      at: 1,
      doubts: [
        duda(
          "t2-velocidad-60",
          "¿De dónde sale el 60 · f / p?",
          [
            { say: "Vemos que en una máquina de un par de polos, una vuelta del rotor induce un ciclo completo de tensión." },
            { say: "Con p pares de polos, en cada vuelta pasan p polos norte por delante de cada bobina: salen p ciclos por vuelta." },
            {
              say: "Así que la frecuencia es los pares de polos por las vueltas por segundo. Pasamos a vueltas por minuto multiplicando por 60:",
              tex: String.raw`f = p \cdot \frac{n}{60} \paso{Despejo n} n = \frac{60 \cdot f}{p}`,
            },
          ],
          "Cada vuelta da p ciclos: la velocidad es 60 · f / p.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t2-velocidad-pares",
          "¿Por qué dividimos los polos entre dos?",
          [
            { say: "Los polos van siempre por parejas: un norte y un sur." },
            { say: "Un ciclo de tensión lo da un par de polos, no un polo solo; por eso la fórmula usa pares.", tex: String.raw`p = \frac{24}{2} = 12` },
          ],
          "24 polos son 12 pares.",
        ),
      ],
    },
  ],
  "t2-turbo": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-turbo-centrifuga",
          "¿Por qué la fuerza centrífuga va con el cuadrado de la velocidad?",
          [
            { say: "Para que una masa gire en círculo, algo tiene que tirar de ella hacia el centro." },
            { say: "Si gira el doble de rápido, recorre el doble de camino y cambia de dirección el doble de veces por segundo: hace falta el cuádruple de fuerza.", tex: String.raw`F = m \cdot \omega^2 \cdot r \paso{Doble de velocidad} m \cdot (2 \cdot \omega)^2 \cdot r = 4 \cdot m \cdot \omega^2 \cdot r` },
            { say: "Por eso, para aguantarla a 3 000 r/min, recortamos el radio." },
          ],
          "F = m · ω² · r: a mucha velocidad, poco radio.",
        ),
      ],
    },
  ],
  "t2-fasorial": [
    {
      at: 1,
      doubts: [
        duda(
          "t2-fasorial-kw",
          "¿Qué es el kw que aparece en la fórmula?",
          [
            { say: "En el transformador cada espira abraza todo el flujo a la vez. En una máquina el devanado va repartido en varias ranuras y las tensiones de cada bobina no están en fase." },
            { say: "Al sumarlas como fasores, el total es algo menor que la suma aritmética." },
            { say: "kw, el factor de devanado, es ese «algo menor»: suele valer entre 0,85 y 0,95.", tex: String.raw`E_0 = 4{,}44 \cdot f \cdot N \cdot k_w \cdot \Phi; \quad k_w \approx 0{,}85 \text{ a } 0{,}95` },
          ],
          "kw corrige la fórmula del 4,44 porque el devanado está repartido.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t2-fasorial-reaccion",
          "¿Por qué la reacción de inducido se puede poner como una reactancia?",
          [
            { say: "La corriente del estátor crea un campo que gira con el del rotor y se le suma." },
            { say: "Ese campo es proporcional a la corriente, y la tensión que induce va 90° adelantada a ella." },
            { say: "Una tensión proporcional a la corriente y 90° adelantada es justo lo que hace una reactancia." },
          ],
          "Reacción de inducido y dispersión se suman en una sola reactancia, la síncrona.",
        ),
      ],
    },
  ],
  "t2-cede-q": [
    {
      at: 1,
      doubts: [
        duda(
          "t2-cede-formula",
          "¿De dónde sale la fórmula de la reactiva?",
          [
            { say: "Tomamos la tensión de red como referencia y despejamos la corriente del circuito equivalente:", tex: String.raw`\vec I = \frac{\vec E_0 - \vec U}{j \cdot X_s}` },
            {
              say: "Partimos E_0 en dos trozos respecto a U: uno alineado con ella y otro a 90°.",
              tex: String.raw`\vec E_0 = E_0 \cdot \cos\delta + j \cdot E_0 \cdot \operatorname{sen}\delta`,
            },
            {
              say: "Dividir entre j · X_s gira 90° hacia atrás. El trozo alineado de E_0 − U da la parte de la corriente que va 90° retrasada respecto a U, que es la que lleva la reactiva:",
              tex: String.raw`I \cdot \operatorname{sen}\varphi = \frac{E_0 \cdot \cos\delta - U}{X_s}`,
            },
            {
              say: "La reactiva por fase es U por esa parte de la corriente. Multiplicamos por 3 por las tres fases:",
              tex: String.raw`Q = 3 \cdot U \cdot I \cdot \operatorname{sen}\varphi \paso{Sustituyo} Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s}`,
            },
          ],
          "Q depende de cuánto supera E_0 · cos δ a la tensión de la red.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t2-cede-sobreexcitado",
          "¿Qué significa sobreexcitado?",
          [
            { say: "Comparamos la tensión interna con la de la red: depende de la corriente de excitación." },
            { say: "Si damos más excitación de la que hace falta para que E_0 · cos δ iguale a U, la máquina está sobreexcitada." },
          ],
          "Sobreexcitado: cede reactiva; subexcitado: la absorbe.",
        ),
      ],
    },
  ],
  "t2-excitacion": [
    {
      at: 1,
      doubts: [
        duda(
          "t2-excitacion-p-fija",
          "¿Por qué la potencia activa no cambia si subimos la excitación?",
          [
            { say: "Por el principio de conservación: la potencia activa que sale por los bornes entra por el eje." },
            { say: "Si la turbina da la misma potencia, la máquina solo puede entregar esa (menos las pérdidas).", tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta = P_{turbina}` },
            { say: "La excitación no aporta energía mecánica: solo cambia el flujo." },
          ],
          "La activa la manda la turbina; la excitación, la reactiva.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t2-excitacion-proyeccion",
          "¿Por qué crece E_0 · cos δ si δ baja y E_0 sube?",
          [
            { say: "Pensamos en el extremo del fasor E_0: su altura, E_0 · sen δ, se queda fija porque la potencia no cambia." },
            { say: "Al crecer E_0 con la altura fija, el extremo solo puede moverse en horizontal, alejándose: la proyección horizontal crece.", tex: String.raw`E_0 \cdot \operatorname{sen}\delta = \text{cte}
                E_0 \cdot \cos\delta = \sqrt{E_0^2 - (E_0 \cdot \operatorname{sen}\delta)^2} \paso{Crece E_0, lo de dentro de la raíz crece} E_0 \cdot \cos\delta \text{ sube}` },
          ],
          "El extremo de E_0 se mueve por una recta horizontal: crece la reactiva.",
        ),
      ],
    },
  ],
  "t2-mas-p": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-mas-p-adelanta",
          "¿Por qué el rotor se adelanta pero no se acelera para siempre?",
          [
            { say: "Al principio el par de la turbina gana al del generador y el rotor gana un poco de velocidad." },
            { say: "Al adelantarse, el ángulo crece y el generador frena más, porque su par va con el seno del ángulo.", tex: String.raw`P = P_{\text{máx}} \cdot \operatorname{sen}\delta` },
            { say: "Cuando los dos pares se igualan, el rotor vuelve a girar a la velocidad de la red, pero con un ángulo mayor." },
          ],
          "Más turbina: mismo giro, más ángulo, más potencia.",
        ),
      ],
    },
  ],
  "t2-regulador": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-regulador-ie",
          "¿Por qué no se regula la tensión con la velocidad?",
          [
            { say: "Conectados a la red, la velocidad está fijada por la frecuencia: no podemos moverla." },
            { say: "En la fórmula de la tensión interna solo queda libre el flujo, y el flujo lo da la corriente de excitación." },
          ],
          "La tensión se regula con la excitación; la velocidad, con la turbina.",
        ),
      ],
    },
  ],
  "t2-sobreexcitado": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-sobre-saturacion",
          "¿Por qué cada voltio cuesta más corriente pasado el codo?",
          [
            { say: "Miramos la curva de vacío: al principio es una recta, porque casi toda la fuerza magnetomotriz se la lleva el entrehierro." },
            { say: "Al saturarse el hierro, también él pide fuerza magnetomotriz y la curva se tumba." },
          ],
          "Saturado, la tensión crece poco aunque la excitación crezca mucho.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t2-sobre-calor",
          "¿Por qué el límite es el calor del rotor?",
          [
            { say: "Las pérdidas del devanado de excitación van con el cuadrado de su corriente." },
            { say: "El aislamiento aguanta una temperatura máxima: eso fija una corriente de excitación máxima.", tex: String.raw`P_{Cu,\,rotor} = R_e \cdot I_e^2` },
          ],
          "Mucha reactiva cedida = mucha excitación = rotor caliente.",
        ),
      ],
    },
  ],
  "t2-trafo": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-trafo-consume",
          "¿Por qué el transformador consume reactiva?",
          [
            { say: "Por su reactancia de dispersión pasa toda la corriente de la carga." },
            { say: "Una reactancia guarda y devuelve energía en su campo magnético en cada ciclo: es potencia reactiva." },
            { say: "Como en cualquier reactancia, vale X · I² por fase.", tex: String.raw`Q_T = 3 \cdot X_T \cdot I^2` },
          ],
          "La dispersión del transformador consume reactiva con la carga.",
        ),
      ],
    },
  ],
  "t2-limite": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-limite-90",
          "¿Por qué más allá de 90° se pierde el sincronismo?",
          [
            { say: "Imaginamos que la turbina empuja un poco más: el rotor se adelanta y el ángulo crece." },
            { say: "Por debajo de 90°, más ángulo da más potencia eléctrica: el generador frena más y se equilibra." },
            { say: "Por encima de 90°, más ángulo da menos potencia: el generador frena menos, el rotor se adelanta aún más y no hay vuelta atrás.", tex: String.raw`\frac{dP}{d\delta} = P_{\text{máx}} \cdot \cos\delta \paso{Cambia de signo en 90 grados} \cos\delta > 0 \iff \delta < 90^\circ` },
          ],
          "El equilibrio solo es estable donde la curva P(δ) sube: δ < 90°.",
        ),
      ],
    },
  ],
  "t2-motor": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-motor-signo",
          "¿Por qué el ángulo sale negativo?",
          [
            { say: "Tomamos como positiva la potencia que la máquina entrega a la red. Como motor la absorbe: es negativa." },
            { say: "En la fórmula todo lo demás es positivo, así que el signo solo puede venir del seno.", tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta < 0 \;\Rightarrow\; \operatorname{sen}\delta < 0` },
          ],
          "Motor: δ < 0, la tensión interna va retrasada.",
        ),
      ],
    },
  ],
  "t2-subexcitar": [
    {
      at: 4,
      doubts: [
        duda(
          "t2-subexcitar-margen",
          "¿Qué quiere decir menos margen?",
          [
            { say: "El margen es lo que le queda al ángulo hasta los 90°, donde la potencia es máxima.", tex: String.raw`\text{margen} = 90^\circ - \delta` },
            { say: "Si trabajamos cerca de 90°, un golpe de carga o una caída de tensión pueden pasarlo y la máquina pierde el sincronismo." },
          ],
          "Subexcitado, la máquina está más cerca de perder el sincronismo.",
        ),
      ],
    },
  ],
  "t2-macizo": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-macizo-flujo",
          "¿Por qué el rotor ve un flujo constante?",
          [
            { say: "Nos subimos al rotor: el campo del estátor gira a la misma velocidad que nosotros." },
            { say: "Desde ahí el campo parece quieto. Sin cambio de flujo no se induce tensión ni hay corrientes de Foucault.", tex: String.raw`n = n_1 \;\Rightarrow\; \frac{d\Phi_{\text{rotor}}}{dt} = 0` },
          ],
          "En sincronismo, para el rotor el campo está quieto.",
        ),
      ],
    },
  ],
  "t2-onda-salientes": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-salientes-aire",
          "¿Por qué casi toda la fuerza magnetomotriz se gasta en el entrehierro?",
          [
            {
              say: "Comparamos las reluctancias del camino: la del aire y la del hierro.",
              tex: String.raw`R_m = \frac{l}{\mu \cdot S}`,
            },
            { say: "El hierro tiene una permeabilidad miles de veces la del aire. Aunque el entrehierro mida unos milímetros y el hierro casi un metro, el aire tiene más reluctancia." },
            { say: "La fuerza magnetomotriz se reparte como la tensión entre resistencias en serie: casi toda cae en el entrehierro." },
          ],
          "El entrehierro manda: su anchura decide la inducción en cada punto.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t2-salientes-entrehierro",
          "¿Por qué no se deja el entrehierro igual en todo el polo?",
          [
            { say: "Con el entrehierro igual, la inducción sería la misma bajo todo el polo y caería de golpe en los bordes: una onda casi rectangular." },
            { say: "Una onda rectangular lleva muchos armónicos, y la tensión inducida saldría con esa misma forma." },
            { say: "Ensanchando el entrehierro poco a poco hacia los bordes, la inducción baja suavemente desde el centro: la onda se redondea hacia una senoide." },
          ],
          "La forma de la cara del polo da forma a la onda de tensión.",
        ),
      ],
    },
  ],
  "t2-onda-cilindrico": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-cilindrico-escalera",
          "¿Por qué la escalera se parece a una senoide?",
          [
            { say: "Cada ranura con corriente añade un salto a la fuerza magnetomotriz." },
            { say: "Si repartimos las ranuras solo en parte del polo y dejamos el centro sin ranuras, los escalones suben poco a poco y arriba queda una meseta." },
            { say: "Cuantos más escalones, más se suaviza la forma y menos armónicos tiene." },
          ],
          "Repartir el devanado en ranuras aproxima la senoide.",
        ),
      ],
    },
  ],
  "t2-pendulares": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-pendulares-ecuacion",
          "¿Qué es cada término de la ecuación?",
          [
            { say: "Δδ es cuánto se separa el ángulo de su nuevo valor de equilibrio. J · d²Δδ/dt² es la inercia: cuánto le cuesta al rotor cambiar de ritmo." },
            { say: "D · dΔδ/dt es el amortiguamiento: frena en proporción a la velocidad relativa, como un amortiguador de coche." },
            { say: "K · Δδ es el par sincronizante: tira hacia el ángulo de equilibrio como un muelle.", tex: String.raw`J \cdot \frac{d^2 \Delta\delta}{dt^2} + D \cdot \frac{d\Delta\delta}{dt} + K \cdot \Delta\delta = 0` },
          ],
          "Es la ecuación de un muelle con masa y amortiguador.",
        ),
      ],
    },
  ],
  "t2-par-amortiguador": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-amortiguador-induccion",
          "¿Por qué se parece a un motor de inducción?",
          [
            { say: "Vemos que la jaula del amortiguador es como la del rotor de un motor de inducción." },
            { say: "Solo da par si hay deslizamiento, y con deslizamientos pequeños el par es proporcional a él.", tex: String.raw`M_a \approx D \cdot (n_1 - n)` },
          ],
          "El amortiguador es una jaula de inducción que solo trabaja si el rotor se aparta del sincronismo.",
        ),
      ],
    },
  ],
  "t2-amortiguador-regimen": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-amortiguador-sin-tension",
          "¿Por qué no se induce tensión si las barras están dentro del campo?",
          [
            { say: "Se induce tensión cuando cambia el flujo que abraza cada espira que forman las barras con los anillos." },
            { say: "En sincronismo, cada barra ve siempre la misma inducción: el flujo que abraza no cambia." },
          ],
          "Sin variación de flujo no hay tensión inducida.",
        ),
      ],
    },
  ],
  "t2-amortiguador-cuando": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-amortiguador-desequilibrio",
          "¿Por qué trabaja con cargas desequilibradas?",
          [
            { say: "Una carga desequilibrada se descompone en un sistema directo y otro inverso." },
            { say: "El inverso crea un campo que gira en sentido contrario: respecto al rotor va al doble de la velocidad de sincronismo." },
            { say: "Ese campo induce corrientes en la jaula, que lo atenúan." },
          ],
          "El campo inverso no gira con el rotor: el amortiguador lo nota.",
        ),
      ],
    },
  ],
  "t2-cortocircuito": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-cc-desmagnetizante",
          "¿Por qué la reacción es desmagnetizante?",
          [
            { say: "La corriente va 90° retrasada respecto a la tensión interna, por ser casi solo reactancia." },
            { say: "Con ese retraso, su campo queda alineado con el del rotor pero en sentido contrario." },
          ],
          "Una corriente inductiva resta flujo al rotor.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t2-cc-recta",
          "¿Por qué no satura?",
          [
            { say: "El flujo que queda es solo el necesario para vencer la pequeña dispersión del estátor." },
            { say: "Es mucho menor que el de vacío a tensión nominal: el hierro trabaja en la parte recta de la curva." },
          ],
          "Sin saturación, la corriente es proporcional a la excitación.",
        ),
      ],
    },
  ],
  "t2-potier": [
    {
      at: 2,
      doubts: [
        duda(
          "t2-potier-alineado",
          "¿Por qué con carga inductiva pura todo queda alineado?",
          [
            { say: "La corriente va 90° retrasada respecto a la tensión." },
            { say: "La caída en una reactancia va 90° adelantada a la corriente: queda en fase con la tensión y se suma en línea recta." },
            { say: "Y la fuerza magnetomotriz de la corriente queda en la misma línea que la del rotor, pero en contra: se resta sin ángulos." },
          ],
          "Con φ = 90° las sumas de fasores se vuelven sumas de números.",
        ),
      ],
    },
  ],
  "t2-potier-obtiene": [
    {
      at: 1,
      doubts: [
        duda(
          "t2-potier-catetos",
          "¿Qué nos dice cada cateto?",
          [
            { say: "El vertical es la caída en la reactancia de dispersión con la corriente nominal: dividiendo por I_n sale X_σ.", tex: String.raw`X_\sigma = \frac{\text{cateto vertical}}{I_n}` },
            { say: "El horizontal es la excitación que se gasta en compensar la reacción de inducido." },
          ],
          "Vertical: X_σ · I_n. Horizontal: reacción de inducido.",
        ),
      ],
    },
  ],
  "t2-tamano": [
    {
      at: 3,
      doubts: [
        duda(
          "t2-tamano-volumen",
          "¿Por qué el par va con el volumen del rotor?",
          [
            { say: "El par es fuerza por radio, y la fuerza sale de la corriente de los conductores por la inducción." },
            { say: "La inducción la limita el hierro y la corriente por metro de periferia, el calor: los dos tienen un tope." },
            { say: "Con esos topes, la fuerza crece con la superficie del rotor y el par, con superficie por radio: con el volumen.", tex: String.raw`F \sim 2 \cdot \pi \cdot r \cdot l; \quad M = F \cdot r
                M \sim 2 \cdot \pi \cdot r^2 \cdot l \sim \text{volumen del rotor}` },
          ],
          "Más par exige más volumen de rotor.",
        ),
      ],
    },
  ],
};
