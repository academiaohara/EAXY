"use client";

import { useState, type ReactNode } from "react";
import { MANIM } from "@/components/lesson/anim/palette";
import { Readout, Svg } from "@/components/lesson/slide/tools/GeometryTools";
import { Choice, Note, Stat as StatBase, fmtEs, num } from "@/components/lesson/slide/tools/industrial-ui";
import { Frame, Slider, type ToolBlock } from "@/components/lesson/slide/tool-ui";
import {
  LinearDimension,
  OrthographicShape,
  SheetFrame,
} from "@/components/lesson/technical-drawing/TechnicalSheet";
import {
  drawingLength,
  projectSteppedBlock,
} from "@/components/lesson/technical-drawing/model";

const Stat = (props: Parameters<typeof StatBase>[0]) => <StatBase plain {...props} />;
const f0 = (v: number) => fmtEs(v, 0);
const f1 = (v: number) => fmtEs(v, 1);
const f2 = (v: number) => fmtEs(v, 2);

/* ───────────── Cálculos (se comprueban en los tests) ───────────── */

/** Series de espesores de línea normalizados (mm) de razón √2. */
export const ESPESORES = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2] as const;
/** Espesor de la línea fina asociada a una gruesa (relación 1 : 2). */
export const espesorFino = (gruesa: number) => gruesa / 2;

/** Formato A_n de la serie A: A0 = 841 × 1189 mm (1 m²) y cada formato se obtiene doblando el anterior por su lado mayor. Devuelve [ancho, alto] con ancho < alto. */
export function formatoA(n: number): [number, number] {
  let [w, h] = [841, 1189];
  for (let i = 0; i < Math.round(n); i++) [w, h] = [Math.floor(h / 2), w];
  return [w, h];
}
/** Número de hojas A4 que caben en un formato A_n. */
export const hojasA4 = (n: number) => 2 ** (4 - Math.round(n));
/** Margen mínimo del recuadro (mm): 20 en A0 y A1; 10 de A2 en adelante (a la izquierda siempre 20, para archivar). */
export const margenRecuadro = (n: number) => (n >= 2 ? 10 : 20);

/** Escalas normalizadas de ampliación y reducción (ISO 5455) como [numerador, denominador] = dibujo : real. */
export const ESCALAS: [number, number][] = [
  [50, 1], [20, 1], [10, 1], [5, 1], [2, 1], [1, 1], [1, 2], [1, 5], [1, 10], [1, 20], [1, 50], [1, 100], [1, 200], [1, 500], [1, 1000],
];
/** Longitud en el dibujo para una longitud real y una escala num:den. */
export const dimensionDibujo = (real: number, num_: number, den: number) => (real * num_) / den;
/** Longitud real que representa una medida del dibujo. */
export const dimensionReal = (dibujo: number, num_: number, den: number) => (dibujo * den) / num_;
/** Mayor escala normalizada con la que una longitud real cabe en el espacio disponible (mm); null si no cabe ni a 1:1000. */
export function escalaAdecuada(real: number, disponible: number): [number, number] | null {
  if (!(real > 0) || !(disponible > 0)) return null;
  for (const e of ESCALAS) if (dimensionDibujo(real, e[0], e[1]) <= disponible + 1e-9) return e;
  return null;
}

/** Pieza en L extruida: base a × b × c1 y bloque superior a2 × b × c2 sobre el lado izquierdo. */
export function pieza(a: number, b: number, c1: number, c2: number, a2: number) {
  const aa = Math.min(a2, a);
  return { areaAlzado: a * c1 + aa * c2, volumen: b * (a * c1 + aa * c2), altura: c1 + c2 };
}

/** Acumulación de tolerancia de la posición del último elemento acotado: en cadena se suman los n errores de las cotas intermedias; desde una referencia común solo hay uno. */
export function toleranciaPosicion(sistema: "cadena" | "paralelo", n: number, t: number) {
  return sistema === "cadena" ? n * t : t;
}

/* ───────────── 1. Tipos de línea ───────────── */

