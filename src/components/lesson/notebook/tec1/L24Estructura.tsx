"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 1. Concepto y función de una estructura.
 *  Lección de explicación: no lleva reto (distinguir estructuras o cargas sería una pregunta de memoria). */

export default function L24Estructura() {
  const pages: NotebookPage[] = [
    {
      title: "Qué es una estructura",
      beats: 3,
      tutor: {
        say: ["Una estructura es un conjunto de elementos unidos que soporta cargas y mantiene la forma de un objeto."],
        doubts: [{ id: "mecanismo", label: "¿Y un mecanismo?", message: "Un mecanismo transmite o transforma movimiento. La estructura está para aguantar quieta." }],
      },
    },
    {
      title: "Cargas fijas y variables",
      beats: 2,
      tutor: {
        say: ["Sobre una estructura actúan su propio peso, que siempre está, y cargas que van y vienen."],
        doubts: [{ id: "margen", label: "¿Qué es el margen de seguridad?", message: "Se calcula la estructura para aguantar más de lo que recibirá en el peor caso, por si las cargas o el material no son exactamente los previstos." }],
      },
    },
    {
      title: "Naturales y artificiales",
      beats: 2,
      tutor: {
        say: ["La naturaleza resolvió muchos problemas de estructuras antes que nosotros."],
        doubts: [{ id: "hueso", label: "¿Por qué los huesos son huecos?", message: "El material del centro trabaja poco: quitarlo aligera mucho y apenas resta resistencia. Igual que un tubo de bicicleta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-24" title="Concepto y función de una estructura" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · soportar, dar forma, proteger">Qué es una estructura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Soporta cargas: el peso propio, las personas, la nieve o el viento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Mantiene la forma del objeto sin romperse ni deformarse demasiado.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Protege lo que hay dentro, como un casco, y lleva las fuerzas hasta el suelo, como un pilar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una mesa soporta una carga y la lleva al suelo por las patas">
                    <rect x={120} y={140} width={240} height={14} fill={`${C.secant}55`} stroke={C.ink} strokeWidth={1.5} />
                    <rect x={136} y={154} width={12} height={110} fill={`${C.secant}55`} stroke={C.ink} />
                    <rect x={332} y={154} width={12} height={110} fill={`${C.secant}55`} stroke={C.ink} />
                    <line x1={60} x2={420} y1={264} y2={264} stroke={C.muted} strokeWidth={2} />
                    <rect x={210} y={96} width={60} height={44} fill={`${C.muted}55`} stroke={C.ink} />
                    <Arrow x1={240} y1={40} x2={240} y2={92} color={C.derivative} />
                    {beat >= 1 && <path d="M120,140 L360,140" stroke={C.curve} strokeWidth={3} strokeDasharray="6 4" />}
                    {beat >= 2 && <Arrow x1={142} y1={240} x2={142} y2={296} color={C.tangent} />}
                    {beat >= 2 && <Arrow x1={338} y1={240} x2={338} y2={296} color={C.tangent} />}
                    {beat >= 2 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        al suelo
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
              <PageHeading eyebrow="Explicar · siempre o a veces">Cargas fijas y variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fijas: actúan siempre y no cambian. El peso propio de la estructura y de lo que lleva fijo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Variables: cambian con el tiempo. Personas, vehículos, muebles, viento, nieve.</p>
                    <Note tone="blue">Se diseña para las fijas más las variables del peor caso, con margen.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente con su peso propio, un camión y viento">
                    <rect x={60} y={180} width={360} height={18} fill={`${C.muted}55`} stroke={C.ink} strokeWidth={1.5} />
                    <rect x={90} y={198} width={20} height={80} fill={`${C.muted}55`} stroke={C.ink} />
                    <rect x={370} y={198} width={20} height={80} fill={`${C.muted}55`} stroke={C.ink} />
                    {[120, 200, 280, 360].map((x) => (
                      <Arrow key={x} x1={x} y1={150} x2={x} y2={176} color={C.curve} />
                    ))}
                    <text x={60} y={140} fontSize={12} fill={C.curve}>
                      peso propio: fija
                    </text>
                    {beat >= 1 && <rect x={214} y={150} width={52} height={30} rx={4} fill={`${C.derivative}55`} stroke={C.ink} />}
                    {beat >= 1 && <Arrow x1={440} y1={120} x2={400} y2={120} color={C.derivative} />}
                    {beat >= 1 && (
                      <text x={420} y={90} textAnchor="end" fontSize={12} fill={C.derivative}>
                        camión y viento: variables
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · copiar a la naturaleza">Naturales y artificiales</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Naturales: esqueletos, caparazones, panales, troncos. Artificiales: las que diseñamos y construimos.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Muchas artificiales copian a las naturales: el hueso hueco inspira el tubo; el panal, los paneles alveolares de cartón.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hueso y tubo, panal y panel alveolar">
                  <Card x={130} y={90} w={170} h={50} label="hueso hueco" sub="natural" color={C.tangent} />
                  <Card x={130} y={210} w={170} h={50} label="panal" sub="natural" color={C.tangent} />
                  {beat >= 1 && <Card x={350} y={90} w={170} h={50} label="tubo de bicicleta" sub="artificial" color={C.curve} />}
                  {beat >= 1 && <Card x={350} y={210} w={170} h={50} label="panel alveolar" sub="artificial" color={C.curve} />}
                  {beat >= 1 && <Arrow x1={218} y1={90} x2={262} y2={90} color={C.muted} />}
                  {beat >= 1 && <Arrow x1={218} y1={210} x2={262} y2={210} color={C.muted} />}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
