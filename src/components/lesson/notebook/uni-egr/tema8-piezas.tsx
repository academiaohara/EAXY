"use client";

import { useNotebookState } from "../state";
import { pulsable } from "../uni-inf/dibujo";
import { Ordenar } from "../uni-inf/sistema";
import { Hoja } from "../uni-alg/matriz";
import type { UsoLamina } from "./lamina";
import {
  A4, ESCALAS, GRUPOS, MARGENES, OPCIONES_CAPA, ORDENES, PASOS4, PIEZA3, PLACA2, PLACA2_INICIO, R1_INICIAL, R3_INICIAL, R4_INICIAL, cabe,
  ch, checkR1, checkR2, checkR3, checkR4, circ, cv, escalaCajetin, factor, l, rayas, rect, type Capa, type Item, type R3, type V,
} from "./tema8";

/** Aspecto en papel de cada capa. El color 7 (blanco) se imprime en negro. */
export const ESTILO_CAPA: Record<Capa, { color: string; w: number; dash?: string }> = {
  "0": { color: "#111827", w: 1.2 },
  Aristas: { color: "#31577d", w: 3 },
  Ejes: { color: "#7a7a7a", w: 1.3, dash: "14 4 3 4" },
  Cotas: { color: "#111827", w: 1.1 },
  Ocultas: { color: "#7a7a7a", w: 1.5, dash: "7 4" },
  Rayado: { color: "#475569", w: 1 },
  Cajetin: { color: "#111827", w: 1.4 },
  Marco: { color: "#cbd5e1", w: 1 },
};

type Marco = { X: (x: number) => number; Y: (y: number) => number; s: number };
type Caja = readonly [number, number, number, number];

const puntos = (i: Item): V[] => {
  if (i.k === "l") return [i.a, i.b];
  if (i.k === "c" || i.k === "a" || i.k === "cr") return [[i.o[0] - i.r, i.o[1] - i.r], [i.o[0] + i.r, i.o[1] + i.r]];
  if (i.k === "h") return [...i.pol];
  if (i.k === "ch" || i.k === "cv") return [i.a, i.b, i.k === "ch" ? [i.a[0], i.en] : [i.en, i.a[1]]];
  return i.k === "t" ? [i.p] : [];
};
export const cajaDe = (items: readonly Item[]): Caja => {
  const p = items.flatMap(puntos);
  return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))];
};
export function marco([x0, y0, x1, y1]: Caja, w = 480, h = 320, m = 30): Marco {
  const s = Math.min((w - 2 * m) / Math.max(x1 - x0, 1), (h - 2 * m) / Math.max(y1 - y0, 1));
  const ox = (w - s * (x1 - x0)) / 2, oy = (h - s * (y1 - y0)) / 2;
  return { s, X: (x) => ox + (x - x0) * s, Y: (y) => h - oy - (y - y0) * s };
}

const Texto = ({ x, y, t, size = 16, giro }: { x: number; y: number; t: string; size?: number; giro?: boolean }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fill="#111827" transform={giro ? `rotate(-90 ${x} ${y})` : undefined}
    stroke="#fff" strokeWidth={4} paintOrder="stroke" style={{ fontFamily: "system-ui, sans-serif" }}>{t}</text>
);
const punta = (x: number, y: number, dx: number, dy: number) => `M ${x} ${y} L ${x + dx * 9 - dy * 3} ${y + dy * 9 + dx * 3} L ${x + dx * 9 + dy * 3} ${y + dy * 9 - dx * 3} Z`;

