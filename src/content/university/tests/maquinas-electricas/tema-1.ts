import type { TestQuestion } from "../types";

/** Tema 1. Transformadores. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "t1-frecuencia",
    lesson: "flujo-tension-espiras",
    q: "Un transformador de 50 Hz se conecta a su tensión nominal, pero a una red de 40 Hz. ¿Qué le pasa al flujo del núcleo?",
    options: ["Se mantiene igual: lo fija la tensión de la red", "Baja un 20 % y el núcleo trabaja más descargado", "Sube un 25 % y el núcleo se acerca a la saturación", "Depende solo de la carga que tenga conectada"],
    answer: 2,
    steps: [
      {
        say: "Por la ley de Faraday, un flujo senoidal induce en las N espiras del primario una tensión eficaz:",
        tex: String.raw`U = 4{,}44 \cdot f \cdot N \cdot \Phi_{\text{máx}}`,
      },
      {
        say: "La caída en el devanado es pequeña: la tensión inducida casi iguala a la de la red. Por eso el flujo no lo elige el transformador, lo impone la tensión. Despejamos el flujo:",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U}{4{,}44 \cdot f \cdot N}`,
      },
      {
        say: "Comparo las dos frecuencias. Dividir por una fracción es multiplicar por su inversa, y la tensión y las espiras son las mismas en los dos casos:",
        tex: String.raw`\frac{\Phi_{40}}{\Phi_{50}} = \frac{\cancel{U}}{\cancel{4{,}44} \cdot 40 \cdot \cancel{N}} \cdot \frac{\cancel{4{,}44} \cdot 50 \cdot \cancel{N}}{\cancel{U}} \paso{Se van U, N y el 4,44} \frac{\Phi_{40}}{\Phi_{50}} = \frac{50}{40} = 1{,}25`,
      },
      {
        say: "El flujo sube un 25 %. El núcleo, diseñado para trabajar cerca del codo de saturación, se satura y la corriente de vacío se dispara.",
        figure: "curva-saturacion",
      },
    ],
  },
  {
    id: "t1-ferromagnetico",
    lesson: "flujo-tension-espiras",
    q: "¿Por qué el núcleo de un transformador es de material ferromagnético?",
    options: [
      "Para aislar eléctricamente el primario del secundario",
      "Para crear el flujo con poca corriente y guiarlo entre los devanados",
      "Para reducir las pérdidas en el cobre de los dos devanados",
      "Para aumentar la tensión de cortocircuito y limitar las corrientes de falta",
    ],
    answer: 1,
    steps: [
      {
        say: "El transformador funciona con un flujo que va y viene y abraza a las dos bobinas. Cuánto flujo hace falta no lo elegimos: lo fija la tensión de la red.",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U}{4{,}44 \cdot f \cdot N}`,
      },
      {
        say: "Ese flujo lo crea la corriente de vacío del primario. Funciona como un circuito eléctrico: N · I empuja el flujo y la reluctancia del camino se opone.",
        tex: String.raw`\Phi = \frac{N \cdot I}{R_m}; \quad R_m = \frac{l}{\mu \cdot S}`,
      },
      {
        say: "Despejamos la corriente. Con el flujo fijo, cuanto más permeable es el núcleo, menos corriente hace falta:",
        tex: String.raw`I = \frac{\Phi \cdot R_m}{N}
I = \frac{\Phi \cdot l}{N \cdot \mu \cdot S}`,
      },
      {
        say: "El hierro tiene una permeabilidad unas 3000 veces la del aire. Con núcleo de hierro, la corriente magnetizante es unas 3000 veces menor que con un núcleo de aire:",
        tex: String.raw`\mu_{Fe} \approx 3\,000 \cdot \mu_0
I_{Fe} = \frac{\Phi \cdot l}{N \cdot 3\,000 \cdot \mu_0 \cdot S} = \frac{I_{aire}}{3\,000}`,
      },
      {
        say: "Además, el flujo va por donde menos reluctancia encuentra: casi todo se queda dentro del hierro y llega a la otra bobina. El núcleo crea el flujo con poca corriente y lo guía de un devanado al otro.",
      },
    ],
  },
  {
    id: "t1-conexion",
    lesson: "flujo-tension-espiras",
    q: "La corriente de conexión de un transformador en vacío es mayor cuando…",
    options: [
      "se conecta con la carga nominal puesta en el secundario",
      "la red tiene poca potencia de cortocircuito y su tensión cae",
      "se cierra en el máximo de la tensión, con el núcleo totalmente desmagnetizado",
      "se cierra cuando la tensión pasa por cero y el remanente suma con el flujo",
    ],
    answer: 3,
    steps: [
      {
        say: "Conectar el transformador es cerrar el interruptor que lo une a la red. La tensión de la red es una senoide que a 50 Hz pasa por cero 100 veces por segundo, y el interruptor puede cerrarse en cualquier punto de la onda. «Cerrar en el paso por cero» es que, justo al cerrar, la tensión instantánea vale 0. Empezamos a contar el tiempo, t = 0, en ese instante, con la tensión a punto de subir:",
        tex: String.raw`u = U_{\text{máx}} \cdot \operatorname{sen}(\omega t) \paso{En t = 0} u = U_{\text{máx}} \cdot \operatorname{sen} 0 = 0`,
      },
      {
        say: "Despreciamos la resistencia y la dispersión del primario. Entonces la tensión de la red es la que induce el flujo: N por la derivada del flujo respecto al tiempo (ley de Faraday). Despejamos esa derivada:",
        tex: String.raw`u = N \cdot \frac{d\Phi}{dt} \paso{Paso N dividiendo} \frac{d\Phi}{dt} = \frac{u}{N}`,
      },
      {
        say: "Pasamos dt multiplicando y nos queda el diferencial del flujo, dΦ: el pequeño cambio del flujo en un instante dt. Integramos los dos lados entre la conexión y un instante t cualquiera. A la izquierda, sumar todos los pequeños cambios del flujo da lo que ha cambiado en total. A la derecha, la variable de integración la llamamos s para no confundirla con el límite t:",
        tex: String.raw`\frac{d\Phi}{dt} = \frac{U_{\text{máx}}}{N} \cdot \operatorname{sen}(\omega t) \paso{Paso dt multiplicando} d\Phi = \frac{U_{\text{máx}}}{N} \cdot \operatorname{sen}(\omega t) \, dt
\int_{\Phi(0)}^{\Phi(t)} d\Phi = \frac{U_{\text{máx}}}{N} \int_0^t \operatorname{sen}(\omega s) \, ds
\Phi(t) - \Phi(0) = \frac{U_{\text{máx}}}{N} \int_0^t \operatorname{sen}(\omega s) \, ds`,
      },
      {
        say: "La primitiva de sen(ωs) es −cos(ωs) entre ω. Aplicamos la regla de Barrow, valor arriba menos valor abajo, y recordamos que cos 0 = 1:",
        tex: String.raw`\Phi(t) - \Phi(0) = \frac{U_{\text{máx}}}{N \cdot \omega} \cdot \big[-\cos(\omega s)\big]_0^t
\Phi(t) - \Phi(0) = \frac{U_{\text{máx}}}{N \cdot \omega} \cdot \big(-\cos(\omega t) + \cos 0\big) \paso{cos 0 = 1} \Phi(t) - \Phi(0) = \frac{U_{\text{máx}}}{N \cdot \omega} \cdot \big(1 - \cos(\omega t)\big)`,
      },
      {
        say: "El cociente U_máx entre N · ω es la amplitud del flujo en régimen, Φ_máx: es la fórmula del 4,44 escrita con valores máximos. Lo sustituimos:",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U_{\text{máx}}}{N \cdot \omega} \paso{Sustituyo} \Phi(t) - \Phi(0) = \Phi_{\text{máx}} - \Phi_{\text{máx}} \cdot \cos(\omega t)`,
      },
      {
        say: "Falta Φ(0), el flujo justo al conectar. El hierro guarda algo de magnetismo de la última vez que funcionó: el remanente Φ_r. Y el flujo no puede saltar de golpe, porque haría falta una tensión infinita. Así que el flujo arranca del remanente:",
        tex: String.raw`\Phi(0) = \Phi_r \paso{Sustituyo} \Phi(t) = \Phi_r + \Phi_{\text{máx}} - \Phi_{\text{máx}} \cdot \cos(\omega t)`,
      },
      {
        say: "Comparamos con el régimen permanente. Ahí el flujo oscila centrado en cero, entre −Φ_máx y +Φ_máx, y en t = 0 valdría −Φ_máx. El flujo real es ese mismo más una constante, Φ_r + Φ_máx: toda la senoide queda desplazada hacia arriba.",
        tex: String.raw`\Phi_{\text{rég}} = -\Phi_{\text{máx}} \cdot \cos(\omega t)
\Phi(t) = \Phi_{\text{rég}} + \big(\Phi_r + \Phi_{\text{máx}}\big)`,
      },
      {
        say: "Medio ciclo después de conectar, ωt = 180° y el coseno vale −1. Ahí el flujo llega a su pico:",
        tex: String.raw`\omega t = 180^\circ \paso{cos 180° = -1} \Phi_{\text{pico}} = \Phi_r + \Phi_{\text{máx}} - \Phi_{\text{máx}} \cdot (-1)
\Phi_{\text{pico}} = \Phi_r + 2 \cdot \Phi_{\text{máx}}`,
        figure: "flujo-conexion",
      },
      {
        say: "¿De dónde sale el 2? Es lo que sube el flujo durante medio ciclo de tensión positiva: el área de media onda entre N. En régimen esa subida va de −Φ_máx a +Φ_máx. Al conectar en el cero empieza en Φ_r en vez de en −Φ_máx, así que termina en Φ_r + 2 · Φ_máx:",
        tex: String.raw`\Delta\Phi = \frac{1}{N} \int_0^{T/2} U_{\text{máx}} \cdot \operatorname{sen}(\omega t) \, dt = \frac{U_{\text{máx}}}{N \cdot \omega} \cdot \big[-\cos(\omega t)\big]_0^{T/2}
\Delta\Phi = \frac{U_{\text{máx}}}{N \cdot \omega} \cdot \big(1 + 1\big) = 2 \cdot \Phi_{\text{máx}}`,
      },
      {
        say: "El sentido del remanente cuenta. Si tiene el mismo sentido que el flujo que va a crecer, se suma: es el peor caso, el de la respuesta correcta. Si va al revés, se resta y el pico es menor:",
        tex: String.raw`\text{mismo sentido: } \Phi_{\text{pico}} = 2 \cdot \Phi_{\text{máx}} + |\Phi_r|
\text{sentido contrario: } \Phi_{\text{pico}} = 2 \cdot \Phi_{\text{máx}} - |\Phi_r|`,
      },
      {
        say: "El codo es el punto donde se dobla la curva de magnetización. Por debajo, el flujo crece en proporción a la corriente. Por encima, el hierro se satura y cada poco de flujo cuesta muchísima corriente. El transformador trabaja con Φ_máx justo por debajo del codo, así que casi el doble de flujo lo lleva muy lejos: la corriente de conexión llega a muchas veces la nominal. Se amortigua en unos ciclos por la resistencia del devanado.",
      },
      {
        say: "Si se cierra en el máximo de tensión, contamos el tiempo desde ahí. La primitiva del coseno es el seno, que vale 0 en t = 0: no aparece ninguna constante que desplace la senoide. Con un remanente pequeño, el flujo entra directamente en régimen, sin pico.",
        tex: String.raw`u = U_{\text{máx}} \cdot \cos(\omega t) \paso{Integro igual} \Phi(t) = \Phi_r + \Phi_{\text{máx}} \cdot \operatorname{sen}(\omega t)`,
      },
    ],
  },
  {
    id: "t1-vacio",
    lesson: "circuito-equivalente-ensayos",
    q: "¿Qué se obtiene del ensayo de vacío?",
    options: [
      "Las pérdidas en el hierro y la rama magnetizante",
      "Las pérdidas en el cobre a plena carga y a carga parcial",
      "La tensión y la impedancia de cortocircuito",
      "La resistencia de los dos devanados",
    ],
    answer: 0,
    steps: [
      {
        say: "Se alimenta el primario a tensión nominal con el secundario abierto y se miden la tensión, la corriente de vacío y la potencia. En el circuito equivalente, por el secundario abierto no pasa corriente: toda la corriente de vacío I₀ atraviesa R₁ y X₁ y llega a la rama de vacío, donde se reparte entre R_Fe y X_μ.",
        figure: "circuito-vacio",
      },
      {
        say: "La corriente de vacío es muy pequeña. Las pérdidas en el cobre son las de I₀ al pasar por R₁, y van con su cuadrado: casi toda la potencia medida es del hierro, la que se consume en R_Fe.",
        tex: String.raw`P_0 = P_{Fe} + R_1 \cdot I_0^2 \paso{I_0 es un pequeño porcentaje de la nominal} P_0 \approx P_{Fe}`,
      },
      {
        say: "Las pérdidas en el hierro, en cambio, no se desprecian: dependen del flujo, no de la corriente, y el flujo lo fija la tensión. El ensayo se hace a tensión nominal, así que el flujo es el nominal y el hierro pierde lo mismo que en carga. Son la histéresis más las corrientes de Foucault; en el circuito, la potencia que se consume en R_Fe:",
        tex: String.raw`P_{Fe} = P_h + P_F = k_h \cdot f \cdot B_m^{\alpha} + k_F \cdot e^2 \cdot f^2 \cdot B_m^2
B_m \sim \frac{U_1}{f} \paso{A frecuencia fija} P_{Fe} \sim U_1^2
P_{Fe} = \frac{U_1^2}{R_{Fe}}`,
      },
      {
        say: "La segunda parte de la respuesta es la rama de magnetización. Con la potencia sale el ángulo φ₀ que I₀ va por detrás de U₁. Se reparte en una parte en fase con la tensión, I_Fe, y otra 90° por detrás, I_μ:",
        tex: String.raw`\cos\varphi_0 = \frac{P_0}{U_1 \cdot I_0}; \quad I_{Fe} = I_0 \cdot \cos\varphi_0; \quad I_\mu = I_0 \cdot \operatorname{sen}\varphi_0`,
        figure: "fasorial-vacio",
      },
      {
        say: "Cada parte es la corriente de una rama. I_Fe pasa por R_Fe, que representa las pérdidas en el hierro, e I_μ pasa por X_μ, la que magnetiza el núcleo. Las dos ramas tienen la tensión U₁ (la caída en R₁ y X₁ es despreciable):",
        tex: String.raw`R_{Fe} = \frac{U_1}{I_{Fe}}; \quad X_\mu = \frac{U_1}{I_\mu}`,
      },
    ],
  },
  {
    id: "t1-cortocircuito",
    lesson: "circuito-equivalente-ensayos",
    q: "¿Por qué en el ensayo de cortocircuito se miden casi solo pérdidas en el cobre?",
    options: [
      "Porque el secundario está abierto y no circula corriente por él",
      "Porque con tensión reducida el flujo es pequeño y el hierro apenas pierde",
      "Porque se hace a frecuencia reducida y así el hierro apenas tiene pérdidas",
      "Porque el núcleo está saturado y ya no admite más pérdidas",
    ],
    answer: 1,
    steps: [
      {
        say: "Con el secundario en cortocircuito se sube poco a poco la tensión del primario hasta que circula la corriente nominal. En el circuito equivalente, esa corriente pasa por R_cc y X_cc y vuelve por el puente del secundario. La rama de vacío casi no lleva corriente, como vemos ahora.",
        figure: "circuito-cortocircuito",
      },
      {
        say: "Basta un pequeño porcentaje de la tensión nominal, la tensión de cortocircuito:",
        tex: String.raw`U_{cc} = \varepsilon_{cc} \cdot U_{1n}; \quad \varepsilon_{cc} \approx 4 \text{ a } 12\,\%`,
      },
      {
        say: "El flujo es proporcional a la tensión, y las pérdidas en el hierro, más o menos a su cuadrado. Con un 5 % de la tensión, el hierro pierde un 0,25 % de lo que pierde a tensión nominal:",
        tex: String.raw`\frac{P_{Fe,cc}}{P_{Fe,n}} = \left(\frac{U_{cc}}{U_{1n}}\right)^2 = 0{,}05^2 = 0{,}0025`,
      },
    ],
  },
  {
    id: "t1-cc-obtiene",
    lesson: "circuito-equivalente-ensayos",
    q: "¿Qué se obtiene del ensayo de cortocircuito?",
    options: [
      "Las pérdidas en el hierro y la rama de magnetización a tensión nominal",
      "$R_{cc}$, $X_{cc}$ y las pérdidas en el cobre a corriente nominal",
      "La relación de transformación",
      "La corriente de vacío",
    ],
    answer: 1,
    steps: [
      {
        say: "Se cortocircuita el secundario y se sube la tensión del primario hasta que circula la corriente nominal. Se miden esa tensión, U_cc, la corriente y la potencia, P_cc.",
        figure: "circuito-cortocircuito",
      },
      {
        say: "Con tan poca tensión el hierro casi no pierde: la potencia medida es la del cobre a corriente nominal. De ella sale R_cc:",
        tex: String.raw`P_{cc} \approx R_{cc} \cdot I_{1n}^2 \paso{Despejo} R_{cc} = \frac{P_{cc}}{I_{1n}^2}`,
      },
      {
        say: "La tensión entre la corriente da la impedancia de cortocircuito, y con R_cc sale X_cc:",
        tex: String.raw`Z_{cc} = \frac{U_{cc}}{I_{1n}} \paso{Z_cc es la hipotenusa} X_{cc} = \sqrt{Z_{cc}^2 - R_{cc}^2}`,
      },
    ],
  },
  {
    id: "t1-laminado",
    lesson: "circuito-equivalente-ensayos",
    q: "El núcleo se hace de chapas finas aisladas entre sí. ¿Qué se consigue?",
    options: [
      "Reducir la histéresis del material del núcleo",
      "Aumentar la permeabilidad del núcleo y bajar la corriente de vacío",
      "Cortar el paso a las corrientes de Foucault y a sus pérdidas",
      "Reducir el flujo de dispersión entre los dos devanados",
    ],
    answer: 2,
    steps: [
      {
        say: "El hierro es conductor: el flujo alterno induce tensiones dentro de él y circulan corrientes en planos perpendiculares al flujo, las de Foucault.",
      },
      {
        say: "Con chapas finas y aisladas, cada corriente queda encerrada en su chapa: su camino es estrecho y tiene mucha resistencia.",
      },
      {
        say: "Sus pérdidas crecen con el cuadrado del espesor de la chapa:",
        tex: String.raw`P_F \sim e^2 \cdot f^2 \cdot B_m^2`,
      },
    ],
  },
  {
    id: "t1-ferranti",
    lesson: "caida-tension-ferranti",
    q: "Con una carga capacitiva, la tensión del secundario sube por encima de la de vacío. ¿Por qué?",
    options: [
      "Porque bajan las pérdidas en el hierro al aumentar la carga",
      "Porque la relación de transformación efectiva aumenta al conectar la carga capacitiva",
      "Porque la corriente de vacío se anula al conectar la carga",
      "Porque el término reactivo de la caída es negativo y supera al resistivo",
    ],
    answer: 3,
    steps: [
      {
        say: "U_20 es la tensión del secundario en vacío, sin carga: la de la red pasada al secundario, U_1 entre la relación de transformación. Con carga, y despreciando la rama de vacío, el transformador es esa fuente con R_cc y X_cc en serie, pasadas al secundario. La corriente I_2 de la carga pasa por las dos y en cada una cae una tensión. U_20 es la suma de U_2 y esas dos caídas, sumadas como fasores:",
        tex: String.raw`\vec U_{20} = \vec U_2 + R_{cc} \cdot \vec I_2 + j \cdot X_{cc} \cdot \vec I_2`,
        figure: "circuito-carga",
      },
      {
        say: "La caída relativa es lo que baja la tensión al cargar, en tanto por uno de la de vacío. Como las caídas son pequeñas frente a U_2, Kapp se queda solo con la parte de cada una en la dirección de U_2: la de R_cc va con el coseno y la de X_cc con el seno:",
        tex: String.raw`\varepsilon_c = \frac{U_{20} - U_2}{U_{20}}
U_{20} - U_2 \approx R_{cc} \cdot I_2 \cdot \cos\varphi + X_{cc} \cdot I_2 \cdot \operatorname{sen}\varphi \paso{Divido entre U_20} \varepsilon_c = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`,
      },
      {
        say: "Con carga capacitiva la corriente va por delante de la tensión: el ángulo es negativo y el seno cambia de signo. En el dibujo, la caída en X_cc va 90° por delante de I_2 y apunta hacia atrás:",
        tex: String.raw`\varphi < 0 \paso{El seno es negativo} \varepsilon_c = c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi - \varepsilon_{Xcc} \cdot \operatorname{sen}|\varphi|)`,
        figure: "fasorial-ferranti",
      },
      {
        say: "En un transformador la reactancia de dispersión pesa más que la resistencia. Si gana el término reactivo, la caída sale negativa y la tensión en carga sube por encima de la de vacío: es el efecto Ferranti.",
        tex: String.raw`\varepsilon_{Xcc} \cdot \operatorname{sen}|\varphi| > \varepsilon_{Rcc} \cdot \cos\varphi \paso{Caída negativa} U_2 > U_{20}`,
      },
    ],
  },
  {
    id: "t1-dispersion",
    lesson: "caida-tension-ferranti",
    q: "El flujo de dispersión de un transformador…",
    options: [
      "limita la corriente de cortocircuito, pero aumenta la caída en carga",
      "aumenta la corriente de cortocircuito y reduce la caída en carga",
      "no influye en su funcionamiento, porque se cierra por el aire y no por el núcleo",
      "reduce las pérdidas en el hierro al desviar parte del flujo",
    ],
    answer: 0,
    steps: [
      {
        say: "El flujo de dispersión es el que abraza a un solo devanado. En el circuito equivalente aparece como la reactancia de cortocircuito:",
        tex: String.raw`X_{cc} = X_1 + X^{\,\prime}_2`,
      },
      {
        say: "En un cortocircuito en bornes, la corriente solo atraviesa R_cc y X_cc: solo la impedancia de cortocircuito la limita. La escribimos con la tensión de cortocircuito y sustituimos:",
        tex: String.raw`Z_{cc} = \frac{\varepsilon_{cc} \cdot U_{1n}}{I_n}
I_{cc} = \frac{U_{1n}}{Z_{cc}} = \frac{\cancel{U_{1n}}}{\varepsilon_{cc} \cdot \cancel{U_{1n}} / I_n} = \frac{I_n}{\varepsilon_{cc}}`,
      },
      {
        say: "En carga, la misma reactancia produce caída de tensión:",
        tex: String.raw`\varepsilon_c \approx c \cdot (\varepsilon_{Rcc} \cdot \cos\varphi + \varepsilon_{Xcc} \cdot \operatorname{sen}\varphi)`,
      },
      {
        say: "Más dispersión: menos corriente de falta, pero más caída. Por eso la tensión de cortocircuito se elige como un compromiso.",
      },
    ],
  },
  {
    id: "t1-toma",
    lesson: "tomas-regulacion",
    q: "La red da algo más tensión que la nominal del primario. ¿Qué toma se elige para que el secundario no se pase y el núcleo no sature?",
    options: ["Una negativa: menos espiras en alta", "Una positiva: más espiras en alta", "Siempre la central", "Ninguna: se ajusta en el lado de baja"],
    answer: 1,
    steps: [
      {
        say: "El flujo lo fija la tensión por espira del primario:",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U_1}{4{,}44 \cdot f \cdot N_1}`,
      },
      {
        say: "Si la tensión de la red sube, para que el flujo no cambie las espiras de alta tienen que subir en la misma proporción: una toma positiva.",
        tex: String.raw`\frac{U_{red}}{N^{\,\prime}_1} = \frac{U_{1n}}{N_1} \paso{Despejo las espiras} N^{\,\prime}_1 = N_1 \cdot \frac{U_{red}}{U_{1n}}`,
      },
      {
        say: "Con la tensión por espira de siempre, el secundario vuelve a su tensión nominal:",
        tex: String.raw`U_2 = U_{red} \cdot \frac{N_2}{N^{\,\prime}_1} \paso{Sustituyo las nuevas espiras} U_2 = U_{1n} \cdot \frac{N_2}{N_1}`,
      },
    ],
  },
  {
    id: "t1-rend-max",
    lesson: "rendimiento",
    q: "El rendimiento de un transformador es máximo cuando…",
    options: ["trabaja a plena carga, con su potencia nominal", "está en vacío, sin pérdidas en el cobre", "las pérdidas en el cobre igualan a las del hierro", "el factor de potencia de la carga es 0,8"],
    answer: 2,
    steps: [
      {
        say: "El rendimiento es la potencia útil entre la útil más las pérdidas:",
        tex: String.raw`\eta = \frac{c \cdot S_n \cdot \cos\varphi}{c \cdot S_n \cdot \cos\varphi + P_0 + c^2 \cdot P_{cc}}`,
      },
      {
        say: "Divido arriba y abajo por c: el rendimiento es máximo cuando es mínimo lo que suman las pérdidas divididas por c.",
        tex: String.raw`\eta = \frac{S_n \cdot \cos\varphi}{S_n \cdot \cos\varphi + P_0 / c + c \cdot P_{cc}} \paso{El numerador no depende de c} \frac{P_0}{c} + c \cdot P_{cc} \;\to\; \text{mínimo}`,
      },
      {
        say: "Derivo respecto a c e igualo a cero:",
        tex: String.raw`-\frac{P_0}{c^2} + P_{cc} = 0 \paso{Despejo c} c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`,
      },
      {
        say: "Elevamos al cuadrado y pasamos P_cc al otro lado. A la izquierda quedan las pérdidas en el cobre con ese índice de carga, y a la derecha, las del hierro: son iguales.",
        tex: String.raw`c_{opt}^2 = \frac{P_0}{P_{cc}} \paso{Paso P_cc al otro lado} c_{opt}^2 \cdot P_{cc} = P_0`,
      },
    ],
  },
  {
    id: "t1-perdidas-fijas",
    lesson: "rendimiento",
    q: "¿Qué pérdidas de un transformador no dependen de la carga?",
    options: ["Las del cobre", "Las del hierro", "Ninguna", "Las de los dos tipos, a partes iguales"],
    answer: 1,
    steps: [
      {
        say: "Las pérdidas en el hierro son las de histéresis y las de Foucault, y dependen del flujo y de la frecuencia.",
        tex: String.raw`P_{Fe} = P_h + P_F`,
      },
      {
        say: "El flujo lo fija la tensión, que no cambia con la carga: son las mismas en vacío que a plena carga.",
        tex: String.raw`\Phi_{\text{máx}} = \frac{U_1}{4{,}44 \cdot f \cdot N_1} = \text{cte}`,
      },
      {
        say: "Las del cobre van con el cuadrado de la corriente, es decir, del índice de carga:",
        tex: String.raw`P_{Cu} = R_{cc} \cdot I^2 \paso{I es c veces la nominal} P_{Cu} = c^2 \cdot P_{cc}`,
      },
    ],
  },
  {
    id: "t1-bobina-triangulo",
    lesson: "trifasicos-cortocircuito",
    q: "En un transformador triángulo-estrella, cada bobina del lado en triángulo lleva…",
    options: ["la corriente de línea", "la corriente de línea por $\\sqrt{3}$", "ninguna corriente en vacío", "la corriente de línea entre $\\sqrt{3}$"],
    answer: 3,
    steps: [
      {
        say: "En estrella, el cable de cada línea sigue por una sola bobina hasta el punto común N: la corriente de la bobina es la de línea. Pero la bobina solo va de una fase a N, no de una fase a otra: su tensión es la de línea entre √3. En triángulo es al revés: cada bobina está conectada entre dos fases, así que su tensión es la de línea; y en cada vértice la línea se reparte entre dos bobinas, así que la corriente cambia.",
        figure: "estrella-triangulo",
      },
      {
        say: "En cada vértice se juntan dos bobinas: por una sale corriente y por la otra entra. Lo que entra en el vértice es igual a lo que sale, así que la corriente de línea es la diferencia de dos corrientes de bobina desfasadas 120°:",
        tex: String.raw`\vec I_L = \vec I_{ab} - \vec I_{ca} \paso{Restar dos fasores iguales a 120°} I_L = \sqrt{3} \cdot I_{bob}`,
        figure: "nudo-triangulo",
      },
      {
        say: "Despejando, cada bobina lleva la de línea entre raíz de tres:",
        tex: String.raw`I_{bob} = \frac{I_L}{\sqrt{3}}`,
      },
    ],
  },
  {
    id: "t1-paralelo-reparto",
    lesson: "transformadores-paralelo",
    q: "Dos transformadores en paralelo tienen distinta tensión de cortocircuito. ¿Cuál se carga más en proporción a su potencia?",
    options: ["El de mayor potencia", "El de menor tensión de cortocircuito", "El de mayor tensión de cortocircuito", "Los dos por igual"],
    answer: 1,
    steps: [
      {
        say: "En paralelo, los dos tienen la misma tensión de entrada y la misma de salida: la misma caída de tensión.",
      },
      {
        say: "La caída de cada uno es su índice de carga por su tensión de cortocircuito (sin contar la pequeña diferencia de ángulos):",
        tex: String.raw`\varepsilon_A = c_A \cdot \varepsilon_{ccA}; \quad \varepsilon_B = c_B \cdot \varepsilon_{ccB}`,
      },
      {
        say: "Igualamos las dos caídas y despejamos: los índices de carga van al revés que las tensiones de cortocircuito.",
        tex: String.raw`c_A \cdot \varepsilon_{ccA} = c_B \cdot \varepsilon_{ccB} \paso{Paso las tensiones al otro lado} \frac{c_A}{c_B} = \frac{\varepsilon_{ccB}}{\varepsilon_{ccA}}`,
      },
      {
        say: "El de menor tensión de cortocircuito lleva más carga en proporción a su potencia y llega antes a su nominal, sea cual sea su tamaño.",
      },
    ],
  },
  {
    id: "t1-pu",
    lesson: "valores-por-unidad",
    q: "Expresada por unidad sobre sus valores nominales, la impedancia de cortocircuito de un transformador…",
    options: ["es la misma vista desde alta o desde baja", "cambia según el lado desde el que se mire", "depende de la carga", "vale siempre 1"],
    answer: 0,
    steps: [
      {
        say: "Una impedancia de baja se pasa a alta multiplicándola por el cuadrado de la relación de transformación. La prima (Z′_cc) indica que es la misma impedancia, vista desde alta:",
        tex: String.raw`r_t = \frac{U_{1n}}{U_{2n}}; \quad Z^{\,\prime}_{cc} = r_t^2 \cdot Z_{cc}`,
      },
      {
        say: "La impedancia base de cada lado es su tensión nominal al cuadrado entre su potencia nominal:",
        tex: String.raw`Z_{b1} = \frac{U_{1n}^2}{S_{1n}}; \quad Z_{b2} = \frac{U_{2n}^2}{S_{2n}}`,
      },
      {
        say: "La potencia nominal es la misma en los dos lados. Despejamos S_n en las dos e igualamos:",
        tex: String.raw`S_{1n} = S_{2n} = S_n
                S_n = \frac{U_{1n}^2}{Z_{b1}} = \frac{U_{2n}^2}{Z_{b2}} \paso{Despejo Z_b1} Z_{b1} = \frac{U_{1n}^2}{U_{2n}^2} \cdot Z_{b2}`,
      },
      {
        say: "Como U_1n / U_2n es r_t, ese cociente al cuadrado es r_t²:",
        tex: String.raw`Z_{b1} = \left(\frac{U_{1n}}{U_{2n}}\right)^2 \cdot Z_{b2} = r_t^2 \cdot Z_{b2}`,
      },
      {
        say: "Calculamos el por unidad desde baja: la impedancia de baja entre la base de baja.",
        tex: String.raw`z_{cc,2} = \frac{Z_{cc}}{Z_{b2}}`,
      },
      {
        say: "Calculamos el por unidad desde alta: la impedancia vista desde alta entre la base de alta. r_t al cuadrado aparece arriba y abajo y se va:",
        tex: String.raw`z_{cc,1} = \frac{Z^{\,\prime}_{cc}}{Z_{b1}} = \frac{\cancel{r_t^2} \cdot Z_{cc}}{\cancel{r_t^2} \cdot Z_{b2}} \paso{Simplifico} z_{cc,1} = \frac{Z_{cc}}{Z_{b2}}`,
      },
      {
        say: "Comparamos: las dos dan Z_cc / Z_b2, el mismo número.",
        tex: String.raw`z_{cc,1} = z_{cc,2}`,
      },
    ],
  },
  {
    id: "t1-pu-valor",
    lesson: "valores-por-unidad",
    q: "¿Cuánto vale por unidad la impedancia de cortocircuito de un transformador?",
    options: ["1", "La tensión de cortocircuito relativa, $\\varepsilon_{cc}$", "La relación de transformación al cuadrado", "Depende de la carga"],
    answer: 1,
    steps: [
      {
        say: "Por unidad es la impedancia entre la impedancia base, y la base es la tensión nominal entre la corriente nominal:",
        tex: String.raw`z_{cc} = \frac{Z_{cc}}{Z_b}; \quad Z_b = \frac{U_n}{I_n}`,
      },
      {
        say: "Dividir entre una fracción es multiplicar por su inversa. Z_cc por la corriente nominal es la tensión que hace circular la nominal en cortocircuito, U_cc:",
        tex: String.raw`z_{cc} = \frac{Z_{cc} \cdot I_n}{U_n} \paso{Z_cc · I_n = U_cc} z_{cc} = \frac{U_{cc}}{U_n} = \varepsilon_{cc}`,
      },
    ],
  },
  {
    id: "t1-altitud",
    lesson: "calentamiento",
    q: "Un transformador refrigerado por aire se instala a 2 000 m de altitud. ¿Qué pasa?",
    options: [
      "Admite más carga: el aire de montaña es más frío y refrigera mejor",
      "Nada: la potencia nominal no depende del lugar de instalación",
      "Debe trabajar con menos carga: el aire, menos denso, refrigera peor",
      "Solo cambia su tensión de cortocircuito, que sube un poco",
    ],
    answer: 2,
    steps: [
      {
        say: "La potencia nominal no la limita la electricidad sino la temperatura: el aislamiento no puede pasar de su clase.",
      },
      {
        say: "El calor que se lleva el aire depende de la masa de aire que pasa:",
        tex: String.raw`P_{\text{evacuada}} = \text{caudal} \cdot \text{densidad} \cdot c_p \cdot \Delta T`,
      },
      {
        say: "A 2 000 m el aire es menos denso: con el mismo caudal se lleva menos calor y el transformador se calienta más con la misma carga.",
      },
      {
        say: "Las normas dan la potencia hasta 1 000 m; por encima hay que reducir la carga para que la temperatura no pase del límite.",
      },
    ],
  },
  {
    id: "t1-onaf",
    lesson: "calentamiento",
    q: "Un transformador ONAN/ONAF tiene dos potencias en placa. Si se paran los ventiladores…",
    options: ["puede seguir con la potencia mayor", "debe bajar a la potencia ONAN", "mejora su rendimiento", "se desconecta siempre por sí solo"],
    answer: 1,
    steps: [
      {
        say: "ONAN: aceite y aire en circulación natural. ONAF: el aire lo mueven ventiladores.",
      },
      {
        say: "Para no pasar del calentamiento admisible, las pérdidas no pueden superar el calor que se saca:",
        tex: String.raw`P_0 + c^2 \cdot P_{cc} \le P_{\text{evacuada}}`,
      },
      {
        say: "Con ventiladores se saca más calor y se admite más corriente. Sin ellos se evacúa menos: solo puede seguir con la potencia ONAN, la menor de las dos.",
      },
    ],
  },
  {
    id: "t1-indice",
    lesson: "grupos-conexion",
    q: "¿Qué indica el número de un grupo de conexión como Dy11?",
    options: ["El número de espiras del devanado de baja tensión", "El desfase entre las tensiones de alta y baja, en pasos de 30°", "La relación de transformación entre las tensiones de línea de alta y baja", "La tensión de cortocircuito en %, redondeada a la unidad"],
    answer: 1,
    steps: [
      {
        say: "La primera letra es la conexión de alta (D, triángulo) y la segunda la de baja (y, estrella).",
      },
      {
        say: "El número es el índice horario: el retraso de la tensión de baja respecto a la de alta, en múltiplos de 30°, como las horas de un reloj.",
        tex: String.raw`\theta = 11 \cdot 30^\circ = 330^\circ`,
      },
    ],
  },
  {
    id: "t1-dy11-desfase",
    lesson: "grupos-conexion",
    q: "En un transformador Dy11, la tensión de baja respecto a la de alta…",
    options: ["va 330° por delante", "va 30° por delante", "está en fase", "va 11° por detrás"],
    answer: 1,
    steps: [
      {
        say: "El índice horario es el retraso de la tensión de baja respecto a la de alta, en múltiplos de 30°:",
        tex: String.raw`\theta = 11 \cdot 30^\circ = 330^\circ`,
      },
      {
        say: "Un retraso de 330° es casi una vuelta entera: le faltan 30° para completarla. Es lo mismo que un adelanto de 30°:",
        tex: String.raw`-330^\circ \paso{Sumo una vuelta} -330^\circ + 360^\circ = 30^\circ`,
      },
    ],
  },
  {
    id: "t1-paralelo-indice",
    lesson: "grupos-conexion",
    q: "¿Qué condición es imprescindible para conectar en paralelo dos transformadores trifásicos?",
    options: ["Igual potencia nominal", "Igual sistema de refrigeración", "Igual tensión de cortocircuito, exacta", "Igual índice horario"],
    answer: 3,
    steps: [
      {
        say: "En paralelo, los secundarios se unen borne a borne: sus tensiones tienen que coincidir en módulo y en fase.",
      },
      {
        say: "Con índices distintos, las tensiones estarían desfasadas al menos 30°, y entre ellas habría una diferencia de tensión:",
        tex: String.raw`\Delta U = 2 \cdot U \cdot \operatorname{sen}\frac{30^\circ}{2} \approx 0{,}52 \cdot U`,
      },
      {
        say: "Esa diferencia solo la limitan las dos impedancias de cortocircuito, que son pequeñas:",
        tex: String.raw`I_c = \frac{\Delta U}{Z_{ccA} + Z_{ccB}} \paso{Con un 6 % cada una} I_c \approx \frac{0{,}52}{0{,}12} \cdot I_n \approx 4 \cdot I_n`,
      },
    ],
  },
  {
    id: "t1-dyn",
    lesson: "grupos-conexion",
    q: "¿Por qué la conexión Dyn es la habitual en los transformadores de distribución?",
    options: [
      "Porque el triángulo de alta da el neutro que necesitan las cargas monofásicas de baja tensión",
      "Porque es la que tiene menos pérdidas en el hierro y en el cobre",
      "Porque la estrella de baja da neutro y el triángulo reparte desequilibrios y armónicos",
      "Porque su índice horario es 0 y se acopla con cualquier otro",
    ],
    answer: 2,
    steps: [
      {
        say: "La estrella de baja tiene un punto común, el neutro (la n): así se dan las dos tensiones, entre fase y neutro y entre fases.",
        tex: String.raw`U_{fase} = \frac{U_L}{\sqrt{3}} = \frac{400}{\sqrt{3}} \approx 230 \text{ V}`,
        figure: "dyn-neutro",
      },
      {
        say: "El triángulo de alta deja circular por dentro los terceros armónicos de la corriente magnetizante: el flujo y las tensiones salen senoidales.",
        figure: "triangulo-armonicos",
      },
      {
        say: "Una carga entre fase y neutro en baja carga una bobina, y la bobina de alta de su misma columna la compensa: no queda flujo sin equilibrar. En la red de alta esa carga se reparte entre dos líneas.",
        figure: "dyn-desequilibrio",
      },
    ],
  },
  {
    id: "t1-zigzag",
    lesson: "grupos-conexion",
    q: "¿Para qué se usa la conexión zigzag en el lado de baja?",
    options: [
      "Para soportar bien cargas desequilibradas y disponer de neutro",
      "Para ahorrar cobre",
      "Para eliminar el flujo de dispersión",
      "Para poder ponerlo en paralelo con cualquier otro transformador, sea cual sea su grupo",
    ],
    answer: 0,
    steps: [
      {
        say: "En zigzag, cada fase se forma con dos medias bobinas puestas en columnas distintas, y tiene neutro.",
        figure: "zigzag",
      },
      {
        say: "Una carga entre fase y neutro reparte su fuerza magnetomotriz entre dos columnas, donde se compensa con la de alta: soporta bien los desequilibrios.",
        figure: "zigzag-carga",
      },
    ],
  },
  {
    id: "t1-banco-v",
    lesson: "grupos-conexion",
    q: "Un banco de tres monofásicos de 100 kVA en triángulo pierde uno y queda en V. ¿Cuánta potencia puede dar sin sobrecargar los otros dos?",
    options: ["200 kVA", "150 kVA", "173 kVA", "300 kVA"],
    answer: 2,
    steps: [
      {
        say: "En triángulo completo cada transformador lleva la de línea entre raíz de tres. En V quedan dos, y cada uno lleva directamente la corriente de línea:",
        tex: String.raw`I_{bob} = I_L`,
      },
      {
        say: "Para no sobrecargarlos, la corriente de línea no puede pasar de la nominal de uno de ellos:",
        tex: String.raw`I_L = I_1 = \frac{S_1}{U_L}`,
      },
      {
        say: "La potencia trifásica es entonces:",
        tex: String.raw`S = \sqrt{3} \cdot U_L \cdot I_L \paso{Sustituyo la corriente} S = \sqrt{3} \cdot S_1 = \sqrt{3} \cdot 100 \approx 173 \text{ kVA}`,
      },
    ],
  },
  {
    id: "t1-auto",
    lesson: "grupos-conexion",
    q: "Frente a un transformador de dos devanados de la misma potencia, el autotransformador…",
    options: [
      "aísla mejor los dos lados, porque los une un solo devanado",
      "es más barato si las tensiones son parecidas, pero no aísla los lados",
      "tiene más impedancia de cortocircuito y limita mejor las faltas",
      "solo compensa con relaciones de transformación muy grandes, como 10 a 1 o más",
    ],
    answer: 1,
    steps: [
      {
        say: "En el autotransformador una parte del devanado es común a los dos lados: parte de la potencia pasa por conducción, sin transformarse.",
      },
      {
        say: "Solo se transforma la potencia propia, que es la que fija su tamaño:",
        tex: String.raw`S_{\text{propia}} = S \cdot \left(1 - \frac{U_2}{U_1}\right)`,
      },
      {
        say: "Por ejemplo, de 400 a 360 kV solo se transforma una décima parte:",
        tex: String.raw`S \cdot \left(1 - \frac{360}{400}\right) = 0{,}1 \cdot S`,
      },
      {
        say: "A cambio no hay aislamiento entre los dos lados: un defecto en el devanado común puede llevar la alta al lado de baja.",
      },
    ],
  },
];
