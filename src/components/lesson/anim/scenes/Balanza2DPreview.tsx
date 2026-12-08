"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { RotateCcwIcon, Undo2Icon } from "lucide-react";

type Lado = "izq" | "der";
type Pieza = "x" | "unidad";
type Plato = { x: string[]; unidades: string[] };
type Estado = { izq: Plato; der: Plato };
type Arrastre = {
  lado: Lado;
  pieza: Pieza;
  id: string;
  x: number;
  y: number;
  inicioX: number;
  inicioY: number;
  movido: boolean;
};

const INICIAL: Estado = {
  izq: { x: ["caja-x-1"], unidades: ["u-1", "u-2"] },
  der: { x: [], unidades: ["u-3", "u-4", "u-5", "u-6", "u-7"] },
};
const X_REAL = 3;
const CENTRO_X = 480;
const PIVOTE_Y = 150;
const BRAZO = 276;
const PAN_OFFSET = 150;

function peso(plato: Plato) {
  return plato.x.length * X_REAL + plato.unidades.length;
}

function expresion(plato: Plato) {
  const partes = [plato.x.length ? `${plato.x.length > 1 ? plato.x.length : ""}x` : "", plato.unidades.length ? String(plato.unidades.length) : ""].filter(Boolean);
  return partes.join(" + ") || "0";
}

function posiciones(plato: Plato, lado: Lado) {
  const pendientes = [
    ...plato.x.map((id) => ({ pieza: "x" as const, id, ancho: 2 })),
    ...plato.unidades.map((id) => ({ pieza: "unidad" as const, id, ancho: 1 })),
  ];
  const piezas: { pieza: Pieza; id: string; x: number; y: number; lado: Lado }[] = [];
  let fila = 0;
  let centrosAnteriores: number[] = [];

  while (pendientes.length > 0) {
    // Cuatro huecos en la base, luego tres, dos y uno: cada fila se apoya en la anterior.
    const capacidad = Math.max(4 - fila, pendientes[0]!.ancho);
    const contenidos: typeof pendientes = [];
    let usados = 0;
    while (pendientes.length > 0 && usados + pendientes[0]!.ancho <= capacidad) {
      const pieza = pendientes.shift()!;
      contenidos.push(pieza);
      usados += pieza.ancho;
    }

    const paso = 34;
    const soloUnidades = contenidos.every((contenido) => contenido.pieza === "unidad");
    let centros: number[];
    if (fila > 0 && soloUnidades && centrosAnteriores.length > 1) {
      const apoyos = centrosAnteriores.slice(0, -1).map((centro, indice) => (centro + centrosAnteriores[indice + 1]!) / 2);
      if (contenidos.length === 1) centros = [apoyos[Math.floor(apoyos.length / 2)]!];
      else centros = contenidos.map((_, indice) => apoyos[Math.round((indice * (apoyos.length - 1)) / (contenidos.length - 1))]!);
    } else {
      const huecos = Array.from({ length: usados }, (_, indice) => -(usados - 1) * (paso / 2) + indice * paso);
      let slot = 0;
      centros = contenidos.map((contenido) => {
        const x = contenido.ancho === 2 ? (huecos[slot]! + huecos[slot + 1]!) / 2 : huecos[slot]!;
        slot += contenido.ancho;
        return x;
      });
    }
    const alturaBase = -26 - fila * 29;
    for (const [indiceFila, contenido] of contenidos.entries()) {
      const x = centros[indiceFila]!;
      const y = alturaBase + (contenido.pieza === "unidad" ? 8 : 0);
      piezas.push({ pieza: contenido.pieza, id: contenido.id, x, y, lado });
    }
    centrosAnteriores = centros;
    fila += 1;
  }

  return piezas;
}

function quitar(estado: Estado, lado: Lado, pieza: Pieza, id: string) {
  const clave = pieza === "x" ? "x" : "unidades";
  return {
    ...estado,
    [lado]: { ...estado[lado], [clave]: estado[lado][clave].filter((piezaId) => piezaId !== id) },
  };
}

function mover(estado: Estado, origen: Lado, destino: Lado, pieza: Pieza, id: string) {
  const clave = pieza === "x" ? "x" : "unidades";
  const siguiente = quitar(estado, origen, pieza, id);
  return {
    ...siguiente,
    [destino]: { ...siguiente[destino], [clave]: [...siguiente[destino][clave], id] },
  };
}

