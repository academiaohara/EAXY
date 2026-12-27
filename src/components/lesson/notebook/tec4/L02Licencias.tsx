"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Bulb } from "../tec3/energia";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 2. Investigar soluciones: normas, patentes y licencias. */

export const YEAR = 2026;
/** Años que dura una patente desde que se solicita. */
export const PATENT = 20;
export const ARMS = ["patente 2012", "patente 2001", "muelle"] as const;
export const SHADES = ["CC BY-NC", "CC BY", "CC BY-SA"] as const;
export const CODES = ["sin licencia", "licencia MIT"] as const;
export const LABELS = ["solo yo", "y autores", "y CC BY-SA"] as const;
export const PLUGS = ["sin marcado", "marcado CE"] as const;
export type Lamp = { arm: number; shade: number; code: number; label: number; plug: number };

/** ¿Hay permiso para vender cada parte? */
export const armFree = (l: Lamp) => l.arm !== 0;
export const shadeFree = (l: Lamp) => l.shade !== 0;
export const codeFree = (l: Lamp) => l.code === 1;
export const allowed = (l: Lamp) => armFree(l) && shadeFree(l) && codeFree(l);
/** Las licencias abiertas piden citar; la «compartir igual» pide además publicar con la misma licencia. */
export const credited = (l: Lamp) => l.label > 0 && (l.shade !== 2 || l.label === 2);
export const safe = (l: Lamp) => l.arm !== 2 && l.plug === 1;

export function checkLamp(l: Lamp) {
  if (l.arm === 2) return { ok: false, message: "El brazo no aguanta la pantalla y se cae. Es tuyo y nadie te lo reclama, pero no funciona." };
  if (l.plug === 0) return { ok: false, message: "El cargador no lleva marcado CE. Sin él no se puede vender en Europa, porque nadie garantiza que sea seguro." };
  if (!armFree(l)) return { ok: false, message: `La patente del brazo se solicitó en 2012 y dura ${PATENT} años: hasta ${2012 + PATENT} hace falta permiso de su titular.` };
  if (!shadeFree(l)) return { ok: false, message: "La pantalla es CC BY-NC. NC significa «no comercial»: puedes hacerla para ti, pero no venderla." };
  if (!codeFree(l)) return { ok: false, message: "El programa no trae licencia. Que esté en internet no da permiso: por defecto, todos los derechos son de su autor." };
  if (l.label === 0) return { ok: false, message: "La etiqueta solo lleva tu nombre. Las licencias abiertas te dejan usar la obra a cambio de citar a sus autores." };
  if (!credited(l)) return { ok: false, message: "La pantalla es CC BY-SA. SA significa «compartir igual»: tu versión también tiene que publicarse como CC BY-SA." };
  return { ok: true, message: `La lámpara se puede vender. La patente de 2001 caducó en ${2001 + PATENT}, y cada autor aparece como pide su licencia.` };
}

type State = Lamp & { checked: boolean };
const INITIAL: State = { arm: 0, shade: 0, code: 0, label: 0, plug: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { arm: index(s.arm, 3, 0), shade: index(s.shade, 3, 0), code: index(s.code, 2, 0), label: index(s.label, 3, 0), plug: index(s.plug, 2, 0), checked: s.checked === true };
};

/** Lámpara de mesa con brazo de muelle; `tint` colorea cada parte y `down` deja caer el brazo. */
function DeskLamp({ x = 0, y = 0, tint = {}, down = false, on = true }: { x?: number; y?: number; tint?: { arm?: string; shade?: string; code?: string; label?: string; plug?: string }; down?: boolean; on?: boolean }) {
  const arm = tint.arm ?? TPAL.steelStroke;
  const shade = tint.shade ?? TPAL.blueprint;
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d="M10,168 H-26 V148" fill="none" stroke={tint.plug ?? TPAL.steelStroke} strokeWidth={2.4} />
      <rect x={-38} y={126} width={24} height={22} rx={3} fill="#ffffff" stroke={tint.plug ?? TPAL.steelStroke} strokeWidth={2.2} />
      <path d="M-32,126 v-8 M-20,126 v-8" stroke={tint.plug ?? TPAL.steelStroke} strokeWidth={2.6} />
      <rect x={10} y={150} width={96} height={24} rx={5} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.2} />
      <rect x={18} y={155} width={24} height={14} rx={2} fill="#ffffff" stroke={tint.code ?? TPAL.steelStroke} strokeWidth={2} />
      <rect x={52} y={155} width={46} height={14} rx={2} fill="#ffffff" stroke={tint.label ?? TPAL.steelStroke} strokeWidth={2} />
      <path d="M58,160 h32 M58,164.5 h22" stroke={tint.label ?? TPAL.steelStroke} strokeWidth={1.4} />
      <path d={down ? "M36,150 L30,92 L96,112" : "M36,150 L22,84 L88,30"} fill="none" stroke={arm} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={down ? 30 : 22} cy={down ? 92 : 84} r={5} fill="#ffffff" stroke={arm} strokeWidth={2.4} />
      <g transform={down ? "translate(96 112) rotate(38)" : "translate(88 30)"}>
        <Bulb x={10} y={22} r={9} on={on} />
        <path d="M0,-8 H20 L38,24 H-18 Z" fill={tint.shade ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={shade} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    </g>
  );
}

