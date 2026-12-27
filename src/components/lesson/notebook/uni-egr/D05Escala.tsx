"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { CAL, q } from "../uni-calc/dibujo";
import { BotonSvg } from "../uni-calc/dibujo";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CotaSvg, ESTILO, LETRA, Rotulo, TINTA } from "./linea";
import type { Marco } from "./montaje";
import { ESCALAS, HUECO, LEVEL, PLACA, R5, cabe, check5 } from "./tema4";
import { D05_DOUBTS } from "./tema4-dudas";

type State = { k: number; checked: boolean };
const INITIAL: State = { k: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: enRango(s.k, 0, ESCALAS.length - 1, 1) ? s.k : R5.inicial, checked: s.checked === true };
};
/** Marco en píxeles para acotar un dibujo hecho a `k` píxeles por milímetro real. */
const marco = (x: number, y: number, k: number): Marco => ({ X: (u) => q(x + u * k), Y: (v) => q(y - v * k), k, u0: 0, u1: 1, v0: 0, v1: 1 });
const Lienzo = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 480 320" role="img" aria-label={label} className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14 }}>{children}</svg>
);
const linea = (x1: number, y1: number, x2: number, y2: number, t: keyof typeof ESTILO, color?: string) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color ?? ESTILO[t].color} strokeWidth={ESTILO[t].w} strokeDasharray={ESTILO[t].dash} />
);

/** La misma pieza de 60 × 30 a tres escalas: la cota no cambia. */
function EscalaFigure({ beat }: { beat: number }) {
  const lados = [{ t: "1:1", f: 1, x: 36 }, { t: "1:2", f: 0.5, x: 216 }, { t: "2:1", f: 2, x: 222 }];
  const ver = beat === 0 ? [lados[0]!] : beat === 1 ? [lados[0]!, lados[1]!] : [lados[0]!, lados[2]!];
  return (
    <Lienzo label="Una pieza de 60 milímetros a varias escalas, con la misma cota">
      {ver.map((l) => {
        const k = 2 * l.f;
        const m = marco(l.x, 190, k);
        return (
          <g key={l.t}>
            <rect x={l.x} y={190 - 30 * k} width={60 * k} height={30 * k} fill="none" stroke={TINTA.linea} strokeWidth={2.6} />
            <CotaSvg c={{ t: "h", de: [0, 0], a: [60, 0], lado: "abajo", texto: "60" }} m={m} size={16} />
            <Rotulo x={l.x + 30 * k} y={260} size={20} bold color={CAL.f}>{l.t}</Rotulo>
          </g>
        );
      })}
      <Rotulo x={240} y={296} size={16}>La cota escribe siempre la medida real.</Rotulo>
    </Lienzo>
  );
}
const TIPOS = [
  { t: "vista", n: "Vista: gruesa y continua", d: "arista o contorno que se ve" },
  { t: "oculta", n: "Oculta: fina a trazos", d: "arista tapada por material" },
  { t: "eje", n: "Eje: fina de trazo y punto", d: "simetrías y centros de lo redondo" },
  { t: "fina", n: "Fina continua", d: "cotas, líneas auxiliares y rayado" },
] as const;
function LineasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los tipos de línea normalizados">
      {TIPOS.slice(0, beat === 0 ? 2 : 4).map((x, i) => {
        const y = 40 + i * 68;
        return (
          <g key={x.t}>
            {linea(30, y, 170, y, x.t)}
            <Rotulo x={196} y={y - 6} size={18} anchor="start" bold>{x.n}</Rotulo>
            <Rotulo x={196} y={y + 18} size={15} anchor="start" color={CAL.muted}>{x.d}</Rotulo>
          </g>
        );
      })}
    </Lienzo>
  );
}
/** Hoja A4 apaisada con márgenes y cajetín, a 1,4 px por mm. */
const A4 = { x: 32, y: 13, k: 1.4 };
function Hoja({ escala, children, simbolo = false }: { escala: string; children?: React.ReactNode; simbolo?: boolean }) {
  const { x, y, k } = A4;
  const [cx, cy] = [x + (287 - 110) * k, y + (200 - 32) * k];
  return (
    <>
      <rect x={x} y={y} width={297 * k} height={210 * k} fill="#fff" stroke={CAL.muted} strokeWidth={1} />
      <rect x={x + 20 * k} y={y + 10 * k} width={267 * k} height={190 * k} fill="none" stroke={TINTA.linea} strokeWidth={2} />
      <path d={`M${cx} ${cy}h${110 * k}v${32 * k}h${-110 * k}zm0 ${16 * k}h${110 * k}M${cx + 70 * k} ${cy + 16 * k}v${16 * k}`} fill="none" stroke={TINTA.linea} strokeWidth={1.4} />
      <text x={cx + 55 * k} y={cy + 11 * k} textAnchor="middle" fontSize={14} fill={CAL.ink} style={LETRA}>Título de la pieza</text>
      <text x={cx + 35 * k} y={cy + 27 * k} textAnchor="middle" fontSize={14} fontWeight={700} fill={CAL.ink} style={LETRA}>Escala {escala}</text>
      {simbolo && (
        <g stroke={TINTA.linea} strokeWidth={1.3} fill="none">
          <path d={`M${cx + 76 * k} ${cy + 22 * k}L${cx + 88 * k} ${cy + 19 * k}V${cy + 29 * k}L${cx + 76 * k} ${cy + 26 * k}Z`} />
          <circle cx={cx + 99 * k} cy={cy + 24 * k} r={5 * k} />
          <circle cx={cx + 99 * k} cy={cy + 24 * k} r={2 * k} />
        </g>
      )}
      {children}
    </>
  );
}
function FormatoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Formato A4 apaisado con márgenes y cajetín">
      <Hoja escala="1:2" simbolo={beat >= 2}>
        <Rotulo x={240} y={70} size={18} bold>A4: 297 × 210 mm</Rotulo>
        {beat >= 1 && <><Rotulo x={240} y={104} size={16}>Margen: 20 a la izquierda</Rotulo><Rotulo x={240} y={126} size={16}>y 10 en los demás lados</Rotulo></>}
        {beat >= 2 && <Rotulo x={240} y={175} size={16} color={CAL.f}>Símbolo de primer diedro, en el cajetín</Rotulo>}
      </Hoja>
    </Lienzo>
  );
}

