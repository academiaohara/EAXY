"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Fuse, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 8. Simulación y seguridad eléctrica. */

export const PIA_OPTS = [6, 16, 32] as const;

export function checkSafetyPanel(piaIdx: number, rcdOn: boolean, powerOff: boolean, dryInsulated: boolean) {
  const pia = PIA_OPTS[piaIdx];
  if (pia < 10) {
    return { ok: false, message: `El aparato consume 2300 W / 230 V = 10 A: un PIA de ${pia} A saltaría nada más encenderlo.` };
  }
  if (pia > 20) {
    return { ok: false, message: `Un PIA de ${pia} A es excesivo para una línea de 10 A: no protegería el cable frente a sobrecargas. Elige 16 A.` };
  }
  if (!rcdOn) {
    return { ok: false, message: "Falta el interruptor diferencial (30 mA) para proteger a las personas frente a fugas a tierra." };
  }
  if (!powerOff) {
    return { ok: false, message: "Desconecta siempre la alimentación antes de abrir, revisar o modificar el circuito." };
  }
  if (!dryInsulated) {
    return { ok: false, message: "Trabaja siempre con manos secas y cables con aislamiento intacto." };
  }
  return { ok: true, message: "Conseguido: PIA de 16 A para línea de 10 A, diferencial 30 mA activo y manipulación segura sin tensión." };
}

type State = { piaIdx: number; rcdOn: boolean; powerOff: boolean; dryInsulated: boolean; checked: boolean };
const INITIAL: State = { piaIdx: 0, rcdOn: false, powerOff: false, dryInsulated: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    piaIdx: inIdx(s.piaIdx, PIA_OPTS.length) ? (s.piaIdx as number) : INITIAL.piaIdx,
    rcdOn: s.rcdOn === true,
    powerOff: s.powerOff === true,
    dryInsulated: s.dryInsulated === true,
    checked: s.checked === true,
  };
};

