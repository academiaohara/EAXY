"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";
import { Aparato, Cable, Marco, Ondas, tinte, type TipoAparato } from "./hardware";
import { EQUIPOS_7, LEVEL_5, NADA, checkR7, renglones, siguiente } from "./tema5";
import { E07_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 7. Redes: switch, router y tipos de red. */

type State = { e: string[]; checked: boolean };
const INITIAL: State = { e: [NADA, NADA, NADA], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.e) && s.e.length === 3 && s.e.every((v) => (EQUIPOS_7 as readonly string[]).includes(v)) ? { e: s.e, checked: s.checked === true } : INITIAL;
};

function InterfazFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un ordenador conectado por cable Ethernet y otro por WiFi">
      <Marco x={14} y={14} w={452} h={132} n="Ethernet" color={CAL.f} size={20}>
        <Aparato t="pc" x={80} y={88} s={1.4} />
        <Cable x1={126} y1={96} x2={356} y2={96} />
        <rect x={214} y={84} width={34} height={24} rx={3} fill={CAL.fTint} stroke="#334155" strokeWidth={1.6} />
        <path d="M 248 90 h 12 v 12 h -12" fill="#e0b04a" stroke="#334155" strokeWidth={1.4} />
        <T x={236} y={132} size={18} color={CAL.muted}>cable y conector</T>
        <Aparato t="router" x={398} y={90} s={1.3} />
      </Marco>
      {beat >= 1 && (
        <Marco x={14} y={164} w={452} h={140} n="WiFi" color={CAL.p} size={20}>
          <Aparato t="portatil" x={80} y={242} s={1.4} />
          <g transform="rotate(90 140 240)"><Ondas x={140} y={240} n={4} r={9} /></g>
          <g transform="rotate(-90 336 240)"><Ondas x={336} y={240} n={4} r={9} /></g>
          <T x={240} y={246} size={18} color={CAL.muted}>antenas</T>
          <Aparato t="router" x={398} y={244} s={1.3} />
        </Marco>
      )}
    </Hoja>
  );
}

function AparatosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un switch une los ordenadores de una sala; un router une esa red con Internet">
      <Marco x={12} y={98} w={286} h={212} n="" color={CAL.ok}>
        {[58, 155, 252].map((x) => <Cable key={x} x1={155} y1={150} x2={x} y2={236} codo={200} />)}
        {[58, 155, 252].map((x) => <Aparato key={x} t="pc" x={x} y={250} />)}
        <Aparato t="switch" x={155} y={152} s={1.3} />
        <T x={66} y={158} size={21} bold color={CAL.ok}>switch</T>
        <T x={155} y={299} size={18} bold color={CAL.ok}>equipos cercanos</T>
      </Marco>
      {beat >= 1 && (
        <>
          <Cable x1={155} y1={134} x2={155} y2={64} />
          <Cable x1={155} y1={56} x2={390} y2={56} />
          <Aparato t="router" x={155} y={50} s={1.3} />
          <T x={66} y={62} size={21} bold color={CAL.f}>router</T>
          <Aparato t="nube" x={398} y={58} s={2} />
          <T x={398} y={66} size={20} bold color={CAL.f}>Internet</T>
          <T x={392} y={142} size={19} bold color={CAL.f}>une redes</T>
          <T x={392} y={166} size={19} bold color={CAL.f}>distintas</T>
        </>
      )}
    </Hoja>
  );
}

function AlcanceFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Redes según su alcance: PAN, LAN y WAN, una dentro de otra">
      {beat >= 2 && (
        <>
          <rect x={10} y={10} width={460} height={300} rx={16} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
          <T x={30} y={40} size={21} bold anchor="start" color={CAL.f}>WAN</T>
          <T x={84} y={40} size={18} anchor="start" color={CAL.muted}>une redes: ciudades, países</T>
          <Aparato t="nube" x={418} y={78} s={1.4} />
        </>
      )}
      {beat >= 1 && (
        <>
          <rect x={30} y={56} width={332} height={236} rx={14} fill="#fff" stroke={CAL.ok} strokeWidth={1.8} />
          <T x={48} y={84} size={21} bold anchor="start" color={CAL.ok}>LAN</T>
          <T x={94} y={84} size={18} anchor="start" color={CAL.muted}>una casa, una oficina</T>
          <Aparato t="router" x={304} y={142} s={1.2} />
          <Aparato t="pc" x={304} y={228} s={1.2} />
        </>
      )}
      <rect x={48} y={102} width={196} height={174} rx={12} fill="#fff" stroke={CAL.p} strokeWidth={1.8} />
      <T x={62} y={130} size={21} bold anchor="start" color={CAL.p}>PAN</T>
      <T x={110} y={130} size={18} anchor="start" color={CAL.muted}>pocos metros</T>
      <Aparato t="portatil" x={106} y={190} s={1.2} />
      <Ondas x={160} y={186} n={2} r={9} />
      <Aparato t="altavoz" x={206} y={188} s={1.1} />
      <T x={146} y={256} size={19} bold color={CAL.p}>Bluetooth</T>
    </Hoja>
  );
}

const DIBUJO_EQUIPO: Record<string, TipoAparato> = { router: "router", switch: "switch", "punto de acceso": "acceso" };
const NOMBRES = ["Aparato de la sala 1", "Aparato de la sala 2", "Aparato de salida"] as const;

