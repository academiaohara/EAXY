"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Ball, EnergyBar } from "../fq2/energia";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 2. Energía cinética y potencial. */

/** Reto (g = 10 m/s²): una bola de 2 kg a 10 m/s tiene Ec = 100 J. ¿A qué altura tendría esa misma energía potencial? → 5 m. */
export const MASS = 2;
export const SPEED = 10;
export const G = 10;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h) && s.h >= 0 && s.h <= 10;
  return { h: ok ? (s.h as number) : 2, checked: s.checked === true };
};

export const kinetic = (m: number, v: number) => 0.5 * m * v * v;
export const potential = (m: number, h: number) => m * G * h;

export function checkHeight(h: number) {
  const ep = potential(MASS, h);
  const ec = kinetic(MASS, SPEED);
  if (ep === ec) return { ok: true, message: "Conseguido: Ec = ½ · 2 · 10² = 100 J, y Ep = 2 · 10 · 5 = 100 J." };
  return { ok: false, message: `A ${h} m, Ep = 2 · 10 · ${h} = ${ep} J. La bola en movimiento tiene Ec = ½ · 2 · 10² = 100 J.` };
}

/** Escena: suelo en y = 270, 1 m = 20 px. */
const Y = (h: number) => 270 - h * 20;

export default function L43EcEp() {
  const [state, setState] = useNotebookState("fq4-43", INITIAL, validate);
  const result = state.checked ? checkHeight(state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Energía cinética",
      beats: 2,
      tutor: {
        say: ["La energía cinética es la que tiene un cuerpo por moverse."],
        doubts: [{ id: "doble", label: "¿Si voy al doble de rápido?", message: "La energía cinética se multiplica por 4: depende del cuadrado de la velocidad." }],
      },
    },
    {
      title: "Energía potencial",
      beats: 2,
      tutor: {
        say: ["La energía potencial gravitatoria es la que tiene un cuerpo por su altura."],
        doubts: [{ id: "cero", label: "¿Desde dónde se mide la altura?", message: "Desde un nivel que elegimos como cero. Lo que importa son las diferencias de energía potencial." }],
      },
    },
    {
      title: "Iguala las energías",
      done: solved,
      tutor: {
        say: ["Una bola de 2 kg rueda a 10 m/s. Sube otra bola igual hasta la altura en la que su energía potencial es igual a la cinética de la primera."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula Ec = ½ m v². Después, m g h tiene que dar lo mismo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-43" title="Energía cinética y potencial" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ec = ½ m v²">Energía cinética</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E_c = \tfrac12\, m\, v^2" />
                    <p>Un coche de 1000 kg a 20 m/s: Ec = ½ · 1000 · 400 = 200 000 J.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 40 m/s, 800 000 J: cuatro veces más.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía cinética a 20 y a 40 metros por segundo">
                    <EnergyBar x={180} y={260} value={200000} max={800000} label="20 m/s" color={C.curve} />
                    {beat >= 1 && <EnergyBar x={300} y={260} value={800000} max={800000} label="40 m/s" color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ep = m g h">Energía potencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E_p = m\, g\, h" />
                    <p>Una maceta de 3 kg en un balcón a 8 m: Ep = 3 · 10 · 8 = 240 J.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La energía mecánica es la suma: Em = Ec + Ep.</p>
                    <Note tone="blue">Al doble de altura, el doble de energía potencial.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Maceta en un balcón">
                    <line x1={100} x2={380} y1={270} y2={270} stroke={C.ink} />
                    <rect x={280} y={Y(10)} width={80} height={200} fill="#f3ead6" stroke={C.ink} />
                    <rect x={250} y={Y(8)} width={30} height={5} fill={C.ink} />
                    <path d={`M256,${Y(8)} l4,-16 h12 l4,16 z`} fill={`${C.derivative}66`} stroke={C.ink} />
                    {beat >= 1 && <line x1={230} x2={230} y1={Y(8)} y2={270} stroke={C.muted} strokeDasharray="4 4" />}
                    {beat >= 1 && (
                      <text x={222} y={Y(4)} textAnchor="end" fontSize={13} fill={C.muted}>
                        8 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Iguala las energías</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una bola de 2 kg rueda por el suelo a 10 m/s. ¿A qué altura tendría otra bola igual, en reposo, la misma energía? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de altura: la bola sube.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura con la misma energía que una bola a 10 metros por segundo">
                  <line x1={60} x2={440} y1={270} y2={270} stroke={C.ink} />
                  <Ball x={110} y={258} r={12} color={C.curve} />
                  <path d="M84,258 h-20 M84,252 h-14 M84,264 h-14" stroke={C.curve} />
                  <text x={110} y={292} textAnchor="middle" fontSize={12} fill={C.curve}>
                    10 m/s
                  </text>
                  {Array.from({ length: 11 }, (_, i) => (
                    <g key={i}>
                      <line x1={300} x2={308} y1={Y(i)} y2={Y(i)} stroke={C.muted} />
                      {i % 5 === 0 && (
                        <text x={296} y={Y(i) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                          {`${i} m`}
                        </text>
                      )}
                    </g>
                  ))}
                  <line x1={304} x2={304} y1={Y(0)} y2={Y(10)} stroke={C.muted} />
                  <Ball x={340} y={Y(state.h) - 12} r={12} color={solved ? C.tangent : C.derivative} />
                  <Scale x0={60} y={30} width={150} min={0} max={10} step={1} value={state.h} label="h" unit="m" color={C.derivative} onChange={(h) => setState((s) => (s.h === h ? s : { h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
