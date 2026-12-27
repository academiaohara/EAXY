"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica, Horizontal, Rotulo, Segmento } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R3, checkR3 } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";
import { perfil } from "./tema6-piezas";

/** Química; Tema 6; 3. Energía de activación y Arrhenius. */

type State = { cima: number; productos: number; checked: boolean };
const INITIAL: State = { cima: R3.cima, productos: R3.productos, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.cima, R3.min, R3.max, R3.paso) && enRango(s.productos, R3.min, R3.max, R3.paso);
  return { cima: ok ? (s.cima as number) : R3.cima, productos: ok ? (s.productos as number) : R3.productos, checked: s.checked === true };
};

const VISTA = { xMin: -0.3, xMax: 10.3, yMin: 0, yMax: 230 };
const base = perfil(80, 180, 40);
const cat = perfil(80, 130, 40);

function PerfilFigure({ beat, catalizador }: { beat: number; catalizador?: boolean }) {
  return (
    <Grafica label={catalizador ? "Perfil de energía con y sin catalizador" : "Perfil de energía de una reacción exotérmica"} vista={VISTA} xLabel="avance" yLabel="E" xMarcas={[]} yMarcas={[]} sinCuadricula>
      {(e) => (<>
        <Curva e={e} f={base} from={0} to={10} width={3} />
        <Rotulo e={e} x={1} y={94} size={17}>reactivos</Rotulo>
        <Rotulo e={e} x={9} y={22} size={17}>productos</Rotulo>
        {!catalizador && beat >= 1 && (<>
          <Segmento e={e} a={[5, 80]} b={[5, 180]} color={CAL.p} width={2.5} />
          <Segmento e={e} a={[2, 80]} b={[5, 80]} color={CAL.p} dashed />
          <Rotulo e={e} x={5.3} y={120} size={20} bold color={CAL.p} anchor="start">Ea</Rotulo>
        </>)}
        {!catalizador && beat >= 2 && (<>
          <Segmento e={e} a={[8.4, 80]} b={[8.4, 40]} color={CAL.g} width={2.5} />
          <Segmento e={e} a={[2, 80]} b={[9, 80]} color={CAL.g} dashed />
          <Rotulo e={e} x={8.6} y={62} size={20} bold color={CAL.g} anchor="start">ΔH</Rotulo>
        </>)}
        {catalizador && (<>
          <Curva e={e} f={cat} from={2} to={8} width={3} color={CAL.ok} dashed />
          <Rotulo e={e} x={5} y={192} size={17} color={CAL.f}>sin catalizador</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={5} y={62} size={17} color={CAL.ok}>con catalizador (discontinua)</Rotulo>}
          {beat >= 1 && <Horizontal e={e} y={80} />}
        </>)}
      </>)}
    </Grafica>
  );
}

function Caja({ y, t, r, color }: { y: number; t: string; r: string; color: string }) {
  return (
    <g>
      <rect x={30} y={y} width={420} height={72} rx={10} fill="#ffffff" stroke={color} strokeWidth={2} />
      <T x={240} y={y + 30} size={21} bold>{t}</T>
      <T x={240} y={y + 57} size={18} color={color}>{r}</T>
    </g>
  );
}

function ArrheniusFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cómo cambia k con la temperatura y la energía de activación">
      <Caja y={36} t="sube T" r="más choques superan la Ea: k aumenta" color={CAL.f} />
      {beat >= 1 && <Caja y={124} t="baja Ea (catalizador)" r="k aumenta, y sigue dependiendo de T" color={CAL.ok} />}
      {beat >= 2 && <Caja y={212} t="mismo A, dos casos" r="al dividir las k, A desaparece" color={CAL.p} />}
    </Lienzo>
  );
}