/** Un elemento del plano. Con `nuevo`, lleva detrás la marca amarilla del paso actual. */
export function Elemento({ i, m, nuevo = false, capa }: { i: Item; m: Marco; nuevo?: boolean; capa?: Capa }) {
  const { X, Y, s } = m;
  const trazo = (d: string, c: Capa) => {
    const e = ESTILO_CAPA[c];
    return (
      <>
        {nuevo && c !== "Marco" && <path d={d} fill="none" stroke="#fde047" strokeWidth={e.w + 7} strokeLinecap="round" opacity={0.75} />}
        <path d={d} fill="none" stroke={e.color} strokeWidth={e.w} strokeDasharray={e.dash} />
      </>
    );
  };
  if (i.k === "l") return trazo(`M ${X(i.a[0])} ${Y(i.a[1])} L ${X(i.b[0])} ${Y(i.b[1])}`, capa ?? i.c);
  if (i.k === "c") {
    const r = i.r * s;
    return trazo(`M ${X(i.o[0]) - r} ${Y(i.o[1])} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`, capa ?? i.c);
  }
  if (i.k === "a") {
    const p = (g: number) => `${X(i.o[0] + i.r * Math.cos((g * Math.PI) / 180))} ${Y(i.o[1] + i.r * Math.sin((g * Math.PI) / 180))}`;
    const giro = (((i.a1 - i.a0) % 360) + 360) % 360;
    return trazo(`M ${p(i.a0)} A ${i.r * s} ${i.r * s} 0 ${giro > 180 ? 1 : 0} 0 ${p(i.a1)}`, capa ?? i.c);
  }
  if (i.k === "h") return trazo(rayas(i.pol, i.sep).map(([a, b]) => `M ${X(a[0])} ${Y(a[1])} L ${X(b[0])} ${Y(b[1])}`).join(" "), "Rayado");
  if (i.k === "t") return <Texto x={X(i.p[0])} y={Y(i.p[1]) + 5} t={i.t} size={s < 1 ? 14 : 16} />;
  const color = ESTILO_CAPA[capa ?? "Cotas"];
  const fondo = nuevo ? "#fde047" : "none";
  if (i.k === "cr") {
    const a = (i.ang * Math.PI) / 180, px = X(i.o[0]) + i.r * s * Math.cos(a), py = Y(i.o[1]) - i.r * s * Math.sin(a);
    const largo = i.largo ?? 28, qx = px + largo * Math.cos(a), qy = py - largo * Math.sin(a), dcha = Math.cos(a) >= 0 ? 1 : -1;
    return (
      <g>
        <path d={`M ${px} ${py} L ${qx} ${qy} h ${dcha * 8}`} fill="none" stroke={fondo} strokeWidth={7} opacity={0.75} />
        <path d={`M ${px} ${py} L ${qx} ${qy} h ${dcha * 8}`} fill="none" stroke={color.color} strokeWidth={1.1} />
        <path d={punta(px, py, Math.cos(a), -Math.sin(a))} fill={color.color} />
        <Texto x={qx + dcha * (s < 1 ? 10 + i.t.length * 3.8 : 12 + i.t.length * 4.2)} y={qy + 5} t={i.t} size={s < 1 ? 14 : 16} />
      </g>
    );
  }
  const h = i.k === "ch";
  const a: [number, number] = [X(i.a[0]), Y(i.a[1])], b: [number, number] = [X(i.b[0]), Y(i.b[1])];
  const en = h ? Y(i.en) : X(i.en);
  const pa: [number, number] = h ? [a[0], en] : [en, a[1]], pb: [number, number] = h ? [b[0], en] : [en, b[1]];
  const u = h ? Math.sign(pb[0] - pa[0]) : 0, v = h ? 0 : Math.sign(pb[1] - pa[1]);
  const d = `M ${a[0]} ${a[1]} L ${pa[0]} ${pa[1]} L ${pb[0]} ${pb[1]} L ${b[0]} ${b[1]}`;
  return (
    <g>
      <path d={d} fill="none" stroke={fondo} strokeWidth={7} opacity={0.75} />
      <path d={d} fill="none" stroke={color.color} strokeWidth={1.1} />
      <path d={`${punta(pa[0], pa[1], u, v)} ${punta(pb[0], pb[1], -u, -v)}`} fill={color.color} />
      <Texto x={h ? (pa[0] + pb[0]) / 2 : en - 6} y={h ? en - 5 : (pa[1] + pb[1]) / 2} t={i.t} giro={!h} />
    </g>
  );
}

const Papel = ({ children, label, interactive }: { children: React.ReactNode; label: string; interactive?: boolean }) => (
  <Hoja label={label} interactive={interactive}>
    <rect x={2} y={2} width={476} height={316} rx={12} fill="#fff" stroke="#e2e8f0" />
    {children}
  </Hoja>
);

