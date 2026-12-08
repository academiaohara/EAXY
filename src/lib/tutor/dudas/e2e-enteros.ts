import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-enteros`
 * (`src/components/lesson/notebook/ejercicios/eso2/EnterosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_ENTEROS: ExerciseDoubts[] = [
  // 1 · 180 = 2² · 3² · 5 con árbol.
  {
    id: "e2e-enteros-arbol",
    setId: "e2e-enteros",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-arb-18-10",
            question: "¿Por qué 18 · 10 y no otra pareja?",
            steps: [
              { say: "Elegimos una pareja cómoda que dé 180; cualquiera sirve, como 2 · 90 o 12 · 15." },
              { say: "Al final, todas llevan a los mismos primos." },
            ],
            result: { say: "Podemos empezar por la pareja que queramos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-arb-hojas",
            question: "¿Cuándo dejamos de partir?",
            steps: [
              { say: "Paramos cuando un número es primo: ya no se puede partir más." },
              { say: "Partimos 18 en 2 · 9 y el 9 en 3 · 3." },
            ],
            result: { say: "Las hojas del árbol son todas primos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-arb-agrupar",
            question: "¿Cómo se agrupan en potencias?",
            steps: [
              { say: "Contamos las hojas: dos doses, dos treses y un cinco." },
              { say: "Comprobamos.", tex: String.raw`4 \cdot 9 \cdot 5 = 180` },
            ],
            result: { say: "180 = 2² · 3² · 5." },
          },
        ],
      },
    ],
  },

  // 2 · (−7) + (+12) − (−3) − 5 = 3.
  {
    id: "e2e-enteros-sumas",
    setId: "e2e-enteros",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-sum-quitar",
            question: "¿Cómo se quitan los paréntesis?",
            steps: [
              { say: "Miramos el signo de fuera y el de dentro." },
              { say: "Si son iguales, nos queda +; si son distintos, nos queda −.", tex: String.raw`+(+12) = +12 \qquad -(-3) = +3` },
            ],
            result: { say: "Nos queda −7 + 12 + 3 − 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-sum-agrupar",
            question: "¿Por qué separamos positivos y negativos?",
            steps: [
              { say: "Sumamos por un lado lo que suma y por otro lo que resta: así hacemos menos cuentas con signos." },
            ],
            result: { say: "15 positivos y 12 negativos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-sum-resultado",
            question: "¿Por qué sale positivo?",
            steps: [
              { say: "Comparamos: 15 es más que 12, así que gana el positivo." },
              { say: "Restamos para ver por cuánto.", tex: String.raw`15 - 12 = 3` },
            ],
            result: { say: "El resultado es +3." },
          },
        ],
      },
    ],
  },

  // 3 · (−3)(+4) : (−6) = +2.
  {
    id: "e2e-enteros-signos",
    setId: "e2e-enteros",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-sig-regla",
            question: "¿Cuál es la regla de los signos?",
            steps: [
              { say: "Multiplicamos o dividimos dos signos iguales y nos sale +." },
              { say: "Multiplicamos o dividimos dos signos distintos y nos sale −." },
            ],
            result: { say: "Iguales, más; distintos, menos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-sig-izquierda",
            question: "¿Por qué de izquierda a derecha?",
            steps: [
              { say: "Vemos que multiplicación y división tienen la misma prioridad." },
              { say: "Las hacemos en el orden en que aparecen." },
            ],
            result: { say: "Primero la multiplicación, porque va antes." },
          },
          {
            id: "ent2-sig-comprobar",
            question: "¿Cómo compruebo que da +2?",
            steps: [
              { say: "Multiplicamos el resultado por el divisor.", tex: String.raw`(+2) \cdot (-6) = -12` },
            ],
            result: { say: "Sale −12, el número que dividíamos." },
          },
        ],
      },
    ],
  },

  // 4 · (−2)³ · (−2)² = −32.
  {
    id: "e2e-enteros-potencias",
    setId: "e2e-enteros",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-pot-sumar",
            question: "¿Por qué se suman los exponentes?",
            steps: [
              { say: "Escribimos tres (−2) multiplicados y luego dos más: en total cinco." },
            ],
            result: { say: "Misma base al multiplicar: se suman los exponentes." },
          },
          {
            id: "ent2-pot-parentesis",
            question: "¿Importa el paréntesis en (−2)?",
            steps: [
              { say: "Con paréntesis elevamos el −2 entero.", tex: String.raw`(-2)^2 = 4` },
              { say: "Sin paréntesis solo elevamos el 2 y el menos queda fuera.", tex: String.raw`-2^2 = -4` },
            ],
            result: { say: "Sí: el paréntesis dice que el signo también se eleva." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-pot-impar",
            question: "¿Por qué con exponente impar queda negativo?",
            steps: [
              { say: "Multiplicamos los signos por parejas: cada pareja de menos da más." },
              { say: "Con 5 menos, hacemos dos parejas y nos sobra uno." },
            ],
            result: { say: "Exponente par: positivo. Impar: negativo." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-pot-separado",
            question: "¿Cómo salen −8 y +4?",
            steps: [
              { say: "Calculamos (−2)³: exponente impar, negativo.", tex: String.raw`(-2) \cdot (-2) \cdot (-2) = -8` },
              { say: "Calculamos (−2)²: exponente par, positivo.", tex: String.raw`(-2) \cdot (-2) = 4` },
            ],
            result: { say: "(−8) · 4 = −32: coincide." },
          },
        ],
      },
    ],
  },

  // 5 · Baldosas: m.c.d.(360, 240) = 120; 6 baldosas.
  {
    id: "e2e-enteros-baldosas",
    setId: "e2e-enteros",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-bal-mcd",
            question: "¿Por qué el m.c.d. y no el m.c.m.?",
            steps: [
              { say: "Buscamos un lado que quepa justo en 360 y en 240: un divisor de los dos." },
              { say: "Lo queremos lo más grande posible: el máximo común divisor." },
            ],
            result: { say: "Cubrir sin cortar es dividir: m.c.d." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-bal-360",
            question: "¿Cómo sale 360 = 2³ · 3² · 5?",
            steps: [
              { say: "Partimos 360 en 36 · 10.", tex: String.raw`36 = 2^2 \cdot 3^2 \qquad 10 = 2 \cdot 5` },
              { say: "Juntamos los doses: tres." },
            ],
            result: { say: "360 = 2³ · 3² · 5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-bal-menor",
            question: "¿Por qué el menor exponente?",
            steps: [
              { say: "Tomamos 2³ porque 360 no tiene más doses, aunque 240 tenga cuatro." },
              { say: "Tomamos 3 y no 3², porque 240 solo tiene un 3." },
            ],
            result: { say: "El divisor no puede tener más de lo que tiene cada número." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-bal-contar",
            question: "¿Por qué se multiplica 3 · 2?",
            steps: [
              { say: "Colocamos 3 baldosas a lo largo y 2 a lo ancho: 2 filas de 3." },
            ],
            result: { say: "6 baldosas de 120 cm." },
          },
        ],
      },
    ],
  },

  // 6 · √144 = ±12; −16 sin raíz.
  {
    id: "e2e-enteros-raiz",
    setId: "e2e-enteros",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-rai-144",
            question: "¿Cómo sale 144 = 2⁴ · 3²?",
            steps: [
              { say: "Dividimos entre 2 cuatro veces.", tex: String.raw`144 \to 72 \to 36 \to 18 \to 9` },
              { say: "Nos queda 9 = 3 · 3." },
            ],
            result: { say: "144 = 2⁴ · 3²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-rai-mitad",
            question: "¿Por qué se divide cada exponente entre 2?",
            steps: [
              { say: "Buscamos un número que multiplicado por sí mismo dé 144." },
              { say: "Multiplicamos 2² · 3 por sí mismo y los exponentes se duplican.", tex: String.raw`(2^2 \cdot 3)^2 = 2^4 \cdot 3^2` },
            ],
            result: { say: "La raíz deshace el cuadrado: exponentes a la mitad." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-rai-dos",
            question: "¿Por qué hay dos raíces?",
            steps: [
              { say: "Multiplicamos −12 por −12: menos por menos es más, y da 144." },
            ],
            result: { say: "Un número positivo tiene dos raíces: una positiva y otra negativa." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-rai-negativo",
            question: "¿Por qué −16 no tiene raíz?",
            steps: [
              { say: "Probamos con 4: da 16, positivo." },
              { say: "Probamos con −4: también da 16." },
              { say: "Vemos que un número por sí mismo nunca da negativo." },
            ],
            result: { say: "Los números negativos no tienen raíz cuadrada entera." },
          },
        ],
      },
    ],
  },
];