export function Balanza2DPreview() {
  const [historia, setHistoria] = useState<Estado[]>([INICIAL]);
  const [arrastre, setArrastre] = useState<Arrastre | null>(null);
  const [anguloVisible, setAnguloVisible] = useState(0);
  const arrastreRef = useRef<Arrastre | null>(null);
  const anguloRef = useRef(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const estado = historia[historia.length - 1]!;
  const diferencia = peso(estado.der) - peso(estado.izq);
  const anguloObjetivo = Math.max(-0.15, Math.min(0.15, diferencia * 0.035));
  const angulo = anguloVisible;
  const anguloGrados = (angulo * 180) / Math.PI;

  useEffect(() => {
    const desde = anguloRef.current;
    const hasta = anguloObjetivo;
    const inicio = performance.now();
    const duracion = 720;
    let frame = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => {
        anguloRef.current = hasta;
        setAnguloVisible(hasta);
      });
      return () => cancelAnimationFrame(frame);
    }
    const animar = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      const suave = 1 - Math.pow(1 - t, 3);
      const valor = desde + (hasta - desde) * suave;
      anguloRef.current = valor;
      setAnguloVisible(valor);
      if (t < 1) frame = requestAnimationFrame(animar);
    };
    frame = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frame);
  }, [anguloObjetivo]);
  const extremo = (lado: Lado) => ({
    x: CENTRO_X + (lado === "izq" ? -1 : 1) * BRAZO * Math.cos(angulo),
    y: PIVOTE_Y + (lado === "izq" ? -1 : 1) * BRAZO * Math.sin(angulo),
  });
  const pan = (lado: Lado) => ({ x: CENTRO_X + (lado === "izq" ? -1 : 1) * BRAZO, y: extremo(lado).y + PAN_OFFSET });

  const guardar = (siguiente: Estado) => setHistoria((actual) => [...actual, siguiente]);
  const punto = (event: PointerEvent<SVGSVGElement>) => {
    const bounds = svgRef.current!.getBoundingClientRect();
    return { x: ((event.clientX - bounds.left) / bounds.width) * 960, y: ((event.clientY - bounds.top) / bounds.height) * 560 };
  };
  const empezarArrastre = (event: PointerEvent<SVGGElement>, pieza: Pieza, lado: Lado, id: string, x: number, y: number) => {
    event.preventDefault();
    event.stopPropagation();
    const inicio = { lado, pieza, id, x, y, inicioX: x, inicioY: y, movido: false };
    arrastreRef.current = inicio;
    setArrastre(inicio);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moverPuntero = (event: PointerEvent<SVGSVGElement>) => {
    if (!arrastreRef.current) return;
    const p = punto(event);
    const anterior = arrastreRef.current;
    const movido = anterior.movido || Math.hypot(p.x - anterior.inicioX, p.y - anterior.inicioY) > 8;
    const siguiente = { ...anterior, x: p.x, y: p.y, movido };
    arrastreRef.current = siguiente;
    setArrastre(siguiente);
  };
  const terminarArrastre = (event: PointerEvent<SVGSVGElement>) => {
    const actual = arrastreRef.current;
    if (!actual) return;
    const p = punto(event);
    const panIzq = pan("izq");
    const panDer = pan("der");
    const dentroDe = (centro: { x: number; y: number }) => Math.abs(p.x - centro.x) < 125 && p.y > centro.y - 95 && p.y < centro.y + 55;
    if (!actual.movido) guardar(quitar(estado, actual.lado, actual.pieza, actual.id));
    else if (p.y > 425 || p.y < 72) guardar(quitar(estado, actual.lado, actual.pieza, actual.id));
    else if (actual.lado === "izq" && dentroDe(panDer)) guardar(mover(estado, "izq", "der", actual.pieza, actual.id));
    else if (actual.lado === "der" && dentroDe(panIzq)) guardar(mover(estado, "der", "izq", actual.pieza, actual.id));
    arrastreRef.current = null;
    setArrastre(null);
  };
  const activarConTeclado = (event: KeyboardEvent<SVGGElement>, lado: Lado, pieza: Pieza, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      guardar(quitar(estado, lado, pieza, id));
    }
  };

  const extremos = { izq: extremo("izq"), der: extremo("der") };
  const paneles = { izq: pan("izq"), der: pan("der") };

  return (
    <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_19rem]" aria-label="Prueba interactiva de la balanza">
      <div className="overflow-hidden rounded-[1.7rem] border border-[#ddd2bc] bg-[#faf7ef] shadow-[0_18px_48px_-32px_rgba(57,42,20,0.45)]">
        <div className="flex items-center justify-between border-b border-[#e9e1d2] px-6 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c7552]">Modelo interactivo · SVG</p>
            <p className="mt-1 text-sm text-[#786d5d]">Arrastra una pieza o haz clic para quitarla</p>
          </div>
          <span aria-live="polite" className={`rounded-full px-3 py-1.5 text-xs font-bold ${diferencia === 0 ? "bg-[#e4f1e8] text-[#2d7047]" : "bg-[#f6e9d9] text-[#8b5425]"}`}>
            {diferencia === 0 ? "En equilibrio" : `Pesa más el plato ${diferencia > 0 ? "derecho" : "izquierdo"}`}
          </span>
        </div>
        <svg
          ref={svgRef}
          viewBox="0 0 960 560"
          role="img"
          aria-label={`Balanza: ${expresion(estado.izq)} igual a ${expresion(estado.der)}. ${diferencia === 0 ? "En equilibrio." : "Desequilibrada."}`}
          className="block h-auto w-full touch-none select-none"
          onPointerMove={moverPuntero}
          onPointerUp={terminarArrastre}
          onPointerCancel={() => {
            arrastreRef.current = null;
            setArrastre(null);
          }}
        >
          <defs>
            <pattern id="madera-veta" width="34" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 6 C9 2 20 9 34 5 M2 16 C13 12 24 18 36 14" fill="none" stroke="#50351f" strokeOpacity=".18" strokeWidth="1.1" />
            </pattern>
            <pattern id="laton-rayado" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M0 0 V9" stroke="#61451e" strokeOpacity=".17" strokeWidth="1.2" />
            </pattern>
            <pattern id="azul-rayado" width="14" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
              <path d="M0 2 L10 2 M3 8 L13 8" stroke="#b9d9da" strokeOpacity=".34" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="960" height="560" fill="#faf7ef" />
          <path d="M56 442 H904" stroke="#e6ddcb" strokeWidth="2" />
          <ellipse cx="480" cy="445" rx="255" ry="16" fill="#6a5435" opacity=".07" />

          {/* Columna y pie de madera */}
          <g>
            <path d="M465 173 H495 L526 437 H434 Z" fill="#986238" stroke="#4d3423" strokeWidth="4" />
            <path d="M465 173 H495 L526 437 H434 Z" fill="url(#madera-veta)" />
            <path d="M452 233 H508 M447 361 H513" fill="none" stroke="#d7a365" strokeOpacity=".72" strokeWidth="3" />
            <path d="M438 438 L522 438 L547 462 H413 Z" fill="#744728" stroke="#4d3423" strokeWidth="4" />
            <path d="M392 462 Q480 445 568 462 L604 493 Q480 516 356 493 Z" fill="#87542f" stroke="#4d3423" strokeWidth="4" />
            <path d="M392 462 Q480 445 568 462 L604 493 Q480 516 356 493 Z" fill="url(#madera-veta)" />
            <path d="M373 491 Q480 508 587 491" fill="none" stroke="#d7a365" strokeWidth="3" />
            <circle cx="480" cy="477" r="6" fill="#d6ab67" stroke="#4e3926" strokeWidth="2" />
          </g>

          {/* Cadenas: permanecen casi verticales mientras el brazo gira */}
          {(["izq", "der"] as const).map((lado) => {
            const a = extremos[lado];
            const p = paneles[lado];
            return (
              <g key={`cadenas-${lado}`} className="anim-t">
                <path d={`M${a.x} ${a.y} L${p.x - 91} ${p.y} M${a.x} ${a.y} L${p.x + 91} ${p.y} M${a.x} ${a.y} L${p.x} ${p.y}`} fill="none" stroke="#72592f" strokeWidth="3" strokeDasharray="4 4" />
                <path d={`M${a.x} ${a.y} L${p.x - 91} ${p.y} M${a.x} ${a.y} L${p.x + 91} ${p.y}`} fill="none" stroke="#d4b36c" strokeWidth="1.4" />
                <circle cx={a.x} cy={a.y} r="6" fill="#c9a35d" stroke="#594225" strokeWidth="2" />
              </g>
            );
          })}

          {/* Brazo giratorio */}
          <g className="anim-t" style={{ transform: `rotate(${anguloGrados}deg)`, transformOrigin: `${CENTRO_X}px ${PIVOTE_Y}px` }}>
            <path d="M197 132 Q216 118 246 120 L714 120 Q744 118 763 132 L754 166 Q746 176 718 176 H242 Q214 176 206 166 Z" fill="#274b62" stroke="#172e3c" strokeWidth="5" />
            <path d="M207 132 Q223 126 247 128 H713 Q738 126 753 132" fill="none" stroke="#7fa2a8" strokeWidth="3" />
            <path d="M221 161 H739" stroke="#193746" strokeWidth="3" />
            <path d="M197 132 Q216 118 246 120 L714 120 Q744 118 763 132 L754 166 Q746 176 718 176 H242 Q214 176 206 166 Z" fill="url(#azul-rayado)" opacity=".3" />
            <circle cx="480" cy="148" r="25" fill="#c99b4e" stroke="#4d3820" strokeWidth="4" />
            <circle cx="480" cy="148" r="12" fill="#f2d58b" stroke="#705327" strokeWidth="3" />
            <path d="M480 127 V169 M459 148 H501" stroke="#8d672b" strokeWidth="2" opacity=".75" />
            {([210, 750] as const).map((x) => <circle key={x} cx={x} cy="148" r="6" fill="#e4bd70" stroke="#392d20" strokeWidth="2" />)}
          </g>

          {/* Platos independientes: las cazoletas permanecen horizontales */}
          {(["izq", "der"] as const).map((lado) => {
            const p = paneles[lado];
            const objetos = posiciones(estado[lado], lado);
            return (
              <g key={`plato-${lado}`} className="anim-t">
                <path d={`M${p.x - 92} ${p.y - 2} H${p.x + 92} L${p.x + 84} ${p.y + 13} H${p.x - 84} Z`} fill="#d7bd7e" stroke="#594328" strokeWidth="3.5" strokeLinejoin="round" />
                <path d={`M${p.x - 88} ${p.y - 3} H${p.x + 88}`} fill="none" stroke="#f6e4b3" strokeWidth="3" strokeLinecap="round" />
                <path d={`M${p.x - 82} ${p.y + 8} H${p.x + 82}`} fill="none" stroke="#a17b3c" strokeWidth="1.8" opacity=".8" />
                {objetos.map((obj) => {
                  const oculto = arrastre?.lado === lado && arrastre.pieza === obj.pieza && arrastre.id === obj.id;
                  if (oculto) return null;
                  const label = obj.pieza === "x" ? "caja x" : "una unidad";
                  return (
                    <g
                      key={`${lado}-${obj.pieza}-${obj.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Quitar ${label} del plato ${lado === "izq" ? "izquierdo" : "derecho"}; arrastrar para moverla`}
                      onPointerDown={(event) => empezarArrastre(event, obj.pieza, lado, obj.id, p.x + obj.x, p.y + obj.y)}
                      onKeyDown={(event) => activarConTeclado(event, lado, obj.pieza, obj.id)}
                      style={{ cursor: "grab" }}
                      className="focus-visible:brightness-110"
                    >
                      {obj.pieza === "x" ? (
                        <g>
                          <rect x={p.x + obj.x - 28} y={p.y + obj.y - 27} width="56" height="54" rx="6" fill="#6b9ca4" stroke="#244958" strokeWidth="3" />
                          <path d={`M${p.x + obj.x - 20} ${p.y + obj.y - 18} H${p.x + obj.x + 19}`} stroke="#c1d6d2" strokeWidth="2.5" />
                          <text x={p.x + obj.x} y={p.y + obj.y + 9} textAnchor="middle" fontSize="28" fontWeight="700" fill="#f8f4e8" fontFamily="Georgia, serif">x</text>
                        </g>
                      ) : (
                        <g>
                          <circle cx={p.x + obj.x} cy={p.y + obj.y} r="17" fill="#e1b95f" stroke="#715323" strokeWidth="3" />
                          <ellipse cx={p.x + obj.x - 5} cy={p.y + obj.y - 5} rx="5" ry="4" fill="#fff0bd" opacity=".85" />
                          <path d={`M${p.x + obj.x - 9} ${p.y + obj.y + 9} Q${p.x + obj.x} ${p.y + obj.y + 15} ${p.x + obj.x + 10} ${p.y + obj.y + 6}`} fill="none" stroke="#a17a37" strokeWidth="2" />
                        </g>
                      )}
                      <circle cx={p.x + obj.x} cy={p.y + obj.y} r={obj.pieza === "x" ? 34 : 22} fill="transparent" />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Punto de apoyo y fiel */}
          <path d="M480 164 L450 210 H510 Z" fill="#dcc07d" stroke="#594328" strokeWidth="3" />
          <circle cx="480" cy="149" r="9" fill="#f4d891" stroke="#594328" strokeWidth="3" />
          <path d={`M480 149 L${480 + Math.sin(angulo) * 37} ${149 + Math.cos(angulo) * 37}`} stroke={diferencia === 0 ? "#4f9272" : "#c26448"} strokeWidth="4" strokeLinecap="round" className="anim-t" />

          {/* Pieza que sigue al puntero */}
          {arrastre ? (
            <g transform={`translate(${arrastre.x} ${arrastre.y})`} pointerEvents="none" opacity=".92">
              {arrastre.pieza === "x" ? (
                <g><path d="M-27 -25 L-22 -29 H22 L28 -24 L26 24 Q0 29 -28 23 Z" fill="#64a6ba" stroke="#17130f" strokeWidth="4" /><text y="9" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff8e5" fontFamily="Georgia, serif">x</text></g>
              ) : <path d="M-16 -3 Q-16 -16 -3 -17 Q13 -18 17 -4 Q19 11 5 17 Q-10 19 -17 5 Z" fill="#f3cc65" stroke="#17130f" strokeWidth="3.5" />}
            </g>
          ) : null}

          <text x="205" y="535" textAnchor="middle" fontSize="19" fill="#806b4d" fontFamily="var(--font-mono, monospace)">{expresion(estado.izq)}</text>
          <text x="755" y="535" textAnchor="middle" fontSize="19" fill="#806b4d" fontFamily="var(--font-mono, monospace)">{expresion(estado.der)}</text>
        </svg>
      </div>

      <aside className="flex flex-col rounded-[1.7rem] border border-[#e2dacb] bg-white p-6 shadow-[0_12px_32px_-28px_rgba(57,42,20,0.4)]">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c7552]">La ecuación</p>
        <p className="mt-3 rounded-2xl bg-[#f8f4e9] px-4 py-5 text-center font-mono text-2xl font-semibold tabular-nums text-[#27394a]">
          {expresion(estado.izq)} <span className="px-2 text-[#9b896a]">=</span> {expresion(estado.der)}
        </p>
        <p className="mt-5 text-sm leading-6 text-[#65706f]">
          {diferencia === 0
            ? "Los dos lados pesan lo mismo. Quita la misma cantidad de ambos platos y observa qué se conserva."
            : `El plato ${diferencia > 0 ? "derecho" : "izquierdo"} tiene más peso. Devuelve una pieza o quita la misma en el otro lado.`}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <button type="button" onClick={() => setHistoria((h) => h.length > 1 ? h.slice(0, -1) : h)} disabled={historia.length < 2} className="inline-flex items-center gap-2 rounded-xl border border-[#ddd2bc] px-3 py-2 text-sm font-semibold text-[#665942] transition hover:bg-[#f8f4e9] disabled:cursor-not-allowed disabled:opacity-40">
            <Undo2Icon className="size-4" aria-hidden />Deshacer
          </button>
          <button type="button" onClick={() => setHistoria([INICIAL])} className="inline-flex items-center gap-2 rounded-xl border border-[#ddd2bc] px-3 py-2 text-sm font-semibold text-[#665942] transition hover:bg-[#f8f4e9]">
            <RotateCcwIcon className="size-4" aria-hidden />Reiniciar
          </button>
        </div>
      </aside>
    </section>
  );
}
