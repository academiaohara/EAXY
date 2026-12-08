"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Ball, Coin, DieFace, seeded } from "../naturales-1eso/azar";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "./FuncionesLessons";
import { LOADED, checkBastoFigura, checkCaraPar, checkDadoCargado, checkIndependientes, checkNiNi, checkUrna38, es } from "./prob1b";

export const RED = C.derivative;
export const BLUE = C.curve;
export const pick = <T,>(raw: unknown, ok: (x: unknown) => x is T): T[] => (Array.isArray(raw) ? [...new Set(raw.filter(ok))] : []);
export const isStr = (x: unknown): x is string => typeof x === "string";
const isInt = (lo: number, hi: number) => (x: unknown): x is number => Number.isInteger(x) && (x as number) >= lo && (x as number) <= hi;
export const clamp = (v: unknown, fb: number, lo: number, hi: number) => (typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : fb);

export function Svg({ label, children, group = false }: { label: string; children: ReactNode; group?: boolean }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role={group ? "group" : "img"} aria-label={label}>
      {children}
    </svg>
  );
}
export const T = ({ x, y, children, size = 14, color = C.ink, bold = false, anchor = "middle" }: { x: number; y: number; children: ReactNode; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} pointerEvents="none">
    {children}
  </text>
);

/* ── Diagrama de Venn de un dado: A = par, B = múltiplo de 3 ── */
const VENN_POS: Record<number, [number, number]> = { 2: [150, 135], 4: [150, 195], 6: [240, 165], 3: [320, 165], 1: [60, 280], 5: [420, 280] };
function DiceVenn({ lit = [], onTap, shade }: { lit?: number[]; onTap?: (n: number) => void; shade?: ReactNode }) {
  return (
    <g>
      <rect x={20} y={30} width={440} height={275} rx={14} fill="#fffef7" stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
      <T x={36} y={52} anchor="start" bold color={C.muted}>E</T>
      {shade}
      <circle cx={195} cy={165} r={100} fill="none" stroke={BLUE} strokeWidth={2.4} pointerEvents="none" />
      <circle cx={285} cy={165} r={100} fill="none" stroke={RED} strokeWidth={2.4} pointerEvents="none" />
      <T x={150} y={54} bold color={BLUE}>A = par</T>
      <T x={340} y={54} bold color={RED}>B = múltiplo de 3</T>
      {[1, 2, 3, 4, 5, 6].map((n) => {
        const [x, y] = VENN_POS[n]!;
        const on = lit.includes(n);
        const mark = (
          <g>
            <circle cx={x} cy={y} r={19} fill={on ? `${C.point}33` : "#fff"} stroke={on ? C.point : C.muted} strokeWidth={on ? 2.6 : 1.4} />
            <T x={x} y={y + 6} size={18} bold color={on ? C.point : C.ink}>
              {n}
            </T>
          </g>
        );
        return onTap ? (
          <Tap key={n} label={`Número ${n}`} pressed={on} onTap={() => onTap(n)}>
            {mark}
          </Tap>
        ) : (
          <g key={n} pointerEvents="none">
            {mark}
          </g>
        );
      })}
    </g>
  );
}

/* ── Baraja española en rejilla: 4 palos × 10 cartas ── */
const PALOS = ["Oros", "Bastos", "Copas", "Espadas"];
const CARTAS = ["A", "2", "3", "4", "5", "6", "7", "S", "C", "R"];
const CX = 96,
  CY = 70,
  CW = 34,
  CH = 42;
