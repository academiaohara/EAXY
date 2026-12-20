import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 8. Excel y bases de datos: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_8: TestDoubts = {
  "p8-mixta": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-mixta-columna",
          "¿Cómo sé dónde va el dólar?",
          [
            {
              say: "Nos preguntamos qué no debe cambiar al arrastrar la fórmula.",
            },
            {
              say: "Si debe quedarse en su columna, el dólar va delante de la letra; si en su fila, delante del número.",
            },
          ],
          "El dólar va delante de la parte que no se mueve.",
        ),
      ],
    },
  ],
  "p8-relativa": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-relativa-distancia",
          "¿Qué guarda en realidad una referencia relativa?",
          [
            {
              say: "No guarda la celda, sino lo lejos que está de la fórmula.",
            },
            {
              say: "La original apunta a la celda de la izquierda, en la misma fila; la copia también.",
            },
          ],
          "Al copiar se conserva la distancia, no la celda.",
        ),
      ],
    },
  ],
  "p8-nombre": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-nombre-crear",
          "¿Cómo se pone un nombre a un rango?",
          [
            { say: "Seleccionamos el rango." },
            {
              say: "Escribimos el nombre en el cuadro de nombres, a la izquierda de la barra de fórmulas.",
            },
          ],
          "Desde ese momento el nombre se puede usar en cualquier fórmula del libro.",
        ),
      ],
    },
  ],
  "p8-exacta": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-exacta-orden",
          "¿Hace falta ordenar la tabla en la búsqueda exacta?",
          [
            {
              say: "La búsqueda exacta recorre toda la primera columna hasta dar con el valor.",
            },
            {
              say: "La aproximada, en cambio, se para en cuanto pasa del valor, y por eso necesita el orden.",
            },
          ],
          "Solo la búsqueda aproximada necesita la primera columna ordenada.",
        ),
      ],
    },
  ],
  "p8-tramo": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-tramo-limite",
          "¿Un valor justo en el límite va al tramo de arriba?",
          [
            { say: "Cada fila lleva el límite inferior de su tramo." },
            {
              say: "El tramo del 12 % empieza en 2000, así que 2000 ya es suyo.",
            },
          ],
          "Un valor igual a un límite entra en el tramo que empieza en él.",
        ),
      ],
    },
  ],
  "p8-indice": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-indice-ejemplo",
          "¿Cómo se buscaría el vendedor con más ventas?",
          [
            {
              say: "Con MAX sacamos las ventas más altas de la columna de ventas.",
            },
            { say: "COINCIDIR nos da en qué fila están." },
            {
              say: "INDICE toma el nombre de esa misma fila en la columna de nombres.",
            },
          ],
          {
            say: "Juntas, en una sola fórmula:",
            tex: r`\text{INDICE(nombres; COINCIDIR(MAX(ventas); ventas; 0))}`,
          },
        ),
      ],
    },
  ],
  "p8-sierror": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-sierror-otro",
          "¿Se puede poner otra cosa que un texto vacío?",
          [
            { say: "Sí: el segundo argumento puede ser cualquier valor." },
            { say: "Por ejemplo, un 0, o un texto como «no hay»." },
          ],
          "SI.ERROR muestra su segundo argumento cuando la fórmula falla.",
        ),
      ],
    },
  ],
  "p8-resto": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-resto-redondear",
          "¿Por qué no vale REDONDEAR?",
          [
            {
              say: "REDONDEAR redondea al entero más cercano: 4,35 da 4, pero 4,6 daría 5.",
            },
            { say: "Con 5 el resto saldría negativo." },
          ],
          "Hace falta el cociente entero, siempre hacia abajo: REDONDEAR.MENOS.",
        ),
      ],
    },
  ],
  "p8-extrae": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-extrae-posicion",
          "¿Cómo se saca cada dígito sin escribir una fórmula por posición?",
          [
            {
              say: "Ponemos en una columna las posiciones 1; 2; 3 y así hasta el final del código.",
            },
            {
              say: "La fórmula de EXTRAE toma la posición de esa columna, y se arrastra hacia abajo.",
            },
          ],
          "Una sola fórmula, arrastrada, saca todos los dígitos.",
        ),
      ],
    },
  ],
  "p8-limites": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-limites-ancho",
          "¿Por qué el ancho de cada tramo es su probabilidad?",
          [
            {
              say: "ALEATORIO da cualquier valor entre 0 y 1 con la misma probabilidad.",
            },
            {
              say: "La probabilidad de caer en un trozo es lo que mide ese trozo.",
            },
          ],
          "Un tramo de ancho 0,5 recibe la mitad de los aleatorios.",
        ),
      ],
    },
  ],
  "p8-replicas": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-replicas-raiz",
          "¿Por qué cuatro veces y no el doble?",
          [
            { say: "El ancho es proporcional a 1 entre la raíz de n." },
            {
              say: "Para dividirlo entre 2, la raíz de n tiene que multiplicarse por 2, y n por 4.",
            },
          ],
          { say: "Con los datos:", tex: r`\sqrt{100} = 2 \cdot \sqrt{25}` },
        ),
      ],
    },
  ],
  "p8-inferior": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-inferior-cero",
          "¿Por qué la tabla tiene que empezar en 0?",
          [
            { say: "Un aleatorio puede salir muy pequeño, por ejemplo 0,01." },
            {
              say: "Si el primer límite fuera mayor, ese valor no encontraría ninguna fila y daría error.",
            },
          ],
          "El primer tramo empieza en 0 para que todo aleatorio tenga su demanda.",
        ),
      ],
    },
  ],
  "p8-ajena": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-ajena-repite",
          "¿Una clave ajena se puede repetir?",
          [
            { say: "Sí: un cliente puede tener muchas incidencias." },
            { say: "Todas guardan el mismo código de cliente." },
          ],
          "La clave ajena se repite: es el lado «varios» de la relación uno a varios.",
        ),
      ],
    },
  ],
  "p8-segunda": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-segunda-cantidad",
          "¿Y la cantidad no rompe también la segunda?",
          [
            { say: "La cantidad es la de un producto en un pedido concreto." },
            {
              say: "Necesita los dos campos de la clave, así que depende de la clave entera.",
            },
          ],
          "Solo el nombre del producto rompe la segunda forma normal.",
        ),
      ],
    },
  ],
  "p8-tercera": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-tercera-problema",
          "¿Qué problema da dejarlo así?",
          [
            {
              say: "El nombre del departamento se repite en todos sus empleados.",
            },
            {
              say: "Si cambia, hay que cambiarlo en todas esas filas, y es fácil dejar alguna mal.",
            },
          ],
          "En su propia tabla, el nombre se escribe una sola vez.",
        ),
      ],
    },
  ],
  "p8-donde": [
    {
      at: 2,
      doubts: [
        duda(
          "p8-donde-agrupar",
          "¿Qué pasa si se agrupa por el campo del filtro?",
          [
            { say: "El campo sale como una columna más del resultado." },
            {
              say: "Y si tiene varios valores, cada grupo se parte en uno por valor.",
            },
          ],
          "Para solo filtrar se usa «Donde».",
        ),
      ],
    },
  ],
  "p8-comodin": [
    {
      at: 1,
      doubts: [
        duda(
          "p8-comodin-diferencia",
          "¿Qué diferencia hay entre el asterisco y el signo de interrogación?",
          [
            {
              say: "El asterisco vale por cualquier número de caracteres, también ninguno.",
            },
            {
              say: "El signo de interrogación vale por exactamente un carácter.",
            },
          ],
          "Por eso «?u*» pide una letra, luego la u, y luego cualquier cosa.",
        ),
      ],
    },
  ],
};