function ResearchScene({ beat }: { beat: number }) {
  const rows: [string, string, string][] = [
    ["catálogos", "qué existe ya", TPAL.blueprint],
    ["normas", "qué es obligatorio", TPAL.ok],
    ["patentes", "qué tiene dueño", TPAL.accent],
  ];
  return (
    <Lienzo label={beat === 0 ? "Antes de diseñar se consultan catálogos" : "Se consultan catálogos, normas y patentes"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map(([a, b, c], k) => (
            <g key={a}>
              <path d={`M40,${50 + k * 80} h44 l10,10 v44 h-54 Z`} fill="#ffffff" stroke={c} strokeWidth={2.4} strokeLinejoin="round" />
              <path d={`M50,${72 + k * 80} h32 M50,${82 + k * 80} h32 M50,${92 + k * 80} h22`} stroke={c} strokeWidth={2} />
              <T x={120} y={72 + k * 80} size={18} bold color={c} anchor="start">
                {a}
              </T>
              <T x={120} y={96 + k * 80} size={15.5} anchor="start">
                {b}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function RightsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La patente protege el mecanismo del brazo" : "Patente, diseño industrial, marca y derechos de autor protegen partes distintas"}>
      {() => (
        <>
          <DeskLamp x={180} y={62} tint={{ arm: TPAL.accent, code: beat >= 1 ? TPAL.ok : undefined, label: beat >= 1 ? TPAL.warn : undefined }} />
          <path d="M150,122 L212,130" stroke={TPAL.accent} strokeWidth={1.8} />
          <T x={92} y={112} size={16} bold color={TPAL.accent}>
            patente
          </T>
          <T x={92} y={132} size={14} color={TPAL.muted}>
            el mecanismo
          </T>
          {beat >= 1 && (
            <g>
              <path d="M312,98 L344,92" stroke={TPAL.blueprint} strokeWidth={1.8} />
              <T x={350} y={90} size={16} bold color={TPAL.blueprint} anchor="start">
                diseño
              </T>
              <T x={350} y={110} size={14} color={TPAL.muted} anchor="start">
                la forma exterior
              </T>
              <path d="M286,224 L344,212" stroke={TPAL.warn} strokeWidth={1.8} />
              <T x={350} y={210} size={16} bold color={TPAL.warn} anchor="start">
                marca
              </T>
              <T x={350} y={230} size={14} color={TPAL.muted} anchor="start">
                nombre y logotipo
              </T>
              <path d="M210,236 V256" stroke={TPAL.ok} strokeWidth={1.8} />
              <T x={210} y={274} size={16} bold color={TPAL.ok}>
                derechos de autor
              </T>
              <T x={210} y={294} size={14} color={TPAL.muted}>
                el programa y los planos
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LicenseScene({ beat }: { beat: number }) {
  const rows: [string, string][] = [
    ["BY", "citar al autor"],
    ["NC", "no se puede vender"],
    ["SA", "compartir igual"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Sin licencia hay que pedir permiso" : "BY obliga a citar, NC prohíbe vender y SA obliga a compartir igual"}>
      {() => (
        <>
          <rect x={30} y={36} width={150} height={56} rx={9} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={105} y={70} size={17} bold color={TPAL.warn}>
            sin licencia
          </T>
          <Flecha x1={190} y1={64} x2={238} y2={64} width={2.4} />
          <T x={252} y={70} size={16.5} bold anchor="start">
            hay que pedir permiso
          </T>
          {beat >= 1 &&
            rows.map(([a, b], k) => (
              <g key={a}>
                <circle cx={105} cy={138 + k * 58} r={22} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
                <T x={105} y={144 + k * 58} size={16} bold color={TPAL.ok}>
                  {a}
                </T>
                <Flecha x1={138} y1={138 + k * 58} x2={238} y2={138 + k * 58} width={2.4} />
                <T x={252} y={144 + k * 58} size={16.5} bold anchor="start">
                  {b}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

function SellScene({ state, onChange }: { state: State; onChange: (l: Lamp) => void }) {
  const tested = state.checked;
  const ok = tested && checkLamp(state).ok;
  const lamp: Lamp = { arm: state.arm, shade: state.shade, code: state.code, label: state.label, plug: state.plug };
  const bad = (cond: boolean) => (tested && cond ? TPAL.warn : undefined);
  const row = (y: number, title: string, key: keyof Lamp, options: readonly string[], name: string) => {
    const widths = key === "arm" ? [76, 76, 46] : options.length === 3 ? [66, 66, 66] : [101, 101];
    return (
      <g>
        <Caption x={256} y={y} text={title} />
        {options.map((o, k) => (
          <Chip key={o} x={256 + widths.slice(0, k).reduce((sum, w) => sum + w + 4, 0)} y={y + 6} w={widths[k]} text={o} label={`${name}: ${o}`} active={state[key] === k} onPress={() => onChange({ ...lamp, [key]: k })} />
        ))}
      </g>
    );
  };
  const status = (good: boolean) => (!tested ? "pending" : good ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Lámpara: ${ARMS[state.arm]}, pantalla ${SHADES[state.shade]}, programa ${CODES[state.code]}, etiqueta ${LABELS[state.label]}, cargador ${PLUGS[state.plug]}`}>
      {() => (
        <>
          <DeskLamp x={66} y={22} down={tested && state.arm === 2} on={!tested || state.arm !== 2} tint={{ arm: bad(state.arm !== 1), shade: bad(!shadeFree(state)), code: bad(!codeFree(state)), label: bad(!credited(state)), plug: bad(state.plug === 0) }} />
          <SpecRow x={12} y={212} w={222} label="permiso para vender" value={!tested ? "sin probar" : allowed(state) ? "sí" : "no"} status={status(allowed(state))} />
          <SpecRow x={12} y={238} w={222} label="licencias respetadas" value={!tested ? "sin probar" : credited(state) ? "sí" : "no"} status={status(credited(state))} />
          <SpecRow x={12} y={264} w={222} label="segura y firme" value={!tested ? "sin probar" : safe(state) ? "sí" : "no"} status={status(safe(state))} />
          {tested && <Badge x={122} y={304} text={ok ? "lista para vender" : "no se puede vender"} tone={ok ? "ok" : "warn"} />}
          {row(26, "Mecanismo del brazo", "arm", ARMS, "brazo")}
          {row(80, "Modelo 3D de la pantalla", "shade", SHADES, "pantalla")}
          {row(134, "Programa de la luz", "code", CODES, "programa")}
          {row(188, "Etiqueta; autores y licencia", "label", LABELS, "etiqueta")}
          {row(242, "Cargador", "plug", PLUGS, "cargador")}
        </>
      )}
    </Lienzo>
  );
}

export default function L02Licencias() {
  const [state, setState] = useNotebookState("tec4-02", INITIAL, validate);
  const result = state.checked ? checkLamp(state) : null;
  const pages: NotebookPage[] = [
    { title: "Investigar antes de diseñar", beats: 3, tutor: { say: ["Estudiar lo que ya existe se llama hacer el estado del arte."], doubts: [{ id: "norma", label: "¿Quién hace las normas?", message: "Organismos como UNE en España, EN en Europa e ISO en el mundo. Reúnen lo que un producto debe cumplir para ser seguro y compatible." }] } },
    { title: "Qué se protege", beats: 2, tutor: { say: ["Un mismo objeto puede tener varias protecciones a la vez."], doubts: [{ id: "caduca", label: "¿Qué pasa al caducar una patente?", message: "La invención pasa a ser de todos. Por eso las patentes se publican: a cambio de unos años de exclusiva, se cuenta cómo funciona." }] } },
    { title: "Usar lo de otros", beats: 2, tutor: { say: ["Las letras se combinan. CC BY-SA obliga a citar y también a compartir igual."] } },
    { title: "Vende una lámpara", done: result?.ok === true, tutor: { say: ["Estamos en 2026. Haz la cuenta con las patentes."], doubts: [{ id: "pista", label: "Dame una pista", message: "Suma 20 años a cada patente. Después busca una pantalla que se pueda vender y mira qué pide a cambio su licencia." }] } },
  ];
  return (
    <Notebook lessonId="tec4-02" title="Normas, patentes y licencias" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; investigar"
              title="Investigar antes de diseñar"
              beat={beat}
              steps={[
                <p key="a">Primero se mira qué productos resuelven ya el problema y qué les falla.</p>,
                <p key="b">Las <strong>normas</strong> fijan mínimos de seguridad y compatibilidad. En Europa, muchos productos necesitan el <strong>marcado CE</strong> para venderse.</p>,
                <p key="c">Las patentes muestran soluciones técnicas y quién tiene derechos sobre ellas.</p>,
              ]}
            >
              <ResearchScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; propiedad"
              title="Qué se protege"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Una <strong>patente</strong> protege una invención durante 20 años desde que se solicita. Si se pidió en 2010, caduca en:</p>
                  <Formula tex={String.raw`2010 + 20 = 2030`} />
                </div>,
                <p key="b">La forma, el nombre y el programa se protegen de otras maneras.</p>,
              ]}
            >
              <RightsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; licencias"
              title="Usar lo de otros"
              beat={beat}
              steps={[
                <p key="a">Encontrar algo en internet no da derecho a usarlo. Si no trae licencia, hay que pedir permiso.</p>,
                <div key="b">
                  <p>Las licencias <strong>Creative Commons</strong> dan permiso con condiciones, que se leen en sus letras.</p>
                  <Note tone="blue">En programas, la licencia MIT permite usar, cambiar y vender si se cita al autor.</Note>
                </div>,
              ]}
            >
              <LicenseScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="reutilizar con permiso"
            title="Vende una lámpara"
            lead={<>Monta en {YEAR} una lámpara con piezas de otros y consigue que se pueda vender.</>}
            hint="Elige cada parte y lo que pone la etiqueta. El año es el de la solicitud de la patente."
            action="Pasar la revisión"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SellScene state={state} onChange={(l) => setState({ ...l, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
