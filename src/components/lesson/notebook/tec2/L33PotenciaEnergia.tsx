"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 3. Potencia y energía eléctrica. */

export const PRICE_EUR_KWH = 0.15;
export const LAMP_OPTS = [
  { label: "Incandescente 60 W", watts: 60, efficient: false },
  { label: "LED 10 W", watts: 10, efficient: true },
] as const;
export const HEATER_HOURS = [1, 2, 4] as const; // calefactor de 1000 W = 1 kW

export const dailyEnergyKwh = (lampIdx: number, hoursIdx: number, lampsOn: boolean) => {
  const lampKwh = lampsOn ? (LAMP_OPTS[lampIdx].watts * 5 * 4) / 1000 : 0; // 5 puntos de luz, 4 h
  const heatKwh = 1.0 * HEATER_HOURS[hoursIdx]; // calefactor 1 kW
  return Math.round((lampKwh + heatKwh) * 100) / 100;
};

export const dailyCostEur = (lampIdx: number, hoursIdx: number, lampsOn: boolean) =>
  Math.round(dailyEnergyKwh(lampIdx, hoursIdx, lampsOn) * PRICE_EUR_KWH * 100) / 100;

export function checkHomeEnergy(lampIdx: number, hoursIdx: number, lampsOn: boolean) {
  const e = dailyEnergyKwh(lampIdx, hoursIdx, lampsOn);
  const cost = dailyCostEur(lampIdx, hoursIdx, lampsOn);
  if (!lampsOn) return { ok: false, message: "Necesitas iluminación activa en la vivienda: enciende los 5 puntos de luz." };
  if (!LAMP_OPTS[lampIdx].efficient) return { ok: false, message: "Con bombillas de 60 W desperdicias calor: cámbialas a LED 10 W." };
  if (e > 3 || cost > 0.45) {
    return { ok: false, message: `Consumes ${num(e)} kWh (${num(cost)} €): reduce las horas del calefactor para no pasar de 3 kWh y 0,45 €.` };
  }
  return { ok: true, message: `Conseguido: iluminación LED activa, E = ${num(e)} kWh y coste diario de ${num(cost)} € (≤ 0,45 €).` };
}

type State = { lampIdx: number; hoursIdx: number; lampsOn: boolean; checked: boolean };
const INITIAL: State = { lampIdx: 0, hoursIdx: 2, lampsOn: true, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    lampIdx: inIdx(s.lampIdx, LAMP_OPTS.length) ? (s.lampIdx as number) : INITIAL.lampIdx,
    hoursIdx: inIdx(s.hoursIdx, HEATER_HOURS.length) ? (s.hoursIdx as number) : INITIAL.hoursIdx,
    lampsOn: typeof s.lampsOn === "boolean" ? s.lampsOn : INITIAL.lampsOn,
    checked: s.checked === true,
  };
};

function PowerBarsScene() {
  const id = useTecId();
  const items = [
    { name: "Bombilla LED", p: 10, w: 18, color: TPAL.ok },
    { name: "Televisor", p: 120, w: 68, color: TPAL.blueprint },
    { name: "Microondas", p: 900, w: 170, color: TPAL.accent },
    { name: "Calefactor", p: 2000, w: 252, color: TPAL.warn },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de potencia eléctrica en aparatos domésticos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Potencia eléctrica · P = V · I" />

      <rect x={24} y={50} width={432} height={232} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {items.map((it, idx) => {
        const y = 76 + idx * 46;
        return (
          <g key={it.name}>
            <text x={40} y={y + 16} fontSize={11} fontWeight={700} fill={TPAL.ink}>
              {it.name}
            </text>
            <rect x={144} y={y} width={it.w} height={22} rx={4} fill={it.color} fillOpacity={0.85} />
            <text x={152 + it.w} y={y + 15} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
              {`${it.p} W`}
            </text>
          </g>
        );
      })}
      <text x={240} y={266} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        1 kW = 1000 W · Cuanta más potencia, más energía consume por hora
      </text>
    </svg>
  );
}

function EnergyCostScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [led, setLed] = useState(false);
  const w = led ? 10 : 100;
  const kwh = (w * 5 * 30) / 1000; // 5 h/día × 30 días
  const cost = Math.round(kwh * PRICE_EUR_KWH * 100) / 100;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación interactiva de energía en kWh y coste mensual entre LED y halógena">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Energía · E = P · t (kWh)" />
      <Badge x={392} y={25} text={`${num(cost)} €/mes`} tone={led ? "ok" : "warn"} w={116} />

      <rect x={28} y={50} width={424} height={186} rx={8} fill="#ffffff" stroke={led ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={240} y={84} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
        {led ? "Bombilla LED de 10 W (0,01 kW)" : "Bombilla halógena de 100 W (0,1 kW)"}
      </text>
      <text x={240} y={118} textAnchor="middle" fontSize={12} fill={TPAL.blueprintDark}>
        {`Uso: 5 h/día × 30 días = 150 h al mes`}
      </text>
      <Badge x={144} y={164} text={`E = ${num(kwh)} kWh`} tone={led ? "ok" : "warn"} w={156} />
      <Badge x={336} y={164} text={`Coste = ${num(cost)} €`} tone={led ? "ok" : "warn"} w={156} />
      <text x={240} y={214} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        {led ? "Ahorro del 90 % dando la misma luz" : "El 90 % de la energía se pierde en calor"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={116}
          y={256}
          w={248}
          h={28}
          label={led ? "Volver a halógena 100 W" : "Cambiar a LED 10 W"}
          active={led}
          color={TPAL.ok}
          ariaLabel="Cambiar entre bombilla halógena y LED"
          onClick={() => setLed((v) => !v)}
        />
      )}
    </svg>
  );
}

function LabelAndIcpScene() {
  const id = useTecId();
  const classes = [
    { g: "A", w: 72, col: "#15803d" },
    { g: "B", w: 94, col: "#22c55e" },
    { g: "C", w: 116, col: "#84cc16" },
    { g: "D", w: 138, col: "#eab308" },
    { g: "E", w: 160, col: "#f97316" },
    { g: "F", w: 182, col: "#ef4444" },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Etiqueta energética A-F y límite de potencia contratada">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Etiqueta energética y potencia" />

      <rect x={24} y={52} width={224} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={136} y={76} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
        ETIQUETA DE EFICIENCIA
      </text>
      {classes.map((c, k) => {
        const y = 90 + k * 28;
        return (
          <g key={c.g}>
            <rect x={38} y={y} width={c.w} height={20} rx={3} fill={c.col} />
            <text x={48} y={y + 14} fontSize={11} fontWeight={700} fill="#ffffff">
              {c.g}
            </text>
          </g>
        );
      })}

      <rect x={260} y={52} width={196} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={358} y={78} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
        POTENCIA CONTRATADA
      </text>
      <text x={358} y={118} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
        Ej: 3,45 kW máx.
      </text>
      <text x={358} y={152} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Horno (2,2 kW) +
      </text>
      <text x={358} y={172} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Lavadora (2,0 kW)
      </text>
      <Badge x={358} y={214} text="4,2 kW → ¡Salta ICP!" tone="warn" w={164} />
    </svg>
  );
}

function EnergyChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const lamp = LAMP_OPTS[state.lampIdx];
  const hours = HEATER_HOURS[state.hoursIdx];
  const e = dailyEnergyKwh(state.lampIdx, state.hoursIdx, state.lampsOn);
  const cost = dailyCostEur(state.lampIdx, state.hoursIdx, state.lampsOn);
  const budgetOk = e <= 3 && cost <= 0.45;
  const barW = q(Math.min(180, (e / 5.5) * 180));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar iluminación LED y horas de calefactor para no superar 0,45 euros diarios">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Consumo diario · 0,15 €/kWh" />
      <Badge x={306} y={25} text={`${num(e)} kWh`} tone={e <= 3 ? "ok" : "warn"} w={86} />
      <Badge x={406} y={25} text={`${num(cost)} €`} tone={cost <= 0.45 ? "ok" : "warn"} w={86} />

      {/* Panel izquierdo: receptores */}
      <rect x={24} y={48} width={224} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={38} y={72} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        CARGAS ACTIVAS (1 DÍA)
      </text>
      <text x={38} y={102} fontSize={11} fontWeight={700} fill={state.lampsOn ? (lamp.efficient ? TPAL.ok : TPAL.warn) : TPAL.muted}>
        {`5 luces (4 h): ${state.lampsOn ? lamp.label : "Apagadas"}`}
      </text>
      <text x={38} y={124} fontSize={10} fill={TPAL.muted}>
        {`Consumo luz: ${num(state.lampsOn ? (lamp.watts * 20) / 1000 : 0)} kWh`}
      </text>
      <text x={38} y={162} fontSize={11} fontWeight={700} fill={hours <= 2 ? TPAL.ok : TPAL.warn}>
        {`Calefactor 1 kW: ${hours} h/día`}
      </text>
      <text x={38} y={184} fontSize={10} fill={TPAL.muted}>
        {`Consumo calor: ${num(hours)} kWh`}
      </text>

      {/* Panel derecho: contador */}
      <rect x={260} y={48} width={196} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={274} y={72} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        FACTURA DIARIA
      </text>
      <rect x={274} y={96} width={168} height={18} rx={4} fill={TPAL.steelLight} />
      <rect x={274} y={96} width={Math.min(168, barW)} height={18} rx={4} fill={budgetOk ? TPAL.ok : TPAL.warn} />
      <line x1={q(274 + (3 / 5.5) * 168)} y1={90} x2={q(274 + (3 / 5.5) * 168)} y2={120} stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="3 2" />
      <text x={358} y={148} textAnchor="middle" fontSize={16} fontWeight={700} fill={budgetOk ? TPAL.ok : TPAL.warn}>
        {`${num(cost)} € / día`}
      </text>
      <text x={358} y={174} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        {`Total: ${num(e)} kWh`}
      </text>
      <text x={358} y={198} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        límite: ≤ 3 kWh y ≤ 0,45 €
      </text>

      <SvgButton
        x={24}
        y={234}
        w={136}
        h={30}
        label={state.lampsOn ? "luces: sí" : "luces: no"}
        aria="Encender o apagar las luces"
        onPress={() => onSet({ lampsOn: !state.lampsOn })}
        color={state.lampsOn ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={234}
        w={136}
        h={30}
        label={lamp.efficient ? "tipo: LED 10 W" : "tipo: 60 W"}
        aria={`Cambiar tipo de bombilla, actual ${lamp.label}`}
        onPress={() => onSet({ lampIdx: (state.lampIdx + 1) % LAMP_OPTS.length })}
        color={lamp.efficient ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={234}
        w={136}
        h={30}
        label={`calefactor: ${hours} h`}
        aria={`Cambiar horas de calefactor, actual ${hours} horas`}
        onPress={() => onSet({ hoursIdx: (state.hoursIdx + 1) % HEATER_HOURS.length })}
        color={hours <= 2 ? TPAL.ok : TPAL.blueprint}
      />

      <Badge x={240} y={290} text="Objetivo: luces LED encendidas, E ≤ 3 kWh y coste ≤ 0,45 €" tone="blue" w={366} />
    </svg>
  );
}

