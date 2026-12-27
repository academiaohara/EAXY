"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreX, Curva, Grafica, Horizontal } from "../uni-calc/grafica";
import { CAL, Hoja, Leccion, Pulsador, T, levelEmpresa, n } from "./dibujo";
import { Barra, Columna, R } from "./tema4-piezas";
import { BANCOS_5, INICIAL_5, META_5, RE_5, checkR5, pct, rf, type R5 } from "./tema4";
import { D05_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 5. Rentabilidad financiera y apalancamiento. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return (s.banco === 0 || s.banco === 1) && typeof s.deuda === "number" && s.deuda >= 0 && s.deuda <= 3 && s.deuda % 0.25 === 0 ? { banco: s.banco, deuda: s.deuda, checked: s.checked === true } : INITIAL;
};

const R_E = <>R<sub>e</sub></>;
const R_F = <>R<sub>f</sub></>;

function ReformaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Sin deuda, los socios ganan el 20 %; con la mitad prestada al 10 %, ganan el 30 %">
      <T x={112} y={26} size={19} bold>Sin deuda</T>
      <Columna x={24} y={136} w={80} px={5} size={18} trozos={[{ n: "socios 20", v: 20, color: CAL.ok }]} />
      <Columna x={122} y={156} w={80} px={20} size={18} trozos={[{ n: "4", v: 4, color: CAL.ok }]} />
      <T x={64} y={262} size={18} color={CAL.muted}>se pone</T>
      <T x={162} y={262} size={18} color={CAL.muted}>se gana</T>
      <R x={112} y={298} size={22} bold color={CAL.ok}>R_f = 4/20 = 20 %</R>
      {beat >= 1 && (
        <>
          <path d="M 236 20 V 300" stroke={CAL.grid} strokeWidth={1.6} />
          <T x={362} y={26} size={19} bold>Con deuda al 10 %</T>
          <Columna x={264} y={36} w={90} px={5} size={18} trozos={[{ n: "banco 20", v: 20, color: CAL.g }, { n: "socios 20", v: 20, color: CAL.ok }]} />
          <Columna x={374} y={76} w={90} px={20} size={18} trozos={[{ n: "banco 2", v: 2, color: CAL.g }, { n: "socios 6", v: 6, color: CAL.ok }]} />
          <T x={309} y={262} size={18} color={CAL.muted}>se pone</T>
          <T x={419} y={262} size={18} color={CAL.muted}>se gana</T>
          <R x={362} y={298} size={22} bold color={CAL.ok}>R_f = 6/20 = 30 %</R>
        </>
      )}
    </Hoja>
  );
}

const V_DEUDA = { xMin: 0, xMax: 3.3, yMin: -15, yMax: 55 };

function PalancaFigure({ beat }: { beat: number }) {
  const lineas = [
    { re: 0.2, c: CAL.ok, y: 45 },
    { re: 0.1, c: CAL.muted, y: 13 },
    { re: 0.05, c: CAL.bad, y: -4 },
  ];
  return (
    <Grafica label="Rentabilidad financiera según la deuda, con el dinero prestado al 10 %: sube si el activo rinde el 20 % y baja si rinde el 5 %" vista={V_DEUDA} xLabel="FA/FP" yLabel="R_f (%)">
      {(e) => (
        <>
          {lineas.slice(0, beat + 1).map((l) => (
            <g key={l.re}>
              <Curva e={e} f={(x) => rf(l.re, 0.1, x) * 100} to={3} color={l.c} width={3.2} />
              <R x={e.X(l.re === 0.05 ? 2 : 1.62)} y={l.re === 0.05 ? e.Y(-13) : e.Y(rf(l.re, 0.1, 1.62) * 100) - 12} size={18} bold anchor={l.re === 0.1 ? "start" : "end"} color={l.c}>{`R_e = ${l.re * 100} %`}</R>
            </g>
          ))}
          <T x={e.X(3.2)} y={e.Y(24)} size={17} anchor="end" color={CAL.muted}>deuda al 10 %</T>
        </>
      )}
    </Grafica>
  );
}

function RiesgoFigure({ beat }: { beat: number }) {
  const Y = 214;
  const px = 2.8;
  const lado = (x: number, t: string, bueno: number, malo: number) => (
    <g>
      <T x={x} y={28} size={19} bold>{t}</T>
      <path d={`M ${x - 100} ${Y} H ${x + 100}`} stroke={CAL.axis} strokeWidth={1.8} />
      <Barra x={x - 44} y={Y} h={bueno * px} w={58} n={`${bueno} %`} size={20} color={CAL.ok} />
      <Barra x={x + 44} y={Y} h={malo * px} w={58} n={`${String(malo).replace("-", "−")} %`} size={20} color={malo < 0 ? CAL.bad : CAL.g} />
      <T x={x - 44} y={288} size={18}>año bueno</T>
      <T x={x + 44} y={288} size={18}>año malo</T>
    </g>
  );
  return (
    <Hoja label="Sin deuda, los socios ganan 20 % o 5 %; con tres euros prestados por cada uno propio, 50 % o −10 %">
      {lado(120, "Sin deuda", 20, 5)}
      {beat >= 1 && lado(360, "FA/FP = 3; al 10 %", 50, -10)}
    </Hoja>
  );
}

