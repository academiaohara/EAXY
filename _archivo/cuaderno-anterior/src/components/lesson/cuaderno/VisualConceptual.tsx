"use client";

import { MathRenderer } from "@/components/lesson/MathRenderer";
import { MANIM } from "@/components/lesson/anim/palette";
import type {
  AnguloVisual,
  BalanzaDigitalVisual,
  BalanzaPlatosVisual,
  BarraProporcionVisual,
  ConceptualVisualSpec,
  MaquinaFuncionVisual,
  PlanoCoordenadasVisual,
  PlatoBalanza,
  RectaSaltosVisual,
  TonoVisual,
  UrnaProbabilidadVisual,
} from "@/lib/lesson/cuaderno/visuales";

const TONO_COLOR: Record<TonoVisual, string> = {
  blue: MANIM.blue,
  green: MANIM.green,
  orange: MANIM.orange,
  red: MANIM.red,
  purple: MANIM.purple,
  muted: MANIM.muted,
};

function fmtSigned(n: number): string {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

function fmtNum(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}

/* ───────────── 1. Báscula digital (estilo Brilliant: Solving Equations) ───────────── */

function BalanzaDigitalSvg({ spec }: { spec: BalanzaDigitalVisual }) {
  const letra = spec.letra ?? "x";
  const count = Math.max(0, Math.min(8, Math.round(spec.incognitas)));
  const cols = count <= 2 ? Math.max(1, count) : count <= 4 ? 2 : count <= 6 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  const r = 19;
  const dx = 41;
  const dy = 40;
  const hasConst = spec.constante !== undefined && spec.constante !== 0;
  const groupW = cols * dx;
  const totalW = groupW + (hasConst ? 54 : 0);
  const startX = 180 - totalW / 2 + r;
  const trayY = 114;

  return (
    <svg
      viewBox="0 0 360 198"
      className="mx-auto block h-auto w-full max-w-[285px] select-none"
      role="img"
      aria-label={`Báscula digital con ${count} fichas ${letra}${hasConst ? ` y pesa ${spec.constante}` : ""}, marca ${spec.pantalla}`}
      data-testid="visual-balanza-digital"
    >
      {/* Fichas incógnita (círculos azules estilo Brilliant) */}
      {Array.from({ length: count }, (_, idx) => {
        const col = idx % cols;
        const rowFromBottom = Math.floor(idx / cols);
        const cx = startX + col * dx;
        const cy = trayY - r - 2 - rowFromBottom * dy;
        return (
          <g key={idx}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#6384ff"
              stroke="#3451d1"
              strokeWidth={2.4}
            />
            <path
              d={`M ${cx - 10} ${cy - 8} A 13 13 0 0 1 ${cx + 6} ${cy - 11}`}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.45}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <text
              x={cx}
              y={cy + 6}
              textAnchor="middle"
              fontSize={17}
              fontWeight={800}
              fill="#0f172a"
            >
              {letra}
            </text>
          </g>
        );
      })}

      {/* Pesa numérica trapezoidal */}
      {hasConst ? (
        <g opacity={spec.retirarConstante ? 0.28 : 1}>
          {(() => {
            const wx = startX + groupW + 14;
            const wy = trayY - 2;
            return (
              <>
                <path
                  d={`M ${wx - 11} ${wy - 34} V ${wy - 41} H ${wx + 11} V ${wy - 34}`}
                  fill="none"
                  stroke="#64748b"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${wx - 22} ${wy} L ${wx - 15} ${wy - 34} H ${wx + 15} L ${wx + 22} ${wy} Z`}
                  fill="#cbd5e1"
                  stroke="#64748b"
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                  strokeDasharray={spec.retirarConstante ? "5 4" : undefined}
                />
                <text
                  x={wx}
                  y={wy - 10}
                  textAnchor="middle"
                  fontSize={16}
                  fontWeight={800}
                  fill="#1e293b"
                >
                  {fmtNum(spec.constante!)}
                </text>
              </>
            );
          })()}
        </g>
      ) : null}

      {/* Plataforma superior */}
      <rect x={68} y={trayY} width={224} height={11} rx={3} fill="#cbd5e1" stroke="#94a3b8" strokeWidth={1.5} />
      <rect x={92} y={trayY} width={22} height={11} fill="#e2e8f0" />
      <rect x={110} y={trayY + 11} width={140} height={8} fill="#334155" />

      {/* Cuerpo de la báscula */}
      <path
        d="M 88 133 H 272 L 284 184 Q 285 190 278 190 H 82 Q 75 190 76 184 Z"
        fill="#3f434a"
        stroke="#1e293b"
        strokeWidth={2}
      />
      {/* Bisel blanco interior */}
      <path
        d="M 101 141 H 259 L 266 177 H 94 Z"
        fill="#f8fafc"
      />
      {/* Pantalla LCD */}
      <rect x={122} y={146} width={116} height={26} rx={4} fill="#cbd5e1" />
      <text
        x={180}
        y={165}
        textAnchor="middle"
        fontSize={19}
        fontWeight={800}
        fill="#0f172a"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {spec.pantalla}
      </text>
      {/* Botón decorativo inferior */}
      <rect x={98} y={181} width={30} height={7} rx={2} fill="#26292e" />

      {rows > 2 ? null : null}
    </svg>
  );
}

/* ───────────── 2. Balanza de dos platos (ecuaciones con x en ambos lados) ───────────── */

function PlatoItems({ cx, trayY, plato }: { cx: number; trayY: number; plato: PlatoBalanza }) {
  const count = Math.max(0, Math.min(6, Math.round(plato.incognitas ?? 0)));
  const letra = plato.letra ?? "x";
  const hasConst = plato.constante !== undefined && plato.constante !== 0;
  const cols = count <= 2 ? Math.max(1, count) : count <= 4 ? 2 : 3;
  const r = 14;
  const dx = 31;
  const dy = 30;
  const groupW = count > 0 ? cols * dx : 0;
  const totalW = groupW + (hasConst ? 42 : 0);
  const startX = cx - totalW / 2 + r;

  return (
    <g>
      {Array.from({ length: count }, (_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = startX + col * dx;
        const y = trayY - r - 2 - row * dy;
        return (
          <g key={idx}>
            <circle cx={x} cy={y} r={r} fill="#6384ff" stroke="#3451d1" strokeWidth={2} />
            <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
              {letra}
            </text>
          </g>
        );
      })}
      {hasConst ? (
        <g>
          {(() => {
            const wx = count > 0 ? startX + groupW + 10 : cx;
            return (
              <>
                <rect
                  x={wx - 17}
                  y={trayY - 28}
                  width={34}
                  height={26}
                  rx={5}
                  fill="#cbd5e1"
                  stroke="#64748b"
                  strokeWidth={2}
                />
                <text x={wx} y={trayY - 10} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e293b">
                  {fmtNum(plato.constante!)}
                </text>
              </>
            );
          })()}
        </g>
      ) : null}
    </g>
  );
}

function BalanzaPlatosSvg({ spec }: { spec: BalanzaPlatosVisual }) {
  const trayY = 104;
  return (
    <svg
      viewBox="0 0 420 176"
      className="mx-auto block h-auto w-full max-w-[380px] select-none"
      role="img"
      aria-label="Balanza de dos platos en equilibrio"
      data-testid="visual-balanza-platos"
    >
      {/* Pedestal y brazo en equilibrio */}
      <polygon points="210,118 182,162 238,162" fill="#475569" stroke="#1e293b" strokeWidth={2} />
      <rect x={162} y={160} width={96} height={9} rx={4} fill="#334155" />
      <line x1={96} y1={118} x2={324} y2={118} stroke="#1e293b" strokeWidth={5} strokeLinecap="round" />
      <circle cx={210} cy={118} r={6} fill="#f8fafc" stroke="#1e293b" strokeWidth={2.5} />

      {/* Platos izquierdo y derecho */}
      <line x1={96} y1={106} x2={96} y2={118} stroke="#475569" strokeWidth={3} />
      <rect x={36} y={trayY} width={120} height={8} rx={4} fill="#cbd5e1" stroke="#64748b" strokeWidth={1.8} />
      <PlatoItems cx={96} trayY={trayY} plato={spec.izquierda} />

      <line x1={324} y1={106} x2={324} y2={118} stroke="#475569" strokeWidth={3} />
      <rect x={264} y={trayY} width={120} height={8} rx={4} fill="#cbd5e1" stroke="#64748b" strokeWidth={1.8} />
      <PlatoItems cx={324} trayY={trayY} plato={spec.derecha} />

      {/* Signo igual en el fulcro */}
      <text x={210} y={96} textAnchor="middle" fontSize={20} fontWeight={800} fill={MANIM.blue}>=</text>
    </svg>
  );
}

/* ───────────── 3. Recta numérica con saltos (Enteros, negativos y distancias) ───────────── */

function RectaSaltosSvg({ spec }: { spec: RectaSaltosVisual }) {
  const { min, max, inicio, saltos, ocultarFinal = false } = spec;
  const span = Math.max(1, max - min);
  const x0 = 32;
  const x1 = 448;
  const y = 112;
  const sx = (v: number) => x0 + ((v - min) / span) * (x1 - x0);
  const stepTick = span > 16 ? 2 : 1;

  const arcos = saltos.reduce<
    { from: number; to: number; delta: number; etiqueta?: string; tono?: TonoVisual }[]
  >((acc, s) => {
    const from = acc.length === 0 ? inicio : acc[acc.length - 1]!.to;
    return [...acc, { from, to: from + s.delta, ...s }];
  }, []);
  const fin = arcos.length === 0 ? inicio : arcos[arcos.length - 1]!.to;

  return (
    <svg
      viewBox="0 0 480 156"
      className="mx-auto block h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label={`Recta numérica desde ${inicio} con saltos ${saltos.map((s) => fmtSigned(s.delta)).join(", ")}`}
      data-testid="visual-recta-saltos"
    >
      {/* Eje */}
      <line x1={18} y1={y} x2={462} y2={y} stroke={MANIM.ink} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points="26,106 18,112 26,118" fill="none" stroke={MANIM.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="454,106 462,112 454,118" fill="none" stroke={MANIM.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

      {/* Marcas y números */}
      {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((v) => {
        const x = sx(v);
        const esCero = v === 0;
        const mostrarNum = esCero || (v - min) % stepTick === 0;
        const esconderPorPregunta = ocultarFinal && v === fin;
        return (
          <g key={v}>
            <line
              x1={x}
              y1={y - (esCero ? 10 : 6)}
              x2={x}
              y2={y + (esCero ? 10 : 6)}
              stroke={esCero ? MANIM.ink : MANIM.muted}
              strokeWidth={esCero ? 3 : 1.8}
            />
            {mostrarNum && !esconderPorPregunta ? (
              <text
                x={x}
                y={y + 28}
                textAnchor="middle"
                fontSize={esCero ? 15 : 13}
                fontWeight={esCero ? 800 : 600}
                fill={esCero ? MANIM.ink : MANIM.muted}
              >
                {fmtNum(v)}
              </text>
            ) : null}
          </g>
        );
      })}

      {/* Arcos de salto */}
      {arcos.map((arco, idx) => {
        const xA = sx(arco.from);
        const xB = sx(arco.to);
        const mid = (xA + xB) / 2;
        const altura = Math.min(72, Math.max(36, Math.abs(xB - xA) * 0.36));
        const c = TONO_COLOR[arco.tono ?? (arco.delta >= 0 ? "green" : "orange")];
        const dir = arco.delta >= 0 ? 1 : -1;
        return (
          <g key={idx}>
            <path
              d={`M ${xA} ${y - 8} Q ${mid} ${y - 8 - altura} ${xB} ${y - 10}`}
              fill="none"
              stroke={c}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            {/* Punta de flecha */}
            <polygon
              points={`${xB},${y - 8} ${xB - dir * 9},${y - 16} ${xB - dir * 2},${y - 21}`}
              fill={c}
            />
            <rect
              x={mid - 22}
              y={y - 18 - altura * 0.62 - 14}
              width={44}
              height={22}
              rx={11}
              fill={c}
            />
            <text
              x={mid}
              y={y - 18 - altura * 0.62 + 2}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill="#ffffff"
            >
              {arco.etiqueta ?? fmtSigned(arco.delta)}
            </text>
          </g>
        );
      })}

      {/* Punto inicial */}
      <circle cx={sx(inicio)} cy={y} r={7.5} fill={MANIM.blue} stroke="#ffffff" strokeWidth={2.5} />

      {/* Punto final (o `?`) */}
      {ocultarFinal ? (
        <g>
          <circle cx={sx(fin)} cy={y} r={11} fill="#fef3c7" stroke={MANIM.orange} strokeWidth={2.5} />
          <text x={sx(fin)} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={900} fill={MANIM.orange}>
            ?
          </text>
        </g>
      ) : (
        <circle cx={sx(fin)} cy={y} r={8} fill={MANIM.green} stroke="#ffffff" strokeWidth={2.5} />
      )}
    </svg>
  );
}

/* ───────────── 4. Modelo de barras proporcionales (Porcentajes, repartos, proporcionalidad) ───────────── */

function BarraProporcionView({ spec }: { spec: BarraProporcionVisual }) {
  const suma = spec.partes.reduce((acc, p) => acc + Math.max(0.1, p.peso), 0);
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-1.5" data-testid="visual-barra-proporcion">
      <div className="flex flex-col items-center">
        <span className="text-sm font-bold text-[#1b2433]">
          <MathRenderer text={spec.total} />
        </span>
        <div className="mt-1 h-2.5 w-full rounded-t-md border-x-2 border-t-2 border-[#64748b]/60" />
      </div>
      <div className="flex h-14 w-full overflow-hidden rounded-xl border-2 border-[#1b2433] bg-white shadow-xs">
        {spec.partes.map((parte, idx) => {
          const pct = (Math.max(0.1, parte.peso) / suma) * 100;
          const c = TONO_COLOR[parte.tono ?? "blue"];
          return (
            <div
              key={idx}
              style={{
                width: `${pct}%`,
                backgroundColor: `color-mix(in srgb, ${c} 18%, #ffffff)`,
                borderLeft: idx > 0 ? "2px solid #1b2433" : undefined,
              }}
              className="flex flex-col items-center justify-center px-2 text-center leading-tight"
            >
              <span className="text-sm font-extrabold" style={{ color: c }}>
                <MathRenderer text={parte.etiqueta} />
              </span>
              {parte.subtitulo ? (
                <span className="text-[11px] font-semibold text-[#526077]">
                  <MathRenderer text={parte.subtitulo} />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── 5. Máquina de función (Álgebra, funciones, reglas) ───────────── */

function MaquinaFuncionView({ spec }: { spec: MaquinaFuncionVisual }) {
  return (
    <div
      className="mx-auto flex flex-wrap items-center justify-center gap-3 py-2"
      data-testid="visual-maquina-funcion"
    >
      <div className="rounded-xl border-2 border-[#1d5bbf] bg-[#1d5bbf]/10 px-4 py-2 text-lg font-bold text-[#1d5bbf]">
        <MathRenderer text={spec.entrada} />
      </div>
      <span aria-hidden className="text-xl font-black text-[#64748b]">→</span>
      <div className="rounded-2xl border-2 border-[#1b2433] bg-white px-5 py-3 shadow-[0_3px_0_#cbd5e1]">
        <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#526077]">
          Regla
        </p>
        <div className="mt-0.5 text-center text-xl font-bold text-[#1b2433]">
          <MathRenderer text={spec.regla} />
        </div>
      </div>
      <span aria-hidden className="text-xl font-black text-[#64748b]">→</span>
      <div className="rounded-xl border-2 border-dashed border-[#167a3f] bg-[#167a3f]/10 px-4 py-2 text-lg font-bold text-[#167a3f]">
        <MathRenderer text={spec.salida} />
      </div>
    </div>
  );
}

/* ───────────── 6. Plano cartesiano (Coordenadas y Funciones) ───────────── */

function PlanoCoordenadasSvg({ spec }: { spec: PlanoCoordenadasVisual }) {
  const minX = spec.minX ?? -4;
  const maxX = spec.maxX ?? 4;
  const minY = spec.minY ?? -4;
  const maxY = spec.maxY ?? 4;
  const padL = 30;
  const padR = 24;
  const padT = 20;
  const padB = 26;
  const W = 260;
  const H = 220;
  const sx = (x: number) => padL + ((x - minX) / Math.max(1, maxX - minX)) * (W - padL - padR);
  const sy = (y: number) => H - padB - ((y - minY) / Math.max(1, maxY - minY)) * (H - padT - padB);

  const axisY = minY <= 0 && maxY >= 0 ? sy(0) : H - padB;
  const axisX = minX <= 0 && maxX >= 0 ? sx(0) : padL;

  const xs = Array.from({ length: maxX - minX + 1 }, (_, i) => minX + i);
  const ys = Array.from({ length: maxY - minY + 1 }, (_, i) => minY + i);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mx-auto block h-auto w-full max-w-[255px] select-none"
      role="img"
      aria-label="Plano de coordenadas cartesianas"
      data-testid="visual-plano-coordenadas"
    >
      {/* Cuadrícula */}
      {xs.map((x) => (
        <line
          key={`gx-${x}`}
          x1={sx(x)}
          y1={padT}
          x2={sx(x)}
          y2={H - padB}
          stroke="#cbd5e1"
          strokeWidth={x === 0 ? 0 : 1}
        />
      ))}
      {ys.map((y) => (
        <line
          key={`gy-${y}`}
          x1={padL}
          y1={sy(y)}
          x2={W - padR}
          y2={sy(y)}
          stroke="#cbd5e1"
          strokeWidth={y === 0 ? 0 : 1}
        />
      ))}

      {/* Ejes X e Y */}
      <line x1={padL - 6} y1={axisY} x2={W - padR + 8} y2={axisY} stroke={MANIM.ink} strokeWidth={2.2} />
      <line x1={axisX} y1={H - padB + 6} x2={axisX} y2={padT - 8} stroke={MANIM.ink} strokeWidth={2.2} />
      <text x={W - padR + 12} y={axisY + 4} fontSize={12} fontWeight={800} fill={MANIM.ink}>X</text>
      <text x={axisX + 7} y={padT - 5} fontSize={12} fontWeight={800} fill={MANIM.ink}>Y</text>

      {/* Números en los ejes */}
      {xs.map((x) =>
        x === 0 ? null : (
          <text
            key={`tx-${x}`}
            x={sx(x)}
            y={axisY + 14}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={MANIM.muted}
          >
            {fmtNum(x)}
          </text>
        ),
      )}
      {ys.map((y) =>
        y === 0 ? null : (
          <text
            key={`ty-${y}`}
            x={axisX - 7}
            y={sy(y) + 3.5}
            textAnchor="end"
            fontSize={10}
            fontWeight={600}
            fill={MANIM.muted}
          >
            {fmtNum(y)}
          </text>
        ),
      )}

      {/* Recta opcional */}
      {spec.recta ? (() => {
        const { m, n, tono = "blue" } = spec.recta;
        const yA = m * minX + n;
        const yB = m * maxX + n;
        return (
          <line
            x1={sx(minX)}
            y1={sy(Math.max(minY, Math.min(maxY, yA)))}
            x2={sx(maxX)}
            y2={sy(Math.max(minY, Math.min(maxY, yB)))}
            stroke={TONO_COLOR[tono]}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        );
      })() : null}

      {/* Puntos y guías discontinuas */}
      {spec.puntos.map((pt, idx) => {
        const px = sx(pt.x);
        const py = sy(pt.y);
        const c = TONO_COLOR[pt.tono ?? (pt.interrogacion ? "orange" : "blue")];
        return (
          <g key={idx}>
            {spec.guias ? (
              <>
                <line x1={px} y1={py} x2={px} y2={axisY} stroke={c} strokeWidth={1.6} strokeDasharray="4 3" />
                <line x1={px} y1={py} x2={axisX} y2={py} stroke={c} strokeWidth={1.6} strokeDasharray="4 3" />
              </>
            ) : null}
            <circle cx={px} cy={py} r={pt.interrogacion ? 8 : 6} fill={c} stroke="#ffffff" strokeWidth={2} />
            {pt.interrogacion ? (
              <text x={px} y={py + 4} textAnchor="middle" fontSize={11} fontWeight={900} fill="#ffffff">?</text>
            ) : null}
            {pt.etiqueta ? (
              <text
                x={px + (pt.x >= maxX - 1 ? -10 : 10)}
                y={py - 9}
                textAnchor={pt.x >= maxX - 1 ? "end" : "start"}
                fontSize={12}
                fontWeight={800}
                fill={c}
              >
                {pt.etiqueta}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────── 7. Ángulos y Triángulos (Geometría) ───────────── */

function AnguloVisualSvg({ spec }: { spec: AnguloVisual }) {
  if (spec.modo === "triangulo") {
    const [eA = "?", eB = "?", eC = "?"] = spec.etiquetas;
    const colOf = (e: string) => (e.includes("?") ? MANIM.orange : MANIM.blue);
    return (
      <svg
        viewBox="0 0 320 175"
        className="mx-auto block h-auto w-full max-w-[295px] select-none"
        role="img"
        aria-label={`Triángulo con ángulos ${spec.etiquetas.join(", ")}`}
        data-testid="visual-angulo"
      >
        <polygon
          points="155,22 48,150 272,150"
          fill="#6384ff"
          fillOpacity={0.07}
          stroke={MANIM.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        {/* Arcos de los tres ángulos */}
        <path d="M 136 45 A 30 30 0 0 0 175 44" fill="none" stroke={colOf(eA)} strokeWidth={2.8} />
        <path d="M 80 150 A 32 32 0 0 0 68 126" fill="none" stroke={colOf(eB)} strokeWidth={2.8} />
        <path d="M 240 150 A 32 32 0 0 1 251 127" fill="none" stroke={colOf(eC)} strokeWidth={2.8} />

        <text x={155} y={66} textAnchor="middle" fontSize={15} fontWeight={800} fill={colOf(eA)}>{eA}</text>
        <text x={96} y={140} textAnchor="middle" fontSize={15} fontWeight={800} fill={colOf(eB)}>{eB}</text>
        <text x={224} y={140} textAnchor="middle" fontSize={15} fontWeight={800} fill={colOf(eC)}>{eC}</text>
      </svg>
    );
  }

  const esComp = spec.modo === "complementarios";
  const [e1 = "?", e2 = "?"] = spec.etiquetas;
  const deg = Math.max(15, Math.min(esComp ? 75 : 155, spec.angulo ?? (esComp ? 38 : 62)));
  const rad = (deg * Math.PI) / 180;
  const ox = esComp ? 96 : 160;
  const oy = 144;
  const R = 112;
  const rx = ox + Math.cos(rad) * R;
  const ry = oy - Math.sin(rad) * R;
  const rArc = 38;
  const ax = ox + Math.cos(rad) * rArc;
  const ay = oy - Math.sin(rad) * rArc;
  const col1 = e1.includes("?") ? MANIM.orange : MANIM.blue;
  const col2 = e2.includes("?") ? MANIM.orange : MANIM.green;

  return (
    <svg
      viewBox="0 0 320 170"
      className="mx-auto block h-auto w-full max-w-[295px] select-none"
      role="img"
      aria-label={`Ángulos ${spec.modo}: ${e1} y ${e2}`}
      data-testid="visual-angulo"
    >
      {/* Recta base (o ángulo recto en complementarios) */}
      <line x1={esComp ? ox : 36} y1={oy} x2={284} y2={oy} stroke={MANIM.ink} strokeWidth={3} strokeLinecap="round" />
      {esComp ? (
        <>
          <line x1={ox} y1={oy} x2={ox} y2={26} stroke={MANIM.ink} strokeWidth={3} strokeLinecap="round" />
          <polyline points={`${ox + 16},${oy} ${ox + 16},${oy - 16} ${ox},${oy - 16}`} fill="none" stroke={MANIM.muted} strokeWidth={2} />
        </>
      ) : null}

      {/* Rayo separador */}
      <line x1={ox} y1={oy} x2={rx} y2={ry} stroke={MANIM.ink} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={ox} cy={oy} r={4.5} fill={MANIM.ink} />

      {/* Arcos */}
      <path d={`M ${ox + rArc} ${oy} A ${rArc} ${rArc} 0 0 0 ${ax} ${ay}`} fill="none" stroke={col1} strokeWidth={3} />
      <path
        d={
          esComp
            ? `M ${ax} ${ay} A ${rArc} ${rArc} 0 0 0 ${ox} ${oy - rArc}`
            : `M ${ax} ${ay} A ${rArc} ${rArc} 0 0 0 ${ox - rArc} ${oy}`
        }
        fill="none"
        stroke={col2}
        strokeWidth={3}
      />

      {/* Etiquetas */}
      <text
        x={ox + Math.cos(rad / 2) * 66}
        y={oy - Math.sin(rad / 2) * 66 + 5}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill={col1}
      >
        {e1}
      </text>
      <text
        x={ox + Math.cos(((esComp ? Math.PI / 2 : Math.PI) + rad) / 2) * 66}
        y={oy - Math.sin(((esComp ? Math.PI / 2 : Math.PI) + rad) / 2) * 66 + 5}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill={col2}
      >
        {e2}
      </text>
    </svg>
  );
}

/* ───────────── 8. Urna de bolas (Probabilidad y regla de Laplace) ───────────── */

function UrnaProbabilidadSvg({ spec }: { spec: UrnaProbabilidadVisual }) {
  const bolas = spec.grupos.flatMap((g) =>
    Array.from({ length: Math.max(0, Math.min(12, g.cantidad)) }, () => ({
      color: TONO_COLOR[g.color],
      nombre: g.nombre,
    })),
  );
  const cols = bolas.length <= 6 ? 3 : bolas.length <= 12 ? 4 : 5;
  const r = bolas.length <= 8 ? 14 : 11.5;
  const dx = r * 2.25;
  const dy = r * 2.1;

  return (
    <div
      className="mx-auto flex flex-wrap items-center justify-center gap-5"
      data-testid="visual-urna-probabilidad"
    >
      <svg
        viewBox="0 0 180 154"
        className="h-auto w-[160px] select-none"
        role="img"
        aria-label={`Urna con ${spec.grupos.map((g) => `${g.cantidad} ${g.nombre}`).join(", ")}`}
      >
        {/* Silueta de la urna de cristal */}
        <path
          d="M 48 16 H 132 L 126 32 Q 156 42 156 76 V 126 Q 156 144 134 144 H 46 Q 24 144 24 126 V 76 Q 24 42 54 32 Z"
          fill="#ffffff"
          fillOpacity={0.9}
          stroke="#475569"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <ellipse cx={90} cy={16} rx={42} ry={5} fill="#e2e8f0" stroke="#475569" strokeWidth={2.4} />

        {/* Bolas apiladas en el fondo */}
        {bolas.map((b, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const rowCount = Math.min(cols, bolas.length - row * cols);
          const rowW = (rowCount - 1) * dx;
          const cx = 90 - rowW / 2 + col * dx;
          const cy = 128 - row * dy;
          return (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r} fill={b.color} stroke="#1b2433" strokeOpacity={0.35} strokeWidth={1.6} />
              <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.24} fill="#ffffff" fillOpacity={0.5} />
            </g>
          );
        })}
      </svg>

      {/* Leyenda limpia en pastillas separadas (sin separador `·`) */}
      <div className="flex flex-col gap-1.5">
        {spec.grupos.map((g, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white/90 px-3 py-1 text-sm font-bold text-[#1b2433]"
          >
            <span
              aria-hidden
              className="inline-block size-3.5 rounded-full"
              style={{ backgroundColor: TONO_COLOR[g.color] }}
            />
            <span>
              {g.cantidad} {g.nombre}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Renderizador unificado ───────────── */

export function VisualConceptual({ visual }: { visual: ConceptualVisualSpec }) {
  const pie = "pie" in visual ? visual.pie : undefined;

  return (
    <figure className="my-2 flex w-full flex-col items-center gap-2" data-testid="visual-conceptual">
      {visual.kind === "balanza-digital" ? <BalanzaDigitalSvg spec={visual} /> : null}
      {visual.kind === "balanza-platos" ? <BalanzaPlatosSvg spec={visual} /> : null}
      {visual.kind === "recta-saltos" ? <RectaSaltosSvg spec={visual} /> : null}
      {visual.kind === "barra-proporcion" ? <BarraProporcionView spec={visual} /> : null}
      {visual.kind === "maquina-funcion" ? <MaquinaFuncionView spec={visual} /> : null}
      {visual.kind === "plano-coordenadas" ? <PlanoCoordenadasSvg spec={visual} /> : null}
      {visual.kind === "angulo-visual" ? <AnguloVisualSvg spec={visual} /> : null}
      {visual.kind === "urna-probabilidad" ? <UrnaProbabilidadSvg spec={visual} /> : null}
      {visual.kind === "imagen" ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={visual.src}
          alt={visual.alt}
          style={{ maxWidth: visual.maxWidth ?? 260 }}
          className="mx-auto block h-auto w-full object-contain"
        />
      ) : null}
      {pie ? (
        <figcaption className="text-center text-base font-bold text-[#1b2433]">
          <MathRenderer text={pie} />
        </figcaption>
      ) : null}
    </figure>
  );
}
