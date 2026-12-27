"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Cuerpo } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Linea, Superficie } from "./escenas";
import { E02_DOUBTS } from "./tema5-dudas";
import { LEVEL, R2, checkR2 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 2. Dilatación de los sólidos. */

type State = { mm: number; checked: boolean };
const INITIAL: State = { mm: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mm: enRango(s.mm, R2.min, R2.max, R2.step) ? s.mm : R2.initial, checked: s.checked === true };
};

function LinealFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una barra se alarga al calentarse">
      <Superficie x1={70} y1={70} x2={70} y2={270} lado={1} />
      <Cuerpo x={70} y={92} w={270} h={36} fill={CA.agua} color={CA.frio}>T₀</Cuerpo>
      <CotaPx a={[70, 146]} b={[340, 146]} label="L₀" />
      {beat >= 1 && (
        <>
          <Cuerpo x={70} y={202} w={314} h={36} fill={CA.caliente} color={CA.cal}>T₀ + ΔT</Cuerpo>
          <Linea a={[340, 128]} b={[340, 262]} />
          <CotaPx a={[340, 256]} b={[384, 256]} label="ΔL" />
          <CotaPx a={[70, 256]} b={[340, 256]} label="L₀" />
        </>
      )}
    </Lienzo>
  );
}

function PlacaFigure({ beat }: { beat: number }) {
  const placa = (x: number, y: number, l: number, r: number) => `M${x},${y} h${l} v${l} h${-l} Z M${x + l / 2 - r},${y + l / 2} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`;
  return (
    <Lienzo label="Una placa con un agujero: al calentarla crecen la placa y el agujero">
      <path d={placa(50, 86, 150, 34)} fill={CA.agua} fillRule="evenodd" stroke={CA.frio} strokeWidth={2} />
      <T x={125} y={64} size={19} bold color={CA.frio}>T₀</T>
      <T x={125} y={262} size={19} bold>S₀</T>
      <T x={125} y={167} size={17} bold color={CAL.muted}>hueco</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={212} y1={161} x2={256} y2={161} color={CA.cal} width={4} />
          <path d={placa(272, 74, 174, 40)} fill={CA.caliente} fillRule="evenodd" stroke={CA.cal} strokeWidth={2} />
          <path d={placa(284, 86, 150, 34)} fill="none" stroke={CA.frio} strokeWidth={1.4} strokeDasharray="5 4" />
          <T x={359} y={54} size={19} bold color={CA.cal}>T₀ + ΔT</T>
          <T x={359} y={276} size={19} bold>S₀ (1 + βΔT)</T>
        </>
      )}
    </Lienzo>
  );
}

function AjustesFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Un anillo frío no entra en un eje; caliente, sí">
        <path d="M60,150 a70,70 0 1 0 140,0 a70,70 0 1 0 -140,0 M88,150 a42,42 0 1 1 84,0 a42,42 0 1 1 -84,0" fill={CA.caliente} fillRule="evenodd" stroke={CA.cal} strokeWidth={2} />
        <Linea a={[88, 150]} b={[172, 150]} />
        <T x={130} y={142} size={18} bold>d₀</T>
        <T x={130} y={252} size={18} bold color={CA.cal}>anillo caliente</T>
        <circle cx={350} cy={150} r={46} fill={CA.agua} stroke={CA.frio} strokeWidth={2} />
        <Linea a={[304, 150]} b={[396, 150]} />
        <T x={350} y={142} size={18} bold>D</T>
        <T x={350} y={252} size={18} bold color={CA.frio}>eje frío</T>
        <FlechaPx x1={292} y1={150} x2={214} y2={150} color={CAL.p} width={4} />
      </Lienzo>
    );
  return (
    <Lienzo label="Dos raíles con una junta que se cierra al calentarse">
      <Superficie x1={30} y1={118} x2={450} y2={118} />
      <Cuerpo x={34} y={86} w={186} h={30} fill={CA.agua} color={CA.frio}>L₀</Cuerpo>
      <Cuerpo x={260} y={86} w={186} h={30} fill={CA.agua} color={CA.frio}>L₀</Cuerpo>
      <T x={240} y={70} size={18} bold color={CAL.p}>hueco</T>
      <T x={240} y={42} size={18} bold color={CAL.muted}>al colocarlos</T>
      <Superficie x1={30} y1={258} x2={450} y2={258} />
      <Cuerpo x={24} y={226} w={216} h={30} fill={CA.caliente} color={CA.cal}>L₀ + ΔL</Cuerpo>
      <Cuerpo x={240} y={226} w={216} h={30} fill={CA.caliente} color={CA.cal}>L₀ + ΔL</Cuerpo>
      <T x={240} y={204} size={18} bold color={CAL.muted}>el día más caluroso</T>
    </Lienzo>
  );
}

const PX = 14;
const X1 = 190;