type TipoLinea = { id: string; nombre: string; patron?: string; gruesa: boolean; uso: string };
/** Designaciones de la Tabla 1 del libro (UNE 1032 / ISO 128). */
const TIPOS: TipoLinea[] = [
  { id: "A", nombre: "Continua gruesa", gruesa: true, uso: "Contornos y aristas vistos." },
  { id: "B", nombre: "Continua fina", gruesa: false, uso: "Líneas de cota, de proyección y de referencia, rayados, aristas ficticias y ejes cortos." },
  { id: "C", nombre: "Fina a mano alzada (D: recta con zigzag)", patron: "zigzag", gruesa: false, uso: "Límites de vistas o cortes parciales o interrumpidos." },
  { id: "F", nombre: "Fina de trazos (E: gruesa de trazos)", patron: "8 5", gruesa: false, uso: "Contornos y aristas ocultos." },
  { id: "G", nombre: "Fina de trazos y puntos", patron: "16 4 3 4", gruesa: false, uso: "Ejes de revolución, trazas de planos de simetría y trayectorias." },
  { id: "H", nombre: "Fina de trazos y puntos, gruesa en extremos", patron: "16 4 3 4", gruesa: false, uso: "Trazas de planos de corte: gruesa en los extremos y en los cambios de dirección." },
  { id: "J", nombre: "Gruesa de trazos y puntos", patron: "16 4 3 4", gruesa: true, uso: "Líneas o superficies que son objeto de especificaciones particulares (un tratamiento, por ejemplo)." },
  { id: "K", nombre: "Fina de trazos y doble punto", patron: "16 4 3 4 3 4", gruesa: false, uso: "Contornos de piezas adyacentes, posiciones extremas de piezas móviles, líneas de centros de gravedad y partes situadas delante del plano de corte." },
];
/** Espesores de línea gruesa que se ofrecen en la herramienta (índices de ESPESORES). */
const GRUESAS = [3, 4, 5, 6];

export function TiposLineaDt1Explorador({ block }: { block: ToolBlock }) {
  const init = { t: Math.round(num(block.params?.n, 0, 0, TIPOS.length - 1)), e: 5 };
  const [s, setS] = useState(init);
  const tipo = TIPOS[s.t]!;
  const g = ESPESORES[s.e]!;
  const ancho = (tipo.gruesa ? g : espesorFino(g)) * 8;
  return (
    <Frame
      stacked
      hint={block.hint ?? "Cada tipo de línea tiene un significado. Cambia el espesor: la línea fina siempre mide la mitad de la gruesa."}
      onReset={() => setS(init)}
      controls={
        <>
          <Choice label="Tipo de línea" items={TIPOS.map((x, i) => ({ value: i, label: `${x.id} · ${x.nombre}` }))} value={s.t} onChange={(t) => setS((v) => ({ ...v, t }))} />
          <Choice label="Espesor de la línea gruesa" items={GRUESAS.map((i) => ({ value: i, label: `${fmtEs(ESPESORES[i]!, 2)} mm` }))} value={s.e} onChange={(e) => setS((v) => ({ ...v, e }))} />
        </>
      }
    >
      <Svg w={520} h={150} testId="tipos-linea" maxH={170}>
        {tipo.patron === "zigzag" ? (
          <polyline points="40,75 120,75 150,50 180,100 210,50 240,100 270,75 480,75" fill="none" stroke={MANIM.ink} strokeWidth={ancho} strokeLinejoin="round" />
        ) : (
          <line x1={40} y1={75} x2={480} y2={75} stroke={MANIM.ink} strokeWidth={ancho} strokeDasharray={tipo.patron} strokeLinecap={tipo.patron ? "butt" : "round"} />
        )}
        {tipo.id === "H" ? (
          <>
            <line x1={40} y1={75} x2={80} y2={75} stroke={MANIM.ink} strokeWidth={g * 8} />
            <line x1={440} y1={75} x2={480} y2={75} stroke={MANIM.ink} strokeWidth={g * 8} />
          </>
        ) : null}
      </Svg>
      <Readout>
        <Stat color={MANIM.green} label="Tipo">{tipo.id} · {tipo.nombre}</Stat>
        <Stat color={MANIM.orange} label="Espesor de esta línea">{fmtEs(tipo.gruesa ? g : espesorFino(g), 3)} mm</Stat>
        <Stat color={MANIM.muted} label="Gruesa : fina">2 : 1</Stat>
      </Readout>
      <Note><b>Uso:</b> {tipo.uso} Los espesores normalizados siguen una serie de razón √2 (0,18 · 0,25 · 0,35 · 0,5 · 0,7 · 1 · 1,4 · 2 mm) y la relación entre la línea <b>gruesa</b> y la <b>fina</b> no debe ser menor que <b>2</b>. Dos líneas paralelas se separan al menos el doble del espesor de la más gruesa, y nunca menos de 0,7 mm. Cuando coinciden varias líneas se dibuja la de más prioridad: contorno visto, oculto, traza de plano de corte, eje o traza de simetría, línea de centros de gravedad y línea de proyección.</Note>
    </Frame>
  );
}

/* ───────────── 2. Formatos ───────────── */

