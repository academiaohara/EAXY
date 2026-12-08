"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkEscalaMapa } from "./semejanza";

export { checkEscalaMapa };

type State = { cm: number; checked: boolean };
const INITIAL: State = { cm: 5, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cm: half(num(s.cm, INITIAL.cm, 0.5, 13)), checked: s.checked === true };
};

const X0 = 40;
const PX_CM = 30;

/**
 * Regla doble: arriba, centímetros del plano; abajo, lo que valen en la
 * realidad. `marks` son los centímetros con rótulo y `real(cm)` el texto de abajo.
 */
function DoubleRuler({
  y,
  cms,
  marks,
  real,
  highlight,
  color = C.point,
  unit,
}: {
  y: number;
  cms: number;
  marks: number[];
  real: (cm: number) => string;
  highlight?: number;
  color?: string;
  /** Unidad de la realidad, escrita una vez al final de la regla. */
  unit?: string;
}) {
  return (
    <g pointerEvents="none">
      <line x1={X0} x2={X0 + cms * PX_CM} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: cms * 2 + 1 }, (_, k) => {
        const x = X0 + (k / 2) * PX_CM;
        return <line key={k} x1={x} x2={x} y1={y - (k % 2 ? 4 : 8)} y2={y + (k % 2 ? 4 : 8)} stroke={C.ink} strokeWidth={1} />;
      })}
      {marks.map((m) => (
        <g key={m}>
          <text x={X0 + m * PX_CM} y={y - 14} textAnchor="middle" fontSize={12} fill={C.curve}>
            {m}
          </text>
          <text x={X0 + m * PX_CM} y={y + 24} textAnchor="middle" fontSize={12} fontWeight={600} fill={color}>
            {real(m)}
          </text>
        </g>
      ))}
      <text x={X0 + cms * PX_CM + 8} y={y - 14} fontSize={12} fill={C.curve}>
        cm
      </text>
      {unit && (
        <text x={X0 + cms * PX_CM + 8} y={y + 24} fontSize={12} fontWeight={600} fill={color}>
          {unit}
        </text>
      )}
      {highlight !== undefined && (
        <rect x={X0} y={y - 5} width={highlight * PX_CM} height={10} fill={`${color}44`} stroke={color} />
      )}
    </g>
  );
}

