"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";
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

export default function L61Comunicacion() {
  const [state, setState] = useNotebookState("tec1-61", INITIAL, validate);
  const result = state.checked ? checkDownload(state.link) : null;
  const solved = result?.ok === true;
  const { name, speed } = LINKS[state.link];
  const t = seconds(FILE_MB, speed);
  const tx = (s: number) => 60 + (Math.min(s, 480) / 480) * 380;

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
    <Notebook lessonId="tec1-61" title="Comunicación digital y transmisión de datos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · con cable y sin cable">Emisor, canal y receptor</PageHeading>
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
                    <Card x={80} y={120} w={110} h={46} label="emisor" color={C.curve} />
                    <Card x={400} y={120} w={110} h={46} label="receptor" color={C.curve} />
                    <line x1={135} x2={345} y1={110} y2={110} stroke={C.secant} strokeWidth={3} />
                    <text x={240} y={100} textAnchor="middle" fontSize={11} fill={C.secant}>
                      cable: ethernet, coaxial, fibra
                    </text>
                    {beat >= 1 &&
                      [0, 1, 2].map((k) => <path key={k} d={`M${200 + k * 22},${190 - k * 6} q12,${18 + k * 6} 0,${36 + k * 12}`} fill="none" stroke={C.tangent} strokeWidth={2} />)}
                    {beat >= 1 && (
                      <text x={240} y={260} textAnchor="middle" fontSize={11} fill={C.tangent}>
                        ondas: wifi, Bluetooth, 4G y 5G
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · trocear, enviar, juntar">Cómo viaja un archivo</PageHeading>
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
                    <rect x={30} y={130} width={80} height={60} rx={6} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={70} y={165} textAnchor="middle" fontSize={12} fill={C.curve}>
                      archivo
                    </text>
                    {[1, 2, 3, 4].map((k) => {
                      const x = beat >= 1 ? 340 + ((k - 1) % 2) * 44 : 150 + k * 30;
                      const y = beat >= 1 ? 130 + Math.floor((k - 1) / 2) * 32 : 60 + ((k * 67) % 200);
                      return (
                        <g key={k}>
                          <rect x={x} y={y} width={38} height={26} rx={4} fill={`${C.secant}22`} stroke={C.secant} />
                          <text x={x + 19} y={y + 17} textAnchor="middle" fontSize={12} fill={C.secant}>
                            {k}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={384} y={214} textAnchor="middle" fontSize={11} fill={C.ink}>
                        archivo montado
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Baja el vídeo en un minuto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vídeo de 600 MB tiene que bajar en un minuto o menos. Elige la conexión más lenta, y más barata, que lo consigue.</p>
                <p className="nb-caption">Pulsa la conexión para cambiarla. La barra muestra el tiempo de descarga.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir la conexión para bajar un vídeo en un minuto">
                  <SvgButton x={130} y={40} w={220} h={32} label={`${name} · ${speed} Mb/s`} aria={`conexión: ${name}, ${speed} Mb/s`} onPress={() => setState((s) => ({ link: (s.link + 1) % LINKS.length, checked: false }))} color={C.curve} />
                  <text x={60} y={124} fontSize={12} fill={C.ink}>
                    {`t = 600 · 8 ÷ ${speed} ${plainRelation(t, 1)} s`}
                  </text>
                  <rect x={60} y={136} width={tx(t) - 60} height={30} fill={`${solved ? C.tangent : t > LIMIT_S ? C.derivative : C.curve}44`} stroke={solved ? C.tangent : t > LIMIT_S ? C.derivative : C.curve} />
                  <line x1={tx(LIMIT_S)} x2={tx(LIMIT_S)} y1={128} y2={176} stroke={C.tangent} strokeDasharray="4 3" />
                  <text x={tx(LIMIT_S)} y={190} textAnchor="middle" fontSize={10} fill={C.tangent}>
                    1 min
                  </text>
                  {[0, 120, 240, 360, 480].map((s) => (
                    <text key={s} x={tx(s)} y={214} textAnchor="middle" fontSize={10} fill={C.muted}>
                      {`${s} s`}
                    </text>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
