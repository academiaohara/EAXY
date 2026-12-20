"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Agarre } from "../interactivos/Agarre";
import { Arrow, Block } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 4. El rozamiento. */

/** Rozamiento máximo del bloque sobre la mesa de madera. */
export const MAX_FRICTION = 30;
export const TARGET_NET = 15;
const PXN = 2.3;

type State = { push: number; checked: boolean };
const INITIAL: State = { push: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.push === "number" && Number.isInteger(s.push / 5) && s.push >= 0 && s.push <= 60;
  return { push: ok ? (s.push as number) : 10, checked: s.checked === true };
};

/** Rozamiento que actúa y fuerza resultante al empujar con `push` newtons. */
export function forces(push: number, max = MAX_FRICTION) {
  const friction = Math.min(push, max);
  return { friction, net: push - friction };
}

export function checkPush(push: number) {
  const f = forces(push);
  if (f.net === TARGET_NET) return { ok: true, message: "Conseguido: empujas con 45 N, el rozamiento quita 30 N y quedan 15 N que aceleran el bloque." };
  if (f.net === 0) return { ok: false, message: `Con ${push} N el rozamiento iguala tu empuje y el bloque no se mueve: la resultante es 0.` };
  return { ok: false, message: `Con ${push} N la resultante es ${push} − 30 = ${f.net} N; tiene que ser 15 N.` };
}

function Scene({ push, max = MAX_FRICTION, color, onPush }: { push: number; max?: number; color?: string; onPush?: (value: number) => void }) {
  const f = forces(push, max);
  const bx = 256;
  const moves = f.net > 0;
  const pushX1 = bx - 42 - push * PXN;
  const fricX2 = bx - f.friction * PXN;
  const handle = 40 + push * 2;
  const coil = Array.from({ length: 15 }, (_, i) =>
    `L${handle + 12 + (i + 1) * (bx - 60 - handle) / 16} ${171 + (i % 2 ? 10 : -10)}`
  ).join(" ");
  return (
    <g>
      {/* Mesa de madera */}
      <rect x={36} y={200} width={408} height={15} rx={3} fill="#ead7b7" stroke={C.ink} strokeWidth={1.5} />
      <Block x={bx} y={200} w={84} h={58} label="bloque" />
      {onPush && (
        <g>
          <path d={`M${handle + 9} 171 ${coil} L${bx - 44} 171`} fill="none" stroke="#516981" strokeWidth={2.2} strokeLinejoin="round" />
          <rect x={bx - 48} y={153} width={6} height={36} rx={2} fill={C.ink} />
          <Agarre x={handle} y={171} label={`Presión sobre el muelle, empuje de ${push} N`}
            onMove={(x) => onPush((x - 40) / 2)} onStep={(d) => onPush(push + d * 5)}>
            <rect x={-11} y={-23} width={22} height={46} rx={6} fill={C.curve} stroke={C.ink} strokeWidth={1.5} />
            <path d="M-4 -9 L4 0 L-4 9" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" />
          </Agarre>
        </g>
      )}

      {/* Fuerza resultante arriba del bloque */}
      {moves && (
        <g>
          <Arrow x1={bx} y1={86} x2={bx + f.net * PXN} y2={86} color={color ?? C.tangent} width={3.2} />
          <text
            x={bx + (f.net * PXN) / 2}
            y={68}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={color ?? C.tangent}
            paintOrder="stroke"
            stroke="#fffef7"
            strokeWidth={4}
          >
            {`resultante: ${f.net} N`}
          </text>
        </g>
      )}

      {/* Fuerza de empuje: etiqueta siempre a la izquierda del bloque (x <= 204) */}
      {push > 0 && (
        <g>
          {onPush && <path d={`M${bx - 42} 121 V171`} stroke={C.curve} strokeDasharray="3 3" />}
          <Arrow x1={pushX1} y1={onPush ? 121 : 170} x2={bx - 42} y2={onPush ? 121 : 170} color={C.curve} width={3.2} />
          <text
            x={bx - 48}
            y={onPush ? 104 : 144}
            textAnchor="end"
            fontSize={13}
            fontWeight={700}
            fill={C.curve}
            paintOrder="stroke"
            stroke="#fffef7"
            strokeWidth={4}
          >
            {`empuje: ${push} N`}
          </text>
        </g>
      )}

      {/* Fuerza de rozamiento en el contacto y pastilla bajo la mesa */}
      {f.friction > 0 && (
        <g>
          <Arrow x1={bx} y1={202} x2={fricX2} y2={202} color={C.derivative} width={3} />
          <line x1={(bx + fricX2) / 2} y1={204} x2={(bx + fricX2) / 2} y2={224} stroke={`${C.derivative}88`} strokeDasharray="3 2" />
          <rect x={Math.max(54, (bx + fricX2) / 2 - 66)} y={224} width={132} height={24} rx={6} fill="#fffef7" stroke={`${C.derivative}66`} />
          <text x={Math.max(120, (bx + fricX2) / 2)} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
            {`rozamiento: ${f.friction} N`}
          </text>
        </g>
      )}

      {/* Pastilla de estado superior */}
      <rect x={118} y={14} width={244} height={28} rx={14} fill={moves ? "#e7f5ec" : "#fffef7"} stroke={moves ? C.tangent : C.muted} />
      <text x={240} y={32} textAnchor="middle" fontSize={13} fontWeight={600} fill={moves ? C.tangent : C.muted}>
        {moves ? `Se mueve → (resultante ${f.net} N)` : "Quieto (no vence el rozamiento)"}
      </text>
    </g>
  );
}

