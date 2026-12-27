import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Problemas métricos: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-metrica` (`src/components/lesson/notebook/ejercicios/bach2/MetricaEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_METRICA: ExerciseDoubts[] = [
  // 1 · Distancia de P(1, 2, 3) a 2x − y + 2z − 3 = 0 → 1.
  {
    id: "e2b-metrica-punto-plano",
    setId: "e2b-metrica",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met-pp-cual",
            question: "¿Qué distancia, si el plano tiene infinitos puntos?",
            steps: [
              { say: "Tomamos la más corta: la del segmento perpendicular al plano." },
              { say: "Notamos que cualquier otro segmento es la hipotenusa de un triángulo rectángulo, y es más largo." },
            ],
            result: { say: "La distancia a un plano se mide en perpendicular." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met-pp-letras",
            question: "¿Qué es cada letra de la fórmula?",
            steps: [
              { say: "Leemos A, B, C y D del plano.", tex: String.raw`A = 2 \qquad B = -1 \qquad C = 2 \qquad D = -3` },
              { say: "Tomamos las coordenadas del punto.", tex: String.raw`x_0 = 1 \qquad y_0 = 2 \qquad z_0 = 3` },
            ],
            result: { say: "Coeficientes del plano y coordenadas del punto." },
          },
          {
            id: "met-pp-por-que",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Tomamos un punto Q del plano y el vector de Q a P." },
              { say: "Proyectamos ese vector sobre el normal: esa proyección es justo la distancia.", tex: String.raw`d = \frac{|\overrightarrow{QP} \cdot \vec n|}{|\vec n|}` },
              { say: "Desarrollamos el producto escalar y nos aparece arriba la ecuación del plano evaluada en P." },
            ],
            result: { say: "Es la proyección sobre el vector normal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-pp-numerador",
            question: "¿Cómo sale 2 − 2 + 6 − 3?",
            steps: [
              { say: "Sustituimos el punto.", tex: String.raw`2 \cdot 1 + (-1) \cdot 2 + 2 \cdot 3 - 3` },
              { say: "Operamos.", tex: String.raw`2 - 2 + 6 - 3 = 3` },
            ],
            result: { say: "El numerador vale 3." },
          },
          {
            id: "met-pp-denominador",
            question: "¿Qué es la raíz de abajo?",
            steps: [
              { say: "Calculamos el módulo del normal (2, −1, 2).", tex: String.raw`\sqrt{4 + 1 + 4} = \sqrt{9} = 3` },
            ],
            result: { say: "Es el módulo del vector normal." },
          },
          {
            id: "met-pp-cero",
            question: "¿Y si el numerador diera 0?",
            steps: [
              { say: "Leemos que el punto cumple la ecuación del plano: está dentro de él." },
            ],
            result: { say: "Distancia 0: el punto está en el plano." },
          },
        ],
      },
    ],
  },

  // 2 · Ángulo entre x + y = 0 e y + z = 0 → 60°.
  {
    id: "e2b-metrica-angulo-planos",
    setId: "e2b-metrica",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "met-ap-normales",
            question: "¿Cómo se leen los normales si falta una letra?",
            steps: [
              { say: "Escribimos la letra que falta con coeficiente 0.", tex: String.raw`x + y + 0z = 0 \qquad 0x + y + z = 0` },
              { say: "Leemos los coeficientes.", tex: String.raw`\vec n_1 = (1,\ 1,\ 0) \qquad \vec n_2 = (0,\ 1,\ 1)` },
            ],
            result: { say: "Lo que no aparece tiene coeficiente 0." },
          },
          {
            id: "met-ap-por-que-normales",
            question: "¿Por qué el ángulo de los planos es el de sus normales?",
            steps: [
              { say: "Miramos los dos planos de canto: se ven como dos rectas que se cortan." },
              { say: "Giramos cada plano 90° y obtenemos su normal: el ángulo entre ellos no cambia." },
            ],
            result: { say: "Girar los dos lo mismo conserva el ángulo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-ap-cuenta",
            question: "¿Cómo sale 1/2?",
            steps: [
              { say: "Calculamos el producto escalar.", tex: String.raw`1 \cdot 0 + 1 \cdot 1 + 0 \cdot 1 = 1` },
              { say: "Calculamos los módulos.", tex: String.raw`|\vec n_1| = |\vec n_2| = \sqrt{2}` },
              { say: "Dividimos.", tex: String.raw`\frac{1}{\sqrt{2} \cdot \sqrt{2}} = \frac{1}{2}` },
            ],
            result: { say: "El coseno vale 1/2." },
          },
          {
            id: "met-ap-absoluto",
            question: "¿Para qué el valor absoluto?",
            steps: [
              { say: "Notamos que dos planos forman dos ángulos, α y 180° − α." },
              { say: "Nos quedamos con el agudo: el valor absoluto hace el coseno positivo." },
            ],
            result: { say: "El ángulo entre planos se da siempre entre 0° y 90°." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met-ap-60",
            question: "¿Cómo sé que es 60°?",
            steps: [
              { say: "Recordamos el coseno de 60°, ángulo notable.", tex: String.raw`\cos 60^{\circ} = \frac{1}{2}` },
            ],
            result: { say: "Coseno 1/2 es 60°." },
          },
        ],
      },
    ],
  },

  // 3 · Ángulo entre la recta de vector (1, 0, 1) y z = 0 → 45°.
  {
    id: "e2b-metrica-recta-plano",
    setId: "e2b-metrica",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "met-rpl-normal-z",
            question: "¿Por qué el normal de z = 0 es (0, 0, 1)?",
            steps: [
              { say: "Escribimos el plano completo.", tex: String.raw`0x + 0y + 1z = 0` },
              { say: "Leemos los coeficientes: apunta hacia arriba, perpendicular al suelo." },
            ],
            result: { say: "z = 0 es el suelo y su normal es el eje Z." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-rpl-seno",
            question: "¿Por qué seno y no coseno?",
            steps: [
              { say: "Calculamos con la fórmula del coseno el ángulo entre la recta y el normal." },
              { say: "Vemos que, si el ángulo con el plano es α, el ángulo con el normal es lo que falta hasta 90°.", tex: String.raw`90^{\circ} - \alpha` },
              { say: "Usamos que el coseno de un ángulo es el seno de su complementario.", tex: String.raw`\cos(90^{\circ} - \alpha) = \operatorname{sen}\alpha` },
            ],
            result: { say: "La fórmula calcula el ángulo con el normal; el seno nos da directamente el del plano." },
          },
          {
            id: "met-rpl-cuenta",
            question: "¿Cómo sale 1 entre raíz de 2?",
            steps: [
              { say: "Calculamos el producto escalar.", tex: String.raw`(1,\ 0,\ 1) \cdot (0,\ 0,\ 1) = 1` },
              { say: "Calculamos los módulos.", tex: String.raw`|\vec v| = \sqrt{2} \qquad |\vec n| = 1` },
            ],
            result: { say: "Nos queda 1 entre raíz de 2.", tex: String.raw`\operatorname{sen}\alpha = \frac{1}{\sqrt{2}}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met-rpl-45",
            question: "¿Por qué 1/√2 es el seno de 45°?",
            steps: [
              { say: "Racionalizamos.", tex: String.raw`\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}` },
              { say: "Reconocemos el seno de 45°.", tex: String.raw`\operatorname{sen} 45^{\circ} = \frac{\sqrt{2}}{2}` },
            ],
            result: { say: "Es el valor notable de 45°." },
          },
          {
            id: "met-rpl-dibujo",
            question: "¿Se puede ver sin cuentas?",
            steps: [
              { say: "Vemos que el vector avanza 1 en x y sube 1 en z: es la diagonal de un cuadrado." },
              { say: "Notamos que la diagonal de un cuadrado forma 45° con el lado." },
            ],
            result: { say: "Sí: sube lo mismo que avanza, así que forma 45° con el suelo." },
          },
        ],
      },
    ],
  },

  // 4 · Proyección de P(2, 2, 2) sobre x + y + z = 3 → Q(1, 1, 1).
  {
    id: "e2b-metrica-proyeccion",
    setId: "e2b-metrica",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "met-proy-que-es",
            question: "¿Qué es la proyección ortogonal?",
            steps: [
              { say: "Dejamos caer el punto hasta el plano en perpendicular, como la sombra con luz justo encima." },
              { say: "Llamamos proyección al punto donde llega." },
            ],
            result: { say: "Es el punto del plano más cercano a P." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "met-proy-recta",
            question: "¿Por qué la recta usa el vector normal?",
            steps: [
              { say: "Queremos bajar en perpendicular al plano, y esa dirección es la del normal (1, 1, 1)." },
              { say: "Escribimos la recta por P con ese vector.", tex: String.raw`(2,\ 2,\ 2) + t\,(1,\ 1,\ 1) = (2 + t,\ 2 + t,\ 2 + t)` },
            ],
            result: { say: "La recta perpendicular al plano lleva su normal como dirección." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-proy-6-3t",
            question: "¿De dónde sale 6 + 3t?",
            steps: [
              { say: "Sustituimos el punto genérico en el plano.", tex: String.raw`(2 + t) + (2 + t) + (2 + t) = 3` },
              { say: "Juntamos los números y las t.", tex: String.raw`6 + 3t = 3` },
            ],
            result: { say: "Es el plano evaluado en el punto de la recta." },
          },
          {
            id: "met-proy-t-negativo",
            question: "¿Qué significa que t sea negativo?",
            steps: [
              { say: "Vemos que nos movemos en sentido contrario al normal." },
              { say: "Comprobamos que P está «por encima» del plano: 2 + 2 + 2 = 6, mayor que 3. Para llegar bajamos." },
            ],
            result: { say: "t = −1: bajamos una vez el vector normal." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met-proy-q",
            question: "¿Cómo sale Q = (1, 1, 1)?",
            steps: [
              { say: "Sustituimos t = −1 en la recta.", tex: String.raw`(2 - 1,\ 2 - 1,\ 2 - 1) = (1,\ 1,\ 1)` },
              { say: "Comprobamos que está en el plano.", tex: String.raw`1 + 1 + 1 = 3` },
            ],
            result: { say: "Q(1, 1, 1) está en el plano y en la recta perpendicular." },
          },
          {
            id: "met-proy-distancia",
            question: "¿Me sirve para calcular la distancia de P al plano?",
            steps: [
              { say: "Calculamos la longitud del segmento PQ.", tex: String.raw`|(1,\ 1,\ 1)| = \sqrt{3}` },
              { say: "Lo comparamos con la fórmula.", tex: String.raw`\frac{|2 + 2 + 2 - 3|}{\sqrt{3}} = \frac{3}{\sqrt{3}} = \sqrt{3}` },
            ],
            result: { say: "Sí: la distancia de P al plano es la de P a su proyección." },
          },
        ],
      },
    ],
  },

  // 5 · Simétrico de P(2, 2, 2) respecto de x + y + z = 3 → (0, 0, 0).
  {
    id: "e2b-metrica-simetrico",
    setId: "e2b-metrica",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "met-sim-medio",
            question: "¿Por qué la proyección es el punto medio?",
            steps: [
              { say: "Pensamos en el plano como un espejo: el simétrico está detrás, a la misma distancia." },
              { say: "Bajamos de P a Q y seguimos lo mismo al otro lado: Q queda justo en medio." },
            ],
            result: { say: "El simétrico está a la misma distancia del plano, al otro lado: Q es el punto medio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-sim-despejar",
            question: "¿De dónde sale P' = 2Q − P?",
            steps: [
              { say: "Escribimos la fórmula del punto medio.", tex: String.raw`Q = \frac{P + P'}{2}` },
              { say: "Multiplicamos por 2.", tex: String.raw`2Q = P + P'` },
              { say: "Restamos P.", tex: String.raw`P' = 2Q - P` },
            ],
            result: { say: "Despejamos P' de la fórmula del punto medio." },
          },
          {
            id: "met-sim-otra-forma",
            question: "¿Se puede hacer con el parámetro t?",
            steps: [
              { say: "Recordamos que llegamos a Q con t = −1." },
              { say: "Damos el doble, t = −2, para pasar al otro lado.", tex: String.raw`(2 - 2,\ 2 - 2,\ 2 - 2) = (0,\ 0,\ 0)` },
            ],
            result: { say: "Sí: el doble de t da el simétrico." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "met-sim-comprobar",
            question: "¿Cómo compruebo que el origen es el simétrico?",
            steps: [
              { say: "Calculamos el punto medio de P y el origen.", tex: String.raw`\left(\frac{2 + 0}{2},\ \frac{2 + 0}{2},\ \frac{2 + 0}{2}\right) = (1,\ 1,\ 1)` },
              { say: "Vemos que es Q, y que el vector PP' es (−2, −2, −2), paralelo al normal." },
            ],
            result: { say: "Punto medio en el plano y segmento perpendicular: es el simétrico." },
          },
        ],
      },
    ],
  },

  // 6 · Distancia de P(1, 1, 0) al eje Z → √2.
  {
    id: "e2b-metrica-punto-recta",
    setId: "e2b-metrica",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "met-pr-eje-z",
            question: "¿Por qué el eje Z es el origen con vector (0, 0, 1)?",
            steps: [
              { say: "Vemos que el eje Z pasa por el origen y va hacia arriba." },
              { say: "Tomamos el origen como punto y el vector vertical como dirección." },
            ],
            result: { say: "Un punto y un vector bastan para dar la recta." },
          },
          {
            id: "met-pr-ap",
            question: "¿Para qué el vector AP?",
            steps: [
              { say: "Lo usamos como lado del paralelogramo, junto con el vector de la recta.", tex: String.raw`\overrightarrow{AP} = (1,\ 1,\ 0) - (0,\ 0,\ 0)` },
            ],
            result: { say: "AP une la recta con el punto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "met-pr-formula",
            question: "¿Por qué área entre base es la distancia?",
            steps: [
              { say: "Formamos un paralelogramo con AP y el vector de la recta." },
              { say: "Tomamos como base el vector de la recta: la altura es la distancia de P a la recta." },
              { say: "Despejamos la altura: área entre base.", tex: String.raw`d = \frac{|\overrightarrow{AP} \times \vec v|}{|\vec v|}` },
            ],
            result: { say: "La distancia es la altura del paralelogramo." },
          },
          {
            id: "met-pr-vectorial",
            question: "¿Cómo sale (1, −1, 0)?",
            steps: [
              { say: "Calculamos la componente de i.", tex: String.raw`1 \cdot 1 - 0 \cdot 0 = 1` },
              { say: "Calculamos la de j, con signo cambiado.", tex: String.raw`-(1 \cdot 1 - 0 \cdot 0) = -1` },
              { say: "Calculamos la de k.", tex: String.raw`1 \cdot 0 - 1 \cdot 0 = 0` },
            ],
            result: { say: "El producto vectorial es (1, −1, 0), de módulo raíz de 2." },
          },
          {
            id: "met-pr-atajo",
            question: "¿Hay una forma más rápida?",
            steps: [
              { say: "Usamos que la distancia al eje Z solo depende de x e y: es la distancia de (1, 1) al origen en el suelo." },
              { say: "Aplicamos Pitágoras.", tex: String.raw`\sqrt{1^2 + 1^2} = \sqrt{2}` },
            ],
            result: { say: "Sí: con los ejes, basta Pitágoras en las otras dos coordenadas." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-metrica-planos-paralelos",
    setId: "e2b-metrica",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "meb2-planos-paralelos-1a",
            question: "¿Por qué paralelos?",
            steps: [
              { say: "Comparamos los coeficientes de x, y, z: son los mismos." },
            ],
            result: { say: "Mismo normal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "meb2-planos-paralelos-2a",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Tomamos un punto de un plano, como (0, −1, 0) del primero, y calculamos su distancia al segundo: |1 − 10| / 3." },
            ],
            result: { say: "3." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-metrica-angulo-rectas",
    setId: "e2b-metrica",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "meb2-angulo-rectas-1a",
            question: "¿Por qué valor absoluto?",
            steps: [
              { say: "Tomamos el ángulo agudo: entre dos rectas no hay sentido, solo dirección." },
            ],
            result: { say: "1/2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "meb2-angulo-rectas-2a",
            question: "¿Y si se cruzan?",
            steps: [
              { say: "Medimos igual el ángulo de sus direcciones aunque no se toquen." },
            ],
            result: { say: "60°." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-metrica-se-cruzan",
    setId: "e2b-metrica",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "meb2-se-cruzan-1a",
            question: "¿Para qué PQ?",
            steps: [
              { say: "Unimos un punto de cada recta: su proyección sobre la perpendicular común es la distancia." },
            ],
            result: { say: "(0, 1, 2)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "meb2-se-cruzan-2a",
            question: "¿Por qué el producto vectorial?",
            steps: [
              { say: "Buscamos una dirección perpendicular a las dos rectas a la vez." },
            ],
            result: { say: "(0, −1, 1)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "meb2-se-cruzan-3a",
            question: "¿Cómo sale el 1?",
            steps: [
              { say: "Calculamos 0 · 0 + 1 · (−1) + 2 · 1 = 1." },
            ],
            result: { say: "1 entre raíz de 2." },
          },
        ],
      },
    ],
  },
];
