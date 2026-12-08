"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 3. Tipos de esfuerzos.
 *  Lección de explicación: no lleva reto (nombrar el esfuerzo de un objeto sería una pregunta de memoria). */

const EXAMPLES = [
  { label: "tracción", sub: "cable de un ascensor", color: C.derivative },
  { label: "compresión", sub: "pilar, patas de una mesa", color: C.curve },
  { label: "flexión", sub: "estante, trampolín", color: C.tangent },
  { label: "torsión", sub: "destornillador al apretar", color: C.point },
  { label: "cortadura", sub: "tijeras, tornillo de una bisagra", color: C.secant },
];

export default function L26Esfuerzos() {
  const pages: NotebookPage[] = [
    {
      title: "Cinco maneras de cargar una barra",
      beats: 3,
      tutor: {
        say: ["Un esfuerzo es lo que sufre por dentro un elemento cuando le aplican fuerzas. Según su dirección hay cinco tipos."],
        doubts: [{ id: "varios", label: "¿Puede haber varios a la vez?", message: "Sí, y es lo normal: una viga a flexión se comprime por arriba y se estira por abajo." }],
      },
    },
    {
      title: "Arriba aprieta, abajo estira",
      beats: 2,
      tutor: {
        say: ["En la flexión, la barra se acorta por la cara cargada y se alarga por la opuesta."],
        doubts: [{ id: "centro", label: "¿Y el centro?", message: "Hay una fibra en medio que ni se estira ni se acorta. Por eso las vigas en I quitan material de ahí." }],
      },
    },
    {
      title: "Esfuerzos en objetos cotidianos",
      beats: 2,
      tutor: {
        say: ["Cada objeto de casa soporta sobre todo un tipo de esfuerzo."],
        doubts: [{ id: "bisagra", label: "¿Por qué la bisagra es cortadura?", message: "El peso de la puerta empuja de lado al tornillo, perpendicular a su eje: tiende a cortarlo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-26" title="Tipos de esfuerzos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · estirar, aplastar, doblar, retorcer, cortar">Cinco maneras de cargar una barra</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tracción: las fuerzas tiran hacia fuera y la estiran. Compresión: empujan hacia dentro y la aplastan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Flexión: una carga de lado la dobla.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Torsión: dos giros opuestos la retuercen. Cortadura: dos fuerzas muy próximas y opuestas la cortan por una sección.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra estirada, aplastada, doblada, retorcida y cortada">
                    <rect x={70} y={40} width={110} height={16} fill={`${C.derivative}44`} stroke={C.ink} />
                    <Arrow x1={70} y1={48} x2={30} y2={48} color={C.derivative} />
                    <Arrow x1={180} y1={48} x2={220} y2={48} color={C.derivative} />
                    <text x={125} y={78} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      tracción
                    </text>
                    <rect x={300} y={40} width={90} height={20} fill={`${C.curve}44`} stroke={C.ink} />
                    <Arrow x1={260} y1={50} x2={298} y2={50} color={C.curve} />
                    <Arrow x1={430} y1={50} x2={392} y2={50} color={C.curve} />
                    <text x={345} y={78} textAnchor="middle" fontSize={12} fill={C.curve}>
                      compresión
                    </text>
                    {beat >= 1 && <path d="M150,130 Q240,175 330,130" fill="none" stroke={C.tangent} strokeWidth={14} strokeOpacity={0.45} />}
                    {beat >= 1 && <Arrow x1={240} y1={100} x2={240} y2={140} color={C.tangent} />}
                    {beat >= 1 && <path d="M140,140 l10,-10 l10,10 z M320,140 l10,-10 l10,10 z" fill={C.muted} />}
                    {beat >= 1 && (
                      <text x={240} y={186} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        flexión
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={60} y={240} width={130} height={16} fill={`${C.point}33`} stroke={C.ink} />
                        {[80, 100, 120, 140, 160].map((x) => (
                          <line key={x} x1={x} x2={x + 14} y1={240} y2={256} stroke={C.point} />
                        ))}
                        <path d="M52,232 a10,14 0 1 0 0,32" fill="none" stroke={C.point} strokeWidth={2} />
                        <path d="M198,264 a10,14 0 1 0 0,-32" fill="none" stroke={C.point} strokeWidth={2} />
                        <text x={125} y={290} textAnchor="middle" fontSize={12} fill={C.point}>
                          torsión
                        </text>
                        <rect x={290} y={240} width={60} height={16} fill={`${C.secant}44`} stroke={C.ink} />
                        <rect x={352} y={248} width={60} height={16} fill={`${C.secant}44`} stroke={C.ink} />
                        <Arrow x1={340} y1={216} x2={340} y2={238} color={C.secant} />
                        <Arrow x1={362} y1={290} x2={362} y2={268} color={C.secant} />
                        <text x={410} y={300} textAnchor="middle" fontSize={12} fill={C.secant}>
                          cortadura
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · flexión, por dentro">Arriba aprieta, abajo estira</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la carga en el centro, la cara de arriba de la viga se acorta: está comprimida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cara de abajo se alarga: está traccionada. En medio hay una línea que no cambia de longitud.</p>
                    <Note tone="blue">Un trampolín es lo mismo, apoyado solo por un lado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Viga doblada con la cara superior comprimida y la inferior estirada">
                    <path d="M80,140 Q240,200 400,140 L400,180 Q240,240 80,180 Z" fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.5} />
                    <Arrow x1={240} y1={90} x2={240} y2={164} color={C.ink} />
                    <path d="M70,190 l10,-10 l10,10 z M390,190 l10,-10 l10,10 z" fill={C.muted} />
                    <path d="M80,140 Q240,200 400,140" fill="none" stroke={C.curve} strokeWidth={4} />
                    <text x={120} y={130} fontSize={12} fill={C.curve}>
                      se acorta
                    </text>
                    {beat >= 1 && <path d="M80,180 Q240,240 400,180" fill="none" stroke={C.derivative} strokeWidth={4} />}
                    {beat >= 1 && <path d="M80,160 Q240,220 400,160" fill="none" stroke={C.muted} strokeDasharray="5 4" />}
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        se alarga
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · cada objeto, su esfuerzo">Esfuerzos en objetos cotidianos</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Cables y cuerdas trabajan a tracción; pilares y patas, a compresión; estantes, a flexión.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Un destornillador al apretar trabaja a torsión; unas tijeras, a cortadura.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de tracción, compresión, flexión, torsión y cortadura">
                  {EXAMPLES.map((e, i) => (
                    <Card key={e.label} x={240} y={40 + i * 58} w={300} h={46} label={e.label} sub={e.sub} color={e.color} active={i < 3 || beat >= 1} />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
