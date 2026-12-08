"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";
import { Card, Link } from "./piezas";
import { Gear, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 1. Máquinas, mecanismos y tipos de movimiento.
 *  Lección de explicación: no lleva reto (clasificar movimientos sería una pregunta de memoria). */

export default function L31Maquinas() {
  const pages: NotebookPage[] = [
    {
      title: "Máquinas y mecanismos",
      beats: 2,
      tutor: {
        say: ["Una máquina transforma energía para hacer un trabajo; el mecanismo es la parte que lleva el movimiento de un sitio a otro."],
        doubts: [{ id: "energia", label: "¿Un mecanismo crea energía?", message: "No: solo la transmite o la transforma. Lo que gana en fuerza lo pierde en recorrido." }],
      },
    },
    {
      title: "Tres tipos de movimiento",
      beats: 3,
      tutor: {
        say: ["Los movimientos se distinguen por la trayectoria: recta, en círculo o de ida y vuelta."],
        doubts: [{ id: "oscilante", label: "¿Y un péndulo?", message: "Va y vuelve sobre un arco: es alternativo, y como pivota se llama oscilante." }],
      },
    },
    {
      title: "Transmitir o transformar",
      beats: 2,
      tutor: {
        say: ["Un mecanismo puede pasar el movimiento tal cual o cambiarlo de tipo."],
        doubts: [{ id: "cremallera", label: "¿Dónde hay una cremallera?", message: "En la dirección de muchos coches: el volante gira un piñón que empuja una barra dentada a un lado u otro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-31" title="Máquinas, mecanismos y tipos de movimiento" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía, movimiento, trabajo">Máquinas y mecanismos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una bicicleta es una máquina: convierte el esfuerzo de las piernas en avance. Su mecanismo es el plato, la cadena y el piñón.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Máquina simple: un solo mecanismo, como una palanca o una polea. Compuesta: varios a la vez, como una grúa o una lavadora.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Entrada de energía, mecanismo y trabajo de salida">
                    <Card x={80} y={150} w={120} h={50} label="energía" sub="piernas, motor" color={C.derivative} />
                    <Link x1={142} y1={150} x2={178} y2={150} />
                    <Card x={240} y={150} w={110} h={50} label="mecanismo" sub="transmite" color={C.curve} />
                    <Link x1={297} y1={150} x2={333} y2={150} />
                    <Card x={400} y={150} w={120} h={50} label="trabajo" sub="avanzar, subir" color={C.tangent} />
                    {beat >= 1 && <Card x={150} y={250} w={170} h={44} label="simple" sub="palanca, polea" color={C.point} />}
                    {beat >= 1 && <Card x={340} y={250} w={170} h={44} label="compuesta" sub="grúa, lavadora" color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · recta, círculo, ida y vuelta">Tres tipos de movimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lineal: en línea recta y en un sentido, como una cinta transportadora.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Circular: gira alrededor de un eje, como una rueda o un ventilador.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Alternativo: recto de ida y vuelta, como la aguja de una máquina de coser o un pistón.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Movimiento lineal, circular y alternativo">
                    <rect x={40} y={60} width={50} height={30} fill={`${C.curve}44`} stroke={C.ink} />
                    <Arrow x1={100} y1={75} x2={200} y2={75} color={C.curve} />
                    <text x={120} y={115} textAnchor="middle" fontSize={12} fill={C.curve}>
                      lineal
                    </text>
                    {beat >= 1 && <circle cx={340} cy={80} r={36} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2} />}
                    {beat >= 1 && <Spin cx={340} cy={80} r={48} cw color={C.secant} />}
                    {beat >= 1 && (
                      <text x={340} y={140} textAnchor="middle" fontSize={12} fill={C.secant}>
                        circular
                      </text>
                    )}
                    {beat >= 2 && <rect x={200} y={200} width={30} height={50} fill={`${C.tangent}44`} stroke={C.ink} />}
                    {beat >= 2 && <Arrow x1={260} y1={225} x2={260} y2={175} color={C.tangent} />}
                    {beat >= 2 && <Arrow x1={280} y1={205} x2={280} y2={255} color={C.tangent} />}
                    {beat >= 2 && (
                      <text x={240} y={290} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        alternativo
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · mismo tipo o cambio de tipo">Transmitir o transformar</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Transmitir: el movimiento sale del mismo tipo. De un giro a otro giro, con correas, cadenas o engranajes.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Transformar: sale de otro tipo. Un piñón que gira empuja una cremallera en línea recta.</p>
                  <Note tone="blue">Transmitir: giro → giro. Transformar: giro → recta.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos engranajes transmiten un giro; un piñón y una cremallera lo transforman en recta">
                  <Gear cx={140} cy={90} z={16} color={C.curve} />
                  <Gear cx={140 + 16 * 2 + 12 * 2} cy={90} z={12} color={C.secant} phase={0.15} />
                  <text x={170} y={160} textAnchor="middle" fontSize={12} fill={C.curve}>
                    giro → giro
                  </text>
                  {beat >= 1 && <Gear cx={300} cy={220} z={12} color={C.tangent} />}
                  {beat >= 1 && <rect x={220} y={248} width={180} height={12} fill={`${C.point}44`} stroke={C.point} />}
                  {beat >= 1 && Array.from({ length: 14 }, (_, k) => <rect key={k} x={224 + k * 12.5} y={242} width={6} height={6} fill={C.point} />)}
                  {beat >= 1 && <Arrow x1={330} y1={285} x2={410} y2={285} color={C.point} />}
                  {beat >= 1 && (
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.point}>
                      giro → recta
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
