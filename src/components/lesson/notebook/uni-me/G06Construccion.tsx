"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { q } from "./dibujo";
import { LEVEL2 } from "./fasores";

/** Máquinas Eléctricas · Tema 2 · 6. Construcción y ensayos de la máquina síncrona (teoría que entra en el test). */

const rad = (deg: number) => (deg * Math.PI) / 180;
const path = (pts: { x: number; y: number }[]) => pts.map((p, k) => `${k ? "L" : "M"}${q(p.x)},${q(p.y)}`).join(" ");

/** Curvas de ensayo en p.u.: vacío con codo, cortocircuito recto y reactiva (vacío desplazada por el triángulo de Potier). */
const VAC = (i: number) => 1.35 * Math.tanh(i / 1.1);
const POTIER = { a: 0.55, b: 0.18 };
const REACT = (i: number) => VAC(i - POTIER.a) - POTIER.b;
const tx = (i: number) => q(60 + i * 150);
const ty = (v: number) => q(270 - v * 170);
const sample = (f: (i: number) => number, from: number, to: number) =>
  path(Array.from({ length: 61 }, (_, k) => from + ((to - from) * k) / 60).map((i) => ({ x: tx(i), y: ty(f(i)) })));

/** Oscilación del ángulo de carga tras un cambio brusco, con y sin amortiguador. */
const swing = (damp: number) =>
  path(Array.from({ length: 121 }, (_, k) => k / 120).map((t) => ({ x: 250 + t * 210, y: 170 - 60 * Math.exp(-damp * t) * Math.cos(t * 6 * Math.PI) })));

/** Estátor de chapa (anillo rayado) con un rotor dentro. */
function Stator({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={110} fill="#f1efe6" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={cx} cy={cy} r={78} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: 48 }, (_, k) => {
        const a = rad(k * 7.5);
        return <line key={k} x1={q(cx + 80 * Math.cos(a))} y1={q(cy + 80 * Math.sin(a))} x2={q(cx + 108 * Math.cos(a))} y2={q(cy + 108 * Math.sin(a))} stroke={C.muted} strokeWidth={0.8} />;
      })}
    </g>
  );
}

