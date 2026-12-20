import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 2. La integral: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "c2-primitiva": [
    { at: 1, doubts: [duda("c2-pr-termino", "¿Cómo se integra cada término?", [
      { say: "Integramos la potencia: subimos el exponente y dividimos entre el nuevo.", tex: r`\int 3x^2\,dx = x^3` },
      { say: "Integramos la constante: da la constante por x.", tex: r`\int 2\,dx = 2x` },
    ], "Y al final se añade una sola constante c.")] },
    { at: 2, doubts: [duda("c2-pr-punto", "¿Por qué sustituimos x = 1?", [
      { say: "Recordamos que pasar por (1; 4) significa que F(1) vale 4.", tex: r`F(1) = 4` },
      { say: "Sustituimos y nos queda una ecuación con c sola.", tex: r`-1 + c = 4` },
    ], "De todas las primitivas, solo una pasa por ese punto.")] },
  ],
  "c2-cambio": [
    { at: 1, doubts: [duda("c2-ca-limites", "¿Por qué cambian los límites a 0 y 4?", [
      { say: "Sustituimos los límites de x en t = x².", tex: r`x = 0 \Rightarrow t = 0;\quad x = 2 \Rightarrow t = 4` },
      { say: "Integramos en t con sus propios límites, sin volver a x.", tex: r`\int_0^4` },
    ], "Así no hace falta deshacer el cambio.")] },
    { at: 2, doubts: [duda("c2-ca-barrow", "¿Por qué restamos 1?", [
      { say: "Evaluamos la primitiva en el límite de abajo.", tex: r`e^{0} = 1` },
      { say: "Restamos ese valor al de arriba.", tex: r`e^4 - 1` },
    ], "Después se multiplica por 1/2.")] },
  ],
  "c2-partes": [
    { at: 1, doubts: [duda("c2-pa-elegir", "¿Cómo decidimos qué es u?", [
      { say: "Elegimos como u lo que se simplifica al derivar: el logaritmo se vuelve 1/x.", tex: r`(\ln x)' = \frac{1}{x}` },
      { say: "Dejamos como dv lo que sabemos integrar: x.", tex: r`\int x\,dx = \frac{x^2}{2}` },
    ], "Al revés habría que integrar el logaritmo.")] },
    { at: 2, doubts: [duda("c2-pa-simplificar", "¿Por qué la integral nueva es x/2?", [
      { say: "Multiplicamos v por du.", tex: r`\frac{x^2}{2} \cdot \frac{1}{x} = \frac{x}{2}` },
      { say: "Integramos la potencia que queda.", tex: r`\int \frac{x}{2}\,dx = \frac{x^2}{4}` },
    ], "El logaritmo ya no aparece en la integral nueva.")] },
  ],
  "c2-coseno-cuadrado": [
    { at: 1, doubts: [duda("c2-co-formula", "¿De dónde sale la fórmula?", [
      { say: "Partimos del coseno del ángulo doble.", tex: r`\cos 2x = 2\cos^2 x - 1` },
      { say: "Despejamos el coseno al cuadrado.", tex: r`\cos^2 x = \frac{1 + \cos 2x}{2}` },
    ], "Así se baja el grado.")] },
    { at: 2, doubts: [duda("c2-co-seno", "¿Por qué el seno no aporta nada?", [
      { say: "Evaluamos sen 2x en los extremos.", tex: r`\operatorname{sen} \pi = 0,\ \operatorname{sen} 0 = 0` },
      { say: "Nos queda solo x/2 en π/2.", tex: r`\frac{\pi/2}{2} = \frac{\pi}{4}` },
    ], "Es la mitad de la longitud del intervalo.")] },
  ],
  "c2-fracciones": [
    { at: 1, doubts: [duda("c2-fr-factor", "¿Cómo factorizamos x² − 1?", [
      { say: "Reconocemos una diferencia de cuadrados.", tex: r`x^2 - 1 = (x - 1)(x + 1)` },
      { say: "Ponemos una fracción simple por cada factor.", tex: r`\frac{A}{x - 1} + \frac{B}{x + 1}` },
    ], "Las dos raíces son simples.")] },
    { at: 2, doubts: [duda("c2-fr-valores", "¿Por qué damos esos valores a x?", [
      { say: "Con x = 1 anulamos el sumando de B.", tex: r`B\,(1 - 1) = 0` },
      { say: "Con x = −1 anulamos el de A.", tex: r`A\,(-1 + 1) = 0` },
    ], "Cada valor deja una sola incógnita.")] },
  ],
  "c2-arcotangente": [
    { at: 1, doubts: [duda("c2-ar-factor", "¿Por qué sacamos el 4?", [
      { say: "Buscamos la forma 1 + t², cuya primitiva conocemos.", tex: r`\int \frac{dt}{1 + t^2} = \operatorname{arctg} t` },
      { say: "Dividimos todo el denominador entre 4.", tex: r`x^2 + 4 = 4\left(\frac{x^2}{4} + 1\right)` },
    ], "Así x²/4 es el cuadrado de x/2.")] },
    { at: 2, doubts: [duda("c2-ar-mitad", "¿Cómo sale el 1/2?", [
      { say: "Multiplicamos el 1/4 de fuera por el 2 del dx.", tex: r`\frac{1}{4} \cdot 2 = \frac{1}{2}` },
      { say: "Deshacemos el cambio t = x/2.", tex: r`\frac{1}{2}\operatorname{arctg}\frac{x}{2}` },
    ], "Derivando se comprueba que sale la función de partida.")] },
  ],
  "c2-sumas": [
    { at: 1, doubts: [duda("c2-su-dentro", "¿Por qué la inferior queda por debajo?", [
      { say: "Tomamos el mínimo de f en cada trozo como altura.", tex: r`m_i \le f(x)` },
      { say: "Vemos que cada rectángulo cabe bajo la curva.", tex: r`m_i\,\Delta x_i \le \int_{x_{i - 1}}^{x_i} f` },
    ], "Con el máximo, en cambio, el rectángulo sobresale.")] },
    { at: 2, doubts: [duda("c2-su-refinar", "¿Por qué la inferior no baja al refinar?", [
      { say: "Partimos un trozo en dos: el mínimo de cada mitad es al menos el del trozo entero.", tex: r`m \le m',\ m \le m''` },
      { say: "Sumamos los dos rectángulos nuevos.", tex: r`m\,\Delta x \le m'\,\Delta x' + m''\,\Delta x''` },
    ], "Con la superior pasa lo contrario: no sube.")] },
  ],
  "c2-integrable": [
    { at: 1, doubts: [duda("c2-in-densos", "¿Por qué hay racionales e irracionales en cualquier trozo?", [
      { say: "Tomamos dos números distintos cualesquiera.", tex: r`a < b` },
      { say: "Comprobamos que entre ellos siempre caben racionales e irracionales.", tex: r`a < q < b,\quad a < q + \frac{\sqrt{2}}{n} < b` },
    ], "Se dice que los dos conjuntos son densos.")] },
    { at: 2, doubts: [duda("c2-in-salto", "¿Por qué un salto no estropea la integral?", [
      { say: "Encerramos el salto en un trozo muy estrecho.", tex: r`\Delta x < \varepsilon` },
      { say: "Acotamos su aporte a S − s por la altura del salto por esa anchura.", tex: r`(M - m)\,\Delta x \to 0` },
    ], "El resto de la función es continua y no da problemas.")] },
  ],
  "c2-promedio": [
    { at: 1, doubts: [duda("c2-pm-primitiva", "¿Por qué la primitiva es x³?", [
      { say: "Integramos la potencia.", tex: r`\int 3x^2\,dx = 3 \cdot \frac{x^3}{3}` },
      { say: "Simplificamos el 3.", tex: r`x^3` },
    ], "En 2 vale 8 y en 0 vale 0.")] },
    { at: 2, doubts: [duda("c2-pm-dividir", "¿Por qué dividimos entre 2?", [
      { say: "Pensamos en un rectángulo de base b − a con la misma área.", tex: r`(b - a)\,\bar f = \int_a^b f` },
      { say: "Despejamos la altura.", tex: r`\bar f = \frac{8}{2}` },
    ], "La altura media es 4.")] },
  ],
  "c2-signo": [
    { at: 1, doubts: [duda("c2-si-impar", "¿Por qué se compensan?", [
      { say: "Comprobamos que la función es impar.", tex: r`(-x)^3 = -x^3` },
      { say: "Vemos que lo de la izquierda es lo de la derecha con signo cambiado.", tex: r`\int_{-1}^{0} x^3 = -\frac{1}{4},\ \int_0^1 x^3 = \frac{1}{4}` },
    ], "Su suma es 0.")] },
    { at: 2, doubts: [duda("c2-si-area", "¿Por qué multiplicamos por 2?", [
      { say: "Tomamos el valor absoluto de cada parte.", tex: r`\left|-\frac{1}{4}\right| + \frac{1}{4}` },
      { say: "Sumamos las dos, que son iguales.", tex: r`2 \cdot \frac{1}{4} = \frac{1}{2}` },
    ], "El área nunca resta.")] },
  ],
  "c2-fundamental": [
    { at: 1, doubts: [duda("c2-fu-cadena", "¿Por qué hay regla de la cadena?", [
      { say: "Escribimos F como composición de la función integral con x³.", tex: r`F(x) = G(x^3),\ G(u) = \int_0^u \cos t\,dt` },
      { say: "Derivamos la composición.", tex: r`F'(x) = G'(x^3) \cdot 3x^2` },
    ], "Y G′ es el coseno, por el teorema fundamental.")] },
    { at: 2, doubts: [duda("c2-fu-evaluar", "¿Por qué no integramos el coseno?", [
      { say: "Recordamos que derivar la función integral deshace la integral.", tex: r`G'(u) = \cos u` },
      { say: "Sustituimos u = x³.", tex: r`\cos(x^3)` },
    ], "Se evalúa, no se integra.")] },
  ],
  "c2-barrow": [
    { at: 1, doubts: [duda("c2-ba-asintota", "¿Dónde está el problema?", [
      { say: "Buscamos dónde se anula el denominador.", tex: r`x^2 = 0 \Rightarrow x = 0` },
      { say: "Comprobamos que 0 está dentro del intervalo.", tex: r`-1 < 0 < 1` },
    ], "La función se dispara en medio del intervalo.")] },
    { at: 2, doubts: [duda("c2-ba-diverge", "¿Por qué diverge?", [
      { say: "Partimos en 0 y miramos un trozo.", tex: r`\int_t^1 \frac{dx}{x^2} = \frac{1}{t} - 1` },
      { say: "Hacemos tender t a 0: crece sin límite.", tex: r`\frac{1}{t} \to +\infty` },
    ], "Un trozo ya diverge, así que la integral entera también.")] },
  ],
  "c2-alfa": [
    { at: 1, doubts: [duda("c2-al-primitiva", "¿Cómo sale la primitiva?", [
      { say: "Escribimos la fracción como potencia.", tex: r`\frac{1}{x^{\alpha}} = x^{-\alpha}` },
      { say: "Integramos la potencia.", tex: r`\frac{x^{1 - \alpha}}{1 - \alpha}` },
    ], "No vale para α = 1, que da logaritmo.")] },
    { at: 2, doubts: [duda("c2-al-limite", "¿Por qué la potencia tiende a 0 si α > 1?", [
      { say: "Miramos el exponente: es negativo.", tex: r`1 - \alpha < 0` },
      { say: "Escribimos la potencia como fracción.", tex: r`t^{1 - \alpha} = \frac{1}{t^{\alpha - 1}} \to 0` },
    ], "El denominador crece sin límite.")] },
  ],
  "c2-comparacion": [
    { at: 1, doubts: [duda("c2-cm-grados", "¿Por qué nos quedamos con x²?", [
      { say: "Comparamos los términos de abajo cuando x es grande.", tex: r`x^2 + 1 \approx x^2` },
      { say: "Restamos exponentes.", tex: r`2 - \frac{1}{2} = \frac{3}{2}` },
    ], "El 1 no cuenta lejos del origen.")] },
    { at: 2, doubts: [duda("c2-cm-limite", "¿Cómo sale el límite 1?", [
      { say: "Multiplicamos las potencias de arriba.", tex: r`x^{1/2} \cdot x^{3/2} = x^2` },
      { say: "Dividimos entre x² + 1.", tex: r`\frac{x^2}{x^2 + 1} \to 1` },
    ], "Con K = 1 y α = 3/2 > 1, converge.")] },
  ],
  "c2-segunda": [
    { at: 1, doubts: [duda("c2-se-primitiva", "¿Cómo sale 3/2?", [
      { say: "Escribimos la raíz cúbica como potencia.", tex: r`\frac{1}{\sqrt[3]{x}} = x^{-1/3}` },
      { say: "Sumamos 1 al exponente y dividimos entre él.", tex: r`\frac{x^{2/3}}{2/3} = \frac{3}{2}x^{2/3}` },
    ], "En 1 vale 3/2.")] },
    { at: 2, doubts: [duda("c2-se-cero", "¿Por qué converge si la función se dispara?", [
      { say: "Comparamos el exponente con 1.", tex: r`\frac{1}{3} < 1` },
      { say: "Recordamos que cerca de 0 converge si el exponente es menor que 1.", tex: r`\int_0^1 \frac{dx}{x^{\alpha}},\ \alpha < 1` },
    ], "Se dispara, pero despacio.")] },
  ],
  "c2-gamma": [
    { at: 1, doubts: [duda("c2-ga-partes", "¿De dónde sale la propiedad?", [
      { say: "Integramos por partes con u = x elevado a p.", tex: r`u = x^{p},\ dv = e^{-x}\,dx` },
      { say: "Vemos que el término de borde se anula y queda p por la integral siguiente.", tex: r`\Gamma(p + 1) = p\,\Gamma(p)` },
    ], "Es como bajar un escalón.")] },
    { at: 2, doubts: [duda("c2-ga-uno", "¿Por qué vale 1 en 1?", [
      { say: "Sustituimos p = 1: queda la integral de la exponencial.", tex: r`\Gamma(1) = \int_0^{+\infty} e^{-x}\,dx` },
      { say: "Calculamos con Barrow y el límite.", tex: r`\Big[-e^{-x}\Big]_0^{+\infty} = 1` },
    ], "Por eso, en cada entero n, vale el factorial de n − 1.")] },
  ],
  "c2-area": [
    { at: 1, doubts: [duda("c2-ar-arriba", "¿Cómo sabemos que la recta va arriba?", [
      { say: "Elegimos un punto entre 0 y 1.", tex: r`x = \frac{1}{2}` },
      { say: "Comparamos las dos alturas.", tex: r`\frac{1}{2} > \frac{1}{4}` },
    ], "En todo el trozo la recta va por encima.")] },
    { at: 2, doubts: [duda("c2-ar-cuenta", "¿Cómo sale 1/6?", [
      { say: "Integramos cada término.", tex: r`\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1` },
      { say: "Restamos con denominador común.", tex: r`\frac{3}{6} - \frac{2}{6} = \frac{1}{6}` },
    ], "Es una región pequeña, en forma de media luna.")] },
  ],
  "c2-cono": [
    { at: 1, doubts: [duda("c2-cn-radio", "¿Por qué el radio es x?", [
      { say: "Miramos la distancia de la curva al eje de giro.", tex: r`f(x) = x` },
      { say: "Calculamos el área del disco.", tex: r`\pi\,x^2` },
    ], "El radio crece con x: sale un cono.")] },
    { at: 2, doubts: [duda("c2-cn-formula", "¿Coincide con la fórmula del cono?", [
      { say: "Aplicamos la fórmula de siempre con radio 3 y altura 3.", tex: r`\frac{\pi\,r^2\,h}{3} = \frac{\pi \cdot 9 \cdot 3}{3}` },
      { say: "Simplificamos.", tex: r`9\pi` },
    ], "Sí: la integral reproduce la fórmula.")] },
  ],
  "c2-tubos": [
    { at: 1, doubts: [duda("c2-tu-lamina", "¿Por qué el tubo mide 2π x f(x) dx?", [
      { say: "Abrimos el tubo: queda casi una lámina rectangular.", tex: r`\text{largo} = 2\pi x` },
      { say: "Multiplicamos por la altura y el grosor.", tex: r`2\pi x \cdot f(x) \cdot dx` },
    ], "El largo es la circunferencia de radio x.")] },
    { at: 2, doubts: [duda("c2-tu-discos", "¿Y si usáramos discos?", [
      { say: "Cortamos en horizontal: habría que despejar x en función de y.", tex: r`x = f^{-1}(y)` },
      { say: "Integramos discos en y.", tex: r`\pi\int (f^{-1}(y))^2\,dy` },
    ], "Da lo mismo, pero suele ser más largo.")] },
  ],
};
