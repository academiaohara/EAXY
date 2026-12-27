"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo } from "./dibujo";
import { Bloque, FZ, Fuerza, Linea, PuntoPx, Rampa, dirRampa, enRampa } from "./escenas";
import { B02_DOUBTS } from "./tema2-dudas";
import { LEVEL, R2, checkR2 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 2. Plano inclinado sin rozamiento. */

type State = { ang: number; checked: boolean };
const INITIAL: State = { ang: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ang: enRango(s.ang, R2.min, R2.max, R2.step) ? s.ang : R2.initial, checked: s.checked === true };
};

const O = [40, 288] as const;
const ANG = 30;
const at = enRampa(O, ANG);

function PesoFigure({ beat }: { beat: number }) {
  const c = at(230, 24);
  const P = 128;
  const px = dirRampa(ANG, 1, -P * 0.5, 0);
  const py = dirRampa(ANG, 1, 0, -P * Math.cos(Math.PI / 6));
  return (
    <Lienzo label="El peso en un plano inclinado se descompone en una parte paralela al plano y otra perpendicular">
      <Rampa o={O} L={440} ang={ANG} label="α" />
      <Bloque p={at(230)} w={78} h={48} ang={ANG} />
      <Fuerza p={c} v={[0, P]} color={FZ.P} label="P" off={[-12, -6]} anchor="end" />
      {beat >= 1 && (
        <>
          <Fuerza p={c} v={px} color={FZ.a} label="P sen α" off={[-10, 0]} anchor="end" />
          <Fuerza p={c} v={py} color={FZ.T} label="P cos α" off={[12, 2]} anchor="start" />
          <Linea a={[c[0] + px[0], c[1] + px[1]]} b={[c[0], c[1] + P]} />
          <Linea a={[c[0] + py[0], c[1] + py[1]]} b={[c[0], c[1] + P]} />
        </>
      )}
      <PuntoPx p={c} r={5} />
    </Lienzo>
  );
}

function AceleracionFigure({ beat }: { beat: number }) {
  if (beat === 0) {
    const c = at(230, 24);
    const px = dirRampa(ANG, 1, -72, 0);
    const n = dirRampa(ANG, 1, 0, 100);
    const py = dirRampa(ANG, 1, 0, -100);
    return (
      <Lienzo label="Perpendicular al plano, la normal compensa una parte del peso; paralela al plano queda la otra">
        <Rampa o={O} L={440} ang={ANG} label="α" />
        <Bloque p={at(230)} w={78} h={48} ang={ANG} />
        <Fuerza p={c} v={n} color={FZ.N} label="N" off={[-14, 4]} />
        <Fuerza p={c} v={py} color={FZ.P} label="mg cos α" off={[12, 2]} anchor="start" />
        <Fuerza p={c} v={px} color={FZ.a} label="mg sen α" off={[-10, 0]} anchor="end" />
        <PuntoPx p={c} r={5} />
      </Lienzo>
    );
  }
  return (
    <Grafica label="Aceleración en un plano liso según el ángulo: de cero a g" vista={{ xMin: -6, xMax: 100, yMin: -0.1, yMax: 1.2 }} xLabel="α" yLabel="a" xMarcas={[{ v: 30, label: "30°" }, { v: 90, label: "90°" }]} yMarcas={[{ v: 0.5, label: "g/2" }, { v: 1, label: "g" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.sin((x * Math.PI) / 180)} color={FZ.a} from={0} to={90} />
          <Segmento e={e} a={[30, 0]} b={[30, 0.5]} color={CAL.muted} dashed />
          <Segmento e={e} a={[0, 0.5]} b={[30, 0.5]} color={CAL.muted} dashed />
          <Punto e={e} x={30} y={0.5} color={CAL.ok} r={6} />
          <Punto e={e} x={90} y={1} color={CAL.ok} r={6} />
        </>
      )}
    </Grafica>
  );
}

function HorizontalFigure({ beat }: { beat: number }) {
  const c = at(230, 24);
  const F = 124;
  const par = dirRampa(ANG, 1, F * Math.cos(Math.PI / 6), 0);
  const per = dirRampa(ANG, 1, 0, -F * 0.5);
  return (
    <Lienzo label="Una fuerza horizontal sobre un bloque en un plano inclinado empuja a lo largo del plano y contra él">
      <Rampa o={O} L={440} ang={ANG} label="α" />
      <Bloque p={at(230)} w={78} h={48} ang={ANG} />
      <Fuerza p={c} v={[F, 0]} color={FZ.T} label="F" off={[16, 6]} />
      {beat >= 1 && (
        <>
          <Fuerza p={c} v={par} color={FZ.a} label="F cos α" off={[-8, -14]} />
          <Fuerza p={c} v={per} color={FZ.P} label="F sen α" off={[10, 20]} />
          <Linea a={[c[0] + par[0], c[1] + par[1]]} b={[c[0] + F, c[1]]} />
          <Linea a={[c[0] + per[0], c[1] + per[1]]} b={[c[0] + F, c[1]]} />
        </>
      )}
      <PuntoPx p={c} r={5} />
    </Lienzo>
  );
}

const LARGO = 280;
const RO = [90, 290] as const;

