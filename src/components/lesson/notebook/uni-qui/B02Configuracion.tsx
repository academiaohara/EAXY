"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { BoxRow, type BoxState } from "../qui2b/cajas";
import { LEVEL, checkR2 } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 2. Configuración electrónica e iones. */
type State = { c: number[]; checked: boolean };
const INITIAL: State = { c: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.c) && s.c.length === 5 && s.c.every((b) => [0, 1, 2, 3].includes(b)) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

const ORDEN = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p"];
function Llenado({ beat }: { beat: number }) {
  return (
    <Lienzo label="Orden de llenado de las subcapas">
      <T x={240} y={44} size={20} bold>orden de llenado</T>
      {ORDEN.map((s, i) => {
        const x = 20 + (i % 6) * 76;
        const y = 70 + Math.floor(i / 6) * 70;
        const marcado = beat >= 1 && (s === "4s" || s === "3d");
        return (
          <g key={s}>
            <rect x={x} y={y} width={62} height={46} rx={6} fill={marcado ? CAL.pTint : CAL.fTint} stroke={marcado ? CAL.p : CAL.f} strokeWidth={2} />
            <T x={x + 31} y={y + 30} size={22} bold>{s}</T>
          </g>
        );
      })}
      {beat >= 1 && <T x={240} y={250} size={20} color={CAL.p}>4s se llena antes que 3d</T>}
      {beat >= 2 && <T x={240} y={290} size={20}>Fe (26): [Ar] 4s² 3d⁶</T>}
    </Lienzo>
  );
}

function Iones({ beat }: { beat: number }) {
  const fila = (y: number, nombre: string, conf: string, color: string) => (
    <g>
      <T x={30} y={y} size={24} bold anchor="start" color={color}>{nombre}</T>
      <T x={130} y={y} size={22} anchor="start">{conf}</T>
    </g>
  );
  return (
    <Lienzo label="Sodio, ion sodio, ion magnesio y neón">
      {fila(70, "Na", "1s² 2s² 2p⁶ 3s¹", CAL.ink)}
      {beat >= 1 && fila(130, "Na⁺", "1s² 2s² 2p⁶", CAL.p)}
      {beat >= 2 && fila(190, "Mg²⁺", "1s² 2s² 2p⁶", CAL.p)}
      {beat >= 2 && fila(250, "Ne", "1s² 2s² 2p⁶", CAL.p)}
      {beat >= 2 && <T x={240} y={296} size={20} bold color={CAL.ok}>10 electrones: isoelectrónicos</T>}
    </Lienzo>
  );
}

export default function B02Configuracion() {
  const [state, setState] = useNotebookState("qca2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.c) : null;
  const pulsa = (i: number) => setState((s) => ({ c: s.c.map((b, k) => (k === i ? (b + 1) % 4 : b)), checked: false }));
  const caja = (i: number) => (state.c[i] ?? 0) as BoxState;
  return (
    <Leccion
      id="qca2-02"
      title="Configuración electrónica e iones"
      level={LEVEL}
      dudas={B02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Llenar en orden",
          eyebrow: "de menor a mayor energía",
          textos: [
            <p key="a">Los electrones ocupan primero las subcapas de menor energía. En s caben 2, en p 6 y en d 10.</p>,
            <p key="b">Recuerda los cruces: <strong>4s antes que 3d</strong> y 5s antes que 4d.</p>,
            <p key="c">Entre corchetes se abrevia el gas noble anterior.</p>,
          ],
          figura: (beat) => <Llenado beat={beat} />,
        },
        {
          titulo: "Valencia e iones",
          eyebrow: "isoelectrónicos",
          textos: [
            <p key="a">Los electrones de <strong>valencia</strong> son los de la capa más externa (s y p).</p>,
            <p key="b">Un catión se forma quitando electrones de la capa más externa; un anión, añadiendo.</p>,
            <Fragment key="c">
              <p>Si dos especies tienen el mismo número de electrones son <strong>isoelectrónicas</strong>.</p>
              <Note tone="red">Grupo 14 (C, Si, Sn): 4 de valencia, los s² p².</Note>
            </Fragment>,
          ],
          figura: (beat) => <Iones beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la configuración de un ion",
        lead: "Se conoce Z y la carga; se pide la configuración.",
        caption: "En un catión, los electrones salen de la capa de mayor n, no de la última subcapa escrita.",
        steps: [
          { tex: String.raw`N_{e} = Z - q`, reason: "La carga q va con su signo." },
          { tex: String.raw`1s,\;2s,\;2p,\;3s,\;3p,\;4s,\;3d,\;4p`, reason: "Primero la del átomo neutro, en orden de llenado." },
          { tex: String.raw`X \rightarrow X^{q+} + q\,e^{-}`, reason: "Se quitan de la capa más externa." },
          { tex: String.raw`ns^{a}\,np^{b} \Rightarrow a+b`, reason: "Electrones de valencia en los grupos principales." },
        ],
      }}
      reto={{
        titulo: "Reto: completa el azufre",
        lead: "Z = 16. El núcleo de neón (10 electrones) ya está. Pulsa las cajas para colocar el resto.",
        caption: "Cada pulsación cambia la caja: vacía, ↑, ↓, ↑↓.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: cajas 3s, 3p y 4s del azufre" interactive>
            <T x={240} y={60} size={22} bold>S: [Ne] + 6 electrones</T>
            <BoxRow x={90} y={160} boxes={[caja(0)]} label="" color={CAL.p} onBox={() => pulsa(0)} w={52} />
            <BoxRow x={240} y={160} boxes={[caja(1), caja(2), caja(3)]} label="" color={CAL.p} onBox={(i) => pulsa(1 + i)} w={52} />
            <BoxRow x={390} y={160} boxes={[caja(4)]} label="" color={CAL.p} onBox={() => pulsa(4)} w={52} />
            {[["3s", 90], ["3p", 240], ["4s", 390]].map(([t, x]) => <T key={t} x={x as number} y={215} size={20} bold>{t as string}</T>)}
          </Lienzo>
        ),
      }}
    />
  );
}