export function FormatosDt1Explorador({ block }: { block: ToolBlock }) {
  const init = { n: Math.round(num(block.params?.a, 4, 0, 6)) };
  const [s, setS] = useState(init);
  const [w, h] = formatoA(s.n);
  const rect = (x: number, y: number, ww: number, hh: number, color: string, fill: number, label?: string) => (
    <g key={label ?? `${x}${y}`}>
      <rect x={x} y={y} width={ww} height={hh} fill={color} fillOpacity={fill} stroke={color} strokeWidth={1.5} />
      {label ? (
        <text x={x + ww - 4} y={y + hh - 4} textAnchor="end" fill={color} fontSize={11} fontWeight={700}>
          {label}
        </text>
      ) : null}
    </g>
  );
  const m = margenRecuadro(s.n);
  const X0F = 135;
  return (
    <Frame
      stacked
      hint={block.hint ?? "Cada formato A se obtiene doblando el anterior por la mitad del lado mayor: la relación entre lados siempre es √2."}
      onReset={() => setS(init)}
      controls={<Choice label="Formato" items={[0, 1, 2, 3, 4, 5, 6].map((i) => ({ value: i, label: `A${i}` }))} value={s.n} onChange={(n) => setS({ n })} />}
    >
      <Svg w={520} h={190} testId="formatos" maxH={210}>
        {/* A0 de referencia con los formatos nestidos en su esquina inferior izquierda */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const [fw, fh] = formatoA(i);
          const base = 250;
          /* A5 y A6 son tan pequeños que sus rótulos se pisan: solo se rotulan cuando están elegidos */
          return rect(X0F, 6, fh * (base / 1189), fw * (base / 1189), i === s.n ? MANIM.blue : MANIM.muted, i === s.n ? 0.35 : 0.04, i <= 4 || i === s.n ? `A${i}` : undefined);
        })}
        {/* recuadro del dibujo: margen m arriba, abajo y a la derecha; 20 mm a la izquierda para archivar */}
        <rect x={X0F + 20 * (250 / 1189)} y={6 + m * (250 / 1189)} width={Math.max(0, (h - 20 - m) * (250 / 1189))} height={Math.max(0, (w - 2 * m) * (250 / 1189))} fill="none" stroke={MANIM.yellow} strokeWidth={1.4} />
      </Svg>
      <Readout>
        <Stat color={MANIM.blue} label={`Dimensiones de A${s.n}`}>{f0(w)} × {f0(h)} mm</Stat>
        <Stat color={MANIM.muted} label="Superficie">{f2((w * h) / 1e6)} m²</Stat>
        <Stat color={MANIM.green} label="Hojas A4 que caben">{f0(hojasA4(s.n))}</Stat>
        <Stat color={MANIM.yellow} label="Margen del recuadro">{m} mm (20 a la izquierda)</Stat>
      </Readout>
      <Note>Los formatos de la <b>serie A</b> (UNE-EN ISO 5457) parten del <b>A0</b>, de <b>1 m²</b> y lados 841 × 1189 mm. Cada formato es la <b>mitad</b> del anterior, cortada por su lado mayor, y todos son <b>semejantes</b> porque la relación entre lados es √2 ≈ 1,414. El dibujo se encuadra en un <b>recuadro</b> (amarillo) con margen mínimo, más <b>20 mm a la izquierda</b> para archivar, y lleva el <b>cuadro de rotulación</b> en la esquina inferior derecha. Los planos se <b>pliegan</b> hasta el tamaño <b>A4</b> dejando visible el cuadro de rotulación.</Note>
    </Frame>
  );
}

/* ───────────── 3. Escalas ───────────── */

