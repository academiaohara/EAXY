"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, polar } from "./capas";
import { EM } from "./espira";
import { LEVEL, R4, campoCoaxial, checkR4, num } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";
import { Linea, Marca } from "./tema5-piezas";

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: enRango(s.r, R4.min, R4.max, R4.paso) ? s.r : R4.inicial, checked: s.checked === true };
};

function CurvaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Curva de Ampère alrededor de un hilo">
      <Linea cx={220} cy={160} r={110} sale angulos={[30, 150, 270]} />
      <Marca x={220} y={160} sale r={16} />
      <T x={220} y={200} size={18} bold color={EM.I}>I</T>
      {beat >= 1 && <circle cx={220} cy={160} r={110} fill="none" stroke={CAL.p} strokeWidth={3} strokeDasharray="8 6" />}
      {beat >= 1 && <T x={392} y={66} size={18} bold color={CAL.p}>curva de radio r</T>}
      {beat >= 2 && <T x={406} y={170} size={19} bold>B · 2πr = μ₀I</T>}
    </Lienzo>
  );
}

const GRAF = { x: 270, y: 260 };
/** Sección de un conductor macizo de radio a y gráfica B(r). */
function MacizoFigure({ beat }: { beat: number }) {
  const r = beat === 0 ? 0.6 : 1.6;
  const X = (u: number) => GRAF.x + u * 56;
  const Y = (b: number) => GRAF.y - b * 170;
  return (
    <Lienzo label="Campo dentro y fuera de un conductor macizo">
      <Capas cx={120} cy={150} escala={56} capas={[{ a: 1, tipo: "conductor" }]} radios={[{ r: 1, texto: "a", ang: 160 }]} gauss={{ r }} />
      <T x={120} y={292} size={17} bold color={CAL.p}>{beat === 0 ? "curva dentro: r < a" : "curva fuera: r > a"}</T>
      <line x1={GRAF.x} y1={GRAF.y} x2={466} y2={GRAF.y} stroke={CAL.axis} strokeWidth={1.6} />
      <line x1={GRAF.x} y1={GRAF.y} x2={GRAF.x} y2={60} stroke={CAL.axis} strokeWidth={1.6} />
      <T x={460} y={282} size={17}>r</T>
      <T x={256} y={70} size={17} bold color={EM.B}>B</T>
      <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(1)} stroke={EM.B} strokeWidth={3.5} />
      {beat >= 1 && <path d={Array.from({ length: 21 }, (_, k) => 1 + k * 0.12).map((u, k) => `${k ? "L" : "M"}${q(X(u))},${q(Y(1 / u))}`).join(" ")} fill="none" stroke={EM.B} strokeWidth={3.5} />}
      <line x1={X(1)} y1={GRAF.y} x2={X(1)} y2={Y(1)} stroke={CAL.muted} strokeDasharray="5 5" />
      <T x={X(1)} y={282} size={17}>a</T>
      <circle cx={q(X(r))} cy={q(Y(r <= 1 ? r : 1 / r))} r={6} fill={CAL.p} />
    </Lienzo>
  );
}

const COAX = [{ a: 1, tipo: "conductor" }, { de: 2, a: 3, tipo: "conductor" }] as const;
function Corrientes({ cx, cy, escala }: { cx: number; cy: number; escala: number }) {
  return (
    <g>
      <Marca x={cx} y={cy} sale r={11} />
      {[0, 90, 180, 270].map((a) => {
        const [x, y] = polar(cx, cy, 2.5 * escala, a);
        return <Marca key={a} x={x} y={y} sale={false} r={10} />;
      })}
    </g>
  );
}

function CoaxialFigure({ beat }: { beat: number }) {
  const r = [1.5, 2.5, 3.5][beat] ?? 1.5;
  const rotulo = ["encierra I", "I menos una parte", "encierra I − I = 0"][beat] ?? "";
  return (
    <Lienzo label="Cable coaxial con corrientes opuestas">
      <Capas cx={180} cy={160} escala={40} capas={COAX} gauss={{ r }} />
      <Corrientes cx={180} cy={160} escala={40} />
      <T x={394} y={80} size={17} bold color={EM.I}>centro: I sale</T>
      <T x={394} y={110} size={17} bold color={EM.I}>tubo: I entra</T>
      <T x={394} y={230} size={16} bold color={CAL.p}>{rotulo}</T>
    </Lienzo>
  );
}

