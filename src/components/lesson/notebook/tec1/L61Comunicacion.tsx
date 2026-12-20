"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 3. Comunicación digital y transmisión de datos. */

/** Reto: la conexión más lenta con la que un vídeo de 600 MB baja en un minuto o menos (100 Mb/s). */
export const FILE_MB = 600;
export const LIMIT_S = 60;
export const LINKS = [
  { name: "ADSL", speed: 10 },
  { name: "4G", speed: 20 },
  { name: "wifi antiguo", speed: 50 },
  { name: "fibra básica", speed: 100 },
  { name: "fibra", speed: 300 },
  { name: "fibra rápida", speed: 600 },
] as const;
/** Segundos para bajar un archivo: MB · 8 = Mb, entre Mb/s. */
export const seconds = (mb: number, speed: number) => (mb * 8) / speed;

type State = { link: number; checked: boolean };
const INITIAL: State = { link: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const link = typeof s.link === "number" && Number.isInteger(s.link) && s.link >= 0 && s.link < LINKS.length ? s.link : INITIAL.link;
  return { link, checked: s.checked === true };
};

export function checkDownload(link: number) {
  const { name, speed } = LINKS[link];
  const t = seconds(FILE_MB, speed);
  const calc = `600 · 8 ÷ ${speed} ${plainRelation(t, 1)} s`;
  if (t > LIMIT_S) return { ok: false, message: `Con ${name} (${speed} Mb/s): t = ${calc}, más de un minuto.` };
  const slower = LINKS[link - 1];
  if (slower && seconds(FILE_MB, slower.speed) <= LIMIT_S) return { ok: false, message: `Con ${name}: t = ${calc}. Llega, pero hay una conexión más lenta que también basta.` };
  return { ok: true, message: `Conseguido: con ${name}, t = ${calc}, menos de un minuto. Con la anterior, de ${LINKS[link - 1]?.speed ?? 0} Mb/s, tardaría ${num(seconds(FILE_MB, LINKS[link - 1]?.speed ?? 1))} s.` };
}

