"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow, Coil, LEVEL, q } from "./dibujo";

/** Máquinas Eléctricas · Tema 1 · 10. Grupos de conexión y otros transformadores (teoría que entra en el test). */

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Punto de un reloj de centro (cx, cy): las 12 arriba y las horas en sentido horario. */
const clock = (cx: number, cy: number, r: number, hour: number) => ({
  x: q(cx + r * Math.sin(rad(hour * 30))),
  y: q(cy - r * Math.cos(rad(hour * 30))),
});

/** Fasor desde (x, y) con ángulo en grados (0 = derecha, sentido antihorario) y longitud l. */
const tip = (x: number, y: number, deg: number, l: number) => ({ x: q(x + l * Math.cos(rad(deg))), y: q(y - l * Math.sin(rad(deg))) });

export default function L10Grupos() {
  const pages: NotebookPage[] = [
    { title: "Índice horario", beats: 3 },
    { title: "Dyn y zigzag en distribución", beats: 2 },
    { title: "Banco en V", beats: 2 },
    { title: "Autotransformador", beats: 2 },
  ];

  return (
    <Notebook lessonId="me1-10" title="Grupos de conexión y otros transformadores" level={LEVEL} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0) {
          const hands = [
            { hour: 11, label: "Dy11", color: C.point, at: 1 },
            { hour: 5, label: "Dy5", color: C.secant, at: 2 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · el desfase entre alta y baja">Índice horario</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un trifásico, la tensión de alta y la de baja de una misma fase no tienen por qué estar en fase: según se conecten los devanados (estrella, triángulo o zigzag) aparece un desfase, siempre múltiplo de 30°.</p>
                    <Formula tex={String.raw`\text{desfase} = \text{índice}\cdot 30^\circ`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se lee como un reloj: la tensión de alta es la aguja larga, en las 12, y la de baja la corta. En Dy11 la baja está en las 11: adelanta 30°. En Yy0 están en fase.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En Dy5 la baja está en las 5: retrasa 150°. Dos transformadores solo pueden ir en paralelo con el mismo índice; si no, entre sus secundarios habría tensión y circularía una corriente enorme.</p>
                    <Note tone="red">Además del índice, en paralelo hacen falta la misma relación de transformación y tensiones de cortocircuito parecidas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reloj con la tensión de alta en las 12 y la de baja en las 11 o en las 5">
                    <circle cx={240} cy={160} r={120} fill="#fffef7" stroke={C.muted} strokeWidth={1.5} />
                    {Array.from({ length: 12 }, (_, k) => {
                      const h = k === 0 ? 12 : k;
                      const p = clock(240, 160, 102, h);
                      return (
                        <text key={h} x={p.x} y={p.y + 5} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {h}
                        </text>
                      );
                    })}
                    {(() => {
                      const p = clock(240, 160, 88, 0);
                      return <Arrow x1={240} y1={160} x2={p.x} y2={p.y} color={C.curve} width={3} />;
                    })()}
                    <text x={252} y={92} fontSize={13} fill={C.curve}>alta</text>
                    {hands
                      .filter((h) => beat >= h.at)
                      .map((h) => {
                        const p = clock(240, 160, 60, h.hour);
                        const l = clock(240, 160, 74, h.hour);
                        return (
                          <g key={h.label}>
                            <Arrow x1={240} y1={160} x2={p.x} y2={p.y} color={h.color} width={3} />
                            <text x={l.x} y={l.y + 5} textAnchor="middle" fontSize={13} fill={h.color}>
                              {h.label}
                            </text>
                          </g>
                        );
                      })}
                    <circle cx={240} cy={160} r={4} fill={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const phases = [90, -30, 210];
          return (
            <>
              <PageHeading eyebrow="Explicar · las conexiones de la red de distribución">Dyn y zigzag en distribución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El transformador de distribución típico es <strong>Dyn</strong>: el triángulo de alta deja circular los terceros armónicos de la corriente magnetizante y reparte entre las tres fases de alta una carga desequilibrada de baja; la estrella de baja da el neutro para conectar receptores entre fase y neutro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el <strong>zigzag</strong> cada fase de baja se parte en dos mitades sobre columnas distintas. Una carga en una sola fase reparte su efecto entre dos columnas, así que soporta bien el desequilibrio. Se usa en distribución pequeña (Yzn) y para crear un neutro de puesta a tierra.</p>
                    <Note tone="blue">Las dos mitades se suman a 120°: el zigzag necesita algo más de cobre (un 15 % más) para la misma tensión.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tensiones del zigzag: cada fase es la suma de dos mitades de columnas distintas">
                    {phases.map((deg, k) => {
                      const a = tip(240, 170, deg, 70);
                      const b = tip(a.x, a.y, phases[(k + 1) % 3]! + 180, 70);
                      const res = tip(240, 170, deg + 30, 70 * Math.sqrt(3));
                      return (
                        <g key={deg}>
                          {beat < 1 ? (
                            <Arrow x1={240} y1={170} x2={tip(240, 170, deg, 120).x} y2={tip(240, 170, deg, 120).y} color={C.curve} width={3} />
                          ) : (
                            <g>
                              <Arrow x1={240} y1={170} x2={a.x} y2={a.y} color={C.curve} width={2.4} />
                              <Arrow x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={C.point} width={2.4} />
                              <line x1={240} y1={170} x2={res.x} y2={res.y} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
                            </g>
                          )}
                        </g>
                      );
                    })}
                    <circle cx={240} cy={170} r={4} fill={C.ink} />
                    <text x={240} y={306} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {beat < 1 ? "estrella: cada fase en una columna" : "zigzag: media fase de una columna y media de otra"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres monofásicos menos uno">Banco en V</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un banco de tres transformadores monofásicos en triángulo puede seguir dando servicio si se retira uno: con dos se forma un <strong>triángulo abierto</strong> (conexión V), y la tensión trifásica sigue equilibrada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero cada transformador lleva ahora la corriente de línea, no la de línea entre √3. La potencia del banco en V no es 2·S sino:</p>
                    <Formula tex={String.raw`S_V = \sqrt3\,S_1`} />
                    <p>Es el 57,7 % de lo que daban los tres y el 86,6 % de la potencia instalada en los dos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo con dos lados con transformador y el tercero abierto">
                    {[
                      { a: { x: 240, y: 50 }, b: { x: 110, y: 260 } },
                      { a: { x: 240, y: 50 }, b: { x: 370, y: 260 } },
                    ].map(({ a, b }, k) => (
                      <g key={k}>
                        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.curve} strokeWidth={3} />
                        <circle cx={q((a.x + b.x) / 2)} cy={q((a.y + b.y) / 2)} r={18} fill="#fffef7" stroke={C.curve} strokeWidth={2.4} />
                        <text x={q((a.x + b.x) / 2)} y={q((a.y + b.y) / 2) + 5} textAnchor="middle" fontSize={13} fill={C.curve}>
                          S₁
                        </text>
                      </g>
                    ))}
                    <line x1={110} y1={260} x2={370} y2={260} stroke={C.derivative} strokeWidth={2} strokeDasharray="7 6" />
                    <text x={240} y={286} textAnchor="middle" fontSize={13} fill={C.derivative}>lado abierto</text>
                    {[{ x: 240, y: 50 }, { x: 110, y: 260 }, { x: 370, y: 260 }].map((p, k) => (
                      <circle key={k} cx={p.x} cy={p.y} r={5} fill={C.ink} />
                    ))}
                    {beat >= 1 && (
                      <text x={240} y={186} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        S = √3 · S₁
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · un devanado con una toma">Autotransformador</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Un solo devanado con una toma intermedia: parte de la potencia pasa a la carga directamente, por conducción, y solo el resto por inducción. La parte que se transforma de verdad es:</p>
                  <Formula tex={String.raw`S_{propia} = S_{paso}\left(1 - \frac{U_2}{U_1}\right)`} />
                  <p>Con la misma potencia de paso es más pequeño, más barato y con menos pérdidas que uno de dos devanados.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>La ventaja solo es grande si las dos tensiones son parecidas (relación cercana a 1), como al unir dos redes de transporte. A cambio, no aísla los dos lados: un defecto puede llevar la tensión de alta a la baja, así que es menos seguro. Y su impedancia de cortocircuito es menor.</p>
                  <Note tone="red">No se usa para bajar a la tensión de consumo: ahí manda la seguridad del aislamiento galvánico.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Autotransformador: un devanado con toma intermedia que comparte la corriente">
                  <rect x={196} y={40} width={22} height={240} rx={4} fill="#d9d4c3" stroke={C.ink} strokeWidth={1.2} />
                  <Coil cx={207} y0={60} y1={260} turns={12} color={C.curve} width={40} />
                  <line x1={187} y1={66} x2={90} y2={66} stroke={C.curve} strokeWidth={2} />
                  <line x1={187} y1={254} x2={90} y2={254} stroke={C.ink} strokeWidth={2} />
                  <line x1={227} y1={160} x2={370} y2={160} stroke={C.point} strokeWidth={2} />
                  <line x1={227} y1={254} x2={370} y2={254} stroke={C.ink} strokeWidth={2} />
                  <text x={80} y={165} textAnchor="end" fontSize={14} fill={C.curve}>U₁</text>
                  <text x={382} y={210} fontSize={14} fill={C.point}>U₂</text>
                  <line x1={90} y1={66} x2={90} y2={254} stroke={C.curve} strokeDasharray="4 4" />
                  <line x1={370} y1={160} x2={370} y2={254} stroke={C.point} strokeDasharray="4 4" />
                  {beat >= 1 && (
                    <g>
                      <Arrow x1={300} y1={140} x2={250} y2={140} color={C.derivative} />
                      <text x={300} y={128} textAnchor="middle" fontSize={12} fill={C.derivative}>sin aislamiento entre lados</text>
                    </g>
                  )}
                  <text x={240} y={306} textAnchor="middle" fontSize={13} fill={C.ink}>parte común del devanado: lleva I₂ − I₁</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
