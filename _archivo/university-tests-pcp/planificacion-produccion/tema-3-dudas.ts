import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 3. Planificación agregada: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "p2-que-es": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-que-es-por-que-familias",
          "¿Por qué familias y no productos?",
          [
            { say: "A varios meses vista no se sabe qué modelo exacto se venderá." },
            { say: "Sí se sabe cuánto de la familia, y la capacidad se decide en bloque: obreros, turnos, horas." },
          ],
          "El plan agregado agrupa para poder decidir la capacidad con tiempo.",
        ),
      ],
    },
  ],
  "p2-palancas": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-palancas-stock",
          "¿Por qué el stock no es capacidad?",
          [
            { say: "La capacidad es lo que se puede producir en un mes." },
            { say: "El stock no la cambia: traslada lo producido en un mes flojo a otro fuerte." },
          ],
          "Fabricar para stock absorbe la diferencia sin cambiar la capacidad.",
        ),
      ],
    },
  ],
  "p2-unidad": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-unidad-decimal",
          "¿Puede haber 3,75 obreros?",
          [
            { say: "En el plan agregado se acepta: equivale a 3 obreros y uno a tres cuartos de jornada." },
            { say: "También se cubre con horas extra o redondeando a 4." },
          ],
          "El número no entero dice cuánta capacidad hace falta.",
        ),
      ],
    },
  ],
  "p2-nivelar": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-nivelar-media",
          "¿Por qué no basta la media de 6?",
          [
            { say: "Con 6 obreros se hacen 1200 al mes.", tex: r`1200 + 1200 = 2400 < 2600` },
            { say: "Al final del mes 2 se habrían vendido 2600: faltan 200." },
          ],
          "La plantilla fija debe cubrir la demanda acumulada en cada mes, no solo el total.",
        ),
      ],
    },
  ],
  "p2-perseguir": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-perseguir-coste",
          "¿Qué cuesta perseguir?",
          [
            { say: "Cada contratación cuesta formar al obrero; cada despido, la indemnización." },
            { say: "A cambio, casi no hay stock que mantener." },
          ],
          "Perseguir cambia coste de stock por coste de cambios de plantilla.",
        ),
      ],
    },
  ],
  "p2-perseguir-obreros": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-perseguir-obreros-arriba",
          "¿Por qué hacia arriba y no al más cercano?",
          [
            { say: "Con 10 obreros se hacen 2200 unidades.", tex: r`10 \cdot 10 \cdot 22 = 2200` },
            { say: "Faltarían 100: para no tener roturas hace falta el siguiente entero." },
          ],
          "Al perseguir sin roturas se redondea siempre hacia arriba.",
        ),
      ],
    },
  ],
  "p2-balance": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-balance-igualdad",
          "¿Por qué es una igualdad?",
          [
            { say: "Nadie aparece ni desaparece de la plantilla sin contratarlo o despedirlo." },
            { say: "Por eso lo que hay es exactamente lo que había más los contratados menos los despedidos." },
          ],
          "Los balances del modelo son igualdades.",
        ),
      ],
    },
  ],
  "p2-coste-cambios": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-coste-cambios-cuenta",
          "¿Cómo sé cuántos se contratan y cuántos se despiden?",
          [
            { say: "Al subir de 12 a 15 entran 3." },
            { say: "Al bajar de 15 a 10 salen 5." },
          ],
          "Cada subida son contrataciones y cada bajada, despidos.",
        ),
      ],
    },
  ],
  "p2-cual-gana": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-cual-gana-depende",
          "¿Entonces nivelar es siempre mejor?",
          [
            { say: "No: si el stock fuera caro y contratar barato, ganaría perseguir." },
            { say: "Por eso se calcula el coste de cada plan con los datos de la empresa." },
          ],
          "El mejor plan depende de los costes.",
        ),
      ],
    },
  ],
  "p2-mixto": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-mixto-por-que",
          "¿Por qué puede salir más barato?",
          [
            { say: "Un poco de stock antes del pico evita contratar mucho." },
            { say: "Y bajar la plantilla tras el pico evita mantener stock de más." },
          ],
          "El mixto usa en cada mes la palanca más barata.",
        ),
      ],
    },
  ],
  "p2-tabular-real": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-tabular-real-por-que",
          "¿Por qué se resta el stock del mes anterior?",
          [
            { say: "Esas 440 unidades ya están fabricadas y en el almacén." },
            { say: "Este mes sirven para la demanda, así que solo falta fabricar el resto." },
          ],
          "El stock fabricado antes reduce lo que hay que fabricar ahora.",
        ),
      ],
    },
  ],
  "p2-tabular-falta": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-tabular-falta-que-familia",
          "¿Por qué la falta se cuenta en piezas de esa familia?",
          [
            { say: "La regla dice qué familia se deja de hacer cuando faltan obreros." },
            { say: "Por eso los obreros que faltan se pasan a piezas de esa familia, a su ritmo." },
          ],
          "La falta se mide en la familia que la regla subcontrata.",
        ),
      ],
    },
  ],
  "p2-rrp-media": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-rrp-media-mix",
          "¿Por qué se pondera con el mix?",
          [
            { say: "De cada 10 unidades de la línea, 6 son de la primera familia y 4 de la segunda." },
            { say: "Las horas de una unidad media son la media de las dos con esos pesos." },
          ],
          "El mix dice cuánto pesa cada familia en la unidad media.",
        ),
      ],
    },
  ],
  "p2-rrp-viable": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-rrp-viable-cuanto",
          "¿Cuánto exceso se puede cubrir con horas extra?",
          [
            { say: "Un exceso pequeño, del orden de un 10 o un 20 %." },
            { say: "Más del triple no cabe en ningún horario razonable." },
          ],
          "Un exceso grande obliga a cambiar el plan o la capacidad.",
        ),
      ],
    },
  ],
  "p2-intermedia": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-intermedia-plantilla",
          "¿Y la plantilla total también es intermedia?",
          [
            { say: "Sí: sale de su balance con los contratados y los despedidos." },
            { say: "Igual que el inventario sale de lo fabricado y lo vendido." },
          ],
          "Son intermedias las que salen de una igualdad.",
        ),
      ],
    },
  ],
  "p2-estrategia": [
    {
      at: 1,
      doubts: [
        duda(
          "p2-estrategia-mto",
          "¿En qué se diferencia de fabricar a pedido?",
          [
            { say: "En fabricación a pedido solo hay materias primas en stock." },
            { say: "Los componentes se fabrican después del pedido, y el plazo es más largo." },
          ],
          "En montaje a pedido los componentes ya están hechos.",
        ),
      ],
    },
  ],
  "p2-niveles": [
    {
      at: 2,
      doubts: [
        duda(
          "p2-niveles-crp",
          "¿Por qué no se comprueba todo con CRP?",
          [
            { say: "CRP necesita las órdenes de todos los componentes, que solo existen después del MRP." },
            { say: "Antes basta una comprobación aproximada para no lanzar un plan imposible." },
          ],
          "Cada comprobación usa la información que hay en su nivel.",
        ),
      ],
    },
  ],
  "p2-desagregar": [
    {
      at: 1,
      doubts: [
        duda(
          "p2-desagregar-iguales",
          "¿Por qué no se reparte a partes iguales?",
          [
            { say: "A partes iguales tocarían 160 a cada uno." },
            { say: "El de 100 recibiría más de lo que prevé vender, y el de 300 se quedaría muy corto." },
          ],
          "En proporción, todos cubren la misma parte de su previsión.",
        ),
      ],
    },
  ],
};
