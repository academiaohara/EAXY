"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Aparato, Bus, Marco, tinte, type TipoAparato } from "./hardware";
import { Encargos, Papel, esLista } from "./sistema";
import { CLASES_9, ENCARGOS_9, LEVEL_6, checkR9, renglones } from "./tema6";
import { F09_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 9. Seguridad y mantenimiento. */

type State = { c: string[]; checked: boolean };
const INITIAL: State = { c: ENCARGOS_9.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.c, ENCARGOS_9.length, CLASES_9) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

/** Virus: círculo con púas. */
const Virus = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} stroke={CAL.bad} strokeWidth={2.2} strokeLinecap="round">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 -9 V -14" />)}
    <circle r={9} fill={CAL.badTint} />
  </g>
);

/** Escudo de protección centrado en (x, y). */
const Escudo = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -26 L 21 -18 V 2 C 21 15 11 23 0 28 C -11 23 -21 15 -21 2 V -18 Z" fill={CAL.okTint} stroke={CAL.ok} strokeWidth={2} strokeLinejoin="round" />
    <path d="M -9 1 l 6 8 l 13 -16" fill="none" stroke={CAL.ok} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

function VirusFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un virus se copia de un fichero a otros; el antivirus revisa los ficheros que se abren">
      <Marco x={14} y={12} w={452} h={138} n="Virus" color={CAL.bad} size={21}>
        <Papel x={50} y={58} s={2.4} />
        <Virus x={72} y={98} />
        <Bus x1={114} y1={84} x2={196} y2={84} g={13} color={CAL.bad} />
        <T x={155} y={124} size={19} bold color={CAL.bad}>se copia</T>
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <Papel x={222 + k * 78} y={58} s={2.4} />
            <Virus x={244 + k * 78} y={98} />
          </g>
        ))}
      </Marco>
      {beat >= 1 && (
        <Marco x={14} y={166} w={452} h={142} n="Antivirus" color={CAL.ok} size={21}>
          <Papel x={40} y={212} s={2.4} />
          <Bus x1={92} y1={238} x2={136} y2={238} g={13} color={CAL.muted} />
          <Escudo x={178} y={236} s={1.35} />
          <T x={224} y={222} size={20} anchor="start">compara lo que se abre</T>
          <T x={224} y={250} size={20} anchor="start">con los virus que conoce:</T>
          <T x={224} y={280} size={20} bold anchor="start" color={CAL.ok}>hay que actualizarlo</T>
        </Marco>
      )}
    </Hoja>
  );
}

const CONEXIONES = [
  { a: "salientes: las pides tú", b: "por ejemplo, abrir una página", c: CAL.ok },
  { a: "entrantes: las pide otro equipo", b: "son las más peligrosas", c: CAL.bad },
];

function CortafuegosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un programa espía envía datos hacia fuera; el cortafuegos controla las conexiones que entran y salen">
      <Aparato t="portatil" x={76} y={76} s={1.9} n="tu ordenador" size={19} />
      <Aparato t="nube" x={398} y={76} s={2} />
      <T x={398} y={84} size={21} bold color={CAL.f}>red</T>
      {beat === 0 ? (
        <>
          <Bus x1={146} y1={82} x2={330} y2={82} g={14} color={CAL.bad} />
          <T x={238} y={56} size={20} bold color={CAL.bad}>tus datos</T>
          <T x={240} y={206} size={24} bold color={CAL.bad}>programa espía</T>
          <T x={240} y={238} size={20}>páginas que visitas, contactos, programas…</T>
          <T x={240} y={286} size={21} bold color={CAL.ok}>lo combate el anti-spyware</T>
        </>
      ) : (
        <>
          {[0, 1, 2, 3, 4].map((f) => [0, 1].map((c) => <rect key={`${f}${c}`} x={216 + c * 24 - (f % 2) * 8} y={18 + f * 23} width={24} height={23} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.6} />))}
          <Bus x1={146} y1={52} x2={202} y2={52} g={12} color={CAL.ok} />
          <Bus x1={272} y1={52} x2={330} y2={52} g={12} color={CAL.ok} />
          <Bus x1={332} y1={104} x2={272} y2={104} g={12} color={CAL.bad} />
          <T x={236} y={160} size={21} bold color={CAL.bad}>cortafuegos</T>
          {CONEXIONES.map((x, k) => (
            <g key={x.a}>
              <rect x={30} y={180 + k * 68} width={420} height={60} rx={8} fill={tinte(x.c)} stroke={x.c} strokeWidth={1.5} />
              <T x={240} y={205 + k * 68} size={21} bold color={x.c}>{x.a}</T>
              <T x={240} y={230 + k * 68} size={19} color={CAL.muted}>{x.b}</T>
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

const CUIDADOS: { n: string; d: string; t: TipoAparato; c: string }[] = [
  { n: "Actualizar", d: "S.O., programas, drivers y antivirus", t: "portatil", c: CAL.f },
  { n: "Cuidar el disco", d: "liberar espacio y desfragmentar", t: "hdd", c: CAL.g },
  { n: "Copias de seguridad", d: "a menudo, y en otro aparato", t: "usb", c: CAL.ok },
];

function MantenerFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Mantenimiento: actualizar, cuidar el disco y hacer copias de seguridad">
      {CUIDADOS.slice(0, beat + 1).map((d, k) => (
        <g key={d.n}>
          <rect x={14} y={14 + k * 100} width={452} height={90} rx={9} fill={tinte(d.c)} stroke={d.c} strokeWidth={1.5} />
          <Aparato t={d.t} x={76} y={59 + k * 100} s={1.45} />
          <T x={142} y={54 + k * 100} size={22} bold anchor="start" color={d.c}>{d.n}</T>
          <T x={142} y={82 + k * 100} size={19} anchor="start" color={CAL.muted}>{d.d}</T>
        </g>
      ))}
    </Hoja>
  );
}

export default function F09Seguridad() {
  const [state, setState] = useNotebookState("inf6-09", INITIAL, validate);
  const result = state.checked ? checkR9(state.c) : null;
  return (
    <Leccion
      id="inf6-09"
      title="Seguridad y mantenimiento"
      level={LEVEL_6}
      dudas={F09_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Virus y antivirus",
          eyebrow: "programas que se copian solos",
          figura: (beat) => <VirusFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>virus</strong> es un programa malintencionado que altera el funcionamiento del ordenador. Se activa al abrir un fichero infectado y se copia en otros. Puede haberlos en cualquier S.O.</p>,
            <p key="b">El <strong>antivirus</strong> está siempre en memoria y busca virus conocidos en cada fichero que se abre. Si no se actualiza, no reconoce los nuevos.</p>,
          ],
        },
        {
          titulo: "Espías y cortafuegos",
          eyebrow: "lo que entra y sale por la red",
          figura: (beat) => <CortafuegosFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>programa espía</strong> (<em>spyware</em>) recopila lo que haces y lo envía. También hay programas legales que envían datos de uso sin mala intención.</p>,
            <div key="b">
              <p>El <strong>cortafuegos</strong> controla las conexiones de red. No revisa ficheros, así que no sustituye al antivirus.</p>
              <Note>Ninguna de estas herramientas forma parte del S.O. propiamente dicho, aunque muchos sistemas ya las traigan.</Note>
            </div>,
          ],
        },
        {
          titulo: "Mantener el ordenador",
          eyebrow: "tres costumbres",
          figura: (beat) => <MantenerFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Actualizar</strong> corrige fallos y problemas de seguridad.</p>,
            <p key="b">En un disco duro, los ficheros acaban partidos en trozos separados. <strong>Desfragmentar</strong> los vuelve a juntar y se leen antes. En un SSD no hace falta.</p>,
            <p key="c">La <strong>copia de seguridad</strong> permite recuperar tus ficheros si el disco se estropea.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: verdadero o falso",
        lead: "«Teniendo instalado un cortafuegos ya no hace falta un antivirus.» El acierto suma 0,25 y el fallo resta 0,125.",
        caption: "Una frase con dos partes solo es verdadera si lo son las dos.",
        steps: [
          { tex: renglones("cortafuegos: conexiones", "antivirus: ficheros"), reason: "Escribimos de qué se ocupa cada uno." },
          { tex: renglones("un USB infectado no usa la red"), reason: "Buscamos un caso en el que falle la frase." },
          { tex: renglones("el cortafuegos no lo ve: falsa"), reason: "Con un solo caso en contra, la frase es falsa." },
        ],
      }}
      reto={{
        titulo: "Reto: elige la herramienta",
        lead: "Para cada situación, elige lo que habría que tener.",
        caption: "Pulsa la ficha de cada fila para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco situaciones y la herramienta que hace falta en cada una" interactive>
            <Encargos encargos={ENCARGOS_9} clases={CLASES_9} valor={state.c} ok={result?.ok} ancho={158} size={18} onCambia={(c) => setState({ c, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
