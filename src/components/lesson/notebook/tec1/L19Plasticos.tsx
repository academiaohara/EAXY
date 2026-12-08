"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 5. Los plásticos.
 *  Lección de explicación: no lleva reto (el comportamiento con el calor se muestra, no se calcula). */

/** Cadena de polímero: una línea ondulada entre dos puntos. */
const chain = (x: number, y: number, len: number, amp: number, phase = 0) =>
  `M${x},${y} ` + Array.from({ length: 8 }, (_, k) => `Q${x + ((k + 0.5) * len) / 8},${y + (k % 2 === phase ? amp : -amp)} ${x + ((k + 1) * len) / 8},${y}`).join(" ");

/** Enlaces cruzados entre cadenas vecinas. */
const LINKS = [
  [0.2, 0],
  [0.55, 0],
  [0.35, 1],
  [0.8, 1],
  [0.15, 2],
  [0.65, 2],
];

function Chains({ x, y, spread, links, color }: { x: number; y: number; spread: number; links: boolean; color: string }) {
  return (
    <g>
      {[0, 1, 2, 3].map((k) => (
        <path key={k} d={chain(x + (k % 2) * spread, y + k * 22, 120, 6, k % 2)} fill="none" stroke={color} strokeWidth={2.5} />
      ))}
      {links && LINKS.map(([t, row]) => <line key={`${t}-${row}`} x1={x + t * 120} x2={x + t * 120} y1={y + row * 22} y2={y + (row + 1) * 22} stroke={C.ink} strokeWidth={2} />)}
    </g>
  );
}

export default function L19Plasticos() {
  const pages: NotebookPage[] = [
    {
      title: "Materiales hechos de cadenas",
      beats: 2,
      tutor: {
        say: ["Un plástico está formado por moléculas larguísimas, como cadenas, llamadas polímeros."],
        doubts: [{ id: "origen", label: "¿De dónde salen?", message: "La mayoría, del petróleo. Hay bioplásticos hechos de almidón o caña de azúcar, pero son todavía minoría." }],
      },
    },
    {
      title: "Tres familias",
      beats: 3,
      tutor: {
        say: ["Lo que distingue a cada familia es cómo se unen sus cadenas."],
        doubts: [{ id: "codigo", label: "¿Qué es el número del triángulo?", message: "Identifica el plástico para reciclarlo: el 1 es PET, el 3 es PVC, el 5 es polipropileno." }],
      },
    },
    {
      title: "Qué hace el calor",
      beats: 2,
      tutor: {
        say: ["Al calentar, el termoplástico se ablanda y el termoestable no: por eso solo el primero se recicla fundiéndolo."],
        doubts: [{ id: "asa", label: "¿De qué es el asa de una cacerola?", message: "De un termoestable, como la baquelita: aguanta el calor del fuego sin ablandarse." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-19" title="Los plásticos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · polímeros">Materiales hechos de cadenas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ligeros, baratos, aislantes, impermeables y fáciles de moldear en casi cualquier forma.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El problema: tardan cientos de años en degradarse y contaminan si acaban en el medio ambiente.</p>
                    <Note tone="blue">Su ventaja, que duran, es también su problema.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadenas largas de polímero">
                    <Chains x={160} y={90} spread={14} links={false} color={C.curve} />
                    <text x={230} y={210} textAnchor="middle" fontSize={12} fill={C.curve}>
                      cadenas de polímero
                    </text>
                    {beat >= 1 && (
                      <text x={230} y={250} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        cientos de años para degradarse
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cadenas sueltas, en red o elásticas">Tres familias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Termoplásticos: cadenas sueltas que se deslizan. PET, polietileno, PVC.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Termoestables: cadenas enlazadas en una red rígida. Baquelita, resina epoxi.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Elastómeros: pocas uniones y cadenas enrolladas que se estiran y vuelven. Caucho, silicona.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadenas sueltas, enlazadas en red y con pocas uniones">
                    <Chains x={20} y={110} spread={10} links={false} color={C.curve} />
                    <text x={85} y={220} textAnchor="middle" fontSize={12} fill={C.curve}>
                      termoplástico
                    </text>
                    {beat >= 1 && <Chains x={175} y={110} spread={0} links color={C.secant} />}
                    {beat >= 1 && (
                      <text x={235} y={220} textAnchor="middle" fontSize={12} fill={C.secant}>
                        termoestable
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        {[0, 1, 2].map((k) => (
                          <path key={k} d={`M${330},${110 + k * 30} c20,-25 30,25 50,0 s30,25 50,0 s20,-20 20,0`} fill="none" stroke={C.tangent} strokeWidth={2.5} />
                        ))}
                        <line x1={380} x2={380} y1={110} y2={140} stroke={C.ink} strokeWidth={2} />
                        <line x1={430} x2={430} y1={140} y2={170} stroke={C.ink} strokeWidth={2} />
                        <text x={400} y={220} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          elastómero
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · ablandarse o quemarse">Qué hace el calor</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>En el termoplástico, el calor separa las cadenas: se ablanda, se puede moldear de nuevo y se recicla por fusión.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>En el termoestable, la red no deja que las cadenas se separen: no se ablanda y, si se calienta demasiado, se quema.</p>
                  <Note tone="blue">Termoplástico: reciclable fundiéndolo. Termoestable: no.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El calor separa las cadenas del termoplástico y no las del termoestable">
                  <Chains x={40} y={90} spread={24} links={false} color={C.curve} />
                  <path d="M40,230 q10,-14 20,0 t20,0 M90,230 q10,-14 20,0 t20,0 M140,230 q10,-14 20,0 t20,0" fill="none" stroke={C.derivative} strokeWidth={2} />
                  <text x={110} y={270} textAnchor="middle" fontSize={12} fill={C.curve}>
                    se ablanda
                  </text>
                  {beat >= 1 && <Chains x={290} y={90} spread={0} links color={C.secant} />}
                  {beat >= 1 && <path d="M290,230 q10,-14 20,0 t20,0 M340,230 q10,-14 20,0 t20,0 M390,230 q10,-14 20,0 t20,0" fill="none" stroke={C.derivative} strokeWidth={2} />}
                  {beat >= 1 && (
                    <text x={350} y={270} textAnchor="middle" fontSize={12} fill={C.secant}>
                      no se ablanda: se quema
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
