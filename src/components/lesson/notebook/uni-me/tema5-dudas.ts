import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 5 (Motores II). */

export const V01_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Flujo constante: U/f
  [
    {
      id: "por-que-u-f",
      label: "¿Por qué al bajar $f$ hay que bajar $U$ en la misma proporción?",
      message: String.raw`Porque el flujo en el entrehierro es proporcional al cociente $\Phi \propto U/f$.`,
      detail: [
        String.raw`La fuerza contraelectromotriz del estátor vale $E_1 = 4{,}44\,f\,N_1\,\xi_1\,\Phi$. Como la caída en la impedancia del estátor es pequeña frente a $U$, se cumple $\Phi \propto U/f$.`,
        String.raw`Mantener $U/f$ constante conserva el flujo nominal en todo el rango por debajo de $50\text{ Hz}$: el núcleo no se satura y la capacidad de dar par no cae.`,
      ],
    },
    {
      id: "rectas-paralelas",
      label: "¿Por qué las características $M(n)$ a distintas frecuencias son rectas paralelas?",
      message: String.raw`Porque con flujo constante el par solo depende de la diferencia absoluta $n_1 - n$, no de $n_1$.`,
      detail: [
        String.raw`La velocidad absoluta de deslizamiento es $\Delta n = n_1 - n$. En la zona lineal del motor de inducción, $M \propto \Phi^2\,\Delta n$: si $\Phi$ es constante, el mismo par exige siempre las mismas $\text{r/min}$ de retraso respecto al campo.`,
        String.raw`Al cambiar $f$, la recta entera se traslada horizontalmente con $n_1 = \frac{60\,f}{p}$ manteniendo la misma pendiente.`,
      ],
    },
    {
      id: "compensacion-ir",
      label: "¿Sigue valiendo $U/f$ exactamente proporcional a frecuencias muy bajas?",
      message: String.raw`Por debajo de unos $5\text{–}10\text{ Hz}$ la caída resistiva $I_1 R_1$ deja de ser despreciable y hace falta un refuerzo de tensión (**IR boost**).`,
      detail: [
        String.raw`A $2\text{ o }3\text{ Hz}$ la fem inducida $E_1$ es muy pequeña (pocos voltios), mientras que $I_1 R_1$ se mantiene constante para un par dado. Si no se añade ese pequeño «escalón» inicial de tensión, el flujo cae y el motor pierde par de arranque.`,
      ],
    },
  ],
  // Hoja 1 · Arrancar y frenar con el variador
  [
    {
      id: "arranque-sin-pico",
      label: "¿Por qué arrancar a $3\text{ Hz}$ evita el pico de corriente del arranque directo?",
      message: String.raw`Porque el rotor parado solo ve un deslizamiento de pocas $\text{r/min}$ ($n_1 - 0 = 90\text{ r/min}$), igual que en marcha normal.`,
      detail: [
        String.raw`En arranque directo a $50\text{ Hz}$, el campo pasa a $1\,500\text{ r/min}$ sobre un rotor quieto ($s = 1$), lo que induce corrientes rotóricas enormes ($5\text{–}7\,I_n$) con mal factor de potencia.`,
        String.raw`Con el variador a $3\text{ Hz}$ el campo va a $90\text{ r/min}$, así que el rotor se retrasa como a plena carga y el motor entrega $M_n$ absorbiendo solo alrededor de $I_n$.`,
      ],
    },
    {
      id: "frenado-regenerativo",
      label: "¿Qué ocurre con la energía durante el frenado regenerativo?",
      message: String.raw`El motor pasa a trabajar como generador ($s < 0$) y devuelve potencia activa hacia el bus de continua del variador.`,
      detail: [
        String.raw`Al bajar $f$ por debajo de la velocidad del rotor ($n_1 < n$), el deslizamiento es negativo y el par se invierte frenando la carga. Si el variador no tiene puente regenerativo hacia la red, esa energía carga los condensadores del bus y se disipa en una **resistencia de frenado**.`,
      ],
    },
  ],
  // Hoja 2 · Menos frecuencia con la misma tensión
  [
    {
      id: "codo-saturacion",
      label: "¿Por qué un aumento pequeño de $U/f$ dispara tanto la corriente de vacío?",
      message: String.raw`Porque el punto nominal ya está diseñado cerca del codo de la curva $B\text{–}H$ del acero magnético.`,
      detail: [
        String.raw`Más allá del codo, el hierro se satura: lograr un $15\text{–}20\,\%$ más de flujo exige multiplicar por varias veces la fuerza magnetomotriz, y con ella la corriente magnetizante $I_0$.`,
        String.raw`Esa corriente adicional calienta el devanado por efecto Joule ($I^2 R$) incluso con el eje en vacío.`,
      ],
    },
    {
      id: "motor-60-a-50",
      label: "¿Qué pasa si conecto un motor de $60\text{ Hz}$ a una red de $50\text{ Hz}$ de la misma tensión?",
      message: String.raw`El cociente $U/f$ sube un $20\,\%$, el flujo aumenta en esa proporción y el núcleo entra en saturación.`,
      detail: [
        String.raw`Para mantener el flujo nominal a $50\text{ Hz}$ habría que alimentarlo también con $\frac{50}{60}\approx 83{,}3\,\%$ de su tensión de placa (p. ej. $400\text{ V}$ en lugar de $480\text{ V}$).`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: frecuencia y tensión del variador
  [
    {
      id: "significado-p",
      label: "¿En $f = \\frac{p\\,n_1}{60}$ qué es $p$: polos o pares de polos?",
      message: String.raw`$p$ es el número de **pares de polos** (en un motor de $4$ polos, $p = 2$).`,
      detail: [
        String.raw`Con $4$ polos hay $2$ pares de polos, así que a $50\text{ Hz}$ resulta $n_1 = \frac{60 \cdot 50}{2} = 1\,500\text{ r/min}$. Si usas el número total de polos $2p$, la fórmula lleva $120$ en el numerador: $n_1 = \frac{120\,f}{2p}$.`,
      ],
    },
    {
      id: "cuando-no-vale-lineal",
      label: "¿Hasta qué par es válida la proporcionalidad $\\Delta n = \\Delta n_n \\cdot (M/M_n)$?",
      message: String.raw`En la zona de trabajo habitual ($M \lesssim 1{,}2\,M_n$), donde la característica par–velocidad es casi recta.`,
      detail: [
        String.raw`Cerca del par máximo ($M_{\max}$, típicamente $2\text{–}2{,}5\,M_n$), la reactancia rotórica $s X'_2$ pesa frente a $R'_2$ y la curva se aplana, por lo que la aproximación lineal ya subestima el deslizamiento.`,
      ],
    },
  ],
  // Hoja 4 · Reto: 1 050 r/min con carga
  [
    {
      id: "pista-v1",
      label: "Dame una pista para ajustar la frecuencia",
      message: String.raw`Calcula primero el retraso $\Delta n$ que pide el $80\,\%$ del par nominal y súmalo a los $1\,050\text{ r/min}$ del eje.`,
      detail: [
        String.raw`El retraso nominal es $\Delta n_n = 1\,500 - 1\,425 = 75\text{ r/min}$. Al $80\,\%$ del par, el rotor se retrasa $0{,}8 \cdot 75 = 60\text{ r/min}$, así que el campo debe girar a $n_1 = 1\,050 + 60 = 1\,110\text{ r/min}$.`,
        String.raw`Con $4$ polos ($p = 2$), la frecuencia es $f = \frac{2 \cdot 1\,110}{60} = 37{,}0\text{ Hz}$ (y el variador dará $U = 400 \cdot \frac{37}{50} = 296\text{ V}$).`,
      ],
    },
    {
      id: "por-que-35-no-basta",
      label: "¿Por qué a $35{,}0\\text{ Hz}$ ($n_1 = 1\,050\\text{ r/min}$) no gira el rotor a $1\,050\\text{ r/min}$?",
      message: String.raw`Porque si el rotor girase a la misma velocidad que el campo ($n = n_1$), el deslizamiento y el par serían cero.`,
      detail: [
        String.raw`Un motor de inducción necesita retraso para inducir corriente en el rotor y vencer el par resistente de $0{,}8\,M_n$: por eso hace falta adelantar el campo $60\text{ r/min}$ por encima de la velocidad pedida.`,
      ],
    },
  ],
];

export const V02_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Estrella o triángulo detrás del variador
  [
    {
      id: "como-da-mas-potencia",
      label: "¿Cómo puede dar el motor $\\sqrt{3}\\,P_n$ en triángulo si no se excede su corriente?",
      message: String.raw`Porque a $87\text{ Hz}$ gira a $\sqrt{3}$ veces su velocidad nominal manteniendo el mismo par nominal $M_n$.`,
      detail: [
        String.raw`La potencia mecánica es $P = M\,\omega$. Al conservar cada bobina su tensión nominal de $230\text{ V}$ y su flujo $\Phi_n$, puede llevar su corriente nominal de bobina y dar el mismo par $M_n$, pero a una frecuencia $\frac{400}{230} \approx \sqrt{3}$ veces mayor.`,
        String.raw`En la práctica hay que vigilar los rodamientos y la ventilación si funciona de continuo a alta velocidad.`,
      ],
    },
    {
      id: "debilitamiento-par",
      label: "¿Por qué en la zona de debilitamiento de campo cae el par disponible?",
      message: String.raw`Porque la tensión del variador queda clavada en $400\text{ V}$ y el flujo disminuye como $\Phi \propto 1/f$.`,
      detail: [
        String.raw`El par máximo cae aproximadamente con $\Phi^2 \propto (f_{base}/f)^2$, y el par que se puede mantener a corriente nominal cae con $\Phi \propto f_{base}/f$. Por encima de $f_{base}$ se entra en zona de **potencia constante** (hasta que limita el par de vuelco).`,
      ],
    },
  ],
  // Hoja 1 · Cargas de par cuadrático
  [
    {
      id: "leyes-afinidad",
      label: "¿De dónde sale que $M \\propto n^2$ y $P \\propto n^3$ en un ventilador o bomba?",
      message: String.raw`De las leyes de semejanza fluidodinámica: caudal proporcional a $n$, presión a $n^2$ y potencia hidráulica al producto $Q_v \cdot \Delta p \propto n^3$.`,
      detail: [
        String.raw`Al reducir la velocidad a un $80\,\%$, el par resistente cae al $0{,}8^2 = 64\,\%$ y la potencia pedida al $0{,}8^3 = 51{,}2\,\%$: casi la mitad de consumo eléctrico frente a estrangular el caudal con una compuerta a velocidad fija.`,
      ],
    },
    {
      id: "punto-estable",
      label: "¿Por qué es estable el punto de corte entre el motor y el ventilador?",
      message: String.raw`Porque si el eje se acelera un poco, el par del motor baja y el del ventilador sube, devolviéndolo al equilibrio.`,
      detail: [
        String.raw`La condición de estabilidad estática es $\frac{dM_{motor}}{dn} < \frac{dM_{carga}}{dn}$. En la zona lineal del motor la pendiente es fuertemente negativa y en el ventilador positiva, así que cualquier perturbación se amortigua de inmediato.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: ventiladores con variador
  [
    {
      id: "frecuencia-aproximada",
      label: "¿Por qué se aproxima $f' \\approx f\\,(n'/n)$ si el deslizamiento depende del par?",
      message: String.raw`Porque en motores de tamaño medio el deslizamiento nominal es pequeño ($2\text{–}5\,\%$) y a menor velocidad el par cuadrático es aún menor.`,
      detail: [
        String.raw`Si quieres el valor exacto, primero calculas el nuevo retraso $\Delta n' = \Delta n_n \frac{M'}{M_n}$ (con $\Phi$ nominal) y sumas $n'_1 = n' + \Delta n'$. Cuando $n'$ baja mucho, $\Delta n'$ se vuelve minúsculo y $n'_1 \approx n'$.`,
      ],
    },
    {
      id: "sube-corriente-en-y",
      label: "¿Por qué sube la corriente si intento mover la carga en estrella por encima de $50\\text{ Hz}$?",
      message: String.raw`Porque el flujo $\Phi$ cae por debajo del nominal y para dar el mismo par hace falta más corriente rotórica.`,
      detail: [
        String.raw`Como el par electromagnético es proporcional al producto $\Phi \cdot I_2$, si el flujo cae al $62{,}5\,\%$ hace falta una corriente $\frac{1}{0{,}625} = 1{,}6$ veces mayor para obtener el mismo par resistente (y además crece el deslizamiento como $1/\Phi^2$).`,
      ],
    },
  ],
  // Hoja 3 · Reto: el ventilador a 2 325 r/min
  [
    {
      id: "pista-v2",
      label: "Dame una pista para elegir conexión y frecuencia",
      message: String.raw`Pasa primero el selector a **triángulo** para no debilitar el flujo por encima de $50\text{ Hz}$, y busca $n_1 = 2\,325 + 75$.`,
      detail: [
        String.raw`En triángulo el motor de $230/400\text{ V}$ mantiene el flujo nominal hasta $\approx 87\text{ Hz}$ con la salida máxima de $400\text{ V}$ del variador.`,
        String.raw`Como el ventilador pide el par nominal a $2\,325\text{ r/min}$, el retraso sigue siendo $75\text{ r/min}$, luego $n_1 = 2\,400\text{ r/min}$ y $f = \frac{2\,400}{30} = 80\text{ Hz}$.`,
      ],
    },
    {
      id: "por-que-falla-estrella",
      label: "¿Por qué en estrella no llega bien a $2\,325\\text{ r/min}$?",
      message: String.raw`Porque a $80\text{ Hz}$ en estrella el flujo cae al $50/80 = 62{,}5\,\%$ y el par máximo del motor cae como $\Phi^2 \approx 39\,\%$.`,
      detail: [
        String.raw`Con flujo debilitado el rotor necesita muchísimo más deslizamiento para alcanzar $M_n$ (de hecho supera la zona de corriente admisible, subiendo por encima de $1{,}4\,I_n$).`,
      ],
    },
  ],
];

