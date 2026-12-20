import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-decimales`
 * (`src/components/lesson/notebook/ejercicios/eso4/DecimalesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_DECIMALES: ExerciseDoubts[] = [
  // 1 · 7/12 = 0,58333… periódico mixto.
  {
    id: "e4e-decimales-fraccion",
    setId: "e4e-decimales",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-frac-70",
            question: "¿Por qué empezamos con 70 y no con 7?",
            steps: [
              { say: "Vemos que 7 entre 12 no cabe: el cociente empieza por 0." },
              { say: "Ponemos la coma y bajamos un cero: nos queda 70.", tex: String.raw`70 : 12 = 5 \ \text{resto}\ 10` },
            ],
            result: { say: "Al no caber, ponemos «0,» y seguimos con 70." },
          },
          {
            id: "dec4-frac-resto",
            question: "¿Cómo sale el resto 10?",
            steps: [
              { say: "Multiplicamos el cociente por el divisor.", tex: String.raw`5 \cdot 12 = 60` },
              { say: "Restamos.", tex: String.raw`70 - 60 = 10` },
            ],
            result: { say: "El resto es lo que sobra: 10." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-frac-repite",
            question: "¿Por qué sé que el 3 se repite para siempre?",
            steps: [
              { say: "Bajamos un cero al resto 4 y nos sale 40 otra vez." },
              { say: "Vemos que 40 : 12 vuelve a dar 3 con resto 4: la división entra en bucle." },
            ],
            result: { say: "Si se repite un resto, se repiten las cifras." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-frac-mixto",
            question: "¿Qué diferencia hay entre periódico puro y mixto?",
            steps: [
              { say: "Llamamos puro al que repite desde justo después de la coma, como 0,333…" },
              { say: "Llamamos mixto al que tiene cifras que no se repiten antes del periodo, como 0,58333…" },
            ],
            result: { say: "7/12 es mixto: el 5 y el 8 van antes del periodo 3." },
          },
          {
            id: "dec4-frac-saber-antes",
            question: "¿Podía saber el tipo sin dividir?",
            steps: [
              { say: "Descomponemos el denominador.", tex: String.raw`12 = 2^2 \cdot 3` },
              { say: "Vemos que tiene el 3 (sale periódico) y también el 2 (hay anteperiodo)." },
            ],
            result: { say: "Denominador con 2 o 5 y además otros primos: periódico mixto." },
          },
        ],
      },
    ],
  },

  // 2 · 0,004573 ≈ 0,0046.
  {
    id: "e4e-decimales-cifras",
    setId: "e4e-decimales",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-cifras-ceros",
            question: "¿Por qué los ceros de delante no cuentan?",
            steps: [
              { say: "Escribimos el mismo número en otra unidad: 0,004573 m son 4,573 mm." },
              { say: "Vemos que los ceros han desaparecido: solo servían para colocar la coma." },
            ],
            result: { say: "Los ceros de delante no aportan precisión; las cifras significativas empiezan en el 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-cifras-siguiente",
            question: "¿Por qué miramos el 7?",
            steps: [
              { say: "Nos quedamos con dos cifras, el 4 y el 5." },
              { say: "Miramos la primera que quitamos, el 7: si es 5 o más, subimos la última." },
            ],
            result: { say: "La cifra siguiente decide si redondeamos hacia arriba." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-cifras-resultado",
            question: "¿Por qué no escribimos 0,0045?",
            steps: [
              { say: "Comparamos distancias: 0,004573 está más cerca de 0,0046 que de 0,0045." },
              { say: "Calculamos las dos.", tex: String.raw`0{,}0046 - 0{,}004573 = 0{,}000027` },
            ],
            result: { say: "0,0046 es el valor más cercano con dos cifras." },
          },
          {
            id: "dec4-cifras-ceros-quedan",
            question: "¿Y los ceros de delante se quedan?",
            steps: [
              { say: "Los dejamos: sin ellos cambiaríamos el número." },
            ],
            result: { say: "Sí: solo quitamos las cifras del final." },
          },
        ],
      },
    ],
  },

  // 3 · 2,1666… = 13/6.
  {
    id: "e4e-decimales-mixto",
    setId: "e4e-decimales",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-mixto-partes",
            question: "¿Qué son el anteperiodo y el periodo?",
            steps: [
              { say: "Llamamos periodo a las cifras que se repiten: el 6." },
              { say: "Llamamos anteperiodo a las de después de la coma que no se repiten: el 1." },
            ],
            result: { say: "En 2,1666… el anteperiodo es 1 y el periodo 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-mixto-100-10",
            question: "¿Por qué multiplicamos por 100 y por 10?",
            steps: [
              { say: "Multiplicamos por 100 para que la coma quede justo después del primer 6.", tex: String.raw`100N = 216{,}666\ldots` },
              { say: "Multiplicamos por 10 para que la coma quede justo antes del periodo.", tex: String.raw`10N = 21{,}666\ldots` },
              { say: "Vemos que los dos tienen la misma cola de seises." },
            ],
            result: { say: "Elegimos dos múltiplos con la misma parte decimal." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-mixto-restar",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Restamos y la cola infinita de seises se anula.", tex: String.raw`216{,}666\ldots - 21{,}666\ldots = 195` },
              { say: "Restamos también la parte de N.", tex: String.raw`100N - 10N = 90N` },
            ],
            result: { say: "Al restar desaparece la parte infinita.", tex: String.raw`90N = 195` },
          },
          {
            id: "dec4-mixto-simplificar",
            question: "¿Cómo se simplifica 195/90?",
            steps: [
              { say: "Buscamos un divisor común: los dos acaban en 5 o 0 y suman cifras múltiplo de 3, así que 15.", tex: String.raw`195 : 15 = 13 \qquad 90 : 15 = 6` },
            ],
            result: { say: "195/90 = 13/6." },
          },
          {
            id: "dec4-mixto-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Dividimos 13 entre 6.", tex: String.raw`13 : 6 = 2{,}1666\ldots` },
            ],
            result: { say: "Sale el número del enunciado." },
          },
        ],
      },
    ],
  },

  // 4 · Errores: 2,348 m real, 2,35 m medido.
  {
    id: "e4e-decimales-errores",
    setId: "e4e-decimales",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-err-absoluto",
            question: "¿Por qué el error absoluto lleva valor absoluto?",
            steps: [
              { say: "Restamos y nos sale negativo, porque medimos de más.", tex: String.raw`2{,}348 - 2{,}35 = -0{,}002` },
              { say: "Nos interesa cuánto nos hemos equivocado, no hacia qué lado: quitamos el signo." },
            ],
            result: { say: "El error absoluto es siempre positivo." },
          },
          {
            id: "dec4-err-mm",
            question: "¿Por qué 0,002 m son 2 mm?",
            steps: [
              { say: "Recordamos que 1 m son 1 000 mm.", tex: String.raw`0{,}002 \cdot 1\,000 = 2` },
            ],
            result: { say: "0,002 m = 2 mm." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-err-relativo",
            question: "¿Para qué sirve el error relativo?",
            steps: [
              { say: "Comparamos: 2 mm de error en una mesa es poco; en una hormiga sería muchísimo." },
              { say: "Dividimos el error entre lo que mide la cosa para saber si es mucho o poco." },
            ],
            result: { say: "El relativo dice cómo de grande es el error comparado con la medida." },
          },
          {
            id: "dec4-err-cuenta",
            question: "¿Cómo sale 0,00085?",
            steps: [
              { say: "Dividimos con la calculadora.", tex: String.raw`0{,}002 : 2{,}348 \approx 0{,}000852` },
              { say: "Redondeamos a dos cifras significativas." },
            ],
            result: { say: "Unos 0,00085." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-err-porcentaje",
            question: "¿Cómo se pasa a porcentaje?",
            steps: [
              { say: "Multiplicamos por 100.", tex: String.raw`0{,}00085 \cdot 100 = 0{,}085` },
            ],
            result: { say: "Es un error del 0,085 %: muy pequeño." },
          },
        ],
      },
    ],
  },

  // 5 · (6 · 10⁸) : (1,5 · 10⁻³) = 4 · 10¹¹.
  {
    id: "e4e-decimales-cientifica",
    setId: "e4e-decimales",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-cient-agrupar",
            question: "¿Por qué podemos separar los números de las potencias?",
            steps: [
              { say: "Escribimos la división como fracción.", tex: String.raw`\frac{6 \cdot 10^8}{1{,}5 \cdot 10^{-3}} = \frac{6}{1{,}5} \cdot \frac{10^8}{10^{-3}}` },
              { say: "Separamos porque en una fracción de productos podemos repartir." },
            ],
            result: { say: "Números con números y potencias con potencias." },
          },
          {
            id: "dec4-cient-6-15",
            question: "¿Cuánto es 6 entre 1,5?",
            steps: [
              { say: "Multiplicamos los dos por 10 para quitar la coma.", tex: String.raw`60 : 15 = 4` },
            ],
            result: { say: "6 : 1,5 = 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-cient-restar-negativo",
            question: "¿Por qué el exponente queda 11?",
            steps: [
              { say: "Restamos exponentes al dividir potencias de la misma base.", tex: String.raw`8 - (-3)` },
              { say: "Restamos un negativo, que es sumar.", tex: String.raw`8 + 3 = 11` },
            ],
            result: { say: "8 − (−3) = 11." },
          },
          {
            id: "dec4-cient-forma",
            question: "¿Está bien escrito en notación científica?",
            steps: [
              { say: "Comprobamos que el número de delante está entre 1 y 10: el 4 lo cumple." },
            ],
            result: { say: "Sí: 4 · 10¹¹ ya está en notación científica." },
          },
        ],
      },
    ],
  },

  // 6 · Año luz: 3 · 10⁵ · 3,15 · 10⁷ = 9,45 · 10¹² km.
  {
    id: "e4e-decimales-ano-luz",
    setId: "e4e-decimales",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "dec4-luz-que-es",
            question: "¿Un año luz no es un tiempo?",
            steps: [
              { say: "Leemos bien: es la distancia que recorre la luz en un año." },
              { say: "Lo usamos para medir distancias entre estrellas, que son enormes." },
            ],
            result: { say: "Es una distancia, aunque lleve «año» en el nombre." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "dec4-luz-multiplicar",
            question: "¿Por qué multiplicamos?",
            steps: [
              { say: "Usamos que distancia es velocidad por tiempo." },
              { say: "Recorremos 300 000 km en cada segundo, y en un año hay unos 31 500 000 segundos." },
            ],
            result: { say: "Kilómetros por segundo, por segundos: kilómetros." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-luz-cuenta",
            question: "¿Cómo sale 9,45 · 10¹²?",
            steps: [
              { say: "Multiplicamos los números.", tex: String.raw`3 \cdot 3{,}15 = 9{,}45` },
              { say: "Multiplicamos las potencias sumando exponentes.", tex: String.raw`10^5 \cdot 10^7 = 10^{12}` },
            ],
            result: { say: "9,45 · 10¹² km." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-luz-billones",
            question: "¿Por qué son billones?",
            steps: [
              { say: "Recordamos que un billón en español es un millón de millones.", tex: String.raw`10^{12}` },
              { say: "Leemos 9,45 · 10¹² como 9,45 billones." },
            ],
            result: { say: "Unos nueve billones y medio de km." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-decimales-ballena",
    setId: "e4e-decimales",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-ballena-1a",
            question: "¿Por qué 10 elevado a 6?",
            steps: [
              { say: "Contamos: una tonelada son 1 000 kg y un kilo, 1 000 g." },
              { say: "Multiplicamos 1 000 · 1 000 = un millón." },
            ],
            result: { say: "150 t = 1,5 · 10⁸ g." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-ballena-2a",
            question: "¿Por qué se suman 8 y 18?",
            steps: [
              { say: "Restamos un exponente negativo, que es lo mismo que sumarlo." },
            ],
            result: { say: "Dividir entre algo diminuto da un número enorme." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-decimales-arena",
    setId: "e4e-decimales",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-arena-1a",
            question: "¿Por qué 1 000?",
            steps: [
              { say: "Pasamos la tonelada a kilos, como el dato: una tonelada son 1 000 kg." },
            ],
            result: { say: "Es 25 veces 40 kg." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-arena-2a",
            question: "¿Por qué 50 · 10⁶ cambia?",
            steps: [
              { say: "Dejamos delante un número entre 1 y 10: dividimos 50 entre 10 y sumamos 1 al exponente." },
            ],
            result: { say: "5 · 10⁷." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-decimales-vacuna",
    setId: "e4e-decimales",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-vacuna-1a",
            question: "¿Por qué 10 elevado a −2?",
            steps: [
              { say: "Movemos la coma dos lugares a la derecha para tener 4: el exponente es −2." },
            ],
            result: { say: "0,04 = 4 · 10⁻²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-vacuna-2a",
            question: "¿Por qué −2 + 8?",
            steps: [
              { say: "Multiplicamos potencias de la misma base: sumamos los exponentes." },
              { say: "Multiplicamos aparte 4 · 2,5 = 10." },
            ],
            result: { say: "10 · 10⁶." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-vacuna-3a",
            question: "¿Cuánto es 10⁷?",
            steps: [
              { say: "Escribimos un 1 seguido de siete ceros: 10 000 000." },
            ],
            result: { say: "Diez millones." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-decimales-cabello",
    setId: "e4e-decimales",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-cabello-1a",
            question: "¿Por qué por 24?",
            steps: [
              { say: "Pasamos de días a horas, porque la velocidad está en km por hora." },
            ],
            result: { say: "8 760 horas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-cabello-2a",
            question: "¿Cómo se ajusta la coma?",
            steps: [
              { say: "Movemos la coma 4 lugares a la izquierda para dejar 1,314." },
              { say: "Sumamos 4 al exponente: −8 + 4 = −4." },
            ],
            result: { say: "1,314 · 10⁻⁴ km." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-cabello-3a",
            question: "¿Por qué el exponente pasa a 1?",
            steps: [
              { say: "Multiplicamos por cien mil, 10⁵: −4 + 5 = 1." },
            ],
            result: { say: "Son 13,14 cm." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-decimales-molecula",
    setId: "e4e-decimales",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec4-molecula-1a",
            question: "¿Por qué dividimos?",
            steps: [
              { say: "Repartimos un total en partes iguales: dividimos entre el número de partes." },
            ],
            result: { say: "Masa de una = masa total : número de moléculas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec4-molecula-2a",
            question: "¿Por qué sale aproximado?",
            steps: [
              { say: "Comprobamos que 18 : 6,02 no es exacto: lo redondeamos a dos decimales." },
            ],
            result: { say: "Unos 2,99." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec4-molecula-3a",
            question: "¿Por qué −23?",
            steps: [
              { say: "Dividimos entre 10²³: es lo mismo que multiplicar por 10⁻²³." },
            ],
            result: { say: "Un número diminuto, como debe ser." },
          },
        ],
      },
    ],
  },
];
