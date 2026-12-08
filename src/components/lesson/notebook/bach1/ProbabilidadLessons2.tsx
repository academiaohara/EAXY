"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Ball } from "../naturales-1eso/azar";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "./FuncionesLessons";
import { BLUE, RED, Svg, T, Urn, clamp, isStr, pick } from "./ProbabilidadLessons";
import { checkArbolDesdeTabla, checkBayes, checkExactamenteUno, checkMere, checkTabla, checkTotal, es, mere } from "./prob1b";

const d = (k: number) => es(k / 10);

/* ── Árbol de dos etapas, dibujado en horizontal ── */
type Branch = { label: string; p: string };
const ROOT: [number, number] = [36, 160];
const L1Y = [85, 235];
const LEAFY = [45, 125, 195, 275];
function Tree({ first, second, leaves = [], lit = [], show = 2, onLeaf, color = C.point }: { first: Branch[]; second: Branch[][]; leaves?: { id: string; text: string }[]; lit?: string[]; show?: number; onLeaf?: (id: string) => void; color?: string }) {
  const edge = (x1: number, y1: number, x2: number, y2: number, b: Branch, key: string, on = false) => (
    <g key={key} pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? color : C.muted} strokeWidth={on ? 3 : 2} />
      <T x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} size={13} bold color={C.curve}>
        {b.p}
      </T>
      <circle cx={x2} cy={y2} r={15} fill="#fff" stroke={on ? color : C.ink} strokeWidth={1.6} />
      <T x={x2} y={y2 + 5} size={13} bold>
        {b.label}
      </T>
    </g>
  );
  return (
    <g>
      <circle cx={ROOT[0]} cy={ROOT[1]} r={6} fill={C.ink} pointerEvents="none" />
      {first.map((b, i) => edge(ROOT[0] + 6, ROOT[1], 170, L1Y[i]!, b, `a${i}`, lit.some((id) => leaves.findIndex((l) => l.id === id) >> 1 === i)))}
      {show >= 1 &&
        second.map((pair, i) =>
          pair.map((b, j) => {
            const leaf = leaves[i * 2 + j];
            return edge(185, L1Y[i]!, 300, LEAFY[i * 2 + j]!, b, `b${i}${j}`, !!leaf && lit.includes(leaf.id));
          }),
        )}
      {show >= 2 &&
        leaves.map((leaf, k) => {
          const on = lit.includes(leaf.id);
          const box = (
            <g>
              <rect x={322} y={LEAFY[k]! - 17} width={146} height={34} rx={9} fill={on ? `${color}22` : "#fffef7"} stroke={on ? color : "#c9d3e0"} strokeWidth={on ? 2.4 : 1.2} />
              <T x={395} y={LEAFY[k]! + 5} size={13} bold={on} color={on ? color : C.ink}>
                {leaf.text}
              </T>
            </g>
          );
          return onLeaf ? (
            <Tap key={leaf.id} label={`Camino ${leaf.id}`} pressed={on} onTap={() => onLeaf(leaf.id)}>
              {box}
            </Tap>
          ) : (
            <g key={leaf.id} pointerEvents="none">
              {box}
            </g>
          );
        })}
    </g>
  );
}

/* ── Tabla de contingencia 2 × 2 con márgenes ── */
const TX = 20,
  TY = 60,
  TW = 112,
  TH = 54,
  TL = 90;
function Table({ cols, rows, cell, lit, edit, total = "1" }: { cols: [string, string]; rows: [string, string]; cell: (r: number, c: number) => string; lit?: (r: number, c: number) => boolean; edit?: Record<string, { label: string; up: () => void; down: () => void }>; total?: string }) {
  const at = (r: number, c: number) => [TX + TL + c * TW, TY + 34 + r * TH] as const;
  return (
    <g>
      <g pointerEvents="none">
        {[...cols, "Total"].map((h, c) => (
          <T key={h} x={TX + TL + c * TW + TW / 2} y={TY + 22} bold>
            {h}
          </T>
        ))}
        {[...rows, "Total"].map((h, r) => (
          <T key={h} x={TX + TL - 10} y={TY + 34 + r * TH + TH / 2 + 5} anchor="end" bold>
            {h}
          </T>
        ))}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const [x, y] = at(r, c);
            const on = lit?.(r, c) ?? false;
            const margin = r === 2 || c === 2;
            const v = r === 2 && c === 2 ? total : cell(r, c);
            return (
              <g key={`${r}${c}`}>
                <rect x={x} y={y} width={TW} height={TH} fill={on ? `${C.point}26` : margin ? "#f3f6fb" : "#fffef7"} stroke={on ? C.point : "#c9d3e0"} strokeWidth={on ? 2.2 : 1.2} />
                <T x={x + (edit?.[`${r}${c}`] ? 44 : TW / 2)} y={y + TH / 2 + 6} size={16} bold={margin || on} color={on ? C.point : C.ink}>
                  {v}
                </T>
              </g>
            );
          }),
        )}
      </g>
      {edit &&
        Object.entries(edit).map(([rc, e]) => {
          const [x, y] = at(Number(rc[0]), Number(rc[1]));
          return (
            <g key={rc}>
              {(
                [
                  ["up", "▲", 4, e.up],
                  ["down", "▼", TH / 2 + 1, e.down],
                ] as const
              ).map(([k, sym, dy, f]) => (
                <Tap key={k} label={`${k === "up" ? "Subir" : "Bajar"} ${e.label}`} pressed={false} onTap={f}>
                  <rect x={x + TW - 38} y={y + dy} width={32} height={TH / 2 - 5} rx={6} fill="#fff" stroke={C.point} strokeWidth={1.6} />
                  <T x={x + TW - 22} y={y + dy + 17} size={12} bold color={C.point}>
                    {sym}
                  </T>
                </Tap>
              ))}
            </g>
          );
        })}
    </g>
  );
}

