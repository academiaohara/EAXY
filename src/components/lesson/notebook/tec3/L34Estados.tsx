"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 6. Automatismos por estados. */

export const EVENTS = ["mando", "tope arriba", "tope abajo", "obstáculo", "10 segundos"] as const;
export const ARROWS = [
  { from: "abriendo", to: "abierta" },
  { from: "abierta", to: "cerrando" },
  { from: "cerrando", to: "cerrada" },
  { from: "cerrando", to: "abriendo" },
] as const;
/** Evento que dispara cada flecha de `ARROWS`. */
export type Program = [number, number, number, number];
export type DoorOutcome = "a-medias" | "fuerza-arriba" | "se-cierra-ya" | "no-cierra" | "aplasta" | "fuerza-abajo" | "no-llega" | "bien";

/**
 * Prueba de la puerta: se pulsa el mando, un coche entra y el dueño vuelve a pulsar 8 s después de abrirse.
 * La primera vez que baja hay un obstáculo a media altura; desaparece cuando la puerta vuelve a subir.
 */
export function runDoor(p: Program): DoorOutcome {
  const DT = 0.1;
  const TRAVEL = 5;
  let state = "abriendo" as "abriendo" | "abierta" | "cerrando";
  let pos = 0;
  let clock = 0;
  let forced = 0;
  let pending = true;
  let crushed = 0;
  const go = (s: typeof state) => {
    state = s;
    clock = 0;
    forced = 0;
  };
  for (let k = 0; k < 1500; k += 1) {
    const obstacle = pending && state === "cerrando" && pos <= 0.5;
    const fired = [state === "abierta" && clock >= 8 && clock < 8.15, pos >= 1, pos <= 0, obstacle, clock >= 10];
    if (state === "abriendo") {
      if (fired[p[0]]) {
        if (pos < 1) return "a-medias";
        go("abierta");
      } else {
        if (pos >= 1) forced += DT;
        if (forced > 1) return "fuerza-arriba";
        pos = Math.min(1, pos + DT / TRAVEL);
        if (pos > 0.99) pos = 1;
      }
    } else if (state === "abierta") {
      if (fired[p[1]]) {
        if (clock < 5) return "se-cierra-ya";
        go("cerrando");
      } else if (clock > 30) return "no-cierra";
    } else if (fired[p[3]]) {
      if (!obstacle) return "no-llega";
      pending = false;
      go("abriendo");
    } else if (fired[p[2]]) {
      if (obstacle) return "aplasta";
      return pos <= 0 ? "bien" : "no-llega";
    } else {
      if (obstacle) crushed += DT;
      if (crushed > 0.5) return "aplasta";
      if (pos <= 0) forced += DT;
      if (forced > 1) return "fuerza-abajo";
      pos = Math.max(0, pos - DT / TRAVEL);
      if (pos < 0.01) pos = 0;
    }
    clock += DT;
  }
  return "no-llega";
}

const FAILS: Record<Exclude<DoorOutcome, "bien">, { text: string; badge: string }> = {
  "a-medias": { text: "La puerta se da por abierta antes de llegar arriba. Revisa la flecha 1.", badge: "se queda a medias" },
  "fuerza-arriba": { text: "La puerta ya está arriba y el motor sigue empujando. En la flecha 1, algo tiene que avisar de que ha llegado.", badge: "el motor fuerza arriba" },
  "se-cierra-ya": { text: "Nada más abrirse, empieza a cerrarse y el coche no puede pasar. Revisa la flecha 2.", badge: "no deja pasar" },
  "no-cierra": { text: "La puerta se queda abierta: el evento de la flecha 2 no llega nunca.", badge: "no se cierra" },
  aplasta: { text: "Hay un obstáculo y la puerta sigue bajando. La flecha 4 debe hacerla subir.", badge: "aplasta el obstáculo" },
  "fuerza-abajo": { text: "La puerta ya toca el suelo y el motor sigue girando. Revisa la flecha 3.", badge: "el motor fuerza abajo" },
  "no-llega": { text: "La puerta empieza a bajar y no llega al suelo. Revisa las flechas 3 y 4.", badge: "no termina de cerrar" },
};

