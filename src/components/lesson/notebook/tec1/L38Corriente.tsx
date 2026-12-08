"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";
import { Battery, Lamp, Wire } from "../fq3/circuito";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 1. La corriente eléctrica.
 *  Lección de explicación: no lleva reto (decir si un material conduce es una pregunta de memoria). */

/** Electrones libres del cable: posición fija y dirección de su movimiento desordenado. */
const ELECTRONS = [
  [70, 0.4],
  [110, 2.6],
  [150, -1.2],
  [190, 1.9],
  [230, -2.4],
  [270, 0.9],
  [310, 3.0],
  [350, -0.5],
  [390, 2.2],
].map(([x, a], k) => ({ x, y: k % 2 === 0 ? 96 : 114, a }));

/** Circuito de prueba con una barra del material en el hueco. */
function Tester({ x0, conducts, label, color }: { x0: number; conducts: boolean; label: string; color: string }) {
  return (
    <g>
      <Wire points={[[x0, 222], [x0, 190], [x0 + 60, 190]]} />
      <Wire points={[[x0 + 120, 190], [x0 + 150, 190], [x0 + 150, 290], [x0, 290], [x0, 248]]} />
      <Battery x={x0} y={235} />
      <rect x={x0 + 56} y={184} width={68} height={12} rx={3} fill={`${color}55`} stroke={color} />
      <Lamp x={x0 + 150} y={240} glow={conducts ? 0.9 : 0} />
      <text x={x0 + 90} y={176} textAnchor="middle" fontSize={12} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function L38Corriente() {
  const pages: NotebookPage[] = [
    {
      title: "Cargas en movimiento",
      beats: 2,
      tutor: {
        say: ["En un metal hay electrones que no están atados a ningún átomo y pueden moverse."],
        doubts: [{ id: "rapido", label: "¿Los electrones van muy rápido?", message: "Avanzan despacio, milímetros por segundo; lo que llega casi al instante es el empuje, como en una fila de canicas." }],
      },
    },
    {
      title: "Tensión, intensidad y resistencia",
      beats: 3,
      tutor: {
        say: ["Tres magnitudes describen cualquier circuito: lo que empuja, lo que pasa y lo que frena."],
        doubts: [{ id: "230", label: "¿Por qué 230 V es peligroso y 4,5 V no?", message: "Con mucha más tensión, la corriente que atraviesa el cuerpo es mucho mayor; unas decenas de miliamperios ya son graves." }],
      },
    },
    {
      title: "Conductores y aislantes",
      beats: 2,
      tutor: {
        say: ["Para saber si un material conduce, se pone en el hueco de un circuito y se mira la lámpara."],
        doubts: [{ id: "grafito", label: "¿Hay algo que conduzca y no sea metal?", message: "El grafito de un lápiz conduce; el agua con sales, también. Por eso se evita la humedad cerca de los enchufes." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-38" title="La corriente eléctrica" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · electrones libres">Cargas en movimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un cable de cobre, algunos electrones se mueven libres entre los átomos, cada uno hacia un lado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al conectar una pila, su tensión los empuja a todos en el mismo sentido. Ese movimiento ordenado es la corriente eléctrica.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrones libres en un cable, desordenados y luego empujados por una pila">
                    <rect x={50} y={80} width={380} height={50} rx={10} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.5} />
                    <text x={240} y={150} textAnchor="middle" fontSize={12} fill={C.secant}>
                      hilo de cobre
                    </text>
                    {ELECTRONS.map(({ x, y, a }) => {
                      const dx = beat >= 1 ? 1 : Math.cos(a);
                      const dy = beat >= 1 ? 0 : Math.sin(a) * 0.6;
                      return (
                        <g key={x}>
                          <circle cx={x} cy={y} r={4} fill={C.curve} />
                          <Arrow x1={x + dx * 6} y1={y + dy * 6} x2={x + dx * 22} y2={y + dy * 22} color={C.curve} width={1.5} />
                        </g>
                      );
                    })}
                    {beat >= 1 && <Wire points={[[50, 105], [20, 105], [20, 250], [226, 250]]} />}
                    {beat >= 1 && <Wire points={[[254, 250], [460, 250], [460, 105], [430, 105]]} />}
                    {beat >= 1 && (
                      <g transform="rotate(90 240 250)">
                        <Battery x={240} y={250} />
                      </g>
                    )}
                    {beat >= 1 && (
                      <text x={240} y={222} textAnchor="middle" fontSize={12} fill={C.ink}>
                        pila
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
              <PageHeading eyebrow="Explicar · V, A y Ω">Tensión, intensidad y resistencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tensión o voltaje (V, voltios): el empuje que da la pila. Una pila normal da 1,5 V; la red de casa, 230 V.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Intensidad (I, amperios): cuánta carga pasa por el cable cada segundo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Resistencia (R, ohmios): lo que frena el paso de la corriente.</p>
                    <Note tone="blue">Los montajes de clase usan pilas de 1,5 V o 4,5 V, que son seguras. La red de 230 V no.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres magnitudes: tensión, intensidad y resistencia">
                    <Card x={240} y={70} w={280} h={52} label="tensión · voltios (V)" sub="empuja las cargas" color={C.derivative} />
                    {beat >= 1 && <Card x={240} y={160} w={280} h={52} label="intensidad · amperios (A)" sub="carga que pasa cada segundo" color={C.curve} />}
                    {beat >= 2 && <Card x={240} y={250} w={280} h={52} label="resistencia · ohmios (Ω)" sub="frena la corriente" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · ¿se enciende la lámpara?">Conductores y aislantes</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Conductores: dejan pasar la corriente. Los metales (cobre, aluminio, hierro) y el grafito.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Aislantes: no la dejan pasar. Plástico, vidrio, goma, madera seca.</p>
                  <Note tone="blue">Un cable une los dos: hilo de cobre que conduce y funda de plástico que aísla.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una barra de cobre enciende la lámpara; una de plástico no">
                  <Tester x0={40} conducts label="cobre" color={C.secant} />
                  {beat >= 1 && <Tester x0={270} conducts={false} label="plástico" color={C.curve} />}
                  <rect x={60} y={40} width={360} height={30} rx={15} fill={`${C.curve}22`} stroke={C.curve} />
                  <rect x={60} y={50} width={360} height={10} fill={`${C.secant}88`} />
                  <text x={240} y={92} textAnchor="middle" fontSize={12} fill={C.muted}>
                    cable: cobre dentro, plástico fuera
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
