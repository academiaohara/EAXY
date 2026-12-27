"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreX, ArrastreY, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { CAL, Leccion, levelEmpresa } from "./dibujo";
import { DEM, INICIAL_3, OFE, cantidad, checkR3, type R3 } from "./tema1";
import { Guias, Linea, Mercado, Tx } from "./tema1-piezas";
import { A03_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 3. Funciones y curvas de demanda y de oferta. */

const r = String.raw;
type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.dp, 1, 11) && enRango(s.dq, 20, 200, 20) && enRango(s.o0, 0, 11) && enRango(s.o1, 0, 11) ? { dp: s.dp, dq: s.dq, o0: s.o0, o1: s.o1, checked: s.checked === true } : INITIAL;
};

function CurvaFigure({ beat, tipo }: { beat: number; tipo: "D" | "O" }) {
  const c = tipo === "D" ? DEM : OFE;
  const color = tipo === "D" ? CAL.f : CAL.g;
  const ps = tipo === "D" ? [4, 8] : [3, 6];
  const ver = beat >= 1;
  return (
    <Mercado label={tipo === "D" ? "Curva de demanda: a 4 euros se piden 80 y a 8 euros, 40" : "Curva de oferta: a 3 euros se ofrecen 30 y a 6 euros, 90"} qMax={140} pMax={13} marcasP={ver ? ps : []} marcasQ={ver ? ps.map((p) => cantidad(c, p)) : []}>
      {(e) => (
        <>
          {ver && ps.map((p) => <Guias key={p} e={e} x={cantidad(c, p)} p={p} />)}
          {tipo === "D" ? <Linea e={e} c={c} p0={0} p1={12} color={color} n="Demanda" en={10} dx={48} dy={-4} /> : <Linea e={e} c={c} p0={1.5} p1={8} color={color} n="Oferta" dx={-6} dy={-12} />}
          {ver && ps.map((p) => <Punto key={p} e={e} x={cantidad(c, p)} y={p} color={color} r={6} />)}
        </>
      )}
    </Mercado>
  );
}

function FuncionFigure({ beat }: { beat: number }) {
  return (
    <Mercado label="De la función de demanda a la curva: 120 menos 10 por el precio" qMax={140} pMax={13} area={{ left: 60, right: 440, top: 142, bottom: 288 }} marcasP={[]} marcasQ={beat >= 2 ? [120] : []}>
      {(e) => (
        <>
          <Tx x={240} y={26} size={22} bold color={CAL.f}>Q_d = 2·R − 10·P + 5·P_B − 10·P_C</Tx>
          {beat >= 1 && (
            <>
              <Tx x={240} y={56} size={19} color={CAL.p}>R = 50;  P_B = 8;  P_C = 2</Tx>
              <Tx x={240} y={86} size={20}>Q_d = 100 − 10·P + 40 − 20</Tx>
              <Tx x={240} y={114} size={22} bold color={CAL.f}>Q_d = 120 − 10·P</Tx>
            </>
          )}
          {beat >= 2 && (
            <>
              <Linea e={e} c={DEM} p0={0} p1={12} color={CAL.f} />
              <Tx x={e.left - 11} y={e.Y(12) + 6} size={16} anchor="end" color={CAL.axis}>12</Tx>
              <Punto e={e} x={0} y={12} color={CAL.f} r={6} />
              <Punto e={e} x={120} y={0} color={CAL.f} r={6} />
              <Rotulo e={e} x={0} y={12} dx={14} dy={2} anchor="start" size={17} color={CAL.f}>nadie compra</Rotulo>
              <Rotulo e={e} x={120} y={0} dx={-2} dy={-22} size={17} color={CAL.f}>gratis</Rotulo>
            </>
          )}
        </>
      )}
    </Mercado>
  );
}

