"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R7, checkR7, pHRegulador } from "./tema8";
import { H07_DOUBTS } from "./tema8-dudas";

/** Química; Tema 8; 7. Disoluciones reguladoras. */

const coma = (v: number, d = 2) => v.toFixed(d).replace(".", ",");

/** Dos columnas de moles: el ácido débil HA y su base conjugada A⁻. */
function Barras({ acido, base, nota, label }: { acido: number; base: number; nota?: string; label: string }) {
  const barra = (x: number, n: number, nombre: string, color: string, tinte: string) => (
    <g>
      <rect x={x} y={250 - n * 9} width={90} height={n * 9} rx={6} fill={tinte} stroke={color} strokeWidth={2.5} />
      <T x={x + 45} y={240 - n * 9} size={18} bold color={color}>{`${n} mmol`}</T>
      <T x={x + 45} y={276} size={19} bold>{nombre}</T>
    </g>
  );
  return (
    <Lienzo label={label}>
      <line x1={60} x2={420} y1={250} y2={250} stroke={CAL.ink} strokeWidth={2} />
      {barra(110, acido, "HA", CAL.f, CAL.fTint)}
      {barra(280, base, "A⁻", CAL.p, CAL.pTint)}
      {nota && <T x={240} y={306} size={18} bold>{nota}</T>}
    </Lienzo>
  );
}

function Composicion({ beat }: { beat: number }) {
  return <Barras label="Una reguladora tiene a la vez el ácido débil y su base conjugada" acido={10} base={beat >= 1 ? 10 : 0} nota={beat >= 2 ? "hay quien capta H⁺ y quien capta OH⁻" : undefined} />;
}

function Ataque({ beat }: { beat: number }) {
  const [a, b, nota] = beat >= 2 ? [9, 11, "con OH⁻: HA lo gasta"] : beat >= 1 ? [11, 9, "con H⁺: A⁻ lo gasta"] : [10, 10, "antes de añadir nada"];
  return <Barras label="Al añadir ácido o base solo cambian un poco los moles de cada especie" acido={a as number} base={b as number} nota={nota as string} />;
}

function Comparacion({ beat }: { beat: number }) {
  const col = (x: number, titulo: string, antes: string, despues: string, color: string) => (
    <g>
      <T x={x} y={60} size={20} bold color={color}>{titulo}</T>
      <rect x={x - 80} y={80} width={160} height={60} rx={8} fill="none" stroke={color} strokeWidth={2.5} />
      <T x={x} y={117} size={22} bold>{`pH ${antes}`}</T>
      {beat >= 1 && (
        <>
          <T x={x} y={176} size={17}>+ 10 mmol de HCl</T>
          <rect x={x - 80} y={196} width={160} height={60} rx={8} fill="none" stroke={color} strokeWidth={2.5} />
          <T x={x} y={233} size={22} bold>{`pH ${despues}`}</T>
        </>
      )}
    </g>
  );
  return (
    <Lienzo label="El mismo ácido añadido a un litro de agua y a un litro de reguladora">
      {col(130, "1 L de agua", "7,00", "2,00", CAL.bad)}
      {col(350, "1 L de reguladora", "4,74", "4,66", CAL.ok)}
      {beat >= 2 && <T x={240} y={296} size={18} bold>0,10 M de HA y 0,10 M de A⁻</T>}
    </Lienzo>
  );
}

type State = { b: number; checked: boolean };
const INITIAL: State = { b: R7.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: enRango(s.b, R7.min, R7.max, R7.paso) ? s.b! : R7.inicial, checked: s.checked === true };
};

