import { duda, type TestDoubts } from "./duda";

/** Tema 4. Generadores en la red: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "t4-inducido": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-inducido-corriente",
          "¿Por qué el límite del inducido es de corriente y no de potencia activa?",
          [
            { say: "El cobre del estátor se calienta con el cuadrado de la corriente, sea activa o reactiva." },
            { say: "Con la tensión fijada por la red, limitar la corriente es limitar la potencia aparente.", tex: String.raw`S = 3 \cdot U \cdot I \paso{U fija} S_{\text{máx}} = 3 \cdot U \cdot I_n = S_n` },
          ],
          "El estátor no distingue activa de reactiva: le importa la corriente total.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t4-inducido-pitagoras",
          "¿Por qué S² = P² + Q²?",
          [
            { say: "Descomponemos la corriente en una parte en fase con la tensión y otra a 90°." },
            { say: "Multiplicadas por la tensión dan la activa y la reactiva, que forman un ángulo recto: el triángulo de potencias." },
            { say: "La aparente es la hipotenusa, por Pitágoras.", tex: String.raw`P = S \cdot \cos\varphi; \quad Q = S \cdot \operatorname{sen}\varphi
                P^2 + Q^2 = S^2 \cdot (\cos^2\varphi + \operatorname{sen}^2\varphi) = S^2` },
          ],
          "Los puntos con S = S_n forman una circunferencia de radio S_n.",
        ),
      ],
    },
  ],
  "t4-poca-p": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-poca-p-circulo",
          "¿Por qué el límite del rotor es otra circunferencia?",
          [
            { say: "Con la excitación máxima la tensión interna es fija: su extremo solo puede moverse en un círculo de radio E_0,máx." },
            { say: "Pasamos del diagrama de tensiones al de potencias multiplicando por 3 · U / X_s: el círculo sigue siendo un círculo." },
            { say: "Su centro queda donde está la reactiva con E_0 = 0, que es −3 · U² / X_s.", tex: String.raw`\text{centro: } \left(0,\; -\frac{3 \cdot U^2}{X_s}\right); \quad \text{radio} = \frac{3 \cdot E_{0,\text{máx}} \cdot U}{X_s}` },
          ],
          "Excitación máxima: circunferencia centrada en reactiva negativa.",
        ),
      ],
    },
  ],
  "t4-subexcitado": [
    {
      at: 3,
      doubts: [
        duda(
          "t4-subexcitado-angulo",
          "¿Por qué el ángulo se acerca a 90° al subexcitar?",
          [
            { say: "La turbina sigue dando la misma potencia, P." },
            { say: "Con menos tensión interna, la potencia máxima baja. El seno es P entre esa potencia máxima: crece.", tex: String.raw`\operatorname{sen}\delta = \frac{P}{P_{\text{máx}}} \paso{Baja el denominador} \operatorname{sen}\delta \text{ sube}` },
          ],
          "Menos excitación, mismo P: más ángulo.",
        ),
      ],
    },
  ],
  "t4-fp-nominal": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-fp-seno",
          "¿De dónde sale el 0,44?",
          [
            { say: "Usamos sen² + cos² = 1 y despejamos el seno:", tex: String.raw`\operatorname{sen}\varphi = \sqrt{1 - 0{,}9^2} = \sqrt{0{,}19} \approx 0{,}44` },
            { say: "Con 0,8 sale 0,6." },
          ],
          "Con cos φ = 0,9, sen φ ≈ 0,44; con 0,8, sen φ = 0,6.",
        ),
      ],
    },
  ],
  "t4-sn": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-sn-cobre",
          "¿Por qué la corriente máxima la fija el cobre?",
          [
            { say: "Por cada conductor pasa la corriente del inducido, que lo calienta con R · I²." },
            { say: "El calor que puede sacar la refrigeración está limitado: eso fija la corriente máxima.", tex: String.raw`P_{Cu} = 3 \cdot R \cdot I^2 \le P_{\text{evacuada}}` },
          ],
          "Sección del cobre y refrigeración del estátor fijan I_n, y con ella S_n.",
        ),
      ],
    },
  ],
  "t4-linea": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-linea-paralelo",
          "¿Por qué dos líneas en paralelo valen la mitad?",
          [
            { say: "En paralelo, la corriente se reparte entre las dos a partes iguales." },
            { say: "Con la misma caída, pasa el doble de corriente que por una sola: la reactancia equivalente es la mitad.", tex: String.raw`\frac{1}{X} = \frac{1}{X_L} + \frac{1}{X_L} = \frac{2}{X_L} \paso{Doy la vuelta} X = \frac{X_L}{2}` },
          ],
          "Dos iguales en paralelo: X/2.",
        ),
      ],
    },
  ],
  "t4-aislada": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-aislada-frecuencia",
          "¿Por qué sin red la frecuencia sale de la velocidad?",
          [
            { say: "Conectado a una red grande, la red impone la frecuencia y el generador se ajusta a ella." },
            { say: "Solo, nadie la impone: la frecuencia es la que dan sus polos al girar, p · n / 60.", tex: String.raw`f = \frac{p \cdot n}{60}` },
          ],
          "En isla, quien regula la velocidad regula la frecuencia.",
        ),
      ],
    },
  ],
  "t4-jaula-q": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-jaula-siempre",
          "¿Por qué absorbe reactiva aunque genere?",
          [
            { say: "Para generar necesitamos un campo, y en una jaula el campo solo lo puede crear el estátor tomando corriente magnetizante." },
            { say: "Esa corriente va 90° retrasada respecto a la tensión, sea motor o generador.", tex: String.raw`Q_\mu = 3 \cdot U \cdot I_\mu > 0` },
          ],
          "Sin excitación propia, el campo lo paga la red con reactiva.",
        ),
      ],
    },
  ],
  "t4-por-que-sincronos": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-sincronos-tension",
          "¿Por qué la reactiva sostiene la tensión?",
          [
            { say: "Las líneas son sobre todo reactancias: la caída de tensión en ellas depende sobre todo de la reactiva que circula." },
            { say: "Si aportamos reactiva cerca de las cargas, circula menos por las líneas y la tensión cae menos." },
          ],
          "En la red, reactiva y tensión van de la mano.",
        ),
      ],
    },
  ],
  "t4-genera": [
    {
      at: 4,
      doubts: [
        duda(
          "t4-genera-negativa",
          "¿Por qué una potencia negativa quiere decir que genera?",
          [
            { say: "Contamos la potencia mecánica interna como positiva cuando va del entrehierro al eje, como en un motor." },
            { say: "Si sale negativa, va al revés: entra por el eje desde la turbina, cruza el entrehierro hacia el estátor y sale a la red." },
          ],
          "Resistencia de carga negativa: la máquina es generador.",
        ),
      ],
    },
  ],
  "t4-dfig-super": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-dfig-signo",
          "¿Por qué ponemos el signo menos?",
          [
            { say: "Por debajo del sincronismo, con s positivo, el rotor tiene que recibir la fracción s: la toma de la red por el convertidor." },
            { say: "Como contamos como positiva la potencia que el rotor entrega, la que recibe lleva signo menos.", tex: String.raw`P_r = -s \cdot P_s \paso{Por encima del sincronismo} s < 0 \;\Rightarrow\; P_r > 0` },
          ],
          "P_r = −s · P_s: positiva cuando s es negativo.",
        ),
      ],
    },
  ],
  "t4-dfig-convertidor": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-dfig-margen",
          "¿Por qué solo un 30 % de margen?",
          [
            { say: "Elegimos el margen de velocidad que necesita la turbina para aprovechar bien el viento." },
            { say: "Más margen pediría un convertidor mayor; con un 30 % se cubre casi todo el rango útil.", tex: String.raw`|s| \le 0{,}3 \;\Rightarrow\; |P_r| \le 0{,}3 \cdot P_s` },
          ],
          "El convertidor se dimensiona por el deslizamiento máximo.",
        ),
      ],
    },
  ],
  "t4-viento": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-viento-cubo",
          "¿Por qué la velocidad va al cubo?",
          [
            { say: "La energía cinética de cada kilo de aire va con v²." },
            { say: "Y los kilos que atraviesan el rotor cada segundo van con v: masa = densidad · área · velocidad." },
            { say: "Multiplicamos los dos efectos:", tex: String.raw`d \cdot A \cdot v \cdot \frac{1}{2} \cdot v^2 = \frac{1}{2} \cdot d \cdot A \cdot v^3
                \frac{P^{\,\prime}}{P} = \frac{\cancel{\tfrac{1}{2} \cdot d \cdot A} \cdot (2 \cdot v)^3}{\cancel{\tfrac{1}{2} \cdot d \cdot A} \cdot v^3} = 2^3 = 8` },
          ],
          "v² por la energía de cada kilo y v por los kilos por segundo: v³.",
        ),
      ],
    },
  ],
  "t4-betz": [
    {
      at: 2,
      doubts: [
        duda(
          "t4-betz-limite",
          "¿Por qué no se puede captar toda la potencia?",
          [
            { say: "Para sacar energía al aire tenemos que frenarlo." },
            { say: "Si lo parásemos del todo, se acumularía detrás del rotor y no dejaría pasar más aire." },
            { say: "El óptimo es frenarlo a un tercio de su velocidad: así se capta 16/27 de la potencia.", tex: String.raw`C_{p,\text{máx}} = \frac{16}{27} \approx 0{,}59` },
          ],
          "Ninguna turbina pasa del 59 %: el límite de Betz.",
        ),
      ],
    },
  ],
  "t4-multiplicadora": [
    {
      at: 1,
      doubts: [
        duda(
          "t4-multi-lentas",
          "¿Por qué las palas grandes giran tan despacio?",
          [
            { say: "La velocidad de la punta es ω · R: con palas de 50 m, pocas vueltas dan una punta muy rápida." },
            { say: "Cada pala rinde mejor con una velocidad específica concreta, de unas 6 a 8 veces la del viento." },
            { say: "Despejamos ω con un radio grande: sale pequeña.", tex: String.raw`\lambda = \frac{\omega \cdot R}{v} \paso{Despejo la velocidad de giro} \omega = \frac{\lambda \cdot v}{R}
                \omega = \frac{7 \cdot 10}{50} = 1{,}4 \text{ rad/s} \approx 13 \text{ r/min}` },
          ],
          "Radio grande, misma velocidad de punta: pocas vueltas.",
        ),
      ],
    },
  ],
};
