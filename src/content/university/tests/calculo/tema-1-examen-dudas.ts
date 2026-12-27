import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

type Paso = { say: string; tex?: string };

/** Una sección de dudas: el paso de la explicación al que va y su única duda. */
const en = (at: number, id: string, question: string, steps: Paso[], result: string) => ({
  at,
  doubts: [duda(`c1x-${id}`, question, steps, result)],
});

/** Tema 1. Preguntas de exámenes parciales: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_1_EXAMEN: TestDoubts = {
  "c1x-inversa-seno": [
    en(1, "is-pi", "¿Por qué no vale el intervalo [0; π]?", [
      { say: "Probamos dos ángulos de ese intervalo, uno a cada lado de π/2.", tex: r`\operatorname{sen}\frac{\pi}{6} = \operatorname{sen}\frac{5\pi}{6} = \frac{1}{2}` },
      { say: "Dos x distintas dan el mismo valor: no es inyectiva ahí.", tex: r`\frac{\pi}{6} \ne \frac{5\pi}{6}` },
    ], "Sin ser inyectiva no hay inversa: no sabríamos a cuál de los dos volver."),
    en(2, "is-deshace", "¿Qué significa que el arcoseno sea la inversa?", [
      { say: "La inversa deshace lo que hace f.", tex: r`f^{-1}(f(x)) = x` },
      { say: "Lo comprobamos con π/6, que está en el intervalo.", tex: r`\operatorname{sen}\frac{\pi}{6} = \frac{1}{2},\quad \operatorname{arcsen}\frac{1}{2} = \frac{\pi}{6}` },
    ], "Vuelve siempre al ángulo de [−π/2; π/2]."),
  ],
  "c1x-dominio-raiz": [
    en(1, "dr-cero", "¿Por qué no puede valer 0 el radicando?", [
      { say: "Sustituimos x = 2.", tex: r`\sqrt{2^2 - 4} = 0` },
      { say: "Queda dividir entre 0.", tex: r`\frac{1}{0}\ \text{no existe}` },
    ], "Por eso −2 y 2 se quedan fuera."),
    en(2, "dr-signo", "¿Cómo sabemos el signo de x² − 4?", [
      { say: "Probamos un valor entre −2 y 2.", tex: r`0^2 - 4 = -4 < 0` },
      { say: "Y uno de fuera.", tex: r`3^2 - 4 = 5 > 0` },
    ], "Una parábola que abre hacia arriba es negativa entre sus raíces y positiva fuera."),
  ],
  "c1x-rolle-coseno": [
    en(1, "rc-hipotesis", "¿Qué pide el teorema de Rolle?", [
      { say: "Que f sea continua en el cerrado y derivable en el abierto.", tex: r`\text{continua en}\ [a;\,b],\ \text{derivable en}\ (a;\,b)` },
      { say: "Y que valga lo mismo en los dos extremos.", tex: r`f(a) = f(b)` },
    ], "Entonces existe c en (a; b) con f′(c) = 0."),
    en(2, "rc-extremos", "¿Por qué no valen 0 ni 2π?", [
      { say: "El seno se anula en tres puntos de [0; 2π].", tex: r`\operatorname{sen} c = 0 \Rightarrow c = 0,\ \pi,\ 2\pi` },
      { say: "Rolle da un c del abierto: quitamos los extremos.", tex: r`c \in (0;\,2\pi) \Rightarrow c = \pi` },
    ], "Solo queda π, el mínimo del coseno."),
  ],
  "c1x-limite-exp": [
    en(1, "le-exp", "¿Por qué e elevado a x² menos 1 equivale a x²?", [
      { say: "Llamamos u a x², que tiende a 0.", tex: r`u = x^2 \to 0` },
      { say: "Usamos la equivalencia de la exponencial.", tex: r`e^{u} - 1 \sim u` },
    ], "Vale con cualquier u que tienda a 0, no solo con x."),
    en(2, "le-coseno", "¿Por qué el coseno no se cambia por nada?", [
      { say: "No es un infinitésimo: tiende a 1.", tex: r`\cos x \to 1` },
      { say: "Pasamos al límite directamente.", tex: r`\cos 0 = 1` },
    ], "Solo se cambian los factores que tienden a 0."),
  ],
  "c1x-cubica-recta": [
    en(1, "cr-igualar", "¿Por qué pasamos todo a un lado?", [
      { say: "Cortarse es tener la misma altura en el mismo x.", tex: r`x^3 = 2 - 2x` },
      { say: "Es lo mismo que buscar los ceros de la diferencia.", tex: r`g(x) = x^3 - (2 - 2x) = 0` },
    ], "Cada raíz de g es un punto de corte."),
    en(2, "cr-bolzano", "¿Qué dice el teorema de Bolzano?", [
      { say: "g es continua en [0; 1] por ser un polinomio.", tex: r`g(0) = -2,\quad g(1) = 1` },
      { say: "Pasa de negativa a positiva sin saltos.", tex: r`\exists\, c \in (0;\,1):\ g(c) = 0` },
    ], "Tiene que pasar por 0 en algún punto del medio."),
    en(3, "cr-unica", "¿Por qué ser creciente impide dos cortes?", [
      { say: "Si hubiera dos raíces a < b, Rolle daría un c entre ellas.", tex: r`g(a) = g(b) = 0 \Rightarrow g'(c) = 0` },
      { say: "Pero la derivada nunca se anula.", tex: r`g'(c) = 3c^2 + 2 \ge 2` },
    ], "Así que la raíz es única: se cortan una sola vez."),
  ],
  "c1x-asintota-exp": [
    en(1, "ae-cero", "¿Por qué 0 entre algo enorme no es indeterminado?", [
      { say: "Probamos un x muy negativo.", tex: r`x = -10:\ \frac{e^{-10}}{-10} \approx -4{,}5 \cdot 10^{-6}` },
      { say: "Arriba algo que se apaga, abajo algo que crece: el cociente se apaga.", tex: r`\frac{e^x}{x} \to 0` },
    ], "Indeterminado es 0/0; un 0 entre algo que crece da 0."),
    en(2, "ae-gana", "¿Cómo se ve que la exponencial gana a x?", [
      { say: "Derivamos arriba y abajo por separado, que vale con infinito entre infinito.", tex: r`\lim_{x \to +\infty} \frac{e^x}{x} = \lim_{x \to +\infty} \frac{e^x}{1}` },
      { say: "Y la exponencial crece sin límite.", tex: r`e^x \to +\infty` },
    ], "Por la derecha no hay asíntota horizontal."),
  ],
  "c1x-raiz-cuartica": [
    en(1, "rq-bolzano", "¿Por qué basta el cambio de signo?", [
      { say: "p es continua por ser un polinomio.", tex: r`p\ \text{continua en}\ [-1;\,0]` },
      { say: "Pasa de −4 a 2 sin saltos.", tex: r`-4 < 0 < 2` },
    ], "Tiene que valer 0 en algún punto de (−1; 0)."),
    en(2, "rq-cubo", "¿Por qué x³ + 1 es positivo si x > −1?", [
      { say: "x³ es creciente.", tex: r`x > -1 \Rightarrow x^3 > (-1)^3 = -1` },
      { say: "Sumamos 1 a los dos lados.", tex: r`x^3 + 1 > 0` },
    ], "Así p′ > 0 en todo el intervalo y p corta una sola vez."),
  ],
  "c1x-velocidad-media": [
    en(1, "vm-valores", "¿De dónde salen el 9 y el 6?", [
      { say: "Sustituimos t = 4.", tex: r`f(4) = 10 - \frac{4}{4} = 9` },
      { say: "Y t = 1.", tex: r`f(1) = 10 - \frac{4}{1} = 6` },
    ], "Recorre 3 en 3 unidades de tiempo: media 1."),
    en(2, "vm-negativo", "¿Por qué no vale t = −2?", [
      { say: "t² = 4 tiene dos soluciones.", tex: r`t = \pm 2` },
      { say: "Solo una está en el intervalo.", tex: r`-2 \notin [1;\,4]` },
    ], "Es el punto que asegura el teorema del valor medio."),
  ],
  "c1x-seno-oscila": [
    en(1, "so-acotado", "¿Por qué podemos acotar el seno?", [
      { say: "El seno de cualquier número está entre −1 y 1.", tex: r`|\operatorname{sen} u| \le 1` },
      { say: "Multiplicamos por |x|.", tex: r`|x| \cdot \left|\operatorname{sen}\frac{1}{x}\right| \le |x|` },
    ], "No sabemos cuánto vale el seno, pero sí que no se escapa."),
    en(2, "so-sandwich", "¿Qué es la regla del sándwich?", [
      { say: "Las dos funciones de fuera tienden a 0.", tex: r`-|x| \to 0,\quad |x| \to 0` },
      { say: "La de en medio queda atrapada entre ellas.", tex: r`x \operatorname{sen}\frac{1}{x} \to 0` },
    ], "Si las de fuera van al mismo límite, la de dentro también."),
  ],
  "c1x-weierstrass": [
    en(1, "we-cerrado", "¿Por qué hace falta que el intervalo sea cerrado?", [
      { say: "Tomamos f(x) = x en el abierto (0; 1).", tex: r`f(x) = x,\quad x \in (0;\,1)` },
      { say: "Se acerca a 1 sin llegar nunca.", tex: r`\sup f = 1,\ \text{y ningún}\ x\ \text{da}\ f(x) = 1` },
    ], "Sin los extremos del intervalo, el máximo puede no alcanzarse."),
    en(2, "we-pico", "¿Por qué |x| no es derivable en 0?", [
      { say: "La pendiente por la izquierda es −1.", tex: r`f'(0^-) = -1` },
      { say: "Y por la derecha, 1.", tex: r`f'(0^+) = 1` },
    ], "Las derivadas laterales no coinciden: hay un pico."),
  ],
  "c1x-asintota-log": [
    en(1, "al-equivalente", "¿Por qué ln x equivale a x − 1 cerca de 1?", [
      { say: "Escribimos x = 1 + u, con u que tiende a 0.", tex: r`\ln(1 + u) \sim u` },
      { say: "Y u es x − 1.", tex: r`\ln x \sim x - 1` },
    ], "Por eso el cociente tiende a 1/2 y no hay asíntota vertical."),
    en(2, "al-izquierda", "¿Por qué no hay asíntota por la izquierda?", [
      { say: "El logaritmo solo existe para x positivo.", tex: r`x > 0,\ x \ne 1` },
      { say: "No podemos irnos hacia la izquierda sin límite.", tex: r`x \to -\infty\ \text{no tiene sentido}` },
    ], "Solo hay asíntota horizontal por la derecha."),
  ],
  "c1x-fermat": [
    en(1, "fe-signos", "¿Por qué los cocientes tienen signos distintos?", [
      { say: "En un máximo, cerca de x₀ la función no pasa de f(x₀).", tex: r`f(x) - f(x_0) \le 0` },
      { say: "Dividimos entre x − x₀, negativo a la izquierda y positivo a la derecha.", tex: r`x < x_0:\ \ge 0;\quad x > x_0:\ \le 0` },
    ], "La derivada es a la vez mayor o igual que 0 y menor o igual: vale 0."),
    en(2, "fe-cubo", "¿Por qué x³ no tiene extremo en 0?", [
      { say: "A la izquierda de 0 es negativa.", tex: r`x < 0 \Rightarrow x^3 < 0` },
      { say: "A la derecha es positiva.", tex: r`x > 0 \Rightarrow x^3 > 0` },
    ], "Pasa de negativa a positiva: sigue creciendo a través del 0."),
  ],
  "c1x-rolle-racional": [
    en(1, "rr-cociente", "¿Por qué el cociente es derivable donde no se anula el denominador?", [
      { say: "Arriba y abajo hay polinomios, derivables siempre.", tex: r`u = x^2,\quad v = 2 - x` },
      { say: "La regla del cociente solo falla si el denominador es 0.", tex: r`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2},\quad v \ne 0` },
    ], "En [−2; 1] el denominador no se anula."),
    en(2, "rr-donde", "¿Dónde está el c?", [
      { say: "Derivamos.", tex: r`f'(x) = \frac{x(4 - x)}{(2 - x)^2}` },
      { say: "Se anula en x = 0, que está en (−2; 1).", tex: r`f'(0) = 0` },
    ], "Es el mínimo de f en el intervalo."),
  ],
  "c1x-raiz-exp": [
    en(1, "re-inversa", "¿Por qué e elevado a −1 es menor que 1?", [
      { say: "Es el inverso de e.", tex: r`e^{-1} = \frac{1}{e}` },
      { say: "Y e es mayor que 1.", tex: r`e \approx 2{,}72 > 1 \Rightarrow \frac{1}{e} < 1` },
    ], "Así f(1) = 1/e − 1 es negativo."),
    en(2, "re-negativa", "¿Por qué la derivada es siempre negativa?", [
      { say: "La exponencial es siempre positiva.", tex: r`e^{-x} > 0` },
      { say: "Le cambiamos el signo y restamos 1.", tex: r`-e^{-x} - 1 < -1 < 0` },
    ], "f decrece en toda la recta: corta una vez como mucho."),
  ],
  "c1x-infinito-log": [
    en(1, "il-propiedad", "¿Por qué ln(1/x) es −ln x?", [
      { say: "El logaritmo de un cociente es la resta de logaritmos.", tex: r`\ln\frac{a}{b} = \ln a - \ln b` },
      { say: "Y ln 1 vale 0.", tex: r`\ln\frac{1}{x} = 0 - \ln x` },
    ], "Es el logaritmo de siempre, dado la vuelta."),
    en(2, "il-signo", "¿Un infinito puede ir hacia abajo?", [
      { say: "Infinito es que el valor absoluto crezca sin límite.", tex: r`|f(x)| \to +\infty` },
      { say: "El signo da igual.", tex: r`|-\ln x| = \ln x \to +\infty` },
    ], "Infinitésimo sería tender a 0, que es lo contrario."),
  ],
  "c1x-inversa-tangente": [
    en(1, "it-borde", "¿Qué pasa con la tangente cerca de π/2?", [
      { say: "Al acercarnos por la izquierda crece sin límite.", tex: r`x \to \frac{\pi}{2}^-:\ \operatorname{tg} x \to +\infty` },
      { say: "En π/2 no llega a tener valor.", tex: r`\operatorname{tg}\frac{\pi}{2}\ \text{no existe}` },
    ], "Esos dos bordes se quedan fuera del intervalo."),
    en(2, "it-creciente", "¿Por qué la tangente es creciente ahí?", [
      { say: "Derivamos.", tex: r`(\operatorname{tg} x)' = 1 + \operatorname{tg}^2 x` },
      { say: "Es 1 más un cuadrado: siempre positiva.", tex: r`1 + \operatorname{tg}^2 x \ge 1 > 0` },
    ], "Creciente implica inyectiva: tiene inversa."),
  ],
  "c1x-dominio-log": [
    en(1, "dl-cero", "¿Por qué el argumento no puede valer 0?", [
      { say: "El logaritmo de 0 no existe.", tex: r`\ln 0\ \text{no existe}` },
      { say: "Cerca de 0 el logaritmo baja sin límite.", tex: r`\lim_{u \to 0^+} \ln u = -\infty` },
    ], "Por eso la desigualdad es estricta."),
    en(2, "dl-signo", "¿Cómo se ve el signo del producto?", [
      { say: "Probamos un valor entre 0 y 1.", tex: r`\tfrac{1}{2}\left(\tfrac{1}{2} - 1\right) = -\tfrac{1}{4} < 0` },
      { say: "Y uno de fuera.", tex: r`2\,(2 - 1) = 2 > 0` },
    ], "Entre 0 y 1 es negativo; fuera, positivo."),
  ],
  "c1x-lagrange": [
    en(1, "lg-hipotesis", "¿Por qué se cumplen las hipótesis?", [
      { say: "12/x solo falla en x = 0.", tex: r`0 \notin [1;\,4]` },
      { say: "En [1; 4] es continua y derivable.", tex: r`f'(x) = -\frac{12}{x^2}` },
    ], "Así el teorema del valor medio asegura un c en (1; 4)."),
    en(2, "lg-negativo", "¿Por qué no vale c = −2?", [
      { say: "c² = 4 tiene dos soluciones.", tex: r`c = \pm 2` },
      { say: "Solo una está en el intervalo.", tex: r`-2 \notin (1;\,4)` },
    ], "El teorema da un c del interior del intervalo."),
  ],
  "c1x-limite-log": [
    en(1, "lo-equivalente", "¿Por qué ln(2x + 1) equivale a 2x?", [
      { say: "Usamos la equivalencia del logaritmo.", tex: r`\ln(1 + u) \sim u,\quad u \to 0` },
      { say: "Aquí u es 2x, que tiende a 0.", tex: r`u = 2x \to 0` },
    ], "Lo mismo con el seno: sen 4x equivale a 4x."),
    en(2, "lo-continua", "¿Por qué no es continua si tiene límite?", [
      { say: "En x = 0 el denominador vale ln 1.", tex: r`\ln(2 \cdot 0 + 1) = \ln 1 = 0` },
      { say: "f(0) no existe.", tex: r`\frac{0}{0}` },
    ], "Tiene límite 6, pero no hay valor de f en 0 con el que coincidir."),
  ],
  "c1x-curvatura": [
    en(1, "cu-derivar", "¿Cómo sale la segunda derivada?", [
      { say: "Escribimos f como potencia y derivamos.", tex: r`f(x) = (x - 1)^{-1} \Rightarrow f'(x) = -(x - 1)^{-2}` },
      { say: "Derivamos otra vez.", tex: r`f''(x) = 2(x - 1)^{-3}` },
    ], "Una potencia negativa es una fracción con la potencia abajo."),
    en(2, "cu-signo", "¿Por qué el signo depende del cubo?", [
      { say: "A la izquierda de 1, x − 1 es negativo y su cubo también.", tex: r`x < 1 \Rightarrow (x - 1)^3 < 0` },
      { say: "A la derecha, positivo.", tex: r`x > 1 \Rightarrow (x - 1)^3 > 0` },
    ], "El 2 de arriba no cambia el signo."),
    en(3, "cu-inflexion", "¿Qué es un punto de inflexión?", [
      { say: "Es un punto de la gráfica.", tex: r`(x_0;\ f(x_0))` },
      { say: "Donde la curvatura cambia.", tex: r`f''\ \text{cambia de signo en}\ x_0` },
    ], "En x = 1 no hay punto de la gráfica: hay una asíntota."),
  ],
  "c1x-dominio-cociente": [
    en(1, "dc-bordes", "¿Por qué ahora sí entran −3 y 3?", [
      { say: "En x = 3 la raíz vale 0.", tex: r`\sqrt{9 - 3^2} = \sqrt{0} = 0` },
      { say: "La raíz está arriba: dividir 0 entre 3 se puede.", tex: r`\frac{0}{3} = 0` },
    ], "El problema sería tener la raíz en el denominador."),
    en(2, "dc-cero", "¿Por qué quitamos el 0?", [
      { say: "Sustituimos x = 0.", tex: r`\frac{\sqrt{9}}{0} = \frac{3}{0}` },
      { say: "No se puede dividir entre 0.", tex: r`\frac{3}{0}\ \text{no existe}` },
    ], "Se quita un único punto del intervalo."),
  ],
  "c1x-limite-seno-cuadrado": [
    en(1, "sc-cuadrado", "¿Por qué el seno al cuadrado equivale a x²?", [
      { say: "Partimos de la equivalencia del seno.", tex: r`\operatorname{sen} x \sim x` },
      { say: "Las equivalencias se pueden multiplicar.", tex: r`\operatorname{sen} x \cdot \operatorname{sen} x \sim x \cdot x = x^2` },
    ], "Y el logaritmo: ln(1 + u) equivale a u con u = x²."),
    en(2, "sc-cero", "¿Qué pasa justo en x = 0?", [
      { say: "El denominador vale ln 1.", tex: r`\ln(0 + 1) = 0` },
      { say: "Queda 0 entre 0: f(0) no existe.", tex: r`\frac{0}{0}` },
    ], "Tiene límite 1 pero no es continua en 0."),
  ],
  "c1x-raices-cubica": [
    en(1, "rc-valores", "¿Por qué probamos −1 y 0?", [
      { say: "Buscamos dos valores con signos opuestos.", tex: r`p(-1) = -1 - 2 + 2 = -1` },
      { say: "Así sabemos además dónde está la raíz.", tex: r`c \in (-1;\,0)` },
    ], "Cualquier par con cambio de signo vale."),
    en(2, "rc-rolle", "¿Por qué ser creciente impide dos raíces?", [
      { say: "Entre dos raíces, Rolle daría un punto con derivada 0.", tex: r`p(a) = p(b) = 0 \Rightarrow p'(c) = 0` },
      { say: "Pero la derivada nunca se anula.", tex: r`3c^2 + 2 \ge 2` },
    ], "Hay exactamente una raíz real."),
  ],
};