/* ── Mosaico: cuadrado de área 1 partido en A | Aᶜ y, dentro, B abajo ── */
const MX = 40,
  MY = 60,
  MS = 200;
function Mosaic({ a, ba, bn, labels = true, children }: { a: number; ba: number; bn: number; labels?: boolean; children?: ReactNode }) {
  const u = MS / 10;
  const bottom = MY + MS;
  const xa = MX + a * u;
  const area = (w: number, h: number) => es((w * h) / 100);
  return (
    <g>
      <g pointerEvents="none">
        <rect x={MX} y={MY} width={MS} height={MS} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
        <rect x={MX} y={bottom - ba * u} width={a * u} height={ba * u} fill={`${RED}55`} stroke={RED} strokeWidth={1.4} />
        <rect x={xa} y={bottom - bn * u} width={(10 - a) * u} height={bn * u} fill={`${RED}33`} stroke={RED} strokeWidth={1.4} />
        <line x1={xa} x2={xa} y1={MY} y2={bottom} stroke={BLUE} strokeWidth={2.6} />
        <T x={MX + (a * u) / 2} y={MY - 10} bold color={BLUE}>
          {a > 0 ? "A" : ""}
        </T>
        <T x={xa + ((10 - a) * u) / 2} y={MY - 10} bold color={C.muted}>
          {a < 10 ? "Aᶜ" : ""}
        </T>
        {labels && (
          <>
            {a > 1 && ba > 0 && <T x={MX + (a * u) / 2} y={bottom - (ba * u) / 2 + 5} size={12} bold>{area(a, ba)}</T>}
            {a > 1 && ba < 10 && <T x={MX + (a * u) / 2} y={MY + ((10 - ba) * u) / 2 + 5} size={12}>{area(a, 10 - ba)}</T>}
            {a < 9 && bn > 0 && <T x={xa + ((10 - a) * u) / 2} y={bottom - (bn * u) / 2 + 5} size={12} bold>{area(10 - a, bn)}</T>}
            {a < 9 && bn < 10 && <T x={xa + ((10 - a) * u) / 2} y={MY + ((10 - bn) * u) / 2 + 5} size={12}>{area(10 - a, 10 - bn)}</T>}
          </>
        )}
        <T x={MX + MS + 12} y={bottom - 6} anchor="start" bold color={RED}>
          B
        </T>
      </g>
      {children}
    </g>
  );
}

