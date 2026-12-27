import { duda, type TestDoubts } from "./duda";

/** Tema 5. Accionamientos y otras máquinas: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_5: TestDoubts = {
  "t5-uf": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-uf-duplica",
          "¿Por qué el flujo se duplicaría?",
          [
            { say: "Miramos la fórmula: la frecuencia está en el denominador." },
            { say: "Si la dividimos entre dos y la tensión no cambia, el cociente se multiplica por dos.", tex: String.raw`\Phi = \frac{U}{4{,}44 \cdot f \cdot N \cdot k_w} \paso{Con f/2} \frac{U}{4{,}44 \cdot \frac{f}{2} \cdot N \cdot k_w} = 2 \cdot \Phi` },
          ],
          "A tensión fija, mitad de frecuencia es doble flujo.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t5-uf-par",
          "¿Por qué con el flujo nominal da el par nominal?",
          [
            { say: "El par es proporcional al flujo por la corriente del rotor." },
            { say: "Si mantenemos el flujo, con la corriente nominal obtenemos el par nominal, a la velocidad que sea.", tex: String.raw`M = k \cdot \Phi \cdot I_2 \paso{Flujo y corriente nominales} M = M_n` },
          ],
          "U/f constante: par nominal disponible en todo el rango.",
        ),
      ],
    },
  ],
  "t5-60hz": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-60hz-inversa",
          "¿Por qué la relación de frecuencias sale al revés?",
          [
            { say: "Escribimos el flujo con cada frecuencia: la frecuencia está abajo.", tex: String.raw`\Phi_{50} = \frac{U}{4{,}44 \cdot 50 \cdot N \cdot k_w}; \quad \Phi_{60} = \frac{U}{4{,}44 \cdot 60 \cdot N \cdot k_w}` },
            { say: "Al dividir, multiplicamos por la inversa del segundo y se va todo lo que se repite:", tex: String.raw`\frac{\Phi_{50}}{\Phi_{60}} = \frac{\cancel{U}}{\cancel{4{,}44} \cdot 50 \cdot \cancel{N} \cdot \cancel{k_w}} \cdot \frac{\cancel{4{,}44} \cdot 60 \cdot \cancel{N} \cdot \cancel{k_w}}{\cancel{U}} = \frac{60}{50} = 1{,}2` },
          ],
          "Flujo y frecuencia son inversos: con 50 Hz el flujo es 1,2 veces el de 60 Hz.",
        ),
      ],
    },
  ],
  "t5-arranque": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-arranque-baja-f",
          "¿Por qué con frecuencia baja no hay pico de corriente?",
          [
            { say: "La corriente de arranque es grande porque el rotor parado ve pasar el campo a toda velocidad: deslizamiento 1." },
            { say: "Con 1,5 Hz el campo gira a 45 r/min: el rotor parado lo ve pasar despacio, como un motor en marcha normal.", tex: String.raw`n_1 = \frac{60 \cdot 1{,}5}{2} = 45 \text{ r/min}` },
          ],
          "El variador arranca con poca velocidad relativa: corriente cercana a la nominal.",
        ),
      ],
    },
  ],
  "t5-paralelas": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-paralelas-par",
          "¿Por qué el par es flujo por corriente?",
          [
            { say: "Cada barra del rotor con corriente, dentro del campo, sufre una fuerza B · l · I." },
            { say: "La inducción es proporcional al flujo: el par, suma de todas esas fuerzas por el radio, va con flujo por corriente.", tex: String.raw`F = B \cdot l \cdot I \paso{B va con el flujo} M \sim \Phi \cdot I_2` },
          ],
          "El par va con el flujo por la corriente, como en cualquier máquina.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t5-paralelas-rectas",
          "¿Por qué las rectas son paralelas?",
          [
            { say: "Con el flujo fijo, el par depende solo de la diferencia de velocidades." },
            { say: "Para cada par, el retraso en r/min es el mismo a cualquier frecuencia: la recta se desplaza sin girar." },
          ],
          "Cambiar la frecuencia desplaza la característica sin cambiar su pendiente.",
        ),
      ],
    },
  ],
  "t5-frenado": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-frenado-energia",
          "¿A dónde va la energía al frenar?",
          [
            { say: "La máquina pasa a generador y devuelve energía al bus de continua del variador." },
            { say: "Si el variador no puede devolverla a la red, la gasta en una resistencia de frenado." },
          ],
          "La energía cinética vuelve al variador.",
        ),
      ],
    },
  ],
  "t5-87hz": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-87hz-vhz",
          "¿Por qué 230 entre 50?",
          [
            { say: "En triángulo cada bobina recibe la tensión de línea, y cada bobina es de 230 V a 50 Hz." },
            { say: "Para mantener el flujo de cada bobina, su tensión entre la frecuencia tiene que valer siempre lo mismo: 4,6 V/Hz.", tex: String.raw`\frac{U}{f} = \frac{230}{50} = 4{,}6 \text{ V/Hz}` },
          ],
          "El flujo nominal pide 4,6 V por hercio en cada bobina.",
        ),
      ],
    },
  ],
  "t5-87hz-par": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-87hz-potencia",
          "¿Por qué la potencia sube raíz de tres veces?",
          [
            { say: "Con flujo nominal el par sigue siendo el nominal." },
            { say: "La potencia es par por velocidad, y la velocidad es 87/50 veces la de 50 Hz, casi raíz de tres.", tex: String.raw`P = M \cdot \omega \paso{M nominal} \frac{P_{87}}{P_{50}} = \frac{87}{50} \approx 1{,}73 \approx \sqrt{3}` },
          ],
          "Mismo par y raíz de tres veces la velocidad: raíz de tres veces la potencia.",
        ),
      ],
    },
  ],
  "t5-ventilador": [
    {
      at: 1,
      doubts: [
        duda(
          "t5-ventilador-par",
          "¿Por qué el par del ventilador va con el cuadrado de la velocidad?",
          [
            { say: "El caudal que mueve es proporcional a la velocidad de las palas." },
            { say: "La presión que da va con la energía cinética que comunica al aire, con el cuadrado de la velocidad." },
            { say: "El par resistente es proporcional a esa presión.", tex: String.raw`M \sim n^2 \paso{Por la velocidad} P = M \cdot \omega \sim n^3
                \frac{P^{\,\prime}}{P} = 0{,}8^3 = 0{,}512` },
          ],
          "El par va con n² y, por tanto, la potencia con n³.",
        ),
      ],
    },
  ],
  "t5-no-arranca": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-no-arranca-media",
          "¿Por qué el valor medio es cero?",
          [
            { say: "El par es un seno del ángulo, y con el rotor parado el ángulo crece sin parar." },
            { say: "Medio ciclo empuja hacia delante y medio hacia atrás, con la misma fuerza.", tex: String.raw`\frac{1}{T} \cdot \int_0^T M_{\text{máx}} \cdot \operatorname{sen}(\omega t) \, dt = 0` },
            { say: "Antes de que el rotor pueda moverse, el par ya ha cambiado de signo." },
          ],
          "Empuja y tira por igual: no arranca.",
        ),
      ],
    },
  ],
  "t5-como-arranca": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-como-arranca-despacio",
          "¿Por qué el ángulo avanza a s · ω_1?",
          [
            { say: "El ángulo δ es el que hay entre el campo y los polos del rotor." },
            { say: "Crece a la velocidad relativa entre los dos, que es s veces la de sincronismo.", tex: String.raw`\frac{d\delta}{dt} = \omega_1 - \omega = s \cdot \omega_1` },
            { say: "Con s = 2 %, el campo tarda 50 ciclos de la red en dar una vuelta eléctrica respecto al rotor: un segundo a 50 Hz." },
          ],
          "Con poco deslizamiento, el par síncrono tiene tiempo de enganchar.",
        ),
      ],
    },
  ],
  "t5-curva-v": [
    {
      at: 1,
      doubts: [
        duda(
          "t5-curva-v-activa",
          "¿Por qué la parte activa de la corriente es fija?",
          [
            { say: "La carga fija la potencia, y la tensión la fija la red." },
            { say: "De P = 3 · U · I · cos φ solo queda libre I · cos φ, que tiene que ser fija.", tex: String.raw`P = 3 \cdot U \cdot I \cdot \cos\varphi = \text{cte} \paso{U la fija la red} I \cdot \cos\varphi = \text{cte}` },
          ],
          "La excitación solo mueve la parte reactiva.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t5-curva-v-forma",
          "¿Por qué tiene forma de V?",
          [
            { say: "Dibujamos la corriente frente a la excitación." },
            { say: "Con poca excitación, la máquina absorbe reactiva; al subirla, la reactiva baja, pasa por cero y luego crece cedida." },
            { say: "La corriente total baja hasta el mínimo y vuelve a subir: una V." },
          ],
          "El fondo de la V es el factor de potencia unidad.",
        ),
      ],
    },
  ],
  "t5-sobreexcitado": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-sobre-condensador",
          "¿Por qué se comporta como un condensador?",
          [
            { say: "Un condensador entrega reactiva a la red: su corriente va adelantada a la tensión." },
            { say: "El motor sobreexcitado también cede reactiva y su corriente va adelantada.", tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 \cdot \cos\delta - U)}{X_s} > 0` },
          ],
          "Para la red, motor sobreexcitado y condensador hacen lo mismo con la reactiva.",
        ),
      ],
    },
  ],
  "t5-condensador": [
    {
      at: 1,
      doubts: [
        duda(
          "t5-condensador-delta",
          "¿Por qué el ángulo de carga es casi cero?",
          [
            { say: "Sin carga en el eje, la activa que absorbe es solo la de sus pérdidas: muy poca." },
            { say: "La potencia es proporcional al seno del ángulo. Con potencia casi nula, el seno, y el ángulo, son casi cero:", tex: String.raw`P = \frac{3 \cdot E_0 \cdot U}{X_s} \cdot \operatorname{sen}\delta \approx 0 \paso{El seno es casi 0} \delta \approx 0` },
          ],
          "En vacío, δ ≈ 0 y cos δ ≈ 1.",
        ),
      ],
    },
  ],
  "t5-condensador-banco": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-condensador-continuo",
          "¿Por qué de forma continua?",
          [
            { say: "La reactiva depende de la tensión interna, y la tensión interna de la corriente de excitación.", tex: String.raw`Q = \frac{3 \cdot U \cdot (E_0 - U)}{X_s}; \quad E_0 = f(I_e)` },
            { say: "La excitación se puede variar poco a poco, sin saltos." },
            { say: "En un banco de condensadores solo podemos conectar o desconectar escalones enteros." },
          ],
          "Con la excitación ajustamos la reactiva al valor exacto.",
        ),
      ],
    },
  ],
  "t5-grupo-velocidad": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-grupo-impone",
          "¿Por qué manda el síncrono y no el motor?",
          [
            { say: "El síncrono, enganchado a una red grande, solo puede girar a una velocidad: la de sincronismo.", tex: String.raw`n = \frac{60 \cdot f_{red}}{p}` },
            { say: "El motor de inducción, en cambio, admite cualquier velocidad: solo cambia su deslizamiento y su par." },
          ],
          "El que no puede cambiar de velocidad la impone.",
        ),
      ],
    },
  ],
  "t5-grupo-frecuencia": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-grupo-potencia",
          "¿Por qué el síncrono entrega más potencia?",
          [
            { say: "Más par en el eje a la misma velocidad es más potencia mecánica.", tex: String.raw`P = M \cdot \omega` },
            { say: "El síncrono la convierte: su ángulo de carga crece hasta que la potencia eléctrica iguala a la mecánica." },
          ],
          "Más par del motor, más potencia a la red.",
        ),
      ],
    },
  ],
  "t5-iq": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-iq-perpendicular",
          "¿Por qué solo da par la componente perpendicular?",
          [
            { say: "El par sale de la fuerza entre el flujo y la corriente, como en un conductor dentro de un campo." },
            { say: "La parte de corriente alineada con el flujo solo lo refuerza o lo debilita; la perpendicular es la que empuja.", tex: String.raw`M = k \cdot \Phi_d \cdot I_q` },
          ],
          "I_d da flujo e I_q da par.",
        ),
      ],
    },
  ],
  "t5-id": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-id-debilitar",
          "¿Por qué necesitamos debilitar el flujo?",
          [
            { say: "La tensión inducida crece con la velocidad. Llega un momento en que iguala a la máxima que puede dar el variador.", tex: String.raw`E = k \cdot \Phi \cdot \omega` },
            { say: "Sin margen de tensión, no puede meter corriente: el motor no da par." },
            { say: "Bajando el flujo, bajamos la tensión inducida y recuperamos margen.", tex: String.raw`\Phi = \Phi_{im} + L_d \cdot I_d \paso{Con I_d negativa} \Phi < \Phi_{im} \;\Rightarrow\; E \text{ baja}` },
          ],
          "I_d negativa: menos flujo, menos tensión, más velocidad.",
        ),
      ],
    },
  ],
  "t5-universal": [
    {
      at: 3,
      doubts: [
        duda(
          "t5-universal-signos",
          "¿Por qué el par no cambia de sentido en alterna?",
          [
            { say: "En serie, la misma corriente crea el flujo y recorre el inducido." },
            { say: "Cuando la corriente cambia de signo, el flujo también: los dos signos menos se compensan.", tex: String.raw`(-\Phi) \cdot (-I) = \Phi \cdot I \;\Rightarrow\; M \sim I^2 > 0` },
          ],
          "El par va con I²: siempre del mismo signo.",
        ),
      ],
    },
  ],
  "t5-universal-uso": [
    {
      at: 2,
      doubts: [
        duda(
          "t5-universal-embala",
          "¿Por qué se embala en vacío?",
          [
            { say: "En vacío necesita poco par: poca corriente y, como el flujo va con la corriente, poco flujo." },
            { say: "Para que la tensión inducida equilibre la de la red con poco flujo, tiene que girar muy deprisa.", tex: String.raw`U \approx k \cdot \Phi \cdot \omega \paso{Despejo la velocidad} \omega \approx \frac{U}{k \cdot \Phi}` },
          ],
          "Poco flujo pide mucha velocidad: el motor serie se embala.",
        ),
      ],
    },
  ],
  "t5-dahlander": [
    {
      at: 1,
      doubts: [
        duda(
          "t5-dahlander-polos",
          "¿Por qué invertir una mitad divide los polos entre dos?",
          [
            { say: "Con las dos mitades en el mismo sentido, las dos crean un norte. El flujo vuelve por los huecos entre ellas y allí forma dos sures: 4 polos." },
            { say: "Invirtiendo una mitad, una crea un norte y la otra un sur, y el flujo va directo de uno a otro: solo 2 polos.", tex: String.raw`N \; S \; N \; S \paso{Invierto una mitad} N \; S` },
          ],
          "Mismo devanado, la mitad de polos: el doble de velocidad.",
        ),
      ],
    },
  ],
};