export function EscalaDt1Explorador({ block }: { block: ToolBlock }) {
  const init = { real: Math.round(num(block.params?.a, 1250, 10, 20000)), disp: Math.round(num(block.params?.b, 400, 50, 800) / 10) * 10 };
  const [s, setS] = useState({ real: Math.max(10, Math.min(20000, init.real)), disp: Math.max(50, Math.min(800, init.disp)) });
  const e = escalaAdecuada(s.real, s.disp);
  const dib = e ? dimensionDibujo(s.real, e[0], e[1]) : NaN;
  const nom = e ? `${e[0]} : ${e[1]}` : "ninguna";
  const dibujoMm = e ? drawingLength(s.real, e[0], e[1]) : null;
  const pxPerMm = 330 / s.disp;
  const objectWidth = dibujoMm ? dibujoMm * pxPerMm : 0;
  const spaceUsed = dibujoMm ? (dibujoMm / s.disp) * 100 : 0;
  return (
    <Frame
      stacked
      hint={block.hint ?? "Elige la mayor escala normalizada con la que el objeto cabe en el espacio del plano."}
      onReset={() => setS(init)}
      controls={
        <>
          <Slider label="Longitud real del objeto" value={s.real} min={10} max={20000} step={10} unit=" mm" color={MANIM.orange} onChange={(real) => setS((v) => ({ ...v, real }))} />
          <Slider label="Espacio disponible en la hoja" value={s.disp} min={50} max={800} step={10} unit=" mm" color={MANIM.blue} onChange={(disp) => setS((v) => ({ ...v, disp }))} />
        </>
      }
    >
      <Svg w={520} h={250} testId="escala" maxH={300}>
        <SheetFrame width={520} height={250} title="PIEZA A · ESCALA" scale={e ? `${e[0]}:${e[1]}` : "—"}>
          <g data-testid="scale-title-block">
            <text x="34" y="35" fontSize="9" fill="#475569">LONGITUD REAL {s.real} mm · ESPACIO ÚTIL {s.disp} mm</text>
          </g>
          {e && dibujoMm ? (
            <g data-testid="scaled-object" data-real-mm={s.real} data-drawing-mm={dibujoMm} data-space-used={`${fmtEs(spaceUsed, 1)}%`}>
              <rect x="70" y="80" width={objectWidth} height="42" fill="none" stroke="#172033" strokeWidth="2.2" />
              <LinearDimension from={[70, 122]} to={[70 + objectWidth, 122]} offset={35} value={s.real} />
              <text data-testid="scale-real-dimension" x={70 + objectWidth / 2} y="190" textAnchor="middle" fontSize="9" fill="#475569">
                La pieza mide {dibujoMm} mm en el papel; la cota sigue indicando {s.real} mm reales.
              </text>
            </g>
          ) : null}
        </SheetFrame>
      </Svg>
      <Readout>
        <Stat color={MANIM.green} label="Escala adecuada (dibujo : real)">{nom}</Stat>
        <Stat color={MANIM.blue} label="Longitud en el dibujo">{e ? `${f1(dib)} mm` : "—"}</Stat>
        <Stat color={MANIM.muted} label="Factor">{e ? fmtEs(e[0] / e[1], e[0] / e[1] < 1 ? 4 : 1) : "—"}</Stat>
      </Readout>
      <Note>La <b>escala</b> es la razón entre una longitud del <b>dibujo</b> y la <b>real</b>: E = dibujo : real. Escala <b>1:1</b> es tamaño natural; <b>2:1, 5:1…</b> son de <b>ampliación</b> y <b>1:2, 1:50…</b> de <b>reducción</b>. Solo se emplean las escalas <b>normalizadas</b> (ISO 5455). La <b>escala gráfica</b> es una regla dibujada sobre el plano: sigue siendo válida si el plano se amplía o reduce al copiarlo. Elegida la escala, las <b>cotas</b> siempre indican la medida <b>real</b>, no la del dibujo.</Note>
    </Frame>
  );
}

/* ───────────── 4. Vistas normalizadas ───────────── */

const PIEZAS = {
  cube: { label: "Cubo", a: 40, b: 40, c1: 40, c2: 0, a2: 40 },
  step: { label: "Pieza escalonada", a: 80, b: 50, c1: 20, c2: 30, a2: 40 },
  narrow: { label: "Resalte estrecho", a: 90, b: 40, c1: 30, c2: 30, a2: 30 },
} as const;
type PiezaId = keyof typeof PIEZAS;