export default function A82SemejanzaEscala() {
  const [state, setState] = useNotebookState("n4a-82", INITIAL, validate);
  const result = state.checked ? checkEscalaMapa(state.cm) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La escala es una razón",
      beats: 3,
      tutor: {
        say: ["La escala 1 : 10 000 dice que 1 cm del plano son 10 000 cm de la realidad."],
        doubts: [{ id: "unidades", label: "¿Por qué no lleva unidades?", message: "Porque es una razón: 1 de lo que sea en el plano son 10 000 de lo mismo en la realidad." }],
      },
    },
    {
      title: "Mapas de carreteras",
      beats: 3,
      tutor: {
        say: ["Cuanto mayor es el denominador, más pequeño sale todo: un mapa 1 : 20 000 000 cabe en una hoja."],
        doubts: [{ id: "grafica", label: "¿Qué es la escala gráfica?", message: "Una regla dibujada en el mapa con lo que vale cada tramo en la realidad. Sirve aunque se amplíe el mapa." }],
      },
    },
    {
      title: "Del terreno al mapa",
      beats: 3,
      tutor: {
        say: ["Del mapa a la realidad se multiplica por el denominador; de la realidad al mapa, se divide."],
        doubts: [{ id: "km-cm", label: "¿Cómo paso de km a cm?", message: "1 km = 1 000 m = 100 000 cm: se añaden cinco ceros." }],
      },
    },
    {
      title: "Reto: dos ciudades en el mapa",
      done: solved,
      tutor: {
        say: ["Arrastra B por la carretera hasta que esté a 180 km reales de A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En este mapa 1 cm son 1 500 000 cm = 15 km. ¿Cuántas veces cabe 15 en 180?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-82" title="Planos, mapas y escalas" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · escala 1 : 10 000">La escala es una razón</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    La <strong>escala</strong> es la razón de semejanza entre el plano y la realidad.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="1 : 10\,000 \;\Rightarrow\; 1\ \text{cm} \to 10\,000\ \text{cm} = 100\ \text{m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un paseo de 6 cm en el plano mide 6 · 100 = 600 m.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>A 3 km/h, 0,6 km se recorren en</p>
                    <Formula tex="t = \dfrac{0{,}6}{3} = 0{,}2\ \text{h} = 12\ \text{min}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla del plano y su equivalencia en metros">
                    <text x={X0} y={60} fontSize={14} fontWeight={700} fill={C.muted}>
                      Plano 1 : 10 000
                    </text>
                    <DoubleRuler
                      y={150}
                      cms={12}
                      marks={beat === 0 ? [0, 1] : [0, 1, 2, 3, 4, 5, 6]}
                      real={(cm) => String(cm * 100)}
                      unit="m"
                      highlight={beat === 0 ? 1 : 6}
                    />
                    {beat >= 2 && (
                      <text x={X0 + 3 * PX_CM} y={230} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        600 m a 3 km/h → 12 min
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
              <PageHeading eyebrow="Explicar · escalas grandes">Mapas de carreteras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En un mapa, cada centímetro vale muchos kilómetros.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="1 : 20\,000\,000 \;\Rightarrow\; 1\ \text{cm} \to 20\,000\,000\ \text{cm} = 200\ \text{km}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="1 : 1\,500\,000 \;\Rightarrow\; 1\ \text{cm} \to 15\ \text{km}" />
                    <p>Dos pueblos a 2 cm en ese mapa están a 2 · 15 = 30 km.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cuanto mayor es el denominador, menos detalle tiene el mapa y más terreno abarca.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalas gráficas de dos mapas">
                    <text x={X0} y={50} fontSize={14} fontWeight={700} fill={C.muted}>
                      Mapa 1 : 20 000 000
                    </text>
                    <DoubleRuler y={105} cms={8} marks={[0, 1, 2, 3, 4]} real={(cm) => String(cm * 200)} unit="km" />
                    {beat >= 1 && (
                      <>
                        <text x={X0} y={190} fontSize={14} fontWeight={700} fill={C.muted}>
                          Mapa 1 : 1 500 000
                        </text>
                        <DoubleRuler y={245} cms={8} marks={[0, 1, 2, 3, 4]} real={(cm) => String(cm * 15)} unit="km" highlight={2} color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · al revés">Del terreno al mapa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿A cuántos cm estarán en el mapa 1 : 1 500 000 dos ciudades a 180 km?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se pasa la distancia real a centímetros:</p>
                    <Formula tex="180\ \text{km} = 18\,000\,000\ \text{cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y se divide entre el denominador de la escala:</p>
                    <Formula tex="\dfrac{18\,000\,000}{1\,500\,000} = 12\ \text{cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Del mapa a la realidad se multiplica; de la realidad al mapa, se divide.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cada 15 km reales son 1 cm del mapa">
                    <text x={X0} y={60} fontSize={14} fontWeight={700} fill={C.muted}>
                      Mapa 1 : 1 500 000 · cada cm, 15 km
                    </text>
                    <DoubleRuler
                      y={160}
                      cms={13}
                      marks={beat === 0 ? [0] : [0, 4, 8, 12]}
                      real={(cm) => String(cm * 15)}
                      unit="km"
                      highlight={beat >= 1 ? 12 : undefined}
                      color={C.tangent}
                    />
                    {beat >= 1 && (
                      <text x={X0 + 6 * PX_CM} y={230} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                        180 km : 15 km = 12 cm
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const bx = X0 + state.cm * PX_CM;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos ciudades en el mapa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mapa a escala <strong>1 : 1 500 000</strong>. Arrastra B por la carretera hasta que esté a <strong>180 km</strong> reales de A.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar B a 180 km de A" data-notebook-interactive="true">
                  {/* El mapa */}
                  <rect x={20} y={30} width={445} height={170} rx={10} fill="#eef5e6" stroke="#b9cfa6" pointerEvents="none" />
                  <path d="M60,70 C120,50 160,95 230,80 S360,60 430,90" fill="none" stroke="#9cc3dd" strokeWidth={6} opacity={0.7} pointerEvents="none" />
                  <line x1={X0} x2={X0 + 13 * PX_CM} y1={140} y2={140} stroke="#c9a66b" strokeWidth={7} strokeLinecap="round" pointerEvents="none" />
                  <line x1={X0} x2={X0 + 13 * PX_CM} y1={140} y2={140} stroke="#fff6dc" strokeWidth={1.5} strokeDasharray="8 8" pointerEvents="none" />
                  <circle cx={X0} cy={140} r={7} fill={C.curve} pointerEvents="none" />
                  <text x={X0} y={124} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve} pointerEvents="none">
                    A
                  </text>
                  <text x={bx} y={124} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.point} pointerEvents="none">
                    B
                  </text>
                  {/* La regla, en centímetros del mapa */}
                  <DoubleRuler y={250} cms={13} marks={[0, 2, 4, 6, 8, 10, 12]} real={() => ""} />
                  <line x1={bx} x2={bx} y1={150} y2={244} stroke={C.muted} strokeDasharray="3 4" pointerEvents="none" />
                  <DraggablePoint
                    x={bx}
                    y={140}
                    label="Ciudad B"
                    color={solved ? C.tangent : C.point}
                    step={PX_CM / 2}
                    onMove={(mx) => setState((s) => ({ ...s, cm: half(Math.max(0.5, Math.min(13, (mx - X0) / PX_CM))), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
