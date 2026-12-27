import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Geometría: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-geometria` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_GEOMETRIA: ExerciseDoubts[] = [
  // 1 · Producto escalar y ángulo: u = (3, 4), v = (2, −1) → u · v = 2, α ≈ 79,7°.
  {
    id: "e1b-geometria-producto-escalar",
    setId: "e1b-geometria",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-escalar-que-es",
            question: "¿Qué es el producto escalar?",
            steps: [
              { say: "Multiplicamos dos vectores y obtenemos un número, no otro vector: por eso se llama escalar." },
              {
                say: "Lo calculamos de dos formas que dan lo mismo: con componentes o con módulos y ángulo.",
                tex: String.raw`\vec u \cdot \vec v = u_1 v_1 + u_2 v_2 = |\vec u|\,|\vec v| \cos\alpha`,
              },
            ],
            result: { say: "Es un número que mezcla la longitud de los vectores y el ángulo que forman." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-escalar-componentes",
            question: "¿Por qué se multiplica componente por componente?",
            steps: [
              { say: "Multiplicamos las primeras componentes entre sí.", tex: String.raw`3 \cdot 2 = 6` },
              { say: "Multiplicamos las segundas entre sí.", tex: String.raw`4 \cdot (-1) = -4` },
              { say: "Sumamos los dos productos.", tex: String.raw`6 + (-4) = 2` },
            ],
            result: { say: "Es la expresión del producto escalar en coordenadas: x con x, y con y, y se suma." },
          },
          {
            id: "geo-escalar-signo",
            question: "¿Qué me dice que salga positivo?",
            steps: [
              { say: "Miramos el signo del coseno en la fórmula: los módulos siempre son positivos." },
              { say: "Deducimos que si el producto escalar es positivo, el coseno también, y el ángulo es agudo." },
              { say: "Vemos también que si saliera 0, el ángulo sería de 90°, y si fuera negativo, obtuso." },
            ],
            result: { say: "Positivo: los vectores forman un ángulo menor de 90°." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-escalar-modulo-u",
            question: "¿Cómo sale |u| = 5?",
            steps: [
              { say: "Aplicamos Pitágoras a las componentes.", tex: String.raw`|\vec u| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16}` },
              { say: "Hacemos la raíz.", tex: String.raw`\sqrt{25} = 5` },
            ],
            result: { say: "El módulo es la longitud del vector, por Pitágoras.", tex: String.raw`|\vec u| = 5` },
          },
          {
            id: "geo-escalar-modulo-v",
            question: "¿Por qué |v| = √5 si tiene un −1?",
            steps: [
              { say: "Elevamos al cuadrado cada componente: el signo desaparece.", tex: String.raw`(-1)^2 = 1` },
              { say: "Sumamos y hacemos la raíz.", tex: String.raw`|\vec v| = \sqrt{4 + 1} = \sqrt{5}` },
            ],
            result: { say: "Al elevar al cuadrado, el signo no importa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geo-escalar-despejar",
            question: "¿De dónde sale la fórmula del coseno?",
            steps: [
              { say: "Partimos de la definición geométrica.", tex: String.raw`\vec u \cdot \vec v = |\vec u|\,|\vec v| \cos\alpha` },
              { say: "Despejamos el coseno dividiendo entre los dos módulos.", tex: String.raw`\cos\alpha = \frac{\vec u \cdot \vec v}{|\vec u|\,|\vec v|}` },
              { say: "Sustituimos.", tex: String.raw`\cos\alpha = \frac{2}{5\sqrt{5}}` },
            ],
            result: { say: "Igualamos las dos formas del producto escalar y despejamos el coseno." },
          },
          {
            id: "geo-escalar-arccos",
            question: "¿Qué es el arcocoseno?",
            steps: [
              { say: "Buscamos el ángulo cuyo coseno es 0,179: hacemos la operación inversa del coseno." },
              { say: "Usamos la tecla de arcocoseno de la calculadora, en modo grados.", tex: String.raw`\alpha \approx 79{,}7^{\circ}` },
            ],
            result: { say: "El arcocoseno da el ángulo a partir de su coseno." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-escalar-sentido",
            question: "¿Tiene sentido un ángulo casi recto?",
            steps: [
              { say: "Comparamos el producto escalar, 2, con el producto de los módulos, unos 11,18." },
              { say: "Vemos que 2 es pequeño a su lado: el coseno está cerca de 0, y el ángulo cerca de 90°." },
            ],
            result: { say: "Sí: un producto escalar pequeño indica vectores casi perpendiculares." },
          },
        ],
      },
    ],
  },

  // 2 · Ecuaciones de una recta: A(1, 2), v = (3, 1) → x − 3y + 5 = 0.
  {
    id: "e1b-geometria-recta",
    setId: "e1b-geometria",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-recta-director",
            question: "¿Qué es el vector director?",
            steps: [
              { say: "Tomamos un vector que apunta en la dirección de la recta." },
              { say: "Con un punto y ese vector ya sabemos por dónde pasa la recta y hacia dónde va." },
            ],
            result: { say: "El vector director marca la dirección de la recta." },
          },
          {
            id: "geo-recta-tres",
            question: "¿Por qué tres ecuaciones para la misma recta?",
            steps: [
              { say: "Escribimos la misma recta de tres maneras; cada una es más cómoda para algo." },
              { say: "Usamos las paramétricas para ir dando puntos, la continua para ver punto y vector, y la general para comparar rectas o calcular distancias." },
            ],
            result: { say: "Son la misma recta con tres formatos distintos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-recta-t",
            question: "¿Qué es la t?",
            steps: [
              { say: "Llamamos parámetro a la t: un número que podemos ir cambiando." },
              { say: "Damos t = 0 y nos sale el punto A.", tex: String.raw`(1 + 0,\ 2 + 0) = (1,\ 2)` },
              { say: "Damos t = 1 y avanzamos un vector entero.", tex: String.raw`(1 + 3,\ 2 + 1) = (4,\ 3)` },
            ],
            result: { say: "Cada valor de t da un punto de la recta." },
          },
          {
            id: "geo-recta-de-donde",
            question: "¿De dónde salen el 3 y el 1 que acompañan a t?",
            steps: [
              { say: "Escribimos punto más t por el vector.", tex: String.raw`(x,\ y) = (1,\ 2) + t\,(3,\ 1)` },
              { say: "Separamos por coordenadas.", tex: String.raw`x = 1 + 3t \qquad y = 2 + t` },
            ],
            result: { say: "Son las componentes del vector director." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-recta-continua",
            question: "¿Cómo se pasa a la continua?",
            steps: [
              { say: "Despejamos t de la primera.", tex: String.raw`t = \frac{x - 1}{3}` },
              { say: "Despejamos t de la segunda.", tex: String.raw`t = \frac{y - 2}{1}` },
              { say: "Igualamos, porque las dos son la misma t.", tex: String.raw`\frac{x - 1}{3} = \frac{y - 2}{1}` },
            ],
            result: { say: "Eliminamos el parámetro igualando las dos t." },
          },
          {
            id: "geo-recta-dividir-1",
            question: "¿Para qué dejamos el /1 si no hace nada?",
            steps: [
              { say: "Lo dejamos para que se vea el vector director en los denominadores: (3, 1)." },
            ],
            result: { say: "Es por forma: en la continua se leen el punto arriba y el vector abajo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geo-recta-cruz",
            question: "¿Cómo sale x − 3y + 5 = 0?",
            steps: [
              { say: "Multiplicamos en cruz.", tex: String.raw`1 \cdot (x - 1) = 3\,(y - 2)` },
              { say: "Quitamos paréntesis.", tex: String.raw`x - 1 = 3y - 6` },
              { say: "Pasamos todo a la izquierda.", tex: String.raw`x - 3y - 1 + 6 = 0` },
              { say: "Juntamos los números.", tex: String.raw`x - 3y + 5 = 0` },
            ],
            result: { say: "Operamos la continua hasta dejar Ax + By + C = 0." },
          },
          {
            id: "geo-recta-comprobar",
            question: "¿Cómo compruebo que está bien?",
            steps: [
              { say: "Sustituimos el punto A(1, 2).", tex: String.raw`1 - 6 + 5 = 0` },
              { say: "Sustituimos otro punto de la recta, el (4, 3).", tex: String.raw`4 - 9 + 5 = 0` },
            ],
            result: { say: "Los dos puntos cumplen la ecuación general: está bien." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-recta-vector-general",
            question: "¿Se ve el vector director en la general?",
            steps: [
              { say: "Leemos A = 1 y B = −3 en Ax + By + C = 0." },
              { say: "Formamos el vector (−B, A), que es director.", tex: String.raw`(-B,\ A) = (3,\ 1)` },
            ],
            result: { say: "Sí: (−B, A) da el vector director, el mismo del enunciado." },
          },
        ],
      },
    ],
  },

  // 3 · Posición relativa: r: 2x − y + 1 = 0, s: 4x − 2y + 5 = 0 → paralelas.
  {
    id: "e1b-geometria-posicion",
    setId: "e1b-geometria",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-pos-casos",
            question: "¿Qué posiciones puede haber?",
            steps: [
              { say: "Distinguimos tres casos para dos rectas del plano." },
              { say: "Llamamos secantes a las que se cortan en un punto, paralelas a las que no se cortan nunca y coincidentes a las que son la misma." },
            ],
            result: { say: "Secantes, paralelas o coincidentes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-pos-por-que-comparar",
            question: "¿Por qué comparamos los coeficientes de x e y?",
            steps: [
              { say: "Usamos que A y B dan la dirección de la recta: (−B, A) es un vector director." },
              { say: "Escribimos los vectores de las dos rectas.", tex: String.raw`r: (1,\ 2) \qquad s: (2,\ 4)` },
              { say: "Vemos que uno es el doble del otro: tienen la misma dirección." },
            ],
            result: { say: "Si A y B son proporcionales, las rectas tienen la misma dirección." },
          },
          {
            id: "geo-pos-signos",
            question: "¿Por qué −1/−2 da 1/2?",
            steps: [
              { say: "Dividimos dos negativos: el resultado es positivo.", tex: String.raw`\frac{-1}{-2} = \frac{1}{2}` },
            ],
            result: { say: "Menos entre menos es más." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-pos-independiente",
            question: "¿Por qué miramos el término independiente?",
            steps: [
              { say: "Multiplicamos r por 2 para compararla con s.", tex: String.raw`4x - 2y + 2 = 0 \qquad 4x - 2y + 5 = 0` },
              { say: "Vemos que la parte de x e y es igual, pero un número es 2 y el otro 5." },
              {
                say: "Restamos y llegamos a algo imposible: no hay ningún punto en las dos a la vez.",
                tex: String.raw`(4x - 2y + 2) - (4x - 2y + 5) = 0 \ \to \ -3 = 0`,
              },
            ],
            result: { say: "Misma dirección pero distinto término independiente: no se tocan." },
          },
          {
            id: "geo-pos-coincidentes",
            question: "¿Y si también fuera 1/2?",
            steps: [
              { say: "Ponemos, por ejemplo, s: 4x − 2y + 2 = 0.", tex: String.raw`\frac{2}{4} = \frac{-1}{-2} = \frac{1}{2}` },
              { say: "Vemos que s sería r multiplicada por 2: la misma recta." },
            ],
            result: { say: "Si los tres cocientes son iguales, las rectas son coincidentes." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-pos-pendiente",
            question: "¿Puedo verlo con las pendientes?",
            steps: [
              { say: "Despejamos y en las dos.", tex: String.raw`r: y = 2x + 1 \qquad s: y = 2x + \frac{5}{2}` },
              { say: "Vemos la misma pendiente, 2, y distinta ordenada en el origen." },
            ],
            result: { say: "Sí: misma pendiente y distinto corte con el eje y, luego paralelas." },
          },
        ],
      },
    ],
  },

  // 4 · Distancia de P(3, 1) a 3x + 4y − 3 = 0 → 2.
  {
    id: "e1b-geometria-distancia",
    setId: "e1b-geometria",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-dist-cual",
            question: "¿Qué distancia, si hay muchos puntos en la recta?",
            steps: [
              { say: "Tomamos la menor de todas: la que va del punto a la recta en perpendicular." },
              { say: "Notamos que cualquier otro camino es más largo, porque sería la hipotenusa de un triángulo rectángulo." },
            ],
            result: { say: "La distancia a una recta es la del camino perpendicular, la más corta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-dist-letras",
            question: "¿Qué son A, B, C, x₀ e y₀?",
            steps: [
              { say: "Leemos A, B y C de la ecuación general de la recta.", tex: String.raw`A = 3 \qquad B = 4 \qquad C = -3` },
              { say: "Tomamos x₀ e y₀ del punto P.", tex: String.raw`x_0 = 3 \qquad y_0 = 1` },
            ],
            result: { say: "A, B, C son de la recta; x₀ e y₀, del punto." },
          },
          {
            id: "geo-dist-valor-absoluto",
            question: "¿Por qué hay un valor absoluto arriba?",
            steps: [
              { say: "Vemos que el numerador puede salir negativo según el lado de la recta en que esté el punto." },
              { say: "Le quitamos el signo porque una distancia siempre es positiva." },
            ],
            result: { say: "El valor absoluto asegura que la distancia no salga negativa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-dist-numerador",
            question: "¿De dónde sale 9 + 4 − 3?",
            steps: [
              { say: "Sustituimos el punto en la expresión de la recta.", tex: String.raw`3 \cdot 3 + 4 \cdot 1 - 3` },
              { say: "Operamos.", tex: String.raw`9 + 4 - 3 = 10` },
            ],
            result: { say: "Es lo que vale la ecuación de la recta en el punto P." },
          },
          {
            id: "geo-dist-denominador",
            question: "¿Qué es la raíz de abajo?",
            steps: [
              { say: "Calculamos el módulo del vector (A, B), que es perpendicular a la recta.", tex: String.raw`\sqrt{3^2 + 4^2} = \sqrt{25} = 5` },
              { say: "Dividimos entre él para pasar de «valor de la ecuación» a distancia real." },
            ],
            result: { say: "Es el módulo del vector normal (3, 4)." },
          },
          {
            id: "geo-dist-cero",
            question: "¿Y si el numerador diera 0?",
            steps: [
              { say: "Leemos que el punto cumple la ecuación de la recta: está sobre ella." },
              { say: "Concluimos que la distancia es 0, como tiene que ser." },
            ],
            result: { say: "Distancia 0 significa que el punto está en la recta." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-dist-unidades",
            question: "¿2 qué? ¿No lleva unidades?",
            steps: [
              { say: "Medimos en las mismas unidades que los ejes: si no se dice nada, son unidades de longitud genéricas (u)." },
            ],
            result: { say: "La distancia es 2 unidades." },
          },
        ],
      },
    ],
  },

  // 5 · Circunferencia x² + y² − 4x + 6y − 3 = 0 → C(2, −3), r = 4.
  {
    id: "e1b-geometria-circunferencia",
    setId: "e1b-geometria",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-circ-forma",
            question: "¿Cómo sé que esa ecuación es una circunferencia?",
            steps: [
              { say: "Vemos x² e y² con el mismo coeficiente, 1, y sin término en xy." },
              { say: "Recordamos la ecuación de una circunferencia de centro (a, b) y radio r.", tex: String.raw`(x - a)^2 + (y - b)^2 = r^2` },
              { say: "Desarrollamos y nos sale una ecuación del mismo tipo que la del enunciado." },
            ],
            result: { say: "Tiene la forma desarrollada de una circunferencia; falta comprobar que r² sale positivo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-circ-completar",
            question: "¿Qué es completar cuadrados?",
            steps: [
              { say: "Buscamos escribir x² − 4x como parte de un cuadrado (x − algo)²." },
              { say: "Desarrollamos (x − 2)² y vemos que nos sobra un 4.", tex: String.raw`(x - 2)^2 = x^2 - 4x + 4` },
              { say: "Sumamos 4 a x² − 4x para tener el cuadrado completo." },
            ],
            result: { say: "Es añadir lo que falta para que salga un binomio al cuadrado." },
          },
          {
            id: "geo-circ-4-9",
            question: "¿De dónde salen el 4 y el 9?",
            steps: [
              { say: "Tomamos la mitad del coeficiente de x y la elevamos al cuadrado.", tex: String.raw`\left(\frac{-4}{2}\right)^2 = 4` },
              { say: "Hacemos lo mismo con el de y.", tex: String.raw`\left(\frac{6}{2}\right)^2 = 9` },
            ],
            result: { say: "Mitad del coeficiente, al cuadrado." },
          },
          {
            id: "geo-circ-derecha",
            question: "¿Por qué a la derecha queda 3 + 4 + 9?",
            steps: [
              { say: "Pasamos el −3 al otro lado: queda +3." },
              { say: "Sumamos el 4 y el 9 también a la derecha, porque los hemos añadido a la izquierda.", tex: String.raw`3 + 4 + 9 = 16` },
            ],
            result: { say: "Lo que sumamos en un lado lo sumamos en el otro, para no cambiar la ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-circ-binomios",
            question: "¿Cómo se escribe (y² + 6y + 9) como cuadrado?",
            steps: [
              { say: "Buscamos un número que multiplicado por 2 dé 6 y al cuadrado dé 9: es el 3." },
              { say: "Escribimos el cuadrado.", tex: String.raw`y^2 + 6y + 9 = (y + 3)^2` },
            ],
            result: { say: "Es el cuadrado de una suma.", tex: String.raw`(y + 3)^2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geo-circ-signo",
            question: "¿Por qué el centro es (2, −3) y no (−2, 3)?",
            steps: [
              { say: "Comparamos con la forma general, que lleva restas.", tex: String.raw`(x - a)^2 + (y - b)^2` },
              { say: "Vemos que x − 2 corresponde a a = 2." },
              { say: "Escribimos y + 3 como y − (−3): nos da b = −3.", tex: String.raw`y + 3 = y - (-3)` },
            ],
            result: { say: "La fórmula lleva restas, así que leemos las coordenadas con el signo cambiado." },
          },
          {
            id: "geo-circ-radio",
            question: "¿Por qué el radio es 4 y no 16?",
            steps: [
              { say: "Recordamos que a la derecha está el radio al cuadrado.", tex: String.raw`r^2 = 16` },
              { say: "Hacemos la raíz.", tex: String.raw`r = 4` },
            ],
            result: { say: "16 es r²; el radio es su raíz, 4." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-circ-negativo",
            question: "¿Y si a la derecha hubiera salido negativo?",
            steps: [
              { say: "Vemos que la suma de dos cuadrados nunca es negativa." },
              { say: "Concluimos que no habría ningún punto que la cumpliera: no sería una circunferencia." },
            ],
            result: { say: "Con r² negativo la ecuación no representa ninguna circunferencia." },
          },
        ],
      },
    ],
  },

  // 6 · Elipse x²/25 + y²/9 = 1 → a = 5, b = 3, F(±4, 0), e = 0,8.
  {
    id: "e1b-geometria-elipse",
    setId: "e1b-geometria",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "geo-elipse-que-es",
            question: "¿Qué es una elipse y qué son los focos?",
            steps: [
              { say: "Tomamos dos puntos fijos, los focos." },
              { say: "Llamamos elipse a los puntos cuya suma de distancias a los dos focos es siempre la misma.", tex: String.raw`d(P,\ F) + d(P,\ F') = 2a` },
            ],
            result: { say: "Es como un círculo «estirado» alrededor de dos centros, los focos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "geo-elipse-semiejes",
            question: "¿Por qué los semiejes son las raíces de los denominadores?",
            steps: [
              { say: "Comparamos con la ecuación reducida de la elipse.", tex: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1` },
              { say: "Identificamos a² = 25 y b² = 9.", tex: String.raw`a = \sqrt{25} = 5 \qquad b = \sqrt{9} = 3` },
            ],
            result: { say: "Los denominadores son los semiejes al cuadrado." },
          },
          {
            id: "geo-elipse-corte",
            question: "¿Qué significan a y b en el dibujo?",
            steps: [
              { say: "Ponemos y = 0 y nos sale x = ±5: la elipse corta al eje x en 5 y −5.", tex: String.raw`\frac{x^2}{25} = 1` },
              { say: "Ponemos x = 0 y nos sale y = ±3: corta al eje y en 3 y −3." },
            ],
            result: { say: "a y b son lo que mide la elipse desde el centro en horizontal y en vertical." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geo-elipse-c",
            question: "¿Por qué c² = a² − b² y no a² + b²?",
            steps: [
              { say: "Situamos un punto en el extremo del eje vertical, (0, 3): está a la misma distancia de los dos focos." },
              { say: "Usamos que esas dos distancias suman 2a, así que cada una vale a = 5." },
              { say: "Formamos un triángulo rectángulo con catetos b y c e hipotenusa a.", tex: String.raw`a^2 = b^2 + c^2` },
              { say: "Despejamos c².", tex: String.raw`c^2 = a^2 - b^2 = 25 - 9 = 16` },
            ],
            result: { say: "En la elipse a es la hipotenusa: por eso c² = a² − b².", tex: String.raw`c = 4` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geo-elipse-focos-eje",
            question: "¿Por qué los focos están en el eje x?",
            steps: [
              { say: "Comparamos los denominadores: 25 está bajo la x y es mayor que 9." },
              { say: "Deducimos que la elipse es más ancha que alta, y los focos van en el eje largo." },
            ],
            result: { say: "Los focos están en el eje mayor, que aquí es el horizontal: (±4, 0)." },
          },
          {
            id: "geo-elipse-excentricidad",
            question: "¿Qué indica la excentricidad?",
            steps: [
              { say: "Dividimos c entre a.", tex: String.raw`e = \frac{4}{5} = 0{,}8` },
              { say: "Vemos que si c = 0 los focos se juntan en el centro y la elipse es una circunferencia: e = 0." },
              { say: "Notamos que cuanto más se acerca c a a, más aplastada queda la elipse y e se acerca a 1." },
            ],
            result: { say: "Mide lo alargada que es: 0 es un círculo, cerca de 1 muy estirada." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "geo-elipse-menor-1",
            question: "¿Puede la excentricidad de una elipse ser mayor que 1?",
            steps: [
              { say: "Recordamos que c² = a² − b², así que c siempre es menor que a." },
              { say: "Dividimos c entre a y nos sale un número menor que 1." },
            ],
            result: { say: "No: en una elipse la excentricidad está entre 0 y 1." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-geometria-tres-partes",
    setId: "e1b-geometria",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "geb1-tres-partes-1a",
            question: "¿Por qué un tercio?",
            steps: [
              { say: "Partimos el camino de P a Q en tres pasos iguales." },
            ],
            result: { say: "(2, 3) cada paso." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geb1-tres-partes-2a",
            question: "¿Cómo sumo un vector a un punto?",
            steps: [
              { say: "Sumamos coordenada a coordenada: es trasladar el punto." },
            ],
            result: { say: "(3, 0)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geb1-tres-partes-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos un tercer paso: (5, 3) + (2, 3) = (7, 6), que es Q." },
            ],
            result: { say: "Llegamos al final." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-geometria-diagonales",
    setId: "e1b-geometria",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "geb1-diagonales-1a",
            question: "¿Qué vectores tomo?",
            steps: [
              { say: "Unimos los vértices opuestos: A con C y B con D." },
            ],
            result: { say: "(4, 3) y (−4, 3)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geb1-diagonales-2a",
            question: "¿Por qué el valor absoluto?",
            steps: [
              { say: "Comprobamos que sin él sale un coseno negativo, el ángulo obtuso; nos piden el agudo." },
            ],
            result: { say: "cos α = 7/25." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geb1-diagonales-3a",
            question: "¿Y el obtuso?",
            steps: [
              { say: "Restamos 180° − 73,74°." },
            ],
            result: { say: "106,26°." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-geometria-posicion",
    setId: "e1b-geometria",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "geb1-posicion-1a",
            question: "¿Por qué comparar coeficientes?",
            steps: [
              { say: "Comprobamos si las rectas tienen la misma dirección: si x e y fueran proporcionales, serían paralelas." },
            ],
            result: { say: "No lo son." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geb1-posicion-2a",
            question: "¿Cómo sale x = 1?",
            steps: [
              { say: "Juntamos 7x − 7 = 0." },
            ],
            result: { say: "Después y = 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geb1-posicion-3a",
            question: "¿Por qué los normales?",
            steps: [
              { say: "Usamos que el ángulo entre los normales es el mismo que entre las rectas." },
            ],
            result: { say: "1 entre raíz de 50." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "geb1-posicion-4a",
            question: "¿Casi perpendiculares?",
            steps: [
              { say: "Comparamos con 90°: les faltan unos 8°." },
            ],
            result: { say: "81,87°." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-geometria-area-triangulo",
    setId: "e1b-geometria",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "geb1-area-triangulo-1a",
            question: "¿Por qué AB?",
            steps: [
              { say: "Elegimos cualquier lado como base; con AB el módulo sale exacto." },
            ],
            result: { say: "5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "geb1-area-triangulo-2a",
            question: "¿Cómo saco la recta?",
            steps: [
              { say: "Giramos el vector (4, 3) para tener un normal, (3, −4), y hacemos que pase por A: 3 − 4 + C = 0." },
            ],
            result: { say: "3x − 4y + 1 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "geb1-area-triangulo-3a",
            question: "¿Por qué entre 5?",
            steps: [
              { say: "Dividimos entre el módulo del vector normal: raíz de 9 + 16." },
            ],
            result: { say: "17/5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "geb1-area-triangulo-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos con los vectores AB = (4, 3) y AC = (1, 5): 4 · 5 − 3 · 1 = 17, y la mitad es 8,5." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
];
