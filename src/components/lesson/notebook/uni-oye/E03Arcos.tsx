"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EM } from "./espira";
import { LEVEL, R3, checkR3, type Lado } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";
import { Arco, Fl, Guia, Marca, Punto, Tramo } from "./tema5-piezas";

type State = { k: number; lado: Lado; checked: boolean };
const INITIAL: State = { k: R3.inicial.k, lado: R3.inicial.lado, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: enRango(s.k, R3.min, R3.max, 1) ? s.k : INITIAL.k, lado: s.lado === "mismo" ? "mismo" : "opuesto", checked: s.checked === true };
};

function BiotFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada trozo de hilo aporta un campo">
      <Arco cx={220} cy={240} r={150} a0={30} a1={150} />
      <Punto x={220} y={240} texto="O" />
      <Fl x={220} y={90} dx={-48} dy={0} color={EM.I} width={6} label="dl" lx={190} ly={66} />
      {beat >= 1 && <Guia a={[220, 240]} b={[220, 96]} texto="R" dx={16} dy={10} />}
      {beat >= 2 && <Marca x={270} y={240} sale r={14} color={EM.B} />}
      {beat >= 2 && <T x={316} y={246} size={19} bold color={EM.B}>dB sale</T>}
    </Lienzo>
  );
}

function ArcosFigure({ beat }: { beat: number }) {
  const casos = [{ a: 360, t: "espira: μ₀I/(2R)" }, { a: 180, t: "media: μ₀I/(4R)" }, { a: 90, t: "cuarto: μ₀I/(8R)" }];
  const c = casos[beat] ?? casos[0]!;
  return (
    <Lienzo label="Fracciones de espira">
      {beat === 0 ? (
        <g><Arco cx={240} cy={140} r={90} a0={0} a1={180} /><Arco cx={240} cy={140} r={90} a0={180} a1={360} /></g>
      ) : (
        <Arco cx={240} cy={beat === 1 ? 190 : 210} r={beat === 1 ? 110 : 140} a0={beat === 1 ? 0 : 45} a1={beat === 1 ? 180 : 135} />
      )}
      <Punto x={240} y={beat === 0 ? 140 : beat === 1 ? 190 : 210} texto="O" />
      <T x={240} y={296} size={20} bold color={EM.B}>{c.t}</T>
    </Lienzo>
  );
}

function SumaArcosFigure({ beat }: { beat: number }) {
  const o: [number, number] = [240, 190];
  return (
    <Lienzo label="Dos arcos y dos tramos rectos">
      <Arco cx={o[0]} cy={o[1]} r={140} a0={180} a1={0} />
      <Tramo a={[380, 190]} b={[310, 190]} />
      <Arco cx={o[0]} cy={o[1]} r={70} a0={0} a1={180} />
      <Tramo a={[170, 190]} b={[100, 190]} />
      <Punto x={o[0]} y={o[1]} texto="O" />
      {beat >= 1 && <T x={240} y={242} size={17} color={CAL.muted} bold>rectos: no aportan</T>}
      {beat >= 2 && <Marca x={120} y={262} sale={false} r={11} color={EM.B} />}
      {beat >= 2 && <T x={190} y={268} size={17} bold color={EM.B}>grande: entra</T>}
      {beat >= 2 && <Marca x={296} y={262} sale r={11} color={EM.B} />}
      {beat >= 2 && <T x={372} y={268} size={17} bold color={EM.B}>pequeño: sale</T>}
    </Lienzo>
  );
}

