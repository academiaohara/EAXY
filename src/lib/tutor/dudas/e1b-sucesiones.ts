import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Sucesiones: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-sucesiones` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_SUCESIONES: ExerciseDoubts[] = [
  {
    id: "e1b-sucesiones-termino-general",
    setId: "e1b-sucesiones",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-tg-que-es",
            question: "¿Qué es exactamente el «término general»?",
            steps: [
              {
                say: "Numeramos los términos: el primero es a₁, el segundo a₂, y así.",
                tex: String.raw`a_1 = \frac{1}{2} \qquad a_2 = \frac{2}{3} \qquad a_3 = \frac{3}{4}`,
              },
              {
                say: "Buscamos una fórmula que, al darle el lugar n, nos devuelva el término que ocupa ese lugar.",
                tex: String.raw`n \to a_n`,
              },
              {
                say: "Con ella calculamos cualquier término sin escribir todos los anteriores.",
                note: "Es como una función, pero que solo admite n = 1, 2, 3…",
              },
            ],
            result: { say: "El término general es la fórmula de aₙ en función del lugar n." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-tg-como-se-ve",
            question: "¿Cómo se ve que es n/(n + 1)?",
            steps: [
              {
                say: "Miramos solo los numeradores: van 1, 2, 3, 4… Coinciden con el lugar que ocupan.",
                tex: String.raw`1,\ 2,\ 3,\ 4 \to n`,
              },
              {
                say: "Miramos los denominadores: van 2, 3, 4, 5… Siempre uno más que el lugar.",
                tex: String.raw`2,\ 3,\ 4,\ 5 \to n + 1`,
              },
              { say: "Juntamos las dos cosas en una fracción.", tex: String.raw`a_n = \frac{n}{n + 1}` },
            ],
            result: { say: "Separamos numerador y denominador y buscamos la regla de cada uno.", tex: String.raw`a_n = \frac{n}{n + 1}` },
          },
          {
            id: "suc-tg-comprobar",
            question: "¿Cómo compruebo que la fórmula está bien?",
            steps: [
              { say: "Sustituimos n = 1.", tex: String.raw`a_1 = \frac{1}{1 + 1} = \frac{1}{2}` },
              { say: "Sustituimos n = 4.", tex: String.raw`a_4 = \frac{4}{4 + 1} = \frac{4}{5}` },
              { say: "Vemos que salen los términos del enunciado, así que la fórmula encaja." },
            ],
            result: { say: "Probamos la fórmula con varios lugares y comprobamos que da los términos dados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-tg-por-que-99",
            question: "¿Por qué calculamos justo el término 99?",
            steps: [
              {
                say: "Elegimos un lugar lejano para ver hacia dónde van los términos; 99 da una cuenta fácil.",
                tex: String.raw`a_{99} = \frac{99}{100} = 0{,}99`,
              },
              {
                say: "Podríamos probar otro más lejano y nos acercaríamos aún más a 1.",
                tex: String.raw`a_{999} = \frac{999}{1\,000} = 0{,}999`,
              },
            ],
            result: { say: "Es solo un término lejano de prueba: sirve para intuir el límite." },
          },
          {
            id: "suc-tg-siempre-debajo",
            question: "¿Por qué siempre queda por debajo de 1?",
            steps: [
              { say: "Comparamos numerador y denominador: el de abajo siempre es uno más.", tex: String.raw`n < n + 1` },
              {
                say: "Recordamos que, si el numerador es menor que el denominador, la fracción es menor que 1.",
                tex: String.raw`\frac{n}{n + 1} < 1`,
              },
              {
                say: "Restamos de 1 para ver cuánto falta: cada vez menos.",
                tex: String.raw`1 - \frac{n}{n + 1} = \frac{1}{n + 1}`,
              },
            ],
            result: { say: "Le falta 1/(n + 1) para llegar a 1: nunca llega, pero se acerca tanto como queramos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "suc-tg-limite-1",
            question: "¿Cómo se calcula que el límite es 1?",
            steps: [
              { say: "Dividimos numerador y denominador entre n.", tex: String.raw`\frac{n}{n + 1} = \frac{1}{1 + \frac{1}{n}}` },
              { say: "Hacemos crecer n: 1/n se hace tan pequeño como queramos.", tex: String.raw`\frac{1}{n} \to 0` },
              { say: "Nos queda 1 entre 1.", tex: String.raw`\frac{1}{1 + 0} = 1` },
            ],
            result: { say: "El límite es 1.", tex: String.raw`\lim_{n \to \infty} \frac{n}{n + 1} = 1` },
          },
          {
            id: "suc-tg-convergente",
            question: "¿Qué quiere decir «convergente»?",
            steps: [
              { say: "Decimos que una sucesión converge si sus términos se acercan a un número concreto." },
              {
                say: "Aquí ese número es 1: a partir de cierto lugar, todos los términos quedan tan cerca de 1 como pidamos.",
                note: "Si los términos crecieran sin parar, diríamos que diverge.",
              },
            ],
            result: { say: "Convergente significa que tiene límite y que es un número finito." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-tg-llega-a-1",
            question: "¿Algún término llega a valer 1?",
            steps: [
              { say: "Igualamos el término general a 1.", tex: String.raw`\frac{n}{n + 1} = 1` },
              { say: "Multiplicamos en cruz.", tex: String.raw`n = n + 1` },
              { say: "Restamos n y nos queda una igualdad imposible.", tex: String.raw`0 = 1` },
            ],
            result: { say: "Ninguno vale 1: el límite no tiene por qué alcanzarse." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-geometrica",
    setId: "e1b-sucesiones",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-geo-que-es",
            question: "¿Qué es una progresión geométrica?",
            steps: [
              { say: "Empezamos en a₁ y cada término lo obtenemos multiplicando el anterior por la razón r." },
              { say: "Con a₁ = 3 y r = 2 escribimos los primeros.", tex: String.raw`3,\ 6,\ 12,\ 24,\ 48,\ \ldots` },
              {
                say: "La comparamos con la aritmética: allí sumamos siempre lo mismo; aquí multiplicamos.",
                note: "Para hallar r basta dividir un término entre el anterior: 6/3 = 2.",
              },
            ],
            result: { say: "Geométrica: cada término es el anterior por la razón." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-geo-por-que-9",
            question: "¿Por qué elevamos a 9 y no a 10?",
            steps: [
              { say: "Contamos cuántas veces multiplicamos por 2 para ir de a₁ a a₄.", tex: String.raw`a_4 = 3 \cdot 2 \cdot 2 \cdot 2 = 3 \cdot 2^{3}` },
              { say: "Vemos que son tres saltos: uno menos que el lugar.", tex: String.raw`a_n = a_1 \cdot r^{\,n - 1}` },
              { say: "Para el décimo nos quedan 9 saltos.", tex: String.raw`a_{10} = 3 \cdot 2^{9}` },
            ],
            result: { say: "El primer término ya está puesto: del 1.º al 10.º hay 9 multiplicaciones.", tex: String.raw`a_{10} = a_1 \cdot r^{9}` },
          },
          {
            id: "suc-geo-512",
            question: "¿De dónde sale 512?",
            steps: [
              { say: "Calculamos las potencias de 2 doblando cada vez.", tex: String.raw`2,\ 4,\ 8,\ 16,\ 32,\ 64,\ 128,\ 256,\ 512` },
              { say: "Contamos: la novena es 512. Multiplicamos por 3.", tex: String.raw`3 \cdot 512 = 1\,536` },
            ],
            result: { say: "2 elevado a 9 es 512, y por 3 da 1 536.", tex: String.raw`a_{10} = 1\,536` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-geo-sumar-a-mano",
            question: "¿No sería más fácil sumar los diez términos a mano?",
            steps: [
              { say: "Con diez términos podríamos, y nos sirve para comprobar.", tex: String.raw`3 + 6 + 12 + 24 + 48 + 96 + 192 + 384 + 768 + 1\,536` },
              { say: "Sumamos y nos sale lo mismo que con la fórmula.", tex: String.raw`= 3\,069` },
              { say: "Pensamos en 50 o 100 términos: a mano sería eterno, con la fórmula es una línea." },
            ],
            result: { say: "La fórmula ahorra sumar término a término, sobre todo cuando son muchos." },
          },
          {
            id: "suc-geo-de-donde-formula",
            question: "¿De dónde sale la fórmula de la suma?",
            steps: [
              { say: "Escribimos la suma y la multiplicamos por r.", tex: String.raw`S = a_1 + a_1 r + \ldots + a_1 r^{9} \qquad rS = a_1 r + \ldots + a_1 r^{10}` },
              { say: "Restamos: casi todos los términos se van, solo nos quedan el último de rS y el primero de S.", tex: String.raw`rS - S = a_1 r^{10} - a_1` },
              { say: "Sacamos factor común y despejamos S.", tex: String.raw`S = \frac{a_1\,(r^{10} - 1)}{r - 1}` },
            ],
            result: { say: "Sale de multiplicar la suma por r y restar: los términos intermedios se anulan." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "suc-geo-1023",
            question: "¿Por qué aparece 1 023 y abajo un 1?",
            steps: [
              { say: "Calculamos el paréntesis de arriba: 2 elevado a 10 es el doble de 512.", tex: String.raw`2^{10} - 1 = 1\,024 - 1 = 1\,023` },
              { say: "Calculamos el denominador con r = 2.", tex: String.raw`r - 1 = 2 - 1 = 1` },
              { say: "Multiplicamos por a₁ = 3.", tex: String.raw`\frac{3 \cdot 1\,023}{1} = 3\,069` },
            ],
            result: { say: "1 023 sale de 2 elevado a 10 menos 1, y el 1 de abajo es r − 1.", tex: String.raw`S_{10} = 3\,069` },
          },
          {
            id: "suc-geo-r-1",
            question: "¿Y si la razón fuera 1?",
            steps: [
              { say: "Vemos que el denominador r − 1 sería 0: la fórmula no sirve." },
              { say: "Pensamos qué pasa: todos los términos serían iguales a a₁, así que sumamos diez veces lo mismo.", tex: String.raw`S_{10} = 10 \cdot a_1` },
            ],
            result: { say: "Con r = 1 la suma es simplemente n · a₁." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-geo-curioso",
            question: "¿Hay alguna forma rápida de comprobar 3 069?",
            steps: [
              { say: "Con r = 2 nos fijamos en que la suma es casi el doble del último término.", tex: String.raw`2 \cdot 1\,536 = 3\,072` },
              { say: "Le restamos a₁ = 3 y nos sale justo la suma.", tex: String.raw`3\,072 - 3 = 3\,069` },
            ],
            result: { say: "Con razón 2, la suma es el doble del último menos el primero: cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-suma-infinita",
    setId: "e1b-sucesiones",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-inf-se-puede",
            question: "¿Cómo puede dar un número si sumamos infinitos términos?",
            steps: [
              { say: "Sumamos poco a poco y miramos las sumas parciales.", tex: String.raw`1 \qquad 1{,}5 \qquad 1{,}75 \qquad 1{,}875` },
              { say: "Vemos que crecen, pero cada vez menos, porque cada término es la mitad del anterior." },
              { say: "Nos acercamos a 2 sin pasarnos nunca: ese valor límite es lo que llamamos la suma." },
            ],
            result: { say: "La suma infinita es el límite de las sumas parciales; si los términos menguan rápido, es un número." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-inf-razon",
            question: "¿Cómo sé que la razón es 1/2?",
            steps: [
              { say: "Dividimos cada término entre el anterior.", tex: String.raw`\frac{1/2}{1} = \frac{1}{2} \qquad \frac{1/4}{1/2} = \frac{1}{2}` },
              { say: "Vemos que siempre da lo mismo: es geométrica de razón 1/2." },
            ],
            result: { say: "La razón es el cociente entre un término y el anterior.", tex: String.raw`r = \frac{1}{2}` },
          },
          {
            id: "suc-inf-por-que-entre",
            question: "¿Por qué la razón tiene que estar entre −1 y 1?",
            steps: [
              { say: "Probamos con r = 2: los términos crecen y la suma se va a infinito.", tex: String.raw`1 + 2 + 4 + 8 + \ldots` },
              { say: "Probamos con r = 1: sumamos siempre 1 y tampoco para.", tex: String.raw`1 + 1 + 1 + \ldots` },
              {
                say: "Vemos que con r entre −1 y 1 las potencias de r tienden a 0 y los términos se hacen despreciables.",
                tex: String.raw`\left(\frac{1}{2}\right)^{n} \to 0`,
              },
            ],
            result: { say: "Solo si r está entre −1 y 1 los términos se encogen lo bastante para que la suma dé un número." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-inf-formula",
            question: "¿De dónde sale S = a₁/(1 − r)?",
            steps: [
              { say: "Partimos de la fórmula de la suma de n términos, escrita con 1 − r abajo.", tex: String.raw`S_n = \frac{a_1\,(1 - r^{n})}{1 - r}` },
              { say: "Hacemos crecer n: con r entre −1 y 1, la potencia tiende a 0.", tex: String.raw`r^{n} \to 0` },
              { say: "Nos queda la fórmula de la suma infinita.", tex: String.raw`S = \frac{a_1\,(1 - 0)}{1 - r} = \frac{a_1}{1 - r}` },
            ],
            result: { say: "Es la fórmula de la suma finita cuando la potencia de r desaparece." },
          },
          {
            id: "suc-inf-fraccion",
            question: "¿Cómo se opera 1 entre 1 − 1/2?",
            steps: [
              { say: "Restamos abajo.", tex: String.raw`1 - \frac{1}{2} = \frac{1}{2}` },
              { say: "Dividimos 1 entre un medio: es lo mismo que multiplicar por 2.", tex: String.raw`\frac{1}{\frac{1}{2}} = 1 \cdot 2 = 2` },
            ],
            result: { say: "Dividir entre 1/2 es multiplicar por 2.", tex: String.raw`S = 2` },
          },
          {
            id: "suc-inf-dibujo",
            question: "¿Qué significa que cada término rellena la mitad de lo que falta?",
            steps: [
              { say: "Tomamos un rectángulo de área 2 y coloreamos 1: nos falta 1.", tex: String.raw`2 - 1 = 1` },
              { say: "Añadimos 1/2: rellenamos la mitad de lo que faltaba, y ahora falta 1/2.", tex: String.raw`2 - 1{,}5 = 0{,}5` },
              { say: "Repetimos: cada término tapa la mitad del hueco, que nunca se cierra del todo pero tiende a 0." },
            ],
            result: { say: "El hueco se va partiendo a la mitad sin fin, así que la suma tiende a llenar el 2 entero." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-inf-otra",
            question: "¿Y si la serie empezara en 1/2 en vez de en 1?",
            steps: [
              { say: "Cambiamos a₁ por 1/2 y mantenemos la razón.", tex: String.raw`\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \ldots` },
              { say: "Aplicamos la misma fórmula.", tex: String.raw`S = \frac{\frac{1}{2}}{1 - \frac{1}{2}} = 1` },
            ],
            result: { say: "Daría 1: es la suma de antes sin el primer término.", tex: String.raw`2 - 1 = 1` },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-limite-cociente",
    setId: "e1b-sucesiones",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-lim-sustituir",
            question: "¿Por qué no sustituimos n por infinito y ya está?",
            steps: [
              { say: "Intentamos sustituir: arriba y abajo crecen sin límite.", tex: String.raw`\frac{\infty}{\infty}` },
              {
                say: "Vemos que eso no dice nada: depende de cuál de los dos crece más deprisa.",
                note: "A esto se le llama indeterminación: hay que transformar la expresión antes de calcular.",
              },
            ],
            result: { say: "Infinito entre infinito es una indeterminación; hay que operar antes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-lim-grado",
            question: "¿Qué tiene que ver el grado con el límite?",
            steps: [
              { say: "Damos un valor grande, n = 100, y comparamos cada término con su compañero.", tex: String.raw`3n^2 = 30\,000 \qquad 1` },
              { say: "Vemos que el 1 y el −2 apenas cuentan al lado de los términos con n².", tex: String.raw`\frac{30\,001}{9\,998} \approx 3{,}0007` },
              { say: "Nos quedamos con los términos de mayor grado: 3n² entre n²." },
            ],
            result: { say: "Para n grande mandan los términos de mayor grado; como el grado es igual, queda el cociente de coeficientes." },
          },
          {
            id: "suc-lim-otros-grados",
            question: "¿Y si los grados fueran distintos?",
            steps: [
              { say: "Si el numerador tiene más grado, vemos que crece más deprisa: el límite es infinito.", tex: String.raw`\frac{n^3}{n^2} = n \to \infty` },
              { say: "Si el denominador tiene más grado, vemos que gana abajo: el límite es 0.", tex: String.raw`\frac{n^2}{n^3} = \frac{1}{n} \to 0` },
              { say: "Si son iguales, como aquí, dividimos los coeficientes principales." },
            ],
            result: { say: "Más grado arriba: infinito. Más abajo: 0. Igual: cociente de coeficientes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-lim-por-que-n2",
            question: "¿Por qué dividimos justo entre n²?",
            steps: [
              { say: "Elegimos la mayor potencia de n que aparece: así cada término se convierte en un número o en algo que tiende a 0." },
              { say: "Dividimos cada término por separado.", tex: String.raw`\frac{3n^2}{n^2} = 3 \qquad \frac{1}{n^2}` },
              { say: "Hacemos lo mismo abajo.", tex: String.raw`\frac{n^2}{n^2} = 1 \qquad \frac{2}{n^2}` },
            ],
            result: { say: "Dividimos entre la mayor potencia para que solo queden números y fracciones que tienden a 0." },
          },
          {
            id: "suc-lim-se-puede-dividir",
            question: "¿Se puede dividir arriba y abajo sin cambiar la fracción?",
            steps: [
              { say: "Dividimos numerador y denominador entre el mismo número, como al simplificar.", tex: String.raw`\frac{6}{8} = \frac{6 : 2}{8 : 2} = \frac{3}{4}` },
              { say: "Hacemos lo mismo con n², que nunca es 0 porque n empieza en 1." },
            ],
            result: { say: "Sí: dividir arriba y abajo por lo mismo deja la fracción igual." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "suc-lim-a-cero",
            question: "¿Por qué 1/n² tiende a 0?",
            steps: [
              { say: "Damos valores cada vez mayores a n.", tex: String.raw`\frac{1}{10^2} = 0{,}01 \qquad \frac{1}{100^2} = 0{,}0001` },
              { say: "Vemos que el denominador crece sin parar y la fracción se hace tan pequeña como queramos." },
            ],
            result: { say: "Un número fijo entre algo que crece sin límite tiende a 0.", tex: String.raw`\frac{1}{n^2} \to 0` },
          },
          {
            id: "suc-lim-negativos",
            question: "En la gráfica los primeros puntos se van abajo. ¿Por qué?",
            steps: [
              { say: "Calculamos n = 1: el denominador es negativo.", tex: String.raw`\frac{3 + 1}{1 - 2} = -4` },
              { say: "Calculamos n = 2: el denominador ya es positivo y pequeño.", tex: String.raw`\frac{12 + 1}{4 - 2} = 6{,}5` },
              { say: "Vemos que a partir de ahí los términos bajan hacia 3: los primeros no afectan al límite." },
            ],
            result: { say: "Los primeros términos pueden ser raros; el límite solo mira lo que pasa con n muy grande." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-lim-comprobar",
            question: "¿Cómo compruebo que da 3?",
            steps: [
              { say: "Calculamos un término lejano, n = 100.", tex: String.raw`\frac{3 \cdot 10\,000 + 1}{10\,000 - 2} = \frac{30\,001}{9\,998} \approx 3{,}0007` },
              { say: "Vemos que ya está muy cerca de 3, y más cuanto mayor sea n." },
            ],
            result: { say: "Un término lejano confirma que los valores se acercan a 3." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-numero-e",
    setId: "e1b-sucesiones",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-e-por-que-no-1",
            question: "Si 1 + 1/n tiende a 1, ¿por qué no da 1 al elevarlo?",
            steps: [
              { say: "Vemos que la base tiende a 1, pero el exponente n crece sin parar." },
              {
                say: "Notamos que las dos cosas tiran en sentidos opuestos: una base cercana a 1 da poco, pero elevada muchas veces se acumula.",
                tex: String.raw`1^{\infty}`,
                note: "Es otra indeterminación: el resultado no se sabe a simple vista.",
              },
              { say: "Calculamos valores para salir de dudas: no se queda en 1." },
            ],
            result: { say: "Uno elevado a infinito es indeterminado; aquí da un número nuevo, e." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-e-n1",
            question: "¿Por qué con n = 1 da 2?",
            steps: [
              { say: "Sustituimos n = 1.", tex: String.raw`\left(1 + \frac{1}{1}\right)^{1} = 2^{1} = 2` },
            ],
            result: { say: "Con n = 1, la base es 2 y el exponente 1.", tex: String.raw`2` },
          },
          {
            id: "suc-e-calculadora",
            question: "¿Cómo lo meto en la calculadora para n = 10?",
            steps: [
              { say: "Calculamos primero la base.", tex: String.raw`1 + \frac{1}{10} = 1{,}1` },
              { say: "Elevamos a 10 con la tecla de potencia.", tex: String.raw`1{,}1^{10} \approx 2{,}594` },
            ],
            result: { say: "Base 1,1 elevada a 10: unos 2,594." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-e-despacio",
            question: "¿Qué quiere decir que crecen cada vez más despacio?",
            steps: [
              { say: "Restamos valores consecutivos de la tabla.", tex: String.raw`2{,}594 - 2 = 0{,}594 \qquad 2{,}705 - 2{,}594 = 0{,}111` },
              { say: "Seguimos con el siguiente salto.", tex: String.raw`2{,}717 - 2{,}705 = 0{,}012` },
              { say: "Vemos que los aumentos se encogen: la sucesión sube, pero frenando." },
            ],
            result: { say: "Siempre crecen, pero cada salto es mucho menor que el anterior: se acercan a un tope." },
          },
          {
            id: "suc-e-supera",
            question: "¿Llegará a pasar de 3 si sigo subiendo n?",
            steps: [
              { say: "Observamos que con n = 1 000 seguimos en 2,717 y los saltos ya son de milésimas." },
              {
                say: "Sabemos que la sucesión está acotada: nunca pasa de 3.",
                note: "Se demuestra con el binomio de Newton, comparando con una suma geométrica.",
              },
            ],
            result: { say: "No: crece pero está acotada, por eso tiene límite." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "suc-e-irracional",
            question: "¿Qué significa que e es irracional?",
            steps: [
              { say: "Recordamos que un número racional se escribe como fracción de enteros." },
              { say: "Vemos que e no se puede escribir así: sus decimales no terminan ni se repiten.", tex: String.raw`e = 2{,}718281828\ldots` },
              { say: "Notamos que «1828 1828» parece repetirse, pero justo después cambia.", note: "Como π, tiene infinitas cifras sin periodo." },
            ],
            result: { say: "Irracional: infinitos decimales sin periodo; no es una fracción." },
          },
          {
            id: "suc-e-para-que",
            question: "¿Para qué sirve el número e?",
            steps: [
              { say: "Lo encontramos en todo lo que crece o decrece en proporción a lo que hay: intereses, poblaciones, desintegración." },
              { say: "Lo usamos en el ejercicio siguiente para el interés continuo.", tex: String.raw`C = C_0 \cdot e^{\,r t}` },
            ],
            result: { say: "e aparece siempre que algo crece de forma continua; es la base natural de las exponenciales." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-e-otra-forma",
            question: "¿Y (1 + 2/n) elevado a n, a qué tiende?",
            steps: [
              { say: "Probamos con n grande, n = 1 000.", tex: String.raw`1{,}002^{1\,000} \approx 7{,}37` },
              { say: "Comparamos con e al cuadrado.", tex: String.raw`e^{2} \approx 7{,}389` },
            ],
            result: { say: "Tiende a e²: el número de arriba pasa al exponente de e.", tex: String.raw`\left(1 + \frac{2}{n}\right)^n \to e^{2}` },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-interes-continuo",
    setId: "e1b-sucesiones",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "suc-int-que-es",
            question: "¿Qué es la capitalización continua?",
            steps: [
              { say: "Recordamos la capitalización anual: los intereses se suman una vez al año y luego también generan intereses." },
              { say: "Imaginamos sumarlos cada mes, cada día, cada segundo…: cada vez más veces y en trozos más pequeños." },
              { say: "Llevamos esto al límite: los intereses se suman a cada instante. Eso es capitalización continua." },
            ],
            result: { say: "Continua quiere decir que los intereses se acumulan en todo momento, no por periodos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "suc-int-por-que-e",
            question: "¿Por qué aparece el número e en la fórmula?",
            steps: [
              { say: "Escribimos el capital tras un año si repartimos el 100 % en n periodos.", tex: String.raw`C_0 \left(1 + \frac{1}{n}\right)^{n}` },
              { say: "Hacemos crecer n: es justo la sucesión del ejercicio anterior.", tex: String.raw`\left(1 + \frac{1}{n}\right)^{n} \to e` },
              { say: "Con un rédito r y t años, el mismo límite nos da la potencia de e.", tex: String.raw`C_0 \left(1 + \frac{r}{n}\right)^{n t} \to C_0 \cdot e^{\,r t}` },
            ],
            result: { say: "Al sumar intereses infinitas veces, el límite que sale es el del número e." },
          },
          {
            id: "suc-int-letras",
            question: "¿Qué es cada letra?",
            steps: [
              { say: "Llamamos C₀ al capital inicial: 1 000 €." },
              { say: "Usamos r para el rédito anual en tanto por uno: 5 % es 0,05.", tex: String.raw`5\,\% = \frac{5}{100} = 0{,}05` },
              { say: "Ponemos t para los años: 10. C es lo que habrá al final." },
            ],
            result: { say: "C₀ capital inicial, r rédito en tanto por uno, t años, C capital final." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "suc-int-005",
            question: "¿Por qué ponemos 0,05 y no 5?",
            steps: [
              { say: "Pasamos el porcentaje a tanto por uno dividiendo entre 100.", tex: String.raw`5\,\% = 0{,}05` },
              { say: "Vemos qué pasaría con un 5: e elevado a 50 es un disparate.", tex: String.raw`e^{50} \approx 5 \cdot 10^{21}` },
            ],
            result: { say: "Los porcentajes entran en las fórmulas en tanto por uno: 0,05." },
          },
          {
            id: "suc-int-exponente",
            question: "¿De dónde sale el 0,5 del exponente?",
            steps: [
              { say: "Multiplicamos el rédito por los años.", tex: String.raw`r t = 0{,}05 \cdot 10 = 0{,}5` },
            ],
            result: { say: "Es r por t.", tex: String.raw`e^{0{,}5}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "suc-int-calc",
            question: "¿Cómo calculo e elevado a 0,5?",
            steps: [
              { say: "Usamos la tecla de e elevado a x de la calculadora con x = 0,5.", tex: String.raw`e^{0{,}5} \approx 1{,}6487` },
              { say: "Notamos que es la raíz cuadrada de e, por si queremos comprobarlo.", tex: String.raw`e^{0{,}5} = \sqrt{e} \approx \sqrt{2{,}718} \approx 1{,}6487` },
              { say: "Multiplicamos por 1 000 y redondeamos a céntimos.", tex: String.raw`1\,000 \cdot 1{,}648721 \approx 1\,648{,}72` },
            ],
            result: { say: "e elevado a 0,5 es la raíz de e, unos 1,6487." },
          },
          {
            id: "suc-int-comparar",
            question: "¿Se gana mucho más que con interés compuesto anual?",
            steps: [
              { say: "Calculamos el compuesto anual con los mismos datos.", tex: String.raw`1\,000 \cdot 1{,}05^{10} \approx 1\,628{,}89` },
              { say: "Restamos para ver la diferencia.", tex: String.raw`1\,648{,}72 - 1\,628{,}89 = 19{,}83` },
            ],
            result: { say: "Algo más, unos 20 € en diez años: el continuo es el tope al que tiende el compuesto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "suc-int-ganancia",
            question: "¿Cuánto se ha ganado en intereses?",
            steps: [{ say: "Restamos el capital inicial al final.", tex: String.raw`1\,648{,}72 - 1\,000 = 648{,}72` }],
            result: { say: "Unos 648,72 € de intereses.", tex: String.raw`648{,}72\ \text{€}` },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-multiplos",
    setId: "e1b-sucesiones",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sub1-multiplos-1a",
            question: "¿Cómo encuentro el primero?",
            steps: [
              { say: "Dividimos 1 000 entre 35: sale 28 y pico, así que el primer múltiplo es 35 · 29." },
            ],
            result: { say: "1 015." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sub1-multiplos-2a",
            question: "¿Por qué + 1?",
            steps: [
              { say: "Contamos del 29 al 57 incluidos: hay que sumar uno." },
            ],
            result: { say: "29 términos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sub1-multiplos-3a",
            question: "¿Por qué primero más último?",
            steps: [
              { say: "Emparejamos el primero con el último, el segundo con el penúltimo…: todas las parejas suman lo mismo." },
            ],
            result: { say: "La mitad de 29 parejas." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-cuerda",
    setId: "e1b-sucesiones",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sub1-cuerda-1a",
            question: "¿Por qué 20r?",
            steps: [
              { say: "Multiplicamos por la razón para pasar de un trozo al siguiente." },
            ],
            result: { say: "20, 20r, 20r²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sub1-cuerda-2a",
            question: "¿Por qué no r = −4?",
            steps: [
              { say: "Comprobamos que daría un trozo de −80 m: imposible." },
            ],
            result: { say: "r = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sub1-cuerda-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 20 + 60 + 180 = 260." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-cuadrados",
    setId: "e1b-sucesiones",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sub1-cuadrados-1a",
            question: "¿Por qué la mitad?",
            steps: [
              { say: "Dibujamos el cuadrado interior: deja fuera cuatro triángulos que juntos forman otro cuadrado igual." },
            ],
            result: { say: "Razón 1/2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sub1-cuadrados-2a",
            question: "¿Cómo puede ser finita?",
            steps: [
              { say: "Comprobamos que los términos se hacen tan pequeños que la suma se acerca a 8 sin pasarlo." },
            ],
            result: { say: "S = 8 m²." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-coche",
    setId: "e1b-sucesiones",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sub1-coche-1a",
            question: "¿Por qué 0,85?",
            steps: [
              { say: "Restamos al 100 % lo que pierde: queda el 85 %." },
            ],
            result: { say: "Razón 0,85." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sub1-coche-2a",
            question: "¿Por qué no 4 · 15 %?",
            steps: [
              { say: "Comprobamos que cada año pierde el 15 % de lo que queda, no del precio inicial." },
            ],
            result: { say: "0,85 elevado a 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sub1-coche-3a",
            question: "¿Cuánto ha perdido?",
            steps: [
              { say: "Restamos 20 000 − 10 440." },
            ],
            result: { say: "Casi la mitad." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-sucesiones-interes",
    setId: "e1b-sucesiones",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sub1-interes-1a",
            question: "¿Por qué 1,04?",
            steps: [
              { say: "Sumamos al capital un 4 %: multiplicamos por 1,04 cada año." },
            ],
            result: { say: "1,04 elevado a n." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sub1-interes-2a",
            question: "¿Para qué el logaritmo?",
            steps: [
              { say: "Usamos que el logaritmo de una potencia es el exponente por el logaritmo de la base: así la n deja de ser exponente." },
            ],
            result: { say: "n = 7,33." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sub1-interes-3a",
            question: "¿Por qué 8 y no 7?",
            steps: [
              { say: "Calculamos a los 7 años: 15 000 · 1,04 elevado a 7 = 19 739 €, todavía menos de 20 000." },
            ],
            result: { say: "Hace falta el octavo año." },
          },
        ],
      },
    ],
  },
];
