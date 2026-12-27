"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { SUN, Sun } from "./energia";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 4. Arquitectura bioclimática y aislamiento. */

/** Altura de la ventana sur, vuelo del alero (m) y aislante (cm). */
export const WINDOWS = [0.5, 1.5] as const;
export const EAVES = [0, 0.5, 1, 2] as const;
export const LAYERS = [0, 5, 10] as const;
/** Altura del sol a mediodía, en grados. */
export const SUN_WINTER = 25;
export const SUN_SUMMER = 72;
const tan = (deg: number) => Math.tan((deg * Math.PI) / 180);
export const MAX_HEAT = 7;
export const MAX_TEMP = 26;
export type House = { window: number; eave: number; layer: number; vent: number };
/** Parte de la ventana que recibe sol, entre 0 y 1. */
export const lit = (h: House, deg: number) => Math.max(0, 1 - (EAVES[h.eave] * tan(deg)) / WINDOWS[h.window]);
/** Calefacción de un día de invierno (kWh): lo que se escapa por muros y ventana menos lo que entra del sol. */
export function heating(h: House) {
  const area = 5 * WINDOWS[h.window];
  const u = 1 / (0.5 + LAYERS[h.layer] / 100 / 0.04);
  const loss = ((u * 100 + 1.4 * area) * 12 * 24) / 1000;
  return Math.max(0, loss - area * 2 * lit(h, SUN_WINTER));
}
/** Temperatura interior de una tarde de verano (°C). */
export const summerTemp = (h: House) => 27 + 5 * WINDOWS[h.window] * 3 * lit(h, SUN_SUMMER) * 0.2 - (h.vent ? 3 : 0);

export function checkHouse(h: House) {
  const w = heating(h);
  const t = summerTemp(h);
  if (w > MAX_HEAT) {
    const why = h.layer === 0 ? "El calor se escapa por unos muros sin aislar." : lit(h, SUN_WINTER) < 0.6 ? "El alero tapa buena parte del sol de invierno." : h.window === 0 ? "Entra poco sol por una ventana tan pequeña." : "Los muros todavía pierden bastante calor.";
    return { ok: false, message: `En invierno gasta ${n(w, 1)} kWh al día en calefacción y el máximo son ${MAX_HEAT}. ${why}` };
  }
  if (t > MAX_TEMP) {
    const why = lit(h, SUN_SUMMER) > 0 ? "El sol alto entra por la ventana: le falta sombra." : "Al calor acumulado durante el día no se le deja salir.";
    return { ok: false, message: `En verano, la casa llega a ${n(t, 1)} °C. ${why}` };
  }
  return { ok: true, message: `En invierno le basta con ${n(w, 1)} kWh al día y en verano se queda en ${n(t, 1)} °C, sin aire acondicionado.` };
}

type State = House & { checked: boolean };
const INITIAL: State = { window: 0, eave: 0, layer: 0, vent: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { window: index(s.window, 2, 0), eave: index(s.eave, 4, 0), layer: index(s.layer, 3, 0), vent: index(s.vent, 2, 0), checked: s.checked === true };
};

function EaveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El sol bajo de invierno entra por la ventana sur" : "El alero para el sol alto de verano"}>
      {() => (
        <>
          <path d="M30,268 H450" stroke={TPAL.ink} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M60,268 V104 H260" fill="none" stroke={TPAL.stoneStroke} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M224,104 V134 M224,232 V268" stroke={TPAL.stoneStroke} strokeWidth={8} />
          <rect x={220} y={136} width={8} height={96} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.8} />
          <Sun x={416} y={138} r={14} />
          <Flecha x1={390} y1={148} x2={132} y2={258} width={2.8} color={SUN} head={8} />
          <T x={386} y={190} size={15.5} bold color={TPAL.copperDark}>
            invierno
          </T>
          {beat >= 1 && (
            <g>
              <Sun x={305} y={36} r={14} />
              <Flecha x1={297.5} y1={62} x2={240} y2={262} width={2.8} color={TPAL.warn} head={8} />
              <T x={362} y={42} size={15.5} bold color={TPAL.warn}>
                verano
              </T>
              <T x={226} y={88} size={15.5} bold>
                alero
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function WallScene({ beat }: { beat: number }) {
  const wall = (x: number, layer: boolean, watts: string, c: string) => (
    <g>
      <rect x={x} y={76} width={44} height={150} fill="#e7a58c" stroke="#9a4a2c" strokeWidth={2} />
      {layer && <rect x={x + 44} y={76} width={26} height={150} fill="#fde68a" stroke={SUN} strokeWidth={2} />}
      {(layer ? [150] : [112, 150, 188]).map((y) => (
        <Flecha key={y} x1={x + (layer ? 78 : 52)} y1={y} x2={x + (layer ? 118 : 104)} y2={y} width={2.8} color={TPAL.warn} />
      ))}
      <T x={x + 40} y={258} size={18} bold color={c}>
        {watts}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Un muro pierde 450 vatios" : "Con aislante pierde 225 vatios"}>
      {() => (
        <>
          <T x={36} y={156} size={15} bold color={TPAL.warn}>
            20 °C
          </T>
          {wall(70, false, "450 W", TPAL.warn)}
          <T x={200} y={156} size={15} bold color={TPAL.water}>
            5 °C
          </T>
          {beat >= 1 && (
            <g>
              {wall(296, true, "225 W", TPAL.ok)}
              <T x={352} y={62} size={15.5} bold color={TPAL.copperDark}>
                aislante
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CoolScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De noche, el aire fresco atraviesa la casa" : "Un árbol de hoja caduca da sombra en verano"}>
      {() => (
        <>
          <path d="M30,258 H450" stroke={TPAL.ink} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M100,258 V110 H270 V130 M270,258 V190 M100,130" fill="none" stroke={TPAL.stoneStroke} strokeWidth={8} strokeLinejoin="round" />
          <rect x={92} y={186} width={16} height={46} fill="#ffffff" stroke={TPAL.water} strokeWidth={2} />
          <path d="M270,132 V188" stroke={TPAL.water} strokeWidth={2} strokeDasharray="5 4" />
          <path d="M44,210 H140 C190,210 190,160 236,160 H292" fill="none" stroke={TPAL.water} strokeWidth={3} strokeLinecap="round" />
          <Flecha x1={290} y1={160} x2={316} y2={160} width={3} color={TPAL.water} head={8} />
          <T x={180} y={142} size={15.5} bold color={TPAL.water}>
            aire fresco
          </T>
          {beat >= 1 && (
            <g>
              <path d="M392,258 V170" stroke={TPAL.woodStroke} strokeWidth={8} strokeLinecap="round" />
              <circle cx={392} cy={140} r={44} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />
              <T x={392} y={146} size={15.5} bold color={TPAL.ok}>
                sombra
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Escala del corte de la casa: 44 unidades por metro. */
const M = 44;
const WALL_X = 112;
const TOP = 116;
const GROUND = 238;

/** Rayo que roza la punta del alero y acaba en la fachada o en el suelo. */
function Ray({ eave, deg, color }: { eave: number; deg: number; color: string }) {
  const tip = WALL_X + 6 + eave * M;
  const run = Math.min(eave * M, (GROUND - TOP) / tan(deg));
  const out = Math.min(236 - tip, (TOP - 44) / tan(deg));
  return <Flecha x1={tip + out} y1={TOP - out * tan(deg)} x2={tip - run} y2={TOP + run * tan(deg)} width={2.2} color={color} head={7} />;
}

function HouseScene({ state, onChange }: { state: State; onChange: (h: House) => void }) {
  const tested = state.checked;
  const res = checkHouse(state);
  const w = heating(state);
  const t = summerTemp(state);
  const eave = EAVES[state.eave];
  const layer = [0, 5, 10][state.layer];
  const glass = WINDOWS[state.window] * M;
  const set = (d: Partial<House>) => onChange({ window: state.window, eave: state.eave, layer: state.layer, vent: state.vent, ...d });
  return (
    <Lienzo label={`Casa con ventana sur de ${n(WINDOWS[state.window])} m, alero de ${n(eave)} m y ${LAYERS[state.layer]} cm de aislante`}>
      {() => (
        <>
          <path d={`M8,${GROUND} H236`} stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />
          <g pointerEvents="none">
            {layer > 0 && <path d={`M${14 - layer / 2},${GROUND} V${TOP - 8 - layer / 2} H${WALL_X + 4}`} fill="none" stroke="#fbbf24" strokeWidth={layer} />}
            <path d={`M18,${GROUND} V${TOP - 4} H${WALL_X + 4}`} fill="none" stroke={TPAL.stoneStroke} strokeWidth={7} strokeLinejoin="miter" />
            <rect x={WALL_X - 3} y={TOP + glass} width={7} height={GROUND - TOP - glass} fill={TPAL.stoneStroke} />
            {layer > 0 && <rect x={WALL_X + 4} y={TOP + glass} width={layer} height={GROUND - TOP - glass} fill="#fbbf24" />}
            <rect x={WALL_X - 3} y={TOP} width={7} height={glass} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.6} />
            {eave > 0 && <rect x={WALL_X + 4} y={TOP - 7} width={2 + eave * M} height={7} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.2} />}
            {state.vent === 1 && (
              <g>
                <rect x={12} y={186} width={12} height={26} fill="#ffffff" stroke={TPAL.water} strokeWidth={1.8} />
                <Flecha x1={30} y1={199} x2={72} y2={199} width={2.4} color={TPAL.water} />
              </g>
            )}
          </g>
          <Ray eave={eave} deg={SUN_SUMMER} color={TPAL.warn} />
          <Ray eave={eave} deg={SUN_WINTER} color={SUN} />
          <T x={12} y={34} size={12.5} bold anchor="start" color={TPAL.warn}>
            sol de verano; 72°
          </T>
          <T x={12} y={52} size={12.5} bold anchor="start" color={TPAL.copperDark}>
            sol de invierno; 25°
          </T>
          <T x={62} y={146} size={12.5} color={TPAL.muted}>
            interior
          </T>
          <T x={214} y={254} size={12.5} color={TPAL.muted}>
            sur
          </T>
          {tested && <Badge x={122} y={282} text={res.ok ? "cómoda todo el año" : w > MAX_HEAT ? "fría en invierno" : "calurosa en verano"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={30} text="Altura de la ventana sur" />
          {WINDOWS.map((v, k) => (
            <Chip key={v} x={256 + k * 105} y={36} w={101} text={`${n(v)} m`} label={`ventana de ${n(v)} m`} active={state.window === k} onPress={() => set({ window: k })} />
          ))}
          <Caption x={256} y={78} text="Vuelo del alero" />
          {EAVES.map((v, k) => (
            <Chip key={v} x={256 + k * 53} y={84} w={49} text={v === 0 ? "nada" : `${n(v)} m`} label={v === 0 ? "sin alero" : `alero de ${n(v)} m`} active={state.eave === k} onPress={() => set({ eave: k })} />
          ))}
          <Caption x={256} y={126} text="Aislante en muros y techo" />
          {LAYERS.map((v, k) => (
            <Chip key={v} x={256 + k * 70} y={132} w={66} text={v === 0 ? "nada" : `${v} cm`} label={v === 0 ? "sin aislante" : `aislante de ${v} cm`} active={state.layer === k} onPress={() => set({ layer: k })} />
          ))}
          <Caption x={256} y={174} text="Noches de verano" />
          <Chip x={256} y={180} w={101} text="todo cerrado" label="noches de verano: todo cerrado" active={state.vent === 0} onPress={() => set({ vent: 0 })} />
          <Chip x={361} y={180} w={101} text="ventilar" label="noches de verano: ventilar" active={state.vent === 1} onPress={() => set({ vent: 1 })} />
          <Caption x={256} y={226} text="Prueba" />
          <SpecRow x={256} y={232} w={208} label={`calefacción ≤ ${MAX_HEAT} kWh`} value={tested ? n(w, 1) : ""} status={!tested ? "pending" : w <= MAX_HEAT ? "ok" : "fail"} />
          <SpecRow x={256} y={259} w={208} label={`verano ≤ ${MAX_TEMP} °C`} value={tested ? `${n(t, 1)} °C` : "sin probar"} status={!tested ? "pending" : t <= MAX_TEMP ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L54Bioclimatica() {
  const [state, setState] = useNotebookState("tec3-54", INITIAL, validate);
  const result = state.checked ? checkHouse(state) : null;
  const pages: NotebookPage[] = [
    { title: "Sol en invierno, sombra en verano", beats: 2, tutor: { say: ["La clave es que el sol no sube a la misma altura en enero que en julio."], doubts: [{ id: "norte", label: "¿Y las ventanas al norte?", message: "En España apenas reciben sol y pierden calor. Por eso se hacen pequeñas." }] } },
    { title: "El calor se escapa", beats: 2, tutor: { say: ["Aislar sirve todo el año: en verano frena el calor que quiere entrar."], doubts: [{ id: "u", label: "¿Qué es la U?", message: "Los vatios que cruzan cada metro cuadrado de muro por cada grado de diferencia. Cuanto menor es, mejor aísla." }] } },
    { title: "Refrescar sin máquinas", beats: 2, tutor: { say: ["Los muros gruesos también ayudan: tardan horas en calentarse."] } },
    { title: "Diseña una casa cómoda", done: result?.ok === true, tutor: { say: ["Fíjate en dónde acaba cada rayo cuando cambias el alero."], doubts: [{ id: "pista", label: "Dame una pista", message: "Busca un alero que tape el rayo de verano sin tapar el de invierno. Después, aísla y deja salir el calor por la noche." }] } },
  ];
  return (
    <Notebook lessonId="tec3-54" title="Arquitectura bioclimática" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; orientación"
              title="Sol en invierno, sombra en verano"
              beat={beat}
              steps={[
                <p key="a">Una casa <strong>bioclimática</strong> aprovecha el clima. En invierno, el sol va bajo y entra por las ventanas del sur.</p>,
                <p key="b">En verano va alto, y un <strong>alero</strong> basta para pararlo.</p>,
              ]}
            >
              <EaveScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; aislamiento"
              title="El calor se escapa"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Un muro de 60&nbsp;m² con U = 0,5 y 15&nbsp;°C de diferencia pierde:</p>
                  <Formula tex={String.raw`0{,}5 \cdot 60 \cdot 15 = 450\ \text{W}`} />
                </div>,
                <div key="b">
                  <p>Con 8&nbsp;cm de <strong>aislante</strong>, la U baja a la mitad y las pérdidas también:</p>
                  <Formula tex={String.raw`0{,}25 \cdot 60 \cdot 15 = 225\ \text{W}`} />
                </div>,
              ]}
            >
              <WallScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; refrescar"
              title="Refrescar sin máquinas"
              beat={beat}
              steps={[
                <p key="a">Con dos aberturas enfrentadas, el aire de la noche se lleva el calor del día. Es la <strong>ventilación cruzada</strong>.</p>,
                <div key="b">
                  <p>Un árbol de hoja caduca da sombra en verano.</p>
                  <Note tone="blue">En invierno pierde las hojas y deja pasar el sol.</Note>
                </div>,
              ]}
            >
              <CoolScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseñar con el clima"
            title="Diseña una casa cómoda"
            lead={<>En invierno debe gastar {MAX_HEAT}&nbsp;kWh al día como máximo y, en verano, no pasar de {MAX_TEMP}&nbsp;°C.</>}
            hint="Los dos rayos rozan la punta del alero. Por debajo de cada uno, el sol da en la ventana."
            action="Probar un año"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <HouseScene state={state} onChange={(h) => setState({ ...h, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
