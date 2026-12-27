import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt1-ejercicios` (Tema 1,
 * Magnitudes y cinemática; `ejercicios/uni-myt/CinematicaEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt1-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt1-${slug}`,
  setId: "myt1-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT1: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "viscosidad", [
    [1, duda("vis-pi", "¿Por qué no cuentan el 6 y π?", [paso("Miramos qué son: números, sin unidad.", r`[6\pi] = 1`)], "No tienen dimensiones.")],
    [2, duda("vis-fuerza", "¿De dónde salen las dimensiones de la fuerza?", [paso("Usamos F = ma: masa por aceleración.", r`[F] = M \cdot L\,T^{-2}`)], "Es la segunda ley de Newton.")],
    [3, duda("vis-exp", "¿Cómo queda el exponente de T?", [paso("Restamos el de abajo al de arriba.", r`-2 - (-1) = -1`)], "Queda T elevado a −1.")],
  ]),
  ejercicio(1, "cambio", [
    [1, duda("cam-sentido", "¿Por qué multiplicamos X por 1000 y no dividimos?", [paso("Probamos con 1 km: X = 1 y x = 1000.", r`x = 1000 \cdot 1`)], "La posición en metros es el número grande.")],
    [2, duda("cam-parentesis", "¿Por qué va todo entre paréntesis?", [paso("Elevamos al cuadrado el tiempo entero, con su factor.", r`t^2 = 3600^2\,t'^2`)], "El 3600 también queda al cuadrado.")],
    [3, duda("cam-comprobar", "¿Cómo se comprueba?", [paso("Probamos con 0,1 h, que son 360 s, en las dos ecuaciones.", r`5 \cdot 360^2 = 648\,000\ \mathrm{m} = 648\ \mathrm{km}`)], "Con la nueva sale lo mismo: 64 800 · 0,01 = 648 km.")],
  ]),
  ejercicio(2, "intrinsecas", [
    [1, duda("int-derivar", "¿Por qué la aceleración no tiene componente x?", [paso("Derivamos la velocidad en x, que es constante.", r`\frac{d}{dt}(4) = 0`)], "En el eje x el movimiento es uniforme.")],
    [2, duda("int-modulo", "¿De dónde sale el 5?", [paso("Aplicamos Pitágoras a las componentes.", r`\sqrt{4^2 + 3^2} = 5`)], "Es el módulo de la velocidad.")],
    [3, duda("int-proy", "¿Por qué se divide entre v y no entre a?", [paso("Buscamos la proyección sobre la dirección de la velocidad.", r`\vec{v} \cdot \vec{a} = v\,a_t`)], "Al despejar la componente tangencial, queda v abajo.")],
    [4, duda("int-pit", "¿Por qué se resta?", [paso("Escribimos Pitágoras con las dos componentes, que son perpendiculares.", r`a^2 = a_t^2 + a_n^2`)], "Al despejar la normal, la otra pasa restando.")],
    [5, duda("int-radio", "¿Vale ese radio para toda la trayectoria?", [paso("Pensamos en otro instante: cambian v y la componente normal.")], "No: es el radio en ese punto.")],
  ]),
  ejercicio(3, "cuadratico", [
    [1, duda("cua-separar", "¿Por qué no se integra −kv² directamente?", [paso("Miramos la variable: habría que integrar respecto de t, y no conocemos v(t).")], "Por eso llevamos las v al otro lado.")],
    [2, duda("cua-signo", "¿Qué pasa con los signos?", [paso("Integramos 1/v², que da −1/v, y cambiamos el signo a los dos lados.", r`-\frac{1}{v} + \frac{1}{v_0} = -kt`)], "Así queda todo en positivo.")],
    [3, duda("cua-kv", "¿De dónde sale el 1 que multiplica a t?", [paso("Multiplicamos k por la velocidad inicial.", r`0{,}05 \cdot 20 = 1\ \mathrm{s^{-1}}`)], "Por eso el denominador es 1 + t.")],
    [4, duda("cua-ln", "¿Por qué sale un logaritmo?", [paso("Buscamos una función cuya derivada sea 1/(1 + t).", r`\ln(1 + 1) - \ln 1 = \ln 2`)], "Es el logaritmo de 1 + t.")],
  ]),
  ejercicio(4, "ax", [
    [1, duda("axx-cadena", "¿De dónde sale v dv/dx?", [paso("Multiplicamos y dividimos por dx.", r`\frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt}`)], "Y dx/dt es la velocidad.")],
    [2, duda("axx-limites", "¿Por qué los límites de abajo son 6 y 0?", [paso("Ponemos juntos los valores del mismo instante: en x = 0 lleva 6 m/s.")], "Los límites inferiores son siempre las condiciones iniciales.")],
    [3, duda("axx-vuelta", "¿Y a la vuelta?", [paso("Cambiamos el signo de la raíz, porque se mueve hacia el otro lado.", r`v = -\sqrt{36 - 9x^2}`)], "El módulo es el mismo en cada punto.")],
    [4, duda("axx-mas", "¿Se queda parado ahí?", [paso("Calculamos la aceleración en ese punto.", r`a = -9 \cdot 2 = -18\ \mathrm{m/s^2}`)], "No: vuelve hacia el origen. Es un movimiento armónico.")],
  ]),
  ejercicio(5, "encuentro", [
    [1, duda("enc-reloj", "¿Por qué la moto lleva t − 2?", [paso("Contamos el tiempo que lleva en marcha: 2 s menos que el ciclista.", r`t = 2 \Rightarrow x_M = 0`)], "A los 2 s la moto todavía está en el origen.")],
    [2, duda("enc-desarrollo", "¿Cómo se llega a esa ecuación?", [paso("Desarrollamos el cuadrado y lo pasamos todo a un lado.", r`2t^2 - 8t + 8 - 9t = 0`)], "Se juntan −8t y −9t.")],
    [3, duda("enc-otra", "¿Por qué se descarta 0,5 s?", [paso("Comprobamos si la moto ya se movía en ese instante.", r`0{,}5 < 2`)], "No había arrancado: esa ecuación aún no vale para ella.")],
    [4, duda("enc-vel", "¿Por qué se usan 6 s en la velocidad?", [paso("Contamos solo el tiempo que la moto lleva acelerando.", r`8 - 2 = 6\ \mathrm{s}`)], "Los 2 primeros segundos estaba parada.")],
  ]),
  ejercicio(6, "vertical", [
    [1, duda("ver-signo", "¿Por qué g lleva signo menos?", [paso("Miramos el eje: va hacia arriba y la gravedad, hacia abajo.", r`a = -g`)], "Tiene el sentido contrario al eje.")],
    [2, duda("ver-azotea", "¿Es la altura sobre la azotea?", [paso("Recordamos dónde está el origen: en el suelo.", r`31{,}25 - 20 = 11{,}25\ \mathrm{m}`)], "Sobre la azotea sube 11,25 m.")],
    [3, duda("ver-dividir", "¿De dónde sale t² − 3t − 4?", [paso("Dividimos la ecuación de la altura entre −5.", r`\frac{20 + 15t - 5t^2}{-5} = t^2 - 3t - 4`)], "Las soluciones no cambian.")],
    [4, duda("ver-negativa", "¿Qué significa el signo menos?", [paso("Comparamos con el eje, que va hacia arriba.")], "La pelota baja: llega a 25 m/s hacia el suelo.")],
  ]),
  ejercicio(7, "disco", [
    [1, duda("dis-analogia", "¿De dónde sale esta fórmula?", [paso("Comparamos con el movimiento rectilíneo: v = at.", r`\omega = \omega_0 + \alpha t`)], "Es la misma, con variables angulares y sin velocidad inicial.")],
    [2, duda("dis-vueltas", "¿Por qué se divide entre 2π?", [paso("Recordamos cuántos radianes tiene una vuelta.", r`1\ \mathrm{vuelta} = 2\pi\ \mathrm{rad}`)], "Cada 2π radianes completa una.")],
    [3, duda("dis-normal", "¿Por qué la normal es mucho mayor?", [paso("Miramos de qué depende: del cuadrado de la velocidad angular.", r`\omega^2 = 36`)], "Crece con el tiempo, y la tangencial no cambia.")],
    [4, duda("dis-igual", "¿Por qué sale casi igual que la normal?", [paso("Comparamos los dos cuadrados: 0,36 frente a 116,64.", r`\sqrt{117} \approx 10{,}82`)], "La tangencial apenas influye.")],
  ]),
  ejercicio(8, "armonico", [
    [1, duda("arm-omega", "¿Qué es ω si no hay nada girando?", [paso("Pensamos en el giro uniforme cuya proyección es este movimiento.")], "Es la velocidad angular de ese giro; se llama pulsación.")],
    [2, duda("arm-coseno", "¿Se podría usar un seno?", [paso("Probamos con t = 0: el seno vale 0 y el coseno, 1.", r`0{,}1\cos 0 = 0{,}1`)], "Con seno haría falta un desfase de π/2.")],
    [3, duda("arm-donde", "¿Dónde alcanza esa velocidad?", [paso("Buscamos cuándo el seno vale 1: entonces el coseno vale 0.", r`x = 0`)], "En el centro de la oscilación.")],
    [4, duda("arm-extremos", "¿Dónde es máxima la aceleración?", [paso("Buscamos el mayor valor de x, que es la amplitud.", r`x = \pm A`)], "En los extremos, justo donde la velocidad es nula.")],
  ]),
  ejercicio(9, "espiral", [
    [1, duda("esp-prima", "¿Qué significa la prima?", [paso("Derivamos respecto del tiempo.", r`\rho' = \frac{d\rho}{dt}`)], "Es la forma corta de escribirlo.")],
    [2, duda("esp-rho", "¿Por qué se multiplica por ρ?", [paso("Pensamos en un giro: cuanto más lejos, más deprisa.", r`v = \omega R`)], "θ′ hace de velocidad angular y ρ, de radio.")],
    [3, duda("esp-cero", "Si ρ″ y θ″ son 0, ¿por qué hay aceleración?", [paso("Miramos los términos que quedan: los dos llevan θ′.", r`-\rho\,\theta'^2,\quad 2\rho'\theta'`)], "Salen de que los vectores unitarios giran.")],
    [4, duda("esp-base", "¿Vale Pitágoras en polares?", [paso("Comprobamos que los vectores unitarios son perpendiculares y miden 1.")], "Sí: funciona igual que con x e y.")],
  ]),
  ejercicio(10, "tiro", [
    [1, duda("tir-seno", "¿Por qué la vertical va con el seno?", [paso("Miramos el ángulo: está medido desde la horizontal.", r`\operatorname{sen}30° = 0{,}5`)], "La vertical es el cateto opuesto.")],
    [2, duda("tir-cinco", "¿De dónde sale el 5?", [paso("Calculamos la mitad de g.", r`\tfrac{1}{2} \cdot 10 = 5`)], "Es el término de la aceleración.")],
    [3, duda("tir-arriba", "¿Está parado en el punto más alto?", [paso("Miramos la otra componente, que no cambia.", r`v_x = 17{,}3\ \mathrm{m/s}`)], "No: sigue avanzando en horizontal.")],
    [4, duda("tir-doble", "¿No tarda el doble de lo que tarda en subir?", [paso("Comparamos las alturas: sale de 15 m y cae a 0.", r`3 \ne 2 \cdot 1`)], "Eso solo pasa si sale y llega a la misma altura.")],
    [5, duda("tir-300", "¿Por qué ponemos 300?", [paso("Elevamos al cuadrado la componente horizontal exacta.", r`(20\cos 30°)^2 = 400 \cdot \tfrac{3}{4} = 300`)], "Así no arrastramos el redondeo de 17,3.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(11, "logaritmo", [
    [1, duda("log-c", "¿Por qué C no puede tener dimensiones?", [paso("Pensamos en una longitud: su logaritmo cambiaría de forma rara al pasar de metros a kilómetros.", r`\ln(1000\,x) = \ln 1000 + \ln x`)], "Solo tiene sentido el logaritmo de un número.")],
    [2, duda("log-b", "¿Por qué B se lleva todas las dimensiones?", [paso("Separamos el segundo miembro: B por un número.", r`[B\ln C] = [B] \cdot 1`)], "Las tiene que aportar B.")],
    [3, duda("log-a", "¿Qué unidad tiene A en el SI?", [paso("Cambiamos T por segundos.", r`T^{-2} \to \mathrm{s^{-2}}`)], "Se mide en s⁻².")],
    [4, duda("log-derivar", "¿Por qué aparecen dv/dt y dx/dt?", [paso("Aplicamos la regla de la cadena: v y x dependen de t.", r`\frac{d(v^2)}{dt} = 2v\,\frac{dv}{dt}`)], "Cada una se deriva como función del tiempo.")],
    [5, duda("log-mas", "¿Qué movimiento es?", [paso("Comparamos con a = −ω²x.", r`\omega = \sqrt{A}`)], "Si A es positiva, es un movimiento armónico simple.")],
  ]),
  ejercicio(12, "vx", [
    [1, duda("pqx-q", "¿Por qué q no tiene longitud?", [paso("Despejamos: q es una velocidad entre una longitud.", r`[q]\,L = L\,T^{-1}`)], "La longitud se simplifica.")],
    [2, duda("pqx-separar", "¿Por qué no sirve x = vt?", [paso("Miramos si la velocidad es constante: cambia con x.")], "No lo es, así que hay que integrar.")],
    [3, duda("pqx-menos", "¿De dónde sale el −1/q?", [paso("Derivamos p − qx para comprobarlo.", r`\frac{d}{dx}\ln(p - qx) = \frac{-q}{p - qx}`)], "Ese −q hay que compensarlo.")],
    [4, duda("pqx-limite", "¿Hasta dónde llega la partícula?", [paso("Hacemos crecer t: la exponencial tiende a 0.", r`x \to \frac{p}{q}`)], "Se acerca a p/q, donde la velocidad es nula, sin llegar.")],
  ]),
  ejercicio(13, "vexp", [
    [1, duda("exs-exp", "¿Por qué p tiene dimensiones de velocidad?", [paso("Miramos la exponencial: es un número sin dimensiones.", r`[v] = [p] \cdot 1`)], "Las aporta todas p.")],
    [2, duda("exs-signo", "¿Por qué cambia el signo del exponente?", [paso("Pasamos la exponencial al otro lado, dividiendo.", r`\frac{1}{e^{-qs}} = e^{qs}`)], "Al dividir cambia el signo.")],
    [3, duda("exs-uno", "¿De dónde sale el −1?", [paso("Sustituimos el límite inferior, s = 0.", r`e^{q \cdot 0} = 1`)], "Es el valor en el origen, que se resta.")],
    [4, duda("exs-comprobar", "¿Cómo se comprueba?", [paso("Derivamos s y vemos si sale la velocidad del enunciado.", r`\frac{ds}{dt} = \frac{p}{1 + pqt} = p\,e^{-qs}`)], "Coincide, porque 1 + pqt es e elevado a qs.")],
  ]),
  ejercicio(14, "componentes", [
    [1, duda("com-cuatro", "¿Por qué sale T elevado a −4?", [paso("Pasamos T³ dividiendo y restamos exponentes.", r`-1 - 3 = -4`)], "Queda LT⁻⁴.")],
    [2, duda("com-acel", "¿Son aceleraciones?", [paso("Comparamos con las dimensiones de la aceleración.", r`[a] = L\,T^{-2}`)], "Sí, tienen las mismas.")],
    [3, duda("com-uno", "¿De dónde sale el 1?", [paso("Ponemos la posición inicial, que es la coordenada x del punto.", r`x(0) = 1`)], "Es la constante de integración.")],
    [4, duda("com-separado", "¿Se puede integrar cada eje por separado?", [paso("Integramos un vector componente a componente.")], "Sí: cada eje tiene su propia ecuación y su propio valor inicial.")],
  ]),
  ejercicio(15, "kms", [
    [1, duda("kmh-uno", "¿Por qué se integra desde 1 y no desde 0?", [paso("Tomamos el instante en el que conocemos la posición.", r`x(1) = 0`)], "Además, en t = 0 la velocidad no está definida.")],
    [2, duda("kmh-letras", "¿Por qué cambiamos de letras?", [paso("Distinguimos los números en metros y segundos de los números en km y horas.")], "Son valores distintos de la misma magnitud.")],
    [3, duda("kmh-dentro", "¿Se puede sacar el 3600 del logaritmo?", [paso("Aplicamos el logaritmo de un producto.", r`\ln(3600\,t') = \ln 3600 + \ln t'`)], "Sale sumando, no multiplicando.")],
  ]),
  ejercicio(16, "pq-vector", [
    [1, duda("pqv-unidad", "¿i y j tienen unidades?", [paso("Recordamos que son vectores unitarios: solo indican dirección.")], "No: las unidades van en las componentes.")],
    [2, duda("pqv-cte", "¿La aceleración es constante?", [paso("Miramos si depende de t: no aparece.", r`a = 2Q`)], "Sí, pero sus componentes intrínsecas cambian porque la velocidad gira.")],
    [3, duda("pqv-derivada", "¿Cómo se deriva esa raíz?", [paso("Dividimos la derivada de dentro entre dos veces la raíz.", r`\frac{8Q^2t}{2\sqrt{P^2 + 4Q^2t^2}}`)], "Al simplificar el 2 queda 4Q²t arriba.")],
    [4, duda("pqv-resta", "¿Cómo se simplifica la resta?", [paso("Ponemos denominador común.", r`4Q^2 - \frac{16Q^4t^2}{v^2} = \frac{4P^2Q^2}{v^2}`)], "La raíz es 2PQ entre v.")],
  ]),
  ejercicio(17, "cos2t", [
    [1, duda("cos-dos", "¿Por qué queda un 2 y no un 4?", [paso("Compensamos la derivada de 2t, que es 2.", r`\int \cos(2t)\,dt = \frac{\operatorname{sen}(2t)}{2}`)], "Cuatro entre dos son dos.")],
    [2, duda("cos-menosuno", "¿Dónde ha ido el −1?", [paso("Evaluamos la integral en los dos límites.", r`-1 + \left(1 - \cos(2t)\right) = -\cos(2t)`)], "Se cancela con el 1 del límite inferior.")],
    [3, duda("cos-radianes", "¿El ángulo va en radianes?", [paso("Sustituimos t en 2t y sale π/2.", r`\cos\frac{\pi}{2} = 0`)], "Sí: conviene poner la calculadora en radianes.")],
    [4, duda("cos-inflexion", "¿Qué forma tiene ahí la trayectoria?", [paso("Eliminamos el tiempo: y = −cos x, con x = 2t.", r`x = \frac{\pi}{2}`)], "Es un punto de inflexión: ahí la curva no se dobla.")],
  ]),
  ejercicio(18, "parabola", [
    [1, duda("par-veinte", "¿Y el dato y = 20?", [paso("Sustituimos t = 0 en la y.", r`5 \cdot (-2)^2 = 20`)], "Se cumple solo: el punto está en la parábola.")],
    [2, duda("par-cadena", "¿Por qué se multiplica por dx/dt?", [paso("Aplicamos la regla de la cadena: x depende del tiempo.", r`\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}`)], "Y dx/dt es 0,5 m/s.")],
    [3, duda("par-normal", "¿Por qué es toda normal?", [paso("Calculamos el producto escalar de v y a.", r`0{,}5 \cdot 0 + 0 \cdot 2{,}5 = 0`)], "Son perpendiculares: no hay componente tangencial.")],
    [4, duda("par-velocidad", "¿Depende el radio de la velocidad elegida?", [paso("Probamos con el doble de velocidad: v² y la componente normal se multiplican por 4.")], "No: el radio es una propiedad de la curva.")],
  ]),
  ejercicio(19, "oy", [
    [1, duda("eje-cuatro", "¿De dónde sale el 4?", [paso("Multiplicamos por la derivada de lo de dentro.", r`2 \cdot 2 = 4`)], "El 2 de delante por el 2 de 2t.")],
    [2, duda("eje-primer", "¿Hay más instantes?", [paso("Buscamos los demás ángulos con coseno nulo.", r`2t = \frac{3\pi}{2},\ \frac{5\pi}{2}`)], "Sí; se pide el primero.")],
    [3, duda("eje-suma", "¿De dónde sale 3π/4?", [paso("Sumamos los dos ángulos.", r`\frac{\pi}{2} + \frac{\pi}{4} = \frac{3\pi}{4}`)], "Su seno es la mitad de raíz de 2.")],
    [4, duda("eje-baja", "¿Hacia dónde se mueve?", [paso("Miramos el signo de la componente y.", r`-2\sqrt{2} < 0`)], "Hacia abajo.")],
    [5, duda("eje-proyeccion", "¿Por qué no es toda la velocidad?", [paso("Separamos la velocidad en dos partes: hacia el origen y perpendicular.", r`r = \sqrt{1 + 2} = \sqrt{3}`)], "Solo la primera cambia la distancia. El signo menos indica que se acerca.")],
  ]),
  ejercicio(20, "coeficientes", [
    [1, duda("coe-dos", "¿Por qué el 2 va en m/s²?", [paso("Multiplicamos por s² para que queden metros.", r`\mathrm{\frac{m}{s^2}} \cdot \mathrm{s^2} = \mathrm{m}`)], "Es la mitad de la aceleración.")],
    [2, duda("coe-antes", "¿Se puede sustituir antes de derivar?", [paso("Probamos: con t = 1 quedaría un número, y su derivada es 0.")], "No: primero se deriva.")],
    [3, duda("coe-otra", "¿Sale lo mismo derivando el módulo?", [paso("Derivamos la raíz de 9 + 16t² y sustituimos t = 1.", r`\frac{16t}{\sqrt{9 + 16t^2}} = \frac{16}{5}`)], "Sí: 3,2 m/s².")],
    [4, duda("coe-radio", "¿Y si pidieran el radio de curvatura?", [paso("Dividimos v² entre la componente normal.", r`\rho = \frac{25}{2{,}4} \approx 10{,}4\ \mathrm{m}`)], "Saldría 10,4 m.")],
  ]),
  ejercicio(21, "kt", [
    [1, duda("ktt-si", "¿Qué unidad tiene en el SI?", [paso("Cambiamos L por metros y T por segundos.", r`\mathrm{m/s^3}`)], "Se mide en m/s³.")],
    [2, duda("ktt-normal", "¿Por qué se usa la tangencial y no la normal?", [paso("Miramos cuál de las dos cambia el módulo de la velocidad.", r`a_t = \frac{dv}{dt}`)], "La normal solo cambia la dirección.")],
    [3, duda("ktt-dim", "¿Cómo compruebo las dimensiones?", [paso("Multiplicamos las de k por T³.", r`L\,T^{-3} \cdot T^3 = L`)], "Sale una longitud, como debe.")],
  ]),
  ejercicio(22, "raiz", [
    [1, duda("rai-potencia", "¿Cómo se integra la raíz?", [paso("La escribimos como potencia y sumamos 1 al exponente.", r`6 \cdot \frac{t^{3/2}}{3/2} = 4t^{3/2}`)], "Dividir entre 3/2 es multiplicar por 2/3.")],
    [2, duda("rai-ocho", "¿De dónde sale 8/5?", [paso("Dividimos 4 entre el nuevo exponente.", r`\frac{4}{5/2} = \frac{8}{5}`)], "Es la misma regla de antes.")],
    [3, duda("rai-inicial", "¿Cómo compruebo las condiciones iniciales?", [paso("Sustituimos t = 0 en los dos vectores.", r`\vec{v}(0) = (2;\ 0),\quad \vec{r}(0) = (0;\ 0)`)], "Coinciden con las del enunciado.")],
  ]),
  ejercicio(23, "potencia", [
    [1, duda("pot-sentido", "¿Qué significa ese producto?", [paso("Multiplicamos por la masa: fuerza tangencial por velocidad.", r`m\,a_t\,v`)], "Es la potencia: el móvil recibe una potencia constante.")],
    [2, duda("pot-raiz", "¿Por qué solo la raíz positiva?", [paso("Recordamos que v es el módulo de la velocidad.", r`v \ge 0`)], "Un módulo no puede ser negativo.")],
    [3, duda("pot-fuera", "¿Por qué sale la raíz de 2C de la integral?", [paso("Separamos la raíz del producto: 2C es constante.", r`\sqrt{2Ct} = \sqrt{2C}\,\sqrt{t}`)], "Las constantes salen fuera.")],
  ]),
  ejercicio(24, "kvs", [
    [1, duda("kvs-vel", "¿k es una velocidad?", [paso("Comparamos las dimensiones con las de v.", r`[v] = L\,T^{-1}`)], "Tiene las mismas dimensiones, sí.")],
    [2, duda("kvs-cadena", "¿Por qué no usamos dv/dt?", [paso("Miramos qué variables hay: v y s, sin el tiempo.", r`\frac{dv}{dt} = \frac{dv}{ds}\,v`)], "Así el tiempo no aparece.")],
    [3, duda("kvs-cociente", "¿Por qué queda un cociente dentro?", [paso("Restamos los dos logaritmos.", r`\ln s - \ln s_0 = \ln\frac{s}{s_0}`)], "Y así el argumento no tiene dimensiones.")],
  ]),
  ejercicio(25, "menos4v", [
    [1, duda("men-cuatro", "¿Son el mismo 4 los dos que aparecen?", [paso("Distinguimos: uno es la constante de la aceleración y otro, la velocidad inicial.", r`4\ \mathrm{s^{-1}},\quad 4\ \mathrm{m/s}`)], "No: coinciden en el número, no en la unidad.")],
    [2, duda("men-exp", "¿Cómo se quita el logaritmo?", [paso("Aplicamos la exponencial a los dos lados.", r`\frac{v}{4} = e^{-4t}`)], "Después multiplicamos por 4.")],
    [3, duda("men-uno", "¿Hasta dónde llega?", [paso("Hacemos crecer t: la exponencial tiende a 0.", r`x \to 1\ \mathrm{m}`)], "Se acerca a 1 m del origen.")],
  ]),
  ejercicio(26, "caida", [
    [1, duda("cai-kv", "¿Qué dimensiones tiene kv?", [paso("Multiplicamos las de k y las de v.", r`T^{-1} \cdot L\,T^{-1} = L\,T^{-2}`)], "Es una aceleración, igual que g.")],
    [2, duda("cai-masa", "¿Por qué desaparece la masa?", [paso("Dividimos entre m los tres términos.", r`g - kv = a`)], "Todos la llevaban.")],
    [3, duda("cai-menosk", "¿De dónde sale el −1/k?", [paso("Compensamos la derivada de g − kv, que es −k.", r`\int \frac{dv}{g - kv} = -\frac{1}{k}\ln(g - kv)`)], "Es lo mismo que con cualquier logaritmo de una función lineal.")],
    [4, duda("cai-limite", "¿A qué velocidad tiende?", [paso("Hacemos crecer t: la exponencial se anula.", r`v \to \frac{g}{k}`)], "Es la velocidad límite: el rozamiento iguala al peso.")],
  ]),
  ejercicio(27, "tren", [
    [1, duda("tre-36", "¿De dónde sale 3,6?", [paso("Dividimos los segundos de una hora entre los metros de un kilómetro.", r`\frac{3600}{1000} = 3{,}6`)], "De km/h a m/s se divide.")],
    [2, duda("tre-sin", "¿Por qué se usa la fórmula sin tiempo?", [paso("Miramos los datos: velocidad y distancia.", r`v^2 = v_0^2 + 2a\,\Delta x`)], "El tiempo ni se da ni se pide.")],
    [3, duda("tre-longitud", "¿Por qué se suman 100 m?", [paso("Situamos la cola al principio: 100 m por detrás de la cabeza.", r`150 + 100 = 250`)], "Tiene que recorrer esa distancia hasta el punto.")],
    [4, duda("tre-cociente", "¿De dónde sale ese cociente?", [paso("Dividimos las dos ecuaciones: la aceleración se va.", r`\frac{v_2^2}{v_1^2} = \frac{d_2}{d_1}`)], "Así no hay que arrastrar el valor redondeado de a.")],
  ]),
  ejercicio(28, "frenado", [
    [1, duda("fre-si", "¿Hace falta cambiar de unidades?", [paso("Comparamos las unidades: la deceleración está en m/s².")], "Sí: no se pueden mezclar km/h y m/s².")],
    [2, duda("fre-menos", "¿Por qué aparece un signo menos?", [paso("Recordamos que el coche frena: la aceleración va en contra de la velocidad.", r`v^2 = v_0^2 + 2(-a)\,d`)], "Aquí a es el módulo.")],
    [3, duda("fre-doble", "¿Y si fuera al doble de velocidad?", [paso("Elevamos el 2 al cuadrado.", r`2^2 = 4`)], "Necesitaría cuatro veces más distancia.")],
  ]),
  ejercicio(29, "bomega", [
    [1, duda("bom-angulo", "¿Por qué ω no lleva longitud?", [paso("Escribimos el ángulo como arco entre radio.", r`\frac{L}{L} = 1`)], "Es un cociente de longitudes.")],
    [2, duda("bom-cadena", "¿De dónde sale ω dω/dφ?", [paso("Hacemos lo mismo que con a = v dv/dx.", r`\frac{d\omega}{dt} = \frac{d\omega}{d\varphi} \cdot \frac{d\varphi}{dt}`)], "Y dφ/dt es ω.")],
    [3, duda("bom-uno", "¿No es raro restar un ángulo a un 1?", [paso("Comprobamos dimensiones: el ángulo en radianes es un número.", r`[\varphi] = 1`)], "Es correcto si φ va en radianes.")],
    [4, duda("bom-para", "¿Cuánto llega a girar?", [paso("Buscamos el ángulo en el que la velocidad angular se anula.", r`1 - \varphi = 0`)], "Se acerca a 1 rad, sin llegar.")],
  ]),
  ejercicio(30, "normalcte", [
    [1, duda("nor-curva", "¿Y si no fuera una circunferencia?", [paso("Pensamos en el radio de curvatura, que cambiaría de un punto a otro.", r`v = \sqrt{a_n\,\rho}`)], "Entonces la rapidez podría cambiar.")],
    [2, duda("nor-acel", "¿Entonces no hay aceleración?", [paso("Separamos componentes: la tangencial es nula, la normal no.", r`a = a_n`)], "Sí la hay: es un movimiento circular uniforme.")],
  ]),
  ejercicio(31, "noria", [
    [1, duda("nri-cero", "¿Por qué hay aceleración si la velocidad es constante?", [paso("Distinguimos el módulo y la dirección: el módulo no cambia, la dirección sí.")], "La componente normal mide ese giro.")],
    [2, duda("nri-centro", "¿No hay que sumar la gravedad?", [paso("Recordamos qué se pide: la aceleración del pasajero, que depende solo de su movimiento.")], "No: la gravedad entraría al calcular las fuerzas.")],
    [3, duda("nri-omega", "¿Se puede hacer con ω?", [paso("Calculamos ω = v/R y después el periodo.", r`\omega = 0{,}5\ \mathrm{rad/s} \Rightarrow T = \frac{2\pi}{0{,}5}`)], "Sí: sale lo mismo.")],
  ]),
  ejercicio(32, "skt2", [
    [1, duda("skt-normal", "¿Cómo sale la componente normal?", [paso("Elevamos la rapidez al cuadrado y dividimos entre R.", r`\frac{(2kt)^2}{R} = \frac{4k^2t^2}{R}`)], "Crece con el cuadrado del tiempo.")],
    [2, duda("skt-tangente", "¿De dónde sale el vector tangente?", [paso("Derivamos (cos φ; sen φ) respecto de φ.", r`(-\operatorname{sen}\varphi;\ \cos\varphi)`)], "Apunta en el sentido antihorario. El normal va hacia el centro.")],
    [3, duda("skt-phi", "¿Dónde está el tiempo en los vectores unitarios?", [paso("Sustituimos el ángulo, que depende de t.", r`\varphi = \frac{kt^2}{R}`)], "Está dentro del seno y del coseno.")],
    [4, duda("skt-cuarto", "¿Cómo sale 2πkR?", [paso("Multiplicamos kt² por 4k.", r`4k \cdot \frac{\pi R}{2} = 2\pi kR`)], "Es el cuadrado de la rapidez en B.")],
    [5, duda("skt-dirs", "¿Cómo lo compruebo?", [paso("Sustituimos φ = π/2 en los vectores unitarios.", r`\vec{u}_t = (-1;\ 0),\quad \vec{u}_n = (0;\ -1)`)], "Coincide con el dibujo: hacia la izquierda y hacia el centro.")],
  ]),
  ejercicio(33, "sexp", [
    [1, duda("sex-signo", "¿Por qué sale positiva?", [paso("Multiplicamos los dos signos menos.", r`-2 \cdot (-5) = 10`)], "La partícula avanza, aunque cada vez más despacio.")],
    [2, duda("sex-diez", "¿Por qué el exponente pasa a −10t?", [paso("Elevamos la exponencial al cuadrado.", r`(e^{-5t})^2 = e^{-10t}`)], "Los exponentes se multiplican.")],
    [3, duda("sex-cinco", "¿Qué unidad tiene el 5 del exponente?", [paso("Buscamos que 5t no tenga dimensiones.", r`5\ \mathrm{s^{-1}}`)], "Por eso cambia al pasar a horas.")],
    [4, duda("sex-comprobar", "¿Tiene sentido un exponente tan grande?", [paso("Pensamos en lo que dura una hora: 3600 segundos.")], "Sí: en una hora el movimiento ya ha terminado hace mucho.")],
  ]),
  ejercicio(34, "guia", [
    [1, duda("gui-segunda", "¿La segunda derivada de s es la aceleración?", [paso("Recordamos que v es el módulo de la velocidad.", r`\frac{d^2s}{dt^2} = \frac{dv}{dt} = a_t`)], "Solo da la componente tangencial.")],
    [2, duda("gui-total", "¿Por qué no es 10 − 8 = 2?", [paso("Recordamos que las dos componentes son perpendiculares.", r`8^2 + 6^2 = 10^2`)], "No se suman como números, sino con Pitágoras.")],
    [3, duda("gui-constante", "¿Sale el mismo radio en otro instante?", [paso("Pensamos en la guía: es una circunferencia.", r`\rho = R`)], "Sí: el radio no cambia, aunque cambien v y la aceleración.")],
  ]),
  ejercicio(35, "ktn", [
    [1, duda("ktn-exp", "¿Cómo se despeja n?", [paso("Igualamos los exponentes de T.", r`-1 = -3 + n`)], "Sale n = 2.")],
    [2, duda("ktn-t", "¿Una aceleración igual a un tiempo?", [paso("Recuperamos la unidad que lleva el coeficiente.", r`a_t = 2kt = (1\ \mathrm{m/s^3})\,t`)], "El 1 tiene unidades, aunque no se escriba.")],
    [3, duda("ktn-dos", "¿De dónde sale el 2?", [paso("Elevamos el módulo al cuadrado.", r`(\sqrt{2})^2 = 2`)], "Y restamos el cuadrado de la tangencial.")],
    [4, duda("ktn-cuadrado", "¿Por qué 0,25 y no 0,5?", [paso("Elevamos la velocidad al cuadrado.", r`0{,}5^2 = 0{,}25`)], "La fórmula lleva v².")],
  ]),
  ejercicio(36, "polares", [
    [1, duda("pol-theta", "¿Por qué θ″ es 0?", [paso("Derivamos θ′, que es constante.", r`\theta' = 0{,}3\ \mathrm{rad/s}`)], "Gira siempre al mismo ritmo.")],
    [2, duda("pol-acerca", "¿Qué significa que la radial sea negativa?", [paso("Miramos ρ: disminuye con el tiempo.", r`\rho' < 0`)], "La partícula se acerca al origen.")],
    [3, duda("pol-049", "¿De dónde sale −0,49?", [paso("Sumamos las dos partes sin t.", r`-0{,}4 - 0{,}09 = -0{,}49`)], "Una sale de ρ″ y otra de ρθ′².")],
    [4, duda("pol-124", "¿De dónde sale 0,124?", [paso("Juntamos los términos en t² de los dos cuadrados.", r`0{,}16 - 0{,}036 = 0{,}124`)], "El segundo sale del doble producto.")],
    [5, duda("pol-comprobar", "¿Sale lo mismo derivando v?", [paso("Derivamos la raíz del paso anterior.", r`\frac{0{,}248t + 0{,}0144t^3}{2v}`)], "Sí, y es una buena comprobación.")],
    [6, duda("pol-vectorial", "¿Por qué el producto vectorial?", [paso("Recordamos que su módulo es v por la parte de a perpendicular a v.", r`|\vec{v} \times \vec{a}| = v\,a_n`)], "Es más corto que restar cuadrados.")],
  ]),
  ejercicio(37, "choque", [
    [1, duda("cho-horizontal", "¿Por qué no influye la gravedad en este paso?", [paso("Miramos el eje x: la gravedad es vertical.", r`a_x = 0`)], "En horizontal B va a velocidad constante.")],
    [2, duda("cho-vertical", "¿Por qué B no lleva término con velocidad?", [paso("Miramos cómo se lanza: en horizontal.", r`v_{By}(0) = 0`)], "No tiene velocidad vertical inicial.")],
    [3, duda("cho-relativo", "¿Por qué se cancela la gravedad?", [paso("Restamos las dos alturas: los dos caen lo mismo.", r`y_B - y_A = h - v_A\,t`)], "Visto desde A, B se acerca con velocidad constante.")],
    [4, duda("cho-suelo", "¿Chocan antes de caer al suelo?", [paso("Calculamos la altura en ese instante, con g = 9,8 m/s².", r`30 \cdot 2 - 4{,}9 \cdot 4 = 40{,}4\ \mathrm{m}`)], "Sí: chocan a unos 40 m de altura.")],
  ]),
];