export function VistasDt1Explorador({ block }: { block: ToolBlock }) {
  const init = { shape: "step" as PiezaId };
  const [s, setS] = useState(init);
  const { a, b, c1, c2, a2 } = PIEZAS[s.shape];
  const p = pieza(a, b, c1, c2, a2);
  const escalon = c2 > 0 && a2 < a;
  const views = projectSteppedBlock({ width: a, depth: b, baseHeight: c1, topHeight: c2, stepWidth: a2 });
  const f = Math.min(1.7, 130 / Math.max(a, b, p.altura));
  const frontOrigin = [80, 135] as const;
  const topOrigin = [80, 175] as const;
  const leftOrigin = [290, 135] as const;
  const fx = (x: number) => frontOrigin[0] + x * f;
  const fz = (z: number) => frontOrigin[1] - z * f;
  const lx = (y: number) => leftOrigin[0] + y * f;
  const ty = (y: number) => topOrigin[1] + y * f;
  const proy = (x1: number, y1: number, x2: number, y2: number, k: string) => <line key={k} data-testid="projection-line" x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="0.7" />;
  return (
    <Frame
      stacked
      hint={block.hint ?? "Las tres vistas nacen de la misma pieza: alzado y planta comparten largo; alzado y perfil, altura; planta y perfil, fondo."}
      onReset={() => setS(init)}
      controls={<Choice label="Pieza" items={(Object.keys(PIEZAS) as PiezaId[]).map((k) => ({ value: k, label: PIEZAS[k].label }))} value={s.shape} onChange={(shape) => setS({ shape })} />}
    >
      <Svg w={520} h={330} testId="orthographic-sheet" maxH={370}>
        <SheetFrame width={520} height={330} title="VISTAS ORTOGONALES · MÉTODO EUROPEO" scale="1:1">
          {/* líneas de proyección (continua fina) y recta a 45° entre planta y perfil */}
          {proy(fx(0), fz(0), fx(0), ty(0), "v0")}
          {proy(fx(a), fz(0), fx(a), ty(0), "va")}
          {escalon ? proy(fx(a2), fz(0), fx(a2), ty(0), "va2") : null}
          {proy(fx(escalon ? a2 : a), fz(p.altura), lx(0), fz(p.altura), "hh")}
          {escalon ? proy(fx(a), fz(c1), lx(0), fz(c1), "hc1") : null}
          {proy(fx(a), fz(0), lx(0), fz(0), "h0")}
          {proy(lx(0) - 6, ty(0) - 6, lx(b) + 8, ty(b) + 8, "m45")}
          {proy(fx(a), ty(0), lx(0), ty(0), "t0")}
          {proy(fx(a), ty(b), lx(b), ty(b), "tb")}
          {proy(lx(0), ty(0), lx(0), fz(0), "u0")}
          {proy(lx(b), ty(b), lx(b), fz(0), "ub")}
          <OrthographicShape view={views.front} origin={frontOrigin} factor={f} testId="view-front" />
          <OrthographicShape view={views.top} origin={topOrigin} factor={f} invertY={false} testId="view-top" />
          <OrthographicShape view={views.left} origin={leftOrigin} factor={f} testId="view-left" />
          <text x={fx((escalon ? a2 : a) / 2)} y={fz(p.altura) - 8} textAnchor="middle" fontSize="9" fill="#475569">ALZADO</text>
          <text x={fx(a / 2)} y={ty(b) + 14} textAnchor="middle" fontSize="9" fill="#475569">PLANTA</text>
          <text x={lx(b / 2)} y={fz(p.altura) - 8} textAnchor="middle" fontSize="9" fill="#475569">PERFIL IZQUIERDO</text>
          <text x={lx(b) + 12} y={ty(b) - 4} fontSize="8" fill="#94a3b8">45°</text>
        </SheetFrame>
      </Svg>
      <Readout>
        <Stat color={MANIM.orange} label="Largo (alzado y planta)">{f0(a)} mm</Stat>
        <Stat color={MANIM.blue} label="Altura (alzado y perfil)">{f0(p.altura)} mm</Stat>
        <Stat color={MANIM.green} label="Fondo (planta y perfil)">{f0(b)} mm</Stat>
      </Readout>
      <Note>En el <b>sistema europeo</b> (método del <b>primer diedro</b>) la pieza se proyecta ortogonalmente sobre tres planos perpendiculares: el <b>alzado</b> (vista de frente) es la principal y se elige la que da más información; la <b>planta</b> queda <b>debajo</b> y el <b>perfil izquierdo</b> a la <b>derecha</b> del alzado. Las líneas de proyección (continuas finas) muestran que alzado y planta comparten <b>largo</b> y alzado y perfil, <b>altura</b>; planta y perfil comparten <b>fondo</b>, que se traslada con la recta a <b>45°</b>. Una arista oculta solo se dibuja (fina de trazos) cuando existe y ayuda a definir la pieza.</Note>
    </Frame>
  );
}

/* ───────────── 5. Sistemas de acotación ───────────── */

type SistemaCota = "cadena" | "paralelo" | "superpuestas";