/** Un plano por capas de pasos: se ven los `hasta` primeros grupos y el último va marcado. */
export function Plano({ grupos, hasta = grupos.length, marcar = true, caja, label }: { grupos: readonly (readonly Item[])[]; hasta?: number; marcar?: boolean; caja?: Caja; label: string }) {
  const m = marco(caja ?? cajaDe(grupos.flat()));
  return (
    <Papel label={label}>
      {grupos.slice(0, hasta).map((g, k) => (
        <g key={k}>{g.map((i, j) => <Elemento key={j} i={i} m={m} nuevo={marcar && k === hasta - 1 && hasta > 1} />)}</g>
      ))}
    </Papel>
  );
}

/** La tabla de capas. `hasta` enseña las primeras filas. */
export function TablaCapas({ hasta = 4 }: { hasta?: number }) {
  const filas: [string, string, string, Capa][] = [
    ["Aristas", "153", "0,30", "Aristas"], ["Ejes", "252", "0,15", "Ejes"], ["Cotas", "7 (blanco)", "0,15", "Cotas"], ["Ocultas", "252", "0,15", "Ocultas"],
  ];
  return (
    <Papel label="Tabla de capas con color, grosor y tipo de línea">
      {["Capa", "Color", "Grosor", "Tipo de línea"].map((t, i) => (
        <text key={t} x={[24, 130, 236, 320][i]} y={46} fontSize={17} fontWeight={700} fill="#111827">{t}</text>
      ))}
      <path d="M 20 60 H 460" stroke="#94a3b8" />
      {filas.slice(0, hasta).map(([n, c, g, capa], k) => {
        const e = ESTILO_CAPA[capa], y = 98 + k * 58;
        return (
          <g key={n}>
            {[n, c, g].map((t, i) => <text key={i} x={[24, 130, 246][i]} y={y} fontSize={17} fill="#111827">{t}</text>)}
            <path d={`M 320 ${y - 6} H 454`} stroke={e.color} strokeWidth={e.w} strokeDasharray={e.dash} />
            <text x={320} y={y + 18} fontSize={14} fill="#475569">{["CONTINUOUS", "ACAD_ISO04W100", "CONTINUOUS", "ACAD_ISO02W100"][k]}</text>
          </g>
        );
      })}
    </Papel>
  );
}

/* ── La hoja A4 con sus vistas ───────────────────────────────────────────── */
/** Vistas de 190 × 340 (alzado de 110 y perfil de 50, separados 30), colocadas sobre el papel a la escala dada. */
export function vistas3(f: number): Item[] {
  const x = 110 - 95 * f, y = 168.5 - 170 * f;
  const P = (u: number, v: number): V => [x + u * f, y + v * f];
  return [
    ...rect(...P(0, 0), ...P(110, 340)), ...rect(...P(140, 0), ...P(190, 340)),
    circ(P(55, 60), 25 * f), circ(P(55, 280), 25 * f),
    l(P(55, -10), P(55, 350), "Ejes"),
    ...[35, 85, 255, 305].map((v) => l(P(140, v), P(190, v), "Ocultas")),
  ];
}

export function HojaA4({ escala, cajetin = escala, marcoVentana = false, paso = 4, label }: { escala: "2:1" | "1:1" | "1:2" | "1:5"; cajetin?: string; marcoVentana?: boolean; paso?: number; label: string }) {
  const f = factor(escala);
  const m = marco([0, 0, A4.ancho, A4.alto], 480, 320, 6);
  const x = 110 - 95 * f;
  const grupos: Item[][] = [
    [...MARGENES, ...escalaCajetin(cajetin)],
    vistas3(f),
    marcoVentana ? rect(Math.max(x - 8, 2), 60, Math.min(110 + 95 * f + 8, 208), 278, "Ejes") : [],
    [cv([x, 168.5 - 170 * f], [x, 168.5 + 170 * f], x - 12, "340"), ch([x, 168.5 - 170 * f], [x + 110 * f, 168.5 - 170 * f], Math.max(168.5 - 170 * f - 24, 54), "110")],
  ];
  return (
    <Papel label={label}>
      <svg x={0} y={0} width={480} height={320} viewBox="0 0 480 320" overflow="hidden">
        {grupos.slice(0, paso).map((g, k) => (k === 3 && !cabe(PIEZA3.ancho, PIEZA3.alto, escala) ? null : <g key={k}>{g.map((i, j) => <Elemento key={j} i={i} m={m} />)}</g>))}
      </svg>
    </Papel>
  );
}

