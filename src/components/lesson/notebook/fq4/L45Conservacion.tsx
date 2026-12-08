"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Ball, EnergyBar } from "../fq2/energia";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 4. Conservación de la energía mecánica. */

/** Reto (g = 10 m/s², sin rozamiento): una bola de 1 kg se suelta desde 20 m. ¿A qué altura lleva 10 m/s? Ec = 50 J → Ep = 150 J → h = 15 m. */
export const MASS = 1;
export const H0 = 20;
export const G = 10;
export const EM = MASS * G * H0;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h) && s.h >= 0 && s.h <= H0;
  return { h: ok ? (s.h as number) : 20, checked: s.checked === true };
};

/** Energía cinética (J) a la altura h. */
export const kineticAt = (h: number) => EM - MASS * G * h;
/** Velocidad (m/s) a la altura h, redondeada a milésimas. */
export const speedAt = (h: number) => Math.round(Math.sqrt((2 * kineticAt(h)) / MASS) * 1000) / 1000;

export function checkFall(h: number) {
  const v = speedAt(h);
  if (v === 10) return { ok: true, message: "Conseguido: a 15 m, Ep = 150 J y Ec = 200 − 150 = 50 J = ½ · 1 · 10². La energía mecánica sigue siendo 200 J." };
  return { ok: false, message: `A ${h} m, Ep = ${MASS * G * h} J y Ec = 200 − ${MASS * G * h} = ${kineticAt(h)} J → v ${plainRelation(v)} m/s. Tiene que ir a 10 m/s.` };
}

/** Escena: suelo en y = 250, 1 m = 10 px. */
const Y = (h: number) => 250 - h * 10;

export default function L45Conservacion() {
  const [state, setState] = useNotebookState("fq4-45", INITIAL, validate);
  const result = state.checked ? checkFall(state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La energía mecánica se conserva",
      beats: 2,
      tutor: {
        say: ["Sin rozamiento, lo que pierde la energía potencial lo gana la cinética: la suma no cambia."],
        doubts: [{ id: "masa", label: "¿Cae antes una bola más pesada?", message: "No: en m g h = ½ m v² la masa se simplifica. Sin aire, todas llegan a la misma velocidad." }],
      },
    },
    {
      title: "Con rozamiento",
      beats: 2,
      tutor: {
        say: ["Con rozamiento, la energía mecánica baja: una parte se convierte en calor."],
        doubts: [{ id: "perdida", label: "¿Se destruye esa energía?", message: "No: se transfiere al entorno como calor. La energía total se conserva; la mecánica, no." }],
      },
    },
    {
      title: "Suelta la bola",
      done: solved,
      tutor: {
        say: ["Una bola de 1 kg cae desde 20 m sin rozamiento. Llévala a la altura en la que va a 10 m/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A 10 m/s, Ec = ½ · 1 · 10² = 50 J. El resto de los 200 J sigue siendo potencial." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-45" title="Conservación de la energía mecánica" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Em = Ec + Ep">La energía mecánica se conserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E_c + E_p = \text{constante}" />
                    <p>Arriba, una bola de 1 kg a 20 m: Ep = 200 J y Ec = 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Justo al llegar al suelo: Ep = 0 y Ec = 200 J → v = 20 m/s.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía potencial que se convierte en cinética">
                    <line x1={60} x2={240} y1={Y(0)} y2={Y(0)} stroke={C.ink} />
                    <Ball x={140} y={beat >= 1 ? Y(0) - 12 : Y(20) + 12} color={C.curve} />
                    <EnergyBar x={320} y={250} value={beat >= 1 ? 0 : 200} max={200} label="Ep" height={150} color={C.derivative} />
                    <EnergyBar x={400} y={250} value={beat >= 1 ? 200 : 0} max={200} label="Ec" height={150} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · W rozamiento = ΔEm">Con rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un trineo baja una cuesta con 2000 J de energía potencial y llega abajo con 1500 J de energía cinética.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Faltan 500 J: es el trabajo del rozamiento, que pasa al entorno como calor.</p>
                    <Note tone="blue">La energía total se conserva; la mecánica, solo si no hay rozamiento.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía perdida por rozamiento">
                    <EnergyBar x={150} y={250} value={2000} max={2000} label="Ep arriba" height={150} color={C.derivative} />
                    <EnergyBar x={260} y={250} value={1500} max={2000} label="Ec abajo" height={150} color={C.curve} />
                    {beat >= 1 && <EnergyBar x={370} y={250} value={500} max={2000} label="calor" height={150} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Suelta la bola</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una bola de 1 kg se suelta desde 20 m de altura, sin rozamiento. ¿A qué altura va a 10 m/s? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de altura: la bola cae y las barras cambian.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura a la que la bola va a 10 metros por segundo">
                  <line x1={60} x2={240} y1={Y(0)} y2={Y(0)} stroke={C.ink} />
                  {[0, 5, 10, 15, 20].map((i) => (
                    <g key={i}>
                      <line x1={96} x2={104} y1={Y(i)} y2={Y(i)} stroke={C.muted} />
                      <text x={92} y={Y(i) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                        {`${i} m`}
                      </text>
                    </g>
                  ))}
                  <line x1={100} x2={100} y1={Y(0)} y2={Y(20)} stroke={C.muted} />
                  <Ball x={150} y={Math.min(Y(state.h), Y(0) - 12)} color={solved ? C.tangent : C.curve} />
                  <EnergyBar x={320} y={250} value={MASS * G * state.h} max={EM} label="Ep" height={150} color={C.derivative} />
                  <EnergyBar x={400} y={250} value={kineticAt(state.h)} max={EM} label="Ec" height={150} color={C.curve} />
                  <Scale x0={110} y={292} width={240} min={0} max={20} step={1} value={state.h} label="h" unit="m" color={C.point} onChange={(h) => setState((s) => (s.h === h ? s : { h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
