import { duda, type TestDoubts } from "../maquinas-electricas/duda";

/** Tema 4. MPS y ATP: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "p3-que-es": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-que-es-por-que-semanas",
          "¿Por qué en semanas y no en meses?",
          [
            { say: "El MRP necesita saber cuándo hacen falta los componentes." },
            { say: "Con meses no se podrían ajustar los lanzamientos." },
          ],
          "El MPS va al detalle que necesita el MRP.",
        ),
      ],
    },
  ],
  "p3-inventario": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-inventario-por-que-lote",
          "¿Por qué no se fabrican solo las 40 que faltan?",
          [
            { say: "Se fabrica en lotes de 100, por la preparación de la máquina o el envase." },
            { say: "Lo que sobra queda en el inventario para el periodo siguiente." },
          ],
          "El lote manda sobre lo que falta.",
        ),
      ],
    },
  ],
  "p3-lote-minimo": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-lote-minimo-minimo-o-multiplo",
          "¿En qué se diferencia del múltiplo?",
          [
            { say: "Con lotes de 60 se fabrican 60, 120, 180…" },
            { say: "Con mínimo de 60 vale cualquier cantidad desde 60: 75, 90…" },
          ],
          "El mínimo solo pone un suelo.",
        ),
      ],
    },
  ],
  "p3-maximo": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-maximo-sumar",
          "¿Por qué no se suman previsión y pedidos?",
          [
            { say: "Los pedidos en firme son ventas que ya estaban en la previsión." },
            { say: "Sumarlos contaría dos veces lo mismo." },
          ],
          "Se toma el mayor, no la suma.",
        ),
      ],
    },
  ],
  "p3-dtf": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-dtf-por-que-no-prevision",
          "¿Por qué ya no cuenta la previsión?",
          [
            { say: "Dentro de la barrera no se aceptan pedidos nuevos." },
            { say: "Lo previsto que aún no se ha vendido no llegará a venderse." },
          ],
          "Dentro del DTF la demanda es lo vendido.",
        ),
      ],
    },
  ],
  "p3-dtf-que-es": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-dtf-que-es-ptf",
          "¿Qué es entonces la PTF?",
          [
            { say: "Es la barrera de planificación, más lejos que la DTF." },
            { say: "Hasta ella, el MPS solo lo cambia el planificador." },
          ],
          "DTF congela la demanda; PTF protege el plan.",
        ),
      ],
    },
  ],
  "p3-atp1": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-atp1-hasta-cuando",
          "¿Por qué solo hasta el periodo 2?",
          [
            { say: "En el periodo 3 hay otro MPS." },
            { say: "Sus pedidos los cubre ese lote, no el del periodo 1." },
          ],
          "Cada lote cubre los pedidos hasta el siguiente MPS.",
        ),
      ],
    },
  ],
  "p3-atp-t": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-atp-t-sin-inventario",
          "¿Por qué aquí no se suma inventario?",
          [
            { say: "El inventario inicial ya se ha contado en el ATP del periodo 1." },
            { say: "Cada ATP posterior cuenta solo su lote." },
          ],
          "El inventario inicial va solo en el primer ATP.",
        ),
      ],
    },
  ],
  "p3-atp-prevision": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-atp-prevision-para-ventas",
          "¿Quién usa el ATP?",
          [
            { say: "El departamento de ventas, al aceptar pedidos nuevos." },
            { say: "Con él sabe cuánto puede prometer y para cuándo." },
          ],
          "El ATP es la herramienta de ventas.",
        ),
      ],
    },
  ],
  "p3-atp-negativo": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-atp-negativo-si-no-hay",
          "¿Y si no hay ATP anterior suficiente?",
          [
            { say: "Se sigue hacia atrás hasta el periodo 1." },
            { say: "Si aun así falta, el pedido no se puede servir con este MPS: hay que cambiar el plan." },
          ],
          "El ATP negativo avisa de que el plan no llega.",
        ),
      ],
    },
  ],
  "p3-opcion": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-opcion-redondeo",
          "¿Y si sale con decimales?",
          [
            { say: "Se redondea hacia arriba." },
            { say: "Así no falta ninguna opción para montar." },
          ],
          "La previsión de la opción se redondea al alza.",
        ),
      ],
    },
  ],
  "p3-opcion-dtf": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-opcion-dtf-pedidos-opcion",
          "¿Qué cubre entonces la opción en esas semanas?",
          [
            { say: "Sus propios pedidos en firme." },
            { say: "Son los productos ya vendidos que llevan esa opción." },
          ],
          "Dentro del DTF, la opción solo cubre lo vendido.",
        ),
      ],
    },
  ],
  "p3-ato": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-ato-ejemplo",
          "¿Un ejemplo de cuántas combinaciones?",
          [
            { say: "Con 4 cabeceros, 10 colchones y 3 patas salen 120 camas distintas." },
            { say: "Se prevén solo 17 módulos más las partes comunes." },
          ],
          "Los módulos crecen sumando; las combinaciones, multiplicando.",
        ),
      ],
    },
  ],
  "p3-cartera": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-cartera-por-que-horas",
          "¿Por qué en horas?",
          [
            { say: "Contra pedido cada trabajo es distinto." },
            { say: "Las horas permiten sumar trabajos diferentes." },
          ],
          "La cartera mide el trabajo pendiente en horas.",
        ),
      ],
    },
  ],
  "p3-nivelar": [
    {
      at: 2,
      doubts: [
        duda(
          "p3-nivelar-por-que-dias",
          "¿Por qué por días y no por meses?",
          [
            { say: "Cada mes tiene distintos días laborables." },
            { say: "El ritmo diario es lo que se mantiene igual." },
          ],
          "Nivelar es el mismo ritmo cada día.",
        ),
      ],
    },
  ],
};