export default function E04Ampere() {
  const [state, setState] = useNotebookState("oye5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.r) : null;
  const cx = 170;
  const cy = 160;
  const escala = 40;
  const [px, py] = polar(cx, cy, state.r * escala, 45);
  const mitad = campoCoaxial(state.r);
  return (
    <Leccion id="oye5-04" title="Ley de Ampère: cilindro, tubo y coaxial" level={LEVEL} dudas={E04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La ley de Ampère", eyebrow: "corriente encerrada",
          textos: [
            <p key="a">Con un hilo, las líneas de B son círculos.</p>,
            <Fragment key="b">
              <p>Ampère: la circulación de B en una curva cerrada depende solo de la corriente que la atraviesa.</p>
              <Formula tex={String.raw`\oint \vec B \cdot d\vec l = \mu_0 I_{enc}`} />
            </Fragment>,
            <Fragment key="c">
              <p>En un círculo centrado en el eje, B es tangente y constante:</p>
              <Formula tex={String.raw`B = \dfrac{\mu_0 I_{enc}}{2\pi r}`} />
            </Fragment>,
          ],
          figura: (beat) => <CurvaFigure beat={beat} />,
        },
        {
          titulo: "Conductor macizo", eyebrow: "dentro y fuera",
          textos: [
            <Fragment key="a">
              <p>Dentro, con la corriente repartida por igual, solo cuenta la parte de área πr²:</p>
              <Formula tex={String.raw`I_{enc} = I\,\dfrac{r^2}{a^2} \Rightarrow B = \dfrac{\mu_0 I r}{2\pi a^2}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Fuera se encierra toda, como en un hilo:</p>
              <Formula tex={String.raw`B = \dfrac{\mu_0 I}{2\pi r}`} />
              <Note tone="purple">El máximo está en la superficie.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MacizoFigure beat={beat} />,
        },
        {
          titulo: "Coaxial y tubo", eyebrow: "restar corrientes",
          textos: [
            <p key="a">Entre los dos conductores solo se encierra la corriente del centro.</p>,
            <Fragment key="b">
              <p>En el tubo, de radios b y c, se resta la fracción de su área que queda dentro:</p>
              <Formula tex={String.raw`I_{enc} = I - I\,\dfrac{r^2 - b^2}{c^2 - b^2}`} />
            </Fragment>,
            <p key="c">Fuera, las dos corrientes se anulan y B = 0.</p>,
          ],
          figura: (beat) => <CoaxialFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Ampère por regiones",
        lead: "Se conocen los radios, las corrientes y sus sentidos. Se pide B a cada distancia del eje.",
        caption: "Una región, una curva y una corriente encerrada.",
        steps: [
          { tex: String.raw`\oint \vec B \cdot d\vec l = B\,2\pi r`, reason: "Curva circular centrada en el eje." },
          { tex: String.raw`J = \dfrac{I}{\pi (c^2 - b^2)}`, reason: "Densidad de corriente de cada conductor." },
          { tex: String.raw`I_{enc} = \sum \pm J \cdot A_{dentro}`, reason: "Solo el área que queda dentro de la curva." },
          { tex: String.raw`B = \dfrac{\mu_0 I_{enc}}{2\pi r}`, reason: "Su signo da el sentido de giro." },
        ],
      }}
      reto={{
        titulo: "Reto: la mitad de campo",
        lead: <>Coaxial: centro de radio 1 y tubo de 2 a 3. Lleva la curva adonde B valga, <strong>fuera del conductor central</strong>, la <strong>mitad que en su superficie</strong>.</>,
        caption: "Arrastra el punto de la curva.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: curva de Ampère en un coaxial" interactive>
            <Capas cx={cx} cy={cy} escala={escala} capas={COAX} />
            <Corrientes cx={cx} cy={cy} escala={escala} />
            <circle cx={cx} cy={cy} r={q(state.r * escala)} fill="none" stroke={CAL.p} strokeWidth={2.6} strokeDasharray="7 5" />
            <DraggablePoint x={px} y={py} label={`Curva de Ampère: radio ${num(state.r)}`} step={R4.paso * escala}
              onMove={(x, y) => setState({ r: Math.max(R4.min, Math.min(R4.max, Math.round(Math.hypot(x - cx, y - cy) / escala / R4.paso) * R4.paso)), checked: false })} />
            <T x={410} y={70} size={18} bold color={CAL.p}>r = {num(state.r)}</T>
            <T x={410} y={116} size={16} bold color={EM.B}>B/B(1)</T>
            <rect x={395} y={130} width={30} height={140} fill="#fff" stroke={CAL.muted} />
            <rect x={395} y={q(270 - 140 * mitad)} width={30} height={q(140 * mitad)} fill={EM.B} />
            <line x1={390} y1={200} x2={430} y2={200} stroke={CAL.ink} strokeDasharray="4 3" />
            <T x={448} y={205} size={15}>1/2</T>
          </Lienzo>
        ),
      }}
    />
  );
}
