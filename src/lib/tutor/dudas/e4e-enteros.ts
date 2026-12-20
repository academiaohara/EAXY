import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4e-enteros`
 * (`src/components/lesson/notebook/ejercicios/eso4/EnterosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_ENTEROS: ExerciseDoubts[] = [
  // 1 · Ordenar −3, |−5|, 2, −7, 0.
  {
    id: "e4e-enteros-orden",
    setId: "e4e-enteros",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-abs-positivo",
            question: "¿Por qué |−5| es 5 y no −5?",
            steps: [
              { say: "Leemos el valor absoluto como la distancia del número al cero." },
              { say: "Contamos: del −5 al 0 hay 5 pasos." },
              { say: "Una distancia no puede ser negativa, así que nos queda 5.", tex: String.raw`|-5| = 5` },
            ],
            result: { say: "El valor absoluto quita el signo: |−5| = 5." },
          },
          {
            id: "ent4-abs-primero",
            question: "¿Por qué calculamos primero el valor absoluto?",
            steps: [
              { say: "Necesitamos saber qué número es |−5| antes de colocarlo." },
              { say: "Lo calculamos y vemos que en realidad es el 5, positivo." },
            ],
            result: { say: "Para ordenar hay que saber cuánto vale cada uno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-orden-negativos",
            question: "¿Por qué −7 es menor que −3, si 7 es mayor que 3?",
            steps: [
              { say: "Colocamos los dos en la recta: −7 queda más a la izquierda que −3." },
              { say: "Pensamos en temperaturas: −7 °C es más frío que −3 °C." },
              { say: "Vemos que, entre negativos, cuanto más lejos del cero, menor es el número." },
            ],
            result: { say: "Con negativos se da la vuelta: −7 < −3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-orden-escribir",
            question: "¿Puedo escribir 5 en lugar de |−5| en la respuesta?",
            steps: [
              { say: "Usamos los números tal como los da el enunciado, para que se vea cuál es cuál." },
              { say: "Aun así, nos vale igual: |−5| y 5 son el mismo número." },
            ],
            result: { say: "Mejor dejar |−5|, pero vale 5." },
          },
          {
            id: "ent4-orden-cero",
            question: "¿Dónde va el 0 en el orden?",
            steps: [
              { say: "Situamos el 0 en el centro de la recta: mayor que cualquier negativo y menor que cualquier positivo." },
            ],
            result: { say: "El 0 separa los negativos de los positivos." },
          },
        ],
      },
    ],
  },

  // 2 · −3 · (4 − 7) + (−12) : (−4) = 12.
  {
    id: "e4e-enteros-combinadas",
    setId: "e4e-enteros",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ent4-comb-orden",
            question: "¿En qué orden se hacen las operaciones?",
            steps: [
              { say: "Hacemos primero los paréntesis." },
              { say: "Después hacemos multiplicaciones y divisiones, de izquierda a derecha." },
              { say: "Al final hacemos sumas y restas." },
            ],
            result: { say: "Paréntesis, luego · y :, luego + y −." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ent4-comb-4-7",
            question: "¿Por qué 4 − 7 da −3?",
            steps: [
              { say: "Empezamos en el 4 de la recta y retrocedemos 7 pasos." },
              { say: "Llegamos al 0 tras 4 pasos y nos faltan 3 más: acabamos en −3.", tex: String.raw`4 - 7 = -3` },
            ],
            result: { say: "Restamos más de lo que hay, así que el resultado es negativo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-comb-signos",
            question: "¿Por qué −3 · (−3) da positivo?",
            steps: [
              { say: "Aplicamos la regla de los signos: menos por menos es más." },
              { say: "Multiplicamos los números sin signo.", tex: String.raw`3 \cdot 3 = 9` },
              { say: "Ponemos el signo positivo.", tex: String.raw`-3 \cdot (-3) = 9` },
            ],
            result: { say: "Dos negativos multiplicados dan positivo." },
          },
          {
            id: "ent4-comb-division",
            question: "¿Y la división también sigue la regla de los signos?",
            steps: [
              { say: "Aplicamos la misma regla: menos entre menos es más.", tex: String.raw`(-12) : (-4) = 3` },
              { say: "Comprobamos multiplicando: 3 · (−4) = −12." },
            ],
            result: { say: "Sí: la división tiene la misma regla de signos." },
          },
          {
            id: "ent4-comb-no-sumar",
            question: "¿Por qué no sumamos 9 + (−12) antes de dividir?",
            steps: [
              { say: "Respetamos la prioridad: la división va antes que la suma." },
              { say: "Si sumáramos primero, nos saldría otro resultado, y estaría mal." },
            ],
            result: { say: "Primero las divisiones, después las sumas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-comb-suma",
            question: "¿De dónde sale el + entre 9 y 3?",
            steps: [
              { say: "Miramos el enunciado: entre los dos bloques hay un +." },
              { say: "Sustituimos cada bloque por su resultado.", tex: String.raw`9 + 3 = 12` },
            ],
            result: { say: "El + ya estaba en el enunciado." },
          },
        ],
      },
    ],
  },

  // 3 · 7/4 y −2/3 en la recta.
  {
    id: "e4e-enteros-recta",
    setId: "e4e-enteros",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-recta-enteros",
            question: "¿Cómo se sacan los enteros de 7/4?",
            steps: [
              { say: "Dividimos 7 entre 4: cabe 1 vez y sobran 3.", tex: String.raw`7 = 4 \cdot 1 + 3` },
              { say: "Escribimos la fracción como el entero más lo que sobra.", tex: String.raw`\frac{7}{4} = 1 + \frac{3}{4}` },
            ],
            result: { say: "7/4 es 1 y tres cuartos." },
          },
          {
            id: "ent4-recta-dibujar",
            question: "¿Cómo lo dibujo en la recta?",
            steps: [
              { say: "Partimos el tramo entre 1 y 2 en 4 partes iguales." },
              { say: "Contamos 3 partes desde el 1 hacia la derecha." },
            ],
            result: { say: "7/4 queda a tres cuartos del camino entre 1 y 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-recta-negativa",
            question: "¿Por qué −2/3 está entre −1 y 0?",
            steps: [
              { say: "Vemos que 2/3 es menos que una unidad: está entre 0 y 1." },
              { say: "Le ponemos el signo menos y lo llevamos al lado izquierdo del cero." },
            ],
            result: { say: "Una fracción menor que 1 con signo menos cae entre −1 y 0." },
          },
          {
            id: "ent4-recta-izquierda",
            question: "¿Por qué contamos hacia la izquierda?",
            steps: [
              { say: "Empezamos en el 0 y vamos hacia los negativos, que están a la izquierda." },
              { say: "Contamos dos tercios desde el 0: nos queda más cerca del −1 que del 0." },
            ],
            result: { say: "Los negativos se cuentan desde el 0 hacia la izquierda." },
          },
        ],
      },
    ],
  },

  // 4 · 84/126 = 2/3.
  {
    id: "e4e-enteros-simplificar",
    setId: "e4e-enteros",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ent4-simp-irreducible",
            question: "¿Qué significa irreducible?",
            steps: [
              { say: "Llamamos irreducible a la fracción que ya no se puede simplificar más." },
              { say: "Lo comprobamos viendo que numerador y denominador no tienen ningún divisor común salvo el 1." },
            ],
            result: { say: "Es la fracción más simple posible." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ent4-simp-descomponer",
            question: "¿Cómo se descompone 84?",
            steps: [
              { say: "Dividimos entre 2 mientras se pueda.", tex: String.raw`84 : 2 = 42 \qquad 42 : 2 = 21` },
              { say: "Seguimos con el 3 y luego con el 7.", tex: String.raw`21 : 3 = 7 \qquad 7 : 7 = 1` },
              { say: "Juntamos los divisores primos que hemos usado.", tex: String.raw`84 = 2^2 \cdot 3 \cdot 7` },
            ],
            result: { say: "84 = 2² · 3 · 7." },
          },
          {
            id: "ent4-simp-126",
            question: "¿Y 126?",
            steps: [
              { say: "Dividimos entre 2 una vez.", tex: String.raw`126 : 2 = 63` },
              { say: "Dividimos entre 3 dos veces y nos queda 7.", tex: String.raw`63 : 3 = 21 \qquad 21 : 3 = 7` },
            ],
            result: { say: "126 = 2 · 3² · 7." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-simp-mcd",
            question: "¿Cómo se calcula el m.c.d.?",
            steps: [
              { say: "Tomamos los factores primos comunes a los dos." },
              { say: "Elegimos cada uno con el menor exponente.", tex: String.raw`2^1 \qquad 3^1 \qquad 7^1` },
              { say: "Los multiplicamos.", tex: String.raw`2 \cdot 3 \cdot 7 = 42` },
            ],
            result: { say: "Comunes con el menor exponente: 42." },
          },
          {
            id: "ent4-simp-por-que-mcd",
            question: "¿Por qué el m.c.d. y no simplificar poco a poco?",
            steps: [
              { say: "Podemos simplificar poco a poco, entre 2, luego entre 3, luego entre 7." },
              { say: "Usamos el m.c.d. porque lo hace todo de una vez y ya queda irreducible." },
            ],
            result: { say: "Las dos formas valen; el m.c.d. es más rápido." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-simp-dividir",
            question: "¿Por qué dividimos arriba y abajo por lo mismo?",
            steps: [
              { say: "Dividimos los dos entre 42 y la fracción conserva su valor, como 2/4 y 1/2." },
              { say: "Calculamos.", tex: String.raw`84 : 42 = 2 \qquad 126 : 42 = 3` },
            ],
            result: { say: "Es una fracción equivalente, más simple." },
          },
          {
            id: "ent4-simp-comprobar",
            question: "¿Cómo compruebo que 2/3 es irreducible?",
            steps: [
              { say: "Buscamos divisores comunes de 2 y 3: solo el 1." },
            ],
            result: { say: "2 y 3 no comparten divisores: es irreducible." },
          },
        ],
      },
    ],
  },

  // 5 · (2/3)⁻² · (3/2)³ : 9/4 = 27/8.
  {
    id: "e4e-enteros-potencias",
    setId: "e4e-enteros",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-pot-negativo",
            question: "¿Qué significa el exponente −2?",
            steps: [
              { say: "Le damos la vuelta a la fracción y el exponente pasa a positivo.", tex: String.raw`\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^{2}` },
              { say: "Comprobamos con números.", tex: String.raw`\left(\frac{3}{2}\right)^{2} = \frac{9}{4}` },
            ],
            result: { say: "Exponente negativo: inversa con exponente positivo." },
          },
          {
            id: "ent4-pot-9-4",
            question: "¿Cómo sé que 9/4 es (3/2)²?",
            steps: [
              { say: "Vemos que 9 es 3² y 4 es 2².", tex: String.raw`\frac{9}{4} = \frac{3^2}{2^2} = \left(\frac{3}{2}\right)^2` },
            ],
            result: { say: "Arriba y abajo son cuadrados." },
          },
          {
            id: "ent4-pot-misma-base",
            question: "¿Para qué ponerlo todo con la misma base?",
            steps: [
              { say: "Usamos las propiedades de las potencias, que solo funcionan con la misma base." },
            ],
            result: { say: "Con la misma base podemos sumar y restar exponentes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-pot-exponentes",
            question: "¿De dónde sale 2 + 3 − 2?",
            steps: [
              { say: "Sumamos exponentes al multiplicar.", tex: String.raw`\left(\frac{3}{2}\right)^{2} \cdot \left(\frac{3}{2}\right)^{3} = \left(\frac{3}{2}\right)^{5}` },
              { say: "Restamos al dividir.", tex: String.raw`\left(\frac{3}{2}\right)^{5} : \left(\frac{3}{2}\right)^{2} = \left(\frac{3}{2}\right)^{3}` },
            ],
            result: { say: "Producto, se suman; cociente, se restan." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-pot-calcular",
            question: "¿Cómo sale 27/8?",
            steps: [
              { say: "Elevamos arriba y abajo.", tex: String.raw`\frac{3^3}{2^3} = \frac{3 \cdot 3 \cdot 3}{2 \cdot 2 \cdot 2} = \frac{27}{8}` },
            ],
            result: { say: "3³ = 27 y 2³ = 8." },
          },
        ],
      },
    ],
  },

  // 6 · El sueldo: queda 2/5 = 480 € → 1 200 €.
  {
    id: "e4e-enteros-sueldo",
    setId: "e4e-enteros",
    index: 9,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-sueldo-uno",
            question: "¿Por qué restamos de 1?",
            steps: [
              { say: "Tomamos el sueldo entero como 1, la unidad." },
              { say: "Quitamos el tercio del alquiler.", tex: String.raw`1 - \frac{1}{3} = \frac{3}{3} - \frac{1}{3} = \frac{2}{3}` },
            ],
            result: { say: "Nos quedan 2/3 del sueldo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-sueldo-de-lo-que-queda",
            question: "¿Por qué la comida no es 2/5 del sueldo?",
            steps: [
              { say: "Leemos bien: son 2/5 «de lo que queda», no del sueldo entero." },
              { say: "Calculamos una fracción de otra fracción multiplicando.", tex: String.raw`\frac{2}{5} \cdot \frac{2}{3} = \frac{4}{15}` },
            ],
            result: { say: "La comida es 4/15 del sueldo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-sueldo-restar",
            question: "¿Cómo se restan 2/3 y 4/15?",
            steps: [
              { say: "Buscamos denominador común: 15.", tex: String.raw`\frac{2}{3} = \frac{10}{15}` },
              { say: "Restamos los numeradores.", tex: String.raw`\frac{10}{15} - \frac{4}{15} = \frac{6}{15}` },
              { say: "Simplificamos entre 3.", tex: String.raw`\frac{6}{15} = \frac{2}{5}` },
            ],
            result: { say: "Queda 2/5 del sueldo." },
          },
          {
            id: "ent4-sueldo-otra-forma",
            question: "¿Hay otra forma de verlo?",
            steps: [
              { say: "Si de lo que queda se gasta 2/5, nos sobran 3/5 de ello." },
              { say: "Calculamos los 3/5 de 2/3.", tex: String.raw`\frac{3}{5} \cdot \frac{2}{3} = \frac{6}{15} = \frac{2}{5}` },
            ],
            result: { say: "Sale lo mismo: 2/5." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent4-sueldo-unidad",
            question: "¿Qué es reducir a la unidad?",
            steps: [
              { say: "Sabemos que 2 quintos son 480 €, así que un quinto es la mitad.", tex: String.raw`480 : 2 = 240` },
              { say: "Multiplicamos por 5 para tener los cinco quintos, el sueldo entero.", tex: String.raw`240 \cdot 5 = 1\,200` },
            ],
            result: { say: "Pasamos por una parte para llegar al todo: 1 200 €." },
          },
          {
            id: "ent4-sueldo-comprobar",
            question: "¿Cómo compruebo que son 1 200 €?",
            steps: [
              { say: "Quitamos el alquiler, un tercio.", tex: String.raw`1\,200 - 400 = 800` },
              { say: "Quitamos la comida, 2/5 de 800.", tex: String.raw`800 - 320 = 480` },
            ],
            result: { say: "Quedan 480 €, como dice el enunciado." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-enteros-congelador",
    setId: "e4e-enteros",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-congelador-1a",
            question: "¿Por qué 18 − (−15)?",
            steps: [
              { say: "Medimos la distancia entre dos temperaturas restando la menor a la mayor." },
              { say: "Restamos un negativo, que es sumar: 18 + 15 = 33." },
            ],
            result: { say: "Baja 33 grados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-congelador-2a",
            question: "¿Por qué dividimos entre 3?",
            steps: [
              { say: "Agrupamos la bajada total en trozos de 3 grados, los que baja cada 2 minutos." },
            ],
            result: { say: "Hay 11 trozos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-congelador-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Bajamos 3 grados 11 veces desde 18: 18 − 33 = −15." },
            ],
            result: { say: "Llega justo a −15 °C." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-enteros-arquimedes",
    setId: "e4e-enteros",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-arquimedes-1a",
            question: "¿Por qué negativos?",
            steps: [
              { say: "Tomamos el año 0 como origen: lo que va antes lo contamos hacia la izquierda." },
            ],
            result: { say: "212 a. C. es −212." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-arquimedes-2a",
            question: "¿Por qué no sale negativo?",
            steps: [
              { say: "Restamos un número más pequeño, −287, a otro mayor, −212: el resultado es positivo." },
              { say: "Comprobamos que −212 está más a la derecha en la recta." },
            ],
            result: { say: "Vivió 75 años." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-enteros-pelota",
    setId: "e4e-enteros",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-pelota-1a",
            question: "¿Por qué conservamos 2/3?",
            steps: [
              { say: "Quitamos al bote entero, 1, la parte que pierde, 1/3." },
            ],
            result: { say: "Le quedan 2/3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-pelota-2a",
            question: "¿Por qué una potencia?",
            steps: [
              { say: "Aplicamos el 2/3 sobre la altura del bote anterior, no sobre la inicial: repetimos la multiplicación." },
            ],
            result: { say: "Tres veces seguidas es elevar al cubo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-pelota-3a",
            question: "¿Cómo se multiplica por 2,7?",
            steps: [
              { say: "Dividimos 2,7 entre 27: 0,1." },
              { say: "Multiplicamos por 8: 0,8." },
            ],
            result: { say: "El tercer bote llega a 80 cm." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-enteros-poste",
    setId: "e4e-enteros",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-poste-1a",
            question: "¿Por qué restamos de 1?",
            steps: [
              { say: "Tomamos el poste entero como 1 y le quitamos la parte blanca." },
            ],
            result: { say: "Quedan 3/4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-poste-2a",
            question: "¿Por qué un tercio?",
            steps: [
              { say: "Repartimos el resto: si dos tercios son azules, nos queda un tercio rojo." },
              { say: "Calculamos un tercio de tres cuartos multiplicando." },
            ],
            result: { say: "El rojo es 1/4 del poste." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-poste-3a",
            question: "¿Por qué por 4?",
            steps: [
              { say: "Sabemos lo que mide un cuarto: multiplicamos por 4 para tener los cuatro cuartos." },
            ],
            result: { say: "6 m." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent4-poste-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos blanco, azul y rojo: 1,5 + 3 + 1,5 = 6." },
            ],
            result: { say: "Coincide con el poste." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-enteros-plazos",
    setId: "e4e-enteros",
    index: 10,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent4-plazos-1a",
            question: "¿Por qué 5/7?",
            steps: [
              { say: "Restamos al total lo que paga al principio." },
            ],
            result: { say: "Le quedan 5/7 por pagar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent4-plazos-2a",
            question: "¿Por qué 2/5?",
            steps: [
              { say: "Restamos al resto los 3/5 que paga el segundo mes: queda 2/5 de ese resto." },
              { say: "Multiplicamos porque es una fracción de otra fracción." },
            ],
            result: { say: "El último pago es 2/7 del precio." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent4-plazos-3a",
            question: "¿Cómo se pasa de 2/7 al total?",
            steps: [
              { say: "Dividimos entre el numerador para tener un séptimo y multiplicamos por el denominador." },
            ],
            result: { say: "840 €." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent4-plazos-4a",
            question: "¿De dónde sale 600?",
            steps: [
              { say: "Restamos al precio lo del primer pago: 840 − 240 = 600." },
            ],
            result: { say: "Los tres pagos suman 840 €." },
          },
        ],
      },
    ],
  },
];
