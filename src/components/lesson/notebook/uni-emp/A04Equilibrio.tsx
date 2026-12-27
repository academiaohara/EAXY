"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreY, Punto, Segmento, type Ejes } from "../uni-calc/grafica";
import { CAL, Leccion, levelEmpresa, q } from "./dibujo";
import { DEM, DEM_4, INICIAL_4, OFE, OFE_4, cantidad, checkR4, type CurvaQ, type R4 } from "./tema1";
import { Caja, Guias, Linea, Mercado, Quiebra, Tx } from "./tema1-piezas";
import { A04_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 4. Equilibrio, excedente y escasez. */

const r = String.raw;
type State = R4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.pe, 2, 13) && enRango(s.pf, 2, 13) ? { pe: s.pe, pf: s.pf, checked: s.checked === true } : INITIAL;
};

/** Un precio fijado y la distancia entre lo que se pide y lo que se ofrece, rotulada sobre la propia línea. */
export function Brecha({ e, d, o, p, color, arriba, texto, dx = 0 }: { e: Ejes; d: CurvaQ; o: CurvaQ; p: number; color: string; arriba: boolean; texto: string; dx?: number }) {
  const [a, b] = [cantidad(d, p), cantidad(o, p)];
  const medio = q((e.X(a) + e.X(b)) / 2);
  return (
    <g>
      <Segmento e={e} a={[0, p]} b={[Math.min(a, b), p]} color={CAL.muted} width={1.6} dashed />
      <Guias e={e} x={a} p={p} soloQ />
      <Guias e={e} x={b} p={p} soloQ />
      <Segmento e={e} a={[a, p]} b={[b, p]} color={color} width={5} />
      <Punto e={e} x={a} y={p} color={CAL.f} r={6} />
      <Punto e={e} x={b} y={p} color={CAL.g} r={6} />
      <Tx x={medio + dx} y={q(e.Y(p)) + (arriba ? -12 : 24)} size={19} bold color={color}>{texto}</Tx>
    </g>
  );
}

function EquilibrioFigure({ beat, p }: { beat: number; p?: number }) {
  const marcasP = p === undefined ? (beat >= 1 ? [5] : []) : [5, p];
  const marcasQ = p === undefined ? (beat >= 1 ? [70] : []) : [cantidad(DEM, p), cantidad(OFE, p)];
  return (
    <Mercado label={p === undefined ? "Demanda y oferta se cortan en 5 euros y 70 unidades" : p > 5 ? "A 7 euros se ofrecen 110 y se piden 50: excedente" : "A 3 euros se piden 90 y se ofrecen 30: escasez"} qMax={150} pMax={13} marcasP={marcasP} marcasQ={marcasQ}>
      {(e) => (
        <>
          <Linea e={e} c={DEM} p0={0} p1={12} color={CAL.f} n="Demanda" en={10.5} dx={48} dy={-2} />
          <Linea e={e} c={OFE} p0={1.5} p1={8.75} color={CAL.g} n="Oferta" dx={-12} dy={-12} />
          {p === undefined && beat >= 1 && (
            <>
              <Guias e={e} x={70} p={5} />
              <Punto e={e} x={70} y={5} color={CAL.ok} r={7.5} />
              <Tx x={q(e.X(70)) + 18} y={q(e.Y(5)) + 6} size={19} bold anchor="start" color={CAL.ok}>equilibrio</Tx>
            </>
          )}
          {p !== undefined && (
            <>
              <Punto e={e} x={70} y={5} color={CAL.ok} r={6} />
              <Brecha e={e} d={DEM} o={OFE} p={p} color={CAL.bad} arriba={p > 5} texto={p > 5 ? "sobran 60" : "faltan 60"} />
              {beat >= 1 && <Quiebra pts={[[66, q(e.Y(p)) + (p > 5 ? 6 : -6)], [66, q(e.Y(5)) + (p > 5 ? -2 : 2)]]} color={CAL.p} width={3.2} />}
            </>
          )}
        </>
      )}
    </Mercado>
  );
}

