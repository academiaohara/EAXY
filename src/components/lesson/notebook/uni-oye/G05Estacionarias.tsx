"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Cota, Estacionaria, Trazo, type Eje } from "./onda";
import { LEVEL, R5, checkR5 } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";

function SumaFigure({ beat }: { beat: number }) {
  const e: Eje = { x0: 50, x1: 430, cy: 80, h: 34, max: 2, A: 1 };
  const s: Eje = { ...e, cy: 225 };
  return (
    <Lienzo label="Dos ondas iguales en sentidos opuestos y su suma">
      <Trazo e={e} f={(x) => Math.sin(2 * Math.PI * x - 0.8)} />
      <FlechaPx x1={180} y1={26} x2={280} y2={26} color={CAL.f} width={3} />
      <Trazo e={e} f={(x) => Math.sin(2 * Math.PI * x + 0.8)} color={CAL.g} dashed />
      <FlechaPx x1={280} y1={134} x2={180} y2={134} color={CAL.g} width={3} />
      {beat >= 1 && (
        <>
          <Trazo e={s} f={(x) => 2 * Math.cos(0.8) * Math.sin(2 * Math.PI * x)} color={CAL.p} />
          <Trazo e={s} f={(x) => -2 * Math.cos(0.8) * Math.sin(2 * Math.PI * x)} color={CAL.p} width={1.6} dashed />
          <T x={240} y={300} size={18} bold color={CAL.p}>suma: no avanza</T>
        </>
      )}
    </Lienzo>
  );
}

function ArmonicosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Primer, segundo y tercer armónico de una cuerda fija en los extremos">
      {[1, 2, 3].map((n) => (beat >= (n === 1 ? 0 : 1) ? (
        <g key={n}>
          <Estacionaria x0={50} x1={380} cy={n * 100 - 45} amp={30} n={n} />
          <T x={430} y={n * 100 - 39} size={18} bold color={CAL.f}>n = {n}</T>
        </g>
      ) : null))}
    </Lienzo>
  );
}

function CabenFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="En la longitud de la cuerda caben n medias longitudes de onda">
      <Estacionaria cy={160} amp={60} n={3} />
      <Cota x0={50} x1={430} y={262} color={CAL.muted}>L</Cota>
      {beat >= 1 && <Cota x0={50} x1={176.7} y={72} color={CAL.p}>λ / 2</Cota>}
    </Lienzo>
  );
}

type State = { nodos: number[]; checked: boolean };
const INITIAL: State = { nodos: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.nodos) && s.nodos.every((v) => Number.isInteger(v) && v > 0 && v < R5.partes);
  return { nodos: ok ? s.nodos! : [], checked: s.checked === true };
};

export default function G05Estacionarias() {
  const [state, setState] = useNotebookState("oye7-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.nodos) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const px = (k: number) => 48 + 32 * k;
  return (
    <Leccion
      id="oye7-05"
      title="Ondas estacionarias"
      level={LEVEL}
      dudas={G05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos ondas que se cruzan", eyebrow: "suma de ondas",
          textos: [
            <p key="a">La onda que va y la reflejada viajan por la misma cuerda en sentidos opuestos.</p>,
            <Fragment key="b">
              <p>Al sumarlas, el espacio y el tiempo se separan:</p>
              <Formula tex={String.raw`y = 2A\,\operatorname{sen}(kx)\,\cos(\omega t)`} />
            </Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "Nodos y armónicos", eyebrow: "extremos fijos",
          textos: [
            <p key="a">Los extremos no se mueven: son nodos. La forma más simple tiene un vientre.</p>,
            <p key="b">Caben también dos, tres o n vientres. Con n vientres hay n + 1 nodos contando los extremos.</p>,
          ],
          figura: (beat) => <ArmonicosFigure beat={beat} />,
        },
        {
          titulo: "Las frecuencias permitidas", eyebrow: "lo que cabe en L",
          textos: [
            <p key="a">Aquí caben tres trozos iguales entre nodos.</p>,
            <Fragment key="b">
              <p>Cada trozo es media longitud de onda:</p>
              <Formula tex={String.raw`L = n\,\dfrac{\lambda_n}{2} \Rightarrow f_n = \dfrac{n}{2L}\sqrt{\dfrac{F}{\mu}}`} />
              <Note tone="red">Las frecuencias son múltiplos de la fundamental: f<sub>n</sub> = n f<sub>1</sub>.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CabenFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cuerda fija en los extremos",
        lead: "Se conocen dos de estas cosas: nodos, frecuencias, longitud, tensión o μ.",
        caption: "Con la función y = C sen(kx) cos(ωt), lee k y ω directamente.",
        steps: [
          { tex: String.raw`n = N_{nodos} - 1`, reason: "Nodos contados con los extremos." },
          { tex: String.raw`\lambda_n = \dfrac{2L}{n} \quad\text{y}\quad f_n = \dfrac{v}{\lambda_n}`, reason: "Longitud de onda y frecuencia del armónico." },
          { tex: String.raw`f_{n+2} - f_n = 2f_1`, reason: "Con dos armónicos se saca la fundamental." },
          { tex: String.raw`v = \dfrac{\omega}{k} = 2L\,f_1 \quad\text{y}\quad F = \mu\,v^2`, reason: "Velocidad y tensión." },
        ],
      }}
      reto={{
        titulo: "Reto: el triple de la fundamental",
        lead: <>La cuerda vibra a <strong>f = 3 f₁</strong>. Marca dónde quedan los nodos entre los extremos.</>,
        caption: "Pulsa los puntos de la cuerda; vuelve a pulsar para quitar.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: marcar los nodos del armónico pedido" interactive>
            <line x1={48} y1={160} x2={432} y2={160} stroke={CAL.f} strokeWidth={3} />
            {[48, 432].map((x) => (
              <rect key={x} x={x - 6} y={136} width={12} height={48} rx={2} fill={CAL.ink} />
            ))}
            {result?.ok && <Estacionaria x0={48} x1={432} cy={160} amp={60} n={3} nodos={false} color={CAL.ok} />}
            {Array.from({ length: R5.partes - 1 }, (_, i) => i + 1).map((k) => {
              const on = state.nodos.includes(k);
              return (
                <g key={k} {...pulsable(`Punto ${k} de 12${on ? "; nodo marcado" : ""}`, () => setState((s) => ({ nodos: on ? s.nodos.filter((v) => v !== k) : [...s.nodos, k], checked: false })))}>
                  <rect x={px(k) - 15} y={135} width={30} height={50} fill="transparent" />
                  <circle cx={px(k)} cy={160} r={on ? 10 : 5} fill={on ? color : "#fff"} stroke={on ? "#fff" : CAL.muted} strokeWidth={2} />
                </g>
              );
            })}
            {[0, 3, 6, 9, 12].map((k) => (
              <T key={k} x={px(k)} y={220} size={16} color={CAL.muted}>{["0", "L/4", "L/2", "3L/4", "L"][k / 3]}</T>
            ))}
            <T x={240} y={70} size={18} bold color={CAL.muted}>la cuerda dividida en 12 partes iguales</T>
          </Lienzo>
        ),
      }}
    />
  );
}
