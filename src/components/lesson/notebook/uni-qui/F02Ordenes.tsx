"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R2, checkR2 } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";

/** Química; Tema 6; 2. Órdenes con datos. */

type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.sel) && s.sel.length <= 2 && s.sel.every((v) => v === 0 || v === 1 || v === 2 || v === 3);
  return { sel: ok ? (s.sel as number[]) : [], checked: s.checked === true };
};

const COLS = [{ w: 70, head: "exp." }, { w: 110, head: "[A]" }, { w: 110, head: "[B]" }, { w: 130, head: "v" }];
const FILAS = [["1", "0,10", "0,10", "2"], ["2", "0,30", "0,10", "18"], ["3", "0,30", "0,20", "36"]];

function TablaDatos({ marca, col }: { marca: number[]; col: number }) {
  return (
    <Tabla x={30} y={40} rh={40} size={19} headSize={18} cols={COLS} filas={FILAS}
      tono={(i, j) => (marca.includes(i) ? { fill: j === col ? CAL.pTint : CAL.gTint, color: CAL.ink } : { fill: "#ffffff", color: CAL.ink })} />
  );
}

function ParejaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Elegir la pareja de experimentos">
      <TablaDatos marca={[0, 1]} col={beat ? 3 : 2} />
      <T x={240} y={244} size={20}>1 y 2: [B] no cambia</T>
      {beat >= 1 && <T x={240} y={282} size={20} bold color={CAL.p}>[A] se triplica y v se multiplica por 9</T>}
    </Lienzo>
  );
}

function OrdenFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Del factor de velocidad al orden">
      <TablaDatos marca={beat ? [1, 2] : [0, 1]} col={3} />
      <T x={240} y={250} size={22} bold>{beat ? "[B] × 2; v × 2 = 2¹; orden 1 en B" : "[A] × 3; v × 9 = 3²; orden 2 en A"}</T>
    </Lienzo>
  );
}

function ConstanteFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La constante sale igual en todas las filas">
      <T x={240} y={48} size={22} bold>v = k[A]²[B]</T>
      {["2 / (0,10² · 0,10) = 2000", "18 / (0,30² · 0,10) = 2000", "36 / (0,30² · 0,20) = 2000"].slice(0, beat ? 3 : 1).map((t, i) => (
        <g key={t}>
          <rect x={60} y={82 + i * 62} width={360} height={48} rx={8} fill="#ffffff" stroke="#94a3b8" strokeWidth={1.5} />
          <T x={240} y={113 + i * 62} size={20}>{`k = ${t}`}</T>
        </g>
      ))}
      {beat >= 1 && <T x={240} y={296} size={18} color={CAL.ok}>la misma k: los órdenes están bien</T>}
    </Lienzo>
  );
}

export default function F02Ordenes() {
  const [state, setState] = useNotebookState("qca6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.sel) : null;
  const marcar = (i: number) => setState((s) => ({ sel: s.sel.includes(i) ? s.sel.filter((v) => v !== i) : [...s.sel, i].slice(-2), checked: false }));
  return (
    <Leccion id="qca6-02" title="Órdenes con datos" level={LEVEL} dudas={F02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Comparar dos experimentos", eyebrow: "la pareja",
          textos: [
            <p key="a">Para hallar el orden de A, busca dos experimentos en los que solo cambie [A].</p>,
            <p key="b">Mira cuánto se ha multiplicado la concentración y cuánto la velocidad.</p>,
          ],
          figura: (beat) => <ParejaFigure beat={beat} />,
        },
        {
          titulo: "Del factor al orden", eyebrow: "el exponente",
          textos: [
            <Fragment key="a">
              <p>Al dividir las dos ecuaciones, k y [B] se van. Queda una potencia.</p>
              <Formula tex={String.raw`\dfrac{v_2}{v_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^m`} />
            </Fragment>,
            <Fragment key="b">
              <p>Se repite con otra pareja para B.</p>
              <Note tone="red">Si el factor no es exacto, usa logaritmos: m es log del factor de v entre log del factor de [A].</Note>
            </Fragment>,
          ],
          figura: (beat) => <OrdenFigure beat={beat} />,
        },
        {
          titulo: "La constante", eyebrow: "k",
          textos: [
            <p key="a">Con los órdenes, se despeja k de cualquier fila.</p>,
            <p key="b">Probar con otra fila es la forma rápida de comprobar el resultado.</p>,
          ],
          figura: (beat) => <ConstanteFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: órdenes y k", lead: "Te dan una tabla de concentraciones y velocidades iniciales.", caption: "Responde con los órdenes, el orden total, la ecuación y k con unidades.",
        steps: [
          { tex: String.raw`v = k\,[A]^m\,[B]^n`, reason: "Se escribe la ecuación con los exponentes por averiguar." },
          { tex: String.raw`\dfrac{v_2}{v_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^m`, reason: "Dos filas con [B] igual." },
          { tex: String.raw`m = \dfrac{\log(v_2/v_1)}{\log([A]_2/[A]_1)}`, reason: "Se despeja el orden. Igual para B." },
          { tex: String.raw`k = \dfrac{v}{[A]^m\,[B]^n}`, reason: "Con cualquier fila; las unidades salen de la operación." },
        ],
      }}
      reto={{
        titulo: "Reto: elige la pareja",
        lead: "Quieres el orden de A. Marca los dos experimentos que hay que comparar.",
        caption: "Pulsa las filas de la tabla.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: marcar dos experimentos" interactive>
            <Tabla x={60} y={46} rh={46} size={20} headSize={18}
              cols={[{ w: 100, head: "exp." }, { w: 130, head: "[A]" }, { w: 130, head: "[B]" }]}
              filas={R2.filas.map((f, i) => [String(i + 1), f.a, f.b])}
              tono={(i) => (state.sel.includes(i) ? { fill: result?.ok ? CAL.okTint : CAL.pTint, color: CAL.ink } : { fill: "#ffffff", color: CAL.ink })}
              onCell={(i, j) => ({ label: `Experimento ${i + 1}, columna ${j + 1}${state.sel.includes(i) ? "; marcado" : ""}`, onPress: () => marcar(i) })} />
            <T x={240} y={300} size={18}>{state.sel.length ? `marcados: ${[...state.sel].sort().map((i) => i + 1).join(" y ")}` : "ninguno marcado"}</T>
          </Lienzo>
        ),
      }}
    />
  );
}
