import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO (Matemáticas B): dudas de alumno de cada ejercicio del cuaderno `e4b-trigonometria`
 * (`src/components/lesson/notebook/ejercicios/eso4b/TrigonometriaEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4B_TRIGONOMETRIA: ExerciseDoubts[] = [
  {
    id: "e4b-trigonometria-razones",
    setId: "e4b-trigonometria",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-raz-partes",
            question: "¿Cuál es el cateto opuesto y cuál el contiguo?",
            steps: [
              { say: "Nos ponemos en el ángulo α: el cateto que tenemos enfrente es el opuesto, aquí el 3." },
              { say: "Tomamos el cateto que forma el ángulo junto con la hipotenusa: es el contiguo, el 4." },
              { say: "Vemos que la hipotenusa, 5, es el lado más largo, el que está frente al ángulo recto." },
            ],
            result: { say: "Opuesto y contiguo dependen del ángulo desde el que miramos." },
          },
          {
            id: "trig4b-raz-pitagoras",
            question: "¿Es de verdad un triángulo rectángulo?",
            steps: [{ say: "Comprobamos Pitágoras.", tex: String.raw`3^2 + 4^2 = 9 + 16 = 25 = 5^2` }],
            result: { say: "Sí: cumple el teorema de Pitágoras." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-raz-seno",
            question: "¿Por qué el seno es opuesto entre hipotenusa?",
            steps: [{ say: "Lo tomamos como definición: el seno compara el lado de enfrente del ángulo con el más largo." }],
            result: { say: "Es la definición de seno.", tex: String.raw`\operatorname{sen}\alpha = \frac{\text{opuesto}}{\text{hipotenusa}}` },
          },
          {
            id: "trig4b-raz-tamano",
            question: "¿Depende el seno del tamaño del triángulo?",
            steps: [{ say: "Ampliamos el triángulo al doble: 6, 8 y 10. Calculamos el seno.", tex: String.raw`\frac{6}{10} = \frac{3}{5}` }],
            result: { say: "No: solo depende del ángulo, porque los triángulos son semejantes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-raz-coseno",
            question: "¿Por qué el coseno usa el 4?",
            steps: [{ say: "Usamos el cateto contiguo, el que toca al ángulo, que mide 4." }],
            result: { say: "Coseno: contiguo entre hipotenusa.", tex: String.raw`\cos\alpha = \frac{4}{5}` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig4b-raz-tangente",
            question: "¿Por qué en la tangente no sale la hipotenusa?",
            steps: [
              { say: "Comparamos los dos catetos entre sí: opuesto entre contiguo." },
              { say: "Comprobamos que también es seno entre coseno.", tex: String.raw`\frac{3/5}{4/5} = \frac{3}{4}` },
            ],
            result: { say: "La tangente solo compara los catetos." },
          },
          {
            id: "trig4b-raz-menor-1",
            question: "¿Por qué la tangente puede ser mayor que 1 y el seno no?",
            steps: [{ say: "Vemos que el seno divide un cateto entre la hipotenusa, que siempre es mayor; la tangente divide dos catetos, y cualquiera puede ser el mayor." }],
            result: { say: "Seno y coseno están entre 0 y 1 en un ángulo agudo; la tangente no tiene tope." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-raz-otro",
            question: "¿Y las razones del otro ángulo agudo?",
            steps: [{ say: "Miramos desde el otro ángulo: ahora el opuesto es el 4 y el contiguo, el 3." }],
            result: { say: "Su seno es 4/5 y su coseno 3/5: se intercambian." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-fundamental",
    setId: "e4b-trigonometria",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-fund-sin-triangulo",
            question: "¿Cómo calculo el coseno si no tengo el triángulo?",
            steps: [{ say: "Usamos una relación que cumplen siempre el seno y el coseno de un mismo ángulo." }],
            result: { say: "Con la relación fundamental no hace falta el triángulo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-fund-por-que",
            question: "¿Por qué seno al cuadrado más coseno al cuadrado da 1?",
            steps: [
              { say: "Dibujamos un triángulo rectángulo de hipotenusa 1: sus catetos miden el seno y el coseno." },
              { say: "Aplicamos Pitágoras.", tex: String.raw`\operatorname{sen}^2\alpha + \cos^2\alpha = 1^2` },
            ],
            result: { say: "Es Pitágoras en un triángulo de hipotenusa 1." },
          },
          {
            id: "trig4b-fund-notacion",
            question: "¿Qué significa sen²α?",
            steps: [{ say: "Leemos el seno de α, elevado al cuadrado.", tex: String.raw`\operatorname{sen}^2\alpha = (\operatorname{sen}\alpha)^2` }],
            result: { say: "Es una forma corta de escribir el seno al cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-fund-036",
            question: "¿De dónde sale 0,36?",
            steps: [
              { say: "Elevamos el seno al cuadrado.", tex: String.raw`0{,}6^2 = 0{,}36` },
              { say: "Despejamos el coseno al cuadrado y hacemos la raíz.", tex: String.raw`\cos^2\alpha = 1 - 0{,}36 = 0{,}64 \qquad \sqrt{0{,}64} = 0{,}8` },
            ],
            result: { say: "0,36 es 0,6 al cuadrado." },
          },
          {
            id: "trig4b-fund-positiva",
            question: "¿Por qué solo la raíz positiva?",
            steps: [{ say: "Recordamos que en un ángulo agudo el coseno es una razón entre longitudes, así que es positivo." }],
            result: { say: "En un ángulo agudo, todas las razones son positivas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig4b-fund-tg",
            question: "¿Por qué la tangente es seno entre coseno?",
            steps: [{ say: "Dividimos opuesto entre hipotenusa por contiguo entre hipotenusa: la hipotenusa se va.", tex: String.raw`\frac{\text{op}/\text{hip}}{\text{cont}/\text{hip}} = \frac{\text{op}}{\text{cont}}` }],
            result: { say: "Seno entre coseno es opuesto entre contiguo, que es la tangente." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-fund-angulo",
            question: "¿Cuánto mide el ángulo?",
            steps: [{ say: "Usamos la tecla inversa del seno en la calculadora.", tex: String.raw`\alpha \approx 36{,}87^{\circ}` }],
            result: { say: "Unos 36,87°: es el ángulo del triángulo 3, 4, 5." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-30-60",
    setId: "e4b-trigonometria",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-3060-por-que",
            question: "¿Por qué partimos de un triángulo equilátero?",
            steps: [{ say: "Recordamos que sus ángulos miden 60°, y al partirlo por la mitad aparece uno de 30°." }],
            result: { say: "El equilátero da exactos los ángulos de 30° y 60°, sin calculadora." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-3060-angulos",
            question: "¿Por qué salen 30° y 60°?",
            steps: [
              { say: "Vemos que la altura parte el ángulo de arriba, de 60°, en dos de 30°." },
              { say: "Comprobamos que el ángulo de la base sigue siendo 60° y el de la altura, 90°." },
            ],
            result: { say: "Cada mitad tiene ángulos de 30°, 60° y 90°." },
          },
          {
            id: "trig4b-3060-base",
            question: "¿Por qué la base de cada mitad mide 1?",
            steps: [{ say: "Vemos que la altura cae justo en el centro del lado de abajo, que mide 2." }],
            result: { say: "La altura parte la base en dos mitades de 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-3060-altura",
            question: "¿Cómo se aplica Pitágoras aquí?",
            steps: [
              { say: "Tomamos la mitad: hipotenusa 2, un cateto 1 y el otro, la altura." },
              { say: "Despejamos la altura.", tex: String.raw`h^2 = 4 - 1 = 3 \qquad h = \sqrt{3}` },
            ],
            result: { say: "La altura mide raíz de 3, unos 1,73." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig4b-3060-leer",
            question: "¿Cuál es el opuesto a 30°?",
            steps: [{ say: "Miramos enfrente del ángulo de 30°, que está arriba: queda la media base, 1." }],
            result: { say: "El opuesto a 30° es 1, y el contiguo, la altura.", tex: String.raw`\operatorname{sen} 30^{\circ} = \frac{1}{2}` },
          },
          {
            id: "trig4b-3060-tg60",
            question: "¿Por qué tg 60° es raíz de 3 entre 1?",
            steps: [{ say: "Nos ponemos en el ángulo de 60°: enfrente tiene la altura y al lado la media base." }],
            result: { say: "Opuesto entre contiguo.", tex: String.raw`\operatorname{tg} 60^{\circ} = \frac{\sqrt{3}}{1}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-3060-cruzadas",
            question: "¿Por qué sen 30° es igual que cos 60°?",
            steps: [{ say: "Vemos que el opuesto a 30° es el contiguo a 60°: es el mismo lado, 1." }],
            result: { say: "En ángulos que suman 90°, el seno de uno es el coseno del otro." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-resolver",
    setId: "e4b-trigonometria",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-res-que-es",
            question: "¿Qué significa resolver un triángulo?",
            steps: [{ say: "Calculamos todo lo que falta: los tres lados y los tres ángulos." }],
            result: { say: "Resolver es hallar todos sus lados y ángulos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-res-90",
            question: "¿Por qué los dos agudos suman 90°?",
            steps: [{ say: "Sumamos los tres ángulos, que dan 180°, y quitamos el recto.", tex: String.raw`180^{\circ} - 90^{\circ} = 90^{\circ}` }],
            result: { say: "Lo que queda tras el ángulo recto se lo reparten los dos agudos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-res-despejar",
            question: "¿Por qué hipotenusa por el seno?",
            steps: [
              { say: "Escribimos el seno con los datos.", tex: String.raw`\operatorname{sen} 30^{\circ} = \frac{a}{10}` },
              { say: "Despejamos multiplicando por 10.", tex: String.raw`a = 10 \cdot 0{,}5 = 5` },
            ],
            result: { say: "Despejamos el cateto de la definición del seno." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig4b-res-cos30",
            question: "¿De dónde sale 5√3?",
            steps: [{ say: "Sustituimos cos 30° = √3/2.", tex: String.raw`10 \cdot \frac{\sqrt{3}}{2} = 5\sqrt{3} \approx 8{,}66` }],
            result: { say: "Diez por raíz de 3 entre 2." },
          },
          {
            id: "trig4b-res-comprobar",
            question: "¿Cómo compruebo los catetos?",
            steps: [{ say: "Aplicamos Pitágoras.", tex: String.raw`5^2 + (5\sqrt{3})^2 = 25 + 75 = 100 = 10^2` }],
            result: { say: "Cumple Pitágoras: son correctos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-res-mitad",
            question: "¿Es casualidad que un cateto sea la mitad de la hipotenusa?",
            steps: [{ say: "Recordamos que sen 30° = 1/2: el cateto opuesto a 30° siempre mide media hipotenusa." }],
            result: { say: "No: pasa en todo triángulo rectángulo con un ángulo de 30°." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-edificio",
    setId: "e4b-trigonometria",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-edi-angulo",
            question: "¿Qué es el ángulo con el que se ve la azotea?",
            steps: [{ say: "Medimos el ángulo entre el suelo y la línea que va de nuestros ojos a lo alto del edificio." }],
            result: { say: "Es el ángulo de elevación." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-edi-por-que-tg",
            question: "¿Por qué la tangente y no el seno?",
            steps: [
              { say: "Vemos qué tenemos: la distancia en el suelo, cateto contiguo, y buscamos la altura, cateto opuesto." },
              { say: "Elegimos la razón que relaciona los dos catetos: la tangente." },
            ],
            result: { say: "El seno pediría la hipotenusa, que no conocemos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-edi-triangulo",
            question: "¿Dónde está el triángulo rectángulo?",
            steps: [{ say: "Unimos nuestro punto, el pie del edificio y la azotea: el edificio forma el ángulo recto con el suelo." }],
            result: { say: "Suelo, fachada y línea de visión forman el triángulo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trig4b-edi-despejar",
            question: "¿Cómo se despeja h?",
            steps: [{ say: "Multiplicamos los dos lados por 20.", tex: String.raw`h = 20 \cdot \operatorname{tg} 40^{\circ} = 20 \cdot 0{,}839 = 16{,}78` }],
            result: { say: "Unos 16,78 m." },
          },
          {
            id: "trig4b-edi-ojos",
            question: "¿Y la altura de nuestros ojos?",
            steps: [{ say: "Suponemos que medimos desde el suelo; si los ojos están a 1,6 m, sumamos esa altura.", tex: String.raw`16{,}78 + 1{,}6 = 18{,}38` }],
            result: { say: "En la vida real habría que sumar la altura desde la que se mide." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-edi-razonable",
            question: "¿Es lógico que mida menos que la distancia?",
            steps: [{ say: "Comparamos con 45°: ahí la altura sería igual a la distancia, 20 m. Con 40°, un poco menos." }],
            result: { say: "Sí: con un ángulo menor que 45°, la altura es menor que la distancia." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-rampa",
    setId: "e4b-trigonometria",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "trig4b-ram-dibujo",
            question: "¿Cómo dibujo la rampa?",
            steps: [{ say: "Dibujamos un triángulo rectángulo: la rampa es la hipotenusa, 6 m, y el desnivel es el lado vertical, 0,9 m." }],
            result: { say: "La rampa es el lado inclinado, el más largo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "trig4b-ram-por-que-seno",
            question: "¿Por qué ahora el seno?",
            steps: [{ say: "Vemos qué conocemos: el cateto opuesto al ángulo y la hipotenusa. Los relaciona el seno." }],
            result: { say: "Opuesto e hipotenusa: seno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trig4b-ram-inversa",
            question: "¿Qué es la función inversa del seno?",
            steps: [
              { say: "Vemos que ahora conocemos el seno y buscamos el ángulo: el camino al revés." },
              { say: "Pulsamos SHIFT y la tecla del seno en la calculadora, en modo grados." },
            ],
            result: { say: "Da el ángulo cuyo seno es el número dado.", tex: String.raw`\operatorname{arc\,sen}\ 0{,}15 \approx 8{,}63^{\circ}` },
          },
          {
            id: "trig4b-ram-modo",
            question: "¿Y si me sale 0,15 y pico en la calculadora?",
            steps: [{ say: "Comprobamos el modo: si está en radianes, da 0,1506; lo pasamos a grados (DEG)." }],
            result: { say: "Hay que tener la calculadora en grados." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "trig4b-ram-pendiente",
            question: "¿Qué pendiente en porcentaje es?",
            steps: [
              { say: "Calculamos el avance horizontal con Pitágoras.", tex: String.raw`\sqrt{36 - 0{,}81} = \sqrt{35{,}19} \approx 5{,}93` },
              { say: "Dividimos el desnivel entre el avance.", tex: String.raw`\frac{0{,}9}{5{,}93} \approx 0{,}152 \to 15{,}2\,\%` },
            ],
            result: { say: "Una pendiente de alrededor del 15 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-coseno",
    setId: "e4b-trigonometria",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb4-coseno-1a",
            question: "¿De dónde sale la relación?",
            steps: [
              { say: "Aplicamos Pitágoras a un triángulo de hipotenusa 1: los catetos son el seno y el coseno." },
            ],
            result: { say: "sen² + cos² = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb4-coseno-2a",
            question: "¿Por qué positivo?",
            steps: [
              { say: "Recordamos que en un ángulo agudo todas las razones son positivas." },
            ],
            result: { say: "sen α = 0,8." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb4-coseno-3a",
            question: "¿Se puede ver en un triángulo?",
            steps: [
              { say: "Dibujamos un triángulo 3, 4, 5: el coseno es 3/5 = 0,6 y el seno, 4/5." },
            ],
            result: { say: "Tangente 4/3." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-sombra",
    setId: "e4b-trigonometria",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb4-sombra-1a",
            question: "¿Por qué la tangente?",
            steps: [
              { say: "Vemos que conocemos un cateto, la sombra, y buscamos el otro, la altura." },
            ],
            result: { say: "Cateto opuesto entre contiguo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb4-sombra-2a",
            question: "¿Cómo uso la calculadora?",
            steps: [
              { say: "Comprobamos que está en grados (DEG) y tecleamos tan 35." },
            ],
            result: { say: "0,7002…" },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-compas",
    setId: "e4b-trigonometria",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb4-compas-1a",
            question: "¿Por qué 30°?",
            steps: [
              { say: "Partimos el ángulo de 60° por la mitad con la altura." },
            ],
            result: { say: "Dos triángulos rectángulos iguales." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb4-compas-2a",
            question: "¿Por qué el seno?",
            steps: [
              { say: "Buscamos el cateto opuesto al ángulo de 30° conociendo la hipotenusa." },
            ],
            result: { say: "10 · sen 30° = 5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb4-compas-3a",
            question: "¿Tiene sentido que dé 10?",
            steps: [
              { say: "Vemos que con 60° el triángulo tiene tres ángulos de 60°: es equilátero." },
            ],
            result: { say: "El radio mide como los brazos." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-escalera",
    setId: "e4b-trigonometria",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb4-escalera-1a",
            question: "¿Por qué el coseno?",
            steps: [
              { say: "Vemos que conocemos el cateto pegado al ángulo y la hipotenusa." },
            ],
            result: { say: "Contiguo entre hipotenusa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb4-escalera-2a",
            question: "¿Cómo saco el ángulo?",
            steps: [
              { say: "Usamos la tecla SHIFT y cos en la calculadora con 0,25." },
            ],
            result: { say: "75,52°." },
          },
        ],
      },
    ],
  },
  {
    id: "e4b-trigonometria-isosceles",
    setId: "e4b-trigonometria",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "trb4-isosceles-1a",
            question: "¿Por qué 8?",
            steps: [
              { say: "Vemos que en un isósceles la altura cae en el punto medio de la base." },
            ],
            result: { say: "16 : 2 = 8." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "trb4-isosceles-2a",
            question: "¿Cómo lo saco?",
            steps: [
              { say: "Tecleamos SHIFT y tan con 0,75." },
            ],
            result: { say: "36,87°." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "trb4-isosceles-3a",
            question: "¿Por qué dos veces?",
            steps: [
              { say: "Recordamos que los dos ángulos de la base de un isósceles son iguales." },
            ],
            result: { say: "El tercero, 106,26°." },
          },
        ],
      },
    ],
  },
];
