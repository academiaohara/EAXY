"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { useNotebookState } from "../state";
import {
  MARCA, conMarca, corregir, corteActual, dibujado, guardar, opcion, ponerTrazo, validarEstado, zonasDe,
  type Correccion, type EstadoLamina, type Lamina, type Marca,
} from "./lamina-datos";
import { ESTILO, PlanoCorte, Rotulo, TINTA, Trazo, dGeo, dZona, useRayado, type Cota, CotaSvg } from "./linea";
import { montar, trazaDe, type Marco } from "./montaje";
import { cajaZona, largo, vista, type Geo, type NombreVista, type V2 } from "./pieza";
import { Lineas, NOMBRES } from "./vistas";
import { Visor } from "./visor";

/** Hoja de lámina: papel blanco a todo el ancho, paleta de herramientas y corrección sobre el propio dibujo. */

type Herramienta = "vista" | "oculta" | "eje" | "nada" | "rayar" | "circulo-vista" | "circulo-oculta";
const TEXTO: Record<Herramienta, string> = {
  vista: "Vista", oculta: "Oculta", eje: "Eje", nada: "Borrar", rayar: "Rayar", "circulo-vista": "Círculo visto", "circulo-oculta": "Círculo oculto",
};
const NOMBRE_MARCA: Record<Marca, string> = { vista: "vista", oculta: "oculta", eje: "eje", nada: "borrada" };
const ANCHO = 1000;

export type UsoLamina = { result: { ok: boolean; message: string } | null; onCheck: () => void; onReset: () => void; hoja: ReactNode };

/** Estado guardado, deshacer y corrección de una lámina. `id` = clave de la lección (así funciona «Resolver»). */
export function useLamina(id: string, l: Lamina, o: { cotas?: readonly ({ vista: NombreVista } & Cota)[]; alto?: number; /** Enseña la pieza en 3D al lado de la lámina. */ visor?: boolean; /** Otro dibujo al lado (por ejemplo, el conjunto del que se saca la pieza). */ lado?: ReactNode } = {}): UsoLamina {
  const [estado, setEstado] = useNotebookState<EstadoLamina>(id, l.estadoInicial, (raw) => validarEstado(l, raw));
  const [pila, setPila] = useState<EstadoLamina[]>([]);
  const result = estado.checked ? corregir(l, estado) : null;
  const cambia = (e: EstadoLamina) => {
    setPila((p) => [...p.slice(-60), estado]);
    setEstado({ ...e, checked: false });
  };
  return {
    result,
    onCheck: () => setEstado((s) => ({ ...s, checked: true })),
    onReset: () => {
      setPila([]);
      setEstado(l.estadoInicial);
    },
    hoja: (
      <HojaLamina l={l} e={estado} r={result} onCambia={cambia} cotas={o.cotas} alto={o.alto} lado={o.lado ?? (o.visor ? <Visor modelo={l.modelo} w={340} h={(o.alto ?? 390) - 40} label="La pieza" /> : undefined)}
        onDeshacer={pila.length ? () => {
          setEstado({ ...pila[pila.length - 1]!, checked: false });
          setPila(pila.slice(0, -1));
        } : undefined} />
    ),
  };
}

function Boton({ activo, label, onClick, children, disabled }: { activo?: boolean; label: string; onClick: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} aria-pressed={activo} disabled={disabled} onClick={onClick}
      style={{ border: `1.5px solid ${activo ? TINTA.corte : CAL.cardBorder}`, background: activo ? "#e7eefe" : "#fff", borderRadius: 10, fontWeight: activo ? 650 : 500 }}>
      {children}
    </button>
  );
}
function Muestra({ h }: { h: Herramienta }) {
  if (h === "nada") return <span aria-hidden>⌫</span>;
  if (h === "rayar")
    return <svg width={22} height={14} aria-hidden>{[0, 6, 12, 18].map((x) => <line key={x} x1={x} y1={14} x2={x + 8} y2={0} stroke={TINTA.rayado} />)}</svg>;
  const e = ESTILO[h.endsWith("oculta") ? "oculta" : h === "eje" ? "eje" : "vista"];
  return (
    <svg width={30} height={14} aria-hidden>
      {h.startsWith("circulo") ? <circle cx={15} cy={7} r={5.5} fill="none" stroke={e.color} strokeWidth={e.w * 0.8} strokeDasharray={h.endsWith("oculta") ? "3 2" : undefined} />
        : <line x1={1} y1={7} x2={29} y2={7} stroke={e.color} strokeWidth={e.w} strokeDasharray={h === "eje" ? "11 3 3 3" : h === "oculta" ? "6 3" : undefined} />}
    </svg>
  );
}

