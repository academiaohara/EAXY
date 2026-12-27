"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Leccion } from "../uni-alg/hojas";
import { Cuerpo } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Aspa, Foco, Maquina } from "./maquina";
import { Proceso } from "./gas";
import { G03_DOUBTS } from "./tema7-dudas";
import { LEVEL, R3, checkR3, type Sentidos } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 3. Segundo principio y reversibilidad. */

type State = { s: Sentidos; checked: boolean };
const INITIAL: State = { s: R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(v.s) && v.s.length === 3 && v.s.every((x) => typeof x === "boolean");
  return { s: ok ? v.s! : R3.initial, checked: v.checked === true };
};

function KelvinFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un motor que convierte en trabajo todo el calor que toma de un solo foco es imposible">
      <Maquina x={200} tipo="motor" cal="un solo foco" fri={null} c="1000 J" f={null} w="1000 J" />
      {beat >= 1 && (
        <>
          <Aspa x={200} y={160} r={46} />
          <T x={200} y={262} size={20} bold color={CAL.bad}>imposible: falta el foco frío</T>
        </>
      )}
    </Lienzo>
  );
}

function ClausiusFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El calor no pasa por sí solo de un cuerpo frío a uno caliente">
      <Cuerpo x={50} y={110} w={130} h={90} fill="#fee2e2" color={CAL.bad}>60 °C</Cuerpo>
      <Cuerpo x={300} y={110} w={130} h={90} fill="#e0f2fe" color={CAL.f}>10 °C</Cuerpo>
      <FlechaPx x1={190} y1={136} x2={290} y2={136} color={CAL.ok} width={6} />
      <T x={240} y={118} size={18} bold color={CAL.ok}>solo</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={290} y1={178} x2={190} y2={178} color={CAL.muted} width={6} />
          <Aspa x={240} y={178} r={16} />
          <T x={240} y={230} size={18} bold color={CAL.bad}>solo, nunca</T>
        </>
      )}
    </Lienzo>
  );
}

