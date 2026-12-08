"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 2. Evolución histórica de la tecnología.
 *  Lección de explicación: no lleva reto (ordenar inventos sería una pregunta de memoria). */

const CHAIN = [
  { t: "rueda", s: "hace 5500 años" },
  { t: "carro", s: "Antigüedad" },
  { t: "ferrocarril", s: "siglo XIX" },
  { t: "alta velocidad", s: "siglo XX" },
];

const JUMPS = [
  { x: 90, t: "Neolítico", s: "agricultura", e: "pueblos fijos" },
  { x: 240, t: "Rev. Industrial", s: "vapor y fábricas", e: "más producción" },
  { x: 390, t: "Era digital", s: "ordenador e internet", e: "información al instante" },
];

export default function L02Historia() {
  const pages: NotebookPage[] = [
    {
      title: "Cada invento se apoya en otro",
      beats: 3,
      tutor: {
        say: ["Los inventos no aparecen de golpe: cada uno mejora o combina otros anteriores."],
        doubts: [{ id: "quien", label: "¿Solo inventan los científicos?", message: "No. Durante siglos, artesanos, campesinos y obreros mejoraron sus herramientas a base de probar." }],
      },
    },
    {
      title: "Tres grandes saltos",
      beats: 3,
      tutor: {
        say: ["Hubo tres cambios que transformaron la forma de vivir: la agricultura, las máquinas de vapor y la informática."],
        doubts: [{ id: "siguiente", label: "¿Cuál será el siguiente?", message: "Ya está en marcha: la automatización y la inteligencia artificial están cambiando el trabajo y la información." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-02" title="Evolución histórica de la tecnología" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la tecnología acumula">Cada invento se apoya en otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada época resolvió sus necesidades con los recursos y conocimientos que tenía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La rueda permitió el carro. Siglos después, ruedas de hierro sobre raíles y una máquina de vapor dieron el ferrocarril.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El tren de alta velocidad sigue apoyándose en la rueda y el raíl, con motores eléctricos y control electrónico.</p>
                    <Note tone="blue">Lo nuevo casi siempre mejora algo anterior.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de inventos: rueda, carro, ferrocarril y alta velocidad">
                    {CHAIN.map((c, i) => {
                      const shown = i === 0 || (i <= 2 && beat >= 1) || beat >= 2;
                      return shown ? (
                        <g key={c.t}>
                          <Card x={240} y={50 + i * 72} w={160} h={44} label={c.t} sub={c.s} color={[C.curve, C.secant, C.derivative, C.tangent][i]} />
                          {i > 0 && <Link x1={240} y1={50 + (i - 1) * 72 + 22} x2={240} y2={50 + i * 72 - 22} />}
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · cambios que transformaron la vida">Tres grandes saltos</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Neolítico: la agricultura y la ganadería permiten vivir en un lugar fijo.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Revolución Industrial, siglos XVIII y XIX: las máquinas de vapor ya no dependen de la fuerza de personas o animales y las fábricas multiplican la producción.</p>
                </Reveal>
                <Reveal at={2} beat={beat}>
                  <p>Era digital: ordenadores e internet hacen que la información viaje al instante.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Línea del tiempo con tres grandes saltos tecnológicos">
                  <line x1={30} x2={450} y1={160} y2={160} stroke={C.muted} strokeWidth={2} />
                  <path d="M450,160 l-10,-5 l0,10 z" fill={C.muted} />
                  <text x={450} y={182} textAnchor="end" fontSize={11} fill={C.muted}>
                    tiempo
                  </text>
                  {JUMPS.filter((_, i) => i <= beat).map((j, i) => (
                    <g key={j.t}>
                      <circle cx={j.x} cy={160} r={7} fill={[C.secant, C.derivative, C.tangent][i]} />
                      <Card x={j.x} y={100} w={130} h={44} label={j.t} sub={j.s} color={[C.secant, C.derivative, C.tangent][i]} />
                      <text x={j.x} y={206} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {j.e}
                      </text>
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
