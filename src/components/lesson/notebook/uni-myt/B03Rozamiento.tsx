"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, PuntoPx, Rampa, Superficie, dirRampa, enRampa } from "./escenas";
import { B03_DOUBTS } from "./tema2-dudas";
import { LEVEL, R3, checkR3 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 3. Rozamiento estático y dinámico. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { ...R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown): v is number => enRango(v, R3.min, R3.max, R3.step);
  return { a: ok(s.a) ? s.a : R3.initial.a, b: ok(s.b) ? s.b : R3.initial.b, checked: s.checked === true };
};

function CurvaFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Rozamiento según la fuerza aplicada: crece con ella hasta el máximo estático y luego baja al valor dinámico"
      vista={{ xMin: -0.5, xMax: 6.4, yMin: -0.4, yMax: 4.2 }}
      xLabel="F"
      yLabel="F_r"
      xMarcas={[]}
      yMarcas={beat >= 1 ? [{ v: 3, label: "μₑN" }, ...(beat >= 2 ? [{ v: 2.1, label: "μ_{d}N" }] : [])] : []}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => x} color={FZ.R} from={0} to={3} width={3} />
          <Rotulo e={e} x={1.7} y={1.1} anchor="start" size={18} bold color={CAL.muted}>en reposo</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, 3]} b={[3, 3]} color={CAL.muted} dashed />
              <Punto e={e} x={3} y={3} color={CAL.p} r={6} />
              <Rotulo e={e} x={3} y={3.45} size={18} bold color={CAL.p}>a punto de deslizar</Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Segmento e={e} a={[3, 3]} b={[3.15, 2.1]} color={FZ.R} />
              <Curva e={e} f={() => 2.1} color={FZ.R} from={3.15} to={6} width={3} />
              <Segmento e={e} a={[0, 2.1]} b={[3, 2.1]} color={CAL.muted} dashed />
              <Rotulo e={e} x={4.6} y={1.6} size={18} bold color={CAL.muted}>deslizando</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function SentidoFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Una caja que desliza hacia la derecha: el rozamiento va hacia la izquierda">
        <Superficie x1={30} y1={220} x2={450} y2={220} />
        <Bloque p={[240, 220]} w={110} h={76} />
        <Fuerza p={[200, 118]} v={[80, 0]} color={CAL.p} label="v" off={[16, 6]} />
        <Fuerza p={[185, 214]} v={[-104, 0]} color={FZ.R} label="F_r" off={[-4, -14]} />
        <T x={240} y={290} size={19} bold color={CAL.muted}>se opone al deslizamiento</T>
      </Lienzo>
    );
  return (
    <Lienzo label="Una caja sobre una plataforma que acelera: el rozamiento empuja la caja hacia delante">
      <Superficie x1={30} y1={250} x2={450} y2={250} />
      <rect x={110} y={196} width={270} height={26} rx={4} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={1.8} />
      {[156, 334].map((x) => <circle key={x} cx={x} cy={236} r={14} fill="#475569" stroke={CAL.ink} strokeWidth={1.6} />)}
      <Bloque p={[230, 196]} w={90} h={62} />
      <Fuerza p={[380, 209]} v={[70, 0]} color={FZ.a} label="a" off={[-14, -14]} />
      <Fuerza p={[275, 188]} v={[72, 0]} color={FZ.R} label="F_r" off={[-4, -14]} />
      <T x={240} y={306} size={19} bold color={CAL.muted}>aquí es lo que mueve la caja</T>
    </Lienzo>
  );
}

function CriticoFigure({ beat }: { beat: number }) {
  const ang = beat === 0 ? 16 : 30;
  const O = [40, 284] as const;
  const at = enRampa(O, ang);
  const c = at(230, 24);
  const P = 118;
  const s = P * Math.sin((ang * Math.PI) / 180);
  const n = P * Math.cos((ang * Math.PI) / 180);
  return (
    <Lienzo label="Al inclinar el plano crece la parte del peso que tira hacia abajo, hasta que el rozamiento no puede más">
      <Rampa o={O} L={420} ang={ang} label={beat === 0 ? "α" : "α_c"} />
      <Bloque p={at(230)} w={78} h={48} ang={ang} />
      <Fuerza p={c} v={dirRampa(ang, 1, 0, n)} color={FZ.N} label="N" off={[-16, 6]} />
      <Fuerza p={c} v={[0, P]} color={FZ.P} label="P" off={[14, -2]} anchor="start" />
      <Fuerza p={at(230, 2)} v={dirRampa(ang, 1, s + 40, 0)} color={FZ.R} label="F_r" off={[18, 30]} />
      <PuntoPx p={c} r={5} />
      {beat >= 1 && <T x={24} y={40} size={19} bold color={CAL.muted} anchor="start">a punto de deslizar</T>}
    </Lienzo>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (v: { a: number; b: number }) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica label="Reto: colocar el valor del rozamiento para dos fuerzas aplicadas" vista={{ xMin: -4, xMax: 42, yMin: -3, yMax: 34 }} xLabel="F (N)" yLabel="F_r (N)" xMarcas={[10, 20, 30, 40].map((v) => ({ v, label: String(v) }))} yMarcas={[5, 10, 15, 20, 25, 30].map((v) => ({ v, label: String(v) }))} interactive>
      {(e) => (
        <>
          <Segmento e={e} a={[10, 0]} b={[10, a]} color={color} />
          <Segmento e={e} a={[30, 0]} b={[30, b]} color={color} />
          <Rotulo e={e} x={10} y={a} dx={16} dy={-6} anchor="start" size={18} bold color={color}>{`${a} N`}</Rotulo>
          <Rotulo e={e} x={30} y={b} dx={16} dy={-6} anchor="start" size={18} bold color={color}>{`${b} N`}</Rotulo>
          <ArrastreY e={e} x={10} y={a} label={`Rozamiento con 10 N: ${a}`} min={R3.min} max={R3.max} paso={R3.step} color={color} onChange={(v) => onChange({ a: v, b })} />
          <ArrastreY e={e} x={30} y={b} label={`Rozamiento con 30 N: ${b}`} min={R3.min} max={R3.max} paso={R3.step} color={color} onChange={(v) => onChange({ a, b: v })} />
        </>
      )}
    </Grafica>
  );
}

