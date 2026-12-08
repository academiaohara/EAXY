"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 7. Selección de materiales según su aplicación.
 *  Lección de explicación: no lleva reto (elegir un material de una lista sería una pregunta de test). */

const CRITERIA = [
  { label: "función", sub: "fuerzas, calor, agua", color: C.curve },
  { label: "propiedades", sub: "peso, dureza, aislamiento", color: C.secant },
  { label: "coste", sub: "precio y disponibilidad", color: C.derivative },
  { label: "fabricación", sub: "cortar, unir, moldear", color: C.point },
  { label: "medio ambiente", sub: "reciclable, renovable", color: C.tangent },
  { label: "estética", sub: "color, textura", color: C.muted },
];

/** Comparación de cuatro materiales, de 1 a 3 puntos en tres propiedades. */
const MATERIALS = [
  { name: "acero", scores: [3, 1, 2] },
  { name: "aluminio", scores: [2, 3, 2] },
  { name: "madera", scores: [1, 2, 3] },
  { name: "plástico", scores: [1, 3, 1] },
];
const PROPS = ["resistencia", "ligereza", "aísla el calor"];
const PROP_COLORS = [C.curve, C.secant, C.tangent];

export default function L21Seleccion() {
  const pages: NotebookPage[] = [
    {
      title: "Elegir bien el material",
      beats: 2,
      tutor: {
        say: ["Elegir un material es decidir qué propiedades importan más en el objeto y buscar el que mejor las combine."],
        doubts: [{ id: "precio", label: "¿No basta con el más barato?", message: "Si falla en su función, sale caro: un casco barato que no protege no sirve." }],
      },
    },
    {
      title: "Ninguno es el mejor en todo",
      beats: 2,
      tutor: {
        say: ["Cada material destaca en algo y flojea en otra cosa: por eso se combinan."],
        doubts: [{ id: "sarten", label: "¿Por qué la sartén tiene dos materiales?", message: "El cuerpo de metal reparte el calor y el mango de madera o plástico lo aísla para que se pueda coger." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-21" title="Selección de materiales según su aplicación" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · seis criterios">Elegir bien el material</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primero, la función: qué fuerzas, golpes, calor o humedad soportará la pieza. De ahí salen las propiedades necesarias.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después, el coste, la facilidad para trabajarlo en el taller, el impacto ambiental y el aspecto.</p>
                    <Note tone="blue">A igual función, mejor el material reciclable.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis criterios para elegir un material">
                    {CRITERIA.map((c, i) => (
                      <Card key={c.label} x={130 + (i % 2) * 220} y={70 + Math.floor(i / 2) * 90} w={200} h={52} label={c.label} sub={c.sub} color={c.color} active={i < 2 || beat >= 1} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · comparar antes de elegir">Ninguno es el mejor en todo</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>El acero es el más resistente, pero pesa. El aluminio es más ligero. La madera y el plástico aíslan el calor.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Una sartén usa acero o aluminio en el cuerpo, que debe conducir el calor, y madera o plástico en el mango, que debe aislarlo.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resistencia, ligereza y aislamiento de cuatro materiales">
                  {PROPS.map((p, j) => (
                    <g key={p}>
                      <rect x={150 + j * 110} y={24} width={10} height={10} fill={PROP_COLORS[j]} />
                      <text x={164 + j * 110} y={33} fontSize={11} fill={C.ink}>
                        {p}
                      </text>
                    </g>
                  ))}
                  {MATERIALS.map((m, i) => (
                    <g key={m.name}>
                      <text x={130} y={78 + i * 56} textAnchor="end" fontSize={13} fill={C.ink}>
                        {m.name}
                      </text>
                      {m.scores.map((s, j) => (
                        <rect key={j} x={144} y={60 + i * 56 + j * 12} width={s * 80} height={10} fill={PROP_COLORS[j]} />
                      ))}
                    </g>
                  ))}
                  {beat >= 1 && (
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      sartén: cuerpo de metal y mango aislante
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