/** Las láminas van más estrechas que la hoja para que quepan de alto, sin barra de desplazamiento. */
const Ajustada = ({ children }: { children: React.ReactNode }) => <div style={{ width: "58%", margin: "0.4em auto 0" }}>{children}</div>;

/* ── Retos ───────────────────────────────────────────────────────────────── */
const lista = <T extends string>(v: unknown, n: number, de: readonly T[]): v is T[] => Array.isArray(v) && v.length === n && v.every((x) => de.includes(x as T));

export function useRetoCapas(id: string): UsoLamina {
  const [s, set] = useNotebookState(id, { v: R1_INICIAL, checked: false }, (raw) => {
    const r = raw as { v?: unknown; checked?: unknown };
    return { v: lista(r?.v, GRUPOS.length, OPCIONES_CAPA) ? r.v : R1_INICIAL, checked: r?.checked === true };
  });
  const result = s.checked ? checkR1(s.v) : null;
  const m = marco([-26, -30, 170, 114], 480, 320, 8);
  return {
    result,
    onCheck: () => set((a) => ({ ...a, checked: true })),
    onReset: () => set({ v: R1_INICIAL, checked: false }),
    hoja: (
      <Ajustada>
        <Papel label="Planta y alzado: cambia la capa de cada línea" interactive>
          {GRUPOS.map((g, k) => (
            <g key={g.nombre}>{g.items.map((i, j) => <Elemento key={j} i={i} m={m} capa={s.v[k] as Capa} />)}</g>
          ))}
          {GRUPOS.map((g, k) => {
            const x = m.X(g.boton[0]), y = m.Y(g.boton[1]), capa = s.v[k]!;
            const cambia = () => set({ v: s.v.map((c, i) => (i === k ? OPCIONES_CAPA[(OPCIONES_CAPA.indexOf(c as never) + 1) % OPCIONES_CAPA.length]! : c)), checked: false });
            return (
              <g key={g.nombre} {...pulsable(`${g.nombre}: capa ${capa}`, cambia)}>
                <circle cx={x} cy={y} r={14} fill={result?.ok ? "#dcfce7" : "#eff6ff"} stroke={result?.ok ? "#15803d" : "#1d4ed8"} strokeWidth={1.6} />
                <text x={x} y={y + 5} fontSize={15} fontWeight={700} textAnchor="middle" fill="#111827">{k + 1}</text>
              </g>
            );
          })}
          {GRUPOS.map((g, k) => (
            <text key={g.nombre} x={360} y={40 + k * 36} fontSize={17} fill="#111827">{`${k + 1}. Capa ${s.v[k]}`}</text>
          ))}
        </Papel>
      </Ajustada>
    ),
  };
}