export const V03_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · El motor síncrono en la red
  [
    {
      id: "signo-delta",
      label: "¿Por qué en el motor síncrono el ángulo de carga $\\delta$ es negativo?",
      message: String.raw`Porque la potencia eléctrica entra hacia el eje y la fem $E_0$ se **retrasa** respecto a la tensión de red $U$.`,
      detail: [
        String.raw`En el generador, la turbina adelanta el rotor y $E_0$ va por delante de $U$ ($\delta > 0$, $P > 0$ cedida). En el motor, el par resistente del eje frena ligeramente los polos y $E_0$ queda por debajo del eje real ($\delta < 0$).`,
        String.raw`Con el convenio de potencia absorbida positiva, $P_{abs} = -\frac{E_0 U}{X_s}\sin\delta = \frac{E_0 U}{X_s}\sin|\delta| > 0$.`,
      ],
    },
    {
      id: "limite-perdida-sincronismo",
      label: "¿Qué ocurre si el par de carga supera el límite en $\\delta = -90^\\circ$?",
      message: String.raw`La máquina pierde el sincronismo (**desenganche**): el rotor resbala respecto al campo y aparecen grandes pulsaciones de corriente y par.`,
      detail: [
        String.raw`En un motor síncrono de rotor cilíndrico el par máximo estático se alcanza en $|\delta| = 90^\circ$. Al rebasarlo, el par electromagnético decrece mientras el resistente sigue ahí, de modo que las protecciones deben desconectarlo de inmediato.`,
      ],
    },
  ],
  // Hoja 1 · La excitación decide la reactiva
  [
    {
      id: "v-curves-sub-sobre",
      label: "¿Por qué una misma máquina puede ser inductiva o capacitiva cambiando solo la corriente de campo?",
      message: String.raw`Porque la magnetización del entrehierro la aportan entre la corriente continua del rotor ($E_0$) y la reactiva de la red ($Q$).`,
      detail: [
        String.raw`Si la excitación es baja (**subexcitado**, $E_0\cos\delta < U$), falta flujo y el estátor absorbe corriente magnetizante inductiva de la red ($Q$ absorbida).`,
        String.raw`Si la excitación es alta (**sobreexcitado**, $E_0\cos\delta > U$), sobra magnetización y la máquina devuelve reactiva hacia la red trabajando con $\cos\varphi$ capacitivo.`,
      ],
    },
    {
      id: "minimo-corriente",
      label: "¿Por qué el mínimo de cada curva en V corresponde siempre a $\\cos\\varphi = 1$?",
      message: String.raw`Porque para una potencia activa fija $P = U I\cos\varphi$, la corriente $I = \frac{P}{U\cos\varphi}$ es mínima cuando $\cos\varphi = 1$ ($Q = 0$).`,
      detail: [
        String.raw`Cualquier reactiva adicional $Q \neq 0$ suma una componente en cuadratura que aumenta $|I| = \frac{\sqrt{P^2 + Q^2}}{U}$ sin aportar trabajo útil en el eje.`,
      ],
    },
  ],
  // Hoja 2 · Por qué no arranca solo
  [
    {
      id: "jaula-amortiguadora",
      label: "¿Qué es la jaula amortiguadora y cómo permite arrancar al motor síncrono?",
      message: String.raw`Son barras en cortocircuito incrustadas en las zapatas polares del rotor, exactamente como una jaula de ardilla.`,
      detail: [
        String.raw`Al conectar el estátor con el rotor parado, la jaula desarrolla par asíncrono y acelera el eje hasta quedar muy cerca de $n_1$ (por ejemplo a $95\text{–}97\,\%$). En ese instante se aplica la excitación continua y los polos se enganchan al campo giratorio.`,
      ],
    },
    {
      id: "resistencia-descarga",
      label: "¿Por qué durante el arranque asíncrono no se deja abierto el devanado de excitación?",
      message: String.raw`Porque el campo giratorio del estátor corta muchas espiras de campo a frecuencia de red e induciría miles de voltios.`,
      detail: [
        String.raw`Cerrando el devanado inductor sobre una **resistencia de descarga** (de varias veces su resistencia propia), la tensión inducida queda limitada a valores seguros para el aislamiento y además aporta par de arranque adicional.`,
      ],
    },
  ],
  // Hoja 3 · Cómo se calcula: el motor síncrono en la red
  [
    {
      id: "convenio-q-motor",
      label: "¿Cómo sé si la reactiva $Q$ que sale en la fórmula es cedida o absorbida?",
      message: String.raw`Con $Q = \frac{E_0 U\cos\delta - U^2}{X_s}$, un resultado positivo indica reactiva **cedida** a la red (sobreexcitado, capacitivo).`,
      detail: [
        String.raw`Si $E_0\cos\delta < U$, resulta $Q < 0$: el motor está subexcitado y **absorbe** reactiva de la red (comportamiento inductivo, igual que un motor de inducción).`,
      ],
    },
    {
      id: "despreciar-r",
      label: "¿Por qué se desprecia la resistencia del estátor $R_s$ en estos cálculos?",
      message: String.raw`Porque en máquinas síncronas de potencia media y grande $R_s \ll X_s$ (típicamente $R_s$ es menor del $1\text{–}2\,\%$ de $X_s$).`,
      detail: [
        String.raw`Despreciar $R_s$ convierte la impedancia síncrona en $jX_s$, hace horizontal la recta de potencia activa constante y permite separar de forma limpia $\delta$ (activa) de la proyección $E_0\cos\delta$ (reactiva).`,
      ],
    },
  ],
  // Hoja 4 · Reto: que ceda reactiva
  [
    {
      id: "pista-v3",
      label: "Dame una pista para ajustar la excitación",
      message: String.raw`Con $e_y = -P X_s$ fijo en la recta de potencia, la reactiva cedida vale simplemente $Q = \frac{e_x - U}{X_s}$.`,
      detail: [
        String.raw`Como $U = 1\text{ p.u.}$, $X_s = 1{,}2\text{ p.u.}$ y se pide $Q = 0{,}3\text{ p.u.}$, necesitas $e_x = 1 + 0{,}3 \cdot 1{,}2 = 1{,}36\text{ p.u.}$`,
        String.raw`Arrastra el punto hacia la derecha sobre la recta verde hasta que la lectura marque $Q = 0{,}300$ (en $x = 1{,}36$, donde $E_0 \approx 1{,}539\text{ p.u.}$).`,
      ],
    },
    {
      id: "relacion-ex-ecosdelta",
      label: "¿Por qué $e_x$ coincide con $E_0\\cos\\delta$?",
      message: String.raw`Porque el fasor de referencia $U$ está sobre el eje horizontal real, así que la parte real de $\vec{E}_0$ es justo $E_0\cos\delta$.`,
      detail: [
        String.raw`Al mover la punta en horizontal sobre la recta de $P$ constante, cambias directamente $E_0\cos\delta$ y, con ello, de forma lineal la reactiva $Q$.`,
      ],
    },
  ],
];

