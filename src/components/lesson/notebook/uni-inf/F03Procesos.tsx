"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";
import { Aparato, Bloque, Bus, Marco, tinte } from "./hardware";
import { Persona } from "./sistema";
import { LEVEL_6, PROCESOS_3, SOLUCION_3, checkR3, reparto } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 3. Procesos y planificación de la CPU. */

type State = { t: number[]; checked: boolean };
const N = SOLUCION_3.length;
const INITIAL: State = { t: Array<number>(N).fill(-1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.t) && s.t.length === N && s.t.every((v) => Number.isInteger(v) && v >= -1 && v < PROCESOS_3.length) ? { t: s.t, checked: s.checked === true } : INITIAL;
};

const COLOR = [CAL.f, CAL.g, CAL.p];

function ProcesoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un programa guardado en el disco se convierte en proceso al ejecutarse; puede haber varios del mismo programa">
      <Marco x={14} y={14} w={160} h={292} n="Disco" color={CAL.ok} size={20}>
        <Aparato t="hdd" x={94} y={92} s={1.6} />
        <Bloque x={28} y={154} w={132} h={56} n="navegador" color={CAL.ok} size={19} />
        <T x={94} y={250} size={20} bold color={CAL.ok}>programa</T>
        <T x={94} y={276} size={18} color={CAL.muted}>guardado; parado</T>
      </Marco>
      <Bus x1={182} y1={182} x2={234} y2={182} g={14} color={CAL.f} />
      <T x={208} y={156} size={18} bold color={CAL.f}>abrir</T>
      <Marco x={242} y={14} w={224} h={292} n="RAM y CPU" color={CAL.f} size={20}>
        <Bloque x={262} y={54} w={184} h={52} n="navegador (1)" size={19} />
        {beat >= 1 && (
          <>
            <Bloque x={262} y={118} w={184} h={52} n="navegador (2)" size={19} />
            <Bloque x={262} y={182} w={184} h={52} n="reproductor" size={19} color={CAL.g} />
          </>
        )}
        <T x={354} y={262} size={20} bold color={CAL.f}>{beat >= 1 ? "procesos" : "proceso"}</T>
        <T x={354} y={287} size={18} color={CAL.muted}>en ejecución</T>
      </Marco>
    </Hoja>
  );
}

/** Tres procesos que necesitan más turnos de los que caben: la CPU salta de uno a otro. */
const TURNOS = reparto([4, 4, 4]).slice(0, 9);

function QuantumFigure({ beat }: { beat: number }) {
  const vistos = beat === 0 ? 3 : 9;
  const X = (k: number) => 66 + k * 44;
  return (
    <Hoja label="Una CPU repartida por turnos entre tres procesos">
      {["A", "B", "C"].map((n, p) => (
        <g key={n}>
          <T x={36} y={62 + p * 62} size={24} bold color={COLOR[p]}>{n}</T>
          <line x1={62} y1={76 + p * 62} x2={466} y2={76 + p * 62} stroke="#cbd5e1" strokeWidth={1.4} />
        </g>
      ))}
      {TURNOS.slice(0, vistos).map((p, k) => <rect key={k} x={X(k)} y={36 + p * 62} width={44} height={38} rx={4} fill={COLOR[p]} />)}
      <path d="M 62 222 H 466 m -9 -6 l 9 6 l -9 6" fill="none" stroke={CAL.axis} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <T x={440} y={248} size={18} color={CAL.muted}>tiempo</T>
      <path d={`M ${X(0)} 232 v 8 h 44 v -8`} fill="none" stroke={CAL.bad} strokeWidth={2} />
      <T x={X(0) + 22} y={262} size={19} bold color={CAL.bad}>quantum</T>
      {beat >= 1 && <T x={266} y={300} size={20} bold color={CAL.f}>en cada instante, uno solo</T>}
    </Hoja>
  );
}

function UsuariosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Monousuario y multitarea son dos cosas distintas">
      <Marco x={14} y={12} w={452} h={138} n="Monousuario y multitarea" color={CAL.f} size={20}>
        <Persona x={74} y={74} n="Ana" color={CAL.f} />
        {["música", "editor", "correo"].map((n, k) => <Bloque key={n} x={142 + k * 106} y={64} w={94} h={52} n={n} size={19} color={COLOR[k]} />)}
      </Marco>
      {beat >= 1 && (
        <Marco x={14} y={166} w={452} h={140} n="Multiusuario y multitarea" color={CAL.ok} size={20}>
          <Persona x={62} y={230} n="Ana" color={CAL.f} />
          <Bloque x={104} y={220} w={118} h={50} n="editor" size={19} />
          <Persona x={284} y={230} n="Luis" color={CAL.p} />
          <Bloque x={328} y={220} w={118} h={50} n="correo" size={19} color={CAL.p} />
        </Marco>
      )}
    </Hoja>
  );
}

