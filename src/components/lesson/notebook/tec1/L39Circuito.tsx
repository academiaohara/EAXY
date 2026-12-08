"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Battery, Lamp, Wire } from "../fq3/circuito";
import { Card } from "./piezas";
import { Switch } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 2. El circuito eléctrico y sus componentes.
 *  Lección de explicación: no lleva reto (clasificar componentes sería una pregunta de memoria). */

/** Circuito pequeño de pila, interruptor y lámpara con la esquina superior izquierda en (x0, y0). */
function Loop({ x0, y0, closed }: { x0: number; y0: number; closed: boolean }) {
  return (
    <g>
      <Wire points={[[x0, y0 + 60], [x0, y0], [x0 + 56, y0]]} />
      <Wire points={[[x0 + 84, y0], [x0 + 150, y0], [x0 + 150, y0 + 47]]} />
      <Wire points={[[x0 + 150, y0 + 73], [x0 + 150, y0 + 120], [x0, y0 + 120], [x0, y0 + 60]]} />
      <Battery x={x0} y={y0 + 60} />
      <Switch x={x0 + 70} y={y0} closed={closed} />
      <Lamp x={x0 + 150} y={y0 + 60} glow={closed ? 0.9 : 0} />
    </g>
  );
}

export default function L39Circuito() {
  const pages: NotebookPage[] = [
    {
      title: "Un camino cerrado",
      beats: 2,
      tutor: {
        say: ["La corriente necesita ir de un polo de la pila al otro sin cortes."],
        doubts: [{ id: "linterna", label: "La pila es nueva y la linterna no enciende", message: "Busca un corte en el camino: el interruptor abierto, un cable suelto o un contacto sucio." }],
      },
    },
    {
      title: "Cuatro tipos de elementos",
      beats: 2,
      tutor: {
        say: ["Cada pieza del circuito tiene una función: dar la tensión, llevarla, controlarla o aprovecharla."],
        doubts: [{ id: "fusible", label: "¿Y el fusible?", message: "Es un elemento de protección: corta el camino si pasa demasiada corriente." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-39" title="El circuito eléctrico y sus componentes" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sin cortes de polo a polo">Un camino cerrado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un circuito eléctrico es un conjunto de elementos unidos por cables que forman un camino cerrado. Por él circula la corriente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el camino se corta en cualquier punto, la corriente se detiene en todo el circuito: es un circuito abierto.</p>
                    <Note tone="blue">Basta un solo corte para que nada funcione.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito cerrado con la lámpara encendida y circuito abierto con la lámpara apagada">
                    <Loop x0={50} y0={80} closed />
                    <text x={125} y={240} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      cerrado: luce
                    </text>
                    {beat >= 1 && <Loop x0={280} y0={80} closed={false} />}
                    {beat >= 1 && (
                      <text x={355} y={240} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        abierto: no luce
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · generar, conducir, controlar, recibir">Cuatro tipos de elementos</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Generador: da la tensión (pila, batería, placa solar). Conductores: los cables. Control: abre o cierra el paso (interruptor, pulsador).</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Receptores: transforman la energía eléctrica en otra. La bombilla, en luz y calor; el motor, en movimiento; el zumbador, en sonido.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito con sus cuatro tipos de elementos señalados">
                  <Loop x0={140} y0={60} closed />
                  <text x={126} y={124} textAnchor="end" fontSize={12} fill={C.derivative}>
                    generador
                  </text>
                  <text x={210} y={48} textAnchor="middle" fontSize={12} fill={C.point}>
                    control
                  </text>
                  <text x={240} y={196} textAnchor="middle" fontSize={12} fill={C.muted}>
                    conductor
                  </text>
                  <text x={326} y={124} fontSize={12} fill={C.secant}>
                    receptor
                  </text>
                  {beat >= 1 && <Card x={100} y={260} w={120} h={44} label="bombilla" sub="luz y calor" color={C.secant} />}
                  {beat >= 1 && <Card x={240} y={260} w={120} h={44} label="motor" sub="movimiento" color={C.tangent} />}
                  {beat >= 1 && <Card x={380} y={260} w={120} h={44} label="zumbador" sub="sonido" color={C.curve} />}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
