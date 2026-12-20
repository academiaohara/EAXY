"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, TechRail, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { ChainLoop, Gear, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 5. Engranajes y transmisión del giro. */

/** Reto: un motor mueve un piñón de 12 dientes a 120 rpm y el tambor tiene que girar a 40 rpm.
 *  n1 · z1 = n2 · z2 → z2 = 120 · 12 ÷ 40 = 36 dientes. */
export const Z1 = 12;
export const N1 = 120;
export const TARGET = 40;

type State = { z: number; checked: boolean };
const INITIAL: State = { z: 16, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.z === "number" && s.z >= 8 && s.z <= 48 && s.z % 4 === 0;
  return { z: ok ? (s.z as number) : 16, checked: s.checked === true };
};

export const drivenSpeed = (z: number) => (N1 * Z1) / z;

export function checkGear(z: number) {
  if (z === 36) return { ok: true, message: "Conseguido: n2 = 120 · 12 ÷ 36 = 40 rpm. La rueda grande gira tres veces más despacio y en sentido contrario." };
  const n = drivenSpeed(z);
  if (n > TARGET) return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado rápido. Hace falta una rueda con más dientes.` };
  return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado despacio. Hace falta una rueda con menos dientes.` };
}

/** Dibujo del reto. */
const M = 3;
const AX = 110;
const CY = 132;