export default function A04Equilibrio() {
  const [state, setState] = useNotebookState("emp1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const precio = (e: Ejes, p: number, color: string) => (
    <g>
      <Segmento e={e} a={[0, p]} b={[118, p]} color={color} width={2.4} dashed />
      <Punto e={e} x={cantidad(DEM_4, p)} y={p} color={CAL.f} r={5.5} />
      <Punto e={e} x={cantidad(OFE_4, p)} y={p} color={CAL.g} r={5.5} />
    </g>
  );
  const lee = (p: number) => `piden ${cantidad(DEM_4, p)}; ofrecen ${cantidad(OFE_4, p)}`;
  const co = result?.ok ? CAL.ok : CAL.bad;
  const cp = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp1-04"
      title="Equilibrio, escasez y excedente"
      level={levelEmpresa(1)}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Donde se cortan las curvas",
          eyebrow: "el precio que vacía el mostrador",
          figura: (beat) => <EquilibrioFigure beat={beat} />,
          textos: [
            <p key="a">La demanda baja y la oferta sube. En el mismo mercado, las dos rectas se cortan en un punto.</p>,
            <p key="b">Es el <strong>equilibrio</strong>: a 5 € los clientes quieren 70 bocadillos y el puesto prepara 70. Ni sobran ni faltan.</p>,
          ],
        },
        {
          titulo: "Precio alto: excedente",
          eyebrow: "exceso de oferta",
          figura: (beat) => <EquilibrioFigure beat={beat} p={7} />,
          textos: [
            <p key="a">A 7 € se preparan 110 bocadillos y solo se venden 50. Hay un <strong>excedente</strong>, o exceso de oferta, de 60.</p>,
            <p key="b">El puesto baja el precio para no tirarlos. Al bajar, se piden más y se preparan menos, hasta llegar a 5 €.</p>,
          ],
        },
        {
          titulo: "Precio bajo: escasez",
          eyebrow: "cuando el Estado fija el precio",
          figura: (beat) => <EquilibrioFigure beat={beat} p={3} />,
          textos: [
            <p key="a">A 3 € se piden 90 y solo se preparan 30. Hay <strong>escasez</strong>, o exceso de demanda, de 60. Se forman colas y el precio tiende a subir.</p>,
            <div key="b">
              <p>Si el Estado obliga a vender a 3 €, el precio no puede subir y la escasez <strong>se queda</strong>.</p>
              <Note tone="red">Se venden 30, no 90: manda siempre la cantidad más pequeña de las dos.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el equilibrio y el exceso",
        lead: "Con las dos curvas ya simplificadas, el equilibrio sale de una ecuación con una incógnita: el precio.",
        caption: "El subíndice e marca el equilibrio; el subíndice f, un precio fijado.",
        steps: [
          { tex: r`Q_d = Q_o`, reason: "En el equilibrio se pide lo mismo que se ofrece." },
          { tex: r`a - b \cdot P = c \cdot P - d \Rightarrow P_e = \dfrac{a + d}{b + c}`, reason: "Igualamos las dos curvas y despejamos el precio." },
          { tex: r`Q_e = a - b \cdot P_e = c \cdot P_e - d`, reason: "Sustituimos en una y comprobamos con la otra: tienen que dar lo mismo." },
          { tex: r`Q_d(P_f);\quad Q_o(P_f)`, reason: "Si fijan otro precio, calculamos las dos cantidades con él." },
          { tex: r`Q_o > Q_d:\ \text{excedente} \qquad Q_o < Q_d:\ \text{escasez}`, reason: "Restamos la menor de la mayor y decimos cuál de las dos cosas es." },
        ],
      }}
      reto={{
        titulo: "Reto: busca dos precios",
        lead: "Lleva el precio morado al equilibrio y el naranja, al precio con el que sobran 30 unidades.",
        caption: "Arrastra las asas de la izquierda y de la derecha hacia arriba o hacia abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Mercado label="Reto: arrastrar dos precios en un mercado" qMax={125} pMax={16} marcasP={[2, 4, 6, 8, 10, 12, 14]} marcasQ={[20, 40, 60, 80, 100]} interactive>
            {(e) => (
              <>
                <Linea e={e} c={DEM_4} p0={0} p1={15.5} color={CAL.f} n="Q_d" en={14.5} dx={22} dy={0} />
                <Linea e={e} c={OFE_4} p0={2} p1={13} color={CAL.g} n="Q_o" dx={0} dy={-8} />
                {precio(e, state.pe, cp)}
                {precio(e, state.pf, co)}
                <Caja x={122} y={0} w={170} lines={[lee(state.pe)]} color={cp} />
                <Caja x={300} y={0} w={172} lines={[lee(state.pf)]} color={co} />
                <ArrastreY e={e} x={6} y={state.pe} min={2} max={13} paso={1} color={cp} label={`Precio morado, de equilibrio: ${state.pe}`} onChange={(pe) => setState((s) => ({ ...s, pe, checked: false }))} />
                <ArrastreY e={e} x={118} y={state.pf} min={2} max={13} paso={1} color={co} label={`Precio naranja, con excedente: ${state.pf}`} onChange={(pf) => setState((s) => ({ ...s, pf, checked: false }))} />
              </>
            )}
          </Mercado>
        ),
      }}
    />
  );
}