export default function G06Construccion() {
  const pages: NotebookPage[] = [
    { title: "Macizo o de chapa", beats: 3 },
    { title: "La forma de onda", beats: 2 },
    { title: "Devanado amortiguador", beats: 2 },
    { title: "Ensayos de vacío y cortocircuito", beats: 2 },
    { title: "Característica reactiva y Potier", beats: 2 },
  ];

  return (
    <Notebook lessonId="me2-06" title="Construcción y ensayos de la síncrona" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dónde hay flujo alterno">Macizo o de chapa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El campo gira respecto al <strong>estátor</strong>: cada trozo de su hierro ve un flujo alterno. Por eso el estátor es siempre de chapa, para no tener corrientes de Foucault.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>rotor</strong> gira con el campo: en régimen su flujo es constante y puede ser macizo. El rotor cilíndrico de un turboalternador se forja de una pieza, porque a 3 000 r/min tiene que aguantar una fuerza centrífuga enorme. En los de polos salientes, las zapatas de los polos suelen ser de chapa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para la misma potencia, el hidráulico es mucho más grande: gira despacio, así que necesita mucho más par, y el par que da una máquina crece con el volumen de su rotor.</p>
                    <Formula tex={String.raw`P = M\,\omega \;\Rightarrow\; \omega\downarrow \;\Rightarrow\; M\uparrow`} />
                    <p>Menos velocidad pide más par, y más par pide más tamaño.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estátor de chapa con rotor cilíndrico macizo; tamaño de un hidráulico frente a un turbo">
                    {beat < 2 ? (
                      <g>
                        <Stator cx={240} cy={160} />
                        <circle cx={240} cy={160} r={beat >= 1 ? 66 : 0} fill="#b8b2a0" stroke={C.ink} strokeWidth={1.6} />
                        {beat >= 1 &&
                          Array.from({ length: 12 }, (_, k) => {
                            const a = rad(k * 30 + 15);
                            return <rect key={k} x={q(240 + 56 * Math.cos(a) - 4)} y={q(160 + 56 * Math.sin(a) - 4)} width={8} height={8} fill={C.point} />;
                          })}
                        <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {beat >= 1 ? "estátor de chapa; rotor cilíndrico macizo" : "estátor: siempre de chapa"}
                        </text>
                      </g>
                    ) : (
                      <g>
                        <rect x={60} y={70} width={170} height={110} rx={8} fill="#f1efe6" stroke={C.curve} strokeWidth={2.4} />
                        <text x={145} y={130} textAnchor="middle" fontSize={13} fill={C.curve}>hidráulico</text>
                        <rect x={280} y={110} width={150} height={34} rx={8} fill="#f1efe6" stroke={C.secant} strokeWidth={2.4} />
                        <text x={355} y={132} textAnchor="middle" fontSize={13} fill={C.secant}>turbo</text>
                        <text x={240} y={230} textAnchor="middle" fontSize={13} fill={C.ink}>misma potencia: el lento necesita más par</text>
                        <text x={240} y={254} textAnchor="middle" fontSize={13} fill={C.ink}>y es mucho más grande</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const bell = path(Array.from({ length: 61 }, (_, k) => k / 60).map((t) => ({ x: 70 + t * 340, y: 128 - 50 * Math.sin(t * Math.PI) })));
          const stairs = path(
            Array.from({ length: 13 }, (_, k) => k).flatMap((k) => {
              const level = Math.round(Math.sin(((k + 0.5) / 12) * Math.PI) * 4) / 4;
              return [
                { x: 70 + (k / 12) * 340, y: 280 - 50 * level },
                { x: 70 + ((k + 1) / 12) * 340, y: 280 - 50 * level },
              ];
            }),
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · conseguir una tensión senoidal">La forma de onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tensión inducida tiene la forma de la inducción en el entrehierro. En una máquina de <strong>polos salientes</strong> se hace senoidal dando forma a la zapata: el entrehierro es más estrecho en el centro del polo y se abre hacia los bordes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el <strong>rotor cilíndrico</strong> el entrehierro es constante: la forma se consigue repartiendo el devanado de excitación en varias ranuras (devanado distribuido). La inducción sale escalonada, muy cerca de una senoide.</p>
                    <Note tone="blue">El estátor también se distribuye en ranuras y se acorta el paso de las bobinas para quitar armónicos de la tensión.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inducción bajo un polo saliente y con devanado distribuido">
                    <path d="M70,40 Q240,62 410,40" fill="none" stroke={C.ink} strokeWidth={2} />
                    <path d="M70,40 L70,24 L410,24 L410,40" fill="#d9d4c3" stroke={C.ink} strokeWidth={1.2} />
                    <text x={240} y={18} textAnchor="middle" fontSize={12} fill={C.muted}>zapata del polo: entrehierro variable</text>
                    <line x1={70} y1={128} x2={410} y2={128} stroke={C.muted} />
                    <path d={bell} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && (
                      <g>
                        <line x1={70} y1={280} x2={410} y2={280} stroke={C.muted} />
                        <path d={stairs} fill="none" stroke={C.point} strokeWidth={3} />
                        <text x={240} y={306} textAnchor="middle" fontSize={12} fill={C.point}>rotor cilíndrico: devanado en varias ranuras</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · una jaula en las zapatas">Devanado amortiguador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tras un cambio brusco (de carga, una falta…) el rotor no salta a su nuevo ángulo: lo pasa y oscila alrededor de él, como un péndulo. Son las <strong>oscilaciones pendulares</strong>, y aparecen con amortiguador o sin él.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>devanado amortiguador</strong> son barras en las zapatas unidas por anillos, como una jaula. En sincronismo no corta flujo y no lleva corriente. Cuando el rotor se adelanta o se retrasa respecto al campo, se inducen corrientes y aparece un par proporcional a esa diferencia de velocidad que frena la oscilación.</p>
                    <Note tone="blue">Esa misma jaula permite arrancar un motor síncrono como si fuera de inducción.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Zapata con barras amortiguadoras y oscilación del ángulo con y sin amortiguador">
                    <path d="M40,120 Q130,90 220,120 L200,200 L60,200 Z" fill="#d9d4c3" stroke={C.ink} strokeWidth={1.4} />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <circle key={k} cx={70 + k * 30} cy={q(118 - 10 * Math.sin(((k + 0.5) / 5) * Math.PI))} r={6} fill={beat >= 1 ? C.secant : "#fffef7"} stroke={C.secant} strokeWidth={1.6} />
                    ))}
                    <text x={130} y={230} textAnchor="middle" fontSize={12} fill={C.secant}>barras amortiguadoras</text>
                    <line x1={250} y1={170} x2={460} y2={170} stroke={C.muted} />
                    <text x={255} y={60} fontSize={12} fill={C.muted}>ángulo δ</text>
                    <text x={455} y={215} textAnchor="end" fontSize={12} fill={C.muted}>tiempo</text>
                    <path d={swing(0.4)} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 4" />
                    {beat >= 1 && <path d={swing(3.2)} fill="none" stroke={C.curve} strokeWidth={3} />}
                    <text x={460} y={290} textAnchor="end" fontSize={12} fill={C.muted}>sin amortiguador (discontinua)</text>
                    {beat >= 1 && (
                      <text x={460} y={308} textAnchor="end" fontSize={12} fill={C.curve}>
                        con amortiguador
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · los dos ensayos básicos">Ensayos de vacío y cortocircuito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Vacío:</strong> a velocidad de sincronismo y sin carga, se mide E₀ frente a la corriente de excitación. Es la curva de magnetización: recta al principio y con codo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cortocircuito:</strong> con los bornes en corto se mide la corriente frente a la excitación, y sale una recta. No satura porque la corriente es casi puramente inductiva: su reacción de inducido es longitudinal y desmagnetizante, y el flujo que queda es pequeño.</p>
                    <Formula tex={String.raw`X_s = \frac{E_0(I_e)}{I_{cc}(I_e)}`} />
                    <p>Con la misma excitación, en la parte recta, sale la reactancia síncrona no saturada.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas de vacío y de cortocircuito frente a la corriente de excitación">
                    <line x1={60} y1={270} x2={460} y2={270} stroke={C.muted} />
                    <line x1={60} y1={270} x2={60} y2={30} stroke={C.muted} />
                    <text x={455} y={292} textAnchor="end" fontSize={13} fill={C.muted}>corriente de excitación</text>
                    <path d={sample(VAC, 0, 2.6)} fill="none" stroke={C.curve} strokeWidth={3} />
                    <line x1={tx(0)} y1={ty(0)} x2={tx(1.3)} y2={ty(1.3 * (1.35 / 1.1))} stroke={C.curve} strokeDasharray="4 4" />
                    <text x={tx(2.55)} y={ty(VAC(2.55)) - 10} textAnchor="end" fontSize={13} fill={C.curve}>vacío: E₀</text>
                    {beat >= 1 && (
                      <g>
                        <line x1={tx(0)} y1={ty(0)} x2={tx(2.6)} y2={ty(0.62 * 2.6)} stroke={C.point} strokeWidth={3} />
                        <text x={tx(1.7) + 8} y={ty(0.62 * 1.7) + 6} fontSize={13} fill={C.point}>cortocircuito: Icc</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const p = { i: 2.03, v: REACT(2.03) };
        return (
          <>
            <PageHeading eyebrow="Explicar · separar la dispersión de la reacción de inducido">Característica reactiva y Potier</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La <strong>característica reactiva</strong> es la tensión en bornes frente a la excitación con la corriente nominal y carga puramente inductiva. Sale como la curva de vacío desplazada hacia la derecha y hacia abajo.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>El desplazamiento es el <strong>triángulo de Potier</strong>: el cateto vertical es la caída en la reactancia de dispersión, X<sub>σ</sub>·I; el horizontal, la excitación que gasta la reacción de inducido. Con él se calcula la excitación teniendo en cuenta la saturación.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de vacío, característica reactiva y triángulo de Potier">
                  <line x1={60} y1={270} x2={460} y2={270} stroke={C.muted} />
                  <line x1={60} y1={270} x2={60} y2={30} stroke={C.muted} />
                  <text x={455} y={292} textAnchor="end" fontSize={13} fill={C.muted}>corriente de excitación</text>
                  <text x={68} y={40} fontSize={13} fill={C.muted}>tensión</text>
                  <path d={sample(VAC, 0, 2.6)} fill="none" stroke={C.curve} strokeWidth={2.4} strokeDasharray="6 4" />
                  <text x={tx(0.5)} y={ty(VAC(0.5)) - 10} fontSize={13} fill={C.curve}>vacío</text>
                  <path d={sample(REACT, 0.75, 2.6)} fill="none" stroke={C.point} strokeWidth={3} />
                  <text x={tx(1.05) + 14} y={ty(REACT(1.05)) + 6} fontSize={13} fill={C.point}>reactiva (I nominal)</text>
                  {beat >= 1 && (
                    <g>
                      <path
                        d={path([
                          { x: tx(p.i), y: ty(p.v) },
                          { x: tx(p.i - POTIER.a), y: ty(p.v) },
                          { x: tx(p.i - POTIER.a), y: ty(p.v + POTIER.b) },
                          { x: tx(p.i), y: ty(p.v) },
                        ])}
                        fill="rgba(22,122,63,0.12)"
                        stroke={C.tangent}
                        strokeWidth={2}
                      />
                      <text x={tx(p.i - POTIER.a) - 6} y={ty(p.v + POTIER.b / 2) + 4} textAnchor="end" fontSize={12} fill={C.tangent}>Xσ·I</text>
                      <text x={455} y={250} textAnchor="end" fontSize={12} fill={C.tangent}>cateto horizontal: reacción de inducido</text>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
