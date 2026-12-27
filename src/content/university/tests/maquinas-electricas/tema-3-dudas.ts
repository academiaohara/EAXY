import { duda, type TestDoubts } from "./duda";

/** Tema 3. Máquinas asíncronas: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "t3-sincronismo": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-sincronismo-campo",
          "¿Por qué el campo gira a esa velocidad?",
          [
            { say: "Vemos que en un ciclo de la corriente, el campo de cada par de polos avanza lo que ocupa un par de polos." },
            { say: "Con p pares de polos, una vuelta completa necesita p ciclos." },
            { say: "Con f ciclos por segundo, el campo da f/p vueltas por segundo; por 60, en vueltas por minuto.", tex: String.raw`\frac{f}{p} \text{ vueltas por segundo} \paso{Por 60} n_1 = \frac{60 \cdot f}{p}` },
          ],
          "n1 = 60 · f / p: la misma fórmula que en las síncronas.",
        ),
      ],
    },
  ],
  "t3-no-sincronismo": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-no-sinc-deslizamiento",
          "¿Qué es el deslizamiento?",
          [
            { say: "Restamos la velocidad del rotor a la del campo: lo que el campo le saca de ventaja.", tex: String.raw`n_1 - n` },
            { say: "La dividimos entre la del campo para tenerla en tanto por uno." },
            { say: "Vale 1 con el rotor parado y 0 si el rotor alcanza al campo.", tex: String.raw`s = \frac{n_1 - n}{n_1}
                n = 0 \;\Rightarrow\; s = 1; \quad n = n_1 \;\Rightarrow\; s = 0` },
          ],
          "El deslizamiento mide cuánto se queda atrás el rotor, en tanto por uno.",
        ),
        duda(
          "t3-no-sinc-e2s",
          "¿Por qué la tensión del rotor es s · E_2?",
          [
            { say: "Con el rotor parado, el campo pasa por delante de las barras a la velocidad de sincronismo: se induce E_2." },
            { say: "Si el rotor gira, el campo pasa más despacio, a la velocidad relativa, que es s veces la de sincronismo." },
            { say: "La tensión inducida es proporcional a esa velocidad.", tex: String.raw`E \sim n_1 - n = s \cdot n_1 \paso{Comparo con el rotor parado} E_{2s} = s \cdot E_2` },
          ],
          "A menos velocidad relativa, menos tensión: E_2s = s · E_2.",
        ),
      ],
    },
  ],
  "t3-fases": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-fases-s2",
          "¿Por qué el deslizamiento sale casi 2?",
          [
            { say: "El campo ahora gira al revés: su velocidad es −n1." },
            { say: "El rotor todavía gira hacia delante, a casi n1." },
            { say: "La velocidad relativa es la suma de las dos, casi 2 · n_1: dividimos entre n1 y sale casi 2.", tex: String.raw`s = \frac{-n_1 - n}{-n_1} = \frac{n_1 + n}{n_1} \paso{n vale casi n_1} s \approx \frac{2 \cdot n_1}{n_1} = 2` },
          ],
          "Campo y rotor van en sentidos contrarios: s ≈ 2.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t3-fases-frena",
          "¿Por qué con s mayor que 1 el motor frena?",
          [
            { say: "El par siempre empuja al rotor en el sentido en que gira el campo." },
            { say: "Si el rotor va en sentido contrario al campo, ese par se opone a su giro." },
          ],
          "Con s > 1 la máquina es freno: a contracorriente.",
        ),
      ],
    },
  ],
  "t3-frecuencia-rotor": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-frec-rotor",
          "¿Por qué la frecuencia del rotor es s · f?",
          [
            { say: "La frecuencia depende de con qué rapidez pasan los polos por delante de las barras." },
            { say: "Con el rotor parado pasan a la velocidad de sincronismo y la frecuencia es la de la red." },
            { say: "Girando, pasan a la velocidad relativa, s veces menor: la frecuencia también es s veces menor.", tex: String.raw`f_2 = \frac{p \cdot (n_1 - n)}{60} = \frac{p \cdot s \cdot n_1}{60} = s \cdot f` },
          ],
          "f2 = s · f: en marcha, el rotor ve unos pocos hercios.",
        ),
      ],
    },
  ],
  "t3-dos-formas": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-dos-formas-pulsante",
          "¿Qué es un campo pulsante?",
          [
            { say: "Una sola bobina con corriente alterna crea un campo siempre en la misma dirección, su eje." },
            { say: "Lo que cambia es su valor: crece, se anula y se invierte al ritmo de la corriente. No gira." },
          ],
          "Pulsante: dirección fija, valor que oscila.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t3-dos-formas-mitades",
          "¿De dónde salen las dos mitades?",
          [
            { say: "Usamos la fórmula del producto de dos cosenos:", tex: String.raw`\cos a \cdot \cos b = \frac{1}{2} \cdot \cos(a - b) + \frac{1}{2} \cdot \cos(a + b)` },
            { say: "Con a = ωt y b = θ, la primera mitad tiene su máximo donde θ = ωt: ese máximo avanza con el tiempo, gira. La segunda tiene su máximo en θ = −ωt: gira al revés." },
          ],
          "Un campo pulsante es la suma de dos campos de media amplitud que giran en sentidos contrarios.",
        ),
      ],
    },
    {
      at: 4,
      doubts: [
        duda(
          "t3-dos-formas-suma",
          "¿Por qué unas mitades se suman y otras se anulan?",
          [
            { say: "En la bobina b restamos 120° al tiempo y 120° al espacio. En la mitad que gira con las fases los dos se restan y desaparecen: es igual que la de la bobina a.", tex: String.raw`\cos\left((\omega t - 120^\circ) - (\theta - 120^\circ)\right) = \cos(\omega t - \theta)` },
            { say: "En la otra mitad los dos 120° se suman y quedan 240°:", tex: String.raw`\cos\left((\omega t - 120^\circ) + (\theta - 120^\circ)\right) = \cos(\omega t + \theta - 240^\circ)` },
            { say: "Con la bobina c pasa lo mismo con 480°, que es 120°. Las tres mitades que giran al revés quedan a 0°, 240° y 120°: como tres fasores equilibrados, suman cero." },
          ],
          "Tres mitades iguales se suman y las otras tres se anulan: queda 3/2 · B_m girando.",
        ),
      ],
    },
  ],
  "t3-armonicos": [
    {
      at: 3,
      doubts: [
        duda(
          "t3-armonicos-corriente",
          "¿Por qué no depende de la corriente?",
          [
            { say: "La corriente multiplica a toda la forma de onda, igual que subir el volumen sube todas las notas a la vez." },
            { say: "Cada armónico crece en la misma proporción que la fundamental." },
            { say: "El porcentaje es un cociente entre los dos, así que la corriente se simplifica.", tex: String.raw`\frac{F_k}{F_1} = \frac{\cancel{N} \cdot \cancel{i} \cdot a_k}{\cancel{N} \cdot \cancel{i} \cdot a_1} = \frac{a_k}{a_1}` },
          ],
          "El porcentaje de armónicos lo decide cómo está bobinado, no la corriente.",
        ),
      ],
    },
  ],
  "t3-distribuido": [
    {
      at: 3,
      doubts: [
        duda(
          "t3-distribuido-paso",
          "¿Por qué acortar el paso debilita los armónicos?",
          [
            { say: "Los dos lados de una bobina de paso entero están justo a un polo de distancia: sus tensiones se suman enteras." },
            { say: "Si acortamos un ángulo α, para la fundamental el desfase es pequeño, pero el armónico k ve un desfase k veces mayor." },
            { say: "Con el desfase adecuado, las dos tensiones del armónico casi se anulan." },
          ],
          "Acortar el paso cuesta poco a la fundamental y mucho a los armónicos.",
        ),
      ],
    },
  ],
  "t3-r2s": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-r2s-sumo-resto",
          "¿Por qué sumamos y restamos R′_2?",
          [
            { say: "Queremos ver qué parte de R′_2/s es pérdida real y qué parte es carga." },
            { say: "Restamos y sumamos lo mismo, que no cambia nada, y agrupamos:", tex: String.raw`\frac{R^{\,\prime}_2}{s} - R^{\,\prime}_2 = R^{\,\prime}_2 \cdot \frac{1 - s}{s}` },
          ],
          "Así separamos la jaula (R′_2) de la carga mecánica (R′_2 · (1 − s)/s).",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t3-r2s-carga",
          "¿Por qué una resistencia representa la carga mecánica?",
          [
            { say: "En el circuito solo podemos dibujar elementos eléctricos." },
            { say: "La potencia mecánica sale del circuito igual que el calor de una resistencia: es potencia activa que no vuelve." },
            { say: "Elegimos una resistencia que consuma justo esa potencia con la corriente del rotor." },
          ],
          "La resistencia de carga es un truco para contar la potencia mecánica.",
        ),
      ],
    },
  ],
  "t3-arranque": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-arranque-s1",
          "¿Por qué con el rotor parado s = 1?",
          [
            { say: "Sustituimos n = 0 en la definición del deslizamiento:", tex: String.raw`s = \frac{n_1 - 0}{n_1} = 1` },
            { say: "Con s = 1, el factor (1 − s)/s se anula y desaparece la resistencia de carga." },
          ],
          "Parado no hay potencia mecánica: la resistencia de carga vale cero.",
        ),
      ],
    },
    {
      at: 3,
      doubts: [
        duda(
          "t3-arranque-fp",
          "¿Por qué el factor de potencia es tan malo?",
          [
            { say: "En el arranque solo quedan resistencias y reactancias de dispersión." },
            { say: "Las reactancias son varias veces mayores que las resistencias: el ángulo de la impedancia se acerca a 90°." },
          ],
          "Mucha reactancia y poca resistencia: corriente muy retrasada.",
        ),
      ],
    },
  ],
  "t3-jaula-pierde": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-jaula-s",
          "¿Por qué las pérdidas de la jaula son s · P_a?",
          [
            { say: "Comparamos las dos fórmulas: son iguales salvo que en la del entrehierro la resistencia va dividida entre s." },
            { say: "Dividimos una entre otra:", tex: String.raw`\frac{P_{Cu2}}{P_a} = \frac{\cancel{3} \cdot \cancel{R^{\,\prime}_2} \cdot \cancel{{I^{\,\prime}_2}^2}}{\cancel{3} \cdot \cancel{R^{\,\prime}_2} / s \cdot \cancel{{I^{\,\prime}_2}^2}} = s` },
          ],
          "La jaula se queda con la fracción s de lo que cruza el entrehierro.",
        ),
      ],
    },
  ],
  "t3-s-pequeno": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-s-pequeno-rend",
          "¿Por qué el rendimiento no puede pasar de 1 − s?",
          [
            { say: "Seguimos la potencia: entra P_1, cruza el entrehierro P_a (algo menos) y llega al eje P_mi = (1 − s) · P_a (aún menos)." },
            { say: "La útil es todavía menor por las pérdidas mecánicas." },
            { say: "Así que útil entre absorbida queda por debajo de P_mi/P_a = 1 − s.", tex: String.raw`\eta = \frac{P_{\text{útil}}}{P_1} < \frac{P_{mi}}{P_a} = \frac{(1 - s) \cdot P_a}{P_a} = 1 - s` },
          ],
          "Con s = 4 %, el rendimiento no puede pasar del 96 %.",
        ),
      ],
    },
  ],
  "t3-vacio": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-vacio-entrehierro",
          "¿Por qué el entrehierro pide tanta corriente?",
          [
            { say: "La fuerza magnetomotriz que necesita un tramo es su longitud por H, y H = B/μ." },
            { say: "El aire tiene una μ miles de veces menor que el hierro: para la misma inducción, H es miles de veces mayor.", tex: String.raw`F = H \cdot l = \frac{B}{\mu} \cdot l
                \frac{F_{aire}}{F_{Fe}} = \frac{g / \mu_0}{l_{Fe} / \mu_{Fe}}` },
            { say: "Por eso medio milímetro de aire pide más que todo el camino de hierro." },
          ],
          "El entrehierro, aunque sea fino, se lleva casi toda la corriente magnetizante.",
        ),
      ],
    },
  ],
  "t3-tension-par": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-tension-par-cuadrado",
          "¿Por qué el par va con el cuadrado de la tensión?",
          [
            { say: "A deslizamiento fijo, las impedancias no cambian: la corriente es proporcional a la tensión." },
            { say: "El par es proporcional a la potencia del entrehierro, que va con el cuadrado de la corriente.", tex: String.raw`I \sim U \paso{El par va con el cuadrado de la corriente} M \sim U^2
                \frac{M^{\,\prime}}{M} = 0{,}9^2 = 0{,}81` },
          ],
          "Tensión al 90 %, par al 81 %.",
        ),
      ],
    },
  ],
  "t3-tension-desliz": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-desliz-recta",
          "¿Por qué el par es proporcional a s en la zona de trabajo?",
          [
            { say: "Con s pequeño, R′_2/s es mucho mayor que R_1 y que X_cc: en el denominador solo cuenta ella." },
            { say: "Simplificamos: una R′_2/s arriba y su cuadrado abajo dejan s/R′_2.", tex: String.raw`\frac{R^{\,\prime}_2 / s}{(R^{\,\prime}_2 / s)^2} = \frac{s}{R^{\,\prime}_2}` },
          ],
          "Cerca del sincronismo la curva par-deslizamiento es casi una recta.",
        ),
      ],
    },
    {
      at: 2,
      doubts: [
        duda(
          "t3-desliz-cuanto",
          "¿Cuánto sube el deslizamiento si la tensión baja un 10 %?",
          [
            { say: "Sustituimos U′ = 0,9 · U:", tex: String.raw`s^{\,\prime} = s \cdot \left(\frac{1}{0{,}9}\right)^2 \approx 1{,}23 \cdot s` },
            { say: "El rotor gira algo más despacio y la jaula pierde más." },
          ],
          "Un 10 % menos de tensión: un 23 % más de deslizamiento.",
        ),
      ],
    },
  ],
  "t3-estrella-triangulo": [
    {
      at: 3,
      doubts: [
        duda(
          "t3-yd-tercio",
          "¿Por qué la corriente de línea baja a un tercio y no a raíz de tres?",
          [
            { say: "La conexión en estrella baja la tensión de cada bobina raíz de tres veces: su corriente también baja raíz de tres." },
            { say: "Además, en triángulo la de línea era raíz de tres veces la de bobina, y en estrella es igual." },
            { say: "Las dos reducciones se multiplican: raíz de tres por raíz de tres es tres.", tex: String.raw`\frac{1}{\sqrt{3}} \cdot \frac{1}{\sqrt{3}} = \frac{1}{3}` },
          ],
          "Dos factores raíz de tres seguidos: un tercio.",
        ),
      ],
    },
  ],
  "t3-placa": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-placa-leer",
          "¿Cómo leemos 230/400 V?",
          [
            { say: "El número bajo va con triángulo y el alto con estrella." },
            { say: "En los dos casos, cada bobina recibe 230 V: es su tensión de diseño.", tex: String.raw`\Delta: \; U_{bob} = 230 \text{ V}; \quad Y: \; U_{bob} = \frac{400}{\sqrt{3}} \approx 230 \text{ V}` },
          ],
          "Cada bobina es de 230 V; la red decide la conexión.",
        ),
      ],
    },
  ],
  "t3-bobinado": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-bobinado-sm",
          "¿Por qué más resistencia en el rotor da más par al arrancar?",
          [
            { say: "El par máximo no depende de la resistencia del rotor; lo que cambia es a qué deslizamiento aparece." },
            { say: "Con más resistencia, el par máximo se desplaza hacia deslizamientos mayores." },
            { say: "Si lo llevamos a s = 1, el motor arranca con su par máximo.", tex: String.raw`s_M \approx \frac{R^{\,\prime}_2 + R^{\,\prime}_{ad}}{X_{cc}} = 1 \paso{Despejo la resistencia} R^{\,\prime}_{ad} = X_{cc} - R^{\,\prime}_2` },
          ],
          "La resistencia añadida lleva el par máximo al arranque.",
        ),
      ],
    },
  ],
  "t3-ventilador": [
    {
      at: 2,
      doubts: [
        duda(
          "t3-ventilador-corriente",
          "¿Por qué la corriente no baja con la velocidad?",
          [
            { say: "El par es proporcional al flujo por la corriente del rotor." },
            { say: "El variador mantiene el flujo nominal: para dar el par nominal hace falta la corriente nominal, sea cual sea la velocidad.", tex: String.raw`M = k \cdot \Phi \cdot I \paso{M y el flujo nominales} I = I_n` },
          ],
          "Mismo par, misma corriente, mismas pérdidas en el cobre.",
        ),
      ],
    },
  ],
  "t3-ip": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-ip-cifras",
          "¿Por qué dos cifras?",
          [
            { say: "Cada cifra mide una cosa distinta: la primera, los sólidos (dedos, herramientas, polvo); la segunda, el agua." },
            { say: "Cuanto mayor es cada una, más protege. Leemos IP55 como «protegido contra polvo y chorros de agua»." },
          ],
          "IP55: 5 contra sólidos, 5 contra agua.",
        ),
      ],
    },
  ],
  "t3-tamano": [
    {
      at: 1,
      doubts: [
        duda(
          "t3-tamano-normalizado",
          "¿Por qué se mide por la altura del eje?",
          [
            { say: "Lo que hay que respetar al cambiar un motor es dónde queda el eje respecto a la máquina que mueve." },
            { say: "Si la altura del eje y la posición de las patas están normalizadas, el nuevo motor encaja en la misma bancada." },
          ],
          "El tamaño es la altura del eje en milímetros.",
        ),
      ],
    },
  ],
  "t3-polos-tamano": [
    {
      at: 3,
      doubts: [
        duda(
          "t3-polos-volumen",
          "¿Por qué el par decide el tamaño y no la potencia?",
          [
            { say: "La fuerza sobre los conductores la limitan la inducción del hierro y el calor del cobre, sea cual sea la velocidad." },
            { say: "Con esa fuerza por unidad de superficie, el par crece con superficie por radio: con el volumen del rotor." },
            { say: "La potencia es par por velocidad: girando más rápido sacamos más potencia del mismo volumen.", tex: String.raw`M = \frac{P}{\omega} \paso{Misma potencia, tres veces menos velocidad} M_6 = 3 \cdot M_2` },
          ],
          "A la misma potencia, el motor lento necesita más par y más volumen.",
        ),
      ],
    },
  ],
};