export default function H07Reguladoras() {
  const [state, setState] = useNotebookState("qca8-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.b) : null;
  const pon = (b: number) => setState({ b: Math.min(R7.max, Math.max(R7.min, b)), checked: false });
  const boton = (x: number, texto: string, label: string, delta: number) => (
    <g
      role="button" tabIndex={0} aria-label={label} style={{ cursor: "pointer" }}
      onClick={() => pon(state.b + delta)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pon(state.b + delta); } }}
    >
      <rect x={x} y={282} width={56} height={32} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
      <T x={x + 28} y={304} size={20} bold color={CAL.p}>{texto}</T>
    </g>
  );
  return (
    <Leccion id="qca8-07" title="Disoluciones reguladoras" level={LEVEL} dudas={H07_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué lleva una reguladora", eyebrow: "composición",
          textos: [
            <p key="a">Partimos de un ácido débil, HA. Solo, casi no se disocia.</p>,
            <p key="b">Se le añade su base conjugada en forma de sal: ácido acético y acetato de sodio.</p>,
            <Fragment key="c"><p>Las dos especies en cantidad parecida forman la disolución reguladora.</p><Note>También vale una base débil con su ácido conjugado: NH₃ y NH₄⁺.</Note></Fragment>,
          ],
          figura: (beat) => <Composicion beat={beat} />,
        },
        {
          titulo: "Cómo aguanta el golpe", eyebrow: "mecanismo",
          textos: [
            <p key="a">Con las dos especies presentes hay defensa en los dos sentidos.</p>,
            <Fragment key="b"><p>El ácido añadido lo capta la base:</p><Formula tex={String.raw`\text{A}^- + \text{H}^+ \rightarrow \text{HA}`} /></Fragment>,
            <Fragment key="c"><p>La base añadida la neutraliza el ácido:</p><Formula tex={String.raw`\text{HA} + \text{OH}^- \rightarrow \text{A}^- + \text{H}_2\text{O}`} /></Fragment>,
          ],
          figura: (beat) => <Ataque beat={beat} />,
        },
        {
          titulo: "Cuánto cambia el pH", eyebrow: "Henderson y Hasselbalch",
          textos: [
            <Fragment key="a"><p>El pH depende del cociente entre las dos especies:</p><Formula tex={String.raw`\text{pH} = \text{p}K_a + \log \dfrac{n(\text{A}^-)}{n(\text{HA})}`} /></Fragment>,
            <p key="b">Un poco de ácido cambia poco ese cociente, y el logaritmo lo cambia todavía menos.</p>,
            <Note key="c" tone="red">Si se gasta por completo una de las dos especies, deja de regular.</Note>,
          ],
          figura: (beat) => <Comparacion beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el pH de una reguladora", lead: "Te dan los moles o concentraciones de ácido y base conjugada.", caption: "El volumen se cancela en el cociente.",
        steps: [
          { tex: String.raw`\text{A}^- + \text{H}^+ \rightarrow \text{HA}`, reason: "Primero la reacción completa con lo que se añade: se restan y suman moles." },
          { tex: String.raw`\text{p}K_a = -\log K_a`, reason: "Si es una base débil, pKa = 14 − pKb del par." },
          { tex: String.raw`\text{pH} = \text{p}K_a + \log \dfrac{n_b}{n_a}`, reason: "Con los moles que quedan después de la reacción." },
          { tex: String.raw`n_b = n_a`, reason: "Con moles iguales, pH = pKa: es donde mejor regula." },
        ],
      }}
      reto={{
        titulo: "Reto: fabrica un pH 5,04",
        lead: "Hay 10 mmol de ácido acético, con pKa = 4,74. Añade acetato hasta que la disolución tenga pH 5,04.",
        caption: "Usa los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: moles de acetato" data-notebook-interactive="true">
            <line x1={60} x2={420} y1={250} y2={250} stroke={CAL.ink} strokeWidth={2} />
            <rect x={110} y={250 - R7.acido * 7} width={90} height={R7.acido * 7} rx={6} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
            <T x={155} y={240 - R7.acido * 7} size={18} bold color={CAL.f}>{`${R7.acido} mmol`}</T>
            <T x={155} y={272} size={18} bold>CH₃COOH</T>
            <rect x={280} y={250 - state.b * 7} width={90} height={state.b * 7} rx={6} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2.5} />
            <T x={325} y={240 - state.b * 7} size={18} bold color={CAL.p}>{`${state.b} mmol`}</T>
            <T x={325} y={272} size={18} bold>CH₃COO⁻</T>
            <T x={240} y={40} size={22} bold color={result?.ok ? CAL.ok : CAL.ink}>{state.b > 0 ? `pH = ${coma(pHRegulador(R7.acido, state.b))}` : "todavía no regula"}</T>
            {boton(252, "−", "Quitar 2 mmol de acetato", -R7.paso)}
            {boton(342, "+", "Añadir 2 mmol de acetato", R7.paso)}
          </svg>
        ),
      }}
    />
  );
}
