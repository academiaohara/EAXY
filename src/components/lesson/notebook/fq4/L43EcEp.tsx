"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { Ball, EnergyBar } from "../fq2/energia";
import { CocheVelocidadSketch, MacetaBalconSketch } from "./tema10-sketches";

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
        doubts: [
          {
            id: "doble",
            label: "¿Si voy al doble de rápido?",
            message: "La energía cinética se multiplica por 4: depende del cuadrado de la velocidad.",
          },
        ],
      },
    },
    {
      title: "Energía potencial",
      beats: 2,
      tutor: {
        say: ["La energía potencial gravitatoria es la que tiene un cuerpo por su altura."],
        doubts: [
          {
            id: "cero",
            label: "¿Desde dónde se mide la altura?",
            message: "Desde un nivel que elegimos como cero. Lo que importa son las diferencias de energía potencial.",
          },
        ],
      },
    },
    {
      title: "Iguala las energías",
      done: solved,
      tutor: {
        say: [
          "Una bola de 2 kg se desliza sin girar a 10 m/s. Sube otra bola igual hasta la altura en la que su energía potencial es igual a la cinética de la primera.",
        ],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula Ec = ½ m v². Después, m g h tiene que dar lo mismo." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-43"
      title="Energía cinética y potencial"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Ec = ½ m v²">Energía cinética</PageHeading>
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
                    <rect x={22} y={16} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={44} y={52} width={392} height={232} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                    <CocheVelocidadSketch x={92} y={96} w={54} opacity={0.85} />
                    <rect x={136} y={24} width={208} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={240}
                      y={40}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={600}
                      fill={beat >= 1 ? C.derivative : C.curve}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "Al duplicar v, Ec se multiplica por 4" : "Energía cinética proporcional a v²"}
                    </text>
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
              <PageHeading eyebrow="Explicar; Ep = m g h">Energía potencial</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={22} y={16} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <MacetaBalconSketch x={86} y={84} w={56} opacity={0.85} />
                      <rect x={96} y={270} width={288} height={12} rx={3} fill="#e8dfd0" />
                      <line x1={96} x2={384} y1={270} y2={270} stroke={C.ink} strokeWidth={2} />
                      <rect x={280} y={Y(10)} width={84} height={200} rx={4} fill="#f3ead6" stroke={C.ink} strokeWidth={1.8} />
                      {[0, 1, 2].map((r) => (
                        <rect key={r} x={308} y={92 + r * 54} width={28} height={26} rx={3} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      ))}
                      <rect x={246} y={Y(8)} width={34} height={6} rx={2} fill={C.ink} />
                      <path
                        d={`M254,${Y(8)} l4,-16 h12 l4,16 z`}
                        fill={`${C.derivative}66`}
                        stroke={C.ink}
                        strokeWidth={1.5}
                        strokeLinejoin="round"
                      />
                      <path
                        d={`M264,${Y(8) - 16} v-12 M264,${Y(8) - 22} l-6,-4 M264,${Y(8) - 24} l6,-4`}
                        fill="none"
                        stroke={C.tangent}
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                      {beat >= 1 && (
                        <>
                          <line x1={226} x2={226} y1={Y(8)} y2={270} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.6} />
                          <line x1={220} x2={232} y1={Y(8)} y2={Y(8)} stroke={C.muted} strokeWidth={1.4} />
                          <rect x={144} y={Y(4) - 12} width={74} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                          <text x={181} y={Y(4) + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                            h = 8 m
                          </text>
                          <rect
                            x={118}
                            y={28}
                            width={156}
                            height={24}
                            rx={12}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={196} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                            Ep = 3 · 10 · 8 = 240 J
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Iguala las energías</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una bola de 2 kg se desliza sin girar por el suelo a 10 m/s. ¿A qué altura tendría otra bola igual, en reposo, la misma energía? (g
                  = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Eleva la bola naranja hasta que su energía potencial iguale la energía cinética de la azul. Cada casilla representa 20 J.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: altura con la misma energía que una bola a 10 metros por segundo"
                >
                  <g pointerEvents="none">
                    <rect x={22} y={10} width={436} height={298} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <text x="126" y="41" textAnchor="middle" fontSize="16" fill={C.ink}>
                      Energía · 20 J por casilla
                    </text>
                    {[kinetic(MASS, SPEED), potential(MASS, state.h)].map((energy, index) => (
                      <g key={index} transform={`translate(${84 + index * 92} 0)`}>
                        {Array.from({ length: 10 }, (_, i) => (
                          <rect
                            key={i}
                            x="-27"
                            y={196 - 14 * i}
                            width="54"
                            height="11"
                            rx="3"
                            stroke={index === 0 ? C.curve : C.derivative}
                            fill={energy > i * 20 ? (index === 0 ? C.curve : C.derivative) : "white"}
                          />
                        ))}
                        <text y="230" textAnchor="middle" fontSize="14" fill={C.ink}>
                          {index === 0 ? "Ec" : "Ep"} = {energy} J
                        </text>
                      </g>
                    ))}
                    <path d="M48 138H210" stroke={C.ink} strokeDasharray="3 3" />
                    <rect x={54} y={270} width={386} height={12} rx={3} fill="#e8dfd0" />
                    <line x1={54} x2={440} y1={270} y2={270} stroke={C.ink} strokeWidth={2} />
                    <Ball x={110} y={258} r={12} color={C.curve} />
                    <path d="M84,258 h-20 M84,252 h-14 M84,264 h-14" stroke={C.curve} strokeWidth={1.8} strokeLinecap="round" />
                    <text x={110} y={296} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      10 m/s
                    </text>
                    {Array.from({ length: 11 }, (_, i) => (
                      <g key={i}>
                        <line x1={298} x2={308} y1={Y(i)} y2={Y(i)} stroke={C.muted} />
                        {i % 5 === 0 && (
                          <text x={294} y={Y(i) + (i === 0 ? -5 : 4)} textAnchor="end" fontSize={10.5} fill={C.muted}>
                            {`${i} m`}
                          </text>
                        )}
                      </g>
                    ))}
                    <line x1={304} x2={304} y1={Y(0)} y2={Y(10)} stroke={C.muted} strokeWidth={1.5} />
                    <line
                      x1={304}
                      x2={340}
                      y1={Y(state.h)}
                      y2={Y(state.h)}
                      stroke={solved ? C.tangent : C.derivative}
                      strokeDasharray="3 3"
                      strokeWidth={1.3}
                    />
                    <Ball x={340} y={Y(state.h) - 12} r={12} color={solved ? C.tangent : C.derivative} />
                    <rect
                      x={362}
                      y={Math.max(64, Y(state.h) - 22)}
                      width={66}
                      height={22}
                      rx={11}
                      fill="#fffef7"
                      stroke={solved ? C.tangent : C.derivative}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                    />
                    <text
                      x={395}
                      y={Math.max(79, Y(state.h) - 7)}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill={solved ? C.tangent : C.derivative}
                    >
                      {`h = ${state.h} m`}
                    </text>
                  </g>
                  <DraggablePoint
                    x={340}
                    y={Y(state.h) - 12}
                    label={`Bola en reposo a ${state.h} m`}
                    color={solved ? C.tangent : C.derivative}
                    step={20}
                    onMove={(_, y) => {
                      const h = Math.max(0, Math.min(10, Math.round((258 - y) / 20)));
                      if (h !== state.h) setState({ h, checked: false });
                    }}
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