function L35Body({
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
  const [withChain, setWithChain] = useState(false);
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const a1 = t * 1.4;
    const x1 = withChain ? 140 : 156;
    const x2 = withChain ? 326 : 156 + ((16 + 24) * 3.8) / 2;
    const a2 = withChain ? a1 * (16 / 24) : -a1 * (16 / 24);
    const phase2 = withChain ? 0 : Math.PI - Math.PI / 24;

    return (
      <>
        <PageHeading eyebrow="Explicar; diente contra diente">Dos ruedas que se empujan</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un engranaje son dos ruedas dentadas en contacto. La que recibe el motor es la conductora; la otra, la conducida.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Engranadas directamente, giran en sentidos contrarios. Con una cadena entre ellas, como en la bicicleta, giran en el mismo sentido.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rueda conductora y rueda conducida girando en sentidos contrarios">
              <TecDefs id={id} />
              <CadBackdrop id={id} title={withChain ? "TRANSMISIÓN POR CADENA · MISMO SENTIDO" : "ENGRANAJE DIRECTO · SENTIDO CONTRARIO"} />

              {beat >= 1 && (
                <ToggleChip
                  x={280}
                  y={16}
                  w={182}
                  h={22}
                  label={withChain ? "Modo: con cadena" : "Probar con cadena"}
                  ariaLabel="Alternar entre engranaje directo y transmisión por cadena"
                  active={withChain}
                  color={TPAL.accent}
                  onClick={() => setWithChain((v) => !v)}
                />
              )}

              {withChain && <ChainLoop x1={x1} y1={146} r1={(16 * 3.8) / 2} x2={x2} y2={146} r2={(24 * 3.8) / 2} color={TPAL.ink} offset={t * 42} />}

              <Gear cx={x1} cy={146} z={16} m={3.8} color={TPAL.blueprint} angle={a1} showPitch />
              <Gear cx={x2} cy={146} z={24} m={3.8} color={TPAL.accent} phase={phase2} angle={a2} showPitch />

              <Badge x={x1} y={232} text="conductora (16)" tone="blue" w={116} />
              <Badge x={x2} y={232} text="conducida (24)" tone="accent" w={116} />

              {beat >= 1 && (
                <g>
                  <Spin cx={x1} cy={146} r={42} cw color={TPAL.blueprint} />
                  <Spin cx={x2} cy={146} r={58} cw={withChain} color={TPAL.accent} below={!withChain} />
                  <Badge
                    x={240}
                    y={280}
                    text={withChain ? "con cadena → giran en el mismo sentido" : "diente con diente → sentidos contrarios"}
                    tone={withChain ? "ok" : "warn"}
                    w={276}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const a1 = t * 2.1;
    const a2 = -a1 * (10 / 30);

    return (
      <>
        <PageHeading eyebrow="Explicar; n1; z1 = n2; z2">Dientes y velocidad</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En cada vuelta, una rueda de z dientes hace pasar z dientes por el contacto. Como las dos comparten ese contacto:</p>
              <Formula tex="n_1 \cdot z_1 = n_2 \cdot z_2" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Si el piñón de 10 dientes va a 90 rpm y la rueda tiene 30 dientes: n2 = 90 · 10 ÷ 30 = 30 rpm.</p>
              <Note tone="blue">Rueda grande, giro lento; rueda pequeña, giro rápido.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piñón de 10 dientes y rueda de 30 dientes">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="RELACIÓN DIENTES · VELOCIDAD (3 : 1)" />

              <Gear cx={142} cy={156} z={10} m={4} color={TPAL.blueprint} angle={a1} showPitch />
              <Gear cx={142 + ((10 + 30) * 4) / 2} cy={156} z={30} m={4} color={TPAL.ok} phase={Math.PI - Math.PI / 30} angle={a2} showPitch />

              <Spin cx={142} cy={156} r={32} cw color={TPAL.blueprint} />
              <Spin cx={222} cy={156} r={72} cw={false} color={TPAL.ok} below />

              <Badge x={142} y={76} text="10 dientes" tone="blue" w={88} />
              <Badge x={294} y={252} text="30 dientes" tone="ok" w={88} />

              {beat >= 1 && (
                <g>
                  <Badge x={142} y={50} text="90 rpm" tone="blue" w={72} />
                  <Badge x={294} y={278} text="30 rpm" tone="ok" w={72} />
                  <Badge x={392} y={84} text="3 vueltas → 1 vuelta" tone="neutral" w={128} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkGear(state.z) : null;
  const solved = result?.ok === true;
  const n2 = drivenSpeed(state.z);
  const bx = AX + ((Z1 + state.z) * M) / 2;
  const rb = (state.z * M) / 2;
  const angle1 = t * 2.4;
  const angle2 = -angle1 * (Z1 / state.z);
  const phase2 = Math.PI - Math.PI / state.z;
  const speedColor = n2 === TARGET ? TPAL.ok : TPAL.warn;
  const gaugeFrac = Math.min(1, n2 / 180);
  const targetFrac = TARGET / 180;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el tambor</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un motor mueve un piñón de 12 dientes a 120 rpm. El tambor de una hormigonera tiene que girar a 40 rpm. Elige cuántos dientes lleva la rueda del tambor.</p>
          <p className="nb-caption">Arrastra el punto de la escala.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dientes de la rueda conducida">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRANSMISIÓN DE HORMIGONERA · META 40 rpm" />

            {/* Carcasa del motor junto al piñón */}
            <IsoBlock
              x={28}
              y={CY - 22}
              w={46}
              h={44}
              dx={5}
              dy={-4}
              frontFill={`url(#${id}-steel)`}
              topFill={TPAL.steelLight}
              sideFill={TPAL.steelDark}
              stroke={TPAL.steelStroke}
            />
            <line x1={74} y1={CY} x2={AX} y2={CY} stroke={TPAL.steelStroke} strokeWidth={4} />
            <text x={51} y={CY + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
              MOTOR
            </text>

            {/* Piñón y rueda conducida engranados en tiempo real */}
            <Gear cx={AX} cy={CY} z={Z1} m={M} color={TPAL.blueprint} angle={angle1} />
            <Gear cx={bx} cy={CY} z={state.z} m={M} color={solved ? TPAL.ok : TPAL.accent} phase={phase2} angle={angle2} />

            <Badge x={AX} y={76} text="120 rpm · z1 = 12" tone="blue" w={116} />
            <Badge
              x={q(bx)}
              y={q(Math.min(238, CY + rb + 24))}
              text={`${num(state.z)} dientes · n2 ${plainRelation(n2, 1)} rpm`}
              tone={n2 === TARGET ? "ok" : "accent"}
              w={148}
            />

            {/* Panel tacómetro derecha */}
            <rect x={296} y={48} width={162} height={190} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <text x={377} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              TACÓMETRO DEL TAMBOR
            </text>
            <rect x={358} y={78} width={38} height={114} rx={5} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={361}
              y={q(190 - gaugeFrac * 110)}
              width={32}
              height={q(gaugeFrac * 110)}
              rx={4}
              fill={n2 === TARGET ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            {/* Línea objetivo 40 rpm */}
            <line x1={342} x2={412} y1={q(190 - targetFrac * 110)} y2={q(190 - targetFrac * 110)} stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={416} y={q(190 - targetFrac * 110 + 3)} fontSize={9} fontWeight={700} fill={TPAL.ink}>
              40 rpm
            </text>
            <Badge x={377} y={218} text={`n2 ${plainRelation(n2, 1)} rpm`} tone={speedColor === TPAL.ok ? "ok" : "warn"} w={114} />

            <TechRail
              x0={148}
              y={286}
              width={220}
              min={8}
              max={48}
              step={4}
              value={state.z}
              label="dientes"
              unit=""
              color={TPAL.accent}
              onChange={(v) => setState((s) => (s.z === v ? s : { z: v, checked: false }))}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L35Engranajes() {
  const [state, setState] = useNotebookState("tec1-35", INITIAL, validate);
  const solved = state.checked && checkGear(state.z).ok;

  const pages: NotebookPage[] = [
    {
      title: "Dos ruedas que se empujan",
      beats: 2,
      tutor: {
        say: ["Los dientes de una rueda empujan a los de la otra: no patinan."],
        doubts: [{ id: "correa", label: "¿Y con una correa?", message: "Con correa o cadena las dos ruedas giran en el mismo sentido; engranadas directamente, en sentidos contrarios." }],
      },
    },
    {
      title: "Dientes y velocidad",
      beats: 2,
      tutor: {
        say: ["Por el punto de contacto pasan los mismos dientes por segundo en las dos ruedas."],
        doubts: [{ id: "rpm", label: "¿Qué es rpm?", message: "Revoluciones por minuto: vueltas completas que da la rueda en un minuto." }],
      },
    },
    {
      title: "Ajusta el tambor",
      done: solved,
      tutor: {
        say: ["Cambia los dientes de la rueda del tambor."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El tambor debe ir a la tercera parte de 120 rpm. ¿Cuántos dientes tiene que tener respecto a los 12 del piñón?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-35" title="Engranajes y transmisión del giro" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L35Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