export default function D05Financiera() {
  const [state, setState] = useNotebookState("emp4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const i = BANCOS_5[state.banco]!;
  const c = result?.ok ? CAL.ok : CAL.p;
  const f = (x: number) => rf(RE_5, i, x) * 100;
  return (
    <Leccion
      id="emp4-05"
      title="Rentabilidad financiera y apalancamiento"
      level={levelEmpresa(4)}
      dudas={D05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Lo que ganan los socios",
          eyebrow: "ganar con dinero prestado",
          figura: (beat) => <ReformaFigure beat={beat} />,
          textos: [
            <p key="a">Compras un local de 20 000 € con tu dinero y rinde el 20 %: ganas 4000 €. La <strong>rentabilidad financiera</strong> ({R_F}) divide el BAT entre los fondos propios (FP): 20 %.</p>,
            <div key="b">
              <p>Ahora pides otros 20 000 € al 10 % y compras dos. Ganan 8000 €, 2000 son para el banco y te quedan 6000: el 30 % de lo que pusiste.</p>
              <Note>Sin deuda, {R_F} = {R_E}.</Note>
            </div>,
          ],
        },
        {
          titulo: "El efecto palanca",
          eyebrow: "apalancamiento financiero",
          figura: (beat) => <PalancaFigure beat={beat} />,
          textos: [
            <p key="a">Si el activo rinde más de lo que cuesta la deuda, {R_E} {">"} i, cada euro prestado deja algo a los socios. El <strong>apalancamiento es positivo</strong> y {R_F} sube con la deuda.</p>,
            <p key="b">Si rinde justo lo que cuesta, endeudarse da igual.</p>,
            <p key="c">Si rinde menos, {R_E} {"<"} i, los socios ponen de lo suyo para pagar al banco. El <strong>apalancamiento es negativo</strong>: más deuda, menos {R_F}.</p>,
          ],
        },
        {
          titulo: "La palanca va en los dos sentidos",
          eyebrow: "rentabilidad y riesgo",
          figura: (beat) => <RiesgoFigure beat={beat} />,
          textos: [
            <p key="a">El mismo negocio puede rendir el 20 % un año bueno y el 5 % uno malo. Sin deuda, los socios ganan siempre algo.</p>,
            <div key="b">
              <p>Con 3 € prestados por cada euro propio, el año bueno ganan el 50 %, pero el malo pierden el 10 %.</p>
              <Note tone="red">Apalancamiento positivo no quiere decir «endéudate sin límite». Los intereses se pagan también los años malos, y el banco sube el tipo cuando ve mucha deuda.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Con el BAIT, los fondos propios (FP), los ajenos (FA) y su coste i, antes de impuestos.",
        caption: "Los dos caminos dan lo mismo: sirven para comprobar la cuenta.",
        steps: [
          { tex: String.raw`R_e = \dfrac{BAIT}{A} = \dfrac{BAIT}{FP + FA}`, reason: "Sumamos los fondos para tener el activo y calculamos su rentabilidad." },
          { tex: String.raw`BAT = BAIT - i \cdot FA`, reason: "Restamos los intereses, que se pagan por los fondos ajenos." },
          { tex: String.raw`R_f = \dfrac{BAT}{FP}`, reason: "Dividimos entre lo que han puesto los socios." },
          { tex: String.raw`R_f = R_e + (R_e - i) \cdot \dfrac{FA}{FP}`, reason: "O usamos esta fórmula, que separa el efecto de la deuda." },
          { tex: String.raw`R_e > i \Rightarrow R_f > R_e`, reason: "Comparamos el rendimiento con el coste de la deuda para saber el signo del apalancamiento." },
        ],
      }}
      reto={{
        titulo: "Reto: usa bien la palanca",
        lead: "El activo de una empresa rinde el 14 %. Elige banco y nivel de deuda para que los socios ganen justo el 26 %.",
        caption: "Pulsa el banco para cambiarlo y arrastra el punto por la recta.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: rentabilidad financiera según la deuda, con un punto que se arrastra"
            interactive
            vista={{ xMin: 0, xMax: 3.3, yMin: 0, yMax: 46 }}
            xLabel="FA/FP"
            yLabel="R_f (%)"
            overlay={(e) => (
              <>
                <Pulsador x={e.X(0.12)} y={e.Y(44)} w={172} h={34} size={18} texto={`presta al ${i * 100} %`} label="Banco" ok={result?.ok} onPress={() => setState((s) => ({ ...s, banco: 1 - s.banco, checked: false }))} />
                <ArrastreX e={e} x={state.deuda} f={f} min={0} max={3} paso={0.25} color={c} label={`Deuda: FA/FP = ${n(state.deuda)}`} onChange={(deuda) => setState((s) => ({ ...s, deuda, checked: false }))} />
              </>
            )}
          >
            {(e) => (
              <>
                <Horizontal e={e} y={META_5 * 100} color={CAL.g} />
                <T x={e.X(3.25)} y={e.Y(META_5 * 100) + 20} size={18} bold anchor="end" color={CAL.g}>meta: 26 %</T>
                <Curva e={e} f={f} to={3} color={state.banco ? CAL.ok : CAL.bad} width={3.2} />
                <R x={e.X(3.25)} y={e.Y(41.5)} size={18} bold anchor="end" color={c}>{`FA/FP = ${n(state.deuda)}; R_f = ${pct(f(state.deuda) / 100)}`}</R>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
