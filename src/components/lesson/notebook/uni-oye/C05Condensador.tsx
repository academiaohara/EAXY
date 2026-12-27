"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Condensador, Corriente, Hilo, Nodo, Pila, Resistencia } from "./circuito";
import { LEVEL, R5, checkR5, type Marcas } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";

type State = { m: Marcas; checked: boolean };
const INITIAL: State = { m: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = Array.isArray(s.m) ? s.m : R5.inicial;
  return { m: [a[0] === true, a[1] === true, a[2] === true, a[3] === true], checked: s.checked === true };
};

/** Pila, R1 y R2 en la malla; a la derecha, la rama del condensador. */
function Base({ cortada = false }: { cortada?: boolean }) {
  return (
    <g>
      <Hilo puntos={[[60, 136], [60, 80], [136, 80]]} />
      <Hilo puntos={[[184, 80], [240, 80], [240, 136]]} />
      <Hilo puntos={[[240, 184], [240, 240], [60, 240], [60, 184]]} />
      <Pila x={60} y={160} vertical /><T x={32} y={166} size={18} bold>ε</T>
      <Resistencia x={160} y={80} texto="R_1" />
      <Resistencia x={240} y={160} vertical texto="R_2" />
      <g opacity={cortada ? 0.25 : 1}>
        <Hilo puntos={[[240, 80], [296, 80]]} />
        <Hilo puntos={[[344, 80], [420, 80], [420, 136]]} />
        <Hilo puntos={[[420, 184], [420, 240], [240, 240]]} />
        <Resistencia x={320} y={80} texto="R_3" />
        <Condensador x={420} y={160} vertical />
        <T x={388} y={166} size={18} bold>C</T>
      </g>
      <Nodo x={240} y={80} nombre="A" /><Nodo x={240} y={240} nombre="B" dy={28} />
    </g>
  );
}

function RamaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Circuito con un condensador cargado">
      <Base cortada={beat >= 1} />
      {beat >= 1 && <T x={360} y={300} size={18} color={CAL.bad} bold>I = 0 en esta rama</T>}
      {beat >= 2 && <Corriente x={100} y={80} texto="I" />}
      {beat >= 2 && <T x={140} y={300} size={18} color={OYE.I} bold>I = ε/(R_1 + R_2)</T>}
    </Lienzo>
  );
}

function CargaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La tensión del condensador se mide entre los nudos">
      <Base />
      <Corriente x={100} y={80} texto="I" />
      <T x={330} y={126} size={17} color={CAL.muted} bold>R_3 sin salto</T>
      {beat >= 1 && <T x={330} y={200} size={18} color={OYE.E} bold>V_C = I R_2</T>}
      {beat >= 2 && (
        <g>
          <T x={450} y={146} size={20} color={OYE.mas} bold>+</T>
          <T x={450} y={192} size={20} color={OYE.menos} bold>−</T>
          <T x={240} y={300} size={19} bold>Q = C V_C</T>
        </g>
      )}
    </Lienzo>
  );
}

function ExtremosFigure({ beat }: { beat: number }) {
  const despues = beat >= 1;
  return (
    <Lienzo label="Justo al cerrar y mucho después">
      <T x={240} y={40} size={20} bold>{despues ? "mucho después" : "justo al cerrar"}</T>
      <T x={120} y={92} size={18} bold>condensador</T>
      <Hilo puntos={[[50, 140], [96, 140]]} />
      {despues ? <Condensador x={120} y={140} texto="" /> : <Hilo puntos={[[96, 140], [144, 140]]} color={CAL.p} />}
      <Hilo puntos={[[144, 140], [190, 140]]} />
      <T x={120} y={190} size={18} color={CAL.p} bold>{despues ? "cortado" : "un cable"}</T>
      <T x={360} y={92} size={18} bold>bobina</T>
      <Hilo puntos={[[290, 140], [328, 140]]} />
      <Hilo puntos={[[392, 140], [430, 140]]} />
      {despues ? (
        <Hilo puntos={[[328, 140], [392, 140]]} color={CAL.p} />
      ) : (
        <g><circle cx={328} cy={140} r={4} fill="#fff" stroke={CAL.p} strokeWidth={2.5} /><circle cx={392} cy={140} r={4} fill="#fff" stroke={CAL.p} strokeWidth={2.5} /></g>
      )}
      <T x={360} y={190} size={18} color={CAL.p} bold>{despues ? "un cable" : "cortada"}</T>
    </Lienzo>
  );
}

