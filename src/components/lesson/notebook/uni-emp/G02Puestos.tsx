"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { INICIAL_2, RITMO_2, TAREAS_2, cargas, checkR2 } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";

/** Empresa; Tema 7; 2. Puestos de trabajo: qué se gana y qué se pierde al especializar, y repartir una cadena. */

type State = { p: number[]; checked: boolean };
const INITIAL: State = { p: INICIAL_2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.p) && s.p.length === TAREAS_2.length && s.p.every((v) => v === 0 || v === 1 || v === 2) ? { p: s.p, checked: s.checked === true } : INITIAL;
};

const PASOS = ["ruedas", "frenos", "pintura", "embalaje"] as const;
const COLORES = [CAL.f, CAL.ok, CAL.g, CAL.p] as const;

function PuestoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un taller de bicicletas: una persona con cuatro tareas, o cuatro personas con una tarea cada una">
      <T x={240} y={24} size={19} bold>poco especializado: un puesto, cuatro tareas</T>
      <Icono t="operario" x={48} y={76} s={1.2} />
      {PASOS.map((p, k) => <Bloque key={p} x={98 + k * 93} y={50} w={84} h={48} n={p} color={COLORES[k]} size={19} />)}
      {beat >= 1 && (
        <>
          <path d="M 14 132 H 466" stroke="#cbd5e1" strokeWidth={1.4} />
          <T x={240} y={162} size={19} bold>muy especializado: cuatro puestos, una tarea</T>
          {PASOS.map((p, k) => (
            <g key={p}>
              <Icono t="operario" x={66 + k * 116} y={204} s={1.1} />
              <Bloque x={16 + k * 116} y={244} w={100} h={48} n={p} color={COLORES[k]} size={19} />
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

/** Una hora de trabajo: 10 min por tarea y 5 min para cambiar de tarea. */
export function TiempoFigure({ beat }: { beat: number }) {
  const X = (m: number) => 20 + m * 7.33;
  const caja = (m: number, y: number, k: number, h: number, texto: string) => (
    <g key={`${y};${m}`}>
      <rect x={X(m)} y={y} width={73.3} height={h} fill={tinte(COLORES[k]!)} stroke={COLORES[k]} strokeWidth={1.4} />
      <T x={X(m + 5)} y={y + h / 2 + 6} size={17} bold color={COLORES[k]}>{texto}</T>
    </g>
  );
  return (
    <Hoja label="Una hora de trabajo con y sin especialización">
      <T x={20} y={24} size={19} bold anchor="start">una persona con todo: 1 bicicleta en una hora</T>
      {PASOS.map((p, k) => (
        <g key={p}>
          {caja(k * 15, 34, k, 36, p)}
          <rect x={X(k * 15 + 10)} y={34} width={36.6} height={36} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1.2} />
        </g>
      ))}
      <T x={20} y={92} size={17} anchor="start" color={CAL.muted}>en gris, el tiempo que se va en cambiar de tarea</T>
      {beat >= 1 && (
        <>
          <T x={20} y={132} size={19} bold anchor="start">cuatro especialistas: 6 bicicletas en una hora</T>
          {PASOS.map((p, k) => Array.from({ length: 6 }, (_, j) => caja(j * 10, 142 + k * 36, k, 30, j === 0 ? p : String(j + 1))))}
        </>
      )}
      <Flecha x1={20} y1={300} x2={462} y2={300} color={CAL.muted} doble width={1.6} />
      <rect x={196} y={288} width={88} height={24} fill="#fff" />
      <T x={240} y={306} size={18} color={CAL.muted}>60 minutos</T>
    </Hoja>
  );
}

function RiesgoFigure({ beat }: { beat: number }) {
  const quien = [["trabaja", CAL.ok], ["se le acumula", CAL.g], ["parado", CAL.bad], ["espera", CAL.muted]] as const;
  return (
    <Hoja label="Una cadena parada por un puesto y tres formas de hacerla menos monótona">
      {quien.map(([n, c], k) => (
        <g key={n}>
          <Icono t="operario" x={62 + k * 119} y={64} s={1.35} />
          <T x={62 + k * 119} y={124} size={19} bold color={c}>{n}</T>
          {k < 3 && <Flecha x1={98 + k * 119} y1={64} x2={144 + k * 119} y2={64} color={k === 2 ? CAL.bad : CAL.axis} dashed={k === 2} />}
        </g>
      ))}
      {beat >= 1 && (
        <>
          <path d="M 14 154 H 466" stroke="#cbd5e1" strokeWidth={1.4} />
          <T x={240} y={184} size={19} bold>tres remedios</T>
          <Bloque x={12} y={202} w={144} h={88} n="Rotar" sub="cambiar de puesto" color={CAL.f} size={21} subSize={17} />
          <Bloque x={168} y={202} w={144} h={88} n="Ampliar" sub="tareas parecidas" color={CAL.ok} size={21} subSize={17} />
          <Bloque x={324} y={202} w={144} h={88} n="Enriquecer" sub="decidir y revisar" color={CAL.p} size={21} subSize={17} />
        </>
      )}
    </Hoja>
  );
}

const ESCALA = 15; // píxeles por minuto
const BASE = 288;

export default function G02Puestos() {
  const [state, setState] = useNotebookState("emp7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.p) : null;
  const total = cargas(state.p);
  return (
    <Leccion
      id="emp7-02"
      title="Puestos de trabajo y especialización"
      level={levelEmpresa(7)}
      dudas={G02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un puesto es un conjunto de tareas",
          eyebrow: "lo primero al organizar",
          figura: (beat) => <PuestoFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>puesto de trabajo</strong> es el conjunto de tareas que una persona hace de forma habitual. Al diseñarlo se decide cuántas tareas lleva, cuánta <strong>autonomía</strong> tiene y qué <strong>preparación</strong> pide.</p>,
            <p key="b"><strong>Especializar</strong> es dar a cada puesto pocas tareas y repetirlas. El trabajo total es el mismo; cambia cómo se reparte.</p>,
          ],
        },
        {
          titulo: "Qué se gana al especializar",
          eyebrow: "más producción con las mismas personas",
          figura: (beat) => <TiempoFigure beat={beat} />,
          textos: [
            <p key="a">Quien hace todas las tareas pierde tiempo al cambiar de una a otra: soltar la llave, buscar la pintura, limpiarse las manos.</p>,
            <div key="b">
              <p>El especialista no cambia. Cuatro personas por separado harían 4 bicicletas en una hora; en cadena salen 6.</p>
              <Note>Además, la tarea se aprende antes, se gana destreza, es más fácil sustituir a alguien, y una tarea simple y repetida se puede pasar a una máquina.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué se pierde",
          eyebrow: "coordinación y motivación",
          figura: (beat) => <RiesgoFigure beat={beat} />,
          textos: [
            <p key="a">Los puestos pasan a <strong>depender</strong> unos de otros. Si uno se para, al anterior se le acumula el trabajo y el siguiente espera. Y repetir lo mismo todo el día desmotiva: retrasos, estrés, bajas.</p>,
            <p key="b">No hay que elegir entre todo o nada. Se puede <strong>rotar</strong> por los puestos, <strong>ampliar</strong> cada uno con tareas parecidas o <strong>enriquecerlo</strong>, dejando que la persona planifique y revise su propio trabajo.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: producir con y sin especialización",
        lead: "n personas trabajan una jornada J. El producto tiene k tareas y cambiar de tarea cuesta un tiempo c.",
        caption: "Todo en las mismas unidades: si las tareas van en minutos, la jornada también.",
        steps: [
          { tex: String.raw`t_u = t_1 + t_2 + \dots + t_k + k \cdot c`, reason: "Sin especializar, cada unidad lleva todas las tareas y los cambios." },
          { tex: String.raw`Q_1 = n \cdot \dfrac{J}{t_u}`, reason: "Cada persona trabaja por su cuenta, y se suma lo de todas." },
          { tex: String.raw`t_{\text{máx}} = \text{el mayor de los puestos}`, reason: "En cadena, el puesto más lento marca el ritmo: es el cuello de botella." },
          { tex: String.raw`Q_2 = \dfrac{J}{t_{\text{máx}}}`, reason: "Sale una unidad cada vez que ese puesto termina la suya." },
          { tex: String.raw`\dfrac{Q_2 - Q_1}{Q_1} \cdot 100`, reason: "La diferencia, en tanto por ciento, es lo que se gana." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte la cadena",
        lead: "Montar una lámpara lleva seis tareas, en este orden de abajo arriba. Repártelas en tres puestos para que salga una lámpara cada 6 minutos, sin que la pieza vuelva hacia atrás.",
        caption: "Pulsa una tarea para pasarla al puesto siguiente; del tercero vuelve al primero.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis tareas repartidas en tres puestos, con su tiempo" interactive>
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <rect x={12 + k * 156} y={14} width={144} height={BASE - 14} rx={5} fill={CAL.card} stroke="#cbd5e1" />
                <T x={84 + k * 156} y={310} size={18} bold color={total[k]! > RITMO_2 ? CAL.bad : total[k] === RITMO_2 ? CAL.ok : CAL.muted}>{`Puesto ${k + 1}; ${total[k]} min`}</T>
              </g>
            ))}
            {TAREAS_2.map((t, i) => {
              const k = state.p[i]!;
              const debajo = TAREAS_2.slice(0, i).reduce((s, u, j) => s + (state.p[j] === k ? u.t : 0), 0);
              const h = t.t * ESCALA;
              const y = BASE - (debajo + t.t) * ESCALA;
              const c = COLORES[i % 4]!;
              return (
                <g key={t.n} {...pulsable(`Tarea ${i + 1}, ${t.n}: puesto ${k + 1}`, () => setState((s) => ({ p: s.p.map((v, j) => (j === i ? (v + 1) % 3 : v)), checked: false })))}>
                  <rect x={15 + k * 156} y={y + 1.5} width={138} height={h - 3} rx={5} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
                  <T x={84 + k * 156} y={y + h / 2 + 6} size={17} bold color={c}>{`${t.n}; ${t.t}`}</T>
                </g>
              );
            })}
            <path d={`M 8 ${BASE - RITMO_2 * ESCALA} H 472`} stroke={CAL.bad} strokeWidth={2} strokeDasharray="7 5" />
          </Hoja>
        ),
      }}
    />
  );
}