export default function F03Procesos() {
  const [state, setState] = useNotebookState("inf6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.t) : null;
  const X = (k: number) => 92 + k * 62;
  const Y = (p: number) => 62 + p * 72;
  return (
    <Leccion
      id="inf6-03"
      title="Procesos y planificación de la CPU"
      level={LEVEL_6}
      dudas={F03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un proceso es un programa en marcha",
          eyebrow: "programa y proceso",
          figura: (beat) => <ProcesoFigure beat={beat} />,
          textos: [
            <p key="a">El programa está guardado en el disco. Un <strong>proceso</strong> es un programa en ejecución en un instante dado.</p>,
            <p key="b">Del mismo programa puede haber varios procesos a la vez. Y lo normal es tener muchos más procesos que CPU.</p>,
          ],
        },
        {
          titulo: "La CPU se reparte por turnos",
          eyebrow: "planificación de la CPU",
          figura: (beat) => <QuantumFigure beat={beat} />,
          textos: [
            <p key="a">El S.O. deja la CPU a cada proceso durante un tiempo muy corto, el <strong>quantum</strong>, y pasa al siguiente. Decidir a quién le toca es la <strong>planificación de la CPU</strong>.</p>,
            <div key="b">
              <p>Los turnos duran milésimas de segundo. Por eso parece que todo se ejecuta a la vez, aunque haya una sola CPU.</p>
              <Note>El número de núcleos no limita cuántos programas puedes abrir: solo cuántos avanzan en el mismo instante.</Note>
            </div>,
          ],
        },
        {
          titulo: "Multitarea no es multiusuario",
          eyebrow: "dos cosas distintas",
          figura: (beat) => <UsuariosFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Multitarea</strong>: varios procesos en marcha. Un sistema <strong>monousuario</strong> puede ser multitarea, porque una sola persona abre muchos programas.</p>,
            <p key="b"><strong>Multiusuario</strong>: varias personas trabajan en la misma máquina, cada una con sus procesos.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: los turnos de un proceso",
        lead: "Se conoce el quantum q y el tiempo de CPU que necesita cada proceso. Todos llegan a la vez.",
        caption: "El cambio de un proceso a otro también gasta tiempo, pero es tan poco que no se cuenta.",
        steps: [
          { tex: String.raw`n = \dfrac{t_{\text{CPU}}}{q}`, reason: "Dividimos el tiempo que necesita el proceso entre el quantum. Si no sale exacto, redondeamos hacia arriba." },
          { tex: String.raw`\text{A},\ \text{B},\ \text{C},\ \text{A},\ \text{B},\ \dots`, reason: "Repartimos los turnos por orden y saltamos a los que ya han acabado." },
          { tex: String.raw`t_{\text{fin}} = \text{suma de los turnos hasta su último}`, reason: "Contamos los suyos y los de los demás, hasta el último de ese proceso." },
          { tex: String.raw`t_{\text{espera}} = t_{\text{fin}} - t_{\text{CPU}}`, reason: "Lo que no ha estado en la CPU, lo ha pasado esperando." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte los turnos",
        lead: "A necesita 2 turnos; B, 3, y C, 1. Reparte la CPU empezando por A y siguiendo el orden A, B, C.",
        caption: "Pulsa una casilla para dar ese turno a ese proceso. En cada turno solo cabe uno.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis turnos de CPU para repartir entre tres procesos" interactive>
            {state.t.map((_, k) => <T key={k} x={X(k) + 30} y={48} size={20} bold color={CAL.muted}>{k + 1}</T>)}
            <T x={278} y={22} size={18} color={CAL.muted}>turno</T>
            {PROCESOS_3.map((p, i) => {
              const c = COLOR[i]!;
              const hechos = state.t.filter((v) => v === i).length;
              return (
                <g key={p.n}>
                  <T x={20} y={Y(i) + 40} size={28} bold color={c}>{p.n}</T>
                  <T x={60} y={Y(i) + 38} size={18} color={hechos === p.q ? CAL.ok : CAL.muted} bold={hechos === p.q}>{hechos} de {p.q}</T>
                  {state.t.map((v, k) => (
                    <g key={k} {...pulsable(`Turno ${k + 1} para ${p.n}: ${v === i ? "sí" : "no"}`, () => setState((s) => ({ t: s.t.map((u, j) => (j === k ? (u === i ? -1 : i) : u)), checked: false })))}>
                      <rect x={X(k) + 2} y={Y(i)} width={56} height={62} rx={7} fill={v === i ? c : tinte(c)} stroke={c} strokeWidth={1.4} />
                      {v === i && <T x={X(k) + 30} y={Y(i) + 40} size={26} bold color="#fff">{p.n}</T>}
                    </g>
                  ))}
                </g>
              );
            })}
            <path d="M 92 286 H 466 m -9 -6 l 9 6 l -9 6" fill="none" stroke={CAL.axis} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            <T x={436} y={311} size={18} color={CAL.muted}>tiempo</T>
          </Hoja>
        ),
      }}
    />
  );
}
