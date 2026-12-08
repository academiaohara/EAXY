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
    index: 2,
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
    index: 3,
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
    index: 4,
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
    index: 5,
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
];