function SimulationWorkflowScene() {
  const id = useTecId();
  const steps = [
    { n: "1", title: "Dibujar esquema", desc: "Símbolos y valores de V y R" },
    { n: "2", title: "Simular", desc: "Comprobar I, V y potencias sin quemar nada" },
    { n: "3", title: "Verificar límites", desc: "Confirmar que ningún componente se sobrecarga" },
    { n: "4", title: "Montar en taller", desc: "Con alimentación apagada hasta revisar todo" },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo de trabajo desde la simulación hasta el montaje seguro">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Simular antes de montar" />

      {steps.map((st, idx) => {
        const y = 50 + idx * 62;
        return (
          <g key={st.n}>
            <rect x={28} y={y} width={424} height={50} rx={8} fill="#ffffff" stroke={idx === 3 ? TPAL.ok : TPAL.blueprint} strokeWidth={1.3} />
            <Badge x={64} y={y + 25} text={st.n} tone={idx === 3 ? "ok" : "blue"} w={42} />
            <text x={102} y={y + 21} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              {st.title}
            </text>
            <text x={102} y={y + 39} fontSize={10} fill={TPAL.muted}>
              {st.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FaultDiagnosisScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [fault, setFault] = useState<0 | 1 | 2>(0);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagnóstico interactivo de circuito normal, circuito abierto y cortocircuito">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Diagnóstico de averías" />
      <Badge x={386} y={25} text={fault === 0 ? "Normal" : fault === 1 ? "Abierto (I = 0)" : "Cortocircuito"} tone={fault === 0 ? "ok" : "warn"} w={128} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={fault === 0 ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <CurrentFlow
        points={[
          [94, 118],
          [94, 86],
          [356, 86],
          [356, 192],
          [94, 192],
          [94, 152],
        ]}
        active={fault === 0}
        short={fault === 2}
        phase={0.5}
      />
      {fault === 2 && <CurrentFlow points={[[226, 86], [226, 192]]} active short phase={0.5} />}
      <TechBattery x={94} y={136} label="12 V" />
      <Fuse x={162} y={86} blown={fault === 2} hot={fault === 2} />
      <TechLamp x={356} y={136} glow={fault === 0 ? 0.8 : 0} blown={fault === 1} label="L1" />

      <text x={240} y={220} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={fault === 0 ? TPAL.ok : TPAL.warn}>
        {fault === 0
          ? "Circuito cerrado con carga: corriente normal y fusible intacto"
          : fault === 1
            ? "Circuito abierto: bombilla rota o cable suelto → I = 0 A"
            : "Cortocircuito: puente sin resistencia → corriente enorme → fusible fundido"}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="Normal" active={fault === 0} color={TPAL.ok} ariaLabel="Estado circuito normal" onClick={() => setFault(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="Abierto" active={fault === 1} color={TPAL.blueprint} ariaLabel="Estado circuito abierto" onClick={() => setFault(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="Cortocircuito" active={fault === 2} color={TPAL.warn} ariaLabel="Estado cortocircuito" onClick={() => setFault(2)} />
        </g>
      )}
    </svg>
  );
}

function ProtectionsScene() {
  const id = useTecId();
  const list = [
    { name: "PIA (magnetotérmico)", role: "Corta por sobrecarga o cortocircuito (protege cables)", tone: "blue" as const },
    { name: "Diferencial (30 mA)", role: "Detecta fugas a tierra y protege a las personas", tone: "ok" as const },
    { name: "Toma de tierra", role: "Desvía corrientes de fallo desde carcasas metálicas", tone: "warn" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Protecciones del cuadro eléctrico de una vivienda">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Protecciones eléctricas" />

      {list.map((p, idx) => {
        const y = 54 + idx * 80;
        return (
          <g key={p.name}>
            <rect x={26} y={y} width={428} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={112} y={y + 32} text={p.name} tone={p.tone} w={152} />
            <text x={200} y={y + 36} fontSize={10.5} fill={TPAL.ink}>
              {p.role}
            </text>
          </g>
        );
      })}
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
  const pia = PIA_OPTS[state.piaIdx];
  const piaOk = pia === 16;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar protecciones y normas de seguridad para una línea de 2300 W a 230 V">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cuadro seguro · 2300 W / 230 V" />
      <Badge x={392} y={25} text="Carga: I = 10 A" tone="blue" w={118} />

      <rect x={24} y={48} width={432} height={140} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={piaOk ? TPAL.ok : TPAL.warn}>
        {`1. PIA seleccionado: ${pia} A ${piaOk ? "(protege línea de 10 A) ✓" : pia < 10 ? "(salta al encender) ✗" : "(excesivo) ✗"}`}
      </text>
      <text x={42} y={106} fontSize={11} fontWeight={700} fill={state.rcdOn ? TPAL.ok : TPAL.warn}>
        {`2. Diferencial 30 mA: ${state.rcdOn ? "Instalado y activo ✓" : "Desactivado ✗"}`}
      </text>
      <text x={42} y={136} fontSize={11} fontWeight={700} fill={state.powerOff ? TPAL.ok : TPAL.warn}>
        {`3. Antes de manipular: ${state.powerOff ? "Alimentación cortada ✓" : "Con tensión ✗"}`}
      </text>
      <text x={42} y={166} fontSize={11} fontWeight={700} fill={state.dryInsulated ? TPAL.ok : TPAL.warn}>
        {`4. Entorno taller: ${state.dryInsulated ? "Manos secas y cables aislados ✓" : "Riesgo de humedad/cobre visto ✗"}`}
      </text>

      <SvgButton
        x={28}
        y={204}
        w={202}
        h={32}
        label={`PIA: ${pia} A`}
        aria={`Cambiar magnetotérmico PIA, actual ${pia} amperios`}
        onPress={() => onSet({ piaIdx: (state.piaIdx + 1) % PIA_OPTS.length })}
        color={piaOk ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={204}
        w={202}
        h={32}
        label={state.rcdOn ? "diferencial: sí" : "diferencial: no"}
        aria="Activar o desactivar interruptor diferencial"
        onPress={() => onSet({ rcdOn: !state.rcdOn })}
        color={state.rcdOn ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={28}
        y={248}
        w={202}
        h={32}
        label={state.powerOff ? "tensión: cortada" : "tensión: activa"}
        aria="Cortar o mantener tensión antes de manipular"
        onPress={() => onSet({ powerOff: !state.powerOff })}
        color={state.powerOff ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={248}
        w={202}
        h={32}
        label={state.dryInsulated ? "entorno: seco/aislado" : "entorno: sin revisar"}
        aria="Verificar manos secas y cables aislados"
        onPress={() => onSet({ dryInsulated: !state.dryInsulated })}
        color={state.dryInsulated ? TPAL.ok : TPAL.blueprint}
      />
    </svg>
  );
}

export default function L38SeguridadElectrica() {
  const [state, setState] = useNotebookState("tec2-38", INITIAL, validate);
  const result = state.checked ? checkSafetyPanel(state.piaIdx, state.rcdOn, state.powerOff, state.dryInsulated) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Simular antes de montar",
      beats: 1,
      tutor: {
        say: ["Simular un circuito en ordenador detecta errores de diseño y sobrecargas sin poner en riesgo componentes ni personas."],
        doubts: [{ id: "sim", label: "¿La simulación sustituye al taller?", message: "No: prepara el montaje real para llegar con el esquema ya comprobado." }],
      },
    },
    {
      title: "Diagnóstico de fallos",
      beats: 2,
      tutor: {
        say: ["Un circuito abierto corta la corriente a cero; un cortocircuito la dispara y funde el fusible."],
        doubts: [{ id: "fus", label: "¿Para qué sirve el fusible?", message: "Es un eslabón débil calibrado que se funde antes de que ardan los cables." }],
      },
    },
    {
      title: "Protecciones en vivienda",
      beats: 1,
      tutor: {
        say: ["El magnetotérmico protege los cables y el diferencial protege a las personas ante descargas."],
        doubts: [{ id: "tierra", label: "¿Qué hace el cable amarillo-verde?", message: "Es la toma de tierra: deriva las fugas de corriente hacia el suelo para que salte el diferencial." }],
      },
    },
    {
      title: "Asegura la línea de 2300 W",
      done: solved,
      tutor: {
        say: ["Calcula I = 2300 / 230 = 10 A y configura las cuatro medidas de protección y taller."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Elige PIA de 16 A, activa el diferencial, corta la tensión y verifica entorno seco/aislado." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-38" title="Simulación y seguridad eléctrica" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; diseño seguro">Simular antes de montar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Probar el circuito primero en un simulador ahorra tiempo, evita quemar piezas y permite medir corrientes sin peligro.</p>
                  <Note tone="blue">Revisa siempre polaridad y límites de corriente antes de conectar la alimentación.</Note>
                </div>
                <div>
                  <SimulationWorkflowScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; localizar averías">Diagnóstico de fallos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Distinguir entre circuito abierto y cortocircuito es esencial para reparar fallos con seguridad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alterna entre estado normal, abierto y cortocircuito y observa el fusible y la lámpara.</p>
                  </Reveal>
                </div>
                <div>
                  <FaultDiagnosisScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuadro general">Protecciones en vivienda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El cuadro eléctrico combina varias protecciones complementarias para personas e instalaciones.</p>
                </div>
                <div>
                  <ProtectionsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Asegura la línea de 2300 W</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una línea doméstica a 230 V alimenta una carga de 2300 W (I = 10 A). Configura el cuadro y el protocolo seguro de taller.</p>
                <div className="nb-controls" data-notebook-interactive="true">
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