const forma = (g: Geo) => (g.k === "arc" ? "circunferencia" : g.k === "poli" ? "curva" : Math.abs(g.a[0] - g.b[0]) < 1e-6 ? "vertical" : Math.abs(g.a[1] - g.b[1]) < 1e-6 ? "horizontal" : "inclinada");

function HojaLamina({ l, e, r, onCambia, onDeshacer, cotas = [], alto = 390, lado }: {
  l: Lamina; e: EstadoLamina; r: Correccion | null; onCambia: (e: EstadoLamina) => void; onDeshacer?: () => void; cotas?: readonly ({ vista: NombreVista } & Cota)[]; alto?: number; lado?: ReactNode;
}) {
  const W = lado ? 660 : ANCHO;
  const tipos = l.tareas.includes("tipos");
  const trazar = l.tareas.includes("trazar");
  const paleta: Herramienta[] = [
    ...(tipos || trazar ? (["vista", "oculta"] as const) : []),
    ...(trazar && l.juzgaEjes ? (["eje"] as const) : []),
    ...(trazar && l.soluciones[l.validas[0]!]!.lineas.some((x) => x.geo.k === "arc" && x.tipo !== "eje" && !l.dadas.includes(x)) ? (["circulo-vista", "circulo-oculta"] as const) : []),
    ...(tipos || trazar ? (["nada"] as const) : []),
    ...(l.tareas.includes("rayar") ? (["rayar"] as const) : []),
  ];
  const [hm, setHm] = useState<Herramienta>(paleta[0]!);
  const [foco, setFoco] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const rayado = useRayado();
  const montaje = montar(l.modelo, l.vistas, W, alto, { margen: [90, l.vistas.some((n) => n.startsWith("perfil") || n === "posterior") ? 34 : 18], hueco: 38, bajo: l.plano?.modo === "desliza" ? 30 : 0 });
  const mt = montaje.vistas[l.trabajo]!;
  const puesta = opcion(l, e);
  const corte = corteActual(l, e);
  const vale = l.validas.includes(puesta);
  const zonas = zonasDe(l, e);
  const fijas = vista(l.modelo, l.trabajo, l.cortes?.length && vale ? corte && l.soluciones[puesta]!.corte : undefined).tramos;
  const dibujo = dibujado(l, e);
  const reales = l.marcar === undefined ? [] : vista(l.modelo, l.trabajo, l.soluciones[l.validas[0]!]!.corte).zonas;
  const lineas = hm === "vista" || hm === "oculta" || hm === "nada" || hm === "eje";

  const local = (ev: PointerEvent<SVGElement>): V2 | null => {
    const m = svg.current?.getScreenCTM?.();
    if (!m || !svg.current) return null;
    const p = svg.current.createSVGPoint();
    [p.x, p.y] = [ev.clientX, ev.clientY];
    const t = p.matrixTransform(m.inverse());
    return [t.x, t.y];
  };
  const pulsa = (clave: string, label: string, act: () => void) => ({
    role: "button", tabIndex: 0, "aria-label": label, style: { cursor: "pointer", outline: "none" },
    onClick: act,
    onKeyDown: (ev: React.KeyboardEvent) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      ev.stopPropagation();
      act();
    },
    onFocus: () => setFoco(clave), onBlur: () => setFoco(null), onPointerEnter: () => setFoco(clave), onPointerLeave: () => setFoco(null),
  });

  // Plano que se desliza: se mueve en la vista donde se ve de canto.
  const enVista = l.plano?.modo === "desliza" && corte ? l.vistas.find((n) => trazaDe(l.modelo, corte, n, 0)) : undefined;
  const mover = (c: number) => {
    const p = l.plano;
    if (p?.modo !== "desliza") return;
    const v = Math.max(p.min, Math.min(p.max, p.min + Math.round((c - p.min) / p.paso) * p.paso));
    if (v !== e.c) onCambia({ ...e, c: v, z: l.validas.length > 1 ? [] : e.z });
  };

  return (
    <div data-notebook-interactive="true" style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, gap: "0.4em" }}>
      <div role="toolbar" aria-label="Herramientas de dibujo" style={{ display: "flex", flexWrap: "wrap", gap: "0.4em", alignItems: "center" }}>
        {l.plano?.modo === "elige" && l.cortes!.map((o, k) => (
          <Boton key={k} activo={e.c === k} label={`Corte: ${o.nombre ?? k + 1}`} onClick={() => onCambia({ ...e, c: k, z: [] })}>{o.nombre}</Boton>
        ))}
        {l.plano?.modo === "elige" && <span style={{ width: 10 }} />}
        {paleta.map((h) => (
          <Boton key={h} activo={hm === h} label={`Herramienta: ${TEXTO[h].toLowerCase()}`} onClick={() => setHm(h)}><Muestra h={h} />{h === "rayar" && l.marcar !== undefined ? "Marcar" : TEXTO[h]}</Boton>
        ))}
        <span style={{ flex: 1 }} />
        <Boton label="Deshacer" onClick={() => onDeshacer?.()} disabled={!onDeshacer}>↶ Deshacer</Boton>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: lado ? "minmax(0,660fr) minmax(0,340fr)" : "minmax(0,1fr)", gridTemplateRows: "minmax(0,1fr)", gap: "0.8em", flex: 1, minHeight: 0 }}>
      <svg ref={svg} viewBox={`0 0 ${W} ${alto}`} aria-label={`Lámina: ${NOMBRES[l.trabajo].toLowerCase()} por completar`} role="group"
        style={{ width: "100%", height: "100%", minHeight: 0, background: TINTA.papel, border: `1px solid ${CAL.cardBorder}`, borderRadius: 12, touchAction: "none", userSelect: "none" }}>
        {rayado.defs}
        {l.vistas.filter((n) => n !== l.trabajo).map((n) => <Lineas key={n} tramos={vista(l.modelo, n).tramos} m={montaje.vistas[n]!} />)}
        {l.vistas.map((n) => {
          const m = montaje.vistas[n]!;
          if (n !== "alzado" && n !== "planta" && n !== "inferior") return <Rotulo key={n} x={(m.X(m.u0) + m.X(m.u1)) / 2} y={m.Y(m.v1) - (trazar ? l.paso * m.k : 0) - 7} size={14} color="#64748b">{NOMBRES[n]}</Rotulo>;
          return <Rotulo key={n} x={m.X(m.u0) - 66} y={(m.Y(m.v0) + m.Y(m.v1)) / 2} giro={-90} size={14} color="#64748b">{NOMBRES[n]}</Rotulo>;
        })}
        {trazar && <Rejilla m={mt} paso={l.paso} />}
        {zonas.map((z, k) => {
          const rayada = e.z.includes(k);
          const [falta, sobra] = [r?.zFaltan.includes(k), r?.zSobran.includes(k)];
          const d = dZona(z, mt);
          return (
            <g key={k}>
              {(falta || sobra) && <path d={d} fill={falta ? TINTA.falta : TINTA.sobra} fillOpacity={0.26} fillRule="evenodd" />}
              {l.marcar !== undefined && reales[k]?.rayada && <path d={d} fill={rayado.relleno(z.pz)} fillRule="evenodd" />}
              {rayada && <path d={d} fill={l.marcar === undefined ? rayado.relleno(z.pz) : CAL.p} fillOpacity={l.marcar === undefined ? 1 : 0.4} fillRule="evenodd" />}
              {hm === "rayar" && (
                <path d={d} fillRule="evenodd" fill={foco === `z${k}` ? TINTA.corte : "#fff"} fillOpacity={foco === `z${k}` ? 0.16 : 0}
                  {...pulsa(`z${k}`, `Zona ${k + 1}: ${rayada ? (l.marcar === undefined ? "rayada" : "marcada") : l.marcar === undefined ? "sin rayar" : "sin marcar"}`, () => onCambia({ ...e, z: rayada ? e.z.filter((x) => x !== k) : [...e.z, k].sort((a, b) => a - b) }))} />
              )}
            </g>
          );
        })}
        {r && !r.ok && [...r.faltan.map((g) => [g, TINTA.falta] as const), ...r.sobran.map((g) => [g, TINTA.sobra] as const)].map(([g, c], k) => (
          <path key={k} d={dGeo(g, mt)} fill="none" stroke={c} strokeWidth={9} strokeOpacity={0.5} strokeLinecap="round" />
        ))}
        {!trazar && l.tramos.map((x, k) => (e.t[k] === "n" ? <path key={k} d={dGeo(x.geo, mt)} fill="none" stroke="#cbd5e1" strokeWidth={1} strokeDasharray="1 4" /> : null))}
        {[...(trazar ? l.dadas : []), ...(tipos || trazar ? dibujo : [])].sort((a, b) => Number(a.tipo === "vista") - Number(b.tipo === "vista")).map((x, k) => <Trazo key={k} geo={x.geo} tipo={x.tipo} m={mt} />)}
        <Lineas tramos={fijas.filter((t) => t.rosca || t.tipo === "rotura" || (!tipos && !trazar && (t.tipo === "vista" || t.tipo === "oculta")) || (t.tipo === "eje" && !l.juzgaEjes))} m={mt} />
        {cotas.map((c, k) => <CotaSvg key={k} c={c} m={montaje.vistas[c.vista]!} />)}
        {corte && l.vistas.map((n) => {
          const m = montaje.vistas[n]!;
          const t = trazaDe(l.modelo, corte, n, 20 / m.k);
          if (!t || !corte.letra) return null;
          const pts = t.pts.map((p): V2 => [m.X(p[0]), m.Y(p[1])]);
          if (n !== enVista) return n === l.vistas.find((o) => trazaDe(l.modelo, corte, o, 0)) ? <PlanoCorte key={n} pts={pts} dir={[t.dir[0], -t.dir[1]]} letra={corte.letra} /> : null;
          const horizontal = Math.abs(pts[0]![1] - pts[1]![1]) < 1;
          const eje = horizontal ? "v" : "u";
          const aCoord = (p: V2) => {
            // Coordenada de la pieza bajo el puntero: se invierte la colocación de la vista.
            const [a, b] = horizontal ? [m.Y(0), m.Y(1)] : [m.X(0), m.X(1)];
            const s = ((horizontal ? p[1] : p[0]) - a) / (b - a);
            return n === "perfil" && eje === "u" ? -s : s;
          };
          return (
            <g key={n} role="slider" tabIndex={0} aria-label="Plano de corte" aria-valuenow={e.c ?? 0} aria-valuemin={(l.plano as { min: number }).min} aria-valuemax={(l.plano as { max: number }).max}
              aria-valuetext={`Plano de corte a ${e.c} mm`} style={{ cursor: horizontal ? "ns-resize" : "ew-resize", outline: "none" }}
              onFocus={() => setFoco("plano")} onBlur={() => setFoco(null)}
              onPointerDown={(ev) => {
                ev.currentTarget.setPointerCapture?.(ev.pointerId);
                setArrastra(true);
              }}
              onPointerMove={(ev) => {
                const p = arrastra ? local(ev) : null;
                if (p) mover(aCoord(p));
              }}
              onPointerUp={() => setArrastra(false)} onPointerCancel={() => setArrastra(false)}
              onKeyDown={(ev) => {
                const s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key];
                if (!s) return;
                ev.preventDefault();
                ev.stopPropagation();
                mover((e.c ?? 0) + s * (l.plano as { paso: number }).paso);
              }}>
              <line x1={pts[0]![0]} y1={pts[0]![1]} x2={pts[1]![0]} y2={pts[1]![1]} stroke={CAL.p} strokeOpacity={foco === "plano" || arrastra ? 0.22 : 0.09} strokeWidth={24} strokeLinecap="round" />
              <PlanoCorte pts={pts} dir={[t.dir[0], -t.dir[1]]} letra={corte.letra} color={vale && r?.ok ? CAL.ok : CAL.p} />
            </g>
          );
        })}
        {tipos && lineas && l.tramos.map((x, k) => ({ x, k })).sort((a, b) => largo(b.x.geo) - largo(a.x.geo)).map(({ x, k }) => (
          <g key={k} {...pulsa(`t${k}`, `Línea ${k + 1}, ${forma(x.geo)}: ${NOMBRE_MARCA[MARCA[e.t[k]!]!]}`, () => {
            if (MARCA[e.t[k]!] !== hm) onCambia({ ...e, t: conMarca(e.t, k, hm as Marca) });
          })}>
            <path d={dGeo(x.geo, mt)} fill="none" stroke={TINTA.corte} strokeOpacity={foco === `t${k}` ? 0.28 : 0} strokeWidth={14} strokeLinecap="butt" pointerEvents="stroke" />
          </g>
        ))}
        {trazar && hm !== "rayar" && <Trazador l={l} m={mt} hm={hm} local={local} onTrazo={(geo) => {
          const tipo: Marca = hm === "nada" ? "nada" : hm.endsWith("oculta") ? "oculta" : hm === "eje" ? "eje" : "vista";
          onCambia({ ...e, s: guardar(ponerTrazo(dibujo, geo, tipo)) });
        }} />}
      </svg>
      {lado && <div style={{ display: "flex", flexDirection: "column", minHeight: 0, minWidth: 0 }}>{lado}</div>}
      </div>
    </div>
  );
}