export default function A03Demanda() {
  const [state, setState] = useNotebookState("emp1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const pon = (v: Partial<R3>) => setState((s) => ({ ...s, ...v, checked: false }));
  const cd = result?.ok ? CAL.ok : CAL.f;
  const co = result?.ok ? CAL.ok : CAL.g;
  return (
    <Leccion
      id="emp1-03"
      title="Demanda y oferta"
      level={levelEmpresa(1)}
      dudas={A03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La demanda baja cuando sube el precio",
          eyebrow: "los que compran",
          figura: (beat) => <CurvaFigure beat={beat} tipo="D" />,
          textos: [
            <div key="a">
              <p>La <strong>demanda</strong> es la cantidad que los compradores quieren y pueden comprar a cada precio.</p>
              <Note>En economía el precio va en el eje vertical y la cantidad, en el horizontal.</Note>
            </div>,
            <p key="b">Un puesto de bocadillos vende 80 al día a 4 € y 40 a 8 €. Al subir el precio, unos traen la comida de casa y otros van al bar de al lado. La relación es <strong>inversa</strong>.</p>,
          ],
        },
        {
          titulo: "La oferta sube con el precio",
          eyebrow: "los que venden",
          figura: (beat) => <CurvaFigure beat={beat} tipo="O" />,
          textos: [
            <p key="a">La <strong>oferta</strong> es la cantidad que los vendedores están dispuestos a vender a cada precio.</p>,
            <p key="b">A 3 € compensa preparar 30 bocadillos. A 6 € compensa contratar a alguien más y hacer 90. La relación es <strong>directa</strong>.</p>,
          ],
        },
        {
          titulo: "De la función a la curva",
          eyebrow: "lo que pide el problema",
          figura: (beat) => <FuncionFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>La <strong>función</strong> de demanda depende de varias cosas: el precio P, la renta R, el precio de otros productos P<sub>B</sub> y P<sub>C</sub>, los gustos y las expectativas.</p>
              <Note>La de oferta depende de P, del coste de los factores, de la tecnología y de las expectativas.</Note>
            </div>,
            <p key="b">La <strong>curva</strong> solo relaciona Q con P. Se sustituye todo lo demás por su valor y se agrupan los números.</p>,
            <p key="c">Es una recta: basta con los dos cortes. Con P = 0 se piden 120; con P = 12, ninguno.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la curva de demanda y la de oferta",
        lead: "Dan las funciones y el valor de la renta, de los otros precios y de los costes. Queda una recta por curva.",
        caption: "El precio del propio producto, el de subíndice A, es lo único que se queda como letra.",
        steps: [
          { tex: r`Q_d = a \cdot R - b \cdot P_A + c \cdot P_B - d \cdot P_C`, reason: "Copiamos la función de demanda." },
          { tex: r`Q_d = K - b \cdot P_A`, reason: "Sustituimos todo menos el precio y juntamos los números en K." },
          { tex: r`P_A = 0 \Rightarrow Q_d = K \qquad Q_d = 0 \Rightarrow P_A = \dfrac{K}{b}`, reason: "Buscamos los dos cortes con los ejes y los unimos." },
          { tex: r`Q_o = e \cdot P_A - f \cdot C`, reason: "Hacemos lo mismo con la oferta, sustituyendo el coste C." },
          { tex: r`Q_o = 0 \Rightarrow P_A = \dfrac{f \cdot C}{e}`, reason: "Hallamos el precio desde el que se empieza a ofrecer y otro punto cualquiera." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja las dos curvas",
        lead: <>Demanda: Q<sub>d</sub> = 3·R − 20·P + 10·P<sub>B</sub>, con R = 40 y P<sub>B</sub> = 4. Oferta: Q<sub>o</sub> = 20·P − 10·C, con C = 4.</>,
        caption: "Arrastra los dos extremos de la demanda (azul) y los dos puntos de la oferta (naranja). También con las flechas del teclado.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Mercado label="Reto: colocar la recta de demanda y la de oferta" qMax={215} pMax={12} marcasQ={[40, 80, 120, 160, 200]} marcasP={[2, 4, 6, 8, 10]} interactive>
            {(e) => (
              <>
                {[2, 4, 6, 8, 10].map((p) => <Segmento key={p} e={e} a={[0, p]} b={[215, p]} color={CAL.grid} width={1} />)}
                {[40, 80, 120, 160, 200].map((x) => <Segmento key={x} e={e} a={[x, 0]} b={[x, 12]} color={CAL.grid} width={1} />)}
                <Segmento e={e} a={[0, state.dp]} b={[state.dq, 0]} color={cd} width={3} />
                <Segmento e={e} a={[0, state.o0]} b={[180, state.o0 + (state.o1 - state.o0) * 1.5]} color={co} width={3} />
                <Rotulo e={e} x={state.dq / 5} y={state.dp * 0.8} dx={20} dy={-6} color={cd} size={19} bold>Q_d</Rotulo>
                <Rotulo e={e} x={120} y={state.o1} dx={18} dy={22} color={co} size={19} bold>Q_o</Rotulo>
                <ArrastreY e={e} x={0} y={state.dp} min={1} max={11} paso={1} color={cd} label={`Demanda, corte con P: ${state.dp}`} onChange={(dp) => pon({ dp })} />
                <ArrastreX e={e} x={state.dq} f={() => 0} min={20} max={200} paso={20} color={cd} label={`Demanda, corte con Q: ${state.dq}`} onChange={(dq) => pon({ dq })} />
                <ArrastreY e={e} x={0} y={state.o0} min={0} max={11} paso={1} color={co} label={`Oferta, precio con Q igual a 0: ${state.o0}`} onChange={(o0) => pon({ o0 })} />
                <ArrastreY e={e} x={120} y={state.o1} min={0} max={11} paso={1} color={co} label={`Oferta, precio con Q igual a 120: ${state.o1}`} onChange={(o1) => pon({ o1 })} />
              </>
            )}
          </Mercado>
        ),
      }}
    />
  );
}
