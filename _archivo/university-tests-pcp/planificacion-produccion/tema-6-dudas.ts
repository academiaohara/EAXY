import { duda, type TestDoubts } from "../maquinas-electricas/duda";

/** Tema 6. MRP: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_6: TestDoubts = {
  "p4-dependiente": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-dependiente-prever",
          "¿Por qué no se prevé también?",
          [
            { say: "Si se sabe cuántos productos se harán y cuándo, se sabe cuántos componentes hacen falta." },
            { say: "Preverlo añadiría un error que no existe." },
          ],
          "Lo que se puede calcular exacto no se prevé.",
        ),
      ],
    },
  ],
  "p4-nivel-bajo": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-nivel-bajo-dos-tablas",
          "¿Por qué no hacer una tabla en cada nivel?",
          [
            { say: "Las dos tablas compartirían las mismas existencias." },
            { say: "Cada una pediría sin saber de la otra, y se pediría de más." },
          ],
          "Una sola tabla, con todas las brutas juntas.",
        ),
      ],
    },
  ],
  "p4-bruta-hijo": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-bruta-hijo-mismo-periodo",
          "¿Por qué en la misma semana que el lanzamiento de P?",
          [
            { say: "Cuando se empieza a fabricar P, sus componentes tienen que estar ya." },
            { say: "Por eso la bruta del hijo cae en la semana del lanzamiento del padre." },
          ],
          "El hijo se necesita al lanzar el padre, no al entregarlo.",
        ),
      ],
    },
  ],
  "p4-nn": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-nn-por-que-ss",
          "¿Por qué se suma el stock de seguridad?",
          [
            { say: "Al final del periodo no se quiere bajar de él." },
            { say: "Lo que hay que cubrir es lo que se entrega más esa reserva." },
          ],
          "La neta deja las existencias, como poco, en el stock de seguridad.",
        ),
      ],
    },
  ],
  "p4-ex": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-ex-que-pasa-negativo",
          "¿Pueden salir existencias negativas?",
          [
            { say: "Con las netas bien calculadas, no: lo que falta se recibe." },
            { say: "Solo saldrían si un pedido atrasado no llega a tiempo." },
          ],
          "El MRP pide lo necesario para que no falte nada.",
        ),
      ],
    },
  ],
  "p4-lp": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-lp-por-que-antes",
          "¿Por qué se resta el tiempo de suministro?",
          [
            { say: "El pedido tarda ese tiempo desde que se lanza hasta que llega." },
            { say: "Para tenerlo en la semana 5, hay que lanzarlo antes." },
          ],
          "Lanzamiento = recepción menos tiempo de suministro.",
        ),
      ],
    },
  ],
  "p4-atrasado": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-atrasado-como-evitar",
          "¿Cómo se evita en la práctica?",
          [
            { say: "Revisando el plan con más antelación que el tiempo de suministro." },
            { say: "O teniendo existencias que cubran los primeros periodos." },
          ],
          "El horizonte tiene que ser más largo que los tiempos de suministro.",
        ),
      ],
    },
  ],
  "p4-poq": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-poq-de-donde",
          "¿De dónde sale la fórmula del POQ?",
          [
            { say: "El lote económico es la raíz de 2 · cL · δ / ch." },
            { say: "Dividido entre la demanda media δ, da cuántos periodos cubre." },
          ],
          "El POQ es el lote económico contado en periodos.",
        ),
      ],
    },
  ],
  "p4-epp": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-epp-que-es",
          "¿Qué mide el EPP?",
          [
            { say: "Cuántas unidades·periodo se pueden guardar por el precio de un lanzamiento." },
            { say: "Mientras se guarde menos, juntar sale más barato que lanzar otro pedido." },
          ],
          "Es el límite de posesión que compensa juntar.",
        ),
      ],
    },
  ],
  "p4-pp-grupo": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-pp-grupo-por-que-k-menos-uno",
          "¿Por qué se multiplica por 1 y luego por 2?",
          [
            { say: "La neta del segundo periodo se guarda un periodo; la del tercero, dos." },
            { say: "Cada neta se multiplica por los periodos que pasa en el almacén." },
          ],
          "pp suma unidades por periodos guardados.",
        ),
      ],
    },
  ],
  "p4-lote-min": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-lote-min-sobrante",
          "¿Qué se hace con lo que sobra?",
          [
            { say: "Se queda en existencias." },
            { say: "En los periodos siguientes las netas son menores, o cero." },
          ],
          "Lo que sobra cubre las necesidades siguientes.",
        ),
      ],
    },
  ],
  "p4-l4l": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-l4l-cuando-conviene",
          "¿Cuándo conviene lote a lote?",
          [
            { say: "Cuando lanzar es barato frente a guardar." },
            { say: "Por ejemplo, con proveedores cercanos o piezas caras de almacenar." },
          ],
          "Conviene cuando la posesión pesa más que los lanzamientos.",
        ),
      ],
    },
  ],
  "p4-coste": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-coste-ss-fuera",
          "¿Por qué no se cuenta el stock de seguridad?",
          [
            { say: "Todas las reglas lo guardan igual." },
            { say: "Al comparar, se anula: solo cuenta la posesión de más." },
          ],
          "Para comparar basta la diferencia.",
        ),
      ],
    },
  ],
  "p4-cascada": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-cascada-coste-oculto",
          "¿Eso encarece a los hijos?",
          [
            { say: "Puede obligar a los hijos a tener más stock o a pedir antes." },
            { say: "Por eso conviene mirar los costes de varios niveles a la vez." },
          ],
          "Lotificar arriba tiene efecto en toda la lista de materiales.",
        ),
      ],
    },
  ],
  "p4-poq-pp": [
    {
      at: 2,
      doubts: [
        duda(
          "p4-poq-pp-cual-mejor",
          "¿Cuál es mejor?",
          [
            { say: "Ninguno da siempre el mínimo coste." },
            { say: "El PP suele acercarse más porque mira las cantidades; el POQ es más sencillo." },
          ],
          "Se calculan los dos y se compara el coste.",
        ),
      ],
    },
  ],
};