function L61Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const clock = useLiveClock(true, 1.3);

  if (page === 0) {
    const bitX = 148 + ((clock * 90) % 184);
    const wavePulse = (k: number) => 0.35 + 0.65 * Math.abs(Math.sin(clock * 2.5 - k * 0.8));

    return (
      <>
        <PageHeading eyebrow="Explicar; con cable y sin cable">Emisor, canal y receptor</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El emisor envía bits por un canal hasta el receptor. Con cable: par trenzado (ethernet), coaxial o fibra óptica. Más estables y rápidas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Sin cable, por ondas: wifi, Bluetooth, datos móviles (4G, 5G) y NFC. Más cómodas, pero con más interferencias.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Emisor y receptor unidos por cable o por ondas">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CANAL CON CABLE VS ONDAS" />

              <rect x={22} y={44} width={436} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              <IsoBlock x={36} y={96} w={104} h={56} dx={5} dy={-4} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <text x={88} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.blueprintDark}>
                emisor
              </text>

              <IsoBlock x={340} y={96} w={104} h={56} dx={5} dy={-4} frontFill={TPAL.okSoft} topFill="#d1fae5" sideFill="#a7f3d0" stroke={TPAL.ok} />
              <text x={392} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
                receptor
              </text>

              {/* Canal cableado con pulsos de luz */}
              <line x1={144} x2={336} y1={116} y2={116} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
              <line x1={144} x2={336} y1={116} y2={116} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="5 7" strokeDashoffset={q(-clock * 46)} />
              <circle cx={q(bitX)} cy={116} r={4} fill={TPAL.warn} />
              <Badge x={240} y={84} text="cable: ethernet, coaxial, fibra" tone="warn" w={194} />

              {/* Canal inalámbrico */}
              {beat >= 1 && (
                <g>
                  {[0, 1, 2].map((k) => (
                    <path
                      key={k}
                      d={`M${198 + k * 24},${194 - k * 6} q13,${18 + k * 6} 0,${36 + k * 12}`}
                      fill="none"
                      stroke={TPAL.ok}
                      strokeWidth={2.4}
                      strokeOpacity={q(wavePulse(k))}
                      strokeLinecap="round"
                    />
                  ))}
                  <Badge x={240} y={266} text="ondas: wifi, Bluetooth, 4G y 5G" tone="ok" w={212} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const travel = Math.min(1, (clock * 0.4) % 1.25);
    return (
      <>
        <PageHeading eyebrow="Explicar; trocear, enviar, juntar">Cómo viaja un archivo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El archivo se divide en paquetes numerados. Cada uno puede ir por un camino distinto de la red.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>En el destino se ordenan por su número y se vuelve a montar el archivo.</p>
              <Note tone="blue">Tiempo de descarga = tamaño en bits ÷ velocidad en bits por segundo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un archivo se divide en paquetes que se juntan en el destino">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CONMUTACIÓN POR PAQUETES" />

              <rect x={22} y={44} width={436} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              <IsoBlock x={36} y={136} w={78} h={56} dx={5} dy={-4} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <text x={75} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
                archivo
              </text>

              {[1, 2, 3, 4].map((k) => {
                const startX = 148 + k * 28;
                const startY = 68 + ((k * 64) % 176);
                const endX = 342 + ((k - 1) % 2) * 44;
                const endY = 132 + Math.floor((k - 1) / 2) * 34;
                const x = beat >= 1 ? startX + (endX - startX) * travel : startX;
                const y = beat >= 1 ? startY + (endY - startY) * travel : startY;
                return (
                  <g key={k}>
                    <rect x={q(x)} y={q(y)} width={36} height={26} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
                    <text x={q(x + 18)} y={q(y + 17)} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
                      {k}
                    </text>
                  </g>
                );
              })}

              {beat >= 1 && <Badge x={384} y={232} text="archivo montado (1-2-3-4)" tone="ok" w={164} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkDownload(state.link) : null;
  const solved = result?.ok === true;
  const { name, speed } = LINKS[state.link];
  const dlSec = seconds(FILE_MB, speed);
  const tx = (s: number) => 60 + (Math.min(s, 480) / 480) * 356;
  const within = dlSec <= LIMIT_S;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Baja el vídeo en un minuto</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un vídeo de 600 MB tiene que bajar en un minuto o menos. Elige la conexión más lenta, y más barata, que lo consigue.</p>
          <p className="nb-caption">Pulsa la conexión para cambiarla. La barra muestra el tiempo de descarga.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir la conexión para bajar un vídeo en un minuto">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DESCARGA DE 600 MB · LÍMITE 1 MINUTO" />

            <rect x={22} y={40} width={436} height={258} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            <SvgButton
              x={124}
              y={52}
              w={232}
              h={32}
              label={`${name}; ${speed} Mb/s`}
              aria={`conexión: ${name}, ${speed} Mb/s`}
              onPress={() => setState((s) => ({ link: (s.link + 1) % LINKS.length, checked: false }))}
              color={TPAL.blueprint}
            />

            {/* Tubería animada cuya velocidad visual escala con Mb/s */}
            <line x1={60} x2={416} y1={108} y2={108} stroke={TPAL.panelBorder} strokeWidth={8} strokeLinecap="round" />
            <line
              x1={60}
              x2={416}
              y1={108}
              y2={108}
              stroke={within ? TPAL.ok : TPAL.warn}
              strokeWidth={4}
              strokeDasharray="6 10"
              strokeDashoffset={q(-clock * Math.min(180, 14 + speed * 0.45))}
              strokeLinecap="round"
            />

            <Badge x={240} y={144} text={`t = 600 · 8 ÷ ${speed} ${plainRelation(dlSec, 1)} s`} tone={solved || within ? "ok" : "warn"} w={224} />

            {/* Barra de tiempo frente al límite de 60 s */}
            <rect x={60} y={170} width={356} height={28} rx={5} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={62}
              y={172}
              width={q(Math.max(4, tx(dlSec) - 62))}
              height={24}
              rx={4}
              fill={solved || within ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            <line x1={q(tx(LIMIT_S))} x2={q(tx(LIMIT_S))} y1={164} y2={206} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
            <Badge x={q(tx(LIMIT_S))} y={222} text="1 min (60 s)" tone="ok" w={92} />

            {[0, 120, 240, 360, 480].map((s) => (
              <text key={s} x={q(tx(s))} y={252} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
                {`${s} s`}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L61Comunicacion() {
  const [state, setState] = useNotebookState("tec1-61", INITIAL, validate);
  const solved = state.checked && checkDownload(state.link).ok;

  const pages: NotebookPage[] = [
    {
      title: "Emisor, canal y receptor",
      beats: 2,
      tutor: {
        say: ["Toda comunicación digital tiene un emisor, un canal y un receptor. Lo que viaja son bits."],
        doubts: [{ id: "fibra", label: "¿Cómo viaja la información por la fibra?", message: "Como pulsos de luz dentro de un hilo de vidrio muy fino: casi no se pierde y es muy rápida." }],
      },
    },
    {
      title: "Cómo viaja un archivo",
      beats: 2,
      tutor: {
        say: ["Un archivo se trocea en paquetes numerados que viajan por la red y se juntan en el destino."],
        doubts: [{ id: "orden", label: "¿Y si llegan desordenados?", message: "Cada paquete lleva su número, así que el receptor los ordena. Si falta uno, lo vuelve a pedir." }],
      },
    },
    {
      title: "Baja el vídeo en un minuto",
      done: solved,
      tutor: {
        say: ["Las velocidades van en megabits por segundo y los archivos en megabytes: 1 byte son 8 bits."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "600 MB son 4800 Mb. ¿Qué velocidad hace falta para bajarlos en 60 s?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-61" title="Comunicación digital y transmisión de datos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L61Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
