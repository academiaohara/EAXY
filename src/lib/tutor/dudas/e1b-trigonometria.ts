import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Trigonometría: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-trigonometria` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_TRIGONOMETRIA: ExerciseDoubts[] = [
  // 1 · Grados y radianes: 150° = 5π/6 rad y 3π/4 rad = 135°.
  {
    id: "e1b-trigonometria-radianes",
    setId: "e1b-trigonometria",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig-rad-que-es",
            question: "¿Qué es un radián?",
            steps: [
              { say: "Tomamos una circunferencia y llevamos sobre ella un arco tan largo como el radio." },
              { say: "Llamamos radián al ángulo que abarca ese arco." },
              {
                say: "Contamos cuántos radios caben en la vuelta entera: la longitud es 2πr, así que caben 2π.",
                tex: String.raw`\frac{2\pi r}{r} = 2\pi`,
                note: "Un radián son unos 57°: algo menos que un sexto de vuelta.",
              },
            ],
            result: { say: "Un radián es el ángulo cuyo arco mide lo mismo que el radio; la vuelta tiene 2π.", tex: String.raw`360^{\circ} = 2\pi\ \text{rad}` },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig-rad-180-pi",
            question: "¿Por qué 180° son π radianes?",
            steps: [
              { say: "Partimos de la vuelta entera: 360° son 2π radianes.", tex: String.raw`360^{\circ} = 2\pi\ \text{rad}` },
              { say: "Dividimos entre 2 los dos lados.", tex: String.raw`180^{\circ} = \pi\ \text{rad}` },
            ],
            result: { say: "Media vuelta son 180° o π radianes; es la equivalencia más cómoda de recordar." },
          },
          {
            id: "trig-rad-pi-314",
            question: "¿Entonces π radianes no son 3,14 grados?",
            steps: [
              { say: "Separamos el número de la unidad: π vale unos 3,14, pero aquí cuenta radianes, no grados." },
              { say: "Lo comparamos con distancias: 3,14 km no son 3,14 m; la unidad cambia la cantidad." },
            ],
            result: { say: "π radianes son unos 3,14 radianes, que equivalen a 180°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-rad-factor",
            question: "¿Por qué multiplicamos por π/180°?",
            steps: [
              { say: "Usamos que π rad y 180° son lo mismo, así que su cociente vale 1.", tex: String.raw`\frac{\pi\ \text{rad}}{180^{\circ}} = 1` },
              { say: "Multiplicamos por 1: no cambiamos el ángulo, solo la unidad; los grados se van.", tex: String.raw`150^{\circ} \cdot \frac{\pi}{180^{\circ}}` },
            ],
            result: { say: "Es un factor de conversión: vale 1 y cambia grados por radianes." },
          },
          {
            id: "trig-rad-simplificar",
            question: "¿Cómo sale 5π/6?",
            steps: [
              { say: "Nos queda la fracción 150/180 multiplicando a π.", tex: String.raw`\frac{150\pi}{180}` },
              { say: "Simplificamos dividiendo entre 30 arriba y abajo.", tex: String.raw`\frac{150 : 30}{180 : 30} = \frac{5}{6}` },
            ],
            result: { say: "150/180 se simplifica a 5/6.", tex: String.raw`150^{\circ} = \frac{5\pi}{6}\ \text{rad}` },
          },
          {
            id: "trig-rad-regla-tres",
            question: "¿Puedo hacerlo con una regla de tres?",
            steps: [
              { say: "Planteamos: si 180° son π rad, 150° son x rad.", tex: String.raw`\frac{180}{\pi} = \frac{150}{x}` },
              { say: "Despejamos x y nos sale lo mismo.", tex: String.raw`x = \frac{150\pi}{180} = \frac{5\pi}{6}` },
            ],
            result: { say: "Sí: es exactamente la misma cuenta, escrita de otra forma." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-rad-al-reves",
            question: "¿Por qué ahora el factor va al revés?",
            steps: [
              { say: "Queremos que se vayan los radianes y aparezcan los grados." },
              { say: "Ponemos π abajo para que se simplifique con el π del ángulo.", tex: String.raw`\frac{3\pi}{4} \cdot \frac{180^{\circ}}{\pi} = \frac{3 \cdot 180^{\circ}}{4}` },
              { say: "Operamos.", tex: String.raw`\frac{540^{\circ}}{4} = 135^{\circ}` },
            ],
            result: { say: "Se pone abajo la unidad que queremos quitar." },
          },
          {
            id: "trig-rad-truco-pi",
            question: "¿Hay un atajo para pasar a grados?",
            steps: [
              { say: "Sustituimos π por 180° directamente, porque son el mismo ángulo.", tex: String.raw`\frac{3\pi}{4} \to \frac{3 \cdot 180^{\circ}}{4} = 135^{\circ}` },
            ],
            result: { say: "Sí: cuando el ángulo lleva π, cambiamos π por 180° y operamos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-rad-comprobar",
            question: "¿Cómo sé si tiene sentido el resultado?",
            steps: [
              { say: "Vemos que 150° es algo menos de media vuelta, y 5π/6 es algo menos que π." },
              { say: "Vemos que 135° está entre 90° y 180°, y 3π/4 está entre π/2 y π." },
            ],
            result: { say: "Las dos conversiones caen donde esperábamos." },
          },
        ],
      },
    ],
  },

  // 2 · Reducir al primer cuadrante: sen 150° = 1/2 y cos 210° = −√3/2.
  {
    id: "e1b-trigonometria-reducir",
    setId: "e1b-trigonometria",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig-red-que-es",
            question: "¿Qué quiere decir reducir al primer cuadrante?",
            steps: [
              { say: "Buscamos un ángulo entre 0° y 90° con el mismo seno o coseno, salvo quizá el signo." },
              { say: "Usamos los valores que ya conocemos de 30°, 45° y 60°." },
            ],
            result: { say: "Es traducir un ángulo grande a uno conocido del primer cuadrante." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig-red-suplementario",
            question: "¿Por qué sen 150° es igual que sen 30°?",
            steps: [
              { say: "Dibujamos 30° y 150° en la circunferencia goniométrica." },
              {
                say: "Vemos que son simétricos respecto del eje vertical: están a la misma altura.",
                note: "El seno es la altura del punto en la circunferencia de radio 1.",
              },
              { say: "Concluimos que tienen el mismo seno.", tex: String.raw`\operatorname{sen}(180^{\circ} - \alpha) = \operatorname{sen}\alpha` },
            ],
            result: { say: "Los ángulos suplementarios tienen el mismo seno." },
          },
          {
            id: "trig-red-sen30",
            question: "¿Por qué sen 30° es 1/2?",
            steps: [
              { say: "Partimos un triángulo equilátero de lado 1 por la mitad: nos quedan ángulos de 30°, 60° y 90°." },
              { say: "Vemos que el lado opuesto a 30° es la mitad de la base: 1/2." },
              { say: "Dividimos entre la hipotenusa, que mide 1.", tex: String.raw`\operatorname{sen} 30^{\circ} = \frac{1/2}{1} = \frac{1}{2}` },
            ],
            result: { say: "Sale de medio triángulo equilátero.", tex: String.raw`\operatorname{sen} 30^{\circ} = \frac{1}{2}` },
          },
          {
            id: "trig-red-coseno-150",
            question: "¿Y el coseno de 150° también es igual al de 30°?",
            steps: [
              { say: "Miramos el dibujo: 150° está a la izquierda, 30° a la derecha." },
              { say: "Concluimos que tienen el coseno con signo opuesto.", tex: String.raw`\cos 150^{\circ} = -\cos 30^{\circ}` },
            ],
            result: { say: "No: el seno se mantiene, pero el coseno cambia de signo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-red-180-mas",
            question: "¿Por qué escribimos 210° como 180° + 30°?",
            steps: [
              { say: "Vemos que 210° se pasa de media vuelta: está en el tercer cuadrante." },
              { say: "Restamos 180° para ver cuánto se pasa.", tex: String.raw`210^{\circ} - 180^{\circ} = 30^{\circ}` },
            ],
            result: { say: "Es media vuelta más 30°: el punto opuesto al de 30°." },
          },
          {
            id: "trig-red-signo",
            question: "¿Por qué el coseno es negativo en el tercer cuadrante?",
            steps: [
              { say: "Recordamos que el coseno es la coordenada x del punto en la circunferencia." },
              { say: "Vemos que en el tercer cuadrante el punto está a la izquierda del origen: x negativa." },
              { say: "Nos ayuda recordar los signos del coseno por cuadrantes.", tex: String.raw`\text{I}: + \quad \text{II}: - \quad \text{III}: - \quad \text{IV}: +` },
            ],
            result: { say: "En el tercer cuadrante el coseno es negativo (y el seno también)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-red-cos30",
            question: "¿Por qué cos 30° es √3/2?",
            steps: [
              { say: "Volvemos al medio triángulo equilátero de hipotenusa 1: el cateto de 30° mide 1/2." },
              { say: "Calculamos el otro cateto con Pitágoras.", tex: String.raw`\sqrt{1 - \frac{1}{4}} = \sqrt{\frac{3}{4}} = \frac{\sqrt{3}}{2}` },
              { say: "Vemos que ese es el cateto contiguo a 30°, así que es su coseno." },
            ],
            result: { say: "El coseno de 30° es la altura del triángulo equilátero de lado 1.", tex: String.raw`\cos 30^{\circ} = \frac{\sqrt{3}}{2}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-red-comprobar",
            question: "¿Cómo lo compruebo con la calculadora?",
            steps: [
              { say: "Ponemos la calculadora en grados (DEG) y calculamos.", tex: String.raw`\operatorname{sen} 150^{\circ} = 0{,}5 \qquad \cos 210^{\circ} \approx -0{,}866` },
              { say: "Comparamos con los valores exactos.", tex: String.raw`-\frac{\sqrt{3}}{2} \approx -0{,}866` },
            ],
            result: { say: "Coinciden: los valores exactos son correctos." },
          },
        ],
      },
    ],
  },

  // 3 · Seno de una suma: sen 75° = (√6 + √2)/4.
  {
    id: "e1b-trigonometria-seno-suma",
    setId: "e1b-trigonometria",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig-suma-exacta",
            question: "¿Qué significa «de forma exacta»?",
            steps: [
              { say: "Damos el valor con raíces y fracciones, sin redondear decimales." },
              { say: "Con la calculadora solo nos daría un valor aproximado.", tex: String.raw`\operatorname{sen} 75^{\circ} \approx 0{,}966` },
            ],
            result: { say: "Nos piden una expresión exacta, no un decimal redondeado." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig-suma-por-que-45-30",
            question: "¿Por qué 45° + 30° y no otra suma?",
            steps: [
              { say: "Buscamos dos ángulos de los que conozcamos el seno y el coseno: 30°, 45° o 60°." },
              { say: "Probamos parejas que sumen 75° y encontramos 45° y 30°.", tex: String.raw`45^{\circ} + 30^{\circ} = 75^{\circ}` },
              {
                say: "También nos valdría una resta, como 120° − 45°, pero la suma es más directa.",
              },
            ],
            result: { say: "Elegimos ángulos notables, cuyos senos y cosenos sabemos exactos." },
          },
          {
            id: "trig-suma-no-sumar-senos",
            question: "¿Por qué no hacemos sen 45° + sen 30°?",
            steps: [
              {
                say: "Lo probamos y vemos que sale más de 1, y un seno nunca pasa de 1.",
                tex: String.raw`\frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1{,}207`,
              },
              { say: "Concluimos que el seno no se reparte en la suma." },
            ],
            result: { say: "sen(a + b) no es sen a + sen b: por eso hace falta la fórmula." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-suma-formula",
            question: "¿Me tengo que aprender la fórmula de memoria?",
            steps: [
              { say: "Notamos que se cruzan: seno por coseno más coseno por seno.", tex: String.raw`\operatorname{sen} a \cos b + \cos a \operatorname{sen} b` },
              { say: "Comprobamos con b = 0 que tiene sentido: nos queda sen a.", tex: String.raw`\operatorname{sen} a \cdot 1 + \cos a \cdot 0 = \operatorname{sen} a` },
            ],
            result: { say: "Conviene saberla; el cruce «seno-coseno, coseno-seno» ayuda a recordarla." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-suma-sustituir",
            question: "¿Qué valor va en cada sitio?",
            steps: [
              { say: "Tomamos a = 45° y b = 30°." },
              { say: "Escribimos los valores.", tex: String.raw`\operatorname{sen} 45^{\circ} = \cos 45^{\circ} = \frac{\sqrt{2}}{2} \qquad \cos 30^{\circ} = \frac{\sqrt{3}}{2} \qquad \operatorname{sen} 30^{\circ} = \frac{1}{2}` },
              { say: "Los colocamos en la fórmula.", tex: String.raw`\frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2}` },
            ],
            result: { say: "Seno y coseno de 45° valen lo mismo, así que solo cambia el factor de 30°." },
          },
          {
            id: "trig-suma-raiz6",
            question: "¿De dónde sale √6?",
            steps: [
              { say: "Multiplicamos las raíces juntando lo de dentro.", tex: String.raw`\sqrt{2} \cdot \sqrt{3} = \sqrt{6}` },
              { say: "Multiplicamos los denominadores.", tex: String.raw`\frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{4}` },
              { say: "Hacemos lo mismo con el segundo producto y sumamos con el mismo denominador.", tex: String.raw`\frac{\sqrt{6}}{4} + \frac{\sqrt{2}}{4} = \frac{\sqrt{6} + \sqrt{2}}{4}` },
            ],
            result: { say: "raíz de 6 es el producto de raíz de 2 y raíz de 3." },
          },
          {
            id: "trig-suma-raices-no",
            question: "¿Por qué no se puede juntar √6 + √2 en √8?",
            steps: [
              { say: "Comprobamos con decimales que no dan lo mismo.", tex: String.raw`\sqrt{6} + \sqrt{2} \approx 3{,}86 \qquad \sqrt{8} \approx 2{,}83` },
              { say: "Recordamos que las raíces se multiplican juntando, pero no se suman así." },
            ],
            result: { say: "La suma de raíces se deja como está." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-suma-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Calculamos el valor aproximado de la expresión.", tex: String.raw`\frac{2{,}449 + 1{,}414}{4} \approx 0{,}966` },
              { say: "Lo comparamos con la calculadora.", tex: String.raw`\operatorname{sen} 75^{\circ} \approx 0{,}966` },
            ],
            result: { say: "Coinciden: el valor exacto es correcto." },
          },
        ],
      },
    ],
  },

  // 4 · Ecuación trigonométrica: 2 sen x = 1 en [0, 2π) → π/6 y 5π/6.
  {
    id: "e1b-trigonometria-ecuacion",
    setId: "e1b-trigonometria",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig-ec-intervalo",
            question: "¿Qué significa x en [0, 2π)?",
            steps: [
              { say: "Buscamos soluciones solo en una vuelta: desde 0 hasta casi 2π." },
              { say: "Dejamos fuera 2π porque es el mismo ángulo que 0 y lo contaríamos dos veces." },
              {
                say: "Sin esa condición nos saldrían infinitas soluciones, sumando vueltas enteras.",
                tex: String.raw`\frac{\pi}{6} + 2\pi k`,
              },
            ],
            result: { say: "Nos piden las soluciones de una sola vuelta, en radianes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig-ec-despejar",
            question: "¿Por qué despejamos primero el seno?",
            steps: [
              { say: "Tratamos sen x como una incógnita normal: el 2 la está multiplicando.", tex: String.raw`2 \operatorname{sen} x = 1` },
              { say: "Dividimos entre 2.", tex: String.raw`\operatorname{sen} x = \frac{1}{2}` },
              { say: "Ahora nos queda una pregunta clara: qué ángulos tienen seno 1/2." },
            ],
            result: { say: "Despejamos la razón trigonométrica antes de buscar el ángulo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-ec-pi6",
            question: "¿Por qué π/6?",
            steps: [
              { say: "Recordamos que el seno de 30° es 1/2." },
              { say: "Pasamos 30° a radianes.", tex: String.raw`30^{\circ} \cdot \frac{\pi}{180^{\circ}} = \frac{\pi}{6}` },
            ],
            result: { say: "π/6 es 30° en radianes.", tex: String.raw`\operatorname{sen}\frac{\pi}{6} = \frac{1}{2}` },
          },
          {
            id: "trig-ec-radianes",
            question: "¿Por qué damos la solución en radianes y no en grados?",
            steps: [
              { say: "Miramos el intervalo del enunciado: viene en radianes, con 2π." },
              { say: "Damos las soluciones en la misma unidad que nos piden." },
            ],
            result: { say: "Porque el enunciado usa radianes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-ec-segunda",
            question: "¿Por qué hay una segunda solución?",
            steps: [
              { say: "Trazamos una recta horizontal a altura 1/2 en la circunferencia goniométrica." },
              { say: "Vemos que corta en dos puntos: uno en el primer cuadrante y otro en el segundo." },
              { say: "Calculamos el segundo como el suplementario.", tex: String.raw`\pi - \frac{\pi}{6} = \frac{6\pi - \pi}{6} = \frac{5\pi}{6}` },
            ],
            result: { say: "El seno se repite en el segundo cuadrante: hay dos ángulos por vuelta." },
          },
          {
            id: "trig-ec-tercero",
            question: "¿Y en el tercer o cuarto cuadrante no hay más?",
            steps: [
              { say: "Recordamos que en el tercer y cuarto cuadrante el seno es negativo." },
              { say: "Buscamos seno positivo, 1/2, así que ahí no puede haber soluciones." },
            ],
            result: { say: "No: con seno positivo solo sirven el primer y el segundo cuadrante." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-ec-comprobar",
            question: "¿Cómo compruebo 5π/6?",
            steps: [
              { say: "Pasamos 5π/6 a grados.", tex: String.raw`\frac{5 \cdot 180^{\circ}}{6} = 150^{\circ}` },
              { say: "Sustituimos en la ecuación.", tex: String.raw`2 \operatorname{sen} 150^{\circ} = 2 \cdot \frac{1}{2} = 1` },
            ],
            result: { say: "Cumple la ecuación: 5π/6 es solución." },
          },
        ],
      },
    ],
  },

  // 5 · Teorema del coseno: b = 5, c = 8, A = 60° → a = 7.
  {
    id: "e1b-trigonometria-coseno",
    setId: "e1b-trigonometria",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig-cos-notacion",
            question: "¿Por qué el lado a va con el ángulo A?",
            steps: [
              { say: "Nombramos los vértices con mayúsculas: A, B y C." },
              { say: "Llamamos a cada lado con la minúscula del vértice que tiene enfrente." },
              { say: "Vemos que el lado a está enfrente de A, y que b y c son los que forman el ángulo A." },
            ],
            result: { say: "Cada lado se llama como el ángulo opuesto, en minúscula." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig-cos-por-que",
            question: "¿Por qué el del coseno y no el del seno?",
            steps: [
              { say: "Miramos los datos: dos lados, b y c, y el ángulo que forman, A." },
              { say: "Intentamos el teorema del seno: necesita un lado y su ángulo opuesto, y no tenemos ninguna pareja." },
              { say: "Usamos el del coseno, que relaciona los tres lados con un ángulo." },
            ],
            result: { say: "Dos lados y el ángulo entre ellos: teorema del coseno." },
          },
          {
            id: "trig-cos-pitagoras",
            question: "¿Se parece a Pitágoras?",
            steps: [
              { say: "Probamos con A = 90°: el coseno vale 0 y desaparece el último término.", tex: String.raw`a^2 = b^2 + c^2 - 2bc \cdot 0 = b^2 + c^2` },
              { say: "Nos queda exactamente Pitágoras." },
            ],
            result: { say: "Sí: el teorema del coseno es Pitágoras con una corrección para ángulos no rectos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-cos-80",
            question: "¿De dónde sale el 80?",
            steps: [
              { say: "Multiplicamos 2 por b y por c.", tex: String.raw`2bc = 2 \cdot 5 \cdot 8 = 80` },
              { say: "Lo multiplicamos por el coseno de 60°.", tex: String.raw`80 \cdot \frac{1}{2} = 40` },
            ],
            result: { say: "El 80 es 2 · 5 · 8.", tex: String.raw`a^2 = 25 + 64 - 40 = 49` },
          },
          {
            id: "trig-cos-60",
            question: "¿Por qué cos 60° es 1/2?",
            steps: [
              { say: "Partimos un triángulo equilátero de lado 1 por la mitad." },
              { say: "Vemos que el lado contiguo a 60° mide 1/2 y la hipotenusa 1.", tex: String.raw`\cos 60^{\circ} = \frac{1/2}{1} = \frac{1}{2}` },
            ],
            result: { say: "Es un valor notable: cos 60° = sen 30° = 1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-cos-negativa",
            question: "¿Y la raíz negativa, −7?",
            steps: [
              { say: "Recordamos que a² = 49 tiene dos soluciones: 7 y −7." },
              { say: "Descartamos −7 porque a es la longitud de un lado, y no puede ser negativa." },
            ],
            result: { say: "Nos quedamos con la positiva: a = 7." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-cos-razonable",
            question: "¿Cómo sé que 7 tiene sentido?",
            steps: [
              { say: "Comprobamos la desigualdad triangular: cada lado menor que la suma de los otros dos.", tex: String.raw`7 < 5 + 8 \qquad 8 < 5 + 7 \qquad 5 < 7 + 8` },
              {
                say: "Vemos además que a está entre b y c, como su ángulo A = 60° está entre los otros dos.",
                note: "A lado mayor se opone ángulo mayor.",
              },
            ],
            result: { say: "Es un triángulo posible y el tamaño encaja: a = 7 es razonable." },
          },
        ],
      },
    ],
  },

  // 6 · Teorema del seno: a = 10, A = 30°, B = 45° → b = 10√2.
  {
    id: "e1b-trigonometria-seno",
    setId: "e1b-trigonometria",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trig-sen-por-que",
            question: "¿Cómo sé que toca el teorema del seno?",
            steps: [
              { say: "Miramos los datos: el lado a y su ángulo opuesto A forman una pareja completa." },
              { say: "Notamos que de b conocemos su ángulo opuesto, B: nos falta solo el lado." },
              { say: "Usamos el teorema del seno, que iguala las razones lado / seno del ángulo opuesto." },
            ],
            result: { say: "Una pareja lado-ángulo opuesto completa y otra a medias: teorema del seno." },
          },
          {
            id: "trig-sen-significado",
            question: "¿Qué dice el teorema del seno?",
            steps: [
              { say: "Dividimos cada lado entre el seno de su ángulo opuesto." },
              { say: "Vemos que en cualquier triángulo esos tres cocientes son iguales.", tex: String.raw`\frac{a}{\operatorname{sen} A} = \frac{b}{\operatorname{sen} B} = \frac{c}{\operatorname{sen} C}` },
            ],
            result: { say: "Los lados son proporcionales a los senos de sus ángulos opuestos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig-sen-despejar",
            question: "¿Cómo se despeja la b?",
            steps: [
              { say: "Partimos de la igualdad.", tex: String.raw`\frac{a}{\operatorname{sen} A} = \frac{b}{\operatorname{sen} B}` },
              { say: "Multiplicamos los dos lados por sen B, que está dividiendo a b.", tex: String.raw`b = \frac{a \cdot \operatorname{sen} B}{\operatorname{sen} A}` },
              { say: "Sustituimos a = 10, A = 30° y B = 45°.", tex: String.raw`b = \frac{10 \cdot \operatorname{sen} 45^{\circ}}{\operatorname{sen} 30^{\circ}}` },
            ],
            result: { say: "sen B pasa multiplicando al otro lado." },
          },
          {
            id: "trig-sen-valores",
            question: "¿Por qué sen 45° es √2/2?",
            steps: [
              { say: "Tomamos un triángulo rectángulo isósceles con catetos 1: sus ángulos agudos miden 45°." },
              { say: "Calculamos la hipotenusa con Pitágoras.", tex: String.raw`\sqrt{1 + 1} = \sqrt{2}` },
              { say: "Dividimos y racionalizamos.", tex: String.raw`\operatorname{sen} 45^{\circ} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}` },
            ],
            result: { say: "Sale de medio cuadrado de lado 1.", tex: String.raw`\operatorname{sen} 45^{\circ} = \frac{\sqrt{2}}{2}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig-sen-fraccion",
            question: "¿Cómo se simplifica esa fracción doble?",
            steps: [
              { say: "Calculamos el numerador.", tex: String.raw`10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}` },
              { say: "Dividimos entre 1/2, que es multiplicar por 2.", tex: String.raw`\frac{5\sqrt{2}}{1/2} = 5\sqrt{2} \cdot 2 = 10\sqrt{2}` },
            ],
            result: { say: "Dividir entre un medio es multiplicar por 2.", tex: String.raw`b = 10\sqrt{2}` },
          },
          {
            id: "trig-sen-aprox",
            question: "¿Por qué ≈ 14,14?",
            steps: [
              { say: "Usamos que raíz de 2 vale aproximadamente 1,4142." },
              { say: "Multiplicamos por 10 y redondeamos a centésimas.", tex: String.raw`10 \cdot 1{,}4142 \approx 14{,}14` },
            ],
            result: { say: "Es el valor redondeado; el exacto es 10 por raíz de 2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig-sen-razonable",
            question: "¿Tiene sentido que b sea mayor que a?",
            steps: [
              { say: "Comparamos los ángulos opuestos: B = 45° es mayor que A = 30°." },
              { say: "Recordamos que a mayor ángulo se opone mayor lado, así que b debe ser mayor que a." },
            ],
            result: { say: "Sí: 14,14 es mayor que 10, como corresponde." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-trigonometria-tercer-cuadrante",
    setId: "e1b-trigonometria",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb1-tercer-cuadrante-1a",
            question: "¿De dónde sale?",
            steps: [
              { say: "Despejamos el coseno al cuadrado de sen² + cos² = 1." },
            ],
            result: { say: "16/25." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb1-tercer-cuadrante-2a",
            question: "¿Por qué negativo?",
            steps: [
              { say: "Situamos el ángulo en la circunferencia: en el tercer cuadrante el punto está abajo a la izquierda, con x negativa." },
            ],
            result: { say: "cos α = −4/5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb1-tercer-cuadrante-3a",
            question: "¿Por qué positiva?",
            steps: [
              { say: "Dividimos dos números negativos." },
            ],
            result: { say: "En el tercer cuadrante la tangente es positiva." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-trigonometria-pendiente",
    setId: "e1b-trigonometria",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb1-pendiente-1a",
            question: "¿Por qué la tangente?",
            steps: [
              { say: "Comparamos los dos catetos: lo que sube y lo que avanza." },
            ],
            result: { say: "Pendiente = tangente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb1-pendiente-2a",
            question: "¿Es mucho un 8 %?",
            steps: [
              { say: "Comparamos con el ángulo: no llega a 5°, aunque en coche se nota mucho." },
            ],
            result: { say: "4,57°." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-trigonometria-angulo-doble",
    setId: "e1b-trigonometria",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb1-angulo-doble-1a",
            question: "¿Qué es sen 2x?",
            steps: [
              { say: "Usamos la fórmula del ángulo doble: sen 2x = 2 sen x cos x." },
            ],
            result: { say: "Todo queda con x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb1-angulo-doble-2a",
            question: "¿Por qué no divido entre cos x?",
            steps: [
              { say: "Comprobamos que cos x puede valer cero: si dividimos, perdemos esas soluciones." },
            ],
            result: { say: "Factor común." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb1-angulo-doble-3a",
            question: "¿Dónde vale cero el coseno?",
            steps: [
              { say: "Miramos la circunferencia: arriba y abajo del todo." },
            ],
            result: { say: "90° y 270°." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "trb1-angulo-doble-4a",
            question: "¿Por qué 150°?",
            steps: [
              { say: "Buscamos el otro ángulo con el mismo seno: 180° − 30°." },
            ],
            result: { say: "30° y 150°." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-trigonometria-barcos",
    setId: "e1b-trigonometria",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb1-barcos-1a",
            question: "¿Por qué 40 y 60?",
            steps: [
              { say: "Multiplicamos velocidad por tiempo: 20 · 2 y 30 · 2." },
            ],
            result: { say: "Dos lados del triángulo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb1-barcos-2a",
            question: "¿Por qué el coseno?",
            steps: [
              { say: "Vemos que tenemos dos lados y el ángulo que forman: el teorema del coseno da el tercero." },
            ],
            result: { say: "Generaliza Pitágoras." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb1-barcos-3a",
            question: "¿Por qué se suma?",
            steps: [
              { say: "Calculamos −2 · 40 · 60 · (−1/2) = +2 400." },
            ],
            result: { say: "Ángulo obtuso: el lado crece." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "trb1-barcos-4a",
            question: "¿Tiene sentido?",
            steps: [
              { say: "Comparamos: si fueran perpendiculares serían 72 km; con 120° se separan más." },
            ],
            result: { say: "87,2 km." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-trigonometria-dos-angulos",
    setId: "e1b-trigonometria",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb1-dos-angulos-1a",
            question: "¿Por qué primero C?",
            steps: [
              { say: "Calculamos el ángulo que falta, que sale gratis." },
            ],
            result: { say: "55°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb1-dos-angulos-2a",
            question: "¿Qué dice el teorema del seno?",
            steps: [
              { say: "Recordamos que cada lado entre el seno de su ángulo opuesto da lo mismo." },
            ],
            result: { say: "b/sen B = a/sen A." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb1-dos-angulos-3a",
            question: "¿Tiene sentido el orden?",
            steps: [
              { say: "Comparamos: el lado mayor, b, está frente al ángulo mayor, B." },
            ],
            result: { say: "b > c > a." },
          },
        ],
      },
    ],
  },
];