export function checkDoor(p: Program) {
  const out = runDoor(p);
  if (out !== "bien") return { ok: false, message: FAILS[out].text };
  return { ok: true, message: `Sube hasta el tope, deja pasar el coche, vuelve a subir ante el obstáculo y se cierra del todo. ${p[1] === 4 ? "Se cierra sola a los 10 s." : "Se cierra al pulsar el mando."}` };
}

type State = { program: Program; sel: number; checked: boolean };
const INITIAL: State = { program: [0, 0, 0, 0], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.program) ? s.program : [];
  return { program: [0, 1, 2, 3].map((k) => index(p[k], 5, 0)) as Program, sel: index(s.sel, 4, 0), checked: s.checked === true };
};

/** Garaje de 120 × 80 con la puerta subida una fracción `open`; (x, y) es la esquina superior izquierda. */
function Garage({ x, y, open, obstacle = false, bad = false }: { x: number; y: number; open: number; obstacle?: boolean; bad?: boolean }) {
  const h = 62 * (1 - open);
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={120} height={80} rx={3} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={1.8} />
      <rect x={x + 14} y={y + 18} width={92} height={62} fill="#334155" />
      {obstacle && <rect x={x + 46} y={y + 50} width={28} height={30} rx={3} fill="#fbbf24" stroke={TPAL.ink} strokeWidth={1.5} />}
      {h > 2 && <rect x={x + 14} y={y + 18} width={92} height={q(h)} fill={TPAL.steelMid} stroke={bad ? TPAL.warn : TPAL.steelStroke} strokeWidth={bad ? 2.4 : 1.6} />}
      {[0.25, 0.5, 0.75].map((f) => (h > 12 ? <line key={f} x1={x + 16} x2={x + 104} y1={q(y + 18 + h * f)} y2={q(y + 18 + h * f)} stroke={TPAL.steelDark} strokeWidth={1.2} /> : null))}
    </g>
  );
}

function ProgramScene({ beat }: { beat: number }) {
  const lines = beat >= 1 ? ["si llueve, cerrar", "si hace sol, abrir", "si hay viento, cerrar"] : ["si llueve, cerrar", "si hace sol, abrir"];
  return (
    <Lienzo label="Una placa controla un toldo; para añadir una regla se cambia el programa y no los cables">
      {() => (
        <>
          <path d="M118,110 H176 M118,190 H176 M304,150 H362" stroke={TPAL.ink} strokeWidth={2.2} />
          {[
            { t: "lluvia y sol", y: 110 },
            { t: "viento", y: 190 },
          ].map((s) => (
            <g key={s.t}>
              <rect x={18} y={s.y - 20} width={100} height={40} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2} />
              <T x={68} y={s.y + 5} size={14} bold color={TPAL.blueprint}>
                {s.t}
              </T>
            </g>
          ))}
          <rect x={176} y={84} width={128} height={132} rx={8} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.8} />
          <T x={240} y={106} size={14} bold color="#ffffff">
            programa
          </T>
          <rect x={184} y={116} width={112} height={90} rx={5} fill="#ffffff" />
          {lines.map((l, k) => (
            <T key={l} x={240} y={140 + k * 25} size={11.5} bold color={k === 2 ? TPAL.accent : TPAL.ink}>
              {l}
            </T>
          ))}
          <rect x={362} y={130} width={98} height={40} rx={7} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} />
          <T x={411} y={155} size={14} bold color={TPAL.ok}>
            toldo
          </T>
          <Badge x={240} y={262} text={beat >= 1 ? "una línea más; los mismos cables" : "las reglas están en el programa"} tone={beat >= 1 ? "accent" : "blue"} />
        </>
      )}
    </Lienzo>
  );
}

const NODES = {
  cerrada: { x: 100, y: 78 },
  abriendo: { x: 380, y: 78 },
  abierta: { x: 380, y: 232 },
  cerrando: { x: 100, y: 232 },
} as const;
type NodeName = keyof typeof NODES;

