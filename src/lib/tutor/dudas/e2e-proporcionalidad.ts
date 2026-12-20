import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-proporcionalidad`
 * (`src/components/lesson/notebook/ejercicios/eso2/ProporcionalidadEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_PROPORCIONALIDAD: ExerciseDoubts[] = [
  {
    id: "e2e-proporcionalidad-directa",
    setId: "e2e-proporcionalidad",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-dir-que-es",
            question: "¿Qué es la proporcionalidad directa?",
            steps: [{ say: "Vemos que si una cantidad se multiplica por 2, la otra también; si se divide entre 3, la otra también." }],
            result: { say: "Las dos crecen o bajan a la vez y en la misma proporción." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-dir-misma",
            question: "¿Qué significa «en la misma proporción»?",
            steps: [{ say: "Comprobamos que cada cuaderno cuesta siempre lo mismo: no hay descuento por comprar más." }],
            result: { say: "El precio por cuaderno no cambia." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-dir-175",
            question: "¿Cómo sale 1,75?",
            steps: [{ say: "Pasamos a céntimos: 875 entre 5 son 175 céntimos." }],
            result: { say: "Cada cuaderno cuesta 1,75 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop2e-dir-14",
            question: "¿Cómo sale 14?",
            steps: [{ say: "Multiplicamos 8 por 1,75: 8 por 1 son 8 y 8 por 0,75 son 6.", tex: String.raw`8 + 6 = 14` }],
            result: { say: "14 €." },
          },
          {
            id: "prop2e-dir-regla",
            question: "¿Se puede hacer con regla de tres?",
            steps: [{ say: "Planteamos la proporción.", tex: String.raw`x = \frac{8{,}75 \cdot 8}{5} = \frac{70}{5} = 14` }],
            result: { say: "Sí: sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-dir-constante",
            question: "¿Qué es la constante de proporcionalidad?",
            steps: [{ say: "Dividimos el precio entre los cuadernos: siempre da 1,75." }],
            result: { say: "Es 1,75: el precio de un cuaderno." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-inversa",
    setId: "e2e-proporcionalidad",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-inv-regla-mal",
            question: "¿Por qué no sirve la regla de tres normal?",
            steps: [{ say: "Probamos: con más grifos saldría más tiempo, 8 · 4 : 6, unas 5,3 horas, y eso no tiene sentido." }],
            result: { say: "Más grifos tardan menos: la relación es al revés." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-inv-producto",
            question: "¿Por qué se mantiene el producto?",
            steps: [{ say: "Pensamos en el trabajo total: 6 grifos durante 4 horas es lo mismo que 1 grifo durante 24." }],
            result: { say: "Grifos por horas da siempre el mismo trabajo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-inv-24",
            question: "¿Por qué un grifo tardaría 24 horas?",
            steps: [{ say: "Quitamos 5 de los 6 grifos: el que queda tiene que hacer el trabajo de los 6." }],
            result: { say: "6 veces más tiempo: 24 horas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop2e-inv-dividir",
            question: "¿Por qué ahora se divide?",
            steps: [{ say: "Repartimos las 24 horas de trabajo entre 8 grifos que trabajan a la vez." }],
            result: { say: "24 : 8 = 3 horas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-inv-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [{ say: "Multiplicamos grifos por horas en los dos casos.", tex: String.raw`6 \cdot 4 = 24 \qquad 8 \cdot 3 = 24` }],
            result: { say: "Da lo mismo: es correcto." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-porcentaje",
    setId: "e2e-proporcionalidad",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-por-que-piden",
            question: "¿Me piden un porcentaje o un número de alumnos?",
            steps: [{ say: "Leemos la pregunta: «¿cuántos alumnos?»." }],
            result: { say: "Un número de alumnos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-por-decimal",
            question: "¿Por qué el 35 % es 0,35?",
            steps: [{ say: "Dividimos 35 entre 100." }],
            result: { say: "35 % = 35/100 = 0,35." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-por-91",
            question: "¿Cómo sale 91?",
            steps: [{ say: "Calculamos el 10 % de 260, 26, y lo usamos.", tex: String.raw`26 \cdot 3 + 13 = 78 + 13 = 91` }],
            result: { say: "30 % + 5 % = 35 %: 91 alumnos." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-por-no-bici",
            question: "¿Cuántos no van en bici?",
            steps: [{ say: "Restamos del total.", tex: String.raw`260 - 91 = 169` }],
            result: { say: "169, el 65 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-sueldo",
    setId: "e2e-proporcionalidad",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-sue-dos-pasos",
            question: "¿Puedo calcular la subida y sumarla?",
            steps: [{ say: "Calculamos el 4 % de 1 250, que es 50, y lo sumamos: 1 300." }],
            result: { say: "Sí; el ejercicio lo hace en una sola cuenta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-sue-104",
            question: "¿Por qué 104 %?",
            steps: [{ say: "Sumamos el sueldo entero, 100 %, y lo que sube, 4 %." }],
            result: { say: "El sueldo nuevo es el 104 % del viejo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-sue-indice",
            question: "¿Qué es el índice de variación?",
            steps: [{ say: "Llamamos así al número por el que multiplicamos para aplicar la subida." }],
            result: { say: "Mayor que 1 si sube; menor que 1 si baja." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop2e-sue-cuenta",
            question: "¿Cómo sale 1 300?",
            steps: [{ say: "Multiplicamos 1 250 por 1 y por 0,04 y sumamos.", tex: String.raw`1\,250 + 50 = 1\,300` }],
            result: { say: "1 300 €." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-sue-bajada",
            question: "¿Y si bajara un 4 %?",
            steps: [{ say: "Multiplicamos por 0,96.", tex: String.raw`1\,250 \cdot 0{,}96 = 1\,200` }],
            result: { say: "1 200 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-dos-descuentos",
    setId: "e2e-proporcionalidad",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-dos-intuicion",
            question: "¿No es obvio que son un 30 %?",
            steps: [{ say: "Notamos que el segundo descuento se aplica sobre un precio ya rebajado, no sobre 80." }],
            result: { say: "No es obvio: hay que hacer las cuentas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-dos-080",
            question: "¿Por qué 0,80?",
            steps: [{ say: "Restamos: si nos quitan el 20 %, pagamos el 80 %." }],
            result: { say: "80 · 0,80 = 64 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-dos-sobre-64",
            question: "¿Por qué sobre 64 y no sobre 80?",
            steps: [{ say: "Leemos el enunciado: el segundo descuento es «sobre el precio rebajado»." }],
            result: { say: "El 10 % de 64 son 6,40 €, menos que el 10 % de 80." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop2e-dos-indices",
            question: "¿Por qué se multiplican los índices?",
            steps: [{ say: "Aplicamos uno detrás de otro: multiplicar por 0,80 y luego por 0,90 es multiplicar por 0,72." }],
            result: { say: "Pagamos el 72 %: el descuento total es del 28 %." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "prop2e-dos-diferencia",
            question: "¿Cuánto cambia?",
            steps: [{ say: "Restamos los dos precios.", tex: String.raw`57{,}60 - 56 = 1{,}60` }],
            result: { say: "Con dos descuentos se paga 1,60 € más." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-dos-orden",
            question: "¿Importa el orden de los descuentos?",
            steps: [{ say: "Aplicamos primero el 10 % y luego el 20 %.", tex: String.raw`80 \cdot 0{,}90 \cdot 0{,}80 = 57{,}60` }],
            result: { say: "No: sale lo mismo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-precio-antes",
    setId: "e2e-proporcionalidad",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop2e-ant-sumar",
            question: "¿No basta con sumar el 15 % de 68?",
            steps: [{ say: "Probamos: 68 + 10,20 = 78,20. Le quitamos el 15 % y no vuelve a 68.", tex: String.raw`78{,}20 \cdot 0{,}85 = 66{,}47` }],
            result: { say: "No: el 15 % era de otro precio, el de antes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop2e-ant-85",
            question: "¿Por qué 68 € son el 85 %?",
            steps: [{ say: "Restamos la rebaja: si nos quitan el 15 %, pagamos el 85 % del precio de antes." }],
            result: { say: "68 € es lo que queda: el 85 %." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop2e-ant-x",
            question: "¿Por qué usamos una x?",
            steps: [{ say: "Llamamos x al precio que no sabemos, para escribir la ecuación." }],
            result: { say: "La x es el precio de antes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop2e-ant-dividir",
            question: "¿Por qué se divide?",
            steps: [{ say: "Deshacemos la multiplicación por 0,85: lo contrario de multiplicar es dividir." }],
            result: { say: "68 : 0,85 = 80." },
          },
          {
            id: "prop2e-ant-cuenta",
            question: "¿Cómo se divide entre 0,85?",
            steps: [{ say: "Multiplicamos los dos por 100 para quitar la coma.", tex: String.raw`6\,800 : 85 = 80` }],
            result: { say: "Sale 80." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "prop2e-ant-comprobar",
            question: "¿Por qué hay que comprobar?",
            steps: [{ say: "Aplicamos la rebaja a 80 y vemos si sale 68." }],
            result: { say: "Sale 68: el resultado es correcto." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop2e-ant-ahorro",
            question: "¿Cuánto me he ahorrado?",
            steps: [{ say: "Restamos los dos precios.", tex: String.raw`80 - 68 = 12` }],
            result: { say: "12 €, que es el 15 % de 80." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-tren",
    setId: "e2e-proporcionalidad",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-tre-inversa",
            question: "¿Cómo sé que es inversa?",
            steps: [
              { say: "Nos preguntamos: si la velocidad se duplica, ¿qué pasa con el tiempo? Se reduce a la mitad." },
            ],
            result: { say: "Una magnitud sube y la otra baja en la misma proporción: inversa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-tre-producto",
            question: "¿Por qué multiplicamos 90 por 6?",
            steps: [
              { say: "En la proporcionalidad inversa buscamos el producto, que no cambia." },
              { say: "Vemos que ese producto son los kilómetros del recorrido." },
            ],
            result: { say: "Velocidad por tiempo da siempre 540 km." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro2-tre-regla",
            question: "¿Se puede hacer con regla de tres?",
            steps: [
              { say: "Planteamos la regla de tres inversa: multiplicamos en línea, no en cruz.", tex: String.raw`x = \frac{90 \cdot 6}{100} = 5{,}4` },
            ],
            result: { say: "Sale lo mismo: 5,4 horas." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro2-tre-min",
            question: "¿Por qué 5,4 h no son 5 h 40 min?",
            steps: [
              { say: "Leemos 0,4 como cuatro décimas de hora." },
              { say: "Multiplicamos por 60 para pasarlas a minutos: 24 minutos." },
            ],
            result: { say: "5,4 h = 5 h 24 min." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-jersey",
    setId: "e2e-proporcionalidad",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-jer-euros",
            question: "¿Por qué restamos primero?",
            steps: [
              { say: "Buscamos lo que ha bajado, no lo que cuesta ahora." },
            ],
            result: { say: "La rebaja son 8 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-jer-base",
            question: "¿Por qué entre 50 y no entre 42?",
            steps: [
              { say: "Calculamos el porcentaje sobre el precio de partida, el que tenía antes de la rebaja." },
              { say: "Si dividimos entre 42, nos da otra cosa: cuánto sube de 42 a 50." },
            ],
            result: { say: "La rebaja se mide respecto al precio inicial." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro2-jer-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el 16 % de 50.", tex: String.raw`50 \cdot 0{,}16 = 8` },
              { say: "Restamos: 50 − 8 = 42." },
            ],
            result: { say: "Coincide con el precio rebajado." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-ciclista",
    setId: "e2e-proporcionalidad",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-cic-cuarto",
            question: "¿Por qué un cuarto de hora es 0,25?",
            steps: [
              { say: "Dividimos una hora en 4 partes: 1 : 4 = 0,25." },
            ],
            result: { say: "Un cuarto de hora es 0,25 h, o 15 minutos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-cic-unidad",
            question: "¿Qué es reducir a la unidad?",
            steps: [
              { say: "Calculamos lo que corresponde a una sola unidad: aquí, a una hora." },
              { say: "Con eso ya podemos calcular cualquier otro caso." },
            ],
            result: { say: "En una hora recorre 24 km." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro2-cic-regla",
            question: "¿Y con una regla de tres?",
            steps: [
              { say: "Planteamos: 30 km son 1,25 h; 66 km son x." },
              { say: "Multiplicamos en cruz y dividimos.", tex: String.raw`x = \frac{66 \cdot 1{,}25}{30} = 2{,}75` },
            ],
            result: { say: "Sale lo mismo: 2,75 horas." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro2-cic-minutos",
            question: "¿Por qué 2,75 h no son 2 h 75 min?",
            steps: [
              { say: "Recordamos que una hora tiene 60 minutos: no puede haber 75 minutos sueltos." },
              { say: "Multiplicamos 0,75 por 60 y nos da 45." },
            ],
            result: { say: "2,75 h = 2 h 45 min." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-hotel",
    setId: "e2e-proporcionalidad",
    index: 7,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-hot-total",
            question: "¿Por qué no calculo el 85 % de 153?",
            steps: [
              { say: "Vemos que 153 ya es una parte del hotel, no el hotel entero." },
              { say: "Buscamos el total, que es mayor que 153." },
            ],
            result: { say: "Es un porcentaje inverso: buscamos el total." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-hot-uno",
            question: "¿Por qué entre 85?",
            steps: [
              { say: "Repartimos las 153 habitaciones en 85 partes iguales: cada parte es el 1 %." },
            ],
            result: { say: "El 1 % son 1,8 habitaciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro2-hot-decimal",
            question: "¿1,8 habitaciones tiene sentido?",
            steps: [
              { say: "Usamos ese número solo como paso intermedio, no es una cantidad real." },
              { say: "Al multiplicar por 100 nos sale un número entero, 180." },
            ],
            result: { say: "El resultado final sí es entero." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "pro2-hot-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el 85 % de 180.", tex: String.raw`180 \cdot 0{,}85 = 153` },
            ],
            result: { say: "Coincide con las habitaciones ocupadas." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-embalse",
    setId: "e2e-proporcionalidad",
    index: 8,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-emb-queda",
            question: "¿Por qué calculamos lo que queda?",
            steps: [
              { say: "Nos preguntan por el agua final, no por la que se ha ido." },
              { say: "Restamos al 100 % lo que baja." },
            ],
            result: { say: "Queda el 32 %." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-emb-indice",
            question: "¿De dónde sale 0,32?",
            steps: [
              { say: "Escribimos 32 % como 32/100 = 0,32." },
            ],
            result: { say: "Multiplicar por 0,32 es calcular el 32 %." },
          },
          {
            id: "pro2-emb-dos-pasos",
            question: "¿Y si lo hago en dos pasos?",
            steps: [
              { say: "Calculamos lo que baja: 750 · 0,68 = 510." },
              { say: "Restamos: 750 − 510 = 240." },
            ],
            result: { say: "Sale igual: 240 dam³." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-proporcionalidad-prestamo",
    setId: "e2e-proporcionalidad",
    index: 11,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pro2-pre-0045",
            question: "¿Por qué 4,5 % es 0,045?",
            steps: [
              { say: "Dividimos 4,5 entre 100: movemos la coma dos lugares a la izquierda." },
            ],
            result: { say: "4,5 % = 0,045." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pro2-pre-anual",
            question: "¿Qué quiere decir anual?",
            steps: [
              { say: "Entendemos que ese 4,5 % es lo que se paga por tener el dinero un año entero." },
              { say: "Si lo tenemos menos tiempo, pagamos la parte que toca." },
            ],
            result: { say: "Los intereses son proporcionales al tiempo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pro2-pre-fraccion",
            question: "¿Se puede hacer de golpe?",
            steps: [
              { say: "Escribimos 4 meses como 4/12 de año.", tex: String.raw`8\,000 \cdot 0{,}045 \cdot \frac{4}{12} = 120` },
            ],
            result: { say: "Sale lo mismo: 120 €." },
          },
        ],
      },
    ],
  },
];