function RetoFigure({ m, onToggle }: { m: Marcas; onToggle: (k: number) => void }) {
  const zonas = [{ x: 160, y: 80, w: 60, h: 34 }, { x: 240, y: 160, w: 34, h: 60 }, { x: 320, y: 80, w: 60, h: 34 }, { x: 160, y: 240, w: 60, h: 34 }];
  return (
    <Lienzo label="Reto: marcar las resistencias con corriente" interactive>
      <Hilo puntos={[[60, 136], [60, 80], [136, 80]]} />
      <Hilo puntos={[[184, 80], [296, 80]]} />
      <Hilo puntos={[[240, 80], [240, 136]]} />
      <Hilo puntos={[[240, 184], [240, 240], [184, 240]]} />
      <Hilo puntos={[[136, 240], [60, 240], [60, 184]]} />
      <Hilo puntos={[[344, 80], [420, 80], [420, 136]]} />
      <Hilo puntos={[[420, 184], [420, 240], [240, 240]]} />
      <Pila x={60} y={160} vertical /><T x={32} y={166} size={18} bold>ε</T>
      <Condensador x={420} y={160} vertical /><T x={388} y={166} size={18} bold>C</T>
      <Nodo x={240} y={80} /><Nodo x={240} y={240} />
      {zonas.map((z, k) => (
        <g key={k} {...pulsable(`Resistencia R${k + 1}: ${m[k] ? "con corriente" : "sin marcar"}`, () => onToggle(k))}>
          <rect x={z.x - z.w / 2} y={z.y - z.h / 2} width={z.w} height={z.h} rx={6} fill={m[k] ? CAL.pTint : "#fff"} stroke={m[k] ? CAL.p : CAL.cardBorder} strokeWidth={m[k] ? 3 : 1.5} />
          <Resistencia x={z.x} y={z.y} vertical={k === 1} color={m[k] ? CAL.p : CAL.ink} />
        </g>
      ))}
      <T x={160} y={50} size={17} bold>R_1</T>
      <T x={284} y={166} size={17} bold>R_2</T>
      <T x={320} y={50} size={17} bold>R_3</T>
      <T x={160} y={282} size={17} bold>R_4</T>
      <T x={350} y={292} size={16} color={CAL.muted} bold>régimen estacionario</T>
    </Lienzo>
  );
}

export default function C05Condensador() {
  const [state, setState] = useNotebookState("oye3-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.m) : null;
  return (
    <Leccion id="oye3-05" title="Condensador cargado en un circuito" level={LEVEL} dudas={C05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Su rama no lleva corriente", eyebrow: "régimen estacionario",
          textos: [
            <p key="a">«Régimen estacionario» quiere decir que ya nada cambia: el condensador ha terminado de cargarse.</p>,
            <p key="b">Por su rama no pasa corriente. Para las intensidades, quítala del dibujo.</p>,
            <p key="c">Lo que queda es un circuito solo de pilas y resistencias.</p>,
          ],
          figura: (beat) => <RamaFigure beat={beat} />,
        },
        {
          titulo: "Su carga y su signo", eyebrow: "volver a ponerlo",
          textos: [
            <p key="a">Vuelve a colocar la rama y recorre de un extremo al otro del condensador.</p>,
            <p key="b">Las resistencias de su rama no tienen salto; sus pilas sí cuentan.</p>,
            <Fragment key="c">
              <p>La armadura del lado de más potencial es la positiva:</p>
              <Formula tex={String.raw`Q = C\,V_C`} />
              <Note tone="red">Dos en serie comparten Q, no V.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CargaFigure beat={beat} />,
        },
        {
          titulo: "Justo al cerrar y mucho después", eyebrow: "los dos instantes extremos",
          textos: [
            <p key="a">Recién cerrado el interruptor, un condensador descargado es un cable y una bobina es un corte.</p>,
            <p key="b">Mucho después se cambian los papeles: el condensador corta y la bobina es un cable.</p>,
          ],
          figura: (beat) => <ExtremosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la carga",
        lead: "Circuito en régimen estacionario con un condensador.",
        caption: "El condensador no influye en las corrientes, pero sí tiene tensión.",
        steps: [
          { tex: String.raw`I_C = 0`, reason: "Se quita su rama." },
          { tex: String.raw`I = \dfrac{\sum \varepsilon}{\sum R}`, reason: "Se resuelve lo que queda." },
          { tex: String.raw`V_C = \left| V_A - V_B \pm \varepsilon_{\text{rama}} \right|`, reason: "Se recorre de una armadura a la otra." },
          { tex: String.raw`Q = C\,V_C`, reason: "Y se indica qué armadura es la positiva." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿por dónde pasa corriente?",
        lead: "El circuito lleva mucho tiempo conectado. Marca las resistencias con corriente.",
        caption: "Pulsa cada resistencia.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure m={state.m} onToggle={(k) => setState((s) => ({ m: s.m.map((v, j) => (j === k ? !v : v)) as unknown as Marcas, checked: false }))} />,
      }}
    />
  );
}