function RetoFigure({ mm, solved, onChange }: { mm: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x2 = X1 + mm * PX;
  return (
    <Lienzo label="Reto: hueco entre dos raíles, ampliado" interactive>
      <Superficie x1={20} y1={190} x2={460} y2={190} />
      <Cuerpo x={20} y={140} w={X1 - 20} h={48} fill={CA.agua} color={CA.frio}>10 m</Cuerpo>
      <Cuerpo x={x2} y={140} w={460 - x2} h={48} fill={CA.agua} color={CA.frio}>10 m</Cuerpo>
      <T x={104} y={122} size={18} bold color={CA.frio}>a 10 °C</T>
      {Array.from({ length: 13 }, (_, k) => (
        <g key={k}>
          <line x1={X1 + k * PX} y1={222} x2={X1 + k * PX} y2={k % 2 ? 228 : 232} stroke={CAL.muted} strokeWidth={1.4} />
          {k % 4 === 0 && <T x={X1 + k * PX} y={252} size={16} color={CAL.muted}>{k === 12 ? "12 mm" : k}</T>}
        </g>
      ))}
      <line x1={X1} y1={222} x2={X1 + 12 * PX} y2={222} stroke={CAL.muted} strokeWidth={1.4} />
      <T x={240} y={290} size={17} bold color={CAL.muted}>hueco ampliado</T>
      <Lectura x={186} y={40} w={110} lines={[`hueco: ${mm} mm`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={x2}
        y={140}
        label={`Hueco entre los raíles: ${mm} mm`}
        color={color}
        step={PX}
        onMove={(mx) => {
          const next = Math.min(R2.max, Math.max(R2.min, Math.round((mx - X1) / PX)));
          if (next !== mm) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E02Dilatacion() {
  const [state, setState] = useNotebookState("myt5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.mm) : null;
  return (
    <Leccion
      id="myt5-02"
      title="Dilatación de los sólidos"
      level={LEVEL}
      dudas={E02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dilatación lineal",
          eyebrow: "al calentar, crece",
          textos: [
            <Fragment key={0}>
              <p>Al subir la temperatura, los átomos vibran más y se separan un poco. Una barra se alarga en proporción a su longitud y al salto de temperatura:</p>
              <Formula tex={String.raw`\Delta L = \alpha\,L_0\,\Delta T`} />
            </Fragment>,
            <Fragment key={1}>
              <p>O, directamente, la longitud final:</p>
              <Formula tex={String.raw`L = L_0\,(1 + \alpha\,\Delta T)`} />
              <Note tone="blue">α es el coeficiente de dilatación lineal. En los metales ronda 10⁻⁵ °C⁻¹: una centésima de milímetro por metro y grado.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LinealFigure beat={beat} />,
        },
        {
          titulo: "Superficie y volumen",
          eyebrow: "dos y tres veces",
          textos: [
            <Fragment key={0}>
              <p>Una placa crece en dos direcciones y un bloque, en tres. Con la misma forma de fórmula:</p>
              <Formula tex={String.raw`S = S_0\,(1 + \beta\,\Delta T),\quad \beta = 2\alpha`} />
              <Formula tex={String.raw`V = V_0\,(1 + \gamma\,\Delta T),\quad \gamma = 3\alpha`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Un <strong>agujero</strong> crece como si estuviera lleno del material que lo rodea.</p>
              <Note tone="red">El hueco no se cierra: su diámetro también se multiplica por 1 + αΔT.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PlacaFigure beat={beat} />,
        },
        {
          titulo: "Ajustes y juntas",
          eyebrow: "dejar sitio",
          textos: [
            <Fragment key={0}>
              <p>Un anillo algo estrecho se monta <strong>caliente</strong>. Entra cuando su diámetro interior iguala al del eje:</p>
              <Formula tex={String.raw`d_0\,(1 + \alpha\,\Delta T) = D`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Entre dos raíles o dos tramos de puente se deja un hueco igual a lo que crecerá cada tramo el día más caluroso:</p>
              <Formula tex={String.raw`\text{hueco} = \alpha\,L_0\,(T_{\text{máx}} - T_0)`} />
            </Fragment>,
          ],
          figura: (beat) => <AjustesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una dilatación",
        lead: <>Se da un cuerpo que cambia de temperatura y se pide cuánto crece, o a qué temperatura alcanza una medida.</>,
        caption: "ΔT puede ir en °C o en K. Si el cuerpo se enfría, es negativo.",
        steps: [
          { tex: String.raw`\alpha,\quad \beta = 2\alpha,\quad \gamma = 3\alpha`, reason: "Se elige el coeficiente: longitud, superficie o volumen." },
          { tex: String.raw`\Delta T = T - T_0`, reason: "Se cuenta desde la temperatura en la que se conocen las medidas." },
          { tex: String.raw`\Delta L = \alpha\,L_0\,\Delta T`, reason: "Se halla el cambio, con la misma unidad que la medida inicial." },
          { tex: String.raw`L_1(T) = L_2(T)`, reason: "Si dos piezas tienen que encajar o tocarse, se igualan sus medidas finales y se despeja T." },
        ],
      }}
      reto={{
        titulo: "Reto: la junta de los raíles",
        lead: <>Unos raíles de acero de <strong>10 m</strong> se colocan a <strong>10 °C</strong>. Deja el hueco mínimo para que no se empujen a <strong>60 °C</strong>. Toma α = 1,2 · 10⁻⁵ °C⁻¹.</>,
        caption: "Arrastra el borde del raíl de la derecha (de 1 en 1 mm).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure mm={state.mm} solved={result?.ok === true} onChange={(mm) => setState({ mm, checked: false })} />,
      }}
    />
  );
}