export function AcotacionSistemasDt1Explorador({ block }: { block: ToolBlock }) {
  const init = { sis: "cadena" as SistemaCota, n: Math.round(num(block.params?.a, 4, 3, 6)), t: 10 };
  const [s, setS] = useState(init);
  const tol = toleranciaPosicion(s.sis === "cadena" ? "cadena" : "paralelo", s.n - 1, s.t / 100);
  const sp = 70;
  const x0 = 80;
  const yPlaca = 55;
  /** Las líneas auxiliares de cota prolongan los ejes de los agujeros: nacen justo debajo de la circunferencia. */
  const yAux = yPlaca + 36;
  const ySup = yPlaca + 50 + 40;
  const tolTxt = `±${fmtEs(s.t / 100, 2)}`;
  return (
    <Frame
      stacked
      hint={block.hint ?? "Acotar en serie acumula las tolerancias; acotar desde un elemento común (en paralelo o con cotas superpuestas) no."}
      onReset={() => setS(init)}
      controls={
        <>
          <Choice label="Sistema de acotación" items={[{ value: "cadena", label: "En serie (cadena)" }, { value: "paralelo", label: "En paralelo" }, { value: "superpuestas", label: "Cotas superpuestas" }]} value={s.sis} onChange={(sis) => setS((v) => ({ ...v, sis }))} />
          <Choice label="Número de agujeros" items={[3, 4, 5, 6].map((n) => ({ value: n, label: String(n) }))} value={s.n} onChange={(n) => setS((v) => ({ ...v, n }))} />
          <Choice label="Tolerancia de cada cota" items={[5, 10, 20].map((t) => ({ value: t, label: `±${fmtEs(t / 100, 2)} mm` }))} value={s.t} onChange={(t) => setS((v) => ({ ...v, t }))} />
        </>
      }
    >
      <Svg w={520} h={270} testId="dimensioning-sheet" maxH={310}>
        <SheetFrame width={520} height={270} title="PLACA PERFORADA" scale="1:1">
          <rect x={x0 - 28} y={yPlaca} width={(s.n - 1) * sp + 56} height="50" fill="none" stroke="#172033" strokeWidth="2.2" />
          {Array.from({ length: s.n }, (_, i) => (
            <g key={i}>
              <circle cx={x0 + i * sp} cy={yPlaca + 25} r="9" fill="none" stroke="#172033" strokeWidth="2.2" />
              <line x1={x0 + i * sp - 14} y1={yPlaca + 25} x2={x0 + i * sp + 14} y2={yPlaca + 25} stroke="#64748b" strokeWidth="0.8" strokeDasharray="7 2 1 2" />
              <line x1={x0 + i * sp} y1={yPlaca + 11} x2={x0 + i * sp} y2={yPlaca + 39} stroke="#64748b" strokeWidth="0.8" strokeDasharray="7 2 1 2" />
            </g>
          ))}
          {s.sis === "cadena"
            ? Array.from({ length: s.n - 1 }, (_, i) => (
                <LinearDimension key={`chain-${i}`} from={[x0 + i * sp, yAux]} to={[x0 + (i + 1) * sp, yAux]} offset={54} value={15} tolerance={tolTxt} />
              ))
            : s.sis === "paralelo"
              ? Array.from({ length: s.n - 1 }, (_, i) => (
                  <LinearDimension key={`parallel-${i}`} from={[x0, yAux]} to={[x0 + (i + 1) * sp, yAux]} offset={48 + i * 20} value={(i + 1) * 15} tolerance={tolTxt} />
                ))
              : (
                  <g data-testid="superimposed-dimensions">
                    {/* una sola línea de cota: indicación de origen (círculo) y una flecha en cada agujero; cifras junto a la flecha, alineadas con su auxiliar */}
                    <line x1={x0} y1={ySup} x2={x0 + (s.n - 1) * sp} y2={ySup} stroke="#475569" strokeWidth="1" />
                    <circle cx={x0} cy={ySup} r="3" fill="none" stroke="#172033" strokeWidth="1" />
                    {Array.from({ length: s.n }, (_, i) => {
                      const x = x0 + i * sp;
                      return (
                        <g key={`sup-${i}`}>
                          <line data-testid="dimension-extension" x1={x} y1={yAux + 2} x2={x} y2={ySup + 4} stroke="#475569" strokeWidth="1" />
                          {i > 0 ? <polygon data-testid="dimension-arrow" points={`${x},${ySup} ${x - 7},${ySup - 3} ${x - 7},${ySup + 3}`} fill="#172033" /> : null}
                          <text x={x - 4} y={ySup + 8} transform={`rotate(-90 ${x - 4} ${ySup + 8})`} textAnchor="end" fontSize="10" fill="#172033">{i * 15}{i > 0 ? ` ${tolTxt}` : ""}</text>
                        </g>
                      );
                    })}
                  </g>
                )}
          <text x={x0 - 20} y={yPlaca - 10} fill="#475569" fontSize="9">{s.sis === "cadena" ? "CADA AGUJERO SE SITÚA RESPECTO DEL ANTERIOR" : "ORIGEN: EJE DEL PRIMER AGUJERO"}</text>
        </SheetFrame>
      </Svg>
      <Readout>
        <Stat color={MANIM.red} label="Tolerancia de posición del último agujero respecto del primero">± {fmtEs(tol, 2)} mm</Stat>
        <Stat color={MANIM.muted} label="Cotas de posición">{s.n - 1}</Stat>
      </Readout>
      <Note>En la <b>acotación en serie</b> cada agujero se sitúa respecto del anterior y los <b>errores se acumulan</b>: el último puede desviarse (n − 1)·t; solo se usa cuando esa acumulación no afecta a la función de la pieza. La <b>acotación a partir de un elemento común</b> refiere todas las cotas al mismo origen, y el error de cada agujero no depende de los demás. Puede hacerse <b>en paralelo</b> (líneas de cota paralelas, bien separadas) o con <b>cotas superpuestas</b>: una sola línea de cota con la <b>indicación de origen</b> (un pequeño círculo), una flecha en cada elemento y la cifra junto a ella. Las cifras se escriben encima de la línea de cota, sin que la cruce ninguna línea, y se leen desde abajo o desde la derecha.</Note>
    </Frame>
  );
}

/* ───────────── 6. Simbología ───────────── */

