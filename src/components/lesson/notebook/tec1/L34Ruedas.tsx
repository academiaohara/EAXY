"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, TechRail, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { PulleyWheel } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 4. Ruedas, ejes y manivelas. */

/** Reto: torno de pozo con un cilindro de 8 cm de radio y un cubo de 50 kg; se puede girar con 10 kg como mucho.
 *  F · L = R · r → F = 50 · 8 ÷ L ≤ 10 → L ≥ 40 cm. La manivela más corta que sirve mide 40 cm. */
export const DRUM = 8;
export const BUCKET = 50;
export const MAX_F = 10;

type State = { arm: number; checked: boolean };
const INITIAL: State = { arm: 15, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.arm === "number" && s.arm >= 10 && s.arm <= 60 && s.arm % 5 === 0;
  return { arm: ok ? (s.arm as number) : 15, checked: s.checked === true };
};

export const crankForce = (arm: number) => (BUCKET * DRUM) / arm;

export function checkWinch(arm: number) {
  if (arm === 40) return { ok: true, message: "Conseguido: F = 50 · 8 ÷ 40 = 10 kg. Es la manivela más corta con la que puedes subir el cubo." };
  if (crankForce(arm) > MAX_F) return { ok: false, message: `Con ${arm} cm, F = 50 · 8 ÷ ${arm} ${plainRelation(crankForce(arm), 1)} kg, más de los 10 que puedes.` };
  return { ok: false, message: `Con ${arm} cm, F = 50 · 8 ÷ ${arm} ${plainRelation(crankForce(arm), 1)} kg: puedes, pero la manivela es más larga de lo necesario.` };
}

/** Dibujo del reto: torno visto de frente. */
const CX = 180;
const CY = 114;
const PX = 2.15;

