"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Coil, q } from "./dibujo";
import { LEVEL5 } from "./motores2";

/** Máquinas Eléctricas · Tema 5 · 7. Otros motores: universal y Dahlander (teoría que entra en el test). */

/** Curva par–velocidad del motor universal: par muy alto al arrancar y que cae rápido con la velocidad. */
const UNIVERSAL = Array.from({ length: 61 }, (_, k) => k / 60)
  .map((t, k) => `${k ? "L" : "M"}${q(250 + t * 200)},${q(290 - 150 / (1 + 6 * t))}`)
  .join(" ");

export default function V07Otros() {
  const pages: NotebookPage[] = [
    { title: "Motor universal", beats: 2 },
    { title: "Dahlander: dos velocidades", beats: 2 },
  ];

  return (
    <Notebook lessonId="me5-07" title="Otros motores: universal y Dahlander" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un motor de colector en serie">Motor universal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Es un motor de colector con el inductor en serie con el inducido. Si la corriente cambia de sentido, cambian a la vez el campo y la corriente del rotor, y el par conserva su sentido: funciona igual en continua que en alterna. De ahí su nombre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tiene un par de arranque muy alto, gira muy deprisa (miles de r/min) y su velocidad cae mucho con la carga. Se usa en potencias pequeñas: taladros, aspiradoras, batidoras.</p>
                    <Note tone="red">Las escobillas sobre el colector chispean: se desgastan, hacen ruido y perturbaciones eléctricas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inductor en serie con el inducido de colector; curva par–velocidad">
                    <circle cx={40} cy={80} r={16} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <path d="M30,80 q5,-8 10,0 q5,8 10,0" fill="none" stroke={C.ink} strokeWidth={1.4} />
                    <text x={64} y={124} fontSize={12} fill={C.muted}>CA o CC</text>
                    <line x1={40} y1={64} x2={40} y2={34} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={40} y1={34} x2={100} y2={34} stroke={C.ink} strokeWidth={1.6} />
                    <Coil cx={130} y0={20} y1={60} turns={4} color={C.curve} width={30} />
                    <line x1={100} y1={34} x2={115} y2={34} stroke={C.curve} strokeWidth={1.6} />
                    <text x={130} y={14} textAnchor="middle" fontSize={12} fill={C.curve}>inductor</text>
                    <line x1={145} y1={34} x2={180} y2={34} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={180} y1={34} x2={180} y2={62} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={180} cy={92} r={26} fill="#dfe5ee" stroke={C.point} strokeWidth={2} />
                    <rect x={174} y={60} width={12} height={8} fill={C.ink} />
                    <rect x={174} y={116} width={12} height={8} fill={C.ink} />
                    <text x={222} y={96} fontSize={12} fill={C.point}>inducido</text>
                    <line x1={180} y1={124} x2={180} y2={150} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={180} y1={150} x2={40} y2={150} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={40} y1={150} x2={40} y2={96} stroke={C.ink} strokeWidth={1.6} />
                    {beat >= 1 && (
                      <g>
                        <line x1={250} y1={290} x2={460} y2={290} stroke={C.muted} />
                        <line x1={250} y1={290} x2={250} y2={120} stroke={C.muted} />
                        <text x={455} y={310} textAnchor="end" fontSize={12} fill={C.muted}>velocidad</text>
                        <text x={256} y={134} fontSize={12} fill={C.muted}>par</text>
                        <path d={UNIVERSAL} fill="none" stroke={C.derivative} strokeWidth={3} />
                        <text x={262} y={158} fontSize={12} fill={C.derivative}>arranque muy fuerte</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const poles = beat >= 1 ? ["N", "S"] : ["N", "S", "N", "S"];
        return (
          <>
            <PageHeading eyebrow="Explicar · cambiar los polos con las conexiones">Dahlander: dos velocidades</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Cada fase tiene un devanado con una toma en el medio. Si las dos mitades llevan la corriente en el mismo sentido, crean el doble de polos que si una la lleva al revés: el motor tiene dos velocidades en relación 1:2, por ejemplo 1 500 y 3 000 r/min a 50 Hz.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>La conexión habitual es triángulo para la velocidad lenta y doble estrella para la rápida. Es un cambio a saltos, sin variador: ventiladores de dos velocidades, máquinas herramienta, elevación sencilla.</p>
                  <Note tone="blue">Para otras relaciones, como 4 y 6 polos, hacen falta dos devanados separados en el mismo estátor.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las dos mitades de una fase crean cuatro polos o dos según el sentido de la corriente">
                  <Coil cx={160} y0={70} y1={150} turns={5} color={C.curve} width={40} />
                  <Coil cx={320} y0={70} y1={150} turns={5} color={beat >= 1 ? C.derivative : C.curve} width={40} />
                  <text x={160} y={56} textAnchor="middle" fontSize={13} fill={C.curve}>mitad 1</text>
                  <text x={320} y={56} textAnchor="middle" fontSize={13} fill={beat >= 1 ? C.derivative : C.curve}>{beat >= 1 ? "mitad 2, al revés" : "mitad 2"}</text>
                  {poles.map((p, k) => (
                    <g key={k}>
                      <circle cx={q(80 + ((k + 0.5) * 320) / poles.length)} cy={230} r={20} fill={p === "N" ? C.curve : C.derivative} opacity={0.8} />
                      <text x={q(80 + ((k + 0.5) * 320) / poles.length)} y={236} textAnchor="middle" fontSize={15} fill="#fff" fontWeight={700}>
                        {p}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {beat >= 1 ? "2 polos: 3 000 r/min" : "4 polos: 1 500 r/min"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