type Simbolo = { nombre: string; desc: string; dibujo: (c: string) => ReactNode };
const SIMB: Record<string, Simbolo[]> = {
  electrico: [
    { nombre: "Resistencia", desc: "Componente que se opone al paso de la corriente (UNE-EN 60617).", dibujo: (c) => (<><line x1={10} y1={30} x2={30} y2={30} stroke={c} strokeWidth={2.5} /><rect x={30} y={20} width={40} height={20} fill="none" stroke={c} strokeWidth={2.5} /><line x1={70} y1={30} x2={90} y2={30} stroke={c} strokeWidth={2.5} /></>) },
    { nombre: "Lámpara", desc: "Receptor luminoso: círculo con dos diagonales.", dibujo: (c) => (<><circle cx={50} cy={30} r={16} fill="none" stroke={c} strokeWidth={2.5} /><line x1={39} y1={19} x2={61} y2={41} stroke={c} strokeWidth={2.5} /><line x1={61} y1={19} x2={39} y2={41} stroke={c} strokeWidth={2.5} /><line x1={10} y1={30} x2={34} y2={30} stroke={c} strokeWidth={2.5} /><line x1={66} y1={30} x2={90} y2={30} stroke={c} strokeWidth={2.5} /></>) },
    { nombre: "Interruptor", desc: "Abre o cierra el circuito; abierto, la cuchilla queda inclinada.", dibujo: (c) => (<><line x1={10} y1={40} x2={35} y2={40} stroke={c} strokeWidth={2.5} /><line x1={35} y1={40} x2={62} y2={18} stroke={c} strokeWidth={2.5} /><circle cx={35} cy={40} r={3} fill={c} /><circle cx={68} cy={40} r={3} fill={c} /><line x1={68} y1={40} x2={90} y2={40} stroke={c} strokeWidth={2.5} /></>) },
    { nombre: "Pila", desc: "Fuente de tensión continua: línea larga (+) y corta (−).", dibujo: (c) => (<><line x1={10} y1={30} x2={42} y2={30} stroke={c} strokeWidth={2.5} /><line x1={42} y1={14} x2={42} y2={46} stroke={c} strokeWidth={2.5} /><line x1={52} y1={22} x2={52} y2={38} stroke={c} strokeWidth={4.5} /><line x1={52} y1={30} x2={90} y2={30} stroke={c} strokeWidth={2.5} /></>) },
  ],
  arquitectonico: [
    { nombre: "Puerta", desc: "Hueco en el muro con la hoja y el arco que indica su apertura.", dibujo: (c) => (<><line x1={10} y1={50} x2={30} y2={50} stroke={c} strokeWidth={3.5} /><line x1={70} y1={50} x2={90} y2={50} stroke={c} strokeWidth={3.5} /><line x1={30} y1={50} x2={30} y2={14} stroke={c} strokeWidth={2.5} /><path d="M 30 14 A 36 36 0 0 1 66 50" fill="none" stroke={c} strokeWidth={1.2} /></>) },
    { nombre: "Ventana", desc: "Hueco con tres líneas finas que representan el vidrio.", dibujo: (c) => (<><line x1={10} y1={24} x2={30} y2={24} stroke={c} strokeWidth={3.5} /><line x1={70} y1={24} x2={90} y2={24} stroke={c} strokeWidth={3.5} /><line x1={10} y1={36} x2={30} y2={36} stroke={c} strokeWidth={3.5} /><line x1={70} y1={36} x2={90} y2={36} stroke={c} strokeWidth={3.5} /><line x1={30} y1={24} x2={70} y2={24} stroke={c} strokeWidth={1.5} /><line x1={30} y1={30} x2={70} y2={30} stroke={c} strokeWidth={1.5} /><line x1={30} y1={36} x2={70} y2={36} stroke={c} strokeWidth={1.5} /></>) },
    { nombre: "Muro", desc: "Dos líneas gruesas paralelas con el rayado del material.", dibujo: (c) => (<><line x1={10} y1={22} x2={90} y2={22} stroke={c} strokeWidth={3.5} /><line x1={10} y1={40} x2={90} y2={40} stroke={c} strokeWidth={3.5} />{[14, 26, 38, 50, 62, 74].map((x) => (<line key={x} x1={x} y1={40} x2={x + 10} y2={22} stroke={c} strokeWidth={1.2} />))}</>) },
    { nombre: "Escalera", desc: "Huellas paralelas y línea de huella con flecha: empieza en un círculo en el primer peldaño y apunta hacia donde se sube.", dibujo: (c) => (<>{[22, 34, 46, 58, 70].map((x) => (<line key={x} x1={x} y1={14} x2={x} y2={46} stroke={c} strokeWidth={1.2} />))}<rect x={10} y={14} width={72} height={32} fill="none" stroke={c} strokeWidth={2.5} /><circle cx={16} cy={30} r={2.5} fill="none" stroke={c} strokeWidth={1.2} /><line x1={18.5} y1={30} x2={72} y2={30} stroke={c} strokeWidth={1.2} /><polygon points="78,30 70,26.5 70,33.5" fill={c} /></>) },
  ],
  mecanico: [
    { nombre: "Eje de simetría", desc: "Línea fina de trazo y punto que pasa por el centro.", dibujo: (c) => (<><rect x={26} y={14} width={48} height={32} fill="none" stroke={c} strokeWidth={2.5} /><line x1={50} y1={6} x2={50} y2={54} stroke={MANIM.yellow} strokeWidth={1.5} strokeDasharray="10 3 2 3" /></>) },
    { nombre: "Agujero pasante", desc: "Circunferencia con ejes cruzados y cota Ø.", dibujo: (c) => (<><circle cx={50} cy={30} r={14} fill="none" stroke={c} strokeWidth={2.5} /><line x1={28} y1={30} x2={72} y2={30} stroke={MANIM.yellow} strokeWidth={1.5} strokeDasharray="10 3 2 3" /><line x1={50} y1={8} x2={50} y2={52} stroke={MANIM.yellow} strokeWidth={1.5} strokeDasharray="10 3 2 3" /></>) },
    { nombre: "Agujero roscado (de frente)", desc: "La circunferencia gruesa es el diámetro del agujero (cresta de la rosca) y la fina de tres cuartos, mayor, el fondo de la rosca. En un tornillo es al revés: la gruesa es la exterior y la fina, interior.", dibujo: (c) => (<><circle cx={50} cy={30} r={12} fill="none" stroke={c} strokeWidth={2.5} /><path d="M 50 14 A 16 16 0 1 0 66 30" fill="none" stroke={c} strokeWidth={1.2} /><line x1={30} y1={30} x2={70} y2={30} stroke={MANIM.yellow} strokeWidth={1.2} strokeDasharray="8 2 1.5 2" /><line x1={50} y1={10} x2={50} y2={50} stroke={MANIM.yellow} strokeWidth={1.2} strokeDasharray="8 2 1.5 2" /></>) },
    { nombre: "Plano de corte", desc: "Línea fina de trazos y puntos, gruesa en los extremos (tipo H). Las flechas indican el sentido de observación y la letra da nombre al corte (A-A).", dibujo: (c) => (<><line x1={20} y1={34} x2={80} y2={34} stroke={c} strokeWidth={1.2} strokeDasharray="10 2.5 1.5 2.5" /><line x1={8} y1={34} x2={20} y2={34} stroke={c} strokeWidth={3.5} /><line x1={80} y1={34} x2={92} y2={34} stroke={c} strokeWidth={3.5} /><line x1={14} y1={34} x2={14} y2={18} stroke={c} strokeWidth={1.2} /><polygon points="14,12 10.5,20 17.5,20" fill={c} /><line x1={86} y1={34} x2={86} y2={18} stroke={c} strokeWidth={1.2} /><polygon points="86,12 82.5,20 89.5,20" fill={c} /><text x={22} y={20} fontSize={9} fontWeight={700} fill={c}>A</text><text x={72} y={20} fontSize={9} fontWeight={700} fill={c}>A</text></>) },
  ],
};
const CATS = [
  { value: "electrico", label: "Eléctricos y electrónicos" },
  { value: "arquitectonico", label: "Arquitectónicos" },
  { value: "mecanico", label: "Mecánicos" },
];