function RetoFigure({ ang, solved, onChange }: { ang: number; solved: boolean; onChange: (a: number) => void }) {
  const p = enRampa(RO, ang);
  const [x, y] = p(LARGO);
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: elegir la inclinación del plano para que el bloque baje con la aceleración pedida" interactive>
      <Rampa o={RO} L={LARGO} ang={ang} label="α" />
      <Bloque p={p(180)} w={62} h={40} ang={ang} label="m" />
      <Fuerza p={p(140, 20)} v={dirRampa(ang, 1, -62, 0)} color={FZ.a} label="a" off={[-10, -10]} />
      <Lectura x={28} y={22} w={110} lines={[`α = ${ang}°`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={q(x)}
        y={q(y)}
        label={`Inclinación del plano: ${ang}°`}
        color={color}
        step={LARGO / 10}
        onMove={(mx, my) => {
          const a = (Math.atan2(RO[1] - my, Math.max(1, mx - RO[0])) * 180) / Math.PI;
          const next = Math.min(R2.max, Math.max(R2.min, Math.round(a / R2.step) * R2.step));
          if (next !== ang) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function B02Plano() {
  const [state, setState] = useNotebookState("myt2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.ang) : null;
  return (
    <Leccion
      id="myt2-02"
      title="Plano inclinado"
      level={LEVEL}
      dudas={B02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Descomponer el peso",
          eyebrow: "ejes girados con el plano",
          textos: [
            <p key="a">En un plano inclinado conviene girar los ejes: uno <strong>paralelo</strong> al plano y otro <strong>perpendicular</strong>. Así la aceleración queda en un solo eje. El peso sigue siendo vertical, y hay que descomponerlo.</p>,
            <>
              <p>El ángulo entre el peso y la perpendicular al plano es el mismo ángulo α del plano:</p>
              <Formula tex={String.raw`P_{\parallel} = mg\,\mathrm{sen}\,\alpha`} />
              <Formula tex={String.raw`P_{\perp} = mg\cos\alpha`} />
              <Note tone="blue">Para no equivocarte, piensa en α = 0: la parte paralela tiene que desaparecer, y por eso lleva el seno.</Note>
            </>,
          ],
          figura: (beat) => <PesoFigure beat={beat} />,
        },
        {
          titulo: "Normal y aceleración",
          eyebrow: "plano sin rozamiento",
          textos: [
            <>
              <p>El bloque no se separa del plano: en la dirección perpendicular no hay aceleración.</p>
              <Formula tex={String.raw`N = mg\cos\alpha`} />
            </>,
            <>
              <p>En la dirección del plano solo queda una parte del peso, y la masa se simplifica:</p>
              <Formula tex={String.raw`mg\,\mathrm{sen}\,\alpha = ma \Rightarrow a = g\,\mathrm{sen}\,\alpha`} />
              <Note tone="blue">Vale también cuando el bloque sube después de lanzarlo: la aceleración sigue apuntando hacia abajo del plano y lo frena.</Note>
            </>,
          ],
          figura: (beat) => <AceleracionFigure beat={beat} />,
        },
        {
          titulo: "Fuerzas que no son paralelas al plano",
          eyebrow: "cambian también la normal",
          textos: [
            <p key="a">Si alguien empuja el bloque en <strong>horizontal</strong>, esa fuerza también se descompone en los ejes del plano.</p>,
            <>
              <p>Una parte empuja hacia arriba del plano y la otra aprieta el bloque contra él:</p>
              <Formula tex={String.raw`N = mg\cos\alpha + F\,\mathrm{sen}\,\alpha`} />
              <Formula tex={String.raw`F\cos\alpha - mg\,\mathrm{sen}\,\alpha = ma`} />
              <Note tone="red">Con una fuerza así, <M tex="N = mg\cos\alpha" /> ya no vale. La normal se despeja siempre del eje perpendicular.</Note>
            </>,
          ],
          figura: (beat) => <HorizontalFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un bloque en un plano inclinado",
        lead: <>Se conocen la masa, el ángulo y las fuerzas aplicadas, y se pide la aceleración, la normal o la fuerza que lo sujeta.</>,
        caption: "Sirve igual con rozamiento; solo se añade una fuerza en el eje paralelo.",
        steps: [
          { tex: String.raw`mg\,\mathrm{sen}\,\alpha,\quad mg\cos\alpha`, reason: "Ejes paralelo y perpendicular al plano, y peso descompuesto en ellos." },
          { tex: String.raw`N - mg\cos\alpha + \sum F_{\perp} = 0`, reason: "Eje perpendicular: sin aceleración. De aquí sale la normal." },
          { tex: String.raw`\sum F_{\parallel} = ma`, reason: "Eje paralelo, con sentido positivo el del movimiento." },
          { tex: String.raw`a = 0 \Rightarrow F = mg\,\mathrm{sen}\,\alpha`, reason: "Si se pide la fuerza paralela que lo mantiene quieto, se iguala a cero la aceleración." },
        ],
      }}
      reto={{
        titulo: "Reto: elige la inclinación",
        lead: <>El plano no tiene rozamiento. Inclínalo hasta que el bloque baje con <M tex="a = 5" /> m/s². Toma <M tex="g = 10" /> m/s².</>,
        caption: "Arrastra el vértice superior del plano (de 5° en 5°).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure ang={state.ang} solved={result?.ok === true} onChange={(ang) => setState({ ang, checked: false })} />,
      }}
    />
  );
}
