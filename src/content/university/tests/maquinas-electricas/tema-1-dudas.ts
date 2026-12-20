import { duda, type TestDoubts } from "./duda";

/** Tema 1. Transformadores: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "t1-frecuencia": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-frecuencia-444",
          "¿De dónde sale el 4,44?",
          [
            {
              say: "Partimos de la ley de Faraday: la tensión que se induce en cada instante, u minúscula, es el número de espiras por la rapidez con que cambia el flujo.",
              tex: String.raw`u = N \cdot \frac{d\Phi}{dt}`,
            },
            {
              say: "El flujo es senoidal: oscila entre +Φ_máx y −Φ_máx. Lo escribimos con la pulsación ω, que es 2 · π por la frecuencia:",
              tex: String.raw`\Phi = \Phi_{\text{máx}} \cdot \operatorname{sen}(\omega t); \quad \omega = 2 \cdot \pi \cdot f`,
            },
            {
              say: "Derivamos el flujo: la derivada de sen(ωt) es ω · cos(ωt). Después sustituimos esa derivada en la ley de Faraday:",
              tex: String.raw`\frac{d\Phi}{dt} = \omega \cdot \Phi_{\text{máx}} \cdot \cos(\omega t)
                u = N \cdot \frac{d\Phi}{dt} \paso{Sustituyo la derivada} u = N \cdot \omega \cdot \Phi_{\text{máx}} \cdot \cos(\omega t)`,
            },
            {
              say: "u va cambiando con el tiempo como un coseno. Como el coseno llega como mucho a 1, su valor máximo es lo que lo multiplica. Ahí sustituimos ω:",
              tex: String.raw`U_{\text{máx}} = N \cdot \omega \cdot \Phi_{\text{máx}} \paso{Sustituyo la pulsación} U_{\text{máx}} = 2 \cdot \pi \cdot f \cdot N \cdot \Phi_{\text{máx}}`,
            },
            {
              say: "La fórmula usa U mayúscula, el valor eficaz: el que mide el voltímetro y pone la placa. En una senoide es el máximo entre raíz de dos (lo vemos en la duda de u y U). Dividimos y juntamos los números:",
              tex: String.raw`U = \frac{U_{\text{máx}}}{\sqrt{2}} = \frac{2 \cdot \pi}{\sqrt{2}} \cdot f \cdot N \cdot \Phi_{\text{máx}}
                \frac{2 \cdot \pi}{\sqrt{2}} = \frac{6{,}283}{1{,}414} \approx 4{,}44 \paso{Sustituyo} U = 4{,}44 \cdot f \cdot N \cdot \Phi_{\text{máx}}`,
            },
          ],
          { say: "El 4,44 es 2 · π entre raíz de dos: el 2 · π sale de derivar la senoide y el raíz de dos, de pasar del máximo al valor eficaz.", tex: String.raw`4{,}44 \approx \frac{2 \cdot \pi}{\sqrt{2}}` },
        ),
        duda(
          "t1-frecuencia-u-eficaz",
          "¿Qué diferencia hay entre u y U, y de dónde sale el entre raíz de dos?",
          [
            {
              say: "Distinguimos dos cosas: u minúscula es la tensión en cada instante, que sube y baja; U mayúscula es un solo número, su valor eficaz.",
              tex: String.raw`u = U_{\text{máx}} \cdot \cos(\omega t)`,
            },
            {
              say: "El valor eficaz es la tensión continua que calentaría igual una resistencia. El calor va con el cuadrado de la tensión, así que hacemos la media de u² en un ciclo y luego la raíz:",
              tex: String.raw`U = \sqrt{\text{media de } u^2}`,
            },
            {
              say: "Elevamos u al cuadrado y escribimos el coseno al cuadrado como 1 más un coseno del doble, entre 2:",
              tex: String.raw`u^2 = U_{\text{máx}}^2 \cdot \cos^2(\omega t); \quad \cos^2(\omega t) =\frac{1 + \cos(2\omega t)}{2}`,
            },
            {
              say: "En un ciclo, el coseno de dentro sube y baja lo mismo: su media es 0. Del coseno al cuadrado solo queda la mitad:",
              tex: String.raw`\text{media de } \cos^2(\omega t) = \frac{1 + 0}{2} = \frac{1}{2}`,
            },
            {
              say: "Sustituimos esa media y sacamos la raíz:",
              tex: String.raw`U = \sqrt{U_{\text{máx}}^2 \cdot \frac{1}{2}} \paso{Saco la raíz} U = \frac{U_{\text{máx}}}{\sqrt{2}}`,
            },
          ],
          { say: "u es la tensión de cada instante y U, su valor eficaz: el máximo entre raíz de dos.", tex: String.raw`U = \frac{U_{\text{máx}}}{\sqrt{2}} \approx 0{,}707 \cdot U_{\text{máx}}` },
        ),
        duda(
          "t1-frecuencia-letras",
          "¿Qué es cada letra de la fórmula?",
          [
            { say: "U es la tensión eficaz del devanado, en voltios; f, la frecuencia de la red, en hercios." },
            { say: "N es el número de espiras de ese devanado, y Φ_máx, el valor máximo del flujo en el núcleo, en webers." },
            { say: "Leemos la fórmula como una balanza: la tensión que pone la red se tiene que repartir entre frecuencia, espiras y flujo." },
          ],
          "Tensión = 4,44 · frecuencia · espiras · flujo máximo.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t1-frecuencia-impone",
          "¿Por qué el flujo lo impone la tensión y no la corriente?",
          [
            { say: "Miramos el primario como una malla: la tensión de la red se reparte entre la caída en el devanado y la fuerza electromotriz inducida." },
            { say: "La resistencia y la dispersión son pequeñas, así que la caída es pequeña y la fuerza electromotriz casi iguala a la tensión de la red." },
            { say: "Como la fuerza electromotriz depende solo del flujo, el núcleo toma el flujo que haga falta para equilibrar la tensión. La corriente se ajusta después a ese flujo." },
          ],
          "Con la tensión, la frecuencia y las espiras fijadas, el flujo queda fijado.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-frecuencia-inversa",
          "¿Por qué sale la relación de frecuencias al revés?",
          [
            { say: "Escribimos el flujo en los dos casos: la frecuencia está en el denominador.", tex: String.raw`\Phi_{40} = \frac{U}{4{,}44 \cdot 40 \cdot N}; \quad \Phi_{50} = \frac{U}{4{,}44 \cdot 50 \cdot N}` },
            {
              say: "Dividimos uno entre otro. Dividir por una fracción es multiplicar por su inversa, y todo lo que se repite se simplifica:",
              tex: String.raw`\frac{\Phi_{40}}{\Phi_{50}} = \frac{U / (4{,}44 \cdot 40 \cdot N)}{U / (4{,}44 \cdot 50 \cdot N)}
                \frac{\Phi_{40}}{\Phi_{50}} = \frac{\cancel{U}}{\cancel{4{,}44} \cdot 40 \cdot \cancel{N}} \cdot \frac{\cancel{4{,}44} \cdot 50 \cdot \cancel{N}}{\cancel{U}} = \frac{50}{40}`,
            },
            { say: "Vemos que flujo y frecuencia son inversamente proporcionales: si una baja, el otro sube en la misma proporción." },
          ],
          { say: "Flujo y frecuencia son inversos: con 40 Hz el flujo es 50/40 = 1,25 veces el de 50 Hz.", tex: String.raw`\Phi \cdot f = \text{cte}` },
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-frecuencia-saturacion",
          "¿Por qué la corriente de vacío se dispara si el flujo solo sube un 25 %?",
          [
            { say: "Miramos la curva de magnetización: por debajo del codo, el flujo crece en proporción a la corriente." },
            { say: "El núcleo trabaja cerca del codo para aprovechar el hierro. Pasado el codo, la curva se tumba." },
            { say: "Para subir un poco el flujo necesitamos entonces mucha más corriente magnetizante: con un 25 % más de flujo la corriente puede multiplicarse varias veces." },
          ],
          "En saturación, cada poco de flujo cuesta mucha corriente.",
        ),
      ],
    },
  ],
  "t1-ferromagnetico": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-ferro-tension-flujo",
          "¿Por qué el flujo lo fija la tensión y no la corriente?",
          [
            {
              say: "Por la ley de Faraday, el flujo que varía induce en el primario una tensión:",
              tex: String.raw`e = N \cdot \frac{d\Phi}{dt}`,
            },
            {
              say: "La resistencia del devanado es muy pequeña, así que esa tensión inducida es casi igual a la de la red:",
              tex: String.raw`u \approx e = N \cdot \frac{d\Phi}{dt}`,
            },
            {
              say: "La red impone u, así que el flujo tiene que ser justo el que induce esa tensión:",
              tex: String.raw`\Phi_{\text{máx}} = \frac{U}{4{,}44 \cdot f \cdot N}`,
            },
            { say: "La corriente no decide nada: se ajusta sola a lo que haga falta para crear ese flujo." },
          ],
          "La tensión manda el flujo; la corriente es la que haga falta para crearlo.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t1-ferro-reluctancia",
          "¿Qué es la reluctancia?",
          [
            { say: "Comparamos con un circuito eléctrico: la fuerza magnetomotriz N · I hace de tensión, el flujo de corriente y la reluctancia de resistencia." },
            {
              say: "Igual que una resistencia, crece con la longitud del camino y baja con la sección y con lo buen conductor que sea el material:",
              tex: String.raw`R_m = \frac{l}{\mu \cdot S}`,
            },
            { say: "Aquí el «buen conductor» del flujo lo mide la permeabilidad μ." },
          ],
          "La reluctancia es la oposición del camino al paso del flujo.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-ferro-permeabilidad",
          "¿De dónde sale ese 3000?",
          [
            {
              say: "Escribimos la permeabilidad de un material como la del vacío multiplicada por su permeabilidad relativa:",
              tex: String.raw`\mu = \mu_r \cdot \mu_0; \quad \mu_0 = 4 \cdot \pi \cdot 10^{-7} \text{ H/m}`,
            },
            { say: "El aire tiene una permeabilidad relativa de casi 1: conduce el flujo igual que el vacío." },
            { say: "Las chapas de acero al silicio tienen una permeabilidad relativa de unos miles mientras no se saturan. Tomamos 3000 como valor típico." },
          ],
          "El 3000 es la permeabilidad relativa típica de la chapa magnética: un orden de magnitud, no un número exacto.",
        ),
      ],
    },
  ],
  "t1-conexion": [
    {
      at: 7,
      doubts: [
        duda(
          "t1-conexion-90",
          "¿Por qué el flujo va 90° por detrás de la tensión?",
          [
            { say: "Vemos que la tensión es proporcional a la derivada del flujo." },
            { say: "La derivada de un seno es un coseno, que va un cuarto de periodo por delante: la tensión adelanta 90° al flujo.", tex: String.raw`\Phi = \Phi_{\text{máx}} \cdot \operatorname{sen}(\omega t)
                u = N \cdot \frac{d\Phi}{dt} = N \cdot \omega \cdot \Phi_{\text{máx}} \cdot \cos(\omega t) = N \cdot \omega \cdot \Phi_{\text{máx}} \cdot \operatorname{sen}(\omega t + 90^\circ)` },
            { say: "Dicho al revés, cuando la tensión pasa por cero el flujo está en su máximo, positivo o negativo." },
          ],
          "Al derivar, la senoide adelanta 90°: el flujo va 90° por detrás.",
        ),
      ],
    },
    {
      at: 6,
      doubts: [
        duda(
          "t1-conexion-salto",
          "¿Por qué el flujo no puede saltar al conectar?",
          [
            {
              say: "Miramos otra vez la ley de Faraday: la tensión es N por la rapidez con la que cambia el flujo.",
              tex: String.raw`u = N \cdot \frac{d\Phi}{dt}`,
            },
            { say: "Un salto del flujo, de un valor a otro en un instante, sería una derivada infinita: haría falta una tensión infinita." },
            { say: "La red da una tensión finita, así que el flujo cambia de forma continua y empieza donde estaba, en el remanente." },
            { say: "Desde ahí la tensión le impone la misma subida de 2 · Φ_máx que en régimen. Por eso llega a Φ_r + 2 · Φ_máx." },
          ],
          "El flujo arranca del remanente y no de −Φ_máx: toda su senoide queda desplazada y el pico casi se duplica.",
        ),
      ],
    },
    {
      at: 12,
      doubts: [
        duda(
          "t1-conexion-maximo",
          "¿Y por qué en el máximo de tensión no hay pico?",
          [
            { say: "En el máximo de tensión el flujo de régimen pasa por cero." },
            { say: "Si el remanente es pequeño, el flujo arranca casi donde debe estar y sigue su senoide normal, sin desplazarse." },
          ],
          "Conectar en el máximo de tensión evita la corriente de conexión.",
        ),
      ],
    },
  ],
  "t1-vacio": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-vacio-cobre",
          "¿Por qué podemos despreciar el cobre en vacío?",
          [
            { say: "Vemos que la corriente de vacío es de un 1 a un 5 % de la nominal." },
            {
              say: "Las pérdidas en el cobre van con el cuadrado de la corriente. Con un 3 %:",
              tex: String.raw`0{,}03^2 = 0{,}0009`,
            },
            { say: "Son menos de una milésima de las de plena carga: frente a las del hierro no cuentan.", tex: String.raw`P_{Cu,0} = R_1 \cdot I_0^2 = R_1 \cdot (0{,}03 \cdot I_n)^2 \approx 0{,}001 \cdot P_{Cu,n}` },
          ],
          "En vacío, la potencia medida es prácticamente la del hierro.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-vacio-componentes",
          "¿Qué son la parte activa y la magnetizante?",
          [
            { say: "Descomponemos la corriente de vacío en dos: una en fase con la tensión y otra 90° por detrás." },
            { say: "La que va en fase consume potencia activa: es la que alimenta las pérdidas en el hierro." },
            { say: "La que va 90° por detrás no consume potencia activa: crea el flujo, por eso se llama magnetizante.", tex: String.raw`I_{Fe} = I_0 \cdot \cos\varphi_0; \quad I_\mu = I_0 \cdot \operatorname{sen}\varphi_0
                I_0^2 = I_{Fe}^2 + I_\mu^2` },
          ],
          "I_Fe paga el hierro e I_μ crea el flujo.",
        ),
      ],
    },
    {
      at: 5,
      doubts: [
        duda(
          "t1-vacio-ramas",
          "¿Por qué la rama de magnetización son una resistencia y una reactancia en paralelo?",
          [
            { say: "Las dos corrientes ven la misma tensión y se suman: eso es lo que hacen dos ramas en paralelo." },
            { say: "La que consume potencia activa se dibuja como resistencia; la que va 90° por detrás, como reactancia." },
            { say: "Cada una se calcula con la ley de Ohm, tensión entre su corriente." },
          ],
          "R_Fe representa las pérdidas en el hierro y X_μ la magnetización.",
        ),
      ],
    },
  ],
  "t1-cortocircuito": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-cc-poca-tension",
          "¿Por qué basta tan poca tensión para la corriente nominal?",
          [
            { say: "Con el secundario en cortocircuito, lo único que limita la corriente es la impedancia de cortocircuito." },
            { say: "Esa impedancia es pequeña: la resistencia de los devanados y la reactancia de dispersión." },
            { say: "Para mover la corriente nominal por ella basta un 4 a 12 % de la tensión nominal." },
          ],
          "La tensión de cortocircuito es la que hace falta para que circule la nominal con el secundario en corto.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-cc-cuadrado",
          "¿Por qué el hierro va con el cuadrado de la tensión?",
          [
            { say: "El flujo es proporcional a la tensión, por la fórmula de 4,44." },
            { say: "Las pérdidas en el hierro crecen aproximadamente con el cuadrado de la inducción máxima." },
            { say: "Juntamos las dos cosas: si el flujo va con la tensión, las pérdidas en el hierro van con el cuadrado de la tensión.", tex: String.raw`\Phi \sim U \paso{Las pérdidas van con el cuadrado} P_{Fe} \sim U^2` },
          ],
          "Con tan poca tensión el hierro apenas pierde: lo medido es cobre.",
        ),
      ],
    },
  ],
  "t1-cc-obtiene": [
    {
      at: 3,
      doubts: [
        duda(
          "t1-cc-pitagoras",
          "¿Por qué X_cc sale con Pitágoras?",
          [
            { say: "R_cc y X_cc están en serie: la caída en la reactancia va 90° por delante de la caída en la resistencia." },
            { say: "La impedancia es la hipotenusa del triángulo que forman:", tex: String.raw`Z_{cc}^2 = R_{cc}^2 + X_{cc}^2` },
          ],
          "X_cc es el otro cateto: la raíz de Z_cc² − R_cc².",
        ),
      ],
    },
  ],
  "t1-laminado": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-laminado-foucault",
          "¿Qué son las corrientes de Foucault?",
          [
            { say: "Pensamos en el hierro como muchas espiras cerradas una dentro de otra, todas atravesadas por el flujo alterno." },
            { say: "En cada una se induce una tensión, igual que en un devanado, y como el hierro conduce, circula una corriente." },
            { say: "Esas corrientes calientan el núcleo sin hacer nada útil: son pérdidas." },
          ],
          "Son corrientes inducidas en el propio hierro por el flujo alterno.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-laminado-espesor",
          "¿Por qué con el cuadrado del espesor?",
          [
            { say: "En una chapa más gruesa cada lazo de corriente abraza más flujo: su tensión crece con el espesor." },
            {
              say: "La potencia que disipa cada lazo es su tensión al cuadrado entre su resistencia. La tensión va con el espesor, así que la potencia va con el espesor al cuadrado:",
              tex: String.raw`P = \frac{E^2}{R}; \quad E \sim e \paso{Sustituyo} P \sim e^2`,
            },
            { say: "Si partimos la chapa a la mitad, las pérdidas por unidad de volumen bajan a la cuarta parte.", tex: String.raw`P_F \sim e^2 \paso{Mitad de espesor} \left(\frac{e}{2}\right)^2 = \frac{e^2}{4}` },
          ],
          "Mitad de espesor, un cuarto de pérdidas por Foucault.",
        ),
      ],
    },
  ],
  "t1-ferranti": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-ferranti-kapp",
          "¿Qué es cada término de la fórmula de Kapp?",
          [
            { say: "c es el índice de carga: la corriente entre la nominal." },
            { say: "ε_Rcc es la parte de la tensión de cortocircuito debida a la resistencia y ε_Xcc la debida a la reactancia de dispersión." },
            { say: "Cada una se multiplica por la parte de la corriente que la hace caer más: la resistencia con el coseno y la reactancia con el seno." },
          ],
          "Es la caída de tensión relativa: resistencia por coseno más reactancia por seno, todo por el índice de carga.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-ferranti-signo",
          "¿Por qué el seno cambia de signo con carga capacitiva?",
          [
            { say: "Medimos el ángulo de la corriente respecto a la tensión: positivo si va retrasada, como en una carga inductiva." },
            { say: "En una carga capacitiva la corriente va adelantada, así que el ángulo es negativo." },
            { say: "El coseno no cambia de signo con el ángulo, pero el seno sí.", tex: String.raw`\cos(-\varphi) = \cos\varphi; \quad \operatorname{sen}(-\varphi) = -\operatorname{sen}\varphi` },
          ],
          "Con carga capacitiva el término reactivo resta en lugar de sumar.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-ferranti-negativa",
          "¿Qué significa una caída negativa?",
          [
            { say: "Definimos la caída como la tensión de vacío menos la de carga, entre la de vacío." },
            { say: "Si sale negativa, la tensión en carga es mayor que la de vacío.", tex: String.raw`\varepsilon_c = \frac{U_{20} - U_2}{U_{20}} < 0 \;\Rightarrow\; U_2 > U_{20}` },
          ],
          "Caída negativa: la tensión sube al cargar.",
        ),
      ],
    },
  ],
  "t1-dispersion": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-dispersion-que-es",
          "¿Qué es exactamente el flujo de dispersión?",
          [
            { say: "Casi todo el flujo va por el núcleo y abraza a los dos devanados: es el flujo común." },
            { say: "Una parte pequeña se cierra por el aire alrededor de un solo devanado, sin llegar al otro." },
            { say: "Esa parte induce tensión en su devanado pero no transmite potencia: se comporta como una reactancia en serie." },
          ],
          "Es el flujo que no llega al otro devanado; en el circuito, la reactancia de cortocircuito.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t1-dispersion-base",
          "¿Por qué la impedancia de cortocircuito es ε_cc · U_1n / I_n?",
          [
            { say: "Recordamos qué es la tensión de cortocircuito: la que hace circular la corriente nominal con el secundario en corto." },
            {
              say: "Esa corriente solo la frena la impedancia de cortocircuito, así que por la ley de Ohm:",
              tex: String.raw`U_{cc} = Z_{cc} \cdot I_n`,
            },
            {
              say: "La tensión de cortocircuito es una fracción ε_cc de la nominal. Sustituimos y despejamos:",
              tex: String.raw`\varepsilon_{cc} \cdot U_{1n} = Z_{cc} \cdot I_n \paso{Despejo Z_cc} Z_{cc} = \frac{\varepsilon_{cc} \cdot U_{1n}}{I_n}`,
            },
            { say: "Con un 5 % de tensión de cortocircuito, la corriente de falta es 20 veces la nominal." },
          ],
          "Cuanto menor es ε_cc, menor es Z_cc y mayor la corriente de cortocircuito.",
        ),
      ],
    },
  ],
  "t1-toma": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-toma-espiras",
          "¿Por qué hay que subir las espiras si sube la tensión?",
          [
            { say: "Miramos la tensión por espira: el flujo es proporcional a ella." },
            { say: "Si la red sube y las espiras no, cada espira lleva más tensión, el flujo sube y el núcleo se acerca a saturar." },
            { say: "Añadimos espiras en la misma proporción y la tensión por espira vuelve a la de diseño.", tex: String.raw`\frac{U_{red}}{N^{\,\prime}_1} = \frac{U_{1n}}{N_1} \paso{Despejo las espiras} N^{\,\prime}_1 = N_1 \cdot \frac{U_{red}}{U_{1n}}` },
          ],
          "La toma mantiene la tensión por espira, y con ella el flujo.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-toma-secundario",
          "¿Por qué el secundario vuelve a su tensión nominal?",
          [
            { say: "En el secundario cada espira tiene la misma tensión que en el primario, porque las abraza el mismo flujo." },
            { say: "Si la tensión por espira es la de siempre y las espiras del secundario no cambian, su tensión tampoco." },
          ],
          "Misma tensión por espira, misma tensión en el secundario.",
        ),
      ],
    },
  ],
  "t1-rend-max": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-rend-dividir",
          "¿Por qué dividimos por c?",
          [
            { say: "Queremos que c aparezca en un solo sitio para poder ver cuándo es máximo el rendimiento." },
            { say: "Al dividir arriba y abajo por c, el numerador queda fijo y todo lo que depende de c está en el denominador.", tex: String.raw`\eta = \frac{c \cdot S_n \cdot \cos\varphi}{c \cdot S_n \cdot \cos\varphi + P_0 + c^2 \cdot P_{cc}}
                \eta = \frac{\cancel{c} \cdot S_n \cdot \cos\varphi}{\cancel{c} \cdot S_n \cdot \cos\varphi + \frac{P_0}{c} + c \cdot P_{cc}}` },
            { say: "Una fracción con numerador fijo es máxima cuando su denominador es mínimo." },
          ],
          "Así el problema se reduce a minimizar P_0/c + c · P_cc.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-rend-derivar",
          "¿Por qué derivamos e igualamos a cero?",
          [
            { say: "Buscamos el mínimo de una función de c. En un mínimo la pendiente es nula." },
            {
              say: "Derivamos cada término: P_0/c da −P_0/c² y c · P_cc da P_cc.",
              tex: String.raw`\frac{d}{dc}\left(\frac{P_0}{c} + c \cdot P_{cc}\right) = -\frac{P_0}{c^2} + P_{cc}`,
            },
            { say: "Igualamos a cero y despejamos c.", tex: String.raw`-\frac{P_0}{c^2} + P_{cc} = 0 \paso{Paso P_0 al otro lado} c^2 = \frac{P_0}{P_{cc}} \paso{Saco la raíz} c = \sqrt{\frac{P_0}{P_{cc}}}` },
          ],
          "El índice de carga óptimo es la raíz de P_0 entre P_cc.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-rend-iguales",
          "¿Por qué es justo cuando se igualan las pérdidas?",
          [
            { say: "Elevamos al cuadrado el índice óptimo y lo multiplicamos por P_cc:", tex: String.raw`c_{opt}^2 \cdot P_{cc} = \frac{P_0}{P_{cc}} \cdot P_{cc} = P_0` },
            { say: "c² · P_cc son las pérdidas en el cobre a ese índice de carga, y P_0, las del hierro." },
          ],
          "Rendimiento máximo: pérdidas variables = pérdidas fijas.",
        ),
      ],
    },
  ],
  "t1-perdidas-fijas": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-fijas-flujo",
          "¿Por qué el flujo no cambia con la carga?",
          [
            { say: "Recordamos que el flujo lo impone la tensión aplicada, por la fórmula de 4,44." },
            { say: "Al cargar, la caída interna es pequeña: la fuerza electromotriz casi no cambia, y el flujo tampoco." },
            { say: "Si el flujo no cambia, las pérdidas en el hierro tampoco." },
          ],
          "Las pérdidas en el hierro son fijas: dependen de tensión y frecuencia, no de la carga.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-fijas-c2",
          "¿Por qué c al cuadrado?",
          [
            { say: "La corriente con un índice de carga c es c veces la nominal." },
            { say: "Las pérdidas en el cobre son R · I², así que van con c²; a plena carga valen P_cc.", tex: String.raw`I = c \cdot I_n \paso{En las pérdidas} P_{Cu} = R_{cc} \cdot c^2 \cdot I_n^2 = c^2 \cdot P_{cc}` },
          ],
          "A media carga el cobre pierde un cuarto de lo nominal.",
        ),
      ],
    },
  ],
  "t1-bobina-triangulo": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-triangulo-raiz3",
          "¿Por qué la resta de dos corrientes a 120° da raíz de tres veces una?",
          [
            { say: "Dibujamos los dos fasores del mismo módulo con 120° entre ellos y restamos, es decir, sumamos uno con el otro dado la vuelta." },
            { say: "Al dar la vuelta a uno, el ángulo entre los dos que se suman pasa a ser 60°." },
            {
              say: "La suma de dos fasores iguales a 60° vale el doble del coseno de 30°:",
              tex: String.raw`2 \cdot I \cdot \cos 30^\circ = 2 \cdot I \cdot \frac{\sqrt{3}}{2} = \sqrt{3} \cdot I`,
            },
          ],
          "La corriente de línea es raíz de tres veces la de bobina.",
        ),
      ],
    },
  ],
  "t1-paralelo-reparto": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-reparto-caida",
          "¿Por qué la caída de cada uno es c · ε_cc?",
          [
            { say: "A carga nominal, la caída interna es la tensión de cortocircuito, porque es la que hace falta para mover la nominal." },
            { say: "Con un índice de carga c la corriente es c veces la nominal, y la caída también.", tex: String.raw`\varepsilon = \frac{Z_{cc} \cdot I}{U_n} \paso{I es c veces la nominal} \varepsilon = c \cdot \frac{Z_{cc} \cdot I_n}{U_n} = c \cdot \varepsilon_{cc}` },
          ],
          "La caída es proporcional al índice de carga y a la tensión de cortocircuito.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t1-reparto-tamano",
          "¿Por qué no importa el tamaño?",
          [
            { say: "Vemos que en la igualdad de caídas solo aparecen índices de carga y tensiones de cortocircuito." },
            { say: "El índice de carga ya es relativo a la potencia de cada uno: el tamaño está dentro de él." },
          ],
          "Se carga antes, en proporción, el de menor tensión de cortocircuito.",
        ),
      ],
    },
  ],
  "t1-pu": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-pu-m2",
          "¿Por qué la impedancia se pasa con r_t al cuadrado?",
          [
            { say: "Al pasar al otro lado, la tensión se multiplica por r_t y la corriente se divide por r_t." },
            { say: "La impedancia es tensión entre corriente: queda multiplicada por r_t · r_t.", tex: String.raw`U^{\,\prime} = r_t \cdot U; \quad I^{\,\prime} = \frac{I}{r_t}
                Z^{\,\prime} = \frac{U^{\,\prime}}{I^{\,\prime}} = \frac{r_t \cdot U}{I / r_t} = r_t^2 \cdot \frac{U}{I} = r_t^2 \cdot Z` },
          ],
          "Las impedancias se refieren con r_t².",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t1-pu-base",
          "¿Qué es la impedancia base?",
          [
            { say: "Elegimos como referencia la tensión y la potencia nominales del lado que miramos." },
            { say: "Con ellas formamos una impedancia: la que consumiría la potencia nominal a la tensión nominal." },
            { say: "Dividir una impedancia entre ella la pasa a por unidad, un número sin unidades.", tex: String.raw`Z_b = \frac{U_n^2}{S_n}; \quad z = \frac{Z}{Z_b}` },
          ],
          "Z_b = U_n²/S_n: la impedancia que sirve de unidad.",
        ),
      ],
    },
  ],
  "t1-pu-valor": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-pu-ucc",
          "¿Qué es U_cc?",
          [
            { say: "Es la tensión que hay que aplicar al primario, con el secundario en cortocircuito, para que circule la corriente nominal." },
            { say: "En ese ensayo solo limita la corriente la impedancia de cortocircuito, así que:", tex: String.raw`U_{cc} = Z_{cc} \cdot I_n` },
          ],
          "U_cc = Z_cc · I_n, y ε_cc es U_cc entre U_n.",
        ),
      ],
    },
  ],
  "t1-altitud": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-altitud-calor",
          "¿Qué dice la fórmula del calor evacuado?",
          [
            { say: "El aire se lleva el calor calentándose: cuanto más aire y más se caliente, más calor saca." },
            { say: "La cantidad de aire en kilos es el caudal por la densidad; cp es lo que cuesta calentar un kilo un grado." },
            { say: "A más altitud la densidad baja: el mismo caudal pesa menos y saca menos calor." },
          ],
          "Menos densidad, menos calor evacuado.",
        ),
      ],
    },
  ],
  "t1-onaf": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-onaf-balance",
          "¿Por qué las pérdidas no pueden pasar del calor que se saca?",
          [
            { say: "Las pérdidas se convierten en calor dentro del transformador." },
            { say: "Si se genera más calor del que sacamos, la temperatura sube hasta pasar el límite del aislamiento." },
            { say: "En régimen, la temperatura se estabiliza cuando lo generado iguala a lo evacuado." },
          ],
          "La refrigeración fija cuánta carga admite.",
        ),
      ],
    },
  ],
  "t1-indice": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-indice-reloj",
          "¿Por qué el desfase va de 30° en 30°?",
          [
            { say: "Combinando estrellas y triángulos solo podemos obtener desfases múltiplos de 30°, porque la tensión de línea y la de fase forman 30°." },
            { say: "Imaginamos un reloj: la tensión de alta apunta a las 12 y cada hora son 30°." },
            { say: "El número dice a qué hora apunta la de baja.", tex: String.raw`11 \cdot 30^\circ = 330^\circ` },
          ],
          "Dy11: la tensión de baja apunta a las 11, 330° de retraso.",
        ),
      ],
    },
  ],
  "t1-dy11-desfase": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-dy11-vuelta",
          "¿Por qué podemos sumar una vuelta?",
          [
            { say: "Un fasor que gira 360° vuelve al mismo sitio." },
            { say: "Sumar o restar vueltas enteras no cambia hacia dónde apunta:", tex: String.raw`-330^\circ + 360^\circ = 30^\circ` },
          ],
          "−330° y +30° señalan el mismo punto del reloj.",
        ),
      ],
    },
  ],
  "t1-paralelo-indice": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-indice-que-es",
          "¿Qué es el índice horario?",
          [
            { say: "Cada tensión alterna se dibuja como una flecha que gira. Comparamos la tensión de línea de alta, entre A y B, con la de baja, entre a y b." },
            { say: "Al conectar un lado en triángulo y el otro en estrella, la flecha de baja sale girada respecto a la de alta. El giro es siempre un múltiplo de 30°." },
            { say: "Lo contamos como en un reloj: la flecha de alta se pone en las 12 y la de baja hace de aguja. Cada hora son 30°.", tex: String.raw`\frac{360^\circ}{12} = 30^\circ` },
            { say: "El índice horario es la hora que marca la baja cuando la alta marca las 12: en Yy0 marca las 12, en Dy5 las 5 y en Dy11 las 11.", tex: String.raw`\text{Dy5}: 5 \cdot 30^\circ = 150^\circ; \quad \text{Dy11}: 11 \cdot 30^\circ = 330^\circ` },
            { say: "Con un transformador solo el giro no se nota. En paralelo se unen los bornes de baja, y sus dos flechas tienen que marcar la misma hora." },
          ],
          "La hora que marca la tensión de baja cuando la de alta marca las 12; cada hora, 30°.",
        ),
        duda(
          "t1-indice-diferencia",
          "¿De dónde sale 2 · U · sen 15°?",
          [
            { say: "Dibujamos dos fasores de la misma tensión con 30° entre ellos." },
            { say: "La diferencia es la cuerda que une sus puntas: un triángulo isósceles con 30° en el vértice." },
            { say: "Partimos el triángulo por la mitad: cada mitad de cuerda es U por el seno de 15°.", tex: String.raw`\Delta U = 2 \cdot U \cdot \operatorname{sen} 15^\circ \approx 0{,}52 \cdot U` },
          ],
          "Con 30° de desfase, la diferencia es la mitad de la tensión.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-indice-circulacion",
          "¿Por qué circula corriente aunque no haya carga?",
          [
            { say: "Los dos secundarios unidos forman una malla cerrada." },
            { say: "En esa malla hay una diferencia de tensión y solo la limitan las dos impedancias de cortocircuito.", tex: String.raw`I_c = \frac{\Delta U}{Z_{ccA} + Z_{ccB}}` },
          ],
          "Circula una corriente de varias veces la nominal entre los dos transformadores.",
        ),
      ],
    },
  ],
  "t1-dyn": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-dyn-armonicos",
          "¿Por qué hacen falta los terceros armónicos?",
          [
            { say: "Por la saturación, para que el flujo sea senoidal la corriente magnetizante tiene que llevar terceros armónicos." },
            { say: "Los terceros armónicos de las tres fases están en fase entre sí: en estrella sin neutro no tienen por dónde volver." },
            { say: "En el triángulo circulan por dentro, dando vueltas, y el flujo sale senoidal." },
          ],
          "El triángulo deja pasar los terceros armónicos y las tensiones salen senoidales.",
        ),
      ],
    },
  ],
  "t1-zigzag": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-zigzag-columnas",
          "¿Por qué repartir la carga entre dos columnas hace que se compense?",
          [
            { say: "En cada columna, el flujo solo queda equilibrado si la fuerza magnetomotriz de baja tiene enfrente la de alta en esa misma columna." },
            { say: "En estrella, una carga entre fase y neutro carga una sola columna. Si en alta esa columna no puede llevar la corriente que la compense, sobra fuerza magnetomotriz y aparece un flujo que deforma las tensiones." },
            { say: "En zigzag, esa corriente pasa por media bobina de una columna y media de otra. En alta las dos columnas llevan corriente y compensan cada mitad." },
          ],
          "El zigzag reparte la carga de una fase entre dos columnas, y la alta las compensa a las dos.",
        ),
      ],
    },
  ],
  "t1-banco-v": [
    {
      at: 1,
      doubts: [
        duda(
          "t1-banco-corriente",
          "¿Por qué en V cada uno lleva la corriente de línea?",
          [
            { say: "En triángulo, la corriente de línea se reparte entre las dos bobinas del vértice." },
            { say: "Al faltar una, en ese vértice solo queda una bobina: toda la corriente de línea pasa por ella.", tex: String.raw`\Delta: \; I_{bob} = \frac{I_L}{\sqrt{3}}; \quad V:\; I_{bob} = I_L` },
          ],
          "En V la corriente de bobina es la de línea, raíz de tres veces más que en triángulo.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t1-banco-dos-tercios",
          "¿Por qué no dos tercios si quedan dos de tres?",
          [
            { say: "Con dos transformadores cada uno podría dar 100 kVA si su corriente y su tensión estuvieran en fase con la carga." },
            { say: "En V la corriente de cada uno va desfasada 30° respecto a su tensión: no aprovecha toda su potencia aparente." },
            { say: "Comprobamos la cuenta:", tex: String.raw`\frac{\sqrt{3} \cdot 100}{2 \cdot 100} \approx 0{,}87` },
          ],
          "Cada uno solo se aprovecha al 87 %: 173 kVA en lugar de 200.",
        ),
      ],
    },
  ],
  "t1-auto": [
    {
      at: 2,
      doubts: [
        duda(
          "t1-auto-propia",
          "¿De dónde sale la potencia propia?",
          [
            { say: "Miramos el devanado serie: lleva la corriente del lado de alta y tiene la diferencia de tensiones." },
            { say: "Su potencia es esa diferencia por la corriente:", tex: String.raw`(U_1 - U_2) \cdot I_1 = U_1 \cdot I_1 \cdot \left(1 - \frac{U_2}{U_1}\right)` },
            { say: "Solo esa parte pasa por el campo magnético; el resto llega por conducción." },
          ],
          "Cuanto más parecidas son las tensiones, menor la potencia propia y menor la máquina.",
        ),
      ],
    },
  ],
};