export default function D05Escala() {
  const [state, setState] = useNotebookState<State>("egr4-05", INITIAL, validate);
  const result = state.checked ? check5(state.k) : null;
  const e = ESCALAS[state.k]!;
  const [pw, ph] = [PLACA.ancho * e.f * A4.k, PLACA.alto * e.f * A4.k];
  const [px, py] = [A4.x + 30 * A4.k, A4.y + 16 * A4.k];
  const color = !cabe(state.k) ? CAL.bad : result?.ok ? CAL.ok : TINTA.linea;
  const mover = (d: number) => setState((s) => ({ k: Math.max(0, Math.min(ESCALAS.length - 1, s.k + d)), checked: false }));
  return (
    <Leccion id="egr4-05" title="Escala, líneas y formato" level={LEVEL} dudas={D05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué es la escala", eyebrow: "dibujo frente a realidad",
          textos: [
            <Fragment key="a">
              <p>La escala compara lo que mide el <strong>dibujo</strong> con lo que mide la <strong>pieza</strong>.</p>
              <Formula tex={String.raw`E = \dfrac{\text{dibujo}}{\text{real}}`} />
            </Fragment>,
            <p key="b">A 1:2 el dibujo mide la mitad. La cota sigue diciendo la medida real.</p>,
            <Fragment key="c">
              <p>A 2:1 mide el doble: es una ampliación.</p>
              <Note>Normalizadas: 1:2, 1:5, 1:10, 2:1, 5:1, 10:1.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EscalaFigure beat={beat} />,
        },
        {
          titulo: "Cada línea dice algo", eyebrow: "tipos y grosores",
          textos: [
            <p key="a">La gruesa es el doble de ancha que las finas: por ejemplo, 0,5 y 0,25 mm.</p>,
            <Fragment key="b">
              <p>Los ejes sobresalen un poco del contorno.</p>
              <Note tone="red">Si coinciden: manda la vista, después la oculta y por último el eje.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LineasFigure beat={beat} />,
        },
        {
          titulo: "La hoja", eyebrow: "formato y cajetín",
          textos: [
            <p key="a">Los formatos son de la serie A. Cada uno es la mitad del anterior: A3 mide 420 × 297 y A4, 297 × 210.</p>,
            <p key="b">El recuadro deja margen; el de la izquierda, mayor, es para archivar.</p>,
            <p key="c">Abajo a la derecha va el <strong>cajetín</strong>: título, escala, autor y el símbolo del sistema de proyección.</p>,
          ],
          figura: (beat) => <FormatoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la escala", eyebrow: "Cómo se calcula; fórmula y proceso",
        lead: "Te dan una lámina y una cota, y piden la escala a la que está.",
        caption: "Mide entre ejes o entre aristas, justo donde apuntan las flechas de la cota.",
        steps: [
          { tex: String.raw`E = \dfrac{d}{R}`, reason: "Se mide en la lámina la longitud d y se lee en la cota la medida real R." },
          { tex: String.raw`E = 1 : \dfrac{R}{d}`, reason: "Si el dibujo es menor, se divide arriba y abajo entre d." },
          { tex: String.raw`d = E \cdot R`, reason: "Para redibujar a otra escala, cada medida real se multiplica por ella." },
          { tex: String.raw`E \cdot L \le H`, reason: "Se elige la mayor normalizada con la que la pieza de largo L cabe en el hueco H." },
        ],
      }}
      reto={{
        titulo: "Reto: que la placa quepa",
        lead: "La placa mide 440 × 240 mm y el hueco libre de este A4 es de 250 × 140 mm. Elige la escala.",
        caption: "Cambia de escala con los botones.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <svg viewBox="0 0 480 360" role="group" aria-label="Reto: elegir la escala de la placa" className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14 }}>
            <Hoja escala={e.t}>
              <svg x={A4.x} y={A4.y} width={297 * A4.k} height={210 * A4.k} viewBox={`${A4.x} ${A4.y} ${297 * A4.k} ${210 * A4.k}`}>
                <rect x={px} y={py} width={HUECO.ancho * A4.k} height={HUECO.alto * A4.k} fill={CAL.fTint} stroke={CAL.f} strokeDasharray="5 4" />
                <rect x={px} y={py} width={q(pw)} height={q(ph)} fill="none" stroke={color} strokeWidth={2.6} />
                {[0.2, 0.8].map((t) => <circle key={t} cx={q(px + pw * t)} cy={q(py + ph / 2)} r={q(ph / 6)} fill="none" stroke={color} strokeWidth={2.4} />)}
              </svg>
            </Hoja>
            <BotonSvg x={150} y={318} w={46} h={32} label="Escala menor" text="−" onPress={() => mover(-1)} disabled={state.k === 0} />
            <text x={240} y={340} textAnchor="middle" fontSize={20} fontWeight={700} fill={CAL.ink} style={LETRA}>{e.t}</text>
            <BotonSvg x={284} y={318} w={46} h={32} label="Escala mayor" text="+" onPress={() => mover(1)} disabled={state.k === ESCALAS.length - 1} />
          </svg>
        ),
      }}
    />
  );
}