function StateNode({ name, x, y, w = 104, active = false, motor }: { name: string; x: number; y: number; w?: number; active?: boolean; motor?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={22} fill={active ? TPAL.okSoft : "#ffffff"} stroke={active ? TPAL.ok : TPAL.ink} strokeWidth={active ? 2.6 : 1.8} />
      <T x={x} y={motor ? y - 2 : y + 5} size={14} bold color={active ? TPAL.ok : TPAL.ink}>
        {name}
      </T>
      {motor && (
        <T x={x} y={y + 14} size={11.5} color={TPAL.muted}>
          {motor}
        </T>
      )}
    </g>
  );
}

function StatesScene({ beat }: { beat: number }) {
  const active: NodeName = (["cerrada", "abriendo", "abierta", "cerrando"] as const)[beat] ?? "cerrando";
  const label = (x: number, y: number, t: string, on: boolean, anchor: "start" | "middle" | "end" = "middle") => (
    <T x={x} y={y} size={14} bold anchor={anchor} color={on ? TPAL.accent : TPAL.muted}>
      {t}
    </T>
  );
  return (
    <Lienzo label={`Diagrama de estados de una puerta de garaje; ahora está ${active}`}>
      {() => (
        <>
          <Flecha x1={154} y1={78} x2={325} y2={78} width={2.4} color={beat === 1 ? TPAL.accent : TPAL.ink} />
          <Flecha x1={380} y1={101} x2={380} y2={208} width={2.4} color={beat === 2 ? TPAL.accent : TPAL.ink} />
          <Flecha x1={326} y1={232} x2={155} y2={232} width={2.4} color={beat === 3 ? TPAL.accent : TPAL.ink} />
          <Flecha x1={100} y1={209} x2={100} y2={102} width={2.4} />
          {label(240, 66, "mando", beat === 1)}
          {label(390, 150, "tope", beat === 2, "start")}
          {label(390, 168, "arriba", beat === 2, "start")}
          {label(240, 254, "mando", beat === 3)}
          {label(90, 150, "tope", false, "end")}
          {label(90, 168, "abajo", false, "end")}
          {(Object.keys(NODES) as NodeName[]).map((k) => (
            <StateNode key={k} name={k} x={NODES[k].x} y={NODES[k].y} active={k === active} motor={k === "abriendo" ? "motor; sube" : k === "cerrando" ? "motor; baja" : "motor parado"} />
          ))}
          <Garage x={180} y={116} open={[0, 0.5, 1, 0.5][beat] ?? 0.5} />
        </>
      )}
    </Lienzo>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Ante un obstáculo, la puerta que se cierra vuelve a abrirse">
      {() => (
        <>
          <Garage x={36} y={60} open={0.45} obstacle bad={beat === 0} />
          <T x={96} y={164} size={14} bold color={TPAL.warn}>
            detecta algo
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={172} y1={100} x2={300} y2={100} width={2.6} color={TPAL.ok} />
              <T x={236} y={88} size={14} bold color={TPAL.ok}>
                vuelve a subir
              </T>
              <Garage x={316} y={60} open={0.95} obstacle />
            </g>
          )}
          <StateNode name="cerrando" x={96} y={236} active={beat === 0} />
          <StateNode name="abriendo" x={376} y={236} active={beat >= 1} />
          {beat >= 1 && (
            <g>
              <Flecha x1={150} y1={236} x2={321} y2={236} width={2.6} color={TPAL.ok} />
              <T x={236} y={226} size={14} bold color={TPAL.ok}>
                obstáculo
              </T>
            </g>
          )}
          {beat === 0 && (
            <T x={236} y={241} size={14} bold color={TPAL.warn}>
              ¿y ahora qué?
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DoorScene({ state, onChange }: { state: State; onChange: (p: Program, sel: number) => void }) {
  const tested = state.checked;
  const out = runDoor(state.program);
  const order: DoorOutcome[] = ["a-medias", "fuerza-arriba", "se-cierra-ya", "no-cierra", "aplasta", "no-llega", "fuerza-abajo", "bien"];
  const at = order.indexOf(out);
  const st = (first: number, last: number) => (!tested || at < first ? "pending" : at <= last ? "fail" : "ok");
  const val = (first: number, last: number) => (!tested || at < first ? "sin probar" : at <= last ? "no" : "sí");
  const open = !tested ? 0 : { "a-medias": 0.05, "fuerza-arriba": 1, "se-cierra-ya": 0.8, "no-cierra": 1, aplasta: 0.45, "no-llega": 0.7, "fuerza-abajo": 0, bien: 0 }[out];
  const small = { cerrada: [52, 40], abriendo: [194, 40], abierta: [194, 160], cerrando: [52, 160] } as const;
  const mark = [
    { x: 194, y: 100 },
    { x: 123, y: 160 },
    { x: 52, y: 100 },
    { x: 123, y: 100 },
  ];
  const badArrow = !tested ? -1 : { "a-medias": 0, "fuerza-arriba": 0, "se-cierra-ya": 1, "no-cierra": 1, aplasta: 3, "no-llega": -1, "fuerza-abajo": 2, bien: -1 }[out];
  return (
    <Lienzo label={`Programa de la puerta: ${ARROWS.map((a, k) => `de ${a.from} a ${a.to} con ${EVENTS[state.program[k]]}`).join("; ")}`}>
      {() => (
        <>
          <Flecha x1={94} y1={40} x2={151} y2={40} width={2} />
          <T x={122} y={32} size={12} bold color={TPAL.muted}>
            mando
          </T>
          <Flecha x1={194} y1={60} x2={194} y2={138} width={2} />
          <Flecha x1={152} y1={160} x2={95} y2={160} width={2} />
          <Flecha x1={52} y1={140} x2={52} y2={62} width={2} />
          <Flecha x1={82} y1={141} x2={164} y2={61} width={2} />
          {(Object.keys(small) as NodeName[]).map((k) => (
            <StateNode key={k} name={k} x={small[k][0]} y={small[k][1]} w={84} />
          ))}
          {mark.map((m, k) => (
            <Press key={k} label={`flecha ${k + 1}, de ${ARROWS[k].from} a ${ARROWS[k].to}: ${EVENTS[state.program[k]]}`} pressed={state.sel === k} onPress={() => onChange(state.program, k)}>
              <circle cx={m.x} cy={m.y} r={12} fill={state.sel === k ? TPAL.accent : badArrow === k ? TPAL.warnSoft : "#ffffff"} stroke={badArrow === k ? TPAL.warn : TPAL.accent} strokeWidth={2} />
              <T x={m.x} y={m.y + 5} size={13.5} bold color={state.sel === k ? "#ffffff" : badArrow === k ? TPAL.warn : TPAL.accent}>
                {String(k + 1)}
              </T>
            </Press>
          ))}
          <Garage x={62} y={196} open={open} obstacle={tested && out === "aplasta"} bad={tested && out !== "bien"} />
          {tested && <Badge x={122} y={300} text={out === "bien" ? "funciona de principio a fin" : FAILS[out].badge} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={248} y={20} text="Qué dispara cada flecha" />
          {ARROWS.map((a, k) => (
            <Press key={k} label={`elegir flecha ${k + 1}`} pressed={state.sel === k} onPress={() => onChange(state.program, k)}>
              <rect x={248} y={26 + k * 29} width={216} height={26} rx={6} fill={state.sel === k ? TPAL.accentSoft : "#ffffff"} stroke={state.sel === k ? TPAL.accent : TPAL.panelBorder} strokeWidth={state.sel === k ? 1.6 : 1.1} />
              <T x={256} y={43 + k * 29} size={12} bold anchor="start">
                {`${k + 1}; a ${a.to}`}
              </T>
              <T x={456} y={43 + k * 29} size={12} bold anchor="end" color={TPAL.accent}>
                {EVENTS[state.program[k]]}
              </T>
            </Press>
          ))}
          <Caption x={248} y={160} text={`Evento para la flecha ${state.sel + 1}`} />
          {EVENTS.map((e, k) => (
            <Chip key={e} x={248 + (k % 3) * 73} y={166 + Math.floor(k / 3) * 28} w={70} text={e} label={`evento: ${e}`} active={state.program[state.sel] === k} onPress={() => onChange(state.program.map((v, i) => (i === state.sel ? k : v)) as Program, state.sel)} />
          ))}
          <SpecRow x={248} y={228} w={216} label="se abre y deja pasar" value={val(0, 2)} status={st(0, 2)} />
          <SpecRow x={248} y={254} w={216} label="respeta el obstáculo" value={val(3, 4)} status={st(3, 4)} />
          <SpecRow x={248} y={280} w={216} label="se cierra del todo" value={val(5, 6)} status={st(5, 6)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L34Estados() {
  const [state, setState] = useNotebookState("tec3-34", INITIAL, validate);
  const result = state.checked ? checkDoor(state.program) : null;
  const pages: NotebookPage[] = [
    { title: "Cambiar el programa, no los cables", beats: 2, tutor: { say: ["La placa y los cables se quedan igual. Solo cambian las instrucciones."] } },
    { title: "Estados y eventos", beats: 4, tutor: { say: ["En cada momento la puerta está en un solo estado."], doubts: [{ id: "tope", label: "¿Qué es el tope?", message: "Un final de carrera: un interruptor que la propia puerta acciona al llegar a su posición." }] } },
    { title: "Prever lo que puede fallar", beats: 2, tutor: { say: ["Un automatismo mueve cosas con fuerza. La seguridad se diseña desde el principio."] } },
    { title: "Programa la puerta del garaje", done: result?.ok === true, tutor: { say: ["Piensa en cada flecha por separado: ¿qué tiene que ocurrir para cambiar de estado?"], doubts: [{ id: "pista", label: "Dame una pista", message: "Cuando el motor se mueve, un tope debe avisar de que ha llegado. Para cerrar hay dos opciones buenas." }] } },
  ];
  return (
    <Notebook lessonId="tec3-34" title="Automatismos por estados" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; sistemas programables"
              title="Cambiar el programa, no los cables"
              beat={beat}
              steps={[
                <p key="a">En un <strong>sistema programable</strong>, las reglas no dependen del cableado: están en un programa que ejecuta una placa.</p>,
                <p key="b">Para que el toldo también se cierre con viento basta con añadir una instrucción. El sensor ya estaba conectado.</p>,
              ]}
            >
              <ProgramScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; diagrama de estados"
              title="Estados y eventos"
              beat={beat}
              steps={[
                <p key="a">La puerta de un garaje tiene cuatro <strong>estados</strong>. En cada uno, el motor hace una cosa.</p>,
                <p key="b">Un <strong>evento</strong> la hace cambiar de estado. Al pulsar el mando, empieza a abrirse.</p>,
                <p key="c">Al llegar arriba acciona un <strong>final de carrera</strong>, el tope, y el motor se para.</p>,
                <p key="d">Otra pulsación la cierra. El mismo mando produce efectos distintos según el estado.</p>,
              ]}
            >
              <StatesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; seguridad"
              title="Prever lo que puede fallar"
              beat={beat}
              steps={[
                <p key="a">Mientras se cierra, puede haber un coche o una persona debajo. El diagrama debe decir qué hacer.</p>,
                <div key="b">
                  <p>Se añade una flecha: con un obstáculo, pasa de «cerrando» a «abriendo».</p>
                  <Note tone="blue">Pararse no basta, porque quien esté debajo quedaría atrapado.</Note>
                </div>,
              ]}
            >
              <SafetyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diagrama de estados"
            title="Programa la puerta del garaje"
            lead={<>Debe abrirse, dejar pasar 5&nbsp;s como mínimo, volver a subir si hay un obstáculo y cerrarse del todo.</>}
            hint="Pulsa una flecha numerada y elige el evento que la dispara. En la prueba se pulsa el mando para abrir y, 8 s después de abrirse, otra vez."
            action="Probar la puerta"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DoorScene state={state} onChange={(program, sel) => setState((s) => ({ program, sel, checked: s.checked && program === s.program }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
