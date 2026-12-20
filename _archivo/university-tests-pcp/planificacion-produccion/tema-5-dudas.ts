import { duda, type TestDoubts } from "../maquinas-electricas/duda";

/** Tema 5. Capacidad: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_5: TestDoubts = {
  "p5-carga": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-carga-requerida-suma",
          "¿Por qué se suman las capacidades requeridas?",
          [
            { say: "Todos los pedidos del plan pasan por el mismo centro en el mismo periodo." },
            { say: "Cada uno gasta sus horas: el centro necesita la suma de todas." },
          ],
          "La carga es lo que el plan entero pide al centro.",
        ),
      ],
    },
  ],
  "p5-ctue": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-ctue-por-que-multiplicar",
          "¿Por qué se multiplican los tres factores?",
          [
            { say: "La utilización quita del tiempo de reloj las paradas." },
            { say: "La eficiencia pasa las horas que quedan a horas estándar." },
          ],
          "Cada factor corrige al anterior, así que se multiplican.",
        ),
      ],
    },
  ],
  "p5-eficiencia": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-eficiencia-mayor-que-uno",
          "¿Cómo puede la eficiencia pasar de 1?",
          [
            { say: "El estándar es el ritmo de un trabajador normal." },
            { say: "Un equipo experto trabaja más deprisa que ese ritmo." },
          ],
          "La eficiencia pasa de 1 cuando se rinde más que el estándar.",
        ),
      ],
    },
  ],
  "p5-rccp-nivel": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-rccp-nivel-por-que-antes",
          "¿Por qué se comprueba antes de lanzar el MRP?",
          [
            { say: "Si el MPS no cabe, todo lo que salga del MRP tampoco cabrá." },
            { say: "Corregir el MPS es más barato que rehacer miles de órdenes." },
          ],
          "El RCCP filtra el MPS antes de calcular el detalle.",
        ),
      ],
    },
  ],
  "p5-cpof-datos": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-cpof-datos-sin-bol",
          "¿Por qué el CPOF no necesita la BoL?",
          [
            { say: "Usa un solo tiempo por unidad para todo el taller." },
            { say: "El reparto entre centros lo hace el histórico, no la BoL." },
          ],
          "Le basta con horas por unidad y el histórico de cada centro.",
        ),
      ],
    },
  ],
  "p5-cpof-calc": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-cpof-calc-peso-anual",
          "¿Por qué se usa el año entero para el peso?",
          [
            { say: "Un mes suelto puede tener paradas o picos." },
            { say: "Sumando el año, el peso refleja el reparto habitual del taller." },
          ],
          "El peso histórico sale de las horas de todo el año.",
        ),
      ],
    },
  ],
  "p5-cpof-limite": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-cpof-limite-mezcla",
          "¿Qué es la mezcla de productos?",
          [
            { say: "Es la proporción en que se fabrica cada producto." },
            { say: "Si cambia, cambian los centros que más trabajan." },
          ],
          "El CPOF supone que la mezcla es la de siempre.",
        ),
      ],
    },
  ],
  "p5-unitario": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-unitario-por-que-repartir",
          "¿Por qué se reparte la preparación?",
          [
            { say: "La preparación se hace una vez para todo el lote." },
            { say: "Cada pieza del lote se lleva una parte igual." },
          ],
          "A cada pieza le toca s entre Q de preparación.",
        ),
      ],
    },
  ],
  "p5-bol-mult": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-bol-mult-producto-cero",
          "¿Por qué el producto no suma nada?",
          [
            { say: "El montaje del producto se hace en otro centro." },
            { say: "En este centro solo cargan sus componentes." },
          ],
          "En la BoL solo cuenta lo que pasa por ese centro.",
        ),
      ],
    },
  ],
  "p5-bol-lote": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-bol-lote-que-se-reparte",
          "¿Qué parte se reparte y cuál no?",
          [
            { say: "La preparación se paga una vez por lote." },
            { say: "El tiempo por pieza se paga en cada pieza, sea cual sea el lote." },
          ],
          "Solo la preparación depende del tamaño del lote.",
        ),
      ],
    },
  ],
  "p5-listas-formula": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-listas-formula-por-que-traspuesta",
          "¿Por qué hay que trasponer la BoL?",
          [
            { say: "La BoL tiene productos en filas y el MPS también." },
            { say: "Para multiplicar, los productos de la BoL deben ir en columnas." },
          ],
          "Trasponiendo, cada fila del resultado es un centro.",
        ),
      ],
    },
  ],
  "p5-listas-calc": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-listas-calc-cada-producto",
          "¿Por qué se multiplica cada producto por separado?",
          [
            { say: "Cada producto carga el centro con sus propias horas." },
            { say: "Sumar las unidades sin más mezclaría horas distintas." },
          ],
          "Cada producto aporta horas por unidad por unidades.",
        ),
      ],
    },
  ],
  "p5-sobrecarga": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-sobrecarga-cuando-turno",
          "¿Cuándo sí haría falta otro turno?",
          [
            { say: "Si la sobrecarga es grande o se repite muchas semanas." },
            { say: "Las horas extra tienen un límite y salen caras si son habituales." },
          ],
          "Un turno nuevo es para sobrecargas grandes y repetidas.",
        ),
      ],
    },
  ],
  "p5-adelantar": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-adelantar-por-que-no-retrasar",
          "¿Por qué no se retrasa en vez de adelantar?",
          [
            { say: "Retrasar haría que algunos pedidos llegaran tarde." },
            { say: "Adelantar solo cuesta guardar unos días lo fabricado." },
          ],
          "Se adelanta para no fallar a los clientes.",
        ),
      ],
    },
  ],
  "p5-perfil": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-perfil-de-donde-desfase",
          "¿De dónde sale el desfase de cada carga?",
          [
            { say: "De los plazos de fabricación de cada operación." },
            { say: "Si el montaje tarda una semana, las piezas se hacen la semana anterior." },
          ],
          "El desfase sale de los plazos de cada operación.",
        ),
      ],
    },
  ],
  "p5-finita": [
    {
      at: 2,
      doubts: [
        duda(
          "p5-finita-para-que-infinita",
          "¿Entonces para qué sirve la carga infinita?",
          [
            { say: "Muestra cuánta capacidad falta y en qué periodo." },
            { say: "Con ese dato se deciden horas extra, turnos o cambios del plan." },
          ],
          "La infinita diagnostica; la finita reparte para que quepa.",
        ),
      ],
    },
  ],
};