export default function L33PotenciaEnergia() {
  const [state, setState] = useNotebookState("tec2-33", INITIAL, validate);
  const result = state.checked ? checkHomeEnergy(state.lampIdx, state.hoursIdx, state.lampsOn) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Potencia eléctrica",
      beats: 1,
      tutor: {
        say: ["La potencia indica cuánta energía transforma un aparato por segundo: P = V · I (en vatios, W)."],
        doubts: [{ id: "kw", label: "¿Cuántos vatios son 1 kW?", message: "1 kW = 1000 W." }],
      },
    },
    {
      title: "Energía y factura eléctrica",
      beats: 2,
      tutor: {
        say: ["La factura cobra energía (kWh), no potencia: E = P (kW) · t (h)."],
        doubts: [{ id: "coste", label: "¿Cómo se calcula el coste?", message: "Multiplica los kWh consumidos por el precio del kWh." }],
      },
    },
    {
      title: "Etiqueta energética y potencia contratada",
      beats: 1,
      tutor: {
        say: ["La clase A consume mucho menos que la F. Si conectas demasiada potencia a la vez, salta el limitador (ICP)."],
        doubts: [{ id: "icp", label: "¿Por qué salta la luz al poner horno y lavadora?", message: "Porque la suma de sus potencias supera la potencia contratada." }],
      },
    },
    {
      title: "Optimiza el consumo diario",
      done: solved,
      tutor: {
        say: ["Mantén las luces encendidas cambiando a LED y ajusta las horas de calefactor para no superar 0,45 €."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pon bombillas LED 10 W (0,2 kWh) y deja el calefactor en 1 h o 2 h." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-33" title="Potencia y energía eléctrica" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = V · I">Potencia eléctrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los aparatos que producen calor (calefactores, hornos) necesitan mucha más potencia que los de iluminación LED.</p>
                </div>
                <div>
                  <PowerBarsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = P · t">Energía y factura eléctrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para calcular la factura pasamos la potencia a kilovatios (kW) y multiplicamos por las horas de uso.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia la bombilla halógena por una LED y compara el consumo mensual en kWh y euros.</p>
                  </Reveal>
                </div>
                <div>
                  <EnergyCostScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; eficiencia en casa">Etiqueta energética y potencia contratada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Elegir aparatos de clase A y evitar encender varios receptores potentes a la vez ahorra energía y evita cortes.</p>
                </div>
                <div>
                  <LabelAndIcpScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Optimiza el consumo diario</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura el cuadro doméstico para mantener la iluminación encendida sin pasar de 3 kWh ni de 0,45 € al día.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <EnergyChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
