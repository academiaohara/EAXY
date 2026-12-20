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
    index: 3,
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
    index: 4,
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
    index: 7,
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
    index: 8,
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
  {
    id: "e2e-enteros-cuerdas",
    setId: "e2e-enteros",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-cue-mcd",
            question: "¿Por qué es el m.c.d. y no el m.c.m.?",
            steps: [
              { say: "Buscamos un número que quepa dentro de 20 y dentro de 30: un divisor de los dos." },
              { say: "Con el m.c.m. obtenemos un número mayor que las cuerdas, y no cabe en ellas." },
            ],
            result: { say: "Partir en trozos iguales es dividir: buscamos el máximo común divisor." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-cue-descomp",
            question: "¿Cómo sale 20 = 2² · 5?",
            steps: [
              { say: "Dividimos 20 entre 2 y nos da 10; 10 entre 2, 5; y 5 ya es primo.", tex: String.raw`20 = 2 \cdot 2 \cdot 5` },
            ],
            result: { say: "Dos doses y un cinco.", tex: String.raw`20 = 2^2 \cdot 5` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-cue-menor",
            question: "¿Por qué el 2 sin elevar al cuadrado?",
            steps: [
              { say: "Vemos que 30 solo lleva un 2; si cogemos dos, el número ya no cabe en 30." },
            ],
            result: { say: "En el m.c.d. cada primo común va con el exponente menor." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-cue-comprobar",
            question: "¿Y si los cortara de 5 m?",
            steps: [
              { say: "Contamos: saldrían 4 trozos de una cuerda y 6 de la otra, 10 en total." },
              { say: "Vemos que también valen, pero son más cortos que 10 m." },
            ],
            result: { say: "Valen, pero no son los más largos posibles." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-enteros-mermelada",
    setId: "e2e-enteros",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-mer-divisor",
            question: "¿Por qué tiene que ser un divisor?",
            steps: [
              { say: "Repartimos 80 botes en cajas de b botes: hacemos la división 80 : b." },
              { say: "Si la división no es exacta, nos sobran botes sin caja." },
            ],
            result: { say: "Solo valen los números que dividen exactamente a 80." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-mer-parar",
            question: "¿Cuándo sé que ya no hay más parejas?",
            steps: [
              { say: "Probamos los números de uno en uno: 1, 2, 3, 4, 5…" },
              { say: "Paramos al llegar a 8 · 10: el siguiente, 9, ya es mayor que su pareja." },
            ],
            result: { say: "Cuando los dos números de la pareja se cruzan, ya están todas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-mer-uno",
            question: "¿Cuenta una caja con los 80 botes?",
            steps: [
              { say: "Contamos también los casos extremos: 1 caja de 80 y 80 cajas de 1." },
              { say: "Si no los queremos, nos quedan 8 formas." },
            ],
            result: { say: "Con los extremos son 10 formas; sin ellos, 8." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-enteros-equipos",
    setId: "e2e-enteros",
    index: 6,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-equ-divisores",
            question: "¿Por qué los divisores de 24?",
            steps: [
              { say: "Repartimos los 24 alumnos de 2.º A en equipos iguales: la división tiene que ser exacta." },
            ],
            result: { say: "El tamaño del equipo tiene que dividir a 24." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-equ-30",
            question: "¿No vale con mirar solo una clase?",
            steps: [
              { say: "Probamos con 4: vale para 2.º A, pero 30 : 4 no es exacta y en 2.º B sobran 2." },
            ],
            result: { say: "El tamaño tiene que valer en las dos clases a la vez." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-equ-mcd",
            question: "¿Qué tiene que ver con el m.c.d.?",
            steps: [
              { say: "Vemos que el mayor de los comunes es 6: es el m.c.d. de 24 y 30." },
              { say: "Comprobamos que los demás divisores comunes son los divisores de 6." },
            ],
            result: { say: "Los divisores comunes son los divisores del m.c.d.", tex: String.raw`\text{m.c.d.}(24,\,30) = 6` },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-equ-cuantos",
            question: "¿De dónde sale 12 + 15?",
            steps: [
              { say: "Dividimos cada clase entre 2.", tex: String.raw`24 : 2 = 12 \qquad 30 : 2 = 15` },
              { say: "Sumamos los equipos de las dos clases." },
            ],
            result: { say: "Con equipos de 2 salen 27 equipos." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-enteros-autobuses",
    setId: "e2e-enteros",
    index: 9,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-bus-mcm",
            question: "¿Por qué el m.c.m. y no el m.c.d.?",
            steps: [
              { say: "Contamos los momentos en que pasa cada línea: son múltiplos de 24 y de 36." },
              { say: "Coinciden en los múltiplos comunes, y queremos el primero." },
            ],
            result: { say: "Repetirse cada cierto tiempo es cosa de múltiplos: m.c.m." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-bus-36",
            question: "¿Cómo sale 36 = 2² · 3²?",
            steps: [
              { say: "Partimos 36 en 4 · 9, y cada uno en primos.", tex: String.raw`36 = 2 \cdot 2 \cdot 3 \cdot 3` },
            ],
            result: { say: "Dos doses y dos treses.", tex: String.raw`36 = 2^2 \cdot 3^2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-bus-mayor",
            question: "¿Por qué el mayor exponente?",
            steps: [
              { say: "Buscamos un múltiplo de los dos: tiene que contener a 24 entero y a 36 entero." },
              { say: "Con 2³ nos cabe el 24; con 3², el 36." },
            ],
            result: { say: "En el m.c.m. van todos los primos, con el mayor exponente." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-bus-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Dividimos 72 entre cada intervalo.", tex: String.raw`72 : 24 = 3 \qquad 72 : 36 = 2` },
              { say: "Vemos que A ha pasado 3 veces y B, 2: los dos llegan a la vez." },
            ],
            result: { say: "A las 8:12 coinciden por primera vez." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-enteros-cable",
    setId: "e2e-enteros",
    index: 10,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-cab-multiplo",
            question: "¿Por qué múltiplo y no divisor?",
            steps: [
              { say: "Juntamos trozos de 15 m: el rollo mide 15, 30, 45… metros." },
              { say: "Hacemos lo mismo con los de 18: 18, 36, 54…" },
            ],
            result: { say: "La longitud está en las dos listas: es un múltiplo común." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-cab-18",
            question: "¿Cómo sale 18 = 2 · 3²?",
            steps: [
              { say: "Dividimos 18 entre 2 y nos da 9; 9 es 3 por 3.", tex: String.raw`18 = 2 \cdot 3 \cdot 3` },
            ],
            result: { say: "Un dos y dos treses.", tex: String.raw`18 = 2 \cdot 3^2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-cab-no-270",
            question: "¿Por qué no multiplico 15 · 18?",
            steps: [
              { say: "Multiplicamos: 15 · 18 = 270, que es múltiplo común, pero no el menor." },
              { say: "El 3 está en los dos números y lo contaríamos dos veces." },
            ],
            result: { say: "El m.c.m. es 90; 270 es otro múltiplo común." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-cab-solo",
            question: "¿Cómo sé que no hay otra solución?",
            steps: [
              { say: "Escribimos los múltiplos de 90: 90 se queda corto y 270 se pasa." },
              { say: "Comprobamos 180: 180 : 15 = 12 y 180 : 18 = 10, las dos exactas." },
            ],
            result: { say: "Solo 180 cumple las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e2e-enteros-batiscafo",
    setId: "e2e-enteros",
    index: 11,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent2-bat-cero",
            question: "¿Por qué medimos desde el agua?",
            steps: [
              { say: "Elegimos un cero cómodo: el nivel del agua." },
              { say: "Ponemos signo más a lo de arriba y signo menos a lo de abajo." },
            ],
            result: { say: "Con el agua como cero, el fondo es −470 y la grúa, +90." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent2-bat-resta",
            question: "¿Por qué restamos 120?",
            steps: [
              { say: "Soltamos cable hacia abajo: el batiscafo baja 120 m desde la punta de la grúa." },
              { say: "Bajar es restar: lo restamos.", tex: String.raw`90 - 120 = -30` },
            ],
            result: { say: "El signo menos nos dice que ya está bajo el agua." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent2-bat-distancia",
            question: "¿Por qué menos menos 470?",
            steps: [
              { say: "Calculamos una distancia restando la posición de abajo a la de arriba." },
              { say: "Restar un negativo es sumar: nos queda −30 + 470." },
            ],
            result: { say: "Del batiscafo al fondo hay 440 m." },
          },
          {
            id: "ent2-bat-otra",
            question: "¿Se puede hacer de otra forma?",
            steps: [
              { say: "Calculamos el cable que queda bajo el agua.", tex: String.raw`120 - (55 + 35) = 30` },
              { say: "Se lo restamos a la profundidad.", tex: String.raw`470 - 30 = 440` },
            ],
            result: { say: "Sale lo mismo: 440 m." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent2-bat-tercio",
            question: "¿Por qué multiplico por 3?",
            steps: [
              { say: "Vemos que en un segundo baja un tercio de metro." },
              { say: "Deducimos que un metro entero le cuesta 3 segundos; 440 m, 440 veces 3." },
              { say: "Pasamos los segundos a minutos.", tex: String.raw`1\,320 : 60 = 22` },
            ],
            result: { say: "Tarda 22 minutos en llegar al fondo." },
          },
        ],
      },
    ],
  },
];
