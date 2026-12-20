"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 7. Desarrollo tecnológico, ODS y el entorno asturiano.
 *  Lección de explicación: no lleva reto. */

const ODS = [
  { n: 6, name: "agua limpia", sub: "depuradoras, ahorro", color: TPAL.water },
  { n: 7, name: "energía limpia", sub: "renovables", color: "#ca8a04" },
  { n: 9, name: "industria e innovación", sub: "infraestructuras", color: TPAL.warn },
  { n: 11, name: "ciudades sostenibles", sub: "transporte, residuos", color: TPAL.accent },
  { n: 12, name: "consumo responsable", sub: "reducir, reciclar", color: TPAL.ok },
  { n: 13, name: "acción por el clima", sub: "menos emisiones", color: TPAL.blueprint },
];

const ASTURIAS = [
  { label: "minería y siderurgia", sub: "motor histórico, gran impacto", color: TPAL.steelStroke },
  { label: "agua y viento", sub: "hidráulicas y parques eólicos", color: TPAL.blueprint },
  { label: "gestión de residuos", sub: "recogida selectiva (Cogersa)", color: TPAL.ok },
  { label: "recuperar el paisaje", sub: "minas restauradas, patrimonio", color: TPAL.copperMid },
];

function L58Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const t = useLiveClock(page === 2, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; Agenda 2030">La tecnología y los ODS</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Los ODS buscan acabar con la pobreza, cuidar el planeta y garantizar el bienestar. La tecnología aporta soluciones a muchos de ellos.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Por ejemplo: depuradoras para el agua (ODS 6), renovables para la energía (ODS 7) o reciclaje para el consumo responsable (ODS 12).</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis ODS relacionados con la tecnología">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="AGENDA 2030 · SOLUCIONES TECNOLÓGICAS" />

              {ODS.map((o, k) => {
                if (k >= 3 && beat === 0) return null;
                const col = k % 2;
                const row = Math.floor(k / 2);
                const x = 24 + col * 222;
                const y = 44 + row * 84;
                return (
                  <g key={o.n}>
                    <rect x={x} y={y} width={210} height={72} rx={8} fill="#ffffff" stroke={o.color} strokeWidth={1.4} />
                    <rect x={x + 10} y={y + 12} width={34} height={34} rx={6} fill={o.color} />
                    <text x={x + 27} y={y + 34} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">
                      {o.n}
                    </text>
                    <text x={x + 54} y={y + 28} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                      {o.name}
                    </text>
                    <text x={x + 54} y={y + 48} fontSize={10} fill={TPAL.muted}>
                      {o.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; preguntas antes y después">Una tecnología con ética</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Antes de crear: ¿a quién beneficia? ¿Quién puede salir perjudicado? ¿Qué residuos genera? ¿Se puede reparar?</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Antes de comprar o usar: ¿lo necesito? ¿Cuánto durará? ¿Qué haré con él cuando deje de funcionar?</p>
              <Note tone="blue">Un aparato que dura 10 años y se repara genera menos residuos que cinco que duran 2.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Preguntas éticas al diseñar y al usar">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="EVALUACIÓN ÉTICA DEL CICLO COMPLETO" />

              <rect x={24} y={44} width={432} height={74} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
              <Badge x={94} y={81} text="al diseñar" tone="blue" w={104} />
              <text x={294} y={85} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                ¿a quién beneficia? ¿qué residuos deja?
              </text>

              {beat >= 1 && (
                <g>
                  <rect x={24} y={130} width={432} height={74} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
                  <Badge x={106} y={167} text="al comprar y usar" tone="ok" w={130} />
                  <text x={312} y={171} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                    ¿lo necesito? ¿cuánto durará?
                  </text>

                  {/* Comparativa 1×10 años vs 5×2 años */}
                  <rect x={24} y={216} width={432} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <rect x={42} y={228} width={170} height={22} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
                  <text x={127} y={243} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
                    1 aparato × 10 años
                  </text>
                  {[0, 1, 2, 3, 4].map((k) => (
                    <rect key={k} x={42 + k * 35} y={258} width={30} height={22} rx={3} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.2} />
                  ))}
                  <text x={338} y={273} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
                    5 aparatos × 2 años = 5× residuos
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const rotorDeg = q(t * 72);
  return (
    <>
      <PageHeading eyebrow="Explicar; de la industria a la transición">La tecnología en el entorno asturiano</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>La minería del carbón y la siderurgia fueron el motor de la industria asturiana, con un gran impacto en el paisaje y el aire. El agua y el viento se aprovechan en centrales hidráulicas y parques eólicos.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Hoy el consorcio público Cogersa gestiona la recogida selectiva y el reciclaje, y se restauran antiguas minas y se conserva el patrimonio industrial.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Industria, energía, residuos y paisaje en Asturias">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRANSICIÓN TECNOLÓGICA EN ASTURIAS" />

            {ASTURIAS.map((a, k) => {
              if (k >= 2 && beat === 0) return null;
              const y = 44 + k * 64;
              return (
                <g key={a.label}>
                  <rect x={24} y={y} width={432} height={54} rx={8} fill="#ffffff" stroke={a.color} strokeWidth={1.4} />
                  {/* Aerogenerador animado en la estación eólica/hidráulica */}
                  {k === 1 && (
                    <g>
                      <line x1={52} y1={y + 24} x2={52} y2={y + 48} stroke={TPAL.blueprint} strokeWidth={2.4} />
                      <g transform={`translate(52, ${y + 24}) rotate(${rotorDeg})`}>
                        {[0, 120, 240].map((deg) => (
                          <line
                            key={deg}
                            x1={0}
                            y1={0}
                            x2={0}
                            y2={-13}
                            stroke={TPAL.blueprint}
                            strokeWidth={2}
                            strokeLinecap="round"
                            transform={`rotate(${deg})`}
                          />
                        ))}
                        <circle cx={0} cy={0} r={2.5} fill={TPAL.ink} />
                      </g>
                    </g>
                  )}
                  <Badge x={k === 1 ? 168 : 138} y={y + 27} text={a.label} tone={k === 1 ? "blue" : k === 2 ? "ok" : "neutral"} w={172} />
                  <text x={352} y={y + 31} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TPAL.muted}>
                    {a.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L58ODS() {
  const pages: NotebookPage[] = [
    {
      title: "La tecnología y los ODS",
      beats: 2,
      tutor: {
        say: ["Los Objetivos de Desarrollo Sostenible son 17 metas de las Naciones Unidas para la Agenda 2030."],
        doubts: [{ id: "varios", label: "¿Una tecnología puede servir a varios ODS?", message: "Sí: un parque eólico ayuda a la energía limpia y a la acción por el clima a la vez." }],
      },
    },
    {
      title: "Una tecnología con ética",
      beats: 2,
      tutor: {
        say: ["Antes de crear algo, y antes de comprarlo, conviene hacerse algunas preguntas."],
        doubts: [{ id: "quien", label: "¿Quién decide si es ético?", message: "Todos los que participan: quien diseña, quien fabrica, quien compra y las leyes que lo regulan." }],
      },
    },
    {
      title: "La tecnología en el entorno asturiano",
      beats: 2,
      tutor: {
        say: ["Asturias tiene una larga historia industrial y hoy vive una transición hacia un modelo más sostenible."],
        doubts: [{ id: "concejo", label: "¿Y en mi concejo?", message: "Busca qué industria, central, depuradora o punto limpio tienes cerca y a qué ODS contribuye." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-58" title="Desarrollo tecnológico, ODS y el entorno asturiano" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L58Body page={page} beat={beat} />}
    </Notebook>
  );
}
