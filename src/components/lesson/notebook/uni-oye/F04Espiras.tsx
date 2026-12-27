"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, EspiraCircular, EspiraRect, Vec } from "./espira";
import { F04_DOUBTS } from "./tema6-dudas";
import { LEVEL, R4, checkR4 } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 4. Espira que entra, sale o cambia de tamaño. */

type State = { v: readonly string[]; checked: boolean };
const INITIAL: State = { v: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length <= 4 && s.v.every((x) => (R4.ids as readonly string[]).includes(x)) && new Set(s.v).size === s.v.length;
  return { v: ok ? s.v! : [], checked: s.checked === true };
};

function BordeFigure({ beat }: { beat: number }) {
  const x = [85, 205, 325][beat]!;
  return (
    <Lienzo label="Una espira entra en la región con campo, la cruza y sale">
      <Campo x={130} y={70} w={240} h={180} sentido="entrante" paso={40} region />
      <EspiraRect x={x} y={110} w={90} h={100} corriente={beat === 0 ? "antihoraria" : beat === 2 ? "horaria" : null} />
      <Vec x1={x + 100} y1={160} x2={x + 130} y2={160} color={EM.v} label="v" />
      <T x={250} y={50} size={20} bold color={EM.I}>{["entra: fem = B ℓ v", "dentro: fem = 0", "sale: fem = B ℓ v"][beat]!}</T>
      <T x={250} y={286} size={18} color={CAL.muted}>ℓ: el lado que cruza el borde</T>
    </Lienzo>
  );
}

function EncogeFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Bucle circular en un campo entrante cuyo radio disminuye">
      <Campo x={80} y={40} w={320} h={250} sentido="entrante" paso={46} />
      {beat >= 1 && <circle cx={240} cy={165} r={115} fill="none" stroke={CAL.muted} strokeWidth={2} strokeDasharray="7 6" />}
      <EspiraCircular cx={240} cy={165} r={beat ? 70 : 115} corriente={beat ? "horaria" : null} />
      <Vec x1={240} y1={165} x2={beat ? 310 : 355} y2={165} color={CAL.ink} width={2.4} label="r" lx={272} ly={155} />
      <T x={240} y={26} size={19} bold color={EM.B}>{beat ? "r disminuye: i horaria" : "B entrante"}</T>
    </Lienzo>
  );
}

function DosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo que cambia y área que cambia a la vez: dos aportaciones a la fem">
      <Campo x={70} y={60} w={340} h={180} sentido="entrante" paso={beat ? 34 : 56} />
      <EspiraRect x={90} y={80} w={beat ? 270 : 160} h={140} relleno="rgba(225,164,0,0.18)" />
      <Vec x1={(beat ? 270 : 160) + 100} y1={150} x2={(beat ? 270 : 160) + 150} y2={150} color={EM.v} label="v" {...(beat ? {} : { lx: 285, ly: 136 })} />
      <T x={240} y={40} size={20} bold color={EM.B}>{beat ? "después: más área y más B" : "antes"}</T>
      <T x={240} y={280} size={19} bold>Φ = B(t) · S(t)</T>
    </Lienzo>
  );
}

const CASOS = [
  { id: "1", x: 8, y: 6, campo: "1 B", e: { x: 55, y: 62, w: 46, h: 46 } },
  { id: "2", x: 244, y: 6, campo: "2 B", e: { x: 326, y: 56, w: 46, h: 46 } },
  { id: "3", x: 8, y: 162, campo: "1 B", e: { x: 55, y: 208, w: 46, h: 92 } },
  { id: "4", x: 244, y: 162, campo: "2 B", e: { x: 291, y: 208, w: 46, h: 92 } },
] as const;

