"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor, CA, Hielo, Termometro, Vaso } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Linea, Superficie } from "./escenas";
import { E08_DOUBTS } from "./tema5-dudas";
import { LEVEL, R8, checkR8 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 8. Mezclas con hielo y con vapor. */

type State = { g: number; checked: boolean };
const INITIAL: State = { g: R8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { g: enRango(s.g, R8.min, R8.max, R8.step) ? s.g : R8.initial, checked: s.checked === true };
};

function CompararFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Calor que puede ceder el agua frente al que necesita el hielo">
      <BarraCalor x={50} y={86} px={3.4} h={48} partes={[{ v: 90, label: "m_a c_a T_a", color: CA.cal }]} titulo="agua: lo que cede hasta 0 °C" />
      <BarraCalor x={50} y={196} px={3.4} h={48} partes={[{ v: 22, label: beat ? "calentar" : "", color: CA.hielo }, { v: beat ? 46 : 46, label: beat ? "fundir" : "", color: CA.frio }]} titulo="hielo: lo que pide para fundirse" />
      {beat >= 1 && (
        <>
          <Linea a={[50 + 68 * 3.4, 196]} b={[50 + 68 * 3.4, 262]} color={CAL.g} width={2} />
          <Linea a={[50 + 90 * 3.4, 140]} b={[50 + 90 * 3.4, 262]} color={CAL.g} width={2} />
          <T x={50 + 79 * 3.4} y={228} size={18} bold color={CAL.g}>sobra</T>
          <T x={240} y={294} size={18} bold color={CAL.muted}>sobra calor: T {">"} 0 °C</T>
        </>
      )}
    </Lienzo>
  );
}

function FinalesFigure({ beat }: { beat: number }) {
  const agua = beat === 0;
  return (
    <Lienzo label={agua ? "Estado final con todo el hielo fundido, por encima de cero grados" : "Estado final con hielo y agua a cero grados"}>
      <Vaso x={60} y={76} w={160} h={170} nivel={0.72} color={agua ? CA.agua : CA.agua} doble />
      {!agua && [[98, 140], [146, 136], [188, 146]].map(([x, y], k) => <Hielo key={k} p={[x!, y!]} s={36} />)}
      <Termometro x={278} y={64} h={170} nivel={agua ? 0.56 : 0.3} r={11} />
      <T x={296} y={agua ? 146 : 190} size={20} bold color={CA.cal} anchor="start">{agua ? "T > 0 °C" : "T = 0 °C"}</T>
      <T x={140} y={294} size={18} bold color={CAL.muted}>{agua ? "todo agua" : "hielo y agua"}</T>
      <T x={392} y={104} size={18} bold color={CAL.p}>{agua ? "incógnita: T" : "incógnita: m_f"}</T>
    </Lienzo>
  );
}

function VaporFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Vapor que entra en agua fría: primero condensa y después se enfría">
      <Vaso x={60} y={110} w={150} h={150} nivel={0.7} color={beat ? CA.tibia : CA.agua} doble />
      <path d="M20,60 H134 V206" fill="none" stroke={CAL.axis} strokeWidth={10} strokeLinejoin="round" />
      <path d="M20,60 H134 V206" fill="none" stroke="#f1f5f9" strokeWidth={6} strokeLinejoin="round" />
      <T x={72} y={40} size={18} bold color={CA.cal}>vapor, 100 °C</T>
      <T x={136} y={240} size={18} bold color={CA.frio}>agua</T>
      <T x={262} y={92} size={18} bold color={CAL.muted} anchor="start">1 kg de vapor cede:</T>
      <BarraCalor x={262} y={108} px={0.31} h={42} partes={[{ v: 540, label: "condensar", color: CA.cal }]} />
      {beat >= 1 && <BarraCalor x={262} y={176} px={0.31} h={42} partes={[{ v: 100, color: CAL.g }]} />}
      {beat >= 1 && <T x={304} y={203} size={18} bold color={CAL.g} anchor="start">enfriarse a 0 °C</T>}
    </Lienzo>
  );
}

const BASE = 262;
const PX = 0.17;

