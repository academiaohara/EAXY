import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 7. Secuenciación de tareas: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_7: TestDoubts = {
  "p6-notacion": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-notacion-permutacion",
          "¿Qué cambia si además es de permutación?",
          [
            { say: "En un flow shop cualquiera, una máquina podría atender a los trabajos en otro orden que la anterior." },
            { say: "Si es de permutación, todas las máquinas usan el mismo orden: basta con decidir una sola secuencia." },
          ],
          "De permutación significa que una sola secuencia sirve para todas las máquinas.",
        ),
      ],
    },
  ],
  "p6-tardanza": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-tardanza-por-que-cero",
          "¿Por qué no se deja la tardanza negativa?",
          [
            { say: "Si se dejara negativa, el adelanto de un trabajo compensaría el retraso de otro al sumar." },
            { say: "Pero entregar pronto a un cliente no arregla haber entregado tarde a otro.", tex: r`T_i = \max(0;\ L_i)` },
          ],
          "La tardanza solo cuenta lo que se pasa de la fecha, para que los adelantos no tapen los retrasos.",
        ),
      ],
    },
  ],
  "p6-spt": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-spt-cuenta",
          "¿Cómo se ve que el primero pesa más en la suma?",
          [
            { say: "El primer trabajo está dentro del fin de todos los demás; el segundo, de todos menos el primero, y así:", tex: r`\sum C_i = n\,t_{[1]} + (n - 1)\,t_{[2]} + \text{…} + t_{[n]}` },
            { say: "El tiempo del primero se cuenta n veces y el del último, una. Conviene que el que se cuenta más sea el más corto." },
          ],
          "Por eso, ordenando de más corto a más largo la suma de fines es la menor posible.",
        ),
      ],
    },
  ],
  "p6-makespan-una": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-makespan-cuando-cambia",
          "¿Cuándo sí cambia el makespan en una máquina?",
          [
            { say: "Si los trabajos llegan en instantes distintos, la máquina puede tener que esperar, y la espera depende del orden." },
            { say: "Si hay tiempos de preparación que dependen de la pareja, también: el makespan suma las preparaciones usadas.", tex: r`C_{\max} = \sum t_i + \sum s` },
          ],
          "Con llegadas o con preparaciones el orden sí cambia el makespan.",
        ),
      ],
    },
  ],
  "p6-wspt": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-wspt-ejemplo",
          "¿Por qué un trabajo largo puede ir primero?",
          [
            { say: "Si pesa mucho, cada hora que espera cuesta mucho. Un trabajo de 6 horas con peso 3 tiene cociente 2.", tex: r`\tfrac{6}{3} = 2` },
            { say: "Otro de 4 horas con peso 1 tiene cociente 4: va detrás, aunque sea más corto.", tex: r`\tfrac{4}{1} = 4` },
          ],
          "Lo que cuenta es el tiempo por unidad de peso, no el tiempo solo.",
        ),
      ],
    },
  ],
  "p6-edd": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-edd-retrasados",
          "¿Cómo puede haber menos retrasados que con EDD?",
          [
            { say: "EDD reparte el retraso entre varios trabajos para que ninguno se retrase mucho." },
            { say: "Si se manda al final un trabajo largo, ese llega muy tarde, pero los demás se adelantan y pueden llegar a tiempo." },
          ],
          "Sacrificar uno largo puede salvar a varios: por eso Moore-Hodgson deja menos retrasados.",
        ),
      ],
    },
  ],
  "p6-moore": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-moore-donde",
          "¿Dónde van los trabajos que se sacan?",
          [
            { say: "Al final de la secuencia: ya llegan tarde, así que da igual cuánto." },
            { say: "Entre ellos el orden no cambia el número de retrasados; si hay otro objetivo, se ordenan con su regla." },
          ],
          "Los sacados van al final, en cualquier orden.",
        ),
      ],
    },
  ],
  "p6-rc": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-rc-comparar",
          "¿Qué añade el ratio crítico al ROT?",
          [
            { say: "El ROT solo dice cuántos días aguanta el stock." },
            { say: "Un producto con 4 días de stock que tarda 2 en fabricarse va más holgado que otro con 4 días que tarda 4.", tex: r`\tfrac{4}{2} = 2;\quad \tfrac{4}{4} = 1` },
          ],
          "El ratio crítico compara lo que aguanta con lo que se tarda en reponer.",
        ),
      ],
    },
  ],
  "p6-rc-menor": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-rc-uno",
          "¿Y si vale justo 1?",
          [
            { say: "Entonces el tiempo que queda es igual al que se tarda en hacerlo.", tex: r`d - \text{hoy} = t` },
            { say: "Si se empieza ya y no hay esperas, acaba justo en la fecha: no hay margen." },
          ],
          "Un ratio de 1 es el límite: llega justo si se empieza en ese momento.",
        ),
      ],
    },
  ],
  "p6-kauffman": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-kauffman-empates",
          "¿Qué se hace si hay empate al elegir el siguiente?",
          [
            { say: "Se siguen las dos ramas: cada una da una secuencia distinta." },
            { say: "Al final se comparan todas las secuencias obtenidas y se queda la de menor preparación total." },
          ],
          "Con empates se prueban todas las ramas.",
        ),
      ],
    },
  ],
  "p6-johnson": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-johnson-idea",
          "¿Por qué los de tiempo corto en M₁ van delante?",
          [
            { say: "Al principio M₂ está parada hasta que M₁ acaba el primer trabajo." },
            { say: "Si ese primer trabajo es corto en M₁, M₂ empieza enseguida y no pierde tiempo." },
          ],
          "Así M₂ empieza a trabajar cuanto antes.",
        ),
      ],
    },
  ],
  "p6-johnson-calc": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-johnson-calc-cmax",
          "¿Cuánto vale el makespan de esa secuencia?",
          [
            { say: "En M₁ los trabajos van seguidos y acaban en 1, 4 y 8.", tex: r`J_2: 0 \to 1;\ J_3: 1 \to 4;\ J_1: 4 \to 8` },
            { say: "En M₂ cada uno empieza cuando acaba en M₁ y M₂ está libre.", tex: r`J_2: 1 \to 6;\ J_3: 6 \to 12;\ J_1: 12 \to 14` },
          ],
          { say: "El último acaba en M₂ en el instante 14:", tex: r`C_{\max} = 14` },
        ),
      ],
    },
  ],
  "p6-dominada": [
    {
      at: 1,
      doubts: [
        duda(
          "p6-dominada-ejemplo",
          "¿Cómo se comprueba con números?",
          [
            { say: "Se busca el mayor tiempo de M₂ y los menores de M₁ y de M₃." },
            { say: "Si M₂ tarda como mucho 3 y M₁ tarda como poco 4, la condición se cumple.", tex: r`\max t_{i2} = 3 \le \min t_{i1} = 4` },
          ],
          "Basta con que se cumpla frente a M₁ o frente a M₃.",
        ),
      ],
    },
  ],
  "p6-cds": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-cds-elegir",
          "¿Cómo se elige entre las candidatas?",
          [
            { say: "Cada secuencia se programa en el taller real, con todas sus máquinas." },
            { say: "Se calcula su makespan y se queda la menor. El makespan de las ficticias no sirve para comparar." },
          ],
          "Se elige la candidata con menor makespan en el taller real.",
        ),
      ],
    },
  ],
  "p6-neh": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-neh-insertar",
          "¿Cómo se inserta cada trabajo?",
          [
            { say: "Se prueba en todas las posiciones de la secuencia parcial: al principio, entre cada pareja y al final." },
            { say: "Se calcula el makespan de cada prueba y se deja donde sale menor." },
          ],
          "Cada trabajo se queda en la posición que da menor makespan.",
        ),
      ],
    },
  ],
  "p6-jackson": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-jackson-m2",
          "¿Y en qué orden atiende M₂?",
          [
            { say: "Al revés que M₁: primero los que empiezan en M₂ y luego pasan a M₁." },
            { say: "Después, los que solo usan M₂, y al final los que vienen de M₁.", tex: r`J^{21} \to J^{2} \to J^{12}` },
          ],
          "M₂ hace primero los que van de M₂ a M₁, después los que solo usan M₂ y al final los que van de M₁ a M₂.",
        ),
      ],
    },
  ],
  "p6-indice": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-indice-significado",
          "¿Qué significa un índice de 1,25?",
          [
            { say: "Que hacer el trabajo en esa máquina cuesta un 25 % más que en la más barata." },
            { say: "Por eso, cuando hay que mover trabajos, se mueve el de menor índice: es el que menos encarece." },
          ],
          "El índice mide cuánto encarece mandar el trabajo a esa máquina.",
        ),
      ],
    },
  ],
  "p6-indice-optimo": [
    {
      at: 2,
      doubts: [
        duda(
          "p6-indice-modelo",
          "¿Cómo se sabe si la carga es la más barata?",
          [
            { say: "Se plantea el modelo de asignación: una variable binaria por trabajo y máquina.", tex: r`\min \sum c_{ij} x_{ij}` },
            { say: "Con las restricciones de un trabajo por máquina y de horas de cada máquina, el solver da el coste mínimo." },
          ],
          "Solo el modelo de asignación garantiza la carga más barata.",
        ),
      ],
    },
  ],
};
