"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 7. Construcción y ensayo de pequeñas estructuras.
 *  Lección de explicación: no lleva reto (el ensayo se hace en el taller con una maqueta real). */

const PHASES = ["diseñar", "planificar", "construir", "ensayar", "mejorar"];
const FIXES = [
  { fail: "se aplasta de lado", fix: "triangular", color: C.secant },
  { fail: "la viga se dobla mucho", fix: "más canto", color: C.tangent },
  { fail: "se despega una unión", fix: "reforzar la unión", color: C.curve },
];

export default function L30Ensayo() {
  const pages: NotebookPage[] = [
    {
      title: "Del boceto al ensayo",
      beats: 2,
      tutor: {
        say: ["En el taller las ideas se prueban con maquetas: un puente de papel, una torre de palillos."],
        doubts: [{ id: "repetir", label: "¿Por qué repetir el ensayo?", message: "Un solo ensayo puede salir mal por un detalle. Repetirlo y anotar los resultados permite comparar de verdad." }],
      },
    },
    {
      title: "Eficiencia: carga entre peso",
      beats: 2,
      tutor: {
        say: ["No gana el puente que más aguanta, sino el que más aguanta para lo que pesa."],
        doubts: [{ id: "unidades", label: "¿Qué unidades tiene?", message: "Ninguna: es gramos entre gramos. Dice cuántas veces su propio peso aguanta la estructura." }],
      },
    },
    {
      title: "Dónde falla y cómo se mejora",
      beats: 2,
      tutor: {
        say: ["El punto donde se rompe la maqueta dice qué hay que reforzar."],
        doubts: [{ id: "material", label: "¿Y si pongo más papel?", message: "Aguantará más, pero pesará más y la eficiencia puede bajar. Mejor cambiar la forma." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-30" title="Construcción y ensayo de pequeñas estructuras" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un reto de taller">Del boceto al ensayo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se diseña con bocetos, se planifican materiales y tiempos y se construye con cuidado: cortar, doblar, pegar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se ensaya añadiendo carga poco a poco hasta que falla, se anota el valor y se mejora el diseño.</p>
                    <Note tone="blue">Ensayo útil: carga gradual, valor anotado y repetido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fases: diseñar, planificar, construir, ensayar, mejorar">
                    {PHASES.map((p, i) => (
                      <g key={p}>
                        <Card x={240} y={40 + i * 58} w={170} h={40} label={p} color={i < 3 ? C.curve : C.tangent} active={i < 3 || beat >= 1} />
                        {i < 4 && <Link x1={240} y1={60 + i * 58} x2={240} y2={78 + i * 58} />}
                      </g>
                    ))}
                    {beat >= 1 && <path d="M325,272 C430,250 430,60 325,40" fill="none" stroke={C.tangent} strokeDasharray="5 4" strokeWidth={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar maquetas">Eficiencia: carga entre peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{eficiencia} = \dfrac{\text{carga máxima}}{\text{peso de la estructura}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un puente de 10 g que aguanta 500 g tiene eficiencia 50. Uno de 100 g que aguanta 800 g, solo 8: aguanta más, pero es peor diseño.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos puentes: carga máxima y eficiencia">
                    <text x={100} y={36} textAnchor="middle" fontSize={12} fill={C.ink}>
                      puente A · 10 g
                    </text>
                    <rect x={70} y={250 - 500 * 0.25} width={60} height={500 * 0.25} fill={`${C.tangent}55`} stroke={C.ink} />
                    <text x={100} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                      aguanta 500 g
                    </text>
                    <text x={360} y={36} textAnchor="middle" fontSize={12} fill={C.ink}>
                      puente B · 100 g
                    </text>
                    <rect x={330} y={250 - 800 * 0.25} width={60} height={800 * 0.25} fill={`${C.secant}55`} stroke={C.ink} />
                    <text x={360} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                      aguanta 800 g
                    </text>
                    {beat >= 1 && (
                      <text x={100} y={298} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        eficiencia 50
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={360} y={298} textAnchor="middle" fontSize={14} fill={C.secant}>
                        eficiencia 8
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · leer la rotura">Dónde falla y cómo se mejora</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Si se aplasta de lado o se deforma como un paralelogramo, falta triangular. Si la viga se dobla, necesita más canto.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Si cede una unión antes que el material, hay que reforzar la unión: más superficie de pegado, una escuadra.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fallos de una maqueta y su mejora">
                  {FIXES.map((f, i) => (
                    <g key={f.fix} opacity={i < 2 || beat >= 1 ? 1 : 0.3}>
                      <Card x={120} y={70 + i * 90} w={190} h={46} label={f.fail} color={C.derivative} />
                      <Link x1={218} y1={70 + i * 90} x2={268} y2={70 + i * 90} />
                      <Card x={360} y={70 + i * 90} w={170} h={46} label={f.fix} color={f.color} />
                    </g>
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