/* ── n1b-97 · Diagramas de árbol ── */
const FIRE_FIRST: Branch[] = [
  { label: "I", p: "0,6" },
  { label: "N", p: "0,4" },
];
const FIRE_SECOND: Branch[][] = [FIRE_FIRST, FIRE_FIRST];
const FIRE_LEAVES = [
  { id: "II", text: "I I · 0,36" },
  { id: "IN", text: "I N · 0,24" },
  { id: "NI", text: "N I · 0,24" },
  { id: "NN", text: "N N · 0,16" },
];
const FIRE_P: Record<string, number> = { II: 36, IN: 24, NI: 24, NN: 16 };
type S97 = { sel: string[]; checked: boolean };
export function P97Arboles() {
  return (
    <FnLesson<S97>
      id="n1b-97"
      title="Diagramas de árbol"
      initial={{ sel: [], checked: false }}
      validate={(raw) => ({ sel: pick((raw as Partial<S97>)?.sel, isStr).filter((x) => x in FIRE_P), checked: (raw as Partial<S97>)?.checked === true })}
      check={(s) => checkExactamenteUno(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · árbol",
          title: "Cómo se usa un árbol",
          say: "Cada etapa abre ramas con su probabilidad. Se multiplica a lo largo de un camino y se suman los caminos que forman el suceso.",
          doubt: ["¿Cuánto suman las ramas de un nudo?", "Siempre 1: son todas las posibilidades desde ese punto."],
          text: [<p key="0">Un incendio es intencionado (I) con P = 0,6. Se estudian dos.</p>, <p key="1">Segunda etapa: las mismas ramas.</p>, <Formula key="2" tex="P(I \cap I) = 0{,}6 \cdot 0{,}6 = 0{,}36" />],
          draw: (beat) => (
            <Svg label="Árbol de dos incendios">
              <Tree first={FIRE_FIRST} second={FIRE_SECOND} leaves={FIRE_LEAVES} show={beat} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · contrario",
          title: "«Al menos uno» con el árbol",
          say: "Tres de las cuatro hojas tienen algún intencionado. Es más rápido restar la que no.",
          doubt: ["¿Y con tres incendios?", "1 − 0,4³ = 0,936: el árbol tendría 8 hojas, pero el contrario sigue siendo una."],
          text: [<p key="0">Ninguno intencionado: N N.</p>, <Formula key="1" tex="P(N \cap N) = 0{,}4^2 = 0{,}16" />, <Formula key="2" tex="P(\text{al menos uno}) = 1 - 0{,}16 = 0{,}84" />],
          draw: (beat) => (
            <Svg label="La hoja de ninguno intencionado">
              <Tree first={FIRE_FIRST} second={FIRE_SECOND} leaves={FIRE_LEAVES} lit={beat >= 2 ? ["II", "IN", "NI"] : ["NN"]} color={beat >= 2 ? C.tangent : C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · caminos largos",
          title: "Lanzar hasta repetir lado",
          say: "Se lanza una moneda hasta que sale dos veces seguidas el mismo lado. Terminar en el lanzamiento n exige alternar antes.",
          doubt: ["¿Por qué ½ en el 2.º?", "El primero da igual; el segundo tiene que repetirlo: ½."],
          text: [<Formula key="0" tex="P(2.º) = \tfrac{1}{2},\ P(3.º) = \tfrac{1}{4},\ P(4.º) = \tfrac{1}{8}" />, <p key="1">Cada lanzamiento más multiplica por ½.</p>, <Formula key="2" tex="P(\text{a lo sumo en el 4.º}) = \tfrac{7}{8}" />],
          draw: (beat) => (
            <Svg label="Barra de longitud 1 repartida en mitades">
              {[
                [0, 0.5, "2.º"],
                [0.5, 0.25, "3.º"],
                [0.75, 0.125, "4.º"],
              ].map(([x0, w, t], i) => (
                <g key={i} opacity={beat >= Math.min(i, 2) ? 1 : 0.15}>
                  <rect x={40 + (x0 as number) * 400} y={140} width={(w as number) * 400} height={44} fill={`${C.point}${["55", "40", "2a"][i]}`} stroke={C.point} strokeWidth={2} />
                  <T x={40 + ((x0 as number) + (w as number) / 2) * 400} y={168} bold color={C.point}>
                    {t as string}
                  </T>
                </g>
              ))}
              <rect x={40} y={140} width={400} height={44} fill="none" stroke={C.ink} strokeWidth={1.4} />
              <T x={40} y={210} size={12} color={C.muted}>0</T>
              <T x={440} y={210} size={12} color={C.muted}>1</T>
              {beat >= 2 && <T x={390} y={128} bold color={C.point}>7/8</T>}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "exactamente un incendio intencionado",
        say: "Toca los caminos del árbol que forman el suceso «exactamente uno de los dos es intencionado».",
        hint: "El intencionado puede ser el primero o el segundo.",
        lead: (
          <>
            Toca los <strong>caminos</strong> del suceso <strong>«exactamente uno intencionado»</strong>. Abajo se suman sus probabilidades.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: caminos de un árbol" group>
            <Tree first={FIRE_FIRST} second={FIRE_SECOND} leaves={FIRE_LEAVES} lit={s.sel} color={ink} onLeaf={(id) => set((q) => ({ ...q, sel: toggle(q.sel, id) }))} />
            <T x={170} y={312} size={13} bold color={ink}>
              {`Suma de caminos marcados: ${es(s.sel.reduce((a, id) => a + (FIRE_P[id] ?? 0), 0) / 100)}`}
            </T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-98 · Tablas de contingencia ── */
const LIVER = [
  ["0,412", "0,024", "0,436"],
  ["0,536", "0,028", "0,564"],
  ["0,948", "0,052"],
];
type S98 = { vu: number; mc: number; mu: number; checked: boolean };
export function P98Tablas() {
  return (
    <FnLesson<S98>
      id="n1b-98"
      title="Tablas de contingencia"
      initial={{ vu: 1, mc: 1, mu: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S98>;
        return { vu: clamp(r.vu, 1, 0, 7), mc: clamp(r.mc, 1, 0, 7), mu: clamp(r.mu, 1, 0, 7), checked: r.checked === true };
      }}
      check={(s) => checkTabla(s.vu, s.mc, s.mu)}
      theory={[
        {
          eyebrow: "Explicar · tabla",
          title: "Todas las probabilidades en una tabla",
          say: "Una tabla de contingencia tiene dentro las probabilidades de las intersecciones y en los márgenes las de cada suceso.",
          doubt: ["¿De dónde salen?", "De frecuencias relativas: aquí, 500 enfermos del hígado."],
          text: [<p key="0">M/B: lesión maligna o benigna. C/I: diagnóstico correcto o incorrecto.</p>, <p key="1">Dentro: P(M ∩ C) = 206/500 = 0,412.</p>, <Note key="2" tone="blue">Las filas y columnas suman sus márgenes.</Note>],
          draw: (beat) => (
            <Svg label="Tabla de contingencia de 500 enfermos">
              <Table cols={["C", "I"]} rows={["M", "B"]} cell={(r, c) => LIVER[r]![c]!} lit={(r, c) => (beat === 1 ? r === 0 && c === 0 : beat >= 2 ? r === 2 || c === 2 : false)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · condicionada",
          title: "La condicionada se lee en una fila",
          say: "P(C/M) solo mira la fila de los malignos: la casilla entre su margen.",
          doubt: ["¿Son independientes?", "Casi: P(C/M) ≈ 0,945 y P(C) = 0,948."],
          text: [<Formula key="0" tex="P(C/M) = \dfrac{P(M \cap C)}{P(M)}" />, <Formula key="1" tex="= \dfrac{0{,}412}{0{,}436} \approx 0{,}945" />, <p key="2">Muy cerca de P(C) = 0,948.</p>],
          draw: () => (
            <Svg label="Fila de los malignos">
              <Table cols={["C", "I"]} rows={["M", "B"]} cell={(r, c) => LIVER[r]![c]!} lit={(r, c) => r === 0 && c !== 1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · completar",
          title: "Completar una tabla restando",
          say: "Con una casilla y los márgenes se rellena el resto restando.",
          doubt: ["¿Cómo sé si son independientes?", "Comparando P(V ∩ C) con P(V) · P(C)."],
          text: [<p key="0">Accidentes: P(V ∩ C) = 0,27, P(V) = 0,56, P(C) = 0,58.</p>, <Formula key="1" tex="P(V \cap U) = 0{,}56 - 0{,}27 = 0{,}29" />, <p key="2">0,56 · 0,58 = 0,3248 ≠ 0,27: dependientes.</p>],
          draw: (beat) => (
            <Svg label="Tabla de accidentes">
              <Table
                cols={["C", "U"]}
                rows={["V", "M"]}
                cell={(r, c) => [["0,27", beat >= 1 ? "0,29" : "", "0,56"], [beat >= 2 ? "0,31" : "", beat >= 2 ? "0,13" : "", beat >= 2 ? "0,44" : ""], ["0,58", beat >= 2 ? "0,42" : ""]][r]![c]!}
                lit={(r) => beat === 1 && r === 0}
              />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "completar la tabla",
        say: "Se sabe P(V ∩ C) = 0,3, P(V) = 0,5 y P(C) = 0,6. Sube y baja las casillas hasta que la tabla cuadre.",
        hint: "Resta en la fila V, en la columna C y, al final, que todo sume 1.",
        lead: (
          <>
            V = con víctimas, C = en carretera. <strong>P(V ∩ C) = 0,3</strong>, <strong>P(V) = 0,5</strong> y <strong>P(C) = 0,6</strong>. Ajusta las tres casillas que faltan.
          </>
        ),
        draw: (s, set) => {
          const bump = (k: "vu" | "mc" | "mu", by: number) => () => set((q) => ({ ...q, [k]: Math.max(0, Math.min(7, q[k] + by)) }));
          return (
            <Svg label="Reto: completar una tabla de contingencia" group>
              <Table
                cols={["C", "U"]}
                rows={["V", "M"]}
                total={d(3 + s.vu + s.mc + s.mu)}
                cell={(r, c) => [["0,3", d(s.vu), d(3 + s.vu)], [d(s.mc), d(s.mu), d(s.mc + s.mu)], [d(3 + s.mc), d(s.vu + s.mu)]][r]![c]!}
                edit={{
                  "01": { label: "V ∩ U", up: bump("vu", 1), down: bump("vu", -1) },
                  "10": { label: "M ∩ C", up: bump("mc", 1), down: bump("mc", -1) },
                  "11": { label: "M ∩ U", up: bump("mu", 1), down: bump("mu", -1) },
                }}
              />
              <T x={240} y={300} size={12} color={C.muted}>
                Márgenes que se buscan: P(V) = 0,5 · P(C) = 0,6 · total = 1
              </T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-99 · Del árbol a la tabla y de la tabla al árbol ── */
type S99 = { a: number; ba: number; bn: number; checked: boolean };
export function P99ArbolTabla() {
  return (
    <FnLesson<S99>
      id="n1b-99"
      title="Del árbol a la tabla y de la tabla al árbol"
      initial={{ a: 5, ba: 5, bn: 5, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S99>;
        return { a: clamp(r.a, 5, 1, 9), ba: clamp(r.ba, 5, 0, 10), bn: clamp(r.bn, 5, 0, 10), checked: r.checked === true };
      }}
      check={(s) => checkArbolDesdeTabla(s.a, s.ba, s.bn)}
      theory={[
        {
          eyebrow: "Explicar · del árbol a la tabla",
          title: "Cada hoja es una casilla",
          say: "Las hojas del árbol son las intersecciones: van dentro de la tabla. Los márgenes salen sumando.",
          doubt: ["¿Y P(B)?", "Es la suma de las hojas que acaban en B: 0,1 + 0,6."],
          text: [<p key="0">P(A) = 0,3; P(B/A) = 1/3; P(B/Aᶜ) = 6/7.</p>, <p key="1">Hojas: 0,1; 0,2; 0,6; 0,1.</p>, <Formula key="2" tex="P(B) = 0{,}1 + 0{,}6 = 0{,}7" />],
          draw: (beat) => (
            <Svg label="Árbol que empieza en A">
              <Tree
                first={[
                  { label: "A", p: "0,3" },
                  { label: "Aᶜ", p: "0,7" },
                ]}
                second={[
                  [
                    { label: "B", p: "1/3" },
                    { label: "B̄", p: "2/3" },
                  ],
                  [
                    { label: "B", p: "6/7" },
                    { label: "B̄", p: "1/7" },
                  ],
                ]}
                leaves={[
                  { id: "AB", text: "A ∩ B · 0,1" },
                  { id: "AN", text: "A ∩ B̄ · 0,2" },
                  { id: "NB", text: "Aᶜ ∩ B · 0,6" },
                  { id: "NN", text: "Aᶜ ∩ B̄ · 0,1" },
                ]}
                show={beat >= 1 ? 2 : 1}
                lit={beat >= 2 ? ["AB", "NB"] : []}
              />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · el otro árbol",
          title: "Dar la vuelta al árbol",
          say: "Con la tabla se construye el árbol que empieza en B. Así se obtiene P(A/B), que el primer árbol no daba.",
          doubt: ["¿Para qué sirve?", "Es el teorema de Bayes sin fórmula."],
          text: [<p key="0">Primera etapa: B (0,7) o B̄ (0,3).</p>, <Formula key="1" tex="P(A/B) = \dfrac{0{,}1}{0{,}7} = \dfrac{1}{7}" />, <Formula key="2" tex="P(A/\bar B) = \dfrac{0{,}2}{0{,}3} = \dfrac{2}{3}" />],
          draw: (beat) => (
            <Svg label="Árbol que empieza en B">
              <Tree
                first={[
                  { label: "B", p: "0,7" },
                  { label: "B̄", p: "0,3" },
                ]}
                second={[
                  [
                    { label: "A", p: "1/7" },
                    { label: "Aᶜ", p: "6/7" },
                  ],
                  [
                    { label: "A", p: "2/3" },
                    { label: "Aᶜ", p: "1/3" },
                  ],
                ]}
                leaves={[
                  { id: "BA", text: "B ∩ A · 0,1" },
                  { id: "BN", text: "B ∩ Aᶜ · 0,6" },
                  { id: "NA", text: "B̄ ∩ A · 0,2" },
                  { id: "NN", text: "B̄ ∩ Aᶜ · 0,1" },
                ]}
                show={beat >= 1 ? 2 : 0}
              />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · mosaico",
          title: "El árbol dibujado como área",
          say: "Un cuadrado de área 1 se parte en A y Aᶜ (primera etapa); dentro de cada parte, la altura de B es la condicionada.",
          doubt: ["¿Qué es cada rectángulo?", "Una hoja del árbol: anchura por altura."],
          text: [<p key="0">Anchura de A: P(A).</p>, <p key="1">Altura de B dentro de A: P(B/A).</p>, <Note key="2" tone="green">Área = P(A) · P(B/A) = P(A ∩ B).</Note>],
          draw: (beat) => (
            <Svg label="Mosaico de área 1">
              <Mosaic a={4} ba={beat >= 1 ? 5 : 0} bn={beat >= 1 ? 7 : 0} labels={beat >= 2} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el árbol de esta tabla",
        say: "La tabla de la derecha es el dato. Mueve la frontera de A y las alturas de B hasta que el mosaico tenga esas áreas.",
        hint: "P(A) es la columna A entera. Después divide cada casilla de B entre su columna.",
        lead: (
          <>
            Mueve la <strong>frontera de A</strong> y las <strong>alturas de B</strong> hasta que las áreas del mosaico sean las de la tabla.
          </>
        ),
        draw: (s, set, ink) => {
          const u = MS / 10;
          const bottom = MY + MS;
          const xa = MX + s.a * u;
          return (
            <Svg label="Reto: del mosaico a la tabla" group>
              <Mosaic a={s.a} ba={s.ba} bn={s.bn}>
                <DraggablePoint x={xa} y={MY + MS + 22} label="Frontera de A" color={BLUE} step={u} onMove={(mx) => set((q) => ({ ...q, a: clamp((mx - MX) / u, 5, 1, 9) }))} />
                <DraggablePoint x={MX + (s.a * u) / 2} y={bottom - s.ba * u} label="Altura de B dentro de A" color={ink} step={u} onMove={(_, my) => set((q) => ({ ...q, ba: clamp((bottom - my) / u, 0, 0, 10) }))} />
                <DraggablePoint x={xa + ((10 - s.a) * u) / 2} y={bottom - s.bn * u} label="Altura de B dentro de Aᶜ" color={ink} step={u} onMove={(_, my) => set((q) => ({ ...q, bn: clamp((bottom - my) / u, 0, 0, 10) }))} />
              </Mosaic>
              <g pointerEvents="none">
                <T x={380} y={80} bold>Tabla dato</T>
                {[
                  ["", "A", "Aᶜ"],
                  ["B", "0,32", "0,18"],
                  ["B̄", "0,08", "0,42"],
                ].map((row, r) =>
                  row.map((v, c) => (
                    <g key={`${r}${c}`}>
                      {r > 0 && c > 0 && <rect x={300 + c * 54 - 2} y={86 + r * 36} width={54} height={36} fill="#fffef7" stroke="#c9d3e0" />}
                      <T x={300 + c * 54 + 25} y={110 + r * 36} size={13} bold={r === 0 || c === 0}>
                        {v}
                      </T>
                    </g>
                  )),
                )}
                <T x={380} y={240} size={13} color={ink}>{`P(A) = ${d(s.a)}`}</T>
                <T x={380} y={262} size={13} color={ink}>{`P(B/A) = ${d(s.ba)}`}</T>
                <T x={380} y={284} size={13} color={ink}>{`P(B/Aᶜ) = ${d(s.bn)}`}</T>
              </g>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-100 · Probabilidad total ── */
type S100 = { r: number; b: number; checked: boolean };
export function P100Total() {
  return (
    <FnLesson<S100>
      id="n1b-100"
      title="Teorema de la probabilidad total"
      initial={{ r: 1, b: 1, checked: false }}
      validate={(raw) => {
        const q = (raw ?? {}) as Partial<S100>;
        const r = clamp(q.r, 1, 0, 9);
        return { r, b: clamp(q.b, 1, 0, 9 - r), checked: q.checked === true };
      }}
      check={(s) => checkTotal(s.r, s.b)}
      theory={[
        {
          eyebrow: "Explicar · caminos",
          title: "Un suceso que llega por varios caminos",
          say: "Si B puede ocurrir por varios caminos, su probabilidad es la suma de los caminos que acaban en B.",
          doubt: ["¿Es nuevo?", "No: es lo que ya se hace en un árbol, escrito como fórmula."],
          text: [<Formula key="0" tex="P(B) = \sum_k P(A_k)\,P(B/A_k)" />, <p key="1">Moneda trucada: cara 3/5 → número del 1 al 8; cruz 2/5 → del 1 al 6.</p>, <Formula key="2" tex="P(\text{impar}) = \tfrac{3}{5}\cdot\tfrac{4}{8} + \tfrac{2}{5}\cdot\tfrac{3}{6} = \tfrac{1}{2}" />],
          draw: (beat) => (
            <Svg label="Árbol de la moneda trucada">
              <Tree
                first={[
                  { label: "C", p: "3/5" },
                  { label: "X", p: "2/5" },
                ]}
                second={[
                  [
                    { label: "i", p: "4/8" },
                    { label: "p", p: "4/8" },
                  ],
                  [
                    { label: "i", p: "3/6" },
                    { label: "p", p: "3/6" },
                  ],
                ]}
                leaves={[
                  { id: "Ci", text: "C, impar · 3/10" },
                  { id: "Cp", text: "C, par · 3/10" },
                  { id: "Xi", text: "X, impar · 1/5" },
                  { id: "Xp", text: "X, par · 1/5" },
                ]}
                show={beat >= 1 ? 2 : 1}
                lit={beat >= 2 ? ["Ci", "Xi"] : []}
              />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sistema completo",
          title: "Un sistema completo de sucesos",
          say: "Los sucesos A₁, …, Aₙ tienen que cubrir todo E sin solaparse: siempre ocurre uno y solo uno.",
          doubt: ["¿Y si se solapan?", "Entonces B se contaría dos veces."],
          text: [<p key="0">A₁, A₂, A₃ parten el cuadrado.</p>, <p key="1">B se reparte entre ellos.</p>, <Formula key="2" tex="P(B) = P(B \cap A_1) + P(B \cap A_2) + P(B \cap A_3)" />],
          draw: (beat) => (
            <Svg label="Sistema completo de tres sucesos">
              {[
                [40, 120, 6],
                [160, 160, 3],
                [320, 120, 8],
              ].map(([x, w, h], i) => (
                <g key={i} pointerEvents="none">
                  <rect x={x} y={60} width={w} height={200} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                  {beat >= 1 && <rect x={x} y={260 - h! * 20} width={w} height={h! * 20} fill={`${RED}${beat >= 2 ? "66" : "33"}`} stroke={RED} strokeWidth={1.4} />}
                  <T x={x! + w! / 2} y={50} bold color={BLUE}>{`A${"₁₂₃"[i]}`}</T>
                </g>
              ))}
              {beat >= 1 && <T x={458} y={254} anchor="end" bold color={RED}>B</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tres cajas",
          title: "Tres cajas",
          say: "Se elige una caja al azar y se saca una bola: se suman los tres caminos que dan negra.",
          doubt: ["¿Por qué 1/3?", "Las tres cajas tienen la misma probabilidad de ser elegidas."],
          text: [<p key="0">A: 4 negras de 10. B: 1 de 6. C: 3 de 8.</p>, <Formula key="1" tex="\tfrac{1}{3}\cdot\tfrac{4}{10} + \tfrac{1}{3}\cdot\tfrac{1}{6} + \tfrac{1}{3}\cdot\tfrac{3}{8}" />, <Formula key="2" tex="= \tfrac{113}{360} \approx 0{,}314" />],
          draw: () => (
            <Svg label="Tres cajas con bolas negras y blancas">
              {[
                [4, 10],
                [1, 6],
                [3, 8],
              ].map(([n, t], k) => (
                <g key={k} pointerEvents="none">
                  <rect x={30 + k * 150} y={80} width={120} height={170} rx={10} fill="#fffef7" stroke={C.muted} strokeWidth={1.6} />
                  <T x={90 + k * 150} y={70} bold>{`Caja ${"ABC"[k]}`}</T>
                  {Array.from({ length: t! }, (_, i) => (
                    <Ball key={i} x={55 + k * 150 + (i % 3) * 35} y={230 - Math.floor(i / 3) * 36} r={14} color={i < n! ? C.ink : "#c9d3e0"} />
                  ))}
                </g>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "que P(roja) sea ½",
        say: "Una moneda elige urna. La urna 1 tiene 1 roja y 3 azules. Llena la urna 2 para que la probabilidad total de sacar roja sea ½.",
        hint: "½ · ¼ + ½ · x = ½. ¿Qué fracción de rojas tiene que tener la urna 2?",
        lead: (
          <>
            Cara → <strong>urna 1</strong>, cruz → <strong>urna 2</strong>. Mete y saca bolas de la urna 2 hasta que <strong>P(roja) = ½</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: probabilidad total" group>
            <Urn cx={110} r={1} b={3} label="Urna 1 (cara, ½)" />
            <Urn cx={300} r={s.r} b={s.b} label="Urna 2 (cruz, ½)" onTake={(c) => set((q) => ({ ...q, r: q.r - (c === "r" ? 1 : 0), b: q.b - (c === "b" ? 1 : 0) }))} />
            <T x={440} y={150} size={12} color={C.muted}>
              reserva
            </T>
            <Tap label="Meter una bola roja en la urna 2" pressed={false} onTap={() => set((q) => (q.r + q.b < 9 ? { ...q, r: q.r + 1 } : q))}>
              <Ball x={440} y={185} r={16} color={RED} label="+" />
            </Tap>
            <Tap label="Meter una bola azul en la urna 2" pressed={false} onTap={() => set((q) => (q.r + q.b < 9 ? { ...q, b: q.b + 1 } : q))}>
              <Ball x={440} y={228} r={16} color={BLUE} label="+" />
            </Tap>
            <T x={240} y={312} size={13} bold color={ink}>
              {s.r + s.b > 0 ? `P(roja) = ½ · ¼ + ½ · ${s.r}/${s.r + s.b} ≈ ${es(0.125 + (0.5 * s.r) / (s.r + s.b), 3)}` : "La urna 2 está vacía"}
            </T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-101 · Teorema de Bayes ── */
type S101 = { k: number; checked: boolean };
/** Barra horizontal partida en dos trozos proporcionales. */
function SplitBar({ y, a, b, la, lb, k }: { y: number; a: number; b: number; la: string; lb: string; k?: number }) {
  const w = 380;
  const wa = (a / (a + b)) * w;
  return (
    <g pointerEvents="none">
      <rect x={50} y={y} width={wa} height={44} fill={`${RED}55`} stroke={RED} strokeWidth={2} />
      <rect x={50 + wa} y={y} width={w - wa} height={44} fill={`${BLUE}33`} stroke={BLUE} strokeWidth={2} />
      <T x={50 + wa / 2} y={y + 27} size={13} bold color={RED}>
        {la}
      </T>
      <T x={50 + wa + (w - wa) / 2} y={y + 27} size={13} bold color={BLUE}>
        {lb}
      </T>
      {k !== undefined && <line x1={50 + (k / 10) * w} x2={50 + (k / 10) * w} y1={y - 12} y2={y + 56} stroke={C.point} strokeWidth={3} />}
    </g>
  );
}
export function P101Bayes() {
  return (
    <FnLesson<S101>
      id="n1b-101"
      title="Teorema de Bayes"
      initial={{ k: 9, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S101>)?.k, 9, 0, 10), checked: (raw as Partial<S101>)?.checked === true })}
      check={(s) => checkBayes(s.k)}
      theory={[
        {
          eyebrow: "Explicar · dar la vuelta",
          title: "¿De qué urna salió?",
          say: "Se sabe el resultado y se pregunta por la causa. Se miran solo los caminos que dan ese resultado y qué parte viene de cada causa.",
          doubt: ["¿Por qué solo esos caminos?", "Porque ya sabemos que salió negra: el resto no puede haber pasado."],
          text: [<p key="0">Urna A: 2 negras de 10. Urna B: 6 de 10. Se elige al azar.</p>, <p key="1">P(A ∩ N) = 0,1 y P(B ∩ N) = 0,3.</p>, <Formula key="2" tex="P(B/N) = \dfrac{0{,}3}{0{,}1 + 0{,}3} = \dfrac{3}{4}" />],
          draw: (beat) => (
            <Svg label="Bolas negras según la urna">
              {beat >= 1 && <SplitBar y={130} a={1} b={3} la="de A · 0,1" lb="de B · 0,3" />}
              <T x={240} y={110} bold>
                {beat >= 1 ? "Todas las negras: P(N) = 0,4" : "Sale una bola negra"}
              </T>
              {beat >= 2 && (
                <T x={240} y={220} size={16} bold color={BLUE}>
                  La parte de B es ¾ de la barra
                </T>
              )}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "El teorema de Bayes",
          say: "El numerador es una rama del árbol; el denominador, la probabilidad total.",
          doubt: ["¿Hay que memorizarla?", "No hace falta: árbol, tabla y el otro árbol."],
          text: [<Formula key="0" tex="P(A_i/B) = \dfrac{P(A_i)\,P(B/A_i)}{P(B)}" />, <p key="1">Arriba: el camino por Aᵢ.</p>, <p key="2">Abajo: la suma de todos los caminos a B.</p>],
          draw: (beat) => (
            <Svg label="Rama del numerador y caminos del denominador">
              <Tree
                first={[
                  { label: "A", p: "½" },
                  { label: "B", p: "½" },
                ]}
                second={[
                  [
                    { label: "N", p: "2/10" },
                    { label: "Bl", p: "8/10" },
                  ],
                  [
                    { label: "N", p: "6/10" },
                    { label: "Bl", p: "4/10" },
                  ],
                ]}
                leaves={[
                  { id: "AN", text: "A, negra · 0,1" },
                  { id: "AB", text: "A, blanca · 0,4" },
                  { id: "BN", text: "B, negra · 0,3" },
                  { id: "BB", text: "B, blanca · 0,2" },
                ]}
                lit={beat >= 2 ? ["AN", "BN"] : beat >= 1 ? ["BN"] : []}
              />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sorpresa",
          title: "Un buen detector… y un resultado sorprendente",
          say: "Un 2 % de los móviles es defectuoso. El detector marca el 90 % de los defectuosos y el 1 % de los correctos. Un marcado no es casi seguro defectuoso.",
          doubt: ["¿Por qué tantos correctos marcados?", "Porque hay muchísimos correctos: su 1 % pesa mucho."],
          text: [<p key="0">Defectuoso y marcado: 0,02 · 0,9 = 0,018.</p>, <p key="1">Correcto y marcado: 0,98 · 0,01 = 0,0098.</p>, <Formula key="2" tex="P(D/M) = \dfrac{0{,}018}{0{,}0278} \approx 0{,}65" />],
          draw: (beat) => (
            <Svg label="Móviles marcados según sean defectuosos o correctos">
              <T x={240} y={110} bold>
                Todos los marcados
              </T>
              <SplitBar y={130} a={18} b={beat >= 1 ? 9.8 : 0.0001} la="defectuosos" lb={beat >= 1 ? "correctos" : ""} />
              {beat >= 2 && (
                <T x={240} y={220} size={15} bold color={BLUE}>
                  Más de un tercio de los marcados es correcto
                </T>
              )}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "¿es defectuoso el marcado?",
        say: "Un 10 % de las piezas es defectuoso. El detector marca el 90 % de las defectuosas y el 10 % de las correctas. Lleva la línea a P(defectuosa / marcada).",
        hint: "Calcula las dos partes de la barra de marcadas: 0,1 · 0,9 y 0,9 · 0,1.",
        lead: (
          <>
            10 % defectuosas. El detector marca el <strong>90 %</strong> de las defectuosas y el <strong>10 %</strong> de las correctas. Arrastra la línea a <strong>P(D / M)</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Svg label="Reto: teorema de Bayes" group>
            <T x={240} y={70} bold>
              Piezas marcadas
            </T>
            {solved ? <SplitBar y={110} a={9} b={9} la="D ∩ M · 0,09" lb="C ∩ M · 0,09" k={s.k} /> : <SplitBar y={110} a={1} b={0.0001} la="¿qué parte es defectuosa?" lb="" k={s.k} />}
            <g pointerEvents="none">
              <line x1={50} x2={430} y1={190} y2={190} stroke={C.muted} />
              {Array.from({ length: 11 }, (_, i) => (
                <g key={i}>
                  <line x1={50 + i * 38} x2={50 + i * 38} y1={186} y2={194} stroke={C.muted} />
                  <T x={50 + i * 38} y={212} size={11} color={C.muted}>
                    {d(i)}
                  </T>
                </g>
              ))}
              <T x={240} y={250} size={15} bold color={ink}>{`P(D / M) = ${d(s.k)}`}</T>
            </g>
            <DraggablePoint x={50 + s.k * 38} y={190} label="Línea de P(D/M)" color={ink} step={38} onMove={(mx) => set((q) => ({ ...q, k: clamp((mx - 50) / 38, 9, 0, 10) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-102 · Problemas famosos ── */
type S102 = { n: number; checked: boolean };
const PX = (n: number) => 60 + n * 9.5;
const PY = (p: number) => 270 - p * 220;
export function P102Famosos() {
  const birthday = (n: number) => {
    let q = 1;
    for (let i = 0; i < n; i++) q *= (365 - i) / 365;
    return 1 - q;
  };
  return (
    <FnLesson<S102>
      id="n1b-102"
      title="Problemas famosos de probabilidad"
      initial={{ n: 10, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<S102>)?.n, 10, 1, 40), checked: (raw as Partial<S102>)?.checked === true })}
      check={(s) => checkMere(s.n)}
      theory={[
        {
          eyebrow: "Explicar · Galileo",
          title: "Galileo y los tres dados",
          say: "Con tres dados, la suma 9 y la suma 10 tienen seis descomposiciones cada una, pero la 10 sale más. Hay que contar resultados ordenados.",
          doubt: ["¿Por qué no basta con las descomposiciones?", "Porque 3 + 3 + 3 sale de una forma y 1 + 2 + 6, de seis."],
          text: [<p key="0">Hay 6³ = 216 resultados ordenados.</p>, <p key="1">Suma 9: 25. Suma 10: 27.</p>, <Formula key="2" tex="P(9) = \tfrac{25}{216} < P(10) = \tfrac{27}{216}" />],
          draw: (beat) => (
            <Svg label="Casos de la suma 9 y de la suma 10">
              {[
                [25, "Suma 9"],
                [27, "Suma 10"],
              ].map(([v, t], i) => (
                <g key={i} pointerEvents="none" opacity={beat >= 1 ? 1 : 0.2}>
                  <rect x={130 + i * 140} y={270 - (v as number) * 7} width={80} height={(v as number) * 7} fill={`${[BLUE, RED][i]}55`} stroke={[BLUE, RED][i]} strokeWidth={2} />
                  <T x={170 + i * 140} y={290} bold>{t as string}</T>
                  <T x={170 + i * 140} y={262 - (v as number) * 7} bold color={[BLUE, RED][i]}>{`${v}/216`}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · Méré",
          title: "El caballero de Méré",
          say: "Apostar a un 6 en 4 tiradas era favorable; a un 6 doble en 24 tiradas de dos dados, no. Las probabilidades no son proporcionales.",
          doubt: ["¿Por qué no 6 : 4 = 36 : 24?", "Porque «al menos uno» se calcula con el contrario, y eso es una potencia."],
          text: [<Formula key="0" tex="1 - \left(\tfrac{5}{6}\right)^4 \approx 0{,}5177" />, <Formula key="1" tex="1 - \left(\tfrac{35}{36}\right)^{24} \approx 0{,}4914" />, <Note key="2" tone="red">La primera pasa de 0,5; la segunda no.</Note>],
          draw: (beat) => (
            <Svg label="Las dos apuestas frente a 0,5">
              <line x1={60} x2={440} y1={PY(0.5)} y2={PY(0.5)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} />
              <T x={52} y={PY(0.5) + 4} anchor="end" size={12} color={C.secant}>0,5</T>
              {[
                [0.5177, "6 en 4"],
                [0.4914, "6 doble en 24"],
              ].map(([v, t], i) => (
                <g key={i} pointerEvents="none" opacity={beat >= i ? 1 : 0.15}>
                  <rect x={130 + i * 160} y={PY(v as number)} width={80} height={270 - PY(v as number)} fill={`${[C.tangent, RED][i]}55`} stroke={[C.tangent, RED][i]} strokeWidth={2} />
                  <T x={170 + i * 160} y={292} bold>{t as string}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cumpleaños",
          title: "La paradoja del cumpleaños",
          say: "¿Cuántas personas hacen falta para que sea más probable que no que dos cumplan años el mismo día? Se calcula con el contrario: todos distintos.",
          doubt: ["¿Por qué tan pocas?", "Porque cuentan todas las parejas: con 23 personas hay 253."],
          text: [<Formula key="0" tex="P(\text{distintos}) = \tfrac{365}{365}\cdot\tfrac{364}{365}\cdots" />, <p key="1">Con 22 personas: 0,476.</p>, <p key="2">Con 23 personas: 0,507.</p>],
          draw: (beat) => (
            <Svg label="Probabilidad de coincidir según el número de personas">
              <line x1={60} x2={440} y1={270} y2={270} stroke={C.muted} />
              <line x1={60} x2={440} y1={PY(0.5)} y2={PY(0.5)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} />
              <T x={52} y={PY(0.5) + 4} anchor="end" size={12} color={C.secant}>0,5</T>
              <path d={Array.from({ length: 41 }, (_, n) => `${n ? "L" : "M"}${PX(n)},${PY(birthday(n))}`).join(" ")} fill="none" stroke={BLUE} strokeWidth={2.6} />
              <T x={440} y={290} anchor="end" size={12} color={C.muted}>40 personas</T>
              {beat >= 2 && (
                <g>
                  <circle cx={PX(23)} cy={PY(birthday(23))} r={6} fill={C.point} />
                  <T x={PX(23) - 8} y={PY(birthday(23)) - 12} anchor="end" bold color={C.point}>23</T>
                </g>
              )}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la apuesta del caballero",
        say: "La curva es la probabilidad de al menos un 6 doble en n tiradas de dos dados. Arrastra el punto hasta la primera n con la que la apuesta es favorable.",
        hint: "Favorable significa P > 0,5. Con 24 todavía no lo es.",
        lead: (
          <>
            P(al menos un 6 doble en n tiradas) = 1 − (35/36)ⁿ. Arrastra el punto a la <strong>primera n</strong> con <strong>P &gt; 0,5</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: la apuesta del caballero de Méré" group>
            <g pointerEvents="none">
              <line x1={60} x2={440} y1={270} y2={270} stroke={C.muted} />
              <line x1={60} x2={440} y1={PY(0.5)} y2={PY(0.5)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} />
              <T x={52} y={PY(0.5) + 4} anchor="end" size={12} color={C.secant}>0,5</T>
              {Array.from({ length: 40 }, (_, i) => (
                <circle key={i} cx={PX(i + 1)} cy={PY(mere(i + 1))} r={2.6} fill={BLUE} />
              ))}
              {[10, 20, 30, 40].map((n) => (
                <T key={n} x={PX(n)} y={288} size={11} color={C.muted}>
                  {n}
                </T>
              ))}
              <line x1={PX(s.n)} x2={PX(s.n)} y1={270} y2={PY(mere(s.n))} stroke={ink} strokeWidth={1.6} strokeDasharray="3 3" />
              <T x={240} y={40} size={15} bold color={ink}>{`n = ${s.n}  ·  P ≈ ${es(mere(s.n), 4)}`}</T>
            </g>
            <DraggablePoint x={PX(s.n)} y={PY(mere(s.n))} label="Número de tiradas" color={ink} step={9.5} onMove={(mx) => set((q) => ({ ...q, n: clamp((mx - 60) / 9.5, 10, 1, 40) }))} />
          </Svg>
        ),
      }}
    />
  );
}