function RetoFigure({ g, solved, onChange }: { g: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = BASE - g * PX;
  return (
    <Lienzo label="Reto: masa de hielo que se funde justo entera" interactive>
      <Vaso x={44} y={66} w={130} h={BASE - 66} nivel={(900 * PX) / (BASE - 66)} color={CA.caliente} />
      <T x={109} y={196} size={19} bold color={CA.cal}>0,9 kg</T>
      <T x={109} y={292} size={19} bold color={CA.cal}>50 °C</T>
      <T x={208} y={184} size={26} bold color={CAL.muted}>+</T>
      <rect x={244} y={q(y)} width={96} height={q(g * PX)} rx={5} fill="#e0f2fe" stroke={CA.hielo} strokeWidth={2} />
      <Superficie x1={232} y1={BASE} x2={352} y2={BASE} />
      <T x={292} y={292} size={19} bold color={CA.hielo}>hielo; −20 °C</T>
      <Lectura x={366} y={y - 15} w={96} lines={[`${g} g`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={292}
        y={q(y)}
        label={`Masa de hielo: ${g} g`}
        color={color}
        step={R8.step * PX}
        onMove={(_, my) => {
          const next = Math.min(R8.max, Math.max(R8.min, Math.round((BASE - my) / PX / R8.step) * R8.step));
          if (next !== g) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E08Hielo() {
  const [state, setState] = useNotebookState("myt5-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.g) : null;
  return (
    <Leccion
      id="myt5-08"
      title="Mezclas con hielo y con vapor"
      level={LEVEL}
      dudas={E08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Primero, comparar",
          eyebrow: "¿llega para fundirlo todo?",
          textos: [
            <Fragment key={0}>
              <p>Al echar hielo en agua no se sabe de antemano si se fundirá entero. Se calculan dos cantidades, las dos hasta 0 °C:</p>
              <Formula tex={String.raw`Q_{\text{cede}} = m_a\,c_a\,T_a`} />
              <Formula tex={String.raw`Q_{\text{pide}} = m_h\,c_h\,|T_h| + m_h\,L_F`} />
              <p>T<sub>a</sub> y T<sub>h</sub>, en °C.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si el agua cede <strong>más</strong> de lo que pide el hielo, se funde todo y la mezcla queda por encima de 0 °C. Si cede <strong>menos</strong>, queda hielo.</p>
              <Note tone="blue">Si el vaso cuenta, su calor se suma al del agua.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CompararFigure beat={beat} />,
        },
        {
          titulo: "Dos finales posibles",
          eyebrow: "cambia la incógnita",
          textos: [
            <Fragment key={0}>
              <p><strong>Se funde todo.</strong> El sobrante calienta toda la masa, que ya es agua. La incógnita es T:</p>
              <Formula tex={String.raw`Q_{\text{cede}} - Q_{\text{pide}} = (m_a + m_h)\,c_a\,T`} />
            </Fragment>,
            <Fragment key={1}>
              <p><strong>Queda hielo.</strong> La temperatura es 0 °C y la incógnita es la masa fundida:</p>
              <Formula tex={String.raw`m_f = \frac{Q_{\text{cede}} - m_h\,c_h\,|T_h|}{L_F}`} />
              <Note tone="red">Con muchísimo hielo muy frío, esta masa sale negativa: es agua la que se congela.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FinalesFigure beat={beat} />,
        },
        {
          titulo: "Con vapor",
          eyebrow: "dos calores seguidos",
          textos: [
            <Fragment key={0}>
              <p>El vapor a 100 °C cede mucho calor al <strong>condensar</strong>, sin cambiar de temperatura:</p>
              <Formula tex={String.raw`Q_1 = -m_v\,L_V`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Después es agua a 100 °C y se enfría hasta el equilibrio, T:</p>
              <Formula tex={String.raw`Q_2 = m_v\,c_a\,(T - 100)`} />
              <Note tone="blue">Si un cuerpo muy caliente evapora parte del agua, el razonamiento es el mismo: el equilibrio está a 100 °C y se busca la masa de vapor.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VaporFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una mezcla con hielo",
        lead: <>Se mezclan hielo y un cuerpo más caliente en un recipiente aislado y se pide el estado final.</>,
        caption: "Con un metal en vez de agua se hace igual: su calor hasta 0 °C es m c T.",
        steps: [
          { tex: String.raw`Q_{\text{cede}} = \sum m\,c\,T`, reason: "Lo que darían los cuerpos calientes al bajar hasta 0 °C." },
          { tex: String.raw`Q_{\text{pide}} = m_h c_h |T_h| + m_h L_F`, reason: "Lo que necesita el hielo para quedar todo fundido a 0 °C." },
          { tex: String.raw`Q_{\text{cede}} > Q_{\text{pide}} \Rightarrow T = \frac{Q_{\text{cede}} - Q_{\text{pide}}}{\sum m\,c}`, reason: "Se funde todo. En la suma entran todas las capacidades, con el hielo ya como agua." },
          { tex: String.raw`Q_{\text{cede}} < Q_{\text{pide}} \Rightarrow m_f = \frac{Q_{\text{cede}} - m_h c_h |T_h|}{L_F}`, reason: "Queda hielo, a 0 °C. Lo que falta por fundir es la masa inicial menos esta." },
        ],
      }}
      reto={{
        titulo: "Reto: el hielo justo",
        lead: <>Hay <strong>0,9 kg</strong> de agua a <strong>50 °C</strong> y hielo a <strong>−20 °C</strong>. ¿Cuánto hielo se funde entero y deja la mezcla justo a <strong>0 °C</strong>? Hielo: 0,5 kcal/(kg °C); fusión: 80 kcal/kg.</>,
        caption: "Arrastra la altura del bloque de hielo (de 100 en 100 g).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure g={state.g} solved={result?.ok === true} onChange={(g) => setState({ g, checked: false })} />,
      }}
    />
  );
}
