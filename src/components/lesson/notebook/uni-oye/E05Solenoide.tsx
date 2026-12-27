"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { polar } from "./capas";
import { EM, Solenoide } from "./espira";
import { LEVEL, R5, checkR5, num } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";
import { Fl, Marca } from "./tema5-piezas";

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: enRango(s.r, R5.min, R5.max, R5.paso) ? s.r : R5.inicial, checked: s.checked === true };
};

function SolFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Solenoide y rectángulo de Ampère">
      <Solenoide x={60} y={150} w={360} r={56} vueltas={14} />
      {[124, 176].map((y) => <Fl key={y} x={130} y={y} dx={200} dy={0} width={3} />)}
      <T x={448} y={156} size={22} bold color={EM.B}>B</T>
      {beat >= 1 && <rect x={170} y={52} width={140} height={98} fill="none" stroke={CAL.p} strokeWidth={3} strokeDasharray="8 6" />}
      {beat >= 1 && <T x={240} y={42} size={17} bold color={CAL.p}>lado de longitud h; fuera, B = 0</T>}
      {beat >= 2 && <T x={240} y={256} size={20} bold>B h = μ₀ (n h) I</T>}
      <T x={240} y={296} size={17} color={CAL.muted}>longitud ℓ; N espiras</T>
    </Lienzo>
  );
}

/** Toroide visto desde arriba: núcleo entre a y b, con la corriente que sube por dentro y baja por fuera. */
function Toroide({ cx, cy, a, b }: { cx: number; cy: number; a: number; b: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={q((a + b) / 2)} fill="none" stroke="#cbd5e1" strokeWidth={b - a} />
      <circle cx={cx} cy={cy} r={a} fill="none" stroke={CAL.muted} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={b} fill="none" stroke={CAL.muted} strokeWidth={1.5} />
      {Array.from({ length: 12 }, (_, k) => {
        const [x0, y0] = polar(cx, cy, a, k * 30);
        const [x1, y1] = polar(cx, cy, b, k * 30);
        return (
          <g key={k}>
            <Marca x={x0} y={y0} sale r={6} />
            <Marca x={x1} y={y1} sale={false} r={6} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={3} fill={CAL.ink} />
    </g>
  );
}

function ToroideFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Toroide visto desde arriba">
      <Toroide cx={190} cy={160} a={70} b={130} />
      {beat >= 1 && <circle cx={190} cy={160} r={100} fill="none" stroke={CAL.p} strokeWidth={3} strokeDasharray="8 6" />}
      {beat >= 1 && <T x={404} y={90} size={18} bold color={CAL.p}>curva: radio r</T>}
      {beat >= 2 && <T x={404} y={170} size={18} bold color={EM.B}>encierra N·I</T>}
      {beat >= 2 && <T x={404} y={230} size={17}>agujero y fuera:</T>}
      {beat >= 2 && <T x={404} y={254} size={17} bold>B = 0</T>}
    </Lienzo>
  );
}

function FlujoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Sección del núcleo del toroide">
      <line x1={70} y1={40} x2={70} y2={270} stroke={CAL.muted} strokeDasharray="8 6" strokeWidth={1.8} />
      <T x={70} y={294} size={16} color={CAL.muted}>eje</T>
      <rect x={170} y={80} width={180} height={150} fill={CAL.fTint} stroke={CAL.ink} strokeWidth={3} />
      {beat >= 0 && [190, 212, 262, 294, 330].map((x) => <Marca key={x} x={x} y={120} sale={false} r={7} color={EM.B} />)}
      <T x={170} y={256} size={18} bold>a</T>
      <T x={350} y={256} size={18} bold>b</T>
      <T x={374} y={160} size={18} bold>c</T>
      {beat >= 1 && <rect x={226} y={80} width={16} height={150} fill={CAL.gTint} stroke={CAL.g} strokeWidth={2} />}
      {beat >= 1 && <T x={234} y={64} size={17} bold color={CAL.g}>franja c·dr</T>}
    </Lienzo>
  );
}