function CardGrid({ rows = [], cols = [], cells, onRow, onCol }: { rows?: number[]; cols?: number[]; cells?: (r: number, c: number) => boolean; onRow?: (r: number) => void; onCol?: (c: number) => void }) {
  const lit = (r: number, c: number) => (cells ? cells(r, c) : rows.includes(r) || cols.includes(c));
  const both = (r: number, c: number) => !cells && rows.includes(r) && cols.includes(c);
  let count = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) if (lit(r, c)) count++;
  return (
    <g>
      {PALOS.map((p, r) => {
        const head = (
          <g>
            <rect x={CX - 78} y={CY + r * CH + 6} width={72} height={CH - 12} rx={8} fill={rows.includes(r) ? `${C.point}33` : "#fff"} stroke={onRow ? C.point : "none"} strokeWidth={1.6} />
            <T x={CX - 42} y={CY + r * CH + 26} size={13} bold>
              {p}
            </T>
          </g>
        );
        return onRow ? (
          <Tap key={p} label={`Palo de ${p.toLowerCase()}`} pressed={rows.includes(r)} onTap={() => onRow(r)}>
            {head}
          </Tap>
        ) : (
          <g key={p} pointerEvents="none">
            {head}
          </g>
        );
      })}
      {CARTAS.map((k, c) => {
        const head = (
          <g>
            <rect x={CX + c * CW + 3} y={CY - 34} width={CW - 6} height={28} rx={7} fill={cols.includes(c) ? `${C.point}33` : "#fff"} stroke={onCol ? C.point : "none"} strokeWidth={1.6} />
            <T x={CX + c * CW + CW / 2} y={CY - 15} size={13} bold>
              {k}
            </T>
          </g>
        );
        const name = { A: "as", S: "sota", C: "caballo", R: "rey" }[k] ?? k;
        return onCol ? (
          <Tap key={k} label={`Columna ${name}`} pressed={cols.includes(c)} onTap={() => onCol(c)}>
            {head}
          </Tap>
        ) : (
          <g key={k} pointerEvents="none">
            {head}
          </g>
        );
      })}
      <g pointerEvents="none">
        {PALOS.map((_, r) =>
          CARTAS.map((__, c) => (
            <rect key={`${r}-${c}`} x={CX + c * CW + 2} y={CY + r * CH + 2} width={CW - 4} height={CH - 4} rx={5} fill={both(r, c) ? `${C.point}88` : lit(r, c) ? `${C.point}33` : "#fffef7"} stroke={lit(r, c) ? C.point : "#c9d3e0"} strokeWidth={lit(r, c) ? 1.8 : 1} />
          )),
        )}
        <T x={CX + 170} y={CY + 4 * CH + 30} size={15} bold color={C.point}>
          {`Marcadas: ${count} de 40`}
        </T>
      </g>
    </g>
  );
}

/* ── Urna con bolas rojas y azules ── */
export function Urn({ cx, r, b, label, onTake }: { cx: number; r: number; b: number; label: string; onTake?: (c: "r" | "b") => void }) {
  const balls: ("r" | "b")[] = [...Array<"r">(r).fill("r"), ...Array<"b">(b).fill("b")];
  return (
    <g>
      <path d={`M${cx - 72},80 L${cx - 62},270 Q${cx},286 ${cx + 62},270 L${cx + 72},80`} fill="#eef4fb" stroke={C.muted} strokeWidth={2} pointerEvents="none" />
      <T x={cx} y={68} bold size={13}>
        {label}
      </T>
      {balls.map((c, i) => {
        const ball = <Ball x={cx - 40 + (i % 3) * 40} y={250 - Math.floor(i / 3) * 40} r={16} color={c === "r" ? RED : BLUE} />;
        return onTake ? (
          <Tap key={i} label={`Quitar una bola ${c === "r" ? "roja" : "azul"}`} pressed={false} onTap={() => onTake(c)}>
            {ball}
          </Tap>
        ) : (
          <g key={i} pointerEvents="none">
            {ball}
          </g>
        );
      })}
    </g>
  );
}

/* ── Cuadrado de área 1: A son las columnas de la izquierda y B lo sombreado ── */
const SQ = { x: 140, y: 60, s: 200 };
function AreaSquare({ a = 4, ha, hn, children }: { a?: number; ha: number; hn: number; children?: ReactNode }) {
  const u = SQ.s / 10;
  const bottom = SQ.y + SQ.s;
  return (
    <g>
      <g pointerEvents="none">
        <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
        <rect x={SQ.x} y={SQ.y} width={a * u} height={SQ.s} fill={`${BLUE}18`} />
        <rect x={SQ.x} y={bottom - ha * u} width={a * u} height={ha * u} fill={`${RED}55`} stroke={RED} strokeWidth={1.6} />
        <rect x={SQ.x + a * u} y={bottom - hn * u} width={(10 - a) * u} height={hn * u} fill={`${RED}33`} stroke={RED} strokeWidth={1.6} />
        <line x1={SQ.x + a * u} x2={SQ.x + a * u} y1={SQ.y} y2={bottom} stroke={BLUE} strokeWidth={2.4} />
        <T x={SQ.x + (a * u) / 2} y={SQ.y - 10} bold color={BLUE}>
          {`A (${es(a / 10)})`}
        </T>
        <T x={SQ.x + a * u + ((10 - a) * u) / 2} y={SQ.y - 10} bold color={C.muted}>
          Aᶜ
        </T>
        <T x={SQ.x + SQ.s + 14} y={bottom - 6} anchor="start" bold color={RED}>
          B
        </T>
      </g>
      {children}
    </g>
  );
}