export function SimbolosDt1Explorador({ block }: { block: ToolBlock }) {
  const idx = Math.round(num(block.params?.n, 0, 0, CATS.length - 1));
  const init = { c: CATS[idx]!.value, i: 0 };
  const [s, setS] = useState(init);
  const lista = SIMB[s.c]!;
  const sel = lista[Math.min(s.i, lista.length - 1)]!;
  return (
    <Frame
      stacked
      hint={block.hint ?? "La simbología normalizada representa elementos con signos que todos los técnicos reconocen, sin dibujarlos tal como son."}
      onReset={() => setS(init)}
      controls={
        <>
          <Choice label="Tipo de simbología" items={CATS} value={s.c} onChange={(c) => setS({ c, i: 0 })} />
          <Choice label="Símbolo" items={lista.map((x, i) => ({ value: i, label: x.nombre }))} value={Math.min(s.i, lista.length - 1)} onChange={(i) => setS((v) => ({ ...v, i }))} />
        </>
      }
    >
      <Svg w={520} h={150} testId="simbolos" maxH={170}>
        <g transform="translate(160 15) scale(2.0)">{sel.dibujo(MANIM.ink)}</g>
      </Svg>
      <Readout>
        <Stat color={MANIM.green} label="Símbolo">{sel.nombre}</Stat>
      </Readout>
      <Note><b>{sel.nombre}.</b> {sel.desc} La <b>simbología</b> sustituye el dibujo real de un elemento por un <b>signo convencional normalizado</b> (UNE-EN 60617 para esquemas eléctricos, UNE-EN ISO 7519 y similares para la construcción, ISO 128 y 6410 para roscas y cortes). Así se ahorra tiempo, se evitan errores y el plano se entiende en cualquier país. A cada símbolo se le suma la <b>leyenda</b> y, en planos de construcción, su tamaño real según la <b>escala</b>.</Note>
    </Frame>
  );
}