export default function B03Rozamiento() {
  const [state, setState] = useNotebookState("myt2-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.a, state.b) : null;
  return (
    <Leccion
      id="myt2-03"
      title="Rozamiento estático y dinámico"
      level={LEVEL}
      dudas={B03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De estar quieto a deslizar",
          eyebrow: "el rozamiento no tiene un valor fijo",
          textos: [
            <p key="a">Empujas una caja y no se mueve: el rozamiento vale <strong>justo lo que empujas</strong>. Si empujas más, él también crece.</p>,
            <>
              <p>Pero tiene un tope, proporcional a la normal. Cuando se alcanza, la caja está a punto de deslizar:</p>
              <Formula tex={String.raw`F_r \le \mu_e N`} />
            </>,
            <>
              <p>Una vez que desliza, el rozamiento es constante y algo menor, porque <M tex="\mu_d < \mu_e" />:</p>
              <Formula tex={String.raw`F_r = \mu_d N`} />
              <Note tone="red">Con el cuerpo en reposo, <M tex="F_r = \mu_e N" /> solo vale en el instante en que va a empezar a deslizar.</Note>
            </>,
          ],
          figura: (beat) => <CurvaFigure beat={beat} />,
        },
        {
          titulo: "Hacia dónde va el rozamiento",
          eyebrow: "contra el deslizamiento, no contra el movimiento",
          textos: [
            <p key="a">El rozamiento es paralelo a la superficie y se opone a que una superficie <strong>deslice sobre la otra</strong>. Si la caja desliza por el suelo, va en contra de su velocidad.</p>,
            <>
              <p>Sobre una plataforma que acelera, la caja se quedaría atrás si no hubiera rozamiento. Para evitarlo, el rozamiento la empuja <strong>hacia delante</strong>.</p>
              <Note tone="blue">Para decidir el sentido, imagina que no hay rozamiento y mira hacia dónde deslizaría el cuerpo: la fuerza va al revés.</Note>
            </>,
          ],
          figura: (beat) => <SentidoFigure beat={beat} />,
        },
        {
          titulo: "Ángulo de deslizamiento",
          eyebrow: "cuánto se puede inclinar un plano",
          textos: [
            <p key="a">Un bloque en reposo sobre un plano inclinado se sujeta por el rozamiento, que compensa <M tex="mg\,\mathrm{sen}\,\alpha" />.</p>,
            <>
              <p>Al inclinar más, llega al máximo, <M tex="\mu_e\,mg\cos\alpha" />. Igualando las dos expresiones, la masa se simplifica:</p>
              <Formula tex={String.raw`\mathrm{tg}\,\alpha_c = \mu_e`} />
              <Note tone="blue">Si el ángulo es menor que ese, el bloque se queda quieto; si es mayor, baja con <M tex="a = g(\mathrm{sen}\,\alpha - \mu_d\cos\alpha)" />.</Note>
            </>,
          ],
          figura: (beat) => <CriticoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿se mueve o no?",
        lead: <>Se dan los dos coeficientes y las fuerzas, y no se dice si el cuerpo desliza.</>,
        caption: "Si el enunciado dice «deslizamiento inminente», se usa el máximo estático y aceleración nula.",
        steps: [
          { tex: String.raw`N`, reason: "Se halla la normal con el eje perpendicular a la superficie." },
          { tex: String.raw`F_{\parallel}\ \text{frente a}\ \mu_e N`, reason: "Se compara la fuerza que intenta moverlo con el máximo estático." },
          { tex: String.raw`F_{\parallel} \le \mu_e N \Rightarrow F_r = F_{\parallel},\ a = 0`, reason: "Si no lo supera, está quieto y el rozamiento es igual a esa fuerza." },
          { tex: String.raw`F_{\parallel} > \mu_e N \Rightarrow a = \frac{F_{\parallel} - \mu_d N}{m}`, reason: "Si lo supera, desliza y se usa el coeficiente dinámico." },
        ],
      }}
      reto={{
        titulo: "Reto: cuánto vale el rozamiento",
        lead: <>Una caja de 5 kg está en reposo en un suelo horizontal con <M tex="\mu_e = 0{,}4" /> y <M tex="\mu_d = 0{,}3" />. Coloca el valor del rozamiento si se empuja con 10 N y si se empuja con 30 N.</>,
        caption: "Arrastra los dos puntos en vertical (de 5 en 5 N). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} b={state.b} solved={result?.ok === true} onChange={(v) => setState({ ...v, checked: false })} />,
      }}
    />
  );
}
