"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 5. Los plásticos.
 *  Lección de explicación con simulador mecánico y cámara térmica interactiva (sin pregunta de memoria). */

const chainPath = (x: number, y: number, len: number, amp: number, phase = 0) =>
  `M${q(x)},${q(y)} ` +
  Array.from(
    { length: 8 },
    (_, k) =>
      `Q${q(x + ((k + 0.5) * len) / 8)},${q(y + (k % 2 === phase ? amp : -amp))} ${q(x + ((k + 1) * len) / 8)},${q(y)}`,
  ).join(" ");

const LINKS = [
  [0.2, 0],
  [0.55, 0],
  [0.35, 1],
  [0.8, 1],
  [0.15, 2],
  [0.65, 2],
] as const;

function PolymerChains({
  x,
  y,
  len,
  spread,
  links,
  color,
}: {
  x: number;
  y: number;
  len: number;
  spread: number;
  links: boolean;
  color: string;
}) {
  return (
    <g pointerEvents="none">
      {[0, 1, 2, 3].map((k) => (
        <path
          key={k}
          d={chainPath(x + (k % 2) * spread, y + k * 21, len, 5.5, k % 2)}
          fill="none"
          stroke={color}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ))}
      {links &&
        LINKS.map(([t, row]) => (
          <line
            key={`${t}-${row}`}
            x1={q(x + t * len)}
            x2={q(x + t * len)}
            y1={y + row * 21}
            y2={y + (row + 1) * 21}
            stroke={TPAL.ink}
            strokeWidth={2}
          />
        ))}
    </g>
  );
}

export default function L19Plasticos() {
  const svgId = useTecId();
  const [stretched, setStretched] = useState(false);
  const [heated, setHeated] = useState(true);

  const pages: NotebookPage[] = [
    {
      title: "Materiales hechos de cadenas",
      beats: 2,
      tutor: {
        say: ["Un plástico está formado por moléculas larguísimas, como cadenas, llamadas polímeros."],
        doubts: [{ id: "origen", label: "¿De dónde salen?", message: "La mayoría, del petróleo. Hay bioplásticos hechos de almidón o caña de azúcar, pero son todavía minoría." }],
      },
    },
    {
      title: "Tres familias",
      beats: 3,
      tutor: {
        say: ["Lo que distingue a cada familia es cómo se unen sus cadenas."],
        doubts: [{ id: "codigo", label: "¿Qué es el número del triángulo?", message: "Identifica el plástico para reciclarlo: el 1 es PET, el 3 es PVC, el 5 es polipropileno." }],
      },
    },
    {
      title: "Qué hace el calor",
      beats: 2,
      tutor: {
        say: ["Al calentar, el termoplástico se ablanda y el termoestable no: por eso solo el primero se recicla fundiéndolo."],
        doubts: [{ id: "asa", label: "¿De qué es el asa de una cacerola?", message: "De un termoestable, como la baquelita: aguanta el calor del fuego sin ablandarse." }],
      },
    },
  ];

  const resetAll = () => {
    setStretched(false);
    setHeated(true);
  };

  return (
    <Notebook lessonId="tec1-19" title="Los plásticos" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L19Body
          svgId={svgId}
          page={page}
          beat={beat}
          stretched={stretched}
          setStretched={setStretched}
          heated={heated}
          setHeated={setHeated}
        />
      )}
    </Notebook>
  );
}