export default function E07Redes() {
  const [state, setState] = useNotebookState("inf5-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.e) : null;
  const hueco = (k: number, x: number, y: number) => {
    const v = state.e[k]!;
    const c = result?.ok ? CAL.ok : CAL.p;
    const t = DIBUJO_EQUIPO[v];
    return (
      <g key={k} {...pulsable(`${NOMBRES[k]}: ${v}`, () => setState((s) => ({ e: s.e.map((u, i) => (i === k ? siguiente(EQUIPOS_7 as readonly string[], u) : u)), checked: false })))}>
        <rect x={x - 64} y={y - 32} width={128} height={72} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.7} strokeDasharray={v === NADA ? "6 5" : undefined} />
        {t ? <Aparato t={t} x={x} y={v === "router" ? y - 5 : y - 11} s={0.95} /> : <T x={x} y={y + 13} size={26} bold color={c}>?</T>}
        {t && <T x={x} y={y + 33} size={v.length > 8 ? 16 : 18} bold color={c}>{v}</T>}
      </g>
    );
  };
  return (
    <Leccion
      id="inf5-07"
      title="Redes: switch, router y tipos de red"
      level={LEVEL_5}
      dudas={E07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Con cable o sin él",
          eyebrow: "la interfaz de red",
          figura: (beat) => <InterfazFigure beat={beat} />,
          textos: [
            <p key="a">Una red conecta ordenadores para que compartan datos y aparatos. Cada uno necesita una <strong>interfaz de red</strong>. La de <strong>Ethernet</strong> usa un cable.</p>,
            <p key="b">La de <strong>WiFi</strong> usa una antena, que casi siempre está dentro del aparato. El que da WiFi a una zona es el <strong>punto de acceso</strong>.</p>,
          ],
        },
        {
          titulo: "Switch y router",
          eyebrow: "cercanos o distantes",
          figura: (beat) => <AparatosFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>switch</strong>, o conmutador, comunica equipos cercanos de la misma red: una sala, un edificio.</p>,
            <div key="b">
              <p>Un <strong>router</strong>, o enrutador, une redes distintas y busca el camino hasta los equipos distantes.</p>
              <Note>El router de casa hace varios trabajos a la vez: router, switch y punto de acceso WiFi.</Note>
            </div>,
          ],
        },
        {
          titulo: "PAN, LAN y WAN",
          eyebrow: "según el alcance",
          figura: (beat) => <AlcanceFigure beat={beat} />,
          textos: [
            <p key="a"><strong>PAN</strong>, red personal: une un ordenador con sus periféricos a muy poca distancia, por ejemplo por Bluetooth.</p>,
            <p key="b"><strong>LAN</strong>, red local: une los equipos de una casa, una oficina o un edificio.</p>,
            <p key="c"><strong>WAN</strong>, red de área extensa: une redes que están lejos entre sí. Internet es la mayor.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir el aparato",
        lead: "Hay que montar la red de una oficina. Para cada conexión, se mira si se sale de la red y si hay cable.",
        caption: "Dentro de la red, switch o punto de acceso. Para salir de ella, router.",
        steps: [
          { tex: renglones("hacia otra red: router"), reason: "Miramos si los equipos están en redes distintas, como la oficina e Internet." },
          { tex: renglones("misma red, con cable: switch"), reason: "Si están en la misma red y llevan cable, los unimos con un switch." },
          { tex: renglones("misma red, sin cable: punto de acceso"), reason: "Si se conectan por WiFi, ponemos un punto de acceso." },
        ],
      }}
      reto={{
        titulo: "Reto: la red de una oficina",
        lead: "En la sala 1 hay ordenadores con cable; en la sala 2, portátiles sin él. Todos forman una red local y salen a Internet. Pon el aparato de cada hueco.",
        caption: "Pulsa cada hueco para cambiar de aparato.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: red de una oficina con tres aparatos por elegir" interactive>
            <Cable x1={120} y1={150} x2={240} y2={84} codo={104} />
            <Cable x1={360} y1={150} x2={240} y2={84} codo={104} />
            <Cable x1={300} y1={46} x2={400} y2={46} />
            <Aparato t="nube" x={420} y={46} s={1.65} />
            <T x={420} y={54} size={18} bold color={CAL.f}>Internet</T>
            <rect x={10} y={124} width={222} height={188} rx={12} fill="none" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="7 5" />
            <rect x={248} y={124} width={222} height={188} rx={12} fill="none" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="7 5" />
            <T x={20} y={144} size={15} anchor="start" bold color={CAL.muted}>sala 1</T>
            <T x={460} y={144} size={15} anchor="end" bold color={CAL.muted}>sala 2</T>
            {[46, 120, 194].map((x) => <Cable key={x} x1={120} y1={222} x2={x} y2={264} codo={242} />)}
            {[46, 120, 194].map((x) => <Aparato key={x} t="pc" x={x} y={282} s={0.95} />)}
            {[314, 406].map((x) => (
              <g key={x}>
                <Ondas x={x} y={262} n={2} r={8} color={CAL.muted} />
                <Aparato t="portatil" x={x} y={287} s={0.95} />
              </g>
            ))}
            {hueco(2, 240, 46)}
            {hueco(0, 120, 184)}
            {hueco(1, 360, 184)}
          </Hoja>
        ),
      }}
    />
  );
}
