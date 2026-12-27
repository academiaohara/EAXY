"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useLiveClock, useTecId } from "./dibujo-tec";
import { Buzzer, CurrentFlow, Motor, Switch, TechBattery, TechLamp } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 2. El circuito eléctrico y sus componentes.
 *  Lección de explicación: no lleva reto (clasificar componentes sería una pregunta de memoria). */

/** Circuito pequeño de pila, interruptor y lámpara con la esquina superior izquierda en (x0, y0). */
function Loop({ x0, y0, closed, phase }: { x0: number; y0: number; closed: boolean; phase: number }) {
  return (
    <g>
      <CurrentFlow
        points={[
          [x0, y0 + 60],
          [x0, y0],
          [x0 + 56, y0],
        ]}
        active={closed}
        phase={phase}
      />
      <CurrentFlow
        points={[
          [x0 + 84, y0],
          [x0 + 150, y0],
          [x0 + 150, y0 + 47],
        ]}
        active={closed}
        phase={phase}
      />
      <CurrentFlow
        points={[
          [x0 + 150, y0 + 73],
          [x0 + 150, y0 + 120],
          [x0, y0 + 120],
          [x0, y0 + 60],
        ]}
        active={closed}
        phase={phase}
      />
      <TechBattery x={x0} y={y0 + 60} />
      <Switch x={x0 + 70} y={y0} closed={closed} />
      <TechLamp x={x0 + 150} y={y0 + 60} glow={closed ? 0.92 : 0} />
    </g>
  );
}

function L39Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [rightClosed, setRightClosed] = useState(false);
  const [receptor, setReceptor] = useState<"bombilla" | "motor" | "zumbador">("bombilla");

  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; sin cortes de polo a polo">Un camino cerrado</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CAMINO CERRADO VS CIRCUITO ABIERTO" />

              {/* Circuito izquierdo siempre cerrado */}
              <rect x={22} y={46} width={208} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Loop x0={52} y0={90} closed phase={t} />
              <Badge x={126} y={258} text="cerrado: luce" tone="ok" w={122} />

              {/* Circuito derecho interactivo */}
              {beat >= 1 && (
                <g>
                  <rect x={248} y={46} width={210} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Loop x0={278} y0={90} closed={rightClosed} phase={t} />
                  <ToggleChip
                    x={278}
                    y={246}
                    w={150}
                    h={24}
                    label={rightClosed ? "cerrado: luce" : "abierto: no luce"}
                    ariaLabel="Abrir o cerrar el circuito de prueba"
                    active={rightClosed}
                    color={TPAL.ok}
                    onClick={() => setRightClosed((v) => !v)}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading eyebrow="Explicar; generar, conducir, controlar, recibir">Cuatro tipos de elementos</PageHeading>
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
            <TecDefs id={id} />
            <CadBackdrop id={id} title="FAMILIAS DE COMPONENTES EN UN CIRCUITO" />

            <rect x={24} y={42} width={432} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Lazo superior */}
            <CurrentFlow
              points={[
                [146, 128],
                [146, 74],
                [214, 74],
              ]}
              active
              phase={t}
            />
            <CurrentFlow
              points={[
                [242, 74],
                [326, 74],
                [326, 114],
              ]}
              active
              phase={t}
            />
            <CurrentFlow
              points={[
                [326, 142],
                [326, 182],
                [146, 182],
                [146, 128],
              ]}
              active
              phase={t}
            />

            <TechBattery x={146} y={128} />
            <Switch x={228} y={74} closed />

            {/* Receptor montado */}
            {receptor === "bombilla" && <TechLamp x={326} y={128} glow={0.92} />}
            {receptor === "motor" && <Motor x={326} y={128} on angle={t * 6} color={TPAL.ok} />}
            {receptor === "zumbador" && (
              <g transform="rotate(90 326 128)">
                <Buzzer x={326} y={128} on phase={t} color={TPAL.blueprint} />
              </g>
            )}

            <Badge x={74} y={128} text="generador" tone="warn" w={80} />
            <Badge x={228} y={54} text="control" tone="blue" w={72} />
            <Badge x={236} y={198} text="conductor" tone="neutral" w={82} />
            <Badge
              x={404}
              y={128}
              text={receptor === "bombilla" ? "receptor: luz" : receptor === "motor" ? "receptor: movimiento" : "receptor: sonido"}
              tone="ok"
              w={116}
            />

            {/* Selector de receptor abajo */}
            {beat >= 1 && (
              <g>
                <ToggleChip
                  x={32}
                  y={228}
                  w={130}
                  h={26}
                  label="Bombilla · luz"
                  ariaLabel="Probar receptor bombilla"
                  active={receptor === "bombilla"}
                  color={TPAL.warn}
                  onClick={() => setReceptor("bombilla")}
                />
                <ToggleChip
                  x={175}
                  y={228}
                  w={130}
                  h={26}
                  label="Motor · giro"
                  ariaLabel="Probar receptor motor"
                  active={receptor === "motor"}
                  color={TPAL.ok}
                  onClick={() => setReceptor("motor")}
                />
                <ToggleChip
                  x={318}
                  y={228}
                  w={130}
                  h={26}
                  label="Zumbador · sonido"
                  ariaLabel="Probar receptor zumbador"
                  active={receptor === "zumbador"}
                  color={TPAL.blueprint}
                  onClick={() => setReceptor("zumbador")}
                />
                <Badge x={240} y={282} text="Los receptores transforman la energía eléctrica en luz, movimiento o sonido" tone="blue" w={410} />
              </g>
            )}
          </svg>
        </div>
      </div>
    </>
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
    <Notebook lessonId="tec1-39" title="El circuito eléctrico y sus componentes" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L39Body page={page} beat={beat} />}
    </Notebook>
  );
}