function L19Body({
  svgId,
  page,
  beat,
  stretched,
  setStretched,
  heated,
  setHeated,
}: {
  svgId: string;
  page: number;
  beat: number;
  stretched: boolean;
  setStretched: (v: boolean | ((p: boolean) => boolean)) => void;
  heated: boolean;
  setHeated: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const clock = useLiveClock(page === 0 || (page === 2 && heated), 1);
  const stretchAnim = useTween(stretched ? 1 : 0, `${page}-${stretched}`);
  const heatAnim = useTween(heated ? 1 : 0, `${page}-${heated}`);

  if (page === 0) {
    const wave = q(Math.sin(clock * 1.8) * 6);
    return (
      <>
        <PageHeading eyebrow="Explicar; polímeros">Materiales hechos de cadenas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Ligeros, baratos, aislantes, impermeables y fáciles de moldear gracias a sus largas cadenas de polímero.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Inconveniente: tardan cientos de años en degradarse y contaminan si no se recogen bien.</p>
              <Note tone="blue">Su gran durabilidad es una ventaja al usarlos y un problema al desecharlos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadenas de polímero y tiempo de degradación">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Microestructura · polímeros" />

              <rect x={44} y={54} width={392} height={138} rx={10} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <PolymerChains x={100} y={84} spread={q(10 + wave)} len={260} links={false} color={TPAL.blueprint} />
              <Badge x={240} y={176} text="MILES DE ESLABONES EN CADENA (POLÍMERO)" tone="blue" />

              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={44} y={210} width={392} height={74} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
                  <text x={60} y={232} fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
                    DEGRADACIÓN EN EL MEDIO NATURAL
                  </text>
                  <rect x={60} y={244} width={360} height={14} rx={4} fill="#ffffff" stroke={TPAL.warn} strokeWidth={0.9} />
                  <rect x={62} y={246} width={16} height={10} rx={3} fill={TPAL.ok} />
                  <rect x={80} y={246} width={338} height={10} rx={3} fill={TPAL.warn} fillOpacity={0.75} />
                  <text x={60} y={274} fontSize={9.5} fill={TPAL.muted}>
                    Papel: meses · Botella PET: hasta 450 años
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const tpLen = q(108 + stretchAnim * 16);
    const elLen = q(92 + stretchAnim * 34);
    const elAmp = q(7 - stretchAnim * 4.5);

    return (
      <>
        <PageHeading eyebrow="Explicar; cadenas sueltas, en red o elásticas">Tres familias</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Termoplásticos: cadenas sueltas que pueden deslizarse (PET, PVC, polietileno).</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Termoestables: cadenas trabadas en una red rígida que no se desliza (baquelita, epoxi).</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Elastómeros: cadenas enrolladas con pocas uniones; se estiran mucho y recuperan su forma (caucho, silicona).</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres familias de plásticos comparadas bajo estiramiento">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Estructura molecular · estira las muestras" />

              {/* Termoplástico */}
              <rect x={22} y={50} width={138} height={198} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
              <text x={91} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprint}>
                Termoplástico
              </text>
              <PolymerChains x={34} y={102} len={tpLen} spread={q(8 + stretchAnim * 10)} links={false} color={TPAL.blueprint} />
              <Badge x={91} y={228} text="Cadenas sueltas" tone="blue" w={116} />

              {/* Termoestable */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={171} y={50} width={138} height={198} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
                  <text x={240} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
                    Termoestable
                  </text>
                  <PolymerChains x={186} y={102} len={108} spread={0} links color={TPAL.warn} />
                  <Badge x={240} y={228} text="Red rígida fija" tone="warn" w={116} />
                </g>
              )}

              {/* Elastómero */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={320} y={50} width={138} height={198} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
                  <text x={389} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                    Elastómero
                  </text>
                  {[0, 1, 2].map((k) => (
                    <path
                      key={k}
                      d={chainPath(330, 108 + k * 28, elLen, elAmp, k % 2)}
                      fill="none"
                      stroke={TPAL.ok}
                      strokeWidth={2.4}
                    />
                  ))}
                  <line x1={372} x2={372} y1={108} y2={136} stroke={TPAL.ink} strokeWidth={1.8} />
                  <line x1={404} x2={404} y1={136} y2={164} stroke={TPAL.ink} strokeWidth={1.8} />
                  <Badge x={389} y={228} text={stretched ? "Se estira elástico" : "Pocas uniones"} tone="ok" w={116} />
                </g>
              )}

              <ToggleChip
                x={22}
                y={272}
                w={186}
                label={stretched ? "Soltar muestras" : "Estirar muestras"}
                active={stretched}
                color={TPAL.ok}
                ariaLabel="Simular estiramiento de las tres familias de plásticos"
                onClick={() => setStretched((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const heatShift = q(heatAnim * 16);
  const flameBob = heated ? q(Math.sin(clock * 6) * 3) : 0;

  return (
    <>
      <PageHeading eyebrow="Explicar; ablandarse o quemarse">Qué hace el calor</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>En el termoplástico, el calor separa sus cadenas sueltas: se ablanda y puede moldearse de nuevo para reciclarlo.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>En el termoestable, los enlaces cruzados impiden que las cadenas se separen: no funde y, si sube mucho la temperatura, se carboniza.</p>
            <Note tone="blue">Termoplástico: reciclable por fusión. Termoestable: no funde.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cámara térmica interactiva comparando termoplástico y termoestable">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Cámara térmica · controla la temperatura" />

            {/* Cámara izquierda: Termoplástico */}
            <rect x={28} y={50} width={204} height={206} rx={8} fill={heated ? "#eff6ff" : "#ffffff"} stroke={TPAL.blueprint} strokeWidth={1.4} />
            <text x={130} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprint}>
              Termoplástico
            </text>
            <PolymerChains x={66} y={96} len={128} spread={q(4 + heatShift)} links={false} color={TPAL.blueprint} />
            {heated && (
              <g pointerEvents="none" transform={`translate(0 ${flameBob})`}>
                <path d="M76,204 q10,-14 20,0 t20,0 M130,204 q10,-14 20,0 t20,0" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
              </g>
            )}
            <Badge x={130} y={234} text={heated ? "Se ablanda y fluye (reciclable)" : "Sólido a 20 °C"} tone="blue" w={180} />

            {/* Cámara derecha: Termoestable */}
            {beat >= 1 && (
              <g pointerEvents="none">
                <rect x={248} y={50} width={204} height={206} rx={8} fill={heated ? TPAL.warnSoft : "#ffffff"} stroke={TPAL.warn} strokeWidth={1.4} />
                <text x={350} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
                  Termoestable
                </text>
                <PolymerChains x={286} y={96} len={128} spread={0} links color={heated ? "#475569" : TPAL.warn} />
                {heated && (
                  <g transform={`translate(0 ${flameBob})`}>
                    <path d="M296,204 q10,-14 20,0 t20,0 M350,204 q10,-14 20,0 t20,0" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
                  </g>
                )}
                <Badge x={350} y={234} text={heated ? "No funde: se quema" : "Red rígida a 20 °C"} tone="warn" w={180} />
              </g>
            )}

            <ToggleChip
              x={28}
              y={274}
              w={210}
              label={heated ? "Temperatura: 180 °C (caliente)" : "Temperatura: 20 °C (frío)"}
              active={heated}
              color={TPAL.warn}
              ariaLabel="Calentar o enfriar la cámara térmica de plásticos"
              onClick={() => setHeated((v) => !v)}
            />
            <Badge x={452} y={286} text={heated ? "Ensayo térmico activo" : "En reposo"} tone={heated ? "warn" : "neutral"} anchor="end" />
          </svg>
        </div>
      </div>
    </>
  );
}
