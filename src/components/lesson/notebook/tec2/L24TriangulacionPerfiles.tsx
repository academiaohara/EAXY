"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 2. Triangulación, perfiles y refuerzos. */

/** Relación de inercia de un listón 10×30 mm de canto frente a tumbado: (10·30³) / (30·10³) = 9. */
export const inertiaRatio = (edgeOn: boolean) => (edgeOn ? 9 : 1);

export function checkShelfFrame(diagonal: boolean, edgeOn: boolean, gussets: boolean) {
  if (!diagonal) return { ok: false, message: "Sin diagonal el marco se deforma como un paralelogramo: añade una barra que triangule." };
  if (!edgeOn) return { ok: false, message: "Con el listón tumbado la rigidez a flexión es 9 veces menor: colócalo de canto." };
  if (!gussets) return { ok: false, message: "Añade cartelas en las esquinas para reforzar los nudos contra la apertura." };
  return { ok: true, message: "Conseguido: marco triangulado, listón de canto (9× más rígido) y esquinas reforzadas con cartelas." };
}

type State = { diagonal: boolean; edgeOn: boolean; gussets: boolean; checked: boolean };
const INITIAL: State = { diagonal: false, edgeOn: false, gussets: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    diagonal: s.diagonal === true,
    edgeOn: s.edgeOn === true,
    gussets: s.gussets === true,
    checked: s.checked === true,
  };
};

function TriangleRigidScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [push, setPush] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un marco cuadrado se deforma y uno triangulado permanece rígido">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Triangulación · indeformable" />

      {/* Sin diagonal */}
      <rect x={24} y={50} width={206} height={198} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
      <Badge x={127} y={70} text="SIN DIAGONAL" tone="warn" w={116} />
      <ForceArrow x1={38} y1={116} x2={72} y2={116} color={TPAL.warn} width={2.2} />
      <polygon points={push ? "94,116 196,116 170,210 68,210" : "74,116 176,116 176,210 74,210"} fill="none" stroke={TPAL.warn} strokeWidth={4} strokeLinejoin="round" />
      <text x={127} y={232} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        {push ? "¡se tuerce!" : "cuadrilátero flexible"}
      </text>

      {/* Con diagonal */}
      <rect x={250} y={50} width={206} height={198} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={353} y={70} text="TRIANGULADO" tone="ok" w={116} />
      <ForceArrow x1={264} y1={116} x2={298} y2={116} color={TPAL.ok} width={2.2} />
      <polygon points="300,116 402,116 402,210 300,210" fill="none" stroke={TPAL.ok} strokeWidth={4} strokeLinejoin="round" />
      <line x1={300} y1={210} x2={402} y2={116} stroke={TPAL.ok} strokeWidth={3.5} />
      <text x={353} y={232} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        {push ? "rígido ✓" : "dos triángulos"}
      </text>

      {beat >= 1 && (
        <ToggleChip x={142} y={266} w={196} h={26} label={push ? "Soltar empuje" : "Empujar marco"} active={push} color={TPAL.blueprint} ariaLabel="Empujar marco" onClick={() => setPush((v) => !v)} />
      )}
    </svg>
  );
}

function EdgeOnScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inercia de un listón 10 por 30 mm tumbado frente a de canto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Perfil de canto · I = b · h³ / 12" />

      <rect x={28} y={58} width={202} height={184} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
      <Badge x={129} y={80} text="TUMBADO" tone="warn" w={98} />
      <rect x={84} y={138} width={90} height={24} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} />
      <text x={129} y={196} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        30 × 10 mm → I = 2500
      </text>
      <text x={129} y={216} textAnchor="middle" fontSize={9.5} fill={TPAL.warn}>
        flexa mucho
      </text>

      <rect x={250} y={58} width={202} height={184} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={351} y={80} text="DE CANTO" tone="ok" w={98} />
      <rect x={338} y={102} width={26} height={80} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} />
      <text x={351} y={198} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        10 × 30 mm → I = 22 500
      </text>
      <text x={351} y={218} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ok}>
        9× más rígido ✓
      </text>

      <Badge x={240} y={272} text="El canto pone el material lejos del centro" tone="blue" w={296} />
    </svg>
  );
}

function ReinforcementsScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Refuerzos habituales en estructuras">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Refuerzos habituales" />
      {[
        { title: "Escuadras y cartelas", desc: "impiden que las esquinas se abran", tone: "blue" as const, y: 50 },
        { title: "Diagonales y tirantes", desc: "triangulan marcos y torres", tone: "ok" as const, y: 122 },
        { title: "Nervios y perfiles I / tubo", desc: "alta rigidez con menos material", tone: "accent" as const, y: 194 },
      ].map((c) => (
        <g key={c.title}>
          <rect x={28} y={c.y} width={424} height={58} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <Badge x={118} y={c.y + 29} text={c.title} tone={c.tone} w={156} />
          <text x={212} y={c.y + 33} fontSize={10.5} fill={TPAL.ink}>
            {c.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ShelfChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ratio = inertiaRatio(state.edgeOn);
  const okCount = [state.diagonal, state.edgeOn, state.gussets].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reforzar el marco de una estantería">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Estantería · rigidez y refuerzos" />

      <Badge x={304} y={25} text={`rigidez: ${ratio}×`} tone={state.edgeOn ? "ok" : "warn"} w={86} />
      <Badge x={410} y={25} text={`${okCount} / 3 ok`} tone={solved ? "ok" : okCount === 3 ? "blue" : "warn"} w={84} />

      {/* Marco */}
      <rect x={28} y={48} width={424} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <polygon
        points={state.diagonal ? "148,74 332,74 332,188 148,188" : "164,74 348,74 332,188 148,188"}
        fill="none"
        stroke={state.diagonal ? TPAL.ok : TPAL.warn}
        strokeWidth={state.edgeOn ? 7 : 4}
        strokeLinejoin="round"
      />
      {state.diagonal && <line x1={148} y1={188} x2={332} y2={74} stroke={TPAL.ok} strokeWidth={4} />}
      {state.gussets && (
        <g fill={TPAL.blueprint} fillOpacity={0.65}>
          <polygon points="148,74 176,74 148,102" />
          <polygon points="332,74 304,74 332,102" />
          <polygon points="148,188 176,188 148,160" />
          <polygon points="332,188 304,188 332,160" />
        </g>
      )}
      <text x={240} y={204} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={solved ? TPAL.ok : TPAL.muted}>
        {state.diagonal ? "triangulado ✓" : "sin diagonal: se ladea ✗"}
      </text>

      <SvgButton x={24} y={232} w={136} h={30} label={state.diagonal ? "con diagonal ✓" : "sin diagonal"} aria={`marco: ${state.diagonal ? "con diagonal" : "sin diagonal"}`} onPress={() => onSet({ diagonal: !state.diagonal })} color={state.diagonal ? TPAL.ok : TPAL.warn} />
      <SvgButton x={172} y={232} w={136} h={30} label={state.edgeOn ? "listón: de canto" : "listón: tumbado"} aria={`listón: ${state.edgeOn ? "de canto" : "tumbado"}`} onPress={() => onSet({ edgeOn: !state.edgeOn })} color={state.edgeOn ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={232} w={136} h={30} label={state.gussets ? "con cartelas ✓" : "sin cartelas"} aria={`esquinas: ${state.gussets ? "con cartelas" : "sin cartelas"}`} onPress={() => onSet({ gussets: !state.gussets })} color={state.gussets ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Refuerza marco, orientación de viga y esquinas" tone="blue" w={310} />
    </svg>
  );
}

export default function L24TriangulacionPerfiles() {
  const [state, setState] = useNotebookState("tec2-24", INITIAL, validate);
  const result = state.checked ? checkShelfFrame(state.diagonal, state.edgeOn, state.gussets) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "El triángulo es indeformable",
      beats: 2,
      tutor: {
        say: ["Una sola diagonal convierte un cuadrado deformable en dos triángulos rígidos."],
        doubts: [{ id: "puente", label: "¿Por qué los puentes llevan celosías?", message: "Porque triangulando logran mucha rigidez con barras ligeras." }],
      },
    },
    {
      title: "La forma del perfil importa",
      beats: 1,
      tutor: {
        say: ["Colocar un listón de 10×30 mm de canto multiplica su rigidez a flexión por 9."],
        doubts: [{ id: "doblet", label: "¿Por qué la doble T?", message: "Porque concentra el acero arriba y abajo, donde más trabaja a flexión." }],
      },
    },
    {
      title: "Refuerzos habituales",
      beats: 1,
      tutor: {
        say: ["Cartelas, diagonales y perfiles huecos añaden rigidez sin disparar el peso."],
        doubts: [{ id: "cartela", label: "¿Qué es una cartela?", message: "Una chapa triangular que fija la esquina entre dos barras." }],
      },
    },
    {
      title: "Refuerza el marco de estantería",
      done: solved,
      tutor: {
        say: ["Triangula el marco, pon el listón de canto y coloca cartelas en las cuatro esquinas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Activa diagonal, listón de canto y cartelas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-24" title="Triangulación, perfiles y refuerzos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; rigidez geométrica">El triángulo es indeformable</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un marco de cuatro barras se deforma al empujarlo; al añadir una diagonal se vuelve indeformable.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Empujar marco» para comprobar la diferencia.</p>
                  </Reveal>
                </div>
                <div>
                  <TriangleRigidScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; rigidez a flexión">La forma del perfil importa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La inercia crece con el cubo de la altura (I = b · h³ / 12). De canto, el mismo listón es 9 veces más rígido.</p>
                  <Note tone="blue">Una viga se coloca siempre con su dimensión mayor en la dirección de la carga.</Note>
                </div>
                <div>
                  <EdgeOnScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; evitar fallos">Refuerzos habituales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Escuadras, cartelas, diagonales y perfiles huecos aumentan la resistencia con poco material.</p>
                </div>
                <div>
                  <ReinforcementsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Refuerza el marco de estantería</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Esta estantería se ladea al empujarla y sus baldas se combarán con los libros. Refuérzala correctamente.</p>
                <p className="nb-caption">Pulsa los tres botones bajo el marco.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ShelfChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