function ReversibleFigure({ beat }: { beat: number }) {
  const saltos = beat ? 6 : 1;
  const V = Array.from({ length: saltos + 1 }, (_, k) => 1.8 * (6.2 / 1.8) ** (k / saltos));
  const p = (v: number) => 10.8 / v;
  return (
    <Grafica label="Expansión brusca, a saltos y reversible entre los mismos estados" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {V.slice(1).map((v, k) => <rect key={k} x={q(e.X(V[k]!))} y={q(e.Y(p(v)))} width={q(e.X(v) - e.X(V[k]!))} height={q(e.Y(0) - e.Y(p(v)))} fill={CAL.g} fillOpacity={0.24} stroke={CAL.g} strokeWidth={1.4} />)}
          <Proceso e={e} a={[1.8, 6]} b={[6.2, 1.7419]} tipo="T" />
          <Rotulo e={e} x={4} y={2.7} dx={44} dy={-20} size={18} bold color={CAL.bad}>reversible</Rotulo>
          <Rotulo e={e} x={4} y={0.8} size={18} bold color={CAL.g}>{beat ? "en 6 pasos" : "de golpe"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function Boton({ entra, onClick, nombre, color, hacia, zona, x, y }: { entra: boolean; onClick: () => void; nombre: string; color: string; hacia: [number, number, number, number]; zona: [number, number, number, number]; x: number; y: number }) {
  const [x1, y1, x2, y2] = entra ? hacia : [hacia[2], hacia[3], hacia[0], hacia[1]];
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${nombre}: ${entra ? "entra en la máquina" : "sale de la máquina"}`}
      data-notebook-interactive="true"
      style={{ cursor: "pointer" }}
      onClick={onClick}
      onKeyDown={(ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        ev.stopPropagation();
        onClick();
      }}
    >
      <rect x={zona[0]} y={zona[1]} width={zona[2]} height={zona[3]} rx={8} fill={CAL.p} fillOpacity={0.08} stroke={CAL.p} strokeWidth={1.4} strokeDasharray="5 4" />
      <FlechaPx x1={x1} y1={y1} x2={x2} y2={y2} color={color} width={6} />
      <T x={x} y={y} size={18} bold color={color} anchor="start">{nombre}</T>
    </g>
  );
}

function RetoFigure({ s, solved, onChange }: { s: Sentidos; solved: boolean; onChange: (v: Sentidos) => void }) {
  const cambia = (k: number) => onChange(s.map((v, j) => (j === k ? !v : v)) as Sentidos);
  return (
    <Lienzo label="Reto: sentido de las tres flechas de una máquina que enfría una cámara" interactive>
      <Foco x={190} y={22} tipo="c" label="cocina; 25 °C" />
      <Foco x={190} y={258} tipo="f" label="cámara; 4 °C" />
      <circle cx={190} cy={160} r={34} fill={solved ? "#dcfce7" : "#f1f5f9"} stroke={solved ? CAL.ok : CAL.axis} strokeWidth={2.2} />
      <Boton entra={s[0]} onClick={() => cambia(0)} nombre="calor de arriba" color={CAL.bad} hacia={[190, 72, 190, 118]} zona={[172, 66, 166, 56]} x={206} y={100} />
      <Boton entra={s[1]} onClick={() => cambia(1)} nombre="trabajo" color={CAL.g} hacia={[306, 160, 236, 160]} zona={[230, 138, 160, 44]} x={316} y={166} />
      <Boton entra={s[2]} onClick={() => cambia(2)} nombre="calor de abajo" color={CAL.f} hacia={[190, 250, 190, 202]} zona={[172, 198, 164, 56]} x={206} y={232} />
    </Lienzo>
  );
}

export default function G03Segundo() {
  const [state, setState] = useNotebookState("myt7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.s) : null;
  return (
    <Leccion
      id="myt7-03"
      title="Segundo principio y reversibilidad"
      level={LEVEL}
      dudas={G03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "No todo el calor se convierte en trabajo",
          eyebrow: "enunciado de Kelvin-Planck",
          textos: [
            <Fragment key={0}>
              <p>El primer principio permitiría convertir en trabajo todo el calor que se toma de un foco. La energía se conserva.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Pero ninguna máquina lo consigue repitiendo un ciclo. Es el <strong>segundo principio</strong>: siempre hay que ceder una parte a un foco más frío.</p>
              <Note tone="red">Por eso el rendimiento nunca llega a 1.</Note>
            </Fragment>,
          ],
          figura: (beat) => <KelvinFigure beat={beat} />,
        },
        {
          titulo: "El calor va de caliente a frío",
          eyebrow: "enunciado de Clausius",
          textos: [
            <Fragment key={0}>
              <p>Al juntar dos cuerpos, el calor pasa solo del caliente al frío.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al revés, solo pasa si se aporta trabajo, como en un frigorífico. Los dos enunciados dicen lo mismo: si se incumple uno, se incumple el otro.</p>
            </Fragment>,
          ],
          figura: (beat) => <ClausiusFigure beat={beat} />,
        },
        {
          titulo: "Reversible e irreversible",
          eyebrow: "se puede deshacer o no",
          textos: [
            <Fragment key={0}>
              <p>Un proceso es <strong>reversible</strong> si puede volver atrás sin dejar cambios en el exterior. Tiene que ir muy despacio y siempre en equilibrio.</p>
              <p>De golpe, el gas empuja contra poca presión y da menos trabajo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Cuantos más pasos, más se acerca al reversible. Los procesos reales son <strong>irreversibles</strong>. Las causas:</p>
              <Note tone="blue">Rozamiento; expansiones bruscas; calor que pasa entre temperaturas distintas.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ReversibleFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se analiza: ¿es posible esta máquina?",
        lead: <>Se dan los calores y el trabajo de una máquina y se pregunta si puede funcionar.</>,
        caption: "Las dos temperaturas también cuentan: ponen un límite al rendimiento, que se ve en la lección 5.",
        steps: [
          { tex: String.raw`Q_C,\ Q_F,\ W`, reason: "Se dibujan las tres flechas con su sentido." },
          { tex: String.raw`\sum E_{\text{entra}} = \sum E_{\text{sale}}`, reason: "Primer principio: en un ciclo no se acumula energía." },
          { tex: String.raw`|Q_F| > 0`, reason: "Si es un motor, tiene que ceder calor a un foco frío." },
          { tex: String.raw`|W| > 0`, reason: "Si lleva calor de frío a caliente, tiene que recibir trabajo." },
          { tex: String.raw`\eta \le \eta_{\text{máx}}`, reason: "Con las temperaturas de los focos se comprueba el límite." },
        ],
      }}
      reto={{
        titulo: "Reto: monta un frigorífico",
        lead: <>La máquina tiene que <strong>enfriar la cámara</strong> sin incumplir ningún principio. Elige el sentido de cada flecha.</>,
        caption: "Pulsa una flecha para darle la vuelta.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure s={state.s} solved={result?.ok === true} onChange={(s) => setState({ s, checked: false })} />,
      }}
    />
  );
}