export function useRetoOrdenes(id: string): UsoLamina {
  const [s, set] = useNotebookState(id, { n: 0, checked: false }, (raw) => {
    const r = raw as { n?: unknown; checked?: unknown };
    const n = typeof r?.n === "number" && Number.isInteger(r.n) && r.n >= 0 && r.n <= PLACA2.length ? r.n : 0;
    return { n, checked: r?.checked === true };
  });
  const result = s.checked ? checkR2(s.n) : null;
  const fin = s.n >= PLACA2.length;
  const ahora = s.n === 0 ? PLACA2_INICIO : PLACA2[s.n - 1]!.items;
  const m = marco([-76, -44, 76, 40], 480, 226, 8);
  return {
    result,
    onCheck: () => set((a) => ({ ...a, checked: true })),
    onReset: () => set({ n: 0, checked: false }),
    hoja: (
      <Ajustada>
        <Papel label="Placa que se construye orden a orden" interactive>
          {ahora.map((i, j) => <Elemento key={j} i={i} m={m} />)}
          <text x={240} y={240} fontSize={17} textAnchor="middle" fill="#111827">{fin ? "Terminada" : `Paso ${s.n + 1}: ${PLACA2[s.n]!.que}`}</text>
          {ORDENES.map((o, k) => {
            const x = 14 + (k % 3) * 154, y = 250 + Math.floor(k / 3) * 33;
            return (
              <g key={o} {...pulsable(`Orden ${o}`, () => { if (!fin) set({ n: o === PLACA2[s.n]!.orden ? s.n + 1 : s.n, checked: o !== PLACA2[s.n]!.orden }); })}>
                <rect x={x} y={y} width={144} height={28} rx={7} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={1.4} />
                <text x={x + 72} y={y + 20} fontSize={16} fontWeight={700} textAnchor="middle" fill="#1d4ed8">{o}</text>
              </g>
            );
          })}
        </Papel>
      </Ajustada>
    ),
  };
}

export function useRetoVentana(id: string): UsoLamina {
  const [s, set] = useNotebookState(id, { ...R3_INICIAL, checked: false }, (raw) => {
    const r = raw as Partial<R3> & { checked?: unknown };
    return {
      e: ESCALAS.includes(r?.e as never) ? r.e! : "1:1", c: ESCALAS.includes(r?.c as never) ? r.c! : "1:1",
      m: r?.m === "no" ? "no" as const : "sí" as const, checked: r?.checked === true,
    };
  });
  const result = s.checked ? checkR3(s) : null;
  const sig = (e: string) => ESCALAS[(ESCALAS.indexOf(e as never) + 1) % ESCALAS.length]!;
  const fichas = [
    { t: "Escala de la ventana", v: s.e, pulsa: () => set({ ...s, e: sig(s.e), checked: false }) },
    { t: "Escala del cajetín", v: s.c, pulsa: () => set({ ...s, c: sig(s.c), checked: false }) },
    { t: "¿Se imprime el marco?", v: s.m, pulsa: () => set({ ...s, m: s.m === "sí" ? "no" : "sí", checked: false }) },
  ];
  return {
    result,
    onCheck: () => set((a) => ({ ...a, checked: true })),
    onReset: () => set({ ...R3_INICIAL, checked: false }),
    hoja: (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1em" }}>
        <HojaA4 escala={s.e} cajetin={s.c} marcoVentana={s.m === "sí"} label={`Hoja A4 con las vistas a escala ${s.e}`} />
        <Hoja label="Ajustes de la ventana" interactive>
          {fichas.map((f, k) => (
            <g key={f.t} {...pulsable(`${f.t}: ${f.v}`, f.pulsa)}>
              <rect x={20} y={20 + k * 96} width={440} height={76} rx={10} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={1.5} />
              <text x={40} y={66 + k * 96} fontSize={24} fill="#111827">{f.t}</text>
              <text x={420} y={68 + k * 96} fontSize={30} fontWeight={700} textAnchor="middle" fill="#1d4ed8">{f.v}</text>
            </g>
          ))}
        </Hoja>
      </div>
    ),
  };
}

export function useRetoOrden(id: string): UsoLamina {
  const [s, set] = useNotebookState(id, { o: [...R4_INICIAL], checked: false }, (raw) => {
    const r = raw as { o?: unknown; checked?: unknown };
    const o = Array.isArray(r?.o) && [...r.o].sort().join() === "0,1,2,3,4" ? (r.o as number[]) : [...R4_INICIAL];
    return { o, checked: r?.checked === true };
  });
  const result = s.checked ? checkR4(s.o) : null;
  return {
    result,
    onCheck: () => set((a) => ({ ...a, checked: true })),
    onReset: () => set({ o: [...R4_INICIAL], checked: false }),
    hoja: (
      <Ajustada>
        <Hoja label="Ordena los pasos del plano" interactive>
          <Ordenar filas={PASOS4} orden={s.o} ok={result?.ok} onCambia={(o) => set({ o, checked: false })} />
        </Hoja>
      </Ajustada>
    ),
  };
}