export default function F03Arrhenius() {
  const [state, setState] = useNotebookState("qca6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.cima, state.productos) : null;
  return (
    <Leccion id="qca6-03" title="Energía de activación y Arrhenius" level={LEVEL} dudas={F03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El perfil de energía", eyebrow: "la barrera",
          textos: [
            <p key="a">Para pasar de reactivos a productos hay que superar una cima de energía.</p>,
            <p key="b">La energía de activación, Ea, va de los reactivos a la cima. Cuanto mayor, más lenta.</p>,
            <p key="c">ΔH va de los reactivos a los productos. Aquí es negativa: exotérmica.</p>,
          ],
          figura: (beat) => <PerfilFigure beat={beat} />,
        },
        {
          titulo: "El catalizador", eyebrow: "otro camino",
          textos: [
            <p key="a">Un catalizador no se gasta: ofrece otro camino.</p>,
            <Fragment key="b">
              <p>Ese camino tiene una Ea menor, así que la reacción va más rápida.</p>
              <Note tone="red">No cambia ΔH, ni ΔG, ni la constante de equilibrio.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PerfilFigure beat={beat} catalizador />,
        },
        {
          titulo: "La ecuación de Arrhenius", eyebrow: "k y T",
          textos: [
            <Fragment key="a">
              <p>La constante depende de la temperatura en kelvin y de la Ea. A es el factor de frecuencia.</p>
              <Formula tex={String.raw`k = A\,e^{-E_a/RT}`} />
            </Fragment>,
            <p key="b">Un catalizador actúa por la Ea, no por A.</p>,
            <p key="c">Para comparar dos casos se divide una k entre la otra.</p>,
          ],
          figura: (beat) => <ArrheniusFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: comparar velocidades", lead: "Cambia la temperatura o se añade un catalizador, con las mismas concentraciones.", caption: "Ea en J/mol, T en kelvin y R = 8,314 J/(mol·K).",
        steps: [
          { tex: String.raw`\dfrac{v_2}{v_1} = \dfrac{k_2}{k_1}`, reason: "Con las mismas concentraciones, v cambia como k." },
          { tex: String.raw`\ln\dfrac{k_2}{k_1} = \dfrac{E_a}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)`, reason: "Misma reacción a dos temperaturas." },
          { tex: String.raw`\dfrac{k_{cat}}{k} = e^{(E_a - E_{a,cat})/RT}`, reason: "Misma temperatura, con y sin catalizador." },
          { tex: String.raw`\Delta H = E_{a,dir} - E_{a,inv}`, reason: "Relaciona las dos barreras del perfil." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja el perfil",
        lead: "Reactivos a 80 kJ. La Ea es 100 kJ y ΔH es −40 kJ. Coloca la cima y los productos.",
        caption: "Arrastra los dos puntos arriba o abajo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: colocar la cima y los productos" interactive vista={VISTA} xLabel="avance" yLabel="kJ" xMarcas={[]}
            yMarcas={[{ v: 40, label: "40" }, { v: 80, label: "80" }, { v: 120, label: "120" }, { v: 160, label: "160" }, { v: 200, label: "200" }]}
            overlay={(e) => (<>
              <ArrastreY e={e} x={5} y={state.cima} min={R3.min} max={R3.max} paso={R3.paso} label={`Cima: ${state.cima} kJ`} onChange={(cima) => setState((s) => ({ ...s, cima, checked: false }))} />
              <ArrastreY e={e} x={9} y={state.productos} min={R3.min} max={R3.max} paso={R3.paso} label={`Productos: ${state.productos} kJ`} onChange={(productos) => setState((s) => ({ ...s, productos, checked: false }))} />
            </>)}>
            {(e) => (<>
              <Curva e={e} f={perfil(R3.reactivos, state.cima, state.productos)} from={0} to={10} width={3} color={result?.ok ? CAL.ok : CAL.f} />
              <Rotulo e={e} x={1} y={94} size={17}>reactivos</Rotulo>
              <Rotulo e={e} x={5} y={Math.min(state.cima + 14, 220)} size={17} color={CAL.p}>{`cima ${state.cima}`}</Rotulo>
              <Rotulo e={e} x={9} y={Math.max(state.productos - 18, 8)} size={17} color={CAL.p}>{`productos ${state.productos}`}</Rotulo>
            </>)}
          </Grafica>
        ),
      }}
    />
  );
}
