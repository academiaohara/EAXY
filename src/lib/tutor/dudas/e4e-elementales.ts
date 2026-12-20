import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º de ESO · Funciones elementales: dudas de alumno de cada ejercicio del cuaderno
 * `e4e-elementales` (`src/components/lesson/notebook/ejercicios/eso4/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ELEMENTALES: ExerciseDoubts[] = [
  /* 0 · Parábola y = x² − 4x + 3: vértice (2, −1), cortes (1, 0), (3, 0) y (0, 3). */
  {
    id: "e4e-elementales-parabola",
    setId: "e4e-elementales",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-parab-a-b-c",
            question: "¿Quiénes son a, b y c?",
            steps: [
              { say: "Comparamos con la forma general de la parábola.", tex: String.raw`y = ax^2 + bx + c` },
              { say: "Leemos los números con su signo.", tex: String.raw`a = 1 \qquad b = -4 \qquad c = 3` },
            ],
            result: { say: "a acompaña a x², b a x, y c es el número suelto." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-parab-formula-vertice",
            question: "¿Por qué el vértice está en −b/2a?",
            steps: [
              { say: "Buscamos el eje de simetría: está justo en medio de los dos cortes con el eje X." },
              { say: "Calculamos el punto medio de 1 y 3.", tex: String.raw`\frac{1 + 3}{2} = 2` },
              { say: "Vemos que coincide con la fórmula, que sirve también cuando no hay cortes.", tex: String.raw`\frac{-(-4)}{2 \cdot 1} = 2` },
            ],
            result: { say: "−b/2a da la x del eje de simetría, donde está el vértice." },
          },
          {
            id: "ele4-parab-menos-b",
            question: "¿Por qué arriba pone 4 si b es −4?",
            steps: [
              { say: "Cambiamos el signo de b: menos por menos es más.", tex: String.raw`-b = -(-4) = 4` },
            ],
            result: { say: "Como b es negativo, −b es positivo." },
          },
          {
            id: "ele4-parab-y-vertice",
            question: "¿Cómo sale y = −1?",
            steps: [
              { say: "Sustituimos x = 2 en la parábola.", tex: String.raw`2^2 - 4 \cdot 2 + 3 = 4 - 8 + 3 = -1` },
            ],
            result: { say: "El vértice es (2, −1)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-parab-resolver",
            question: "¿Cómo salen x = 1 y x = 3?",
            steps: [
              { say: "Aplicamos la fórmula de segundo grado.", tex: String.raw`x = \frac{4 \pm \sqrt{16 - 12}}{2} = \frac{4 \pm 2}{2}` },
              { say: "Separamos las dos soluciones.", tex: String.raw`\frac{6}{2} = 3 \qquad \frac{2}{2} = 1` },
            ],
            result: { say: "Corta al eje X en (1, 0) y (3, 0)." },
          },
          {
            id: "ele4-parab-por-que-y-0",
            question: "¿Por qué hacemos y = 0?",
            steps: [
              { say: "Vemos que los puntos del eje horizontal están todos a altura 0." },
            ],
            result: { say: "Cortar al eje X es tener y = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-parab-corte-y",
            question: "¿Por qué el corte con el eje vertical es el número suelto?",
            steps: [
              { say: "Sustituimos x = 0: los términos con x se anulan.", tex: String.raw`0 - 0 + 3 = 3` },
            ],
            result: { say: "Siempre corta al eje Y en (0, c)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-parab-hacia-arriba",
            question: "¿Cómo sé si la parábola mira hacia arriba?",
            steps: [
              { say: "Miramos el signo de a: aquí a = 1, positivo." },
              { say: "Vemos que con a positivo las ramas suben y el vértice es el punto más bajo." },
            ],
            result: { say: "a positivo: abierta hacia arriba. a negativo: hacia abajo." },
          },
        ],
      },
    ],
  },

  /* 1 · Proporcionalidad inversa y = 6/x. */
  {
    id: "e4e-elementales-inversa",
    setId: "e4e-elementales",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-inv-que-es",
            question: "¿Qué es proporcionalidad inversa?",
            steps: [
              { say: "Vemos que si x se duplica, y se reduce a la mitad.", tex: String.raw`x = 1 \to 6 \qquad x = 2 \to 3` },
              { say: "Ponemos un ejemplo: con el doble de obreros, la obra dura la mitad." },
            ],
            result: { say: "Una magnitud crece y la otra decrece en la misma proporción." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-inv-producto-6",
            question: "¿Por qué el producto siempre es 6?",
            steps: [
              { say: "Multiplicamos por x los dos lados de la ecuación.", tex: String.raw`y = \frac{6}{x} \to x \cdot y = 6` },
              { say: "Lo comprobamos en la tabla.", tex: String.raw`1 \cdot 6 = 2 \cdot 3 = 3 \cdot 2 = 6 \cdot 1 = 6` },
            ],
            result: { say: "En proporcionalidad inversa, x por y es constante." },
          },
          {
            id: "ele4-inv-elegir-valores",
            question: "¿Por qué elegimos 1, 2, 3 y 6?",
            steps: [
              { say: "Elegimos divisores de 6 para que las y salgan enteras." },
              { say: "Podemos usar otros, pero salen decimales.", tex: String.raw`x = 4 \to 1{,}5` },
            ],
            result: { say: "Con divisores de 6 los puntos son más fáciles de dibujar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-inv-no-llega-0",
            question: "¿Por qué nunca llega a 0?",
            steps: [
              { say: "Dividimos 6 entre números cada vez más grandes.", tex: String.raw`\frac{6}{100} = 0{,}06 \qquad \frac{6}{1000} = 0{,}006` },
              { say: "Vemos que se hace pequeño, pero 6 entre algo nunca da 0." },
            ],
            result: { say: "Se acerca al eje horizontal sin tocarlo." },
          },
          {
            id: "ele4-inv-se-dispara",
            question: "¿Por qué cerca de 0 se dispara?",
            steps: [
              { say: "Dividimos 6 entre números muy pequeños.", tex: String.raw`\frac{6}{0{,}1} = 60 \qquad \frac{6}{0{,}01} = 600` },
              { say: "Vemos que cuanto más pequeño es x, más grande es y. En x = 0 no existe." },
            ],
            result: { say: "Se acerca al eje vertical subiendo sin parar." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-inv-negativos",
            question: "¿Qué pasa con x negativo?",
            steps: [
              { say: "Sustituimos x negativo: y sale negativo.", tex: String.raw`x = -2 \to y = -3` },
              { say: "Nos sale otra rama igual en el tercer cuadrante, abajo a la izquierda." },
            ],
            result: { say: "La hipérbola completa tiene dos ramas; aquí solo dibujamos la de x positivo." },
          },
        ],
      },
    ],
  },

  /* 2 · Bacterias: 100 · 2^t, a las 5 h hay 3 200. */
  {
    id: "e4e-elementales-bacterias",
    setId: "e4e-elementales",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-bact-duplica",
            question: "¿Qué significa que se duplica cada hora?",
            steps: [
              { say: "Multiplicamos por 2 al pasar cada hora: no sumamos siempre lo mismo." },
              { say: "Vemos que el aumento cada hora es mayor: +100, +200, +400…" },
            ],
            result: { say: "Duplicarse es multiplicarse por 2 cada vez." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-bact-no-sumar",
            question: "¿Por qué no es sumar 100 cada hora?",
            steps: [
              { say: "Calculamos el doble de 200: 400, no 300." },
              { say: "Vemos que la cantidad que se añade depende de cuántas hay ya." },
            ],
            result: { say: "Duplicar es multiplicar: crece cada vez más rápido." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-bact-formula",
            question: "¿De dónde sale 100 · 2 elevado a t?",
            steps: [
              { say: "Escribimos cada hora multiplicando por 2 desde el principio.", tex: String.raw`t = 1 : \ 100 \cdot 2 \qquad t = 2 : \ 100 \cdot 2 \cdot 2` },
              { say: "Contamos: el 2 aparece tantas veces como horas, así que lo ponemos como potencia.", tex: String.raw`100 \cdot 2^{\,t}` },
            ],
            result: { say: "El 100 es el valor inicial y 2 elevado a t, las duplicaciones." },
          },
          {
            id: "ele4-bact-exponencial",
            question: "¿Por qué se llama exponencial?",
            steps: [
              { say: "Vemos que la variable, t, está en el exponente, no en la base." },
              { say: "Comparamos con t², que es una parábola: allí la variable está abajo." },
            ],
            result: { say: "Exponencial: la variable va en el exponente." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-bact-3200",
            question: "¿Cómo sale 3 200?",
            steps: [
              { say: "Calculamos 2 elevado a 5.", tex: String.raw`2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32` },
              { say: "Multiplicamos por 100.", tex: String.raw`100 \cdot 32 = 3\,200` },
            ],
            result: { say: "A las 5 horas hay 3 200 bacterias." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-bact-mas-tiempo",
            question: "¿Y a las 10 horas?",
            steps: [
              { say: "Sustituimos t = 10.", tex: String.raw`100 \cdot 2^{10} = 100 \cdot 1024 = 102\,400` },
              { say: "Vemos que en el doble de tiempo no hay el doble, sino 32 veces más." },
            ],
            result: { say: "Lo exponencial crece muy deprisa." },
          },
        ],
      },
    ],
  },

  /* 3 · Mover una parábola: (x − 3)² + 1, vértice (3, 1). */
  {
    id: "e4e-elementales-traslacion",
    setId: "e4e-elementales",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-tras-que-es",
            question: "¿Qué significa «obtener la gráfica a partir de otra»?",
            steps: [
              { say: "Partimos de y = x², que ya conocemos, con vértice en (0, 0)." },
              { say: "Buscamos qué movimiento la convierte en la nueva sin cambiar su forma." },
            ],
            result: { say: "Nos piden describir cómo se desplaza la parábola." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-tras-derecha",
            question: "¿Por qué restar 3 la mueve a la derecha?",
            steps: [
              { say: "Buscamos dónde vale 0 cada función: x² en x = 0 y (x − 3)² en x = 3." },
              { say: "Vemos que el punto más bajo se ha ido de 0 a 3: hacia la derecha." },
            ],
            result: { say: "Lo que se resta dentro del paréntesis mueve la gráfica a la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-tras-arriba",
            question: "¿Por qué el +1 la sube?",
            steps: [
              { say: "Sumamos 1 a cada valor de y." },
              { say: "Vemos que cada punto sube una unidad." },
            ],
            result: { say: "Lo que se suma fuera mueve la gráfica hacia arriba." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-tras-vertice",
            question: "¿Cómo se lee el vértice?",
            steps: [
              { say: "Movemos el vértice de y = x²: de (0, 0), 3 a la derecha y 1 arriba." },
              { say: "Comprobamos: en x = 3 la función vale 1.", tex: String.raw`(3 - 3)^2 + 1 = 1` },
            ],
            result: { say: "El vértice es (3, 1)." },
          },
          {
            id: "ele4-tras-forma",
            question: "¿Por qué la forma no cambia?",
            steps: [
              { say: "Vemos que delante del paréntesis hay un 1: no estiramos ni encogemos." },
              { say: "Solo movemos, igual que mover una figura de papel por la mesa." },
            ],
            result: { say: "Trasladar no cambia la forma: es la misma parábola en otro sitio." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-tras-desarrollar",
            question: "¿Cómo queda si desarrollo el cuadrado?",
            steps: [
              { say: "Desarrollamos el cuadrado de una resta.", tex: String.raw`(x - 3)^2 = x^2 - 6x + 9` },
              { say: "Sumamos 1.", tex: String.raw`y = x^2 - 6x + 10` },
              { say: "Comprobamos el vértice con la fórmula.", tex: String.raw`\frac{6}{2} = 3` },
            ],
            result: { say: "Es la misma parábola; en esta forma el vértice no se ve a simple vista." },
          },
        ],
      },
    ],
  },

  /* 4 · Lanzamiento h = −5t² + 20t: máximo 20 m a los 2 s, cae a los 4 s. */
  {
    id: "e4e-elementales-lanzamiento",
    setId: "e4e-elementales",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-lanz-parabola",
            question: "¿Por qué la altura es una parábola?",
            steps: [
              { say: "Vemos que t aparece al cuadrado: es una función de segundo grado." },
              { say: "Vemos que, como a = −5 es negativo, se abre hacia abajo: sube, llega arriba y baja." },
            ],
            result: { say: "La pelota sube y baja: la gráfica es una parábola hacia abajo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-lanz-vertice",
            question: "¿Por qué la altura máxima está en el vértice?",
            steps: [
              { say: "Vemos que la parábola se abre hacia abajo: el vértice es su punto más alto." },
              { say: "Calculamos su t con −b/2a, con a = −5 y b = 20.", tex: String.raw`\frac{-20}{-10} = 2` },
            ],
            result: { say: "A los 2 segundos alcanza la altura máxima." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-lanz-20",
            question: "¿Cómo sale 20 metros?",
            steps: [
              { say: "Sustituimos t = 2.", tex: String.raw`-5 \cdot 2^2 + 20 \cdot 2 = -5 \cdot 4 + 40` },
              { say: "Operamos.", tex: String.raw`-20 + 40 = 20` },
            ],
            result: { say: "La altura máxima es 20 m." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-lanz-factor-comun",
            question: "¿Por qué sacamos factor común t?",
            steps: [
              { say: "Vemos que los dos términos tienen t: la sacamos fuera.", tex: String.raw`t\,(-5t + 20) = 0` },
              { say: "Usamos que un producto es 0 si algún factor es 0." },
            ],
            result: { say: "Es más rápido que la fórmula cuando no hay número suelto." },
          },
          {
            id: "ele4-lanz-t-0",
            question: "¿Y la solución t = 0?",
            steps: [
              { say: "Igualamos el otro factor: t = 0 también hace la altura 0." },
              { say: "Vemos que es el momento del lanzamiento, cuando está en el suelo." },
              { say: "Despejamos el paréntesis para la otra.", tex: String.raw`-5t + 20 = 0 \to t = 4` },
            ],
            result: { say: "t = 0 es cuando sale; t = 4 es cuando cae." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-lanz-simetria",
            question: "¿Por qué tarda lo mismo en subir que en bajar?",
            steps: [
              { say: "Vemos que el vértice, t = 2, está justo en medio de 0 y 4." },
              { say: "Usamos la simetría de la parábola: subida y bajada son iguales." },
            ],
            result: { say: "Sube en 2 s y baja en otros 2 s." },
          },
        ],
      },
    ],
  },

  /* 5 · Coche que pierde el 15 % anual: 20 000 · 0,85³ = 12 282,50 €. */
  {
    id: "e4e-elementales-coche",
    setId: "e4e-elementales",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ele4-coche-no-restar",
            question: "¿No es restar 3 000 € cada año?",
            steps: [
              { say: "Calculamos el 15 % del primer año.", tex: String.raw`0{,}15 \cdot 20\,000 = 3\,000` },
              { say: "Vemos que el segundo año el 15 % se calcula sobre 17 000, y ya es menos.", tex: String.raw`0{,}15 \cdot 17\,000 = 2\,550` },
            ],
            result: { say: "No: cada año se pierde el 15 % de lo que vale entonces, que es cada vez menos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ele4-coche-indice",
            question: "¿Por qué multiplicamos por 0,85?",
            steps: [
              { say: "Restamos el 15 % al 100 %: conserva el 85 %.", tex: String.raw`100\,\% - 15\,\% = 85\,\%` },
              { say: "Pasamos el porcentaje a decimal.", tex: String.raw`85\,\% = 0{,}85` },
              { say: "Comprobamos con el primer año.", tex: String.raw`20\,000 \cdot 0{,}85 = 17\,000` },
            ],
            result: { say: "Multiplicar por 0,85 es quitar el 15 % de golpe." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-coche-decreciente",
            question: "¿Por qué es decreciente si es una exponencial?",
            steps: [
              { say: "Multiplicamos una y otra vez por 0,85, que es menor que 1." },
              { say: "Vemos que cada vez nos queda menos." },
            ],
            result: { say: "Con base mayor que 1 crece; con base entre 0 y 1, decrece." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-coche-cuenta",
            question: "¿Cómo sale 12 282,50?",
            steps: [
              { say: "Calculamos 0,85 al cubo.", tex: String.raw`0{,}85^3 = 0{,}614125` },
              { say: "Multiplicamos por 20 000.", tex: String.raw`20\,000 \cdot 0{,}614125 = 12\,282{,}5` },
            ],
            result: { say: "A los 3 años vale 12 282,50 €." },
          },
          {
            id: "ele4-coche-ano-a-ano",
            question: "¿Puedo hacerlo año a año?",
            steps: [
              { say: "Multiplicamos por 0,85 tres veces seguidas.", tex: String.raw`20\,000 \to 17\,000 \to 14\,450 \to 12\,282{,}5` },
            ],
            result: { say: "Sí: sale lo mismo, pero la fórmula es más rápida para muchos años." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ele4-coche-cero",
            question: "¿Llegará a valer 0?",
            steps: [
              { say: "Vemos que multiplicar por 0,85 nunca da 0: siempre queda algo." },
              { say: "Calculamos a los 20 años.", tex: String.raw`20\,000 \cdot 0{,}85^{20} \approx 775` },
            ],
            result: { say: "No: se acerca a 0 cada vez más despacio, pero nunca llega." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-elementales-alquiler",
    setId: "e4e-elementales",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ele4-alquiler-1a",
            question: "¿Por qué 1,04?",
            steps: [
              { say: "Sumamos al 100 % del alquiler un 4 %: el 104 %." },
            ],
            result: { say: "Subir un 4 % es multiplicar por 1,04." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-alquiler-2a",
            question: "¿Por qué no sumo 5 veces 24 €?",
            steps: [
              { say: "Calculamos cada subida sobre el alquiler ya subido, así que cada año sube algo más que el anterior." },
            ],
            result: { say: "Con sumas saldrían 720 €, menos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-alquiler-3a",
            question: "¿Por qué exponencial?",
            steps: [
              { say: "Vemos que la variable está en el exponente: multiplicamos x veces por lo mismo." },
            ],
            result: { say: "Crece cada vez más deprisa." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-elementales-sobres",
    setId: "e4e-elementales",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ele4-sobres-1a",
            question: "¿Por qué es tan caro con 10?",
            steps: [
              { say: "Repartimos 500 € de gastos fijos entre solo 10 sobres: 50 € cada uno." },
            ],
            result: { say: "Más el 0,20 € de cada sobre." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-sobres-2a",
            question: "¿Cómo sale 20 500?",
            steps: [
              { say: "Calculamos el numerador: 0,2 · 100 000 + 500 = 20 500." },
            ],
            result: { say: "Es ya el coste total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-sobres-3a",
            question: "¿Qué es la asíntota?",
            steps: [
              { say: "Pensamos en 500 entre un número enorme: casi 0." },
              { say: "Nos queda que y se acerca a 0,2 sin llegar." },
            ],
            result: { say: "Asíntota horizontal y = 0,2." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-elementales-furgoneta",
    setId: "e4e-elementales",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ele4-furgoneta-1a",
            question: "¿Por qué 0,88?",
            steps: [
              { say: "Restamos al 100 % el 12 % que pierde: queda el 88 %." },
            ],
            result: { say: "Decrece: la base es menor que 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ele4-furgoneta-2a",
            question: "¿Cómo calculo 0,88⁴?",
            steps: [
              { say: "Usamos la tecla de potencia de la calculadora: 0,5997…" },
            ],
            result: { say: "Por 20 000: unos 11 994 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ele4-furgoneta-3a",
            question: "¿Por qué comparamos con 0,5?",
            steps: [
              { say: "Buscamos la mitad del precio: el factor por el que multiplicamos tiene que valer 0,5." },
            ],
            result: { say: "Pasa de 0,53 a 0,46." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ele4-furgoneta-4a",
            question: "¿Por qué el sexto año?",
            steps: [
              { say: "Comprobamos que tras 5 años aún vale el 53 % y tras 6, ya el 46 %." },
            ],
            result: { say: "Lo cruza durante el sexto." },
          },
        ],
      },
    ],
  },
];
