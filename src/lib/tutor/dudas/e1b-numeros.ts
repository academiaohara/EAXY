import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Números reales y complejos. Logaritmos: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-numeros` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_NUMEROS: ExerciseDoubts[] = [
  // 1 · Valor absoluto y entornos: |x − 3| < 2 → (1, 5).
  {
    id: "e1b-numeros-valor-absoluto",
    setId: "e1b-numeros",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-abs-que-es",
            question: "¿Qué es exactamente el valor absoluto?",
            steps: [
              {
                say: "Recordamos que el valor absoluto quita el signo: deja el número como positivo.",
                tex: String.raw`|4| = 4 \qquad |-4| = 4`,
              },
              {
                say: "Lo leemos como una distancia: |a| es lo lejos que está a del 0 en la recta.",
              },
              {
                say: "Vemos que |a − b| es la distancia entre a y b, sin importar cuál está a la derecha.",
                tex: String.raw`|7 - 3| = |3 - 7| = 4`,
              },
            ],
            result: { say: "El valor absoluto mide distancias, y una distancia nunca es negativa." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-abs-distancia",
            question: "¿Por qué |x − 3| es la distancia de x a 3?",
            steps: [
              { say: "Probamos con un número a la derecha del 3, por ejemplo el 4.", tex: String.raw`|4 - 3| = 1` },
              { say: "Probamos con uno a la izquierda, por ejemplo el 2.", tex: String.raw`|2 - 3| = |-1| = 1` },
              {
                say: "Vemos que los dos están a 1 del 3, y el valor absoluto nos da 1 en los dos casos.",
                note: "La resta x − 3 da la distancia con signo; el valor absoluto le quita el signo.",
              },
            ],
            result: { say: "|x − 3| mide lo lejos que está x del 3, por la izquierda o por la derecha." },
          },
          {
            id: "num-abs-dos-lados",
            question: "¿Por qué salen puntos a los dos lados del 3?",
            steps: [
              { say: "Buscamos los x que están a menos de 2 del 3." },
              { say: "Contamos hacia la derecha: llegamos hasta el 5.", tex: String.raw`3 + 2 = 5` },
              { say: "Contamos hacia la izquierda: llegamos hasta el 1.", tex: String.raw`3 - 2 = 1` },
            ],
            result: { say: "Una distancia se mide hacia los dos lados, así que la solución rodea al 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-abs-doble-desigualdad",
            question: "¿De dónde sale −2 < x − 3 < 2?",
            steps: [
              {
                say: "Pensamos qué números tienen valor absoluto menor que 2: los que están entre −2 y 2.",
                tex: String.raw`|a| < 2 \iff -2 < a < 2`,
              },
              { say: "Aplicamos eso con a = x − 3.", tex: String.raw`-2 < x - 3 < 2` },
            ],
            result: {
              say: "«Valor absoluto menor que 2» se traduce en «entre −2 y 2».",
              tex: String.raw`|x - 3| < 2 \iff -2 < x - 3 < 2`,
            },
          },
          {
            id: "num-abs-sumar-3",
            question: "¿Por qué sumamos 3 en los tres miembros?",
            steps: [
              { say: "Queremos dejar la x sola en el centro, y ahora tiene un −3 al lado." },
              {
                say: "Sumamos 3 a las tres partes a la vez, para que la cadena de desigualdades siga siendo cierta.",
                tex: String.raw`-2 + 3 < x - 3 + 3 < 2 + 3`,
              },
              { say: "Operamos cada parte.", tex: String.raw`1 < x < 5` },
            ],
            result: { say: "Sumar el mismo número a todas las partes no cambia el sentido de las desigualdades." },
          },
          {
            id: "num-abs-mayor",
            question: "¿Y si fuera |x − 3| > 2?",
            steps: [
              { say: "Buscamos entonces los puntos que están a más de 2 del 3: los de fuera del intervalo." },
              { say: "Nos quedan dos trozos, uno por la izquierda y otro por la derecha.", tex: String.raw`x < 1 \qquad x > 5` },
            ],
            result: { say: "Con «mayor que» la solución es lo de fuera: x < 1 o x > 5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-abs-parentesis",
            question: "¿Por qué el intervalo va con paréntesis y no con corchetes?",
            steps: [
              { say: "Miramos los extremos: el 1 y el 5 están justo a distancia 2 del 3.", tex: String.raw`|1 - 3| = 2` },
              { say: "Comprobamos que no cumplen la desigualdad, porque piden menos de 2, no 2." },
              { say: "Usamos paréntesis para decir que los extremos no entran; con corchete sí entrarían." },
            ],
            result: { say: "Paréntesis porque la desigualdad es estricta: 1 y 5 se quedan fuera." },
          },
          {
            id: "num-abs-entorno",
            question: "¿Qué es un entorno de centro 3 y radio 2?",
            steps: [
              { say: "Llamamos entorno al intervalo de puntos que están a menos de una distancia r de un centro a." },
              { say: "Calculamos sus extremos restando y sumando el radio al centro.", tex: String.raw`(a - r,\ a + r)` },
              { say: "Sustituimos a = 3 y r = 2.", tex: String.raw`(3 - 2,\ 3 + 2) = (1,\ 5)` },
            ],
            result: { say: "Es otra forma de nombrar el mismo intervalo: (1, 5).", tex: String.raw`E(3,\ 2) = (1,\ 5)` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "num-abs-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Probamos un número de dentro, el 4.", tex: String.raw`|4 - 3| = 1 < 2` },
              { say: "Probamos uno de fuera, el 6.", tex: String.raw`|6 - 3| = 3` },
              { say: "Vemos que el 4 cumple y el 6 no, como esperábamos." },
            ],
            result: { say: "Los de dentro de (1, 5) cumplen y los de fuera no: la solución es correcta." },
          },
        ],
      },
    ],
  },

  // 2 · Producto de complejos: (3 + 2i)(1 − i) = 5 − i.
  {
    id: "e1b-numeros-producto-complejos",
    setId: "e1b-numeros",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-prod-que-es-i",
            question: "¿Qué es la i?",
            steps: [
              { say: "Buscamos un número que al cuadrado dé −1; entre los reales no existe ninguno." },
              { say: "Lo inventamos y lo llamamos i, la unidad imaginaria.", tex: String.raw`i^2 = -1` },
              {
                say: "Con él escribimos los complejos: una parte real y una parte imaginaria.",
                tex: String.raw`a + bi`,
                note: "En 3 + 2i, la parte real es 3 y la imaginaria es 2.",
              },
            ],
            result: { say: "i es el número cuyo cuadrado vale −1.", tex: String.raw`i^2 = -1` },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-prod-cuatro-terminos",
            question: "¿De dónde salen los cuatro términos?",
            steps: [
              { say: "Multiplicamos cada término del primer paréntesis por cada término del segundo." },
              { say: "Multiplicamos el 3 por 1 y por −i.", tex: String.raw`3 \cdot 1 = 3 \qquad 3 \cdot (-i) = -3i` },
              { say: "Multiplicamos el 2i por 1 y por −i.", tex: String.raw`2i \cdot 1 = 2i \qquad 2i \cdot (-i) = -2i^2` },
              { say: "Juntamos los cuatro.", tex: String.raw`3 - 3i + 2i - 2i^2` },
            ],
            result: { say: "Es la propiedad distributiva, igual que con (a + b)(c + d)." },
          },
          {
            id: "num-prod-i-como-x",
            question: "¿Puedo tratar la i como si fuera una x?",
            steps: [
              { say: "Operamos con i igual que con una letra: sumamos, restamos y multiplicamos de la misma forma." },
              {
                say: "Solo añadimos una regla al final: cada i² la cambiamos por −1.",
                note: "Con una x no podríamos simplificar x²; con la i sí, porque sabemos cuánto vale su cuadrado.",
              },
            ],
            result: { say: "Sí: operamos como con polinomios en i y luego cambiamos i² por −1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-prod-menos-2i2",
            question: "¿Por qué −2i² se convierte en +2?",
            steps: [
              { say: "Sustituimos i² por −1.", tex: String.raw`-2i^2 = -2 \cdot (-1)` },
              { say: "Multiplicamos: menos por menos es más.", tex: String.raw`-2 \cdot (-1) = 2` },
            ],
            result: { say: "Al cambiar i² por −1, el signo se da la vuelta.", tex: String.raw`-2i^2 = 2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-prod-juntar",
            question: "¿Por qué no se pueden sumar el 5 y la i?",
            steps: [
              { say: "Separamos los términos sin i (parte real) y los que llevan i (parte imaginaria).", tex: String.raw`3 + 2 \qquad -3i + 2i` },
              { say: "Sumamos cada grupo por su lado.", tex: String.raw`5 \qquad -i` },
              {
                say: "Vemos que 5 y −i son de tipos distintos, como 5 y −x: no se pueden juntar más.",
              },
            ],
            result: { say: "El resultado se queda como parte real más parte imaginaria.", tex: String.raw`5 - i` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "num-prod-otro-orden",
            question: "¿Daría lo mismo multiplicar en el otro orden?",
            steps: [
              { say: "Multiplicamos (1 − i)(3 + 2i).", tex: String.raw`3 + 2i - 3i - 2i^2` },
              { say: "Cambiamos i² por −1 y juntamos.", tex: String.raw`3 + 2 - i = 5 - i` },
            ],
            result: { say: "Sí: el producto de complejos es conmutativo, como el de reales." },
          },
        ],
      },
    ],
  },

  // 3 · Cociente de complejos: (2 + i)/(1 − i) = 1/2 + (3/2)i.
  {
    id: "e1b-numeros-cociente-complejos",
    setId: "e1b-numeros",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-coc-forma-binomica",
            question: "¿Qué significa «en forma binómica»?",
            steps: [
              { say: "Llamamos forma binómica a escribir el complejo como a + bi, con a y b reales." },
              { say: "Necesitamos quitar la i del denominador para poder separar las dos partes." },
            ],
            result: { say: "Nos piden el resultado como parte real más parte imaginaria, sin i abajo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-coc-conjugado",
            question: "¿Qué es el conjugado?",
            steps: [
              { say: "Cambiamos el signo de la parte imaginaria y dejamos igual la real.", tex: String.raw`1 - i \ \to \ 1 + i` },
              { say: "En el plano, lo vemos como el reflejo del número respecto del eje real." },
            ],
            result: { say: "El conjugado de 1 − i es 1 + i." },
          },
          {
            id: "num-coc-por-que-conjugado",
            question: "¿Por qué multiplicamos justo por el conjugado?",
            steps: [
              {
                say: "Multiplicamos un complejo por su conjugado y vemos que la i desaparece.",
                tex: String.raw`(1 - i)(1 + i) = 1 + i - i - i^2 = 1 + 1 = 2`,
              },
              {
                say: "Es la suma por diferencia: nos queda un cuadrado menos otro.",
                tex: String.raw`(a - bi)(a + bi) = a^2 + b^2`,
              },
            ],
            result: { say: "El conjugado convierte el denominador en un número real." },
          },
          {
            id: "num-coc-no-cambia",
            question: "¿No cambia el resultado al multiplicar arriba y abajo?",
            steps: [
              { say: "Multiplicamos numerador y denominador por lo mismo, que es como multiplicar por 1.", tex: String.raw`\frac{1 + i}{1 + i} = 1` },
              { say: "Lo comparamos con las fracciones: 1/2 y 2/4 valen lo mismo.", tex: String.raw`\frac{1}{2} = \frac{1 \cdot 2}{2 \cdot 2}` },
            ],
            result: { say: "El valor de la fracción no cambia; solo cambia su aspecto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-coc-numerador",
            question: "¿Cómo sale 1 + 3i arriba?",
            steps: [
              { say: "Multiplicamos (2 + i)(1 + i) término a término.", tex: String.raw`2 + 2i + i + i^2` },
              { say: "Cambiamos i² por −1.", tex: String.raw`2 + 2i + i - 1` },
              { say: "Juntamos parte real e imaginaria.", tex: String.raw`(2 - 1) + (2 + 1)\,i = 1 + 3i` },
            ],
            result: { say: "El numerador queda 1 + 3i.", tex: String.raw`(2 + i)(1 + i) = 1 + 3i` },
          },
          {
            id: "num-coc-denominador",
            question: "¿Por qué 1 − i² da 2?",
            steps: [
              { say: "Sustituimos i² por −1.", tex: String.raw`1 - i^2 = 1 - (-1)` },
              { say: "Restamos un negativo, que es lo mismo que sumar.", tex: String.raw`1 + 1 = 2` },
            ],
            result: { say: "Abajo queda un número real: 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-coc-separar",
            question: "¿Por qué podemos separar la fracción en dos?",
            steps: [
              { say: "Repartimos el denominador entre los dos sumandos del numerador.", tex: String.raw`\frac{1 + 3i}{2} = \frac{1}{2} + \frac{3i}{2}` },
              { say: "Sacamos la i fuera de la fracción para que se vea la parte imaginaria.", tex: String.raw`\frac{1}{2} + \frac{3}{2}\,i` },
            ],
            result: { say: "Dividir una suma es dividir cada sumando: así se ven las dos partes." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "num-coc-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Multiplicamos el resultado por el denominador; tendríamos que recuperar 2 + i." },
              {
                say: "Escribimos el resultado como (1 + 3i)/2 y multiplicamos por (1 − i).",
                tex: String.raw`\frac{(1 + 3i)(1 - i)}{2} = \frac{1 - i + 3i - 3i^2}{2}`,
              },
              { say: "Cambiamos i² por −1 y operamos.", tex: String.raw`\frac{1 + 3 + 2i}{2} = \frac{4 + 2i}{2} = 2 + i` },
            ],
            result: { say: "Nos sale 2 + i, el numerador del enunciado: el cociente está bien." },
          },
        ],
      },
    ],
  },

  // 4 · Forma polar: 1 + √3 i = 2 con argumento 60°.
  {
    id: "e1b-numeros-forma-polar",
    setId: "e1b-numeros",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-polar-que-es",
            question: "¿Qué es la forma polar?",
            steps: [
              { say: "Dibujamos el complejo a + bi como el punto (a, b) del plano." },
              {
                say: "En vez de dar sus coordenadas, damos la distancia al origen (módulo) y el ángulo con el eje real (argumento).",
              },
              { say: "Lo escribimos con el módulo y el argumento como subíndice.", tex: String.raw`r_{\alpha}` },
            ],
            result: { say: "Es localizar el complejo por distancia y ángulo, en vez de por sus dos coordenadas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-polar-pitagoras",
            question: "¿Por qué el módulo se calcula así?",
            steps: [
              { say: "Situamos z en el punto (1, raíz de 3): 1 hacia la derecha y raíz de 3 hacia arriba." },
              { say: "Vemos un triángulo rectángulo con catetos 1 y raíz de 3; el módulo es la hipotenusa." },
              { say: "Aplicamos Pitágoras.", tex: String.raw`|z|^2 = 1^2 + (\sqrt{3})^2` },
            ],
            result: { say: "El módulo es la hipotenusa del triángulo: Pitágoras.", tex: String.raw`|z| = \sqrt{a^2 + b^2}` },
          },
          {
            id: "num-polar-raiz-cuadrado",
            question: "¿Cuánto vale (√3)²?",
            steps: [
              { say: "Recordamos que la raíz cuadrada y el cuadrado se deshacen.", tex: String.raw`(\sqrt{3})^2 = 3` },
              { say: "Sumamos con el otro cateto.", tex: String.raw`1 + 3 = 4 \qquad \sqrt{4} = 2` },
            ],
            result: { say: "(raíz de 3)² = 3, así que el módulo es 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-polar-tangente",
            question: "¿Por qué usamos la tangente?",
            steps: [
              { say: "Miramos el triángulo desde el ángulo α: el cateto opuesto es raíz de 3 y el contiguo es 1." },
              { say: "Usamos la tangente, que es opuesto entre contiguo.", tex: String.raw`\operatorname{tg}\alpha = \frac{b}{a} = \frac{\sqrt{3}}{1}` },
            ],
            result: { say: "La tangente relaciona directamente la parte imaginaria con la real." },
          },
          {
            id: "num-polar-60",
            question: "¿Cómo sé que es 60° sin calculadora?",
            steps: [
              { say: "Recordamos las tangentes de los ángulos notables.", tex: String.raw`\operatorname{tg} 30^{\circ} = \frac{\sqrt{3}}{3} \qquad \operatorname{tg} 45^{\circ} = 1 \qquad \operatorname{tg} 60^{\circ} = \sqrt{3}` },
              { say: "Vemos que raíz de 3 es la de 60°." },
            ],
            result: { say: "Tangente raíz de 3 es la de 60°, un ángulo notable." },
          },
          {
            id: "num-polar-cuadrante",
            question: "¿Por qué importa el cuadrante?",
            steps: [
              {
                say: "Vemos que 240° también tiene tangente raíz de 3: hay dos ángulos con la misma tangente.",
                tex: String.raw`\operatorname{tg} 240^{\circ} = \sqrt{3}`,
              },
              { say: "Miramos los signos: parte real 1 positiva, imaginaria raíz de 3 positiva, así que z está arriba a la derecha." },
              { say: "Nos quedamos con el ángulo del primer cuadrante.", tex: String.raw`\alpha = 60^{\circ}` },
            ],
            result: {
              say: "La tangente no distingue entre α y α + 180°; el cuadrante decide cuál es.",
            },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-polar-notacion",
            question: "¿Qué significa el 60° pequeño abajo?",
            steps: [
              { say: "Escribimos el módulo grande y el argumento como subíndice.", tex: String.raw`2_{60^{\circ}}` },
              { say: "Lo leemos como «2 con argumento 60°»: no es una multiplicación." },
            ],
            result: { say: "Es la notación del módulo y el argumento juntos." },
          },
          {
            id: "num-polar-volver",
            question: "¿Cómo vuelvo de la forma polar a la binómica?",
            steps: [
              { say: "Calculamos la parte real con el coseno.", tex: String.raw`2 \cos 60^{\circ} = 2 \cdot \frac{1}{2} = 1` },
              { say: "Calculamos la parte imaginaria con el seno.", tex: String.raw`2 \operatorname{sen} 60^{\circ} = 2 \cdot \frac{\sqrt{3}}{2} = \sqrt{3}` },
            ],
            result: { say: "Recuperamos 1 + raíz de 3 i: la forma polar está bien.", tex: String.raw`r_{\alpha} = r\cos\alpha + r\operatorname{sen}\alpha\ i` },
          },
        ],
      },
    ],
  },

  // 5 · Raíces cúbicas de 8: 2, −1 + √3 i, −1 − √3 i.
  {
    id: "e1b-numeros-raices-cubicas",
    setId: "e1b-numeros",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-raices-tres",
            question: "¿Cómo va a tener 8 tres raíces cúbicas, si es 2?",
            steps: [
              { say: "Buscamos entre los reales y solo encontramos el 2.", tex: String.raw`2^3 = 8` },
              {
                say: "Ampliamos a los complejos: aparecen dos números más que al cubo también dan 8.",
                note: "En los complejos, todo número distinto de 0 tiene exactamente n raíces n-ésimas.",
              },
            ],
            result: { say: "En los reales hay una; en los complejos hay tres." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-raices-8-polar",
            question: "¿Por qué 8 tiene argumento 0°?",
            steps: [
              { say: "Situamos el 8 en el plano: está en el eje real, a la derecha del origen." },
              { say: "Medimos el ángulo desde el eje real positivo: es 0°, y la distancia es 8.", tex: String.raw`8 = 8_{0^{\circ}}` },
            ],
            result: { say: "Un real positivo tiene argumento 0°." },
          },
          {
            id: "num-raices-modulo",
            question: "¿Por qué el módulo de las raíces es la raíz cúbica de 8?",
            steps: [
              { say: "Recordamos que al multiplicar complejos en polar, los módulos se multiplican." },
              { say: "Elevamos una raíz al cubo: su módulo queda elevado al cubo, y tiene que dar 8.", tex: String.raw`r^3 = 8` },
              { say: "Despejamos r.", tex: String.raw`r = \sqrt[3]{8} = 2` },
            ],
            result: { say: "Las tres raíces están a distancia 2 del origen.", tex: String.raw`r = 2` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-raices-360k",
            question: "¿De dónde sale el 360° k?",
            steps: [
              { say: "Recordamos que al elevar al cubo, el argumento se multiplica por 3: tiene que dar el de 8." },
              {
                say: "Notamos que 0°, 360° y 720° son el mismo ángulo: dar vueltas enteras no cambia el punto.",
                tex: String.raw`3\alpha = 0^{\circ} + 360^{\circ}\,k`,
              },
              { say: "Despejamos α.", tex: String.raw`\alpha = \frac{0^{\circ} + 360^{\circ}\,k}{3}` },
            ],
            result: { say: "El 360° k recoge todas las vueltas que acaban en el mismo sitio." },
          },
          {
            id: "num-raices-k",
            question: "¿Qué valores le damos a k?",
            steps: [
              { say: "Damos k = 0, 1 y 2.", tex: String.raw`0^{\circ} \qquad 120^{\circ} \qquad 240^{\circ}` },
              { say: "Probamos k = 3 y vemos que da 360°, que es otra vez 0°.", tex: String.raw`\frac{1080^{\circ}}{3} = 360^{\circ}` },
            ],
            result: { say: "Bastan k = 0, 1 y 2: a partir de ahí se repiten." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-raices-binomica",
            question: "¿Cómo sale −1 + √3 i?",
            steps: [
              { say: "Calculamos la parte real con el coseno de 120°.", tex: String.raw`2 \cos 120^{\circ} = 2 \cdot \left(-\frac{1}{2}\right) = -1` },
              { say: "Calculamos la parte imaginaria con el seno.", tex: String.raw`2 \operatorname{sen} 120^{\circ} = 2 \cdot \frac{\sqrt{3}}{2} = \sqrt{3}` },
              {
                say: "Hacemos lo mismo con 240°: el coseno es igual y el seno cambia de signo.",
                tex: String.raw`2_{240^{\circ}} = -1 - \sqrt{3}\,i`,
              },
            ],
            result: { say: "Pasamos de polar a binómica con el coseno y el seno." },
          },
          {
            id: "num-raices-triangulo",
            question: "¿Por qué forman un triángulo equilátero?",
            steps: [
              { say: "Vemos que las tres están a distancia 2 del origen: sobre la misma circunferencia." },
              { say: "Notamos que están separadas por el mismo ángulo, 120°.", tex: String.raw`\frac{360^{\circ}}{3} = 120^{\circ}` },
              { say: "Unimos tres puntos repartidos por igual en una circunferencia y nos sale un triángulo regular." },
            ],
            result: { say: "Mismo radio y mismo ángulo entre ellas: los vértices de un triángulo equilátero." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "num-raices-comprobar",
            question: "¿Cómo compruebo que −1 + √3 i al cubo da 8?",
            steps: [
              { say: "Lo pasamos a polar: es 2 con argumento 120°." },
              { say: "Elevamos al cubo: módulo al cubo y argumento por 3.", tex: String.raw`(2_{120^{\circ}})^3 = 8_{360^{\circ}}` },
              { say: "Vemos que 360° es una vuelta entera, como 0°.", tex: String.raw`8_{360^{\circ}} = 8_{0^{\circ}} = 8` },
            ],
            result: { say: "Da 8: es una raíz cúbica de 8." },
          },
        ],
      },
    ],
  },

  // 6 · Propiedades de los logaritmos: log₂ 32 − log₃ (1/9) + log 0,01 = 5.
  {
    id: "e1b-numeros-logaritmos",
    setId: "e1b-numeros",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "num-log-que-es",
            question: "¿Qué es un logaritmo?",
            steps: [
              { say: "Nos preguntamos a qué exponente hay que elevar la base para obtener el número." },
              { say: "Lo escribimos así.", tex: String.raw`\log_a b = c \iff a^c = b` },
              { say: "Lo vemos con un ejemplo.", tex: String.raw`\log_2 8 = 3 \qquad 2^3 = 8` },
            ],
            result: { say: "Un logaritmo es un exponente." },
          },
          {
            id: "num-log-sin-base",
            question: "¿Qué base tiene log 0,01 si no pone ninguna?",
            steps: [
              { say: "Entendemos que, cuando no se escribe la base, es 10: el logaritmo decimal.", tex: String.raw`\log 0{,}01 = \log_{10} 0{,}01` },
            ],
            result: { say: "Sin base escrita, la base es 10." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "num-log-32",
            question: "¿Cómo sé que es 5?",
            steps: [
              { say: "Vamos multiplicando 2 por sí mismo hasta llegar a 32.", tex: String.raw`2,\ 4,\ 8,\ 16,\ 32` },
              { say: "Contamos cuántos doses hemos usado: cinco.", tex: String.raw`2^5 = 32` },
            ],
            result: { say: "El exponente que convierte 2 en 32 es 5.", tex: String.raw`\log_2 32 = 5` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "num-log-negativo",
            question: "¿Por qué 1/9 es 3 elevado a −2?",
            steps: [
              { say: "Escribimos 9 como potencia de 3.", tex: String.raw`9 = 3^2` },
              { say: "Recordamos que un exponente negativo da el inverso.", tex: String.raw`3^{-2} = \frac{1}{3^2} = \frac{1}{9}` },
              { say: "Leemos el exponente.", tex: String.raw`\log_3 3^{-2} = -2` },
            ],
            result: { say: "El inverso de una potencia lleva el exponente con signo menos." },
          },
          {
            id: "num-log-puede-negativo",
            question: "¿Un logaritmo puede ser negativo?",
            steps: [
              { say: "Recordamos que el logaritmo es un exponente, y los exponentes pueden ser negativos." },
              { say: "Vemos que sale negativo cuando el número está entre 0 y 1 (con base mayor que 1).", tex: String.raw`\log_3 \tfrac{1}{9} = -2` },
              {
                say: "Lo que no puede ser negativo es el número del que sacamos el logaritmo.",
                note: "Ninguna potencia de una base positiva da 0 o un número negativo.",
              },
            ],
            result: { say: "Sí: el resultado puede ser negativo; el número de dentro no." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "num-log-001",
            question: "¿Por qué 0,01 es 10 elevado a −2?",
            steps: [
              { say: "Escribimos 0,01 como fracción.", tex: String.raw`0{,}01 = \frac{1}{100}` },
              { say: "Escribimos 100 como potencia de 10 y pasamos el exponente arriba con signo menos.", tex: String.raw`\frac{1}{10^2} = 10^{-2}` },
            ],
            result: { say: "0,01 es 10 elevado a −2, así que su logaritmo decimal es −2.", tex: String.raw`\log 0{,}01 = -2` },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "num-log-signos",
            question: "¿Por qué el −2 del medio acaba sumando?",
            steps: [
              { say: "Restamos el segundo logaritmo, que vale −2.", tex: String.raw`5 - (-2) = 5 + 2 = 7` },
              { say: "Sumamos el tercero, que también vale −2.", tex: String.raw`7 + (-2) = 5` },
            ],
            result: { say: "Restar un negativo es sumar; los dos −2 se anulan entre sí.", tex: String.raw`5 + 2 - 2 = 5` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "num-log-calculadora",
            question: "¿Puedo comprobarlo con la calculadora?",
            steps: [
              { say: "Calculamos log 0,01 directamente con la tecla log: sale −2." },
              {
                say: "Para otras bases, dividimos logaritmos decimales: es el cambio de base.",
                tex: String.raw`\log_2 32 = \frac{\log 32}{\log 2} = 5`,
              },
            ],
            result: { say: "Sí: con el cambio de base comprobamos cada logaritmo." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-numeros-distancia",
    setId: "e1b-numeros",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nb1-distancia-1a",
            question: "¿Por qué el valor absoluto?",
            steps: [
              { say: "Medimos la distancia sin signo: da igual a qué lado esté el número." },
            ],
            result: { say: "|x + 3| = 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nb1-distancia-2a",
            question: "¿Por qué dos casos?",
            steps: [
              { say: "Pensamos qué números tienen valor absoluto 6: el 6 y el −6." },
            ],
            result: { say: "Dos ecuaciones de primer grado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nb1-distancia-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Contamos en la recta: de −3 a 3 hay 6 pasos, y de −3 a −9, también." },
            ],
            result: { say: "Uno a cada lado." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-numeros-inverso",
    setId: "e1b-numeros",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nb1-inverso-1a",
            question: "¿Por qué el conjugado?",
            steps: [
              { say: "Buscamos quitar la i del denominador, y un complejo por su conjugado da un número real." },
            ],
            result: { say: "Igual que racionalizar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nb1-inverso-2a",
            question: "¿Por qué + 9?",
            steps: [
              { say: "Calculamos −(3i)² = −9i² = +9, porque i² = −1." },
            ],
            result: { say: "13." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nb1-inverso-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos (2 + 3i)(2 − 3i) y dividimos entre 13: nos da 1." },
            ],
            result: { say: "Es el inverso." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-numeros-parte-real",
    setId: "e1b-numeros",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nb1-parte-real-1a",
            question: "¿Cómo multiplico?",
            steps: [
              { say: "Multiplicamos cada término del primero por cada uno del segundo." },
            ],
            result: { say: "Cuatro productos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nb1-parte-real-2a",
            question: "¿Por qué −i² es +1?",
            steps: [
              { say: "Sustituimos i² por −1: menos por menos da más." },
            ],
            result: { say: "Parte real 2a + 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nb1-parte-real-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sustituimos a = 1/3: la parte real es 5/3 y la imaginaria, 2 − 1/3 = 5/3." },
            ],
            result: { say: "Coinciden." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-numeros-richter",
    setId: "e1b-numeros",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nb1-richter-1a",
            question: "¿Por qué 9 y 6?",
            steps: [
              { say: "Multiplicamos 1,5 por cada magnitud: 1,5 · 6 y 1,5 · 4." },
            ],
            result: { say: "20,4 y 17,4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nb1-richter-2a",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Usamos la propiedad log a − log b = log (a/b): así comparamos las energías." },
            ],
            result: { say: "Cociente con logaritmo 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nb1-richter-3a",
            question: "¿Qué significa?",
            steps: [
              { say: "Interpretamos: cada punto de magnitud multiplica la energía por unas 31 veces, y dos puntos, por mil." },
            ],
            result: { say: "10³ = 1 000." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-numeros-raices-cuartas",
    setId: "e1b-numeros",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "nb1-raices-cuartas-1a",
            question: "¿Por qué 180°?",
            steps: [
              { say: "Situamos −16 en el plano: está sobre el eje real negativo." },
            ],
            result: { say: "16 con argumento 180°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "nb1-raices-cuartas-2a",
            question: "¿Por qué raíz cuarta?",
            steps: [
              { say: "Recordamos que al elevar a 4 el módulo se eleva a 4: deshacemos con la raíz cuarta." },
            ],
            result: { say: "Módulo 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "nb1-raices-cuartas-3a",
            question: "¿Por qué sumamos 360° k?",
            steps: [
              { say: "Damos vueltas completas antes de dividir entre 4, para sacar las cuatro raíces." },
            ],
            result: { say: "k = 0, 1, 2, 3." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "nb1-raices-cuartas-4a",
            question: "¿Por qué raíz de 2?",
            steps: [
              { say: "Calculamos 2 · cos 45°: dos por raíz de 2 entre 2." },
            ],
            result: { say: "Un cuadrado de vértices en las diagonales." },
          },
        ],
      },
    ],
  },
];