function L34Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [cartMoving, setCartMoving] = useState(true);
  const [spinWinch, setSpinWinch] = useState(false);

  const t = useLiveClock((page === 0 && cartMoving) || (page === 1 && beat >= 1) || (page === 2 && spinWinch), 1.4);

  if (page === 0) {
    const dragX = 68 + ((t * 24) % 160);
    const rollX = 68 + ((t * 54) % 180);
    const wheelAngle = (rollX - 68) / 14;

    return (
      <>
        <PageHeading eyebrow="Explicar; rodar en vez de arrastrar">Rueda y eje</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Arrastrar una caja obliga a vencer el rozamiento con el suelo. Sobre ruedas, la carga rueda y el esfuerzo baja mucho.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La rueda va unida a un eje. Si el eje gira, la rueda gira con él: es el principio de la carretilla, el carro o el patinete.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja arrastrada y carro con ruedas">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ARRASTRE VS RODADURA" />
              <ToggleChip
                x={308}
                y={16}
                w={152}
                h={22}
                label={cartMoving ? "Pausar movimiento" : "Reanudar"}
                ariaLabel="Activar o pausar el movimiento de la caja y el carro"
                active={cartMoving}
                color={TPAL.blueprint}
                onClick={() => setCartMoving((v) => !v)}
              />

              {/* Pista 1: arrastre directo */}
              <rect x={24} y={48} width={432} height={114} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={42} y1={134} x2={438} y2={134} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <IsoBlock
                x={q(dragX)}
                y={84}
                w={72}
                h={49}
                dx={7}
                dy={-5}
                frontFill={`url(#${id}-wood)`}
                topFill={TPAL.woodLight}
                sideFill={TPAL.woodDark}
                stroke={TPAL.woodStroke}
              />
              {/* Rayas de rozamiento bajo la caja */}
              {[-8, 0, 8].map((dy, idx) => (
                <line key={idx} x1={q(dragX - 24)} y1={q(132 + dy * 0.35)} x2={q(dragX - 6)} y2={q(132 + dy * 0.35)} stroke={TPAL.warn} strokeWidth={1.6} strokeOpacity={0.75} />
              ))}
              <ForceArrow x1={q(dragX + 78)} y1={108} x2={q(dragX + 160)} y2={108} color={TPAL.warn} width={3} label="mucha fuerza" />
              <Badge x={392} y={72} text="rozamiento alto" tone="warn" w={106} />

              {/* Pista 2: carro sobre ruedas y ejes */}
              {beat >= 1 && (
                <g>
                  <rect x={24} y={176} width={432} height={122} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <line x1={42} y1={276} x2={438} y2={276} stroke={TPAL.steelStroke} strokeWidth={2.4} />

                  <IsoBlock
                    x={q(rollX)}
                    y={204}
                    w={78}
                    h={42}
                    dx={7}
                    dy={-5}
                    frontFill={`url(#${id}-wood)`}
                    topFill={TPAL.woodLight}
                    sideFill={TPAL.woodDark}
                    stroke={TPAL.woodStroke}
                  />
                  {/* Chasis y ejes */}
                  <rect x={q(rollX - 4)} y={246} width={86} height={7} rx={2} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1} />
                  <PulleyWheel cx={q(rollX + 14)} cy={261} r={14} angle={wheelAngle} color={TPAL.ok} />
                  <PulleyWheel cx={q(rollX + 64)} cy={261} r={14} angle={wheelAngle} color={TPAL.ok} />

                  <ForceArrow x1={q(rollX + 84)} y1={226} x2={q(rollX + 132)} y2={226} color={TPAL.ok} width={2.4} label="poca fuerza" />
                  <Badge x={392} y={200} text="rueda + eje" tone="ok" w={98} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const crankAngle = beat >= 1 ? t * 1.6 : 0;
    const drumR = 26;
    const armLen = 126;
    const handleX = 186 + armLen * Math.cos(crankAngle);
    const handleY = 124 + armLen * Math.sin(crankAngle);
    const tx = -Math.sin(crankAngle);
    const ty = Math.cos(crankAngle);
    const bucketLift = beat >= 1 ? (1 - Math.cos(t * 1.6)) * 14 : 0;

    return (
      <>
        <PageHeading eyebrow="Explicar; manivela larga, cilindro corto">El torno: una palanca que gira</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un torno es un cilindro con una manivela. La cuerda se enrolla en el cilindro de radio r; tú empujas la manivela de longitud L.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Funciona como una palanca que no deja de girar:</p>
              <Formula tex="F \cdot L = R \cdot r" />
              <Note tone="blue">Cuanto más larga la manivela, menos fuerza.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torno con manivela y cilindro">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="TORNO · PALANCA CONTINUA (F · L = R · r)" />

              {/* Órbita de la manivela */}
              {beat >= 1 && <circle cx={186} cy={124} r={armLen} fill="none" stroke={TPAL.warn} strokeWidth={1.1} strokeDasharray="4 4" strokeOpacity={0.65} />}

              {/* Cuerda tangente izquierda y cubo */}
              <line x1={186 - drumR} y1={124} x2={186 - drumR} y2={q(236 - bucketLift)} stroke={TPAL.ink} strokeWidth={2.2} />
              <IsoBlock
                x={186 - drumR - 18}
                y={q(236 - bucketLift)}
                w={36}
                h={32}
                dx={5}
                dy={-4}
                frontFill={`url(#${id}-stone)`}
                topFill={TPAL.stoneLight}
                sideFill={TPAL.stoneDark}
                stroke={TPAL.stoneStroke}
              />
              <text x={186 - drumR} y={q(256 - bucketLift)} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                R
              </text>

              {/* Cilindro / tambor */}
              <circle cx={186} cy={124} r={drumR} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.8} />
              <line x1={186} y1={124} x2={186} y2={124 - drumR} stroke={TPAL.blueprint} strokeWidth={2} />
              <Badge x={152} y={90} text="radio r" tone="blue" w={56} />

              {/* Manivela giratoria */}
              {beat >= 1 && (
                <g>
                  <line x1={186} y1={124} x2={q(handleX)} y2={q(handleY)} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
                  <line x1={186} y1={124} x2={q(handleX)} y2={q(handleY)} stroke={TPAL.steelLight} strokeWidth={2} strokeLinecap="round" />
                  <circle cx={186} cy={124} r={5.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
                  <circle cx={q(handleX)} cy={q(handleY)} r={7} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.4} />
                  <ForceArrow
                    x1={q(handleX)}
                    y1={q(handleY)}
                    x2={q(handleX + tx * 46)}
                    y2={q(handleY + ty * 46)}
                    color={TPAL.warn}
                    width={2.8}
                    label="F"
                  />
                  <Badge x={378} y={66} text="manivela L" tone="warn" w={88} />
                </g>
              )}
              {beat === 0 && <circle cx={186} cy={124} r={5.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkWinch(state.arm) : null;
  const solved = result?.ok === true;
  const f = crankForce(state.arm);
  const tooMuch = f > MAX_F;
  const armPx = state.arm * PX;
  const drumPx = DRUM * PX;
  const crankAngle = spinWinch && !tooMuch ? t * 2.1 : 0;
  const handleX = CX + armPx * Math.cos(crankAngle);
  const handleY = CY + armPx * Math.sin(crankAngle);
  const tx = -Math.sin(crankAngle);
  const ty = Math.cos(crankAngle);
  const bucketLift = spinWinch && !tooMuch ? (1 - Math.cos(t * 2.1)) * 12 : 0;
  const fGaugeRatio = Math.min(1, f / 40);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige la manivela</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El cilindro del torno de un pozo tiene 8 cm de radio y el cubo lleno pesa 50 kg. Puedes empujar como mucho con 10 kg. Deja la manivela más corta con la que aún puedes subir el cubo.</p>
          <p className="nb-caption">Arrastra el punto de la escala.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de la manivela de un torno">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TORNO DE POZO · CUBO 50 kg" />

            <ToggleChip
              x={344}
              y={16}
              w={116}
              h={22}
              label={spinWinch ? "Detener giro" : "Girar torno"}
              ariaLabel="Probar a girar la manivela del torno"
              active={spinWinch}
              color={tooMuch ? TPAL.warn : TPAL.ok}
              onClick={() => setSpinWinch((v) => !v)}
            />

            {/* Órbita punteada de la manivela */}
            <circle cx={CX} cy={CY} r={q(armPx)} fill="none" stroke={tooMuch ? TPAL.warn : TPAL.ok} strokeWidth={1.1} strokeDasharray="4 4" strokeOpacity={0.5} />

            {/* Brocal, cuerda y cubo 2.5D de 50 kg */}
            <rect x={44} y={244} width={96} height={14} rx={3} fill={`url(#${id}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.1} />
            <line x1={q(CX - drumPx)} x2={q(CX - drumPx)} y1={CY} y2={q(202 - bucketLift)} stroke={TPAL.ink} strokeWidth={2.2} />
            <IsoBlock
              x={q(CX - drumPx - 20)}
              y={q(202 - bucketLift)}
              w={40}
              h={34}
              dx={5}
              dy={-4}
              frontFill={`url(#${id}-water)`}
              topFill="#e0f2fe"
              sideFill={TPAL.water}
              stroke={TPAL.blueprintDark}
            />
            <text x={q(CX - drumPx)} y={q(223 - bucketLift)} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
              50 kg
            </text>

            {/* Tambor de radio 8 cm */}
            <circle cx={CX} cy={CY} r={q(drumPx)} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.6} />
            <line x1={CX} y1={CY} x2={CX} y2={q(CY - drumPx)} stroke={TPAL.blueprint} strokeWidth={1.6} />
            <text x={CX - 4} y={q(CY - drumPx - 6)} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.blueprint}>
              r = 8 cm
            </text>

            {/* Manivela dinámica */}
            <line x1={CX} x2={q(handleX)} y1={CY} y2={q(handleY)} stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
            <line x1={CX} x2={q(handleX)} y1={CY} y2={q(handleY)} stroke={solved ? TPAL.okSoft : TPAL.steelLight} strokeWidth={2} strokeLinecap="round" />
            <circle cx={CX} cy={CY} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
            <circle cx={q(handleX)} cy={q(handleY)} r={6} fill={tooMuch ? TPAL.warn : TPAL.ok} stroke={TPAL.ink} strokeWidth={1.2} />

            {/* Vector de fuerza F tangencial */}
            <ForceArrow
              x1={q(handleX)}
              y1={q(handleY)}
              x2={q(handleX + tx * Math.min(72, f * 2.2))}
              y2={q(handleY + ty * Math.min(72, f * 2.2))}
              color={tooMuch ? TPAL.warn : TPAL.ok}
              width={2.6}
            />

            {!spinWinch && <DimLine x1={CX} y1={CY} x2={q(CX + armPx)} y2={CY} offset={-20} label={`${num(state.arm)} cm`} color={TPAL.blueprint} />}

            {/* Panel dinamómetro derecha: F vs 10 kg */}
            <rect x={356} y={54} width={102} height={184} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
            <text x={407} y={71} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              ESFUERZO F
            </text>
            <rect x={391} y={80} width={32} height={110} rx={4} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={393}
              y={q(188 - fGaugeRatio * 106)}
              width={28}
              height={q(fGaugeRatio * 106)}
              rx={3}
              fill={tooMuch ? `url(#${id}-warn-bar)` : `url(#${id}-ok-bar)`}
            />
            {/* Línea tope 10 kg (25% de 40) */}
            <line x1={381} x2={433} y1={q(188 - 0.25 * 106)} y2={q(188 - 0.25 * 106)} stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={436} y={q(188 - 0.25 * 106 + 3)} fontSize={8.5} fontWeight={700} fill={TPAL.ink}>
              10
            </text>
            <Badge x={407} y={216} text={`F ${plainRelation(f, 1)} kg`} tone={tooMuch ? "warn" : "ok"} w={90} />

            <TechRail
              x0={148}
              y={286}
              width={220}
              min={10}
              max={60}
              step={5}
              value={state.arm}
              label="manivela"
              unit="cm"
              color={TPAL.accent}
              onChange={(v) => setState((s) => (s.arm === v ? s : { arm: v, checked: false }))}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L34Ruedas() {
  const [state, setState] = useNotebookState("tec1-34", INITIAL, validate);
  const solved = state.checked && checkWinch(state.arm).ok;

  const pages: NotebookPage[] = [
    {
      title: "Rueda y eje",
      beats: 2,
      tutor: {
        say: ["Una rueda gira solidaria con su eje: los dos dan las mismas vueltas."],
        doubts: [{ id: "roce", label: "¿Para qué sirve la rueda en un carro?", message: "Cambia el arrastre de una caja por una rodadura: el rozamiento baja muchísimo." }],
      },
    },
    {
      title: "El torno: una palanca que gira",
      beats: 2,
      tutor: {
        say: ["La manivela es el brazo largo y el cilindro, el corto: igual que en una palanca."],
        doubts: [{ id: "vueltas", label: "¿Qué pierdo con una manivela larga?", message: "Recorrido: tu mano describe una circunferencia mayor por cada metro de cuerda que se enrolla." }],
      },
    },
    {
      title: "Elige la manivela",
      done: solved,
      tutor: {
        say: ["Alarga o acorta la manivela del torno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "F · L = 50 · 8. ¿Qué L deja F en 10?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-34" title="Ruedas, ejes y manivelas" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L34Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
