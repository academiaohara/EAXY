import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Integrales: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-integrales` (`src/components/lesson/notebook/ejercicios/bach2/IntegralesEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_INTEGRALES: ExerciseDoubts[] = [
  {
    id: "e2b-integrales-inmediatas",
    setId: "e2b-integrales",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-inm-que-es",
            question: "¿Qué estamos buscando exactamente al integrar?",
            steps: [
              { say: "Buscamos una función cuya derivada sea la que nos dan: una primitiva." },
              { say: "Lo vemos como derivar al revés: si al derivar x³ sale 3x², integrando 3x² volvemos a x³." },
              { say: "Escribimos dx para indicar que la variable es x.", tex: String.raw`\int (3x^2 - 4x + 5)\,dx` },
            ],
            result: { say: "Integrar es encontrar la función de la que viene, al derivarla, la que tenemos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-inm-por-que-potencia",
            question: "¿Por qué se sube el exponente y se divide?",
            steps: [
              { say: "Derivamos la fórmula para comprobarla: el exponente baja y se resta uno.", tex: String.raw`\frac{d}{dx}\left(\frac{x^{n+1}}{n + 1}\right) = \frac{(n + 1)\,x^{n}}{n + 1} = x^n` },
              { say: "Vemos que dividir entre n + 1 sirve justo para cancelar el número que baja al derivar." },
            ],
            result: { say: "Es la regla de la derivada de una potencia, hecha al revés." },
          },
          {
            id: "int2-inm-n-menos-1",
            question: "¿Sirve para cualquier exponente?",
            steps: [
              { say: "Probamos con n = −1: abajo quedaría n + 1 = 0, y no podemos dividir entre 0." },
              { say: "Usamos otra regla para ese caso: la integral de 1/x es el logaritmo neperiano del valor absoluto de x." },
            ],
            result: { say: "Sirve para todo exponente salvo −1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-inm-termino",
            question: "¿Se puede integrar cada término por separado?",
            steps: [
              { say: "Recordamos que la derivada de una suma es la suma de derivadas; con las integrales pasa lo mismo." },
              { say: "Sacamos además los números que multiplican fuera de la integral.", tex: String.raw`\int 3x^2\,dx = 3 \int x^2\,dx` },
            ],
            result: { say: "Sí: la integral de una suma es la suma de integrales, y las constantes salen fuera." },
          },
          {
            id: "int2-inm-5x",
            question: "¿Por qué la integral de 5 es 5x?",
            steps: [
              { say: "Vemos el 5 como 5 por x elevado a 0.", tex: String.raw`5 = 5x^0` },
              { say: "Aplicamos la regla de la potencia.", tex: String.raw`5 \cdot \frac{x^1}{1} = 5x` },
              { say: "Lo comprobamos derivando: la derivada de 5x es 5." },
            ],
            result: { say: "Un número k se integra como kx." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "int2-inm-constante",
            question: "¿Por qué hay que poner + C?",
            steps: [
              { say: "Derivamos dos funciones que solo se diferencian en un número.", tex: String.raw`x^3 - 2x^2 + 5x \qquad x^3 - 2x^2 + 5x + 7` },
              { say: "Vemos que las dos dan la misma derivada, porque la derivada de un número es 0." },
              { say: "Ponemos C para recoger todas esas primitivas a la vez." },
            ],
            result: { say: "Hay infinitas primitivas y C representa cualquiera de ellas." },
          },
          {
            id: "int2-inm-comprobar",
            question: "¿Cómo compruebo que está bien?",
            steps: [
              { say: "Derivamos el resultado término a término.", tex: String.raw`3x^2 - 4x + 5 + 0` },
              { say: "Vemos que sale la función de partida." },
            ],
            result: { say: "Siempre se comprueba derivando: tiene que salir lo de dentro de la integral." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-inm-una-c",
            question: "¿No debería haber una constante por cada término?",
            steps: [
              { say: "Ponemos una por término si queremos.", tex: String.raw`x^3 + C_1 - 2x^2 + C_2 + 5x + C_3` },
              { say: "Sumamos las tres: dan otra constante cualquiera, que llamamos C." },
            ],
            result: { say: "Con una sola C basta: la suma de constantes es otra constante." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-condicion-inicial",
    setId: "e2b-integrales",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-ci-que-piden",
            question: "¿Qué quiere decir que la primitiva pasa por (1, 5)?",
            steps: [
              { say: "Vemos que hay muchas primitivas, una por cada valor de C." },
              { say: "Nos quedamos con la única cuya gráfica pasa por ese punto: al poner x = 1 tiene que dar 5.", tex: String.raw`F(1) = 5` },
            ],
            result: { say: "El punto sirve para fijar el valor de C." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-ci-integrar",
            question: "¿Cómo sale x² + x?",
            steps: [
              { say: "Integramos 2x: subimos el exponente y dividimos.", tex: String.raw`2 \cdot \frac{x^2}{2} = x^2` },
              { say: "Integramos 1, que da x.", tex: String.raw`\int 1\,dx = x` },
            ],
            result: { say: "Integrando término a término.", tex: String.raw`F(x) = x^2 + x + C` },
          },
          {
            id: "int2-ci-desplazadas",
            question: "¿Por qué son curvas desplazadas en vertical?",
            steps: [
              { say: "Cambiamos C de 0 a 3: a cada punto le sumamos 3, así que la gráfica sube 3." },
              { say: "Vemos que todas tienen la misma forma y la misma pendiente en cada x, porque comparten derivada." },
            ],
            result: { say: "Cambiar C solo sube o baja la gráfica." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-ci-despejar",
            question: "¿Cómo sale C = 3?",
            steps: [
              { say: "Sustituimos x = 1 en F.", tex: String.raw`1^2 + 1 + C = 2 + C` },
              { say: "Igualamos a 5 y despejamos.", tex: String.raw`2 + C = 5 \to C = 3` },
            ],
            result: { say: "Despejamos C de la condición.", tex: String.raw`C = 3` },
          },
          {
            id: "int2-ci-comprobar",
            question: "¿Cómo compruebo que es la buena?",
            steps: [
              { say: "Comprobamos el punto.", tex: String.raw`F(1) = 1 + 1 + 3 = 5` },
              { say: "Derivamos y vemos que sale 2x + 1." },
            ],
            result: { say: "Cumple las dos cosas: pasa por el punto y su derivada es f." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-ci-otro-punto",
            question: "¿Y si pasara por (0, 0)?",
            steps: [{ say: "Sustituimos x = 0.", tex: String.raw`F(0) = 0 + 0 + C = 0 \to C = 0` }],
            result: { say: "Sería F(x) = x² + x: cada punto elige su C.", tex: String.raw`F(x) = x^2 + x` },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-cambio-variable",
    setId: "e2b-integrales",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-cv-no-inmediata",
            question: "¿Por qué no se puede integrar directamente?",
            steps: [
              { say: "Buscamos en la tabla e elevado a x, pero aquí el exponente es x², no x." },
              { say: "Observamos que delante hay un 2x, y que 2x es la derivada de x²: es la pista para hacer un cambio." },
            ],
            result: { say: "No es inmediata tal cual, pero la derivada del exponente está fuera: pide cambio de variable." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-cv-dt",
            question: "¿De dónde sale dt = 2x dx?",
            steps: [
              { say: "Derivamos t = x² respecto de x.", tex: String.raw`\frac{dt}{dx} = 2x` },
              { say: "Pasamos dx al otro lado.", tex: String.raw`dt = 2x\,dx` },
            ],
            result: { say: "Derivamos el cambio para saber qué sustituye a dx." },
          },
          {
            id: "int2-cv-como-elegir",
            question: "¿Cómo sé qué llamar t?",
            steps: [
              { say: "Buscamos una expresión de dentro cuya derivada aparezca fuera multiplicando." },
              { say: "Probamos con x²: su derivada 2x está fuera. Con eso el cambio encaja." },
            ],
            result: { say: "Llamamos t a lo de dentro cuando su derivada está fuera." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-cv-donde-2x",
            question: "¿Dónde se ha ido el 2x?",
            steps: [
              { say: "Reordenamos la integral para ver juntos 2x y dx.", tex: String.raw`\int e^{x^2} \cdot 2x\,dx` },
              { say: "Sustituimos: x² pasa a ser t y 2x dx pasa a ser dt.", tex: String.raw`\int e^{t}\,dt` },
            ],
            result: { say: "El 2x dx entero se ha convertido en dt." },
          },
          {
            id: "int2-cv-et",
            question: "¿Por qué la integral de e elevado a t es ella misma?",
            steps: [{ say: "Recordamos que la derivada de e elevado a t es e elevado a t; integrando volvemos a ella." }],
            result: { say: "La exponencial de base e es su propia derivada y su propia primitiva.", tex: String.raw`\int e^t\,dt = e^t + C` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "int2-cv-deshacer",
            question: "¿Por qué hay que deshacer el cambio?",
            steps: [
              { say: "Recordamos que el enunciado está en x: la respuesta también tiene que estarlo." },
              { say: "Sustituimos t por x².", tex: String.raw`e^{t} + C = e^{x^2} + C` },
            ],
            result: { say: "La t es solo una ayuda; al final volvemos a la variable original." },
          },
          {
            id: "int2-cv-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Derivamos con la regla de la cadena: la exponencial por la derivada del exponente.", tex: String.raw`\frac{d}{dx}\, e^{x^2} = e^{x^2} \cdot 2x` },
              { say: "Vemos que sale la función de partida." },
            ],
            result: { say: "El cambio de variable es la regla de la cadena hecha al revés." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-cv-sin-2",
            question: "¿Y si no estuviera el 2, solo x?",
            steps: [
              { say: "Hacemos el mismo cambio, pero ahora x dx es la mitad de dt.", tex: String.raw`x\,dx = \frac{dt}{2}` },
              { say: "Sacamos el un medio fuera.", tex: String.raw`\int x\,e^{x^2}\,dx = \frac{1}{2}\,e^{x^2} + C` },
            ],
            result: { say: "Un número que falte se arregla multiplicando y dividiendo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-partes",
    setId: "e2b-integrales",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-par-cuando",
            question: "¿Cómo sé que hay que hacerla por partes?",
            steps: [
              { say: "Vemos un producto de dos funciones de tipo distinto: un polinomio y una exponencial." },
              { say: "Comprobamos que el cambio de variable no sirve: la derivada de x no aparece en la otra." },
            ],
            result: { say: "Producto de un polinomio por una exponencial: es el caso típico de partes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-par-eleccion",
            question: "¿Qué pasa si elijo al revés?",
            steps: [
              { say: "Probamos u = eˣ y dv = x dx: entonces v = x²/2.", tex: String.raw`\int x\,e^x\,dx = \frac{x^2}{2}\,e^x - \int \frac{x^2}{2}\,e^x\,dx` },
              { say: "Vemos que la integral nueva tiene x², peor que la de partida." },
            ],
            result: { say: "Hay que elegir como u la que se simplifica al derivar: x pasa a ser 1." },
          },
          {
            id: "int2-par-dv",
            question: "¿Por qué v = eˣ sin + C?",
            steps: [
              { say: "Integramos dv para hallar v; nos vale cualquier primitiva, así que tomamos la más sencilla." },
              { say: "Ponemos la constante una sola vez al final.", note: "Si la pusiéramos aquí, se cancelaría más adelante." },
            ],
            result: { say: "En v basta una primitiva; la C va al final." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-par-formula",
            question: "¿De dónde sale la fórmula de partes?",
            steps: [
              { say: "Partimos de la derivada de un producto.", tex: String.raw`d(uv) = u\,dv + v\,du` },
              { say: "Integramos los dos lados.", tex: String.raw`uv = \int u\,dv + \int v\,du` },
              { say: "Despejamos la que nos interesa.", tex: String.raw`\int u\,dv = uv - \int v\,du` },
            ],
            result: { say: "Es la regla del producto de derivadas, integrada." },
          },
          {
            id: "int2-par-sustituir",
            question: "¿Cómo se sustituye cada letra?",
            steps: [
              { say: "Ponemos uv: x por eˣ.", tex: String.raw`uv = x\,e^x` },
              { say: "Ponemos v du: eˣ por dx.", tex: String.raw`\int v\,du = \int e^x\,dx` },
            ],
            result: { say: "Con u, v, du y dv del paso anterior, solo hay que colocarlas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "int2-par-factor",
            question: "¿Cómo sale eˣ(x − 1)?",
            steps: [
              { say: "Integramos lo que quedaba.", tex: String.raw`x e^x - e^x + C` },
              { say: "Sacamos factor común eˣ.", tex: String.raw`e^x (x - 1) + C` },
            ],
            result: { say: "Es lo mismo, más compacto." },
          },
          {
            id: "int2-par-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Derivamos con la regla del producto.", tex: String.raw`e^x (x - 1) + e^x \cdot 1` },
              { say: "Simplificamos.", tex: String.raw`x e^x - e^x + e^x = x e^x` },
            ],
            result: { say: "Sale x · eˣ: el resultado es correcto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-par-x2",
            question: "¿Y si fuera x² por eˣ?",
            steps: [
              { say: "Aplicamos partes con u = x²: nos queda una integral con 2x por eˣ." },
              { say: "Volvemos a aplicar partes a esa, que es casi la de este ejercicio.", tex: String.raw`\int x^2 e^x\,dx = e^x (x^2 - 2x + 2) + C` },
            ],
            result: { say: "Se hace por partes dos veces: cada vez baja un grado el polinomio." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-area-parabola",
    setId: "e2b-integrales",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-area-que-recinto",
            question: "¿Qué recinto es exactamente?",
            steps: [
              { say: "Dibujamos la parábola y = x² entre x = 0 y x = 3." },
              { say: "Tomamos la zona que queda entre la curva y el eje X, cerrada por la recta vertical x = 3." },
            ],
            result: { say: "Es la región bajo la parábola desde 0 hasta 3." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-area-por-que-integral",
            question: "¿Por qué la integral da un área?",
            steps: [
              { say: "Partimos el recinto en rectángulos muy estrechos, de base dx y altura x²." },
              { say: "Sumamos sus áreas: cuanto más estrechos, más se ajustan a la curva." },
              { say: "Llevamos esto al límite: esa suma infinita es la integral definida." },
            ],
            result: { say: "La integral definida es la suma de infinitos rectángulos finísimos bajo la curva." },
          },
          {
            id: "int2-area-positiva",
            question: "¿Por qué importa que la función sea positiva?",
            steps: [
              { say: "Vemos que si la curva va por debajo del eje, la altura es negativa y la integral sale negativa." },
              { say: "Comprobamos que aquí x² nunca es negativa: la integral da el área directamente." },
            ],
            result: { say: "Si la función fuera negativa, habría que tomar el valor absoluto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-area-barrow",
            question: "¿Qué dice la regla de Barrow?",
            steps: [
              { say: "Calculamos una primitiva de la función.", tex: String.raw`F(x) = \frac{x^3}{3}` },
              { say: "Restamos su valor en el extremo de arriba menos en el de abajo.", tex: String.raw`F(3) - F(0) = 9 - 0` },
            ],
            result: { say: "La integral definida es la primitiva evaluada arriba menos abajo.", tex: String.raw`\int_a^b f(x)\,dx = F(b) - F(a)` },
          },
          {
            id: "int2-area-sin-c",
            question: "¿Dónde está la constante C?",
            steps: [
              { say: "Ponemos C y vemos que al restar se cancela.", tex: String.raw`\left(9 + C\right) - \left(0 + C\right) = 9` },
            ],
            result: { say: "En una integral definida la C se va sola: no hace falta ponerla." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-area-razonable",
            question: "¿Es razonable que salga 9?",
            steps: [
              { say: "Comparamos con el rectángulo de base 3 y altura 9 que contiene al recinto.", tex: String.raw`3 \cdot 9 = 27` },
              { say: "Vemos que la zona bajo la parábola es un tercio de ese rectángulo.", tex: String.raw`\frac{27}{3} = 9` },
            ],
            result: { say: "Sí: es menos que el rectángulo y la cuenta encaja." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-area-dos-curvas",
    setId: "e2b-integrales",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "int2-dos-recinto",
            question: "¿Qué área encierran si no hay rectas que la limiten?",
            steps: [
              { say: "Dibujamos la recta y la parábola: se cortan en dos puntos." },
              { say: "Tomamos la zona encerrada entre los dos cortes, que ya está cerrada sin más rectas." },
            ],
            result: { say: "Los propios cortes cierran el recinto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "int2-dos-cortes",
            question: "¿Cómo se resuelve x² = x?",
            steps: [
              { say: "Pasamos todo a un lado.", tex: String.raw`x^2 - x = 0` },
              { say: "Sacamos factor común x.", tex: String.raw`x\,(x - 1) = 0` },
              { say: "Igualamos cada factor a 0.", tex: String.raw`x = 0 \qquad x = 1` },
            ],
            result: { say: "Se cortan en x = 0 y x = 1." },
          },
          {
            id: "int2-dos-no-dividir",
            question: "¿Por qué no divido entre x y ya está?",
            steps: [
              { say: "Dividimos entre x y nos queda x = 1." },
              { say: "Vemos que hemos perdido x = 0, porque no se puede dividir entre 0." },
            ],
            result: { say: "Dividir entre x pierde la solución x = 0; por eso sacamos factor común." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "int2-dos-cual-arriba",
            question: "¿Cómo sé cuál va por encima?",
            steps: [
              { say: "Damos un valor entre 0 y 1, por ejemplo x = 0,5.", tex: String.raw`x = 0{,}5 \qquad x^2 = 0{,}25` },
              { say: "Vemos que la recta da más: va por encima en todo el intervalo." },
            ],
            result: { say: "Probamos un punto intermedio y vemos qué función es mayor." },
          },
          {
            id: "int2-dos-por-que-resta",
            question: "¿Por qué se integra la resta?",
            steps: [
              { say: "Calculamos el área bajo la recta y le quitamos el área bajo la parábola." },
              { say: "Juntamos las dos integrales en una.", tex: String.raw`\int_0^1 x\,dx - \int_0^1 x^2\,dx = \int_0^1 (x - x^2)\,dx` },
            ],
            result: { say: "El área entre curvas es el área bajo la de arriba menos el área bajo la de abajo." },
          },
          {
            id: "int2-dos-al-reves",
            question: "¿Y si resto al revés?",
            steps: [{ say: "Integramos x² − x y nos sale el mismo número con signo menos.", tex: String.raw`-\frac{1}{6}` }],
            result: { say: "Saldría negativo; el área es su valor absoluto, 1/6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "int2-dos-cuenta",
            question: "¿Cómo sale 1/6?",
            steps: [
              { say: "Sustituimos x = 1 en la primitiva.", tex: String.raw`\frac{1}{2} - \frac{1}{3}` },
              { say: "Ponemos denominador común 6.", tex: String.raw`\frac{3}{6} - \frac{2}{6} = \frac{1}{6}` },
              { say: "Sustituimos x = 0: todo da 0, no restamos nada." },
            ],
            result: { say: "Un medio menos un tercio es un sexto.", tex: String.raw`A = \frac{1}{6}\ \text{u}^2` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "int2-dos-unidades",
            question: "¿Qué significa u²?",
            steps: [{ say: "Escribimos u² para indicar unidades cuadradas: las del dibujo, sin centímetros ni metros concretos." }],
            result: { say: "Son unidades de área." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-barrow",
    setId: "e2b-integrales",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "inb2-barrow-1a",
            question: "¿Y la constante?",
            steps: [
              { say: "Comprobamos que la C se suma arriba y se resta abajo: se anula." },
            ],
            result: { say: "No hace falta." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "inb2-barrow-2a",
            question: "¿Qué significa 4?",
            steps: [
              { say: "Interpretamos: es el área con signo entre la curva y el eje de 0 a 2." },
            ],
            result: { say: "Área neta." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-cadena",
    setId: "e2b-integrales",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "inb2-cadena-1a",
            question: "¿Por qué fijarme en 2x?",
            steps: [
              { say: "Buscamos si junto a la función compuesta está la derivada de lo de dentro." },
            ],
            result: { say: "Integral inmediata." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "inb2-cadena-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Derivamos e elevado a x²: sale 2x por e elevado a x²." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-racional",
    setId: "e2b-integrales",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "inb2-racional-1a",
            question: "¿Por qué descomponer?",
            steps: [
              { say: "Partimos la fracción en trozos que sabemos integrar." },
            ],
            result: { say: "Raíces reales simples." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "inb2-racional-2a",
            question: "¿Cómo salen A y B?",
            steps: [
              { say: "Sustituimos x = 1: 1 = 2A; y x = −1: 1 = −2B." },
            ],
            result: { say: "1/2 y −1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "inb2-racional-3a",
            question: "¿Por qué logaritmo?",
            steps: [
              { say: "Recordamos que la integral de 1/(x − a) es ln|x − a|." },
            ],
            result: { say: "Se pueden juntar en un cociente." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-integrales-revolucion",
    setId: "e2b-integrales",
    index: 9,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "inb2-revolucion-1a",
            question: "¿Por qué pi y al cuadrado?",
            steps: [
              { say: "Calculamos el área de cada corte: pi por radio al cuadrado, y el radio es la altura de la curva." },
            ],
            result: { say: "pi por y al cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "inb2-revolucion-2a",
            question: "¿Qué forma tiene?",
            steps: [
              { say: "Imaginamos la curva girando: sale un paraboloide, como una copa." },
            ],
            result: { say: "Volumen 8 pi." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "inb2-revolucion-3a",
            question: "¿Cómo sale 8?",
            steps: [
              { say: "Sustituimos 4: 16/2 = 8." },
            ],
            result: { say: "8 pi." },
          },
        ],
      },
    ],
  },
];