export default function L33Rozamiento() {
  const [state, setState] = useNotebookState("fq2-33", INITIAL, validate);
  const result = state.checked ? checkPush(state.push) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento es una fuerza que aparece entre dos superficies en contacto y se opone al deslizamiento."],
        doubts: [{ id: "bueno", label: "¿El rozamiento es malo?", message: "Depende: gasta energía en las máquinas, pero sin él no podrías andar ni frenar un coche." }],
      },
    },
    {
      title: "Empujar sin que se mueva",
      beats: 2,
      tutor: {
        say: ["El rozamiento crece con tu empuje hasta un máximo. Mientras no lo superes, el bloque no se mueve."],
        doubts: [{ id: "superficie", label: "¿De qué depende el máximo?", message: "De las superficies (madera, hielo, goma) y de lo que el cuerpo apriete contra el suelo." }],
      },
    },
    {
      title: "Empuja el bloque",
      done: result?.ok === true,
      tutor: {
        say: ["Sobre esta mesa el rozamiento máximo es de 30 N. Empuja de forma que la resultante sea de 15 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una vez en movimiento, el rozamiento resta 30 N a tu empuje. ¿Cuánto tienes que empujar para que sobren 15 N?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-33" title="El rozamiento" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; superficies que se enganchan">Qué es el rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Vistas de muy cerca, todas las superficies tienen rugosidades que se enganchan unas con otras.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso, al empujar un cuerpo, aparece una fuerza de <strong>rozamiento</strong> en sentido contrario al movimiento.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rugosidades de dos superficies en contacto">
                    {/* Mini esquema macro superior */}
                    <rect x={144} y={84} width={192} height={10} rx={2} fill="#ead7b7" stroke={C.ink} strokeWidth={1.3} />
                    <Block x={240} y={84} w={64} h={38} label="bloque" />
                    {beat >= 1 && <Arrow x1={278} y1={65} x2={348} y2={65} color={C.curve} label="movimiento" labelSide="above" />}
                    <circle cx={240} cy={84} r={12} fill="none" stroke={C.derivative} strokeWidth={1.4} strokeDasharray="3 2" />
                    <path d="M228,88 L56,124 M252,88 L424,124" stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.2} />

                    {/* Recuadro de rugosidades */}
                    <rect x={54} y={124} width={372} height={124} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <path
                      d={`M72,182 ${Array.from({ length: 16 }, (_, i) => `L${82 + i * 21},${i % 2 ? 172 : 190}`).join(" ")} L408,182 V142 H72 z`}
                      fill="#f4e3c6"
                      stroke={C.ink}
                      strokeWidth={1.4}
                    />
                    <path
                      d={`M72,196 ${Array.from({ length: 16 }, (_, i) => `L${82 + i * 21},${i % 2 ? 186 : 204}`).join(" ")} L408,196 V236 H72 z`}
                      fill="#dde5ef"
                      stroke={C.ink}
                      strokeWidth={1.4}
                    />
                    {/* Puntos de enganche entre rugosidades */}
                    {[124, 208, 292, 355].map((px) => (
                      <circle key={px} cx={px} cy={187} r={3} fill={C.derivative} />
                    ))}

                    <rect x={128} y={112} width={224} height={22} rx={11} fill="#fffef7" stroke={`${C.muted}88`} />
                    <text x={240} y={127} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      vista ampliada de las rugosidades
                    </text>
                    <text x={92} y={158} fontSize={12} fontWeight={600} fill={C.ink}>
                      superficie del bloque
                    </text>
                    <text x={92} y={226} fontSize={12} fontWeight={600} fill={C.ink}>
                      superficie de la mesa (se enganchan)
                    </text>

                    {beat >= 1 && <Arrow x1={300} y1={274} x2={180} y2={274} color={C.derivative} label="rozamiento (se opone)" labelSide="below" width={3.2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un máximo">Empujar sin que se mueva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rozamiento máximo es 30 N. Si empujas con 20 N, el rozamiento también vale 20 N: se anulan y el bloque no se mueve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si empujas con 40 N, el rozamiento no pasa de 30 N. Sobran 10 N: el bloque arranca.</p>
                    <Note tone="blue">Sobre hielo el máximo es mucho menor: por eso resbala.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque empujado con 20 y con 40 newtons">
                    <Scene push={beat >= 1 ? 40 : 20} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Empuja el bloque</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El rozamiento máximo entre el bloque y la mesa es de 30 N. Empuja para que la fuerza resultante sea de 15 N.</p>
                <p className="nb-caption">Empuja la pieza azul hacia el bloque para comprimir el muelle. Observa cuándo el rozamiento deja de compensar el empuje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: comprimir el muelle contra el bloque">
                  <Scene push={state.push} color={solved ? C.tangent : C.secant} onPush={(value) => {
                    const push = Math.max(0, Math.min(60, Math.round(value / 5) * 5));
                    setState((s) => s.push === push ? s : { push, checked: false });
                  }} />
                  <text x={240} y={286} textAnchor="middle" fill={C.ink} fontSize={16}>
                    {state.push} N − {forces(state.push).friction} N = {forces(state.push).net} N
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