export default function E05Solenoide() {
  const [state, setState] = useNotebookState("oye5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.r) : null;
  const cx = 190;
  const cy = 160;
  const u = 32;
  const [px, py] = polar(cx, cy, state.r * u, 45);
  return (
    <Leccion id="oye5-05" title="Solenoide y toroide" level={LEVEL} dudas={E05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El solenoide", eyebrow: "campo uniforme",
          textos: [
            <p key="a">Muchas espiras juntas: dentro, B es casi uniforme y paralelo al eje.</p>,
            <p key="b">Se toma un rectángulo de Ampère con un lado dentro y otro fuera.</p>,
            <Fragment key="c">
              <p>Encierra n h espiras, con n = N/ℓ:</p>
              <Formula tex={String.raw`B = \mu_0 n I = \dfrac{\mu_0 N I}{\ell}`} />
            </Fragment>,
          ],
          figura: (beat) => <SolFigure beat={beat} />,
        },
        {
          titulo: "El toroide", eyebrow: "solenoide cerrado",
          textos: [
            <p key="a">La corriente sube por la cara interior y baja por la exterior.</p>,
            <p key="b">La curva de Ampère es un círculo de radio r dentro del núcleo.</p>,
            <Fragment key="c">
              <p>Atraviesan la curva N corrientes iguales:</p>
              <Formula tex={String.raw`B = \dfrac{\mu_0 N I}{2\pi r}`} />
            </Fragment>,
          ],
          figura: (beat) => <ToroideFigure beat={beat} />,
        },
        {
          titulo: "Flujo y autoinducción", eyebrow: "sección rectangular",
          textos: [
            <p key="a">Sección de radios a y b y altura c. B no es uniforme: cae como 1/r.</p>,
            <Fragment key="b">
              <p>Se integra por franjas y el flujo de una espira da:</p>
              <Formula tex={String.raw`\Phi = \dfrac{\mu_0 N I c}{2\pi}\ln\dfrac{b}{a}`} />
              <Note tone="red">La autoinducción es L = NΦ/I.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FlujoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: B y L",
        lead: "Se conocen las espiras, la corriente y las medidas. Se pide B y, a veces, L.",
        caption: "En el toroide B depende de r; en el solenoide largo, no.",
        steps: [
          { tex: String.raw`B\,\ell_{curva} = \mu_0 I_{enc}`, reason: "Ampère en el rectángulo o en el círculo." },
          { tex: String.raw`I_{enc} = N_{enc}\, I`, reason: "Se cuentan las veces que la corriente atraviesa la curva." },
          { tex: String.raw`\Phi = \int B\, dS`, reason: "Flujo en la sección de una espira." },
          { tex: String.raw`L = \dfrac{N \Phi}{I}`, reason: "Flujo total entre la corriente." },
        ],
      }}
      reto={{
        titulo: "Reto: dos tercios de campo",
        lead: <>Toroide de radios 2 y 4. Coloca P donde B valga <strong>2/3 del valor que tiene en r = 2</strong>.</>,
        caption: "Arrastra P desde el eje hacia fuera.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: punto P en un toroide" interactive>
            <Toroide cx={cx} cy={cy} a={2 * u} b={4 * u} />
            <line x1={cx} y1={cy} x2={q(cx + 5 * u * 0.7071)} y2={q(cy - 5 * u * 0.7071)} stroke={CAL.p} strokeDasharray="5 5" />
            <DraggablePoint x={px} y={py} label={`Punto P: r = ${num(state.r)}`} step={R5.paso * u}
              onMove={(x, y) => setState({ r: Math.max(R5.min, Math.min(R5.max, Math.round(Math.hypot(x - cx, y - cy) / u / R5.paso) * R5.paso)), checked: false })} />
            <T x={410} y={90} size={20} bold color={CAL.p}>r = {num(state.r)}</T>
            <T x={410} y={240} size={16}>radios 2 y 4</T>
          </Lienzo>
        ),
      }}
    />
  );
}