/* ── n1b-91 · Experimentos aleatorios y sucesos ── */
type S91 = { sel: string[]; checked: boolean };
export function P91Experimentos() {
  return (
    <FnLesson<S91>
      id="n1b-91"
      title="Experimentos aleatorios y sucesos"
      initial={{ sel: [], checked: false }}
      validate={(raw) => ({ sel: pick((raw as Partial<S91>)?.sel, isStr).filter((x) => /^[CX][1-6]$/.test(x)), checked: (raw as Partial<S91>)?.checked === true })}
      check={(s) => checkCaraPar(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · aleatorio",
          title: "Experimento aleatorio",
          say: "Un experimento es aleatorio si, repetido en las mismas condiciones, no se puede predecir el resultado.",
          doubt: ["¿Soltar una piedra es aleatorio?", "No: se sabe de antemano que cae."],
          text: [<p key="0">Lanzar un dado: aleatorio.</p>, <p key="1">El conjunto de resultados es el espacio muestral E.</p>, <Formula key="2" tex="E = \{1, 2, 3, 4, 5, 6\}" />],
          draw: (beat) => (
            <Svg label="Las seis caras de un dado">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <DieFace key={n} x={40 + (n - 1) * 70} y={120} s={56} n={n} on={beat >= 1} color={C.point} />
              ))}
              {beat >= 2 && (
                <T x={240} y={230} size={18} bold color={C.point}>
                  E: 6 resultados
                </T>
              )}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sucesos",
          title: "Sucesos",
          say: "Un suceso es cualquier subconjunto de E. Si tiene un solo resultado es elemental.",
          doubt: ["¿Y E y el vacío?", "E es el suceso seguro y ∅, el imposible."],
          text: [<p key="0">«Sacar par» = {"{2, 4, 6}"}.</p>, <p key="1">«Sacar un 5» = {"{5}"}: elemental.</p>, <p key="2">«Sacar un 7» = ∅: imposible.</p>],
          draw: (beat) => (
            <Svg label="Sucesos de un dado">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <DieFace key={n} x={40 + (n - 1) * 70} y={120} s={56} n={n} on={(beat === 0 && n % 2 === 0) || (beat >= 1 && n === 5)} color={beat === 0 ? C.point : C.tangent} />
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · compuestos",
          title: "Experimentos compuestos",
          say: "Si se lanzan dos monedas, cada resultado es una pareja ordenada. El espacio muestral tiene 2 · 2 = 4 resultados.",
          doubt: ["¿(C, X) y (X, C) son lo mismo?", "No: importa qué moneda sale cara."],
          text: [<Formula key="0" tex="E = \{CC,\ CX,\ XC,\ XX\}" />, <p key="1">«Exactamente una cara» = {"{CX, XC}"}.</p>, <Note key="2" tone="blue">Con un dado y una moneda: 6 · 2 = 12 resultados.</Note>],
          draw: (beat) => (
            <Svg label="Resultados de dos monedas">
              {(["CC", "CX", "XC", "XX"] as const).map((p, i) => {
                const on = beat >= 1 && (p === "CX" || p === "XC");
                return (
                  <g key={p}>
                    <rect x={30 + i * 108} y={110} width={96} height={80} rx={12} fill={on ? `${C.point}22` : "#fffef7"} stroke={on ? C.point : "#c9d3e0"} strokeWidth={on ? 2.4 : 1.2} />
                    <Coin x={56 + i * 108} y={150} r={20} side={p[0] as "C" | "X"} />
                    <Coin x={104 + i * 108} y={150} r={20} side={p[1] as "C" | "X"} />
                  </g>
                );
              })}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el suceso «cara y par»",
        say: "Se lanzan una moneda y un dado. Marca en la tabla todos los resultados del suceso «cara y número par».",
        hint: "Fila de la cara, y solo las columnas pares.",
        lead: (
          <>
            Moneda y dado: la tabla es el <strong>espacio muestral</strong>. Toca los resultados del suceso <strong>«cara y número par»</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: espacio muestral de moneda y dado" group>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <g key={n} pointerEvents="none">
                <DieFace x={112 + (n - 1) * 58} y={50} s={40} n={n} />
              </g>
            ))}
            {(["C", "X"] as const).map((side, r) => (
              <g key={side}>
                <g pointerEvents="none">
                  <Coin x={70} y={140 + r * 80} r={22} side={side} />
                </g>
                {[1, 2, 3, 4, 5, 6].map((n) => {
                  const id = `${side}${n}`;
                  const on = s.sel.includes(id);
                  return (
                    <Tap key={id} label={`Resultado ${side === "C" ? "cara" : "cruz"} y ${n}`} pressed={on} onTap={() => set((q) => ({ ...q, sel: toggle(q.sel, id) }))}>
                      <rect x={106 + (n - 1) * 58} y={108 + r * 80} width={52} height={64} rx={8} fill={on ? `${ink}33` : "#fffef7"} stroke={on ? ink : "#c9d3e0"} strokeWidth={on ? 2.4 : 1.2} />
                      <T x={132 + (n - 1) * 58} y={146 + r * 80} size={16} bold color={on ? ink : C.ink}>
                        {id}
                      </T>
                    </Tap>
                  );
                })}
              </g>
            ))}
            <T x={280} y={300} size={13} color={C.muted}>
              {`E tiene 2 · 6 = 12 resultados · marcados: ${s.sel.length}`}
            </T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-92 · Operaciones con sucesos ── */
type S92 = { sel: number[]; checked: boolean };
export function P92Operaciones() {
  return (
    <FnLesson<S92>
      id="n1b-92"
      title="Operaciones con sucesos"
      initial={{ sel: [], checked: false }}
      validate={(raw) => ({ sel: pick((raw as Partial<S92>)?.sel, isInt(1, 6)), checked: (raw as Partial<S92>)?.checked === true })}
      check={(s) => checkNiNi(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · unión e intersección",
          title: "A o B, A y B",
          say: "A ∪ B ocurre si ocurre A o B (o los dos). A ∩ B, si ocurren los dos a la vez.",
          doubt: ["¿Qué son incompatibles?", "Sucesos que no pueden ocurrir a la vez: A ∩ B = ∅."],
          text: [<p key="0">Dado: A = par, B = múltiplo de 3.</p>, <Formula key="1" tex="A \cup B = \{2, 3, 4, 6\}" />, <Formula key="2" tex="A \cap B = \{6\}" />],
          draw: (beat) => <Svg label="Unión e intersección en un diagrama de Venn"><DiceVenn lit={beat === 1 ? [2, 3, 4, 6] : beat >= 2 ? [6] : []} /></Svg>,
        },
        {
          eyebrow: "Explicar · diferencia y contrario",
          title: "A − B y Aᶜ",
          say: "A − B ocurre si ocurre A y no B. El contrario Aᶜ ocurre cuando no ocurre A.",
          doubt: ["¿Cuánto suman A y Aᶜ?", "Juntos forman E y no se solapan."],
          text: [<Formula key="0" tex="A - B = \{2, 4\}" />, <Formula key="1" tex="A^c = \{1, 3, 5\}" />, <Formula key="2" tex="B^c = \{1, 2, 4, 5\}" />],
          draw: (beat) => <Svg label="Diferencia y contrario en un diagrama de Venn"><DiceVenn lit={[[2, 4], [1, 3, 5], [1, 2, 4, 5]][Math.min(beat, 2)]} /></Svg>,
        },
        {
          eyebrow: "Explicar · De Morgan",
          title: "Leyes de De Morgan",
          say: "«No (A o B)» es «ni A ni B». «No (A y B)» es «no A o no B».",
          doubt: ["¿Para qué sirven?", "Para pasar de un contrario de unión a una intersección de contrarios, y al revés."],
          text: [<Formula key="0" tex="(A \cup B)^c = A^c \cap B^c" />, <Formula key="1" tex="(A \cap B)^c = A^c \cup B^c" />, <Note key="2" tone="blue">Fuera de los dos círculos = ni A ni B.</Note>],
          draw: (beat) => <Svg label="Leyes de De Morgan"><DiceVenn lit={beat === 1 ? [1, 2, 3, 4, 5] : []} /></Svg>,
        },
      ]}
      reto={{
        title: "ni par ni múltiplo de 3",
        say: "A = par y B = múltiplo de 3. Toca los números del suceso (A ∪ B)ᶜ.",
        hint: "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ: fuera de los dos círculos.",
        lead: (
          <>
            Con un dado, A = par y B = múltiplo de 3. Toca los números del suceso <strong>(A ∪ B)ᶜ</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: contrario de una unión" group>
            <DiceVenn lit={s.sel} onTap={(n) => set((q) => ({ ...q, sel: toggle(q.sel, n) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-93 · Asignación de probabilidades ── */
type S93 = { r: number; b: number; checked: boolean };
export function P93Asignacion() {
  const rnd = seeded(11);
  const freq: number[] = [];
  let heads = 0;
  for (let i = 1; i <= 200; i++) {
    if (rnd() < 0.5) heads++;
    freq.push(heads / i);
  }
  const path = freq.map((f, i) => `${i ? "L" : "M"}${50 + (i * 400) / 199},${270 - f * 200}`).join(" ");
  return (
    <FnLesson<S93>
      id="n1b-93"
      title="Asignación de probabilidades"
      initial={{ r: 2, b: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S93>;
        const red = clamp(r.r, 2, 0, 12);
        return { r: red, b: clamp(r.b, 2, 0, 12 - red), checked: r.checked === true };
      }}
      check={(s) => checkUrna38(s.r, s.b)}
      theory={[
        {
          eyebrow: "Explicar · Laplace",
          title: "La regla de Laplace",
          say: "Si todos los resultados son igual de probables, la probabilidad es casos favorables entre casos posibles.",
          doubt: ["¿Cuándo vale?", "Con dados, monedas y bolas sin trucar: hay una simetría."],
          text: [<Formula key="0" tex="P(A) = \dfrac{\text{casos favorables}}{\text{casos posibles}}" />, <p key="1">7 rojas y 3 azules.</p>, <Formula key="2" tex="P(\text{roja}) = \dfrac{7}{10}" />],
          draw: (beat) => <Svg label="Urna con 7 rojas y 3 azules"><Urn cx={240} r={beat >= 1 ? 7 : 0} b={beat >= 1 ? 3 : 0} label="7 rojas y 3 azules" /></Svg>,
        },
        {
          eyebrow: "Explicar · baraja",
          title: "Laplace con la baraja",
          say: "La baraja española tiene 40 cartas: 4 palos de 10. Un suceso compuesto suma sus casos.",
          doubt: ["¿Qué son las figuras?", "El as, la sota, el caballo y el rey: 16 cartas."],
          text: [<Formula key="0" tex="P(\text{rey}) = \dfrac{4}{40} = \dfrac{1}{10}" />, <Formula key="1" tex="P(\text{copa}) = \dfrac{10}{40} = \dfrac{1}{4}" />, <Formula key="2" tex="P(\text{rey de copas}) = \dfrac{1}{40}" />],
          draw: (beat) => (
            <Svg label="Baraja española">
              <CardGrid cells={(r, c) => (beat === 0 ? c === 9 : beat === 1 ? r === 2 : r === 2 && c === 9)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · frecuencias",
          title: "Frecuencias relativas",
          say: "Si no hay simetría, se repite el experimento muchas veces: la frecuencia relativa se estabiliza cerca de la probabilidad.",
          doubt: ["¿Dos casos dan 1/2?", "No siempre: zurdo o diestro no son igual de probables."],
          text: [<p key="0">200 lanzamientos de una moneda.</p>, <p key="1">Al principio la frecuencia de cara oscila.</p>, <Note key="2" tone="green">Después se pega a 0,5: ley de los grandes números.</Note>],
          draw: (beat) => (
            <Svg label="Frecuencia relativa de cara en 200 lanzamientos">
              <line x1={50} x2={450} y1={270} y2={270} stroke={C.muted} />
              <line x1={50} x2={50} y1={60} y2={270} stroke={C.muted} />
              <T x={40} y={74} anchor="end" size={12}>1</T>
              <T x={40} y={174} anchor="end" size={12}>0,5</T>
              <T x={450} y={290} anchor="end" size={12}>200</T>
              {beat >= 2 && <line x1={50} x2={450} y1={170} y2={170} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} />}
              {beat >= 1 && <path d={path} fill="none" stroke={BLUE} strokeWidth={2.4} />}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una urna con P(roja) = 3/8",
        say: "Quita y mete bolas hasta que la probabilidad de sacar una roja sea 3/8.",
        hint: "3 rojas por cada 8 bolas.",
        lead: (
          <>
            Toca una bola de la urna para <strong>quitarla</strong> o una de la reserva para <strong>meterla</strong>, hasta que <strong>P(roja) = 3/8</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: urna con probabilidad 3/8" group>
            <Urn cx={200} r={s.r} b={s.b} label={`P(roja) = ${s.r}/${s.r + s.b}`} onTake={(c) => set((q) => ({ ...q, r: q.r - (c === "r" ? 1 : 0), b: q.b - (c === "b" ? 1 : 0) }))} />
            <T x={400} y={150} size={12} color={C.muted}>
              reserva
            </T>
            <Tap label="Meter una bola roja" pressed={false} onTap={() => set((q) => (q.r + q.b < 12 ? { ...q, r: q.r + 1 } : q))}>
              <Ball x={400} y={185} r={16} color={RED} label="+" />
            </Tap>
            <Tap label="Meter una bola azul" pressed={false} onTap={() => set((q) => (q.r + q.b < 12 ? { ...q, b: q.b + 1 } : q))}>
              <Ball x={400} y={228} r={16} color={BLUE} label="+" />
            </Tap>
            <T x={400} y={290} size={12} color={ink}>
              máximo 12
            </T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-94 · Axiomas y suceso contrario ── */
type S94 = { k: number; checked: boolean };
const BASE94 = 270;
const U94 = 20;
function Bars({ values, color, children }: { values: number[]; color: (i: number) => string; children?: ReactNode }) {
  return (
    <g>
      <g pointerEvents="none">
        <line x1={50} x2={450} y1={BASE94} y2={BASE94} stroke={C.muted} />
        {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
          <g key={v}>
            <line x1={50} x2={450} y1={BASE94 - v * 20 * U94} y2={BASE94 - v * 20 * U94} stroke="#e3e9f2" />
            <T x={42} y={BASE94 - v * 20 * U94 + 4} anchor="end" size={11} color={C.muted}>
              {es(v)}
            </T>
          </g>
        ))}
        {values.map((k, i) => (
          <g key={i}>
            <rect x={70 + i * 64} y={BASE94 - k * U94} width={44} height={k * U94} fill={`${color(i)}55`} stroke={color(i)} strokeWidth={2} />
            <DieFace x={76 + i * 64} y={BASE94 + 8} s={32} n={i + 1} />
          </g>
        ))}
      </g>
      {children}
    </g>
  );
}
export function P94Axiomas() {
  return (
    <FnLesson<S94>
      id="n1b-94"
      title="Axiomas de Kolmogorov y suceso contrario"
      initial={{ k: 0, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S94>)?.k, 0, 0, 10), checked: (raw as Partial<S94>)?.checked === true })}
      check={(s) => checkDadoCargado(s.k)}
      theory={[
        {
          eyebrow: "Explicar · axiomas",
          title: "Los tres axiomas",
          say: "Una probabilidad da a cada suceso un número: el total vale 1, nunca es negativo y, si dos sucesos son incompatibles, la de su unión es la suma.",
          doubt: ["¿Por qué esos tres?", "Son las reglas de cualquier medida, como el área, con el total igual a 1."],
          text: [<Formula key="0" tex="1)\ P(E) = 1" />, <Formula key="1" tex="2)\ P(A) \geq 0" />, <Formula key="2" tex="3)\ A \cap B = \varnothing \Rightarrow P(A \cup B) = P(A) + P(B)" />],
          draw: (beat) => <Svg label="Probabilidades de un dado normal"><Bars values={[10 / 3, 10 / 3, 10 / 3, 10 / 3, 10 / 3, 10 / 3]} color={(i) => (beat >= 2 && i < 2 ? C.point : BLUE)} /></Svg>,
        },
        {
          eyebrow: "Explicar · contrario",
          title: "El suceso contrario",
          say: "A y Aᶜ son incompatibles y juntos forman E, así que P(A) + P(Aᶜ) = 1.",
          doubt: ["¿Y P(∅)?", "∅ es el contrario de E: P(∅) = 1 − 1 = 0."],
          text: [<Formula key="0" tex="P(A^c) = 1 - P(A)" />, <p key="1">P(as) = 4/40.</p>, <Formula key="2" tex="P(\text{no as}) = 1 - \dfrac{4}{40} = \dfrac{9}{10}" />],
          draw: (beat) => (
            <Svg label="Una barra de longitud 1 partida en A y su contrario">
              <rect x={40} y={140} width={40} height={40} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} />
              <rect x={80} y={140} width={360} height={40} fill={beat >= 1 ? `${BLUE}33` : "#fffef7"} stroke={BLUE} strokeWidth={2} />
              <T x={60} y={130} bold color={C.point}>A</T>
              <T x={260} y={130} bold color={BLUE}>Aᶜ</T>
              {beat >= 2 && <T x={260} y={166} bold color={BLUE}>9/10</T>}
              <T x={40} y={205} size={12} color={C.muted}>0</T>
              <T x={440} y={205} size={12} color={C.muted}>1</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · al menos uno",
          title: "«Al menos uno» por el contrario",
          say: "«Al menos una cara» tiene muchos casos; su contrario, «ninguna cara», solo uno.",
          doubt: ["¿Siempre conviene?", "Cuando el contrario tiene menos casos, sí."],
          text: [<p key="0">Dos monedas: ninguna cara = XX.</p>, <Formula key="1" tex="P(\text{ninguna}) = \dfrac{1}{4}" />, <Formula key="2" tex="P(\text{al menos una}) = 1 - \dfrac{1}{4} = \dfrac{3}{4}" />],
          draw: (beat) => (
            <Svg label="Al menos una cara con dos monedas">
              {(["CC", "CX", "XC", "XX"] as const).map((p, i) => {
                const on = beat >= 2 ? p !== "XX" : beat >= 0 && p === "XX";
                const color = beat >= 2 ? C.tangent : C.secant;
                return (
                  <g key={p}>
                    <rect x={30 + i * 108} y={110} width={96} height={80} rx={12} fill={on ? `${color}22` : "#fffef7"} stroke={on ? color : "#c9d3e0"} strokeWidth={on ? 2.4 : 1.2} />
                    <Coin x={56 + i * 108} y={150} r={20} side={p[0] as "C" | "X"} />
                    <Coin x={104 + i * 108} y={150} r={20} side={p[1] as "C" | "X"} />
                  </g>
                );
              })}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el dado cargado",
        say: "Un dado está trucado: las caras 1 a 5 tienen las probabilidades dibujadas. Sube o baja la barra del 6 para que sea una probabilidad.",
        hint: "Las seis barras tienen que sumar 1.",
        lead: (
          <>
            Dado <strong>trucado</strong>. Arrastra la <strong>barra del 6</strong> hasta su probabilidad.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: dado cargado" group>
            <Bars values={[...LOADED, s.k]} color={(i) => (i === 5 ? ink : BLUE)}>
              <DraggablePoint x={70 + 5 * 64 + 22} y={BASE94 - s.k * U94} label="Barra del 6" color={ink} step={U94} onMove={(_, my) => set((q) => ({ ...q, k: clamp((BASE94 - my) / U94, 0, 0, 10) }))} />
              <T x={250} y={40} size={14} bold color={ink}>
                {`Suma = ${es((LOADED.reduce((a, b) => a + b, 0) + s.k) / 20)}`}
              </T>
            </Bars>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-95 · Probabilidad de la unión ── */
type S95 = { rows: number[]; cols: number[]; checked: boolean };
export function P95Union() {
  return (
    <FnLesson<S95>
      id="n1b-95"
      title="Probabilidad de la unión de sucesos"
      initial={{ rows: [], cols: [], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S95>;
        return { rows: pick(r.rows, isInt(0, 3)), cols: pick(r.cols, isInt(0, 9)), checked: r.checked === true };
      }}
      check={(s) => checkBastoFigura(s.rows, s.cols)}
      theory={[
        {
          eyebrow: "Explicar · solapamiento",
          title: "Cuando los sucesos se solapan",
          say: "Al sumar P(A) y P(B), lo que está en los dos se cuenta dos veces. Hay que restarlo una vez.",
          doubt: ["¿Y si son incompatibles?", "Entonces P(A ∩ B) = 0 y basta con sumar."],
          text: [<Formula key="0" tex="P(A \cup B) = P(A) + P(B) - P(A \cap B)" />, <p key="1">Dado: P(par) = 3/6, P(múlt. 3) = 2/6.</p>, <Formula key="2" tex="P(A \cup B) = \tfrac{3}{6} + \tfrac{2}{6} - \tfrac{1}{6} = \tfrac{4}{6}" />],
          draw: (beat) => <Svg label="El 6 está en los dos sucesos"><DiceVenn lit={beat >= 2 ? [2, 3, 4, 6] : beat >= 1 ? [6] : []} /></Svg>,
        },
        {
          eyebrow: "Explicar · baraja",
          title: "As u oro",
          say: "Hay 4 ases y 10 oros, pero el as de oros está en los dos grupos.",
          doubt: ["¿Por qué 13 y no 14?", "Porque el as de oros solo es una carta."],
          text: [<p key="0">Ases: 4. Oros: 10.</p>, <p key="1">As de oros: en los dos.</p>, <Formula key="2" tex="P = \tfrac{4}{40} + \tfrac{10}{40} - \tfrac{1}{40} = \tfrac{13}{40}" />],
          draw: (beat) => (
            <Svg label="As u oro en la baraja">
              <CardGrid rows={beat >= 1 ? [0] : []} cols={[0]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · incompatibles",
          title: "Copa u oro",
          say: "Una carta no puede ser copa y oro a la vez: son incompatibles y las probabilidades se suman sin restar nada.",
          doubt: ["¿Incompatible es lo mismo que contrario?", "No: copa y oro son incompatibles, pero hay cartas que no son ninguna de las dos."],
          text: [<p key="0">Copas: 10. Oros: 10.</p>, <p key="1">Copa y oro a la vez: ninguna.</p>, <Formula key="2" tex="P = \tfrac{10}{40} + \tfrac{10}{40} = \tfrac{1}{2}" />],
          draw: (beat) => (
            <Svg label="Copa u oro en la baraja">
              <CardGrid rows={beat >= 1 ? [0, 2] : [2]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "basto o figura",
        say: "Marca en la baraja el suceso «basto o figura» tocando palos y columnas.",
        hint: "Las figuras son as, sota, caballo y rey. Mira cuántas cartas quedan marcadas dos veces.",
        lead: (
          <>
            Toca <strong>palos</strong> (a la izquierda) y <strong>columnas</strong> (arriba) hasta marcar el suceso <strong>«basto o figura»</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: basto o figura" group>
            <CardGrid rows={s.rows} cols={s.cols} onRow={(r) => set((q) => ({ ...q, rows: toggle(q.rows, r) }))} onCol={(c) => set((q) => ({ ...q, cols: toggle(q.cols, c) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-96 · Condicionada e independencia ── */
type S96 = { ha: number; hn: number; checked: boolean };
export function P96Condicionada() {
  return (
    <FnLesson<S96>
      id="n1b-96"
      title="Probabilidad condicionada e independencia"
      initial={{ ha: 3, hn: 8, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S96>;
        return { ha: clamp(r.ha, 3, 0, 10), hn: clamp(r.hn, 8, 0, 10), checked: r.checked === true };
      }}
      check={(s) => checkIndependientes(s.ha, s.hn)}
      theory={[
        {
          eyebrow: "Explicar · reemplazamiento",
          title: "Con y sin reemplazamiento",
          say: "Urna con 3 verdes y 2 rojas. Si la primera bola se devuelve, la segunda extracción no cambia; si no se devuelve, sí.",
          doubt: ["¿Qué significa la barra?", "P(V/V) se lee «probabilidad de verde sabiendo que salió verde»."],
          text: [<p key="0">Urna: 3 verdes y 2 rojas.</p>, <Formula key="1" tex="\text{Con: } \tfrac{3}{5}\cdot\tfrac{3}{5} = \tfrac{9}{25}" />, <Formula key="2" tex="\text{Sin: } \tfrac{3}{5}\cdot\tfrac{2}{4} = \tfrac{3}{10}" />],
          draw: (beat) => (
            <Svg label="Urna antes y después de sacar una verde">
              {[0, 1].map((k) => {
                const g = k === 1 && beat >= 2 ? 2 : 3;
                return (
                  <g key={k} opacity={k === 1 && beat < 1 ? 0.2 : 1}>
                    <T x={120 + k * 240} y={90} bold size={13}>
                      {k === 0 ? "1.ª extracción" : beat >= 2 ? "2.ª, sin devolver" : "2.ª, devolviendo"}
                    </T>
                    {Array.from({ length: g + 2 }, (_, i) => (
                      <Ball key={i} x={60 + k * 240 + (i % 3) * 50} y={150 + Math.floor(i / 3) * 50} r={18} color={i < g ? C.tangent : RED} />
                    ))}
                  </g>
                );
              })}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmulas",
          title: "Condicionada e intersección",
          say: "P(B/A) es la parte de A que también es B. Por eso P(A ∩ B) = P(A) · P(B/A).",
          doubt: ["¿Vale siempre?", "Sí; si son independientes, P(B/A) = P(B)."],
          text: [<Formula key="0" tex="P(B/A) = \dfrac{P(A \cap B)}{P(A)}" />, <Formula key="1" tex="P(A \cap B) = P(A)\cdot P(B/A)" />, <p key="2">En el dibujo: P(B/A) = 0,3 y P(A ∩ B) = 0,4 · 0,3 = 0,12.</p>],
          draw: () => (
            <Svg label="Cuadrado de área 1 con A y B">
              <AreaSquare ha={3} hn={8} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · independencia",
          title: "Independientes no es incompatibles",
          say: "A y B son independientes si saber A no cambia la probabilidad de B: P(B/A) = P(B).",
          doubt: ["¿Dos incompatibles son independientes?", "No: si ocurre A, B ya no puede ocurrir. Saber A lo cambia todo."],
          text: [<Formula key="0" tex="P(A \cap B) = P(A)\cdot P(B)" />, <p key="1">B ocupa la misma altura en A y en Aᶜ.</p>, <Note key="2" tone="red">Incompatibles: B no toca A.</Note>],
          draw: (beat) => (
            <Svg label="Sucesos independientes e incompatibles">
              <AreaSquare ha={beat >= 2 ? 0 : 5} hn={5} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "hacer A y B independientes",
        say: "El cuadrado tiene área 1 y A ocupa 0,4. Sube o baja B en cada parte hasta que A y B sean independientes con P(B) = 0,6.",
        hint: "Independientes: B tiene que ocupar la misma fracción de A que del cuadrado entero.",
        lead: (
          <>
            A ocupa 0,4 del cuadrado. Arrastra la altura de <strong>B</strong> dentro de A y dentro de Aᶜ hasta que sean <strong>independientes</strong> y <strong>P(B) = 0,6</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const u = SQ.s / 10;
          const bottom = SQ.y + SQ.s;
          return (
            <Svg label="Reto: sucesos independientes" group>
              <AreaSquare ha={s.ha} hn={s.hn}>
                <DraggablePoint x={SQ.x + 2 * u} y={bottom - s.ha * u} label="Altura de B dentro de A" color={ink} step={u} onMove={(_, my) => set((q) => ({ ...q, ha: clamp((bottom - my) / u, 0, 0, 10) }))} />
                <DraggablePoint x={SQ.x + 7 * u} y={bottom - s.hn * u} label="Altura de B dentro de Aᶜ" color={ink} step={u} onMove={(_, my) => set((q) => ({ ...q, hn: clamp((bottom - my) / u, 0, 0, 10) }))} />
                <T x={240} y={290} size={13} bold color={ink}>
                  {`P(B/A) = ${es(s.ha / 10)}   ·   P(B) = ${es((4 * s.ha + 6 * s.hn) / 100)}`}
                </T>
              </AreaSquare>
            </Svg>
          );
        },
      }}
    />
  );
}


