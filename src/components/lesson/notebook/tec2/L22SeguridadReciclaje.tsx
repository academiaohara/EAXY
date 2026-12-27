"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 9. Seguridad, reciclaje y aprovechamiento de materiales. */

export function checkSafetyBins(epiOk: boolean, glueOk: boolean, paperOk: boolean, varnishOk: boolean) {
  if (!epiOk) return { ok: false, message: "Usa siempre gafas de protección y pelo recogido al cortar, taladrar o lijar." };
  if (!glueOk) return { ok: false, message: "El envase vacío de cola va al contenedor amarillo (envases)." };
  if (!paperOk) return { ok: false, message: "El papel de los planos va al contenedor azul (papel y cartón)." };
  if (!varnishOk) return { ok: false, message: "Los restos de barniz o pilas nunca van a la basura común: van al punto limpio." };
  return { ok: true, message: "Conseguido: equipo de protección correcto y cada residuo en su contenedor adecuado." };
}

type State = { epiOk: boolean; glueOk: boolean; paperOk: boolean; varnishOk: boolean; checked: boolean };
const INITIAL: State = { epiOk: false, glueOk: false, paperOk: false, varnishOk: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    epiOk: s.epiOk === true,
    glueOk: s.glueOk === true,
    paperOk: s.paperOk === true,
    varnishOk: s.varnishOk === true,
    checked: s.checked === true,
  };
};

function SafetyRulesScene() {
  const id = useTecId();
  const rules = [
    { title: "Orden y limpieza", desc: "puesto despejado evita golpes y cortes", color: TPAL.blueprint },
    { title: "EPI", desc: "gafas, mascarilla, guantes y pelo recogido", color: TPAL.ok },
    { title: "Herramientas", desc: "buen estado y guardadas en su sitio", color: TPAL.accent },
    { title: "Accidentes", desc: "avisar enseguida al profesor o profesora", color: TPAL.warn },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Normas básicas de seguridad en el taller">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Seguridad en el taller" />
      {rules.map((r, k) => {
        const y = 48 + k * 62;
        return (
          <g key={r.title}>
            <rect x={28} y={y} width={424} height={50} rx={8} fill="#ffffff" stroke={r.color} strokeWidth={1.3} />
            <Badge x={106} y={y + 25} text={r.title} tone={k === 0 ? "blue" : k === 1 ? "ok" : k === 2 ? "accent" : "warn"} w={132} />
            <text x={188} y={y + 29} fontSize={10.5} fill={TPAL.ink}>
              {r.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CycleScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [circular, setCircular] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo lineal frente a ciclo con reciclaje de materiales">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ciclo del material" />

      {[
        { x: 42, lbl: "Extracción", color: TPAL.copperMid },
        { x: 152, lbl: "Fabricación", color: TPAL.blueprint },
        { x: 262, lbl: "Uso", color: TPAL.accent },
        { x: 372, lbl: circular ? "Reciclaje" : "Vertedero", color: circular ? TPAL.ok : TPAL.warn },
      ].map((s) => (
        <g key={s.lbl}>
          <rect x={s.x} y={108} width={86} height={52} rx={8} fill="#ffffff" stroke={s.color} strokeWidth={1.8} />
          <text x={s.x + 43} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={s.color}>
            {s.lbl}
          </text>
        </g>
      ))}

      {circular && (
        <g>
          <path d="M415,160 v46 H85 v-42" fill="none" stroke={TPAL.ok} strokeWidth={2.2} strokeDasharray="6 3" />
          <Badge x={240} y={206} text="vuelve como materia prima ↺" tone="ok" w={212} />
        </g>
      )}
      {!circular && <Badge x={240} y={206} text="economía lineal → genera residuo" tone="warn" w={232} />}

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={260}
          w={200}
          h={28}
          label="Activar reciclaje"
          active={circular}
          color={TPAL.ok}
          ariaLabel="Activar reciclaje"
          onClick={() => setCircular((v) => !v)}
        />
      )}
    </svg>
  );
}

function WasteMathScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo del porcentaje de desperdicio en un tablero">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Aprovechamiento de material" />

      <rect x={44} y={76} width={392} height={116} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <rect x={68} y={108} width={275} height={42} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.5} />
      <text x={205} y={133} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        aprovechado: 2,4 m² (80 %)
      </text>
      <rect x={343} y={108} width={69} height={42} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
      <text x={377} y={133} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        20 %
      </text>

      <Badge x={240} y={242} text="0,6 m² desperdiciados / 3 m² = 20 %" tone="blue" w={278} />
    </svg>
  );
}

function SafetyChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const okCount = [state.epiOk, state.glueOk, state.paperOk, state.varnishOk].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: seguridad y reciclaje de residuos del taller">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Taller seguro y residuos" />

      <Badge x={392} y={25} text={`${okCount} / 4 correctos`} tone={solved ? "ok" : okCount === 4 ? "blue" : "warn"} w={116} />

      <rect x={28} y={48} width={424} height={156} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />

      {[
        { x: 42, lbl: "EPI", dest: state.epiOk ? "gafas + pelo" : "sin gafas", ok: state.epiOk },
        { x: 146, lbl: "Cola vacía", dest: state.glueOk ? "amarillo" : "basura", ok: state.glueOk },
        { x: 250, lbl: "Planos", dest: state.paperOk ? "azul" : "basura", ok: state.paperOk },
        { x: 354, lbl: "Barniz", dest: state.varnishOk ? "punto limpio" : "basura", ok: state.varnishOk },
      ].map((c) => (
        <g key={c.lbl}>
          <rect x={c.x} y={76} width={92} height={96} rx={8} fill={c.ok ? TPAL.okSoft : TPAL.warnSoft} stroke={c.ok ? TPAL.ok : TPAL.warn} strokeWidth={1.6} />
          <text x={c.x + 46} y={106} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
            {c.lbl}
          </text>
          <text x={c.x + 46} y={132} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={c.ok ? TPAL.ok : TPAL.warn}>
            {c.dest}
          </text>
          <text x={c.x + 46} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.ok ? TPAL.ok : TPAL.warn}>
            {c.ok ? "✓" : "✗"}
          </text>
        </g>
      ))}

      {/* 4 botones 2×2 */}
      <SvgButton x={28} y={224} w={204} h={30} label={`EPI: ${state.epiOk ? "gafas y pelo" : "sin gafas"}`} aria={`EPI: ${state.epiOk ? "gafas y pelo" : "sin gafas"}`} onPress={() => onSet({ epiOk: !state.epiOk })} color={state.epiOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={224} w={204} h={30} label={`cola: ${state.glueOk ? "amarillo" : "basura"}`} aria={`cola: ${state.glueOk ? "amarillo" : "basura"}`} onPress={() => onSet({ glueOk: !state.glueOk })} color={state.glueOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={28} y={266} w={204} h={30} label={`planos: ${state.paperOk ? "azul" : "basura"}`} aria={`planos: ${state.paperOk ? "azul" : "basura"}`} onPress={() => onSet({ paperOk: !state.paperOk })} color={state.paperOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={266} w={204} h={30} label={`barniz: ${state.varnishOk ? "punto limpio" : "basura"}`} aria={`barniz: ${state.varnishOk ? "punto limpio" : "basura"}`} onPress={() => onSet({ varnishOk: !state.varnishOk })} color={state.varnishOk ? TPAL.ok : TPAL.warn} />
    </svg>
  );
}

export default function L22SeguridadReciclaje() {
  const [state, setState] = useNotebookState("tec2-22", INITIAL, validate);
  const result = state.checked ? checkSafetyBins(state.epiOk, state.glueOk, state.paperOk, state.varnishOk) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Normas de seguridad",
      beats: 1,
      tutor: {
        say: ["El orden y las gafas de protección son obligatorios incluso con herramientas manuales."],
        doubts: [{ id: "gafas", label: "¿Cuándo quitarse las gafas?", message: "Solo cuando nadie a tu alrededor esté cortando, taladrando o lijando." }],
      },
    },
    {
      title: "El ciclo del material",
      beats: 2,
      tutor: {
        say: ["Separar y reciclar convierte los residuos en nuevas materias primas."],
        doubts: [{ id: "peligro", label: "¿Por qué barniz al punto limpio?", message: "Porque contiene disolventes contaminantes que no deben mezclarse con la basura común." }],
      },
    },
    {
      title: "Aprovechar los retales",
      beats: 1,
      tutor: {
        say: ["Un buen despiece reduce el desperdicio y ahorra material y dinero."],
        doubts: [{ id: "retal", label: "¿Qué hago con recortes útiles?", message: "Guardarlos clasificados para piezas pequeñas o prototipos." }],
      },
    },
    {
      title: "Asegura el taller y separa residuos",
      done: solved,
      tutor: {
        say: ["Activa la protección adecuada y lleva cada residuo a su contenedor correcto."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Gafas y pelo recogido; cola al amarillo; planos al azul; barniz al punto limpio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-22" title="Seguridad, reciclaje y aprovechamiento de materiales" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; prevenir accidentes">Normas de seguridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un taller seguro empieza por el orden, el equipo de protección individual (EPI) y respetar las máquinas.</p>
                </div>
                <div>
                  <SafetyRulesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cerrar el ciclo">El ciclo del material</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una economía lineal los materiales terminan en vertedero; reciclar cierra el ciclo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Activar reciclaje» para ver cómo vuelve el material al inicio.</p>
                  </Reveal>
                </div>
                <div>
                  <CycleScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; menos residuos">Aprovechar los retales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Optimizar el despiece, reutilizar retales y reparar antes de tirar reduce el porcentaje de desperdicio.</p>
                  <Note tone="blue">Si de 3 m² aprovechas 2,4 m², desperdicias un 20 %.</Note>
                </div>
                <div>
                  <WasteMathScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Asegura el taller y separa residuos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Prepara el puesto de trabajo con la protección obligatoria y clasifica cada residuo del taller en su destino correcto.</p>
                <p className="nb-caption">Pulsa los cuatro botones para corregirlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SafetyChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