export default function E03Arcos() {
  const [state, setState] = useNotebookState("oye5-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.k, state.lado) : null;
  const R = 40;
  const big = state.k * R;
  const o: [number, number] = [190, 182];
  const abajo = state.lado === "opuesto";
  return (
    <Leccion id="oye5-03" title="Arcos y espiras" level={LEVEL} dudas={E03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Biot y Savart", eyebrow: "trozo a trozo",
          textos: [
            <Fragment key="a">
              <p>Cada trocito de hilo crea un campo:</p>
              <Formula tex={String.raw`d\vec B = \dfrac{\mu_0 I}{4\pi}\,\dfrac{d\vec l \times \hat r}{r^2}`} />
            </Fragment>,
            <p key="b">En un arco, todos los trozos están a la misma distancia R de O y son perpendiculares al radio.</p>,
            <Fragment key="c">
              <p>Todos apuntan igual, así que solo hay que sumar longitudes: la del arco es Rθ.</p>
              <Formula tex={String.raw`B = \dfrac{\mu_0 I\,\theta}{4\pi R}`} />
            </Fragment>,
          ],
          figura: (beat) => <BiotFigure beat={beat} />,
        },
        {
          titulo: "Fracciones de espira", eyebrow: "θ en radianes",
          textos: [
            <p key="a">Vuelta completa, θ = 2π.</p>,
            <p key="b">Media vuelta, θ = π: la mitad que la espira.</p>,
            <p key="c">Un cuarto, θ = π/2: la cuarta parte.</p>,
          ],
          figura: (beat) => <ArcosFigure beat={beat} />,
        },
        {
          titulo: "Sumar y restar", eyebrow: "circuitos por tramos",
          textos: [
            <p key="a">Los circuitos de examen mezclan arcos y tramos rectos con el mismo centro O.</p>,
            <p key="b">Un tramo recto cuya recta pasa por O no crea campo en O.</p>,
            <Fragment key="c">
              <p>Cada arco suma o resta según su giro. Aquí gana el pequeño.</p>
              <Note tone="red">Antihorario alrededor de O: sale. Horario: entra.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SumaArcosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: B en el centro",
        lead: "Se conocen la corriente, los radios y los ángulos. Se pide B en el centro.",
        caption: "Primero el sentido de cada arco; luego la suma.",
        steps: [
          { tex: String.raw`d\vec l \parallel \hat r \Rightarrow d\vec B = 0`, reason: "Se descartan los tramos que apuntan al centro." },
          { tex: String.raw`B_i = \dfrac{\mu_0 I\,\theta_i}{4\pi R_i}`, reason: "Un término por arco, con θ en radianes." },
          { tex: String.raw`\vec B = \sum \pm B_i\,\hat k`, reason: "Más si gira antihorario; menos si gira horario." },
        ],
      }}
      reto={{
        titulo: "Reto: deja la octava parte",
        lead: <>El arco pequeño tiene radio R. Elige el radio grande y el lado del arco pequeño para que en O quede <strong>B = μ₀I/(8R)</strong>.</>,
        caption: "Arrastra el punto del arco grande y pulsa el lado.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: circuito de dos semicircunferencias" interactive>
            <Arco cx={o[0]} cy={o[1]} r={big} a0={180} a1={0} punta={false} />
            {abajo ? <Arco cx={o[0]} cy={o[1]} r={R} a0={360} a1={180} /> : <Arco cx={o[0]} cy={o[1]} r={R} a0={0} a1={180} />}
            <Tramo a={[o[0] + big, o[1]]} b={[o[0] + R, o[1]]} punta={false} />
            <Tramo a={[o[0] - R, o[1]]} b={[o[0] - big, o[1]]} punta={false} />
            <Fl x={o[0] - 10} y={o[1] - big} dx={30} dy={0} color={EM.I} width={3} label="I" lx={o[0] + 34} ly={o[1] - big - 8} />
            <Punto x={o[0]} y={o[1]} texto="O" />
            <DraggablePoint x={o[0] + big} y={o[1]} label={`Radio grande: ${state.k} R`} step={R}
              onMove={(x) => setState((s) => ({ ...s, k: Math.max(R3.min, Math.min(R3.max, Math.round((x - o[0]) / R))), checked: false }))} />
            <T x={420} y={60} size={18} bold>radio: {state.k}R</T>
            <BotonSvg x={350} y={240} w={118} label={`Arco pequeño: ${abajo ? "abajo" : "arriba"}`} text={abajo ? "abajo" : "arriba"}
              onPress={() => setState((s) => ({ ...s, lado: s.lado === "mismo" ? "opuesto" : "mismo", checked: false }))} />
            <T x={409} y={228} size={16} color={CAL.muted}>arco pequeño</T>
          </Lienzo>
        ),
      }}
    />
  );
}
