"use client";

import { Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { SpecRow, n } from "../tec3/piezas";
import { mark } from "./fila";
import { Code, CodeFila, Consola, K, Leccion, Listing, Play, Var, wrap } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 5. Funciones y programación modular. */

/** Paredes de la habitación: ancho, alto y hueco de puertas y ventanas (m y m²). Un litro cubre 10 m². */
export const WALLS = [
  [4, 2.5, 0],
  [5, 2.5, 2.5],
  [6, 2.5, 3],
] as const;
export const AREA = ["4 * 2.5 - 0", "(ancho + alto) * 2", "ancho * alto - hueco"] as const;
export const LAST = ["print(m2 / 10)", "m2 = m2 / 10", "return m2 / 10"] as const;
export const ARGS = ["(hueco, alto, ancho)", "(ancho, alto)", "(ancho, alto, hueco)"] as const;
export type Paint = { area: number; last: number; args: number };

export const paintCode = (p: Paint) => ["def pintura(ancho, alto, hueco):", `    m2 = ${AREA[p.area]}`, `    ${LAST[p.last]}`, "total = 0", "for ancho, alto, hueco in paredes:", `    total += pintura${ARGS[p.args]}`];

const areaOf = (k: number, w: number, h: number, gap: number) => (k === 0 ? 4 * 2.5 - 0 : k === 1 ? (w + h) * 2 : w * h - gap);
export const NEED = WALLS.map(([w, h, gap]) => (w * h - gap) / 10);
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/** Ejecuta el programa: litros devueltos por pared, lo que se escribe y el error de Python, si lo hay. */
export function runPaint(p: Paint): { litres: number[]; out: string[]; error: string | null } {
  if (p.args === 1) return { litres: [], out: [], error: "TypeError: pintura() missing 1 required positional argument: 'hueco'" };
  const litres = WALLS.map(([w, h, gap]) => areaOf(p.area, ...((p.args === 0 ? [gap, h, w] : [w, h, gap]) as [number, number, number])) / 10);
  if (p.last !== 2) return { litres: [], out: p.last === 0 ? [Number.isInteger(litres[0]) ? `${litres[0]}.0` : String(litres[0])] : [], error: "TypeError: unsupported operand type(s) for +=: 'int' and 'NoneType'" };
  return { litres, out: [], error: null };
}

export function checkPaint(p: Paint) {
  const { litres, error } = runPaint(p);
  if (p.args === 1) return { ok: false, message: "La función pide tres datos y la llamada solo le da dos. Falta el hueco." };
  if (error) return { ok: false, message: p.last === 0 ? "La función escribe los litros en la pantalla, pero no los devuelve, y el programa no puede sumarlos." : "La función calcula los litros y se los queda: m2 es una variable local. Tiene que devolver el resultado." };
  if (litres.every((v, k) => Math.abs(v - NEED[k]) < 1e-9)) return { ok: true, message: `Hacen falta ${n(sum(litres), 1)} litros. La misma función ha servido para tres paredes distintas.` };
  if (p.args === 0) return { ok: false, message: "Los datos llegan cambiados: la función recibe el hueco donde espera el ancho. El orden de la llamada importa." };
  if (p.area === 0) return { ok: false, message: "Las tres paredes dan 1 litro. La fórmula tiene escritos los números de la primera y no usa los parámetros." };
  return { ok: false, message: "La fórmula calcula un perímetro. La pintura depende de la superficie sin los huecos." };
}

const INITIAL: Paint = { area: 0, last: 0, args: 0 };
const read = (s: Partial<Paint>): Paint => ({ area: index(s.area, 3, 0), last: index(s.last, 3, 0), args: index(s.args, 3, 0) });

function MachineScene({ beat }: { beat: number }) {
  const [km, l, c] = beat === 0 ? [200, 10, 5] : [300, 18, 6];
  return (
    <Lienzo label={`La función consumo recibe ${km} y ${l} y devuelve ${c}`}>
      {() => (
        <>
          <Var x={20} y={74} w={84} name="km" value={String(km)} />
          <Var x={20} y={160} w={84} name="litros" value={String(l)} />
          <Flecha x1={110} y1={93} x2={150} y2={118} width={2.6} head={7} />
          <Flecha x1={110} y1={179} x2={150} y2={154} width={2.6} head={7} />
          <rect x={156} y={84} width={176} height={104} rx={12} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.6} />
          <Code x={244} y={122} text="consumo" size={20} bold anchor="middle" color={TPAL.accent} />
          <T x={244} y={156} size={18} color={TPAL.accent}>
            litros cada 100 km
          </T>
          <Flecha x1={338} y1={136} x2={378} y2={136} color={TPAL.ok} width={2.6} head={7} />
          <Var x={384} y={117} w={76} name="return" value={n(c)} tone="ok" />
          <T x={62} y={242} size={18} bold color={TPAL.blueprint}>
            entradas
          </T>
          <T x={422} y={242} size={18} bold color={TPAL.ok}>
            salida
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CallScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={["La llamada envía 200 y 10 a la función", "La función calcula y devuelve 5", "El valor devuelto se guarda en gasto"][beat]}>
      {() => (
        <>
          <Listing x={14} y={34} w={330} lines={["def consumo(km, litros):", "    return litros * 100 / km", "", "gasto = consumo(200, 10)", "print(gasto)"]} active={[[3, 0], [1], [3]][beat]} size={16} row={34} />
          {beat === 0 && <path d="M348,158 H402 V56 H360" fill="none" stroke={TPAL.accent} strokeWidth={2.6} />}
          {beat === 0 && <Flecha x1={364} y1={56} x2={348} y2={56} color={TPAL.accent} width={2.6} head={7} />}
          {beat === 1 && <path d="M348,90 H402 V158 H360" fill="none" stroke={TPAL.ok} strokeWidth={2.6} />}
          {beat === 1 && <Flecha x1={364} y1={158} x2={348} y2={158} color={TPAL.ok} width={2.6} head={7} />}
          {beat < 2 && (
            <T x={440} y={114} size={19} bold color={beat === 0 ? TPAL.accent : TPAL.ok}>
              {beat === 0 ? "200 y 10" : "5.0"}
            </T>
          )}
          {beat === 2 && <Var x={364} y={138} w={96} name="gasto" value="5.0" tone="ok" />}
          <T x={180} y={264} size={18} bold color={TPAL.blueprint}>
            {["la llamada salta a la función", "la función calcula y vuelve", "el resultado queda guardado"][beat]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ModularScene({ beat }: { beat: number }) {
  const parts = ["leer_datos", "media", "avisar"];
  return (
    <Lienzo label={beat === 0 ? "Un programa principal que llama a tres funciones" : "Cada función tiene sus variables locales"}>
      {() => (
        <>
          <rect x={150} y={40} width={180} height={50} rx={9} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={240} y={72} size={19} bold color={TPAL.accent}>
            programa principal
          </T>
          {parts.map((p, k) => (
            <g key={p}>
              <path d={`M240,90 V116 H${86 + k * 154} V142`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={16 + k * 154} y={142} width={140} height={beat === 0 ? 46 : 92} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
              <Code x={86 + k * 154} y={171} text={`${p}()`} size={16} bold anchor="middle" color={TPAL.blueprint} />
              {beat >= 1 && <Code x={86 + k * 154} y={214} text={["dato", "suma", "texto"][k]} size={16} anchor="middle" color={TPAL.warn} />}
            </g>
          ))}
          {beat >= 1 && (
            <T x={240} y={270} size={18} bold color={TPAL.warn}>
              variables locales; no salen de su función
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PaintScene({ state: p, tested, onChange }: { state: Paint; tested: boolean; onChange: (p: Paint) => void }) {
  const { litres, out, error } = runPaint(p);
  const ok = checkPaint(p).ok;
  const total = sum(litres);
  const walls = (k: number) => (
    <>
      {WALLS.map(([w, h, gap], i) => {
        const y = 164 + i * 40;
        const seen = tested && !error && i <= k;
        const good = seen && Math.abs(litres[i] - NEED[i]) < 1e-9;
        return (
          <g key={i}>
            <rect x={312} y={y - 14} width={w * 11} height={h * 11} fill={seen ? (good ? "#bbf7d0" : "#fed7aa") : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            {gap > 0 && <rect x={320} y={q(y + 13.5 - 20)} width={q(gap * 5)} height={20} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />}
            <T x={390} y={y + 5} size={13} anchor="start" bold color={seen ? (good ? TPAL.ok : TPAL.warn) : TPAL.muted}>
              {seen ? `${n(litres[i], 2)} L` : `${n(w)} × ${n(h)} m`}
            </T>
          </g>
        );
      })}
    </>
  );
  return (
    <Lienzo label={`Programa de la pintura: ${paintCode(p).join("; ")}`}>
      {() => (
        <>
          <CodeFila x={12} y={16} w={456} title="Línea 2; superficie que se pinta" options={AREA} active={p.area} name="superficie" size={12} onPick={(area) => onChange({ ...p, area })} />
          <CodeFila x={12} y={60} w={456} title="Línea 3; final de la función" options={LAST} active={p.last} name="final" size={12} onPick={(last) => onChange({ ...p, last })} />
          <CodeFila x={12} y={104} w={456} title="Línea 6; datos de la llamada" options={ARGS} active={p.args} name="llamada" size={12} onPick={(args) => onChange({ ...p, args })} />
          <Listing x={12} y={146} w={289} lines={paintCode(p)} size={11.5} row={20} bad={tested && error ? 5 : -1} />
          {tested && error ? <Consola x={306} y={146} w={164} size={10} tone="bad" lines={[...out, ...wrap(error, 25)]} /> : tested ? <Play key={JSON.stringify(p)} total={3}>{walls}</Play> : walls(-1)}
          <SpecRow x={12} y={288} w={222} label="el programa acaba" value={!tested ? "sin probar" : error ? "error" : "sí"} status={mark(tested, !error)} />
          <SpecRow x={246} y={288} w={222} label={`pintura; ${n(sum(NEED), 1)} L`} value={!tested ? "sin probar" : error ? "error" : `${n(total, 2)} L`} status={mark(tested, ok)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L34Funciones() {
  return (
    <Leccion
      id="tec4-34"
      title="Funciones y programas modulares"
      teoria={[
        {
          eyebrow: "función",
          title: "Una máquina con nombre",
          tutor: { say: ["La función se escribe una vez y se usa las que haga falta."] },
          scene: (beat) => <MachineScene beat={beat} />,
          steps: [
            <p key="a">Una <strong>función</strong> es un trozo de programa con nombre. Recibe datos, los <strong>parámetros</strong>, y devuelve un resultado. Esta calcula cuánto gasta un coche.</p>,
            <p key="b">Con otros datos, la misma función da otro resultado. No hay que volver a escribir la cuenta.</p>,
          ],
        },
        {
          eyebrow: "llamada",
          title: "Ir y volver con un dato",
          tutor: { say: ["Escribir la función no la ejecuta: hay que llamarla."], doubts: [{ id: "print", label: "¿No es igual return que print?", message: "No. print escribe en la pantalla. return entrega el valor al programa, que puede guardarlo o seguir calculando con él." }] },
          scene: (beat) => <CallScene beat={beat} />,
          steps: [
            <p key="a">La línea 4 <strong>llama</strong> a la función. El primer dato va a <K>km</K> y el segundo a <K>litros</K>: cuenta el orden.</p>,
            <p key="b">La función calcula y <K>return</K> devuelve 5.0.</p>,
            <p key="c">El programa sigue donde estaba y guarda ese valor en <K>gasto</K>.</p>,
          ],
        },
        {
          eyebrow: "módulos",
          title: "Cada función, una tarea",
          tutor: { say: ["Si el nombre de la función necesita una «y», quizá sean dos funciones."] },
          scene: (beat) => <ModularScene beat={beat} />,
          steps: [
            <p key="a">En la <strong>programación modular</strong>, cada parte del problema es una función. Se prueban por separado y se usan en otros programas.</p>,
            <div key="b">
              <p>Las variables creadas dentro de una función son <strong>locales</strong>: desaparecen cuando acaba.</p>
              <Note tone="purple">Para sacar un valor de la función se usa <K>return</K>.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "pintar una habitación",
        title: "Calcula la pintura de tres paredes",
        lead: <>Un litro cubre 10&nbsp;m². Completa la función para que sirva en las tres paredes y el programa sume los litros.</>,
        hint: "La segunda pared tiene una ventana de 2,5 m² y la tercera, una puerta y una ventana que suman 3 m². Elige los fragmentos y ejecuta.",
        action: "Ejecutar el programa",
        initial: INITIAL,
        read,
        check: checkPaint,
        scene: (s, tested, onChange) => <PaintScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Comprueba tres cosas: qué entra, qué se calcula y qué sale."], doubts: [{ id: "pista", label: "Dame una pista", message: "Dentro de la función usa los nombres de los parámetros, no números. Y el total solo puede sumar lo que la función devuelve." }] },
      }}
    />
  );
}