function Rejilla({ m, paso }: { m: Marco; paso: number }) {
  const lista = (a: number, b: number) => Array.from({ length: Math.round((b - a) / paso) + 1 }, (_, k) => a + k * paso);
  const [u0, u1, v0, v1] = bordes(m, paso);
  return (
    <g stroke="#dbe4f0" strokeWidth={0.8}>
      {lista(u0, u1).map((u) => <line key={`u${u}`} x1={m.X(u)} y1={m.Y(v0)} x2={m.X(u)} y2={m.Y(v1)} />)}
      {lista(v0, v1).map((v) => <line key={`v${v}`} x1={m.X(u0)} y1={m.Y(v)} x2={m.X(u1)} y2={m.Y(v)} />)}
    </g>
  );
}
const bordes = (m: Marco, paso: number) => [Math.floor(m.u0 / paso) * paso - paso, Math.ceil(m.u1 / paso) * paso + paso, Math.floor(m.v0 / paso) * paso - paso, Math.ceil(m.v1 / paso) * paso + paso] as const;

/** Cursor con imán a la rejilla: arrastra (o pulsa inicio y final) para trazar; con teclado, flechas y Entrar. */
function Trazador({ l, m, hm, local, onTrazo }: { l: Lamina; m: Marco; hm: Herramienta; local: (e: PointerEvent<SVGElement>) => V2 | null; onTrazo: (g: Geo) => void }) {
  const [u0, u1, v0, v1] = bordes(m, l.paso);
  const [cur, setCur] = useState<V2>([Math.ceil(m.u0 / l.paso) * l.paso, Math.ceil(m.v0 / l.paso) * l.paso]);
  const [ini, setIni] = useState<V2 | null>(null);
  const [baja, setBaja] = useState<V2 | null>(null);
  const [dentro, setDentro] = useState(false);
  const iman = (p: V2): V2 => {
    const u = m.u0 + (p[0] - m.X(m.u0)) / m.k;
    const v = m.v0 - (p[1] - m.Y(m.v0)) / m.k;
    const r = (x: number, a: number, b: number) => Math.max(a, Math.min(b, Math.round(x / l.paso) * l.paso)) + 0;
    return [r(u, u0, u1), r(v, v0, v1)];
  };
  const igual = (a: V2 | null, b: V2) => a !== null && a[0] === b[0] && a[1] === b[1];
  const geo = (a: V2, b: V2): Geo => (hm.startsWith("circulo") ? { k: "arc", c: a, r: Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1e4) / 1e4, a0: 0, a1: 2 * Math.PI } : { k: "seg", a, b });
  const fin = (b: V2) => {
    if (ini && !igual(ini, b)) onTrazo(geo(ini, b));
    setIni(null);
  };
  const [cx, cy] = [m.X(cur[0]), m.Y(cur[1])];
  const tipo = hm.endsWith("oculta") ? "oculta" : hm === "eje" ? "eje" : "vista";
  return (
    <g>
      {(dentro || ini) && (
        <g stroke={CAL.p} strokeOpacity={0.35} strokeWidth={1} strokeDasharray="4 4" pointerEvents="none">
          <line x1={0} y1={cy} x2={ANCHO} y2={cy} />
          <line x1={cx} y1={0} x2={cx} y2={2000} />
        </g>
      )}
      {ini && !igual(ini, cur) && <Trazo geo={geo(ini, cur)} tipo={tipo} m={m} color={hm === "nada" ? TINTA.sobra : CAL.p} />}
      {ini && <circle cx={m.X(ini[0])} cy={m.Y(ini[1])} r={5} fill={CAL.p} />}
      {(dentro || ini) && <circle cx={cx} cy={cy} r={6} fill="none" stroke={CAL.p} strokeWidth={2} />}
      <rect x={m.X(u0) - 8} y={m.Y(v1) - 8} width={q((u1 - u0) * m.k + 16)} height={q((v1 - v0) * m.k + 16)} fill="transparent" style={{ cursor: "crosshair", outline: "none" }}
        role="button" tabIndex={0} aria-label={`Cuadrícula de dibujo: cursor en ${cur[0]}; ${cur[1]}${ini ? `, trazando desde ${ini[0]}; ${ini[1]}` : ""}`}
        onFocus={() => setDentro(true)} onBlur={() => setDentro(false)} onPointerEnter={() => setDentro(true)} onPointerLeave={() => setDentro(false)}
        onPointerDown={(ev) => {
          const p = local(ev);
          if (!p) return;
          ev.currentTarget.setPointerCapture?.(ev.pointerId);
          const c = iman(p);
          setCur(c);
          setBaja(c);
          if (ini) fin(c);
          else setIni(c);
        }}
        onPointerMove={(ev) => {
          const p = local(ev);
          if (p) setCur(iman(p));
        }}
        onPointerUp={(ev) => {
          const p = local(ev);
          if (p && ini && baja && !igual(baja, iman(p))) fin(iman(p));
          setBaja(null);
        }}
        onKeyDown={(ev) => {
          const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
          if (!d && !["Enter", " ", "Escape"].includes(ev.key)) return;
          ev.preventDefault();
          ev.stopPropagation();
          if (d) setCur(iman([m.X(cur[0] + d[0]! * l.paso), m.Y(cur[1] + d[1]! * l.paso)]));
          else if (ev.key === "Escape") setIni(null);
          else if (ini) fin(cur);
          else setIni(cur);
        }} />
    </g>
  );
}
/** Punto medio de una zona, para rotular desde una lección. */
export const centroZona = (z: Parameters<typeof cajaZona>[0]): V2 => {
  const [a, b, c, d] = cajaZona(z);
  return [(a + c) / 2, (b + d) / 2];
};