export const V04_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Una instalación inductiva
  [
    {
      id: "por-que-penaliza",
      label: "¿Por qué se penaliza un factor de potencia bajo si la energía reactiva «va y viene»?",
      message: String.raw`Porque aunque su potencia media sea nula, la corriente reactiva circula por líneas y transformadores provocando pérdidas $I^2 R$ y caídas de tensión.`,
      detail: [
        String.raw`Para entregar la misma potencia activa $P$ con $\cos\varphi = 0{,}75$ en vez de $0{,}95$, la red tiene que transportar $\frac{0{,}95}{0{,}75} \approx 27\,\%$ más de corriente y soportar $60\,\%$ más de pérdidas Joule en los conductores.`,
      ],
    },
    {
      id: "condensadores-vs-sincrono",
      label: "¿Cuándo se compensa con baterías de condensadores y cuándo con un motor síncrono?",
      message: String.raw`Para compensación estática pura son más baratos los condensadores; el motor síncrono compensa cuando ya mueve una carga mecánica grande.`,
      detail: [
        String.raw`Además, el motor síncrono permite regular $Q$ de forma continua con la excitación (sin escalones ni resonancias armónicas tan bruscas), por eso se usa en grandes accionamientos industriales (compresores, molinos, laminadores).`,
      ],
    },
  ],
  // Hoja 1 · El motor síncrono como compensador
  [
    {
      id: "limite-sn",
      label: "¿Por qué el límite de reactiva es $\\sqrt{S_n^2 - P_m^2}$?",
      message: String.raw`Porque la intensidad máxima admisible en el estátor fija la potencia aparente nominal $S_n = \sqrt{3}\,U_n\,I_n = \sqrt{P_m^2 + Q_m^2}$.`,
      detail: [
        String.raw`El calentamiento del cobre depende del módulo de la corriente total ($S_m$), no solo de $P_m$. Si el motor entrega mucha potencia mecánica en el eje, queda menos margen térmico para ceder reactiva sin superar $I_n$.`,
      ],
    },
    {
      id: "condensador-sincrono",
      label: "¿Qué es exactamente un «condensador síncrono»?",
      message: String.raw`Es un motor síncrono girando en vacío ($P_m \approx 0$, solo pérdidas) cuyo único trabajo es inyectar o absorber reactiva.`,
      detail: [
        String.raw`En subestaciones de transporte también aporta inercia rotacional a la red (ayuda a estabilizar la frecuencia) y puede aportar tanto $Q > 0$ como $Q < 0$ según se varíe la excitación.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: compensar con un motor síncrono
  [
    {
      id: "sumar-pm",
      label: "¿Por qué en $Q_{obj} = (P_{inst} + P_m)\\tan\\varphi_{obj}$ se suma la potencia activa del motor?",
      message: String.raw`Porque la potencia activa total que pide la fábrica a la red es la de las cargas previas más la del nuevo motor síncrono.`,
      detail: [
        String.raw`El triángulo de potencias resultante tiene base $P_{total} = P_{inst} + P_m$ y altura $Q_{total} = Q_{inst} - Q_m$. Al aumentar $P_{total}$ manteniendo o bajando $Q_{total}$, el ángulo $\varphi_{total}$ disminuye doblemente.`,
      ],
    },
    {
      id: "signo-qm-calculo",
      label: "¿Qué ocurre si la instalación pide compensar hasta $\\cos\\varphi_{obj} = 1$?",
      message: String.raw`Entonces $\varphi_{obj} = 0^\circ$, $\tan\varphi_{obj} = 0$, $Q_{obj} = 0$ y el motor debe ceder $Q_m = Q_{inst}$ completa (si cabe en su $S_n$).`,
      detail: [
        String.raw`Si $Q_{inst}$ superase $\sqrt{S_n^2 - P_m^2}$, el motor no podría llegar a factor de potencia unidad por sí solo y dejaría el mejor $\cos\varphi$ posible en su límite térmico.`,
      ],
    },
  ],
  // Hoja 3 · Reto: el mejor factor de potencia
  [
    {
      id: "pista-v4",
      label: "Dame una pista para optimizar el factor de potencia",
      message: String.raw`Calcula cuánta reactiva máxima puede ceder el motor de $250\text{ kVA}$ cuando ya absorbe $150\text{ kW}$ activos.`,
      detail: [
        String.raw`Por el límite de placa, $Q_{m,\max} = \sqrt{S_n^2 - P_m^2} = \sqrt{250^2 - 150^2} = \sqrt{40\,000} = 200\text{ kvar}$.`,
        String.raw`Baja la punta de la flecha del motor hasta ceder $200\text{ kvar}$ (justo sobre la marca roja del límite): por debajo sobrecargarías el motor, y por encima desaprovechas capacidad de compensación.`,
      ],
    },
    {
      id: "por-que-no-llega-a-1",
      label: "¿Por qué no podemos llevar el factor de potencia total hasta $1{,}000$ en este reto?",
      message: String.raw`Porque la instalación consume unos $529\text{ kvar}$ y el motor solo tiene margen para ceder $200\text{ kvar}$ sin quemarse.`,
      detail: [
        String.raw`Aun así, con esos $200\text{ kvar}$ cedidos la reactiva neta cae a $\approx 329\text{ kvar}$ sobre $750\text{ kW}$ activos, subiendo el factor de potencia total de $0{,}750$ a $0{,}916$.`,
      ],
    },
  ],
];

export const V05_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Un motor que mueve un generador
  [
    {
      id: "por-que-n-fijo",
      label: "¿Por qué la frecuencia del variador no cambia la velocidad del eje en este grupo?",
      message: String.raw`Porque el generador síncrono está acoplado a una red de potencia infinita a $50\text{ Hz}$ que bloquea el eje a $n = \frac{60\,f_{red}}{p_g}$.`,
      detail: [
        String.raw`Para acelerar o frenar el eje haría falta arrastrar la frecuencia de toda la red eléctrica. Como eso es imposible, el eje gira siempre a velocidad constante ($1\,000\text{ r/min}$ con $6$ polos) y variar la frecuencia del motor de inducción cambia directamente el deslizamiento y el par.`,
      ],
    },
    {
      id: "desacople-p-q",
      label: "¿Qué controla el variador y qué controla la excitación del generador?",
      message: String.raw`El variador fija el par mecánico en el eje (y con él la potencia activa $P$ hacia la red); la excitación del generador fija la reactiva $Q$.`,
      detail: [
        String.raw`Es la misma separación entre activa y reactiva que en cualquier central conectada a red: el par del motor primario gobierna $P$, y la corriente de campo gobierna $Q$.`,
      ],
    },
  ],
  // Hoja 1 · La frecuencia fija el par
  [
    {
      id: "inversion-flujo",
      label: "¿Qué pasa si bajo la frecuencia del variador por debajo de la velocidad sincrónica equivalente del eje?",
      message: String.raw`El campo del motor queda más lento que el eje ($n_1 < n$), su par pasa a negativo y el flujo de potencia se invierte.`,
      detail: [
        String.raw`En esa situación el generador síncrono pasa a funcionar como **motor** tomando activa de la red, mientras que el motor de inducción trabaja como **generador asíncrono** devolviendo energía al variador.`,
      ],
    },
    {
      id: "polos-distintos",
      label: "¿Por qué el motor de $4$ polos y el generador de $6$ polos giran juntos a $1\,000\\text{ r/min}$?",
      message: String.raw`Porque comparten eje mecánico: el generador impone la velocidad mecánica ($1\,000\text{ r/min}$), y el motor de $4$ polos ve esa misma velocidad con su propio número de polos.`,
      detail: [
        String.raw`Para un campo de $4$ polos ($p_m = 2$), girar a $n_1 = 1\,000\text{ r/min}$ corresponde a una frecuencia de solo $f = \frac{2 \cdot 1\,000}{60} \approx 33{,}3\text{ Hz}$, no $50\text{ Hz}$.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: el grupo motor–generador
  [
    {
      id: "flujo-constante-en-grupo",
      label: "¿El flujo del motor de inducción sigue siendo el nominal a $34\\text{ Hz}$?",
      message: String.raw`Sí, porque el variador mantiene la relación $U/f$ constante hasta su frecuencia nominal ($50\text{ Hz}$).`,
      detail: [
        String.raw`Al trabajar por debajo de $50\text{ Hz}$ con $U/f$ constante, el retraso por unidad de par $\Delta n_n = 40\text{ r/min}$ sigue valiendo exactamente igual que a frecuencia nominal.`,
      ],
    },
    {
      id: "perdidas-grupo",
      label: "¿En un grupo real la potencia devuelta a la red es igual a la tomada por el variador?",
      message: String.raw`No: la red solo aporta las pérdidas de todo el conjunto, mientras la potencia principal circula en anillo.`,
      detail: [
        String.raw`Por eso los bancos de ensayo «back-to-back» son tan eficientes para ensayar máquinas grandes a plena carga: no hay que disipar $30\text{ kW}$ en frenos, solo suministrar las pérdidas eléctricas y mecánicas.`,
      ],
    },
  ],
  // Hoja 3 · Reto: medio par a la red
  [
    {
      id: "pista-v5",
      label: "Dame una pista para ajustar el par del grupo",
      message: String.raw`El eje gira clavado a $1\,000\text{ r/min}$ y el motor de $4$ polos necesita adelantarlo la mitad de su retraso nominal ($40\text{ r/min}$).`,
      detail: [
        String.raw`Para dar $0{,}5\,M_n$, el campo del motor debe girar a $n_1 = 1\,000 + 0{,}5 \cdot 40 = 1\,020\text{ r/min}$.`,
        String.raw`Con $4$ polos ($p_m = 2$), la frecuencia del variador es $f = \frac{2 \cdot 1\,020}{60} = 34{,}0\text{ Hz}$ (que entrega unos $10{,}3\text{ kW}$ a la red).`,
      ],
    },
    {
      id: "por-que-335-da-poco",
      label: "¿Por qué a $33{,}5\\text{ Hz}$ ($n_1 = 1\,005\\text{ r/min}$) apenas entrega par?",
      message: String.raw`Porque el campo solo adelanta $5\text{ r/min}$ al rotor sobre un retraso nominal de $40\text{ r/min}$, es decir, $M = \frac{5}{40} = 0{,}125\,M_n$.`,
      detail: [
        String.raw`Al ser $\Delta n_n = 40\text{ r/min}$, cada $0{,}5\text{ Hz}$ de subida ($15\text{ r/min}$ en el campo) aumenta el par en $\frac{15}{40} = 0{,}375\,M_n$.`,
      ],
    },
  ],
];

export const V06_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Unos ejes que giran con el rotor
  [
    {
      id: "por-que-girar-ejes",
      label: "¿Qué ventaja tiene pasar a ejes $d\text{–}q$ que giran en vez de trabajar con $i_a, i_b, i_c$?",
      message: String.raw`Convierte tres corrientes alternas senoidales en dos magnitudes **continuas** ($I_d$ e $I_q$) fáciles de regular con lazos PI.`,
      detail: [
        String.raw`En régimen permanente, el vector espacial de corriente gira a la misma velocidad que el flujo del rotor; visto desde el sistema solidario $d\text{–}q$, sus proyecciones son constantes y pueden controlarse de forma independiente sin retraso de fase.`,
      ],
    },
    {
      id: "sensor-posicion",
      label: "¿Cómo sabe el variador dónde está el eje $d$ del rotor en cada instante?",
      message: String.raw`Mediante un sensor de posición en el eje (encoder o resolver) o un observador sin sensor que estima el ángulo desde tensiones y corrientes.`,
      detail: [
        String.raw`Conociendo el ángulo eléctrico $\theta_e$ en cada microsegundo, el microcontrolador aplica las transformadas de Clarke y Park para medir y comandar $I_d$ e $I_q$ en tiempo real.`,
      ],
    },
  ],
  // Hoja 1 · Flujo con Id, par con Iq
  [
    {
      id: "analogia-continua",
      label: "¿Por qué se compara el control vectorial con un motor de corriente continua?",
      message: String.raw`Porque en el motor CC excitación e inducido son perpendiculares por construcción gracias a las escobillas; en $d\text{–}q$ se logra por cálculo.`,
      detail: [
        String.raw`En el motor CC independiente el flujo lo fija $I_{exc}$ y el par lo fija $I_a$ de forma desacoplada. El control vectorial reproduce exactamente ese desacoplamiento en máquinas trifásicas de imanes o de inducción ($I_d$ controla el flujo, $I_q$ el par).`,
      ],
    },
    {
      id: "id-negativa",
      label: "¿Para qué sirve inyectar una $I_d$ negativa si no da par en un motor de imanes superficiales?",
      message: String.raw`Para oponerse al flujo de los imanes y reducir la fem inducida a alta velocidad (**debilitamiento de flujo**).`,
      detail: [
        String.raw`Al subir la velocidad, la fem $E = \omega\Psi$ acabaría alcanzando la tensión máxima que puede dar el inversor. Una $I_d < 0$ desmagnetizante rebaja el flujo resultante para seguir acelerando sin saturar la tensión del variador.`,
      ],
    },
  ],
  // Hoja 2 · Cómo se calcula: corrientes d y q
  [
    {
      id: "factor-3-medios",
      label: "¿De dónde sale el factor $\\frac{3}{2}$ en $M = \\frac{3}{2}\\,p\\,\\Psi\\,I_q$?",
      message: String.raw`Proviene de la transformada de Park con **invariancia de amplitud**, donde la potencia trifásica vale $P = \frac{3}{2}\,(u_d i_d + u_q i_q)$.`,
      detail: [
        String.raw`En la variante «invariante en potencia» (factor $\sqrt{3/2}$), la constante pasa a ser simplemente $p\,\Psi\,I_q$, pero las corrientes $d\text{–}q$ dejan de coincidir con los valores de pico de fase.`,
      ],
    },
    {
      id: "cuando-mtpa-no-es-id-0",
      label: "¿Siempre está el máximo par por amperio en $I_d = 0$?",
      message: String.raw`En motores síncronos de **imanes superficiales** ($L_d = L_q$) sí; si hay saliencia magnética ($L_d \neq L_q$) aparece además un par de reluctancia.`,
      detail: [
        String.raw`En motores de imanes interiores ($L_q > L_d$), una pequeña $I_d < 0$ aporta par de reluctancia positivo proporcional a $(L_d - L_q)\,I_d\,I_q$, desplazando la curva MTPA hacia el segundo cuadrante.`,
      ],
    },
  ],
  // Hoja 3 · Reto: máximo par por amperio
  [
    {
      id: "pista-v6",
      label: "Dame una pista para hallar el máximo par por amperio",
      message: String.raw`El par solo depende de la altura $I_q$ (necesitas $I_q = 0{,}8$), pero la corriente total es $\sqrt{I_d^2 + I_q^2}$.`,
      detail: [
        String.raw`Cualquier componente $I_d \neq 0$ alarga el vector $\vec{I}$ sin añadir nada de par. Sitúa la punta justo sobre el eje vertical ($I_d = 0{,}0$) a la altura de la línea verde ($I_q = 0{,}8$).`,
      ],
    },
    {
      id: "ahorro-perdidas",
      label: "¿Por qué importa tanto reducir $|I|$ si el par es el mismo?",
      message: String.raw`Porque las pérdidas en el cobre del estátor crecen con el cuadrado de la corriente ($I^2 R_s$).`,
      detail: [
        String.raw`Pasar de $(I_d = 0{,}6,\; I_q = 0{,}8) \Rightarrow |I| = 1{,}00$ a $(0,\; 0{,}8) \Rightarrow |I| = 0{,}80$ reduce la corriente un $20\,\%$ y las pérdidas Joule en un $36\,\%$.`,
      ],
    },
  ],
];

export const V07_DOUBTS: readonly (readonly NotebookDoubt[])[] = [
  // Hoja 0 · Motor universal
  [
    {
      id: "por-que-gira-en-ca",
      label: "¿Por qué no vibra en sitio un motor universal al conectarlo a alterna si cambia la polaridad $100$ veces por segundo?",
      message: String.raw`Porque el inductor y el inducido están en **serie**: cuando cambia el signo de $i(t)$, cambian a la vez el flujo $\Phi$ y la corriente del rotor.`,
      detail: [
        String.raw`Como el par es proporcional al producto $\Phi \cdot I \propto i^2(t) \ge 0$, su sentido instantáneo es siempre el mismo (pulsante a $100\text{ Hz}$, pero de media positiva).`,
        String.raw`En cambio, un motor de derivación (shunt) apenas daría par en alterna debido al desfase que introduce la alta inductancia del devanado de campo.`,
      ],
    },
    {
      id: "embalado-en-vacio",
      label: "¿Por qué un motor serie puede alcanzar velocidades peligrosas en vacío?",
      message: String.raw`Porque al caer el par pedido cae la corriente $I$ y, al ser el campo serie, también cae el flujo $\Phi$.`,
      detail: [
        String.raw`La fuerza contraelectromotriz es $E \propto \Phi\,n \approx U$. Si $\Phi$ se hace muy pequeño, $n$ tiene que dispararse para equilibrar la tensión de red. Por eso en herramientas pequeñas siempre lleva un mínimo par de rozamiento o ventilación conectado al eje.`,
      ],
    },
  ],
  // Hoja 1 · Dahlander: dos velocidades
  [
    {
      id: "relacion-1-2",
      label: "¿Por qué la conexión Dahlander solo da velocidades en relación $1:2$?",
      message: String.raw`Porque al invertir el sentido de la corriente en la mitad de cada fase se pasa de polos alternos ($N\text{–}S\text{–}N\text{–}S$) a polos consecuentes ($N\text{–}N\text{–}S\text{–}S$).`,
      detail: [
        String.raw`Con los polos del mismo signo juntos se funden en la mitad de polos efectivos: de $4$ polos ($1\,500\text{ r/min}$) pasa exactamente a $2$ polos ($3\,000\text{ r/min}$), o de $8$ a $4$ polos.`,
        String.raw`Para otras parejas como $4/6$ polos ($1\,500/1\,000\text{ r/min}$) no sirve conmutar un mismo devanado: hacen falta dos devanados independientes en las ranuras.`,
      ],
    },
    {
      id: "triangulo-doble-estrella",
      label: "¿Por qué la combinación más habitual es triángulo en lenta y doble estrella en rápida ($\Delta / \text{YY}$)?",
      message: String.raw`Porque mantiene aproximadamente el mismo **par nominal** en ambas velocidades (accionamiento de par constante).`,
      detail: [
        String.raw`En $\Delta$ cada fase queda en serie con sus dos mitades y soporta la tensión de línea; en $\text{YY}$ las dos mitades de cada fase pasan a paralelo en estrella, subiendo la tensión por mitad de bobina para mantener el flujo en el entrehierro y doblar la potencia útil en la velocidad rápida.`,
      ],
    },
  ],
];