function RetoFigure({ v, solved, onPick }: { v: readonly string[]; solved: boolean; onPick: (id: string) => void }) {
  return (
    <Lienzo label="Reto: ordenar cuatro espiras por su fem" interactive>
      {CASOS.map((c) => {
        const pos = v.indexOf(c.id);
        return (
          <g key={c.id} {...pulsable(`Espira ${c.id}${pos >= 0 ? `: puesto ${pos + 1}` : ": sin puesto"}`, () => onPick(c.id))} style={{ cursor: "pointer" }}>
            <rect x={c.x} y={c.y} width={228} height={150} rx={10} fill={CAL.card} stroke={solved ? CAL.ok : pos >= 0 ? EM.v : CAL.cardBorder} strokeWidth={pos >= 0 ? 2.4 : 1.4} />
            <Campo x={c.x + 70} y={c.y + 34} w={146} h={108} sentido="entrante" paso={c.campo === "2 B" ? 27 : 44} region />
            <EspiraRect {...c.e} />
            <Vec x1={c.e.x + c.e.w + 4} y1={c.e.y + c.e.h / 2} x2={c.e.x + c.e.w + 36} y2={c.e.y + c.e.h / 2} color={EM.v} width={3} />
            <T x={c.x + 12} y={c.y + 24} size={18} bold anchor="start">{c.id}</T>
            <T x={c.x + 143} y={c.y + 24} size={17} bold color={EM.B}>{c.campo}</T>
            {pos >= 0 && (
              <>
                <circle cx={c.x + 208} cy={c.y + 20} r={14} fill={solved ? CAL.ok : EM.v} />
                <T x={c.x + 208} y={c.y + 26} size={17} bold color="#ffffff">{`${pos + 1}º`}</T>
              </>
            )}
          </g>
        );
      })}
    </Lienzo>
  );
}

export default function F04Espiras() {
  const [state, setState] = useNotebookState("oye6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.v) : null;
  const pick = (id: string) => setState((s) => ({ v: s.v.includes(id) ? s.v.filter((x) => x !== id) : [...s.v, id], checked: false }));
  return (
    <Leccion
      id="oye6-04"
      title="Espira que entra, sale o cambia"
      level={LEVEL}
      dudas={F04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Entrar, estar y salir",
          eyebrow: "el borde del campo",
          textos: [
            <p key={0}>Mientras entra, el área con campo crece: hay fem y corriente.</p>,
            <p key={1}>Entera dentro, se mueve pero su flujo no cambia: ni fem ni corriente.</p>,
            <Fragment key={2}>
              <p>Al salir, el área disminuye y la corriente va al revés que al entrar.</p>
              <Note>Para ordenar fem, compara el producto B ℓ v.</Note>
            </Fragment>,
          ],
          figura: (beat) => <BordeFigure beat={beat} />,
        },
        {
          titulo: "Cambia de tamaño",
          eyebrow: "bucle que se cierra",
          textos: [
            <Fragment key={0}>
              <p>Si la espira es un círculo de radio r en un campo constante:</p>
              <Formula tex={String.raw`\Phi = B\,\pi r^2`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Al derivar, r también depende de t:</p>
              <Formula tex={String.raw`|\varepsilon| = B\,2\pi r|\frac{dr}{dt}|`} />
              <p>Cambia también la resistencia, porque el hilo del bucle se acorta.</p>
            </Fragment>,
          ],
          figura: (beat) => <EncogeFigure beat={beat} />,
        },
        {
          titulo: "Campo y área a la vez",
          eyebrow: "derivada de un producto",
          textos: [
            <Fragment key={0}>
              <p>A veces B cambia con el tiempo y además se mueve una barra.</p>
              <Formula tex={String.raw`\Phi = B(t)\,S(t)`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Se deriva el producto; hay dos términos:</p>
              <Formula tex={String.raw`\frac{d\Phi}{dt} = \frac{dB}{dt}S + B\,\frac{dS}{dt}`} />
              <Note tone="red">Usar solo B·L·v olvida el primer término.</Note>
            </Fragment>,
          ],
          figura: (beat) => <DosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el área cambia",
        lead: "Se conoce cómo se mueve o se deforma la espira. Se piden la fem, la corriente y el sentido.",
        caption: "Escribe el flujo para un instante cualquiera y deriva al final; no sustituyas t antes.",
        steps: [
          { tex: String.raw`\Phi(t) = B(t)\,S(t)`, reason: "S(t) es el área dentro del campo." },
          { tex: String.raw`|\varepsilon| = |\dfrac{d\Phi}{dt}|`, reason: "Con producto de funciones si B también cambia." },
          { tex: String.raw`R = \rho\,\dfrac{\ell}{A}`, reason: "Si es un hilo: longitud ℓ y sección A." },
          { tex: String.raw`i = \dfrac{|\varepsilon|}{R}`, reason: "Y el sentido, por Lenz." },
        ],
      }}
      reto={{
        titulo: "Reto: ordena las fem",
        lead: <>Las cuatro espiras van a la misma velocidad. Ordénalas de <strong>mayor a menor</strong> fem. El campo es B o 2 B.</>,
        caption: "Pulsa las espiras en orden; otra pulsación quita el puesto.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onPick={pick} />,
      }}
    />
  );
}
