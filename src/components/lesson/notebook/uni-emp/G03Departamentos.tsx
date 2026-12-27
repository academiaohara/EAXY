"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Organigrama, T, levelEmpresa, pulsable, tinte, type Puesto } from "./dibujo";
import { INICIAL_3, PUESTOS_3, checkR3, cuelga, nivel3, nombre3, renglones } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";

/** Empresa; Tema 7; 3. Agrupar puestos en departamentos: por función, producto, cliente o zona; mixta y matricial. */

type State = { j: number[]; sel: number; checked: boolean };
const INITIAL: State = { j: INICIAL_3, sel: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!Array.isArray(s.j) || s.j.length !== PUESTOS_3.length || s.j[0] !== -1) return INITIAL;
  const j = s.j;
  if (!j.every((v) => Number.isInteger(v) && v >= -1 && v < j.length) || !j.every((v, k) => v < 0 || (nivel3(j, k) > 0 && nivel3(j, k) <= 3))) return INITIAL;
  return { j, sel: Number.isInteger(s.sel) && s.sel! > 0 && s.sel! < j.length ? s.sel! : -1, checked: s.checked === true };
};

const FUNCIONAL: Puesto[] = [
  { id: "dg", n: "Dirección general", x: 240, y: 20, w: 170 },
  { id: "pro", n: "Producción", x: 62, y: 116, w: 106, padre: "dg", color: CAL.ok },
  { id: "mk", n: "Marketing", x: 181, y: 116, w: 106, padre: "dg", color: CAL.ok },
  { id: "fin", n: "Finanzas", x: 299, y: 116, w: 106, padre: "dg", color: CAL.ok },
  { id: "rh", n: "Personas", x: 418, y: 116, w: 106, padre: "dg", color: CAL.ok },
];

function FuncionalFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Hoja label="Estructura simple: una empresaria y seis empleados que dependen de ella">
        <Organigrama
          size={19}
          h={42}
          puestos={[{ id: "e", n: "Empresaria", x: 240, y: 34, w: 150 }, ...[0, 1, 2, 3, 4, 5].map((k) => ({ id: `p${k}`, n: "", x: 50 + k * 76, y: 158, w: 0, padre: "e" }))]}
        />
        {[0, 1, 2, 3, 4, 5].map((k) => <Icono key={k} t="persona" x={50 + k * 76} y={186} s={1.1} />)}
        <T x={240} y={262} size={20} bold color={CAL.muted}>estructura simple: todos dependen de una persona</T>
      </Hoja>
    );
  return (
    <Hoja label="Organigrama por funciones: producción, marketing, finanzas y personas">
      <Organigrama puestos={FUNCIONAL} h={42} size={19} />
      {(["engranaje", "megafono", "monedas", "familia"] as const).map((t, k) => <Icono key={t} t={t} x={62 + k * 118.7} y={200} s={1.05} />)}
      {beat >= 2 && (
        <>
          <Flecha x1={66} y1={250} x2={414} y2={250} doble color={CAL.bad} width={2.4} />
          <T x={240} y={284} size={20} bold color={CAL.bad}>un pedido urgente pasa por los cuatro</T>
        </>
      )}
    </Hoja>
  );
}

const MERCADO = [
  ["Por producto", ["Sillas", "Mesas", "Lámparas"], CAL.f],
  ["Por cliente", ["Hogares", "Hoteles", "Colegios"], CAL.ok],
  ["Por zona", ["Norte", "Centro", "Sur"], CAL.g],
] as const;

function MercadoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres formas de agrupar según el mercado: por producto, por cliente y por zona">
      {MERCADO.slice(0, beat + 1).map(([n, hijos, c], k) => (
        <g key={n}>
          <T x={14} y={44 + k * 106} size={20} bold anchor="start" color={c}>{n}</T>
          <Organigrama
            h={32}
            size={18}
            puestos={[{ id: "d", n: "Dirección", x: 292, y: 12 + k * 106, w: 104, color: CAL.muted }, ...hijos.map((h, i) => ({ id: h, n: h, x: 174 + i * 118, y: 64 + k * 106, w: 106, padre: "d", color: c }))]}
          />
        </g>
      ))}
    </Hoja>
  );
}

/** Estructura mixta: dos departamentos comunes y dos divisiones por zona. */
export function MixtaFigure() {
  return (
    <Hoja label="Estructura mixta: Finanzas e I+D comunes, y divisiones Norte y Sur con su producción y sus ventas">
      <Organigrama
        h={40}
        size={18}
        puestos={[
          { id: "dg", n: "Dirección general", x: 240, y: 16, w: 190, color: CAL.muted },
          { id: "f", n: "Finanzas", x: 50, y: 106, w: 84, padre: "dg" },
          { id: "i", n: "I+D", x: 430, y: 106, w: 84, padre: "dg" },
          { id: "n", n: "Norte", x: 154, y: 106, w: 106, padre: "dg", color: CAL.ok },
          { id: "s", n: "Sur", x: 326, y: 106, w: 106, padre: "dg", color: CAL.ok },
          { id: "np", n: "Taller", x: 115, y: 196, w: 70, padre: "n", color: CAL.ok },
          { id: "nv", n: "Ventas", x: 193, y: 196, w: 70, padre: "n", color: CAL.ok },
          { id: "sp", n: "Taller", x: 287, y: 196, w: 70, padre: "s", color: CAL.ok },
          { id: "sv", n: "Ventas", x: 365, y: 196, w: 70, padre: "s", color: CAL.ok },
        ]}
      />
      <T x={122} y={284} size={19} bold color={CAL.f}>en azul, por función</T>
      <T x={362} y={284} size={19} bold color={CAL.ok}>en verde, por zona</T>
    </Hoja>
  );
}

/** Estructura matricial: funciones en columnas y proyectos en filas. */
export function MatricialFigure() {
  const X = [176, 296, 416];
  const Y = [128, 236];
  return (
    <Hoja label="Estructura matricial: cada persona depende de una función y de un proyecto">
      {X.map((x) => <path key={x} d={`M ${x} 62 V 256`} stroke={CAL.f} strokeWidth={2} />)}
      {Y.map((y) => <path key={y} d={`M 106 ${y + 14} H 440`} stroke={CAL.ok} strokeWidth={2} />)}
      {["Diseño", "Taller", "Ventas"].map((n, k) => (
        <g key={n}>
          <rect x={X[k]! - 48} y={24} width={96} height={40} rx={6} fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.7} />
          <T x={X[k]!} y={50} size={19} bold color={CAL.f}>{n}</T>
        </g>
      ))}
      {["Tren", "Barco"].map((n, k) => (
        <g key={n}>
          <rect x={12} y={Y[k]! - 6} width={96} height={40} rx={6} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.7} />
          <T x={60} y={Y[k]! + 20} size={19} bold color={CAL.ok}>{n}</T>
        </g>
      ))}
      <circle cx={X[1]} cy={Y[0]! + 14} r={33} fill={tinte(CAL.p)} stroke={CAL.p} strokeWidth={2} />
      {X.flatMap((x) => Y.map((y) => <Icono key={`${x};${y}`} t="persona" x={x} y={y + 14} s={0.85} />))}
      <T x={240} y={304} size={19} bold color={CAL.p}>dos jefes: el del taller y el del proyecto del tren</T>
    </Hoja>
  );
}

const ALTO = 38;
/** Sitio de cada puesto: los colocados, en árbol; los demás, en las dos filas de abajo. */
function sitios(j: readonly number[]) {
  const pos: { x: number; y: number; w: number }[] = [];
  const hijos = (k: number) => j.map((_, i) => i).filter((i) => j[i] === k);
  const hojas = (k: number): number => Math.max(1, hijos(k).reduce((s, h) => s + hojas(h), 0));
  const u = Math.min(94, 472 / hojas(0));
  const pon = (k: number, x0: number, nivel: number) => {
    pos[k] = { x: x0 + (hojas(k) * u) / 2, y: 6 + nivel * 56, w: Math.min(86, u - 4) };
    let x = x0;
    for (const h of hijos(k)) {
      pon(h, x, nivel + 1);
      x += hojas(h) * u;
    }
  };
  pon(0, 240 - (hojas(0) * u) / 2, 0);
  for (let k = 1; k < j.length; k += 1) pos[k] ??= { x: 156 + ((k - 1) % 4) * 90, y: k < 5 ? 226 : 271, w: 84 };
  return pos;
}

export default function G03Departamentos() {
  const [state, setState] = useNotebookState("emp7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.j) : null;
  const pos = sitios(state.j);
  const pulsa = (k: number) =>
    setState((s) => {
      if (s.sel === k) return { ...s, sel: -1 };
      if (s.sel < 0 || nivel3(s.j, k) < 0) return { ...s, sel: k === 0 ? -1 : k };
      return { j: cuelga(s.j, s.sel, k), sel: -1, checked: false };
    });
  return (
    <Leccion
      id="emp7-03"
      title="Departamentos y organigrama"
      level={levelEmpresa(7)}
      dudas={G03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Agrupar por funciones",
          eyebrow: "del taller pequeño a los departamentos",
          figura: (beat) => <FuncionalFigure beat={beat} />,
          textos: [
            <p key="a">En una empresa de seis personas basta una <strong>estructura simple</strong>. Cuando crece, una sola persona no puede con todo y los puestos se agrupan en departamentos. El dibujo que los representa es el <strong>organigrama</strong>.</p>,
            <p key="b">Lo más habitual es agrupar <strong>por funciones</strong>: juntos los de producción, juntos los de marketing. Los especialistas aprenden unos de otros y nada se repite.</p>,
            <p key="c">El problema aparece con muchos productos o países: cada departamento mira lo suyo, y cualquier asunto que toque a varios tarda en resolverse.</p>,
          ],
        },
        {
          titulo: "Agrupar por el mercado",
          eyebrow: "producto, cliente o zona",
          figura: (beat) => <MercadoFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Por producto</strong>: cada división se encarga de uno, desde fabricarlo hasta venderlo. Conviene si los productos son muy distintos. También se llama estructura <strong>divisional</strong>.</p>,
            <p key="b"><strong>Por cliente</strong>: conviene si compran de forma distinta. Un hotel pide 300 sillas y negocia el precio; una familia compra cuatro.</p>,
            <div key="c">
              <p><strong>Por zona geográfica</strong>: conviene si cambian los gustos, las normas o el transporte.</p>
              <Note>Se responde antes al mercado, pero se duplican puestos: cada división tiene su contable y sus vendedores.</Note>
            </div>,
          ],
        },
        {
          titulo: "Mixta y matricial",
          eyebrow: "dos criterios a la vez",
          figura: (beat) => (beat === 0 ? <MixtaFigure /> : <MatricialFigure />),
          textos: [
            <div key="a">
              <p>La estructura <strong>mixta</strong> usa un criterio para unos departamentos y otro para el resto. Cada persona sigue teniendo un solo jefe.</p>
              <Note tone="red">Cae en el examen: una empresa sí puede combinar la agrupación funcional y la geográfica.</Note>
            </div>,
            <p key="b">En la <strong>matricial</strong> los dos criterios se cruzan. Cada persona depende a la vez de su departamento y de un proyecto. Da flexibilidad, pero dos jefes pueden pedir cosas contrarias.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir el criterio y dibujarlo",
        lead: "El criterio sale de lo que más cambia dentro de la empresa.",
        caption: "Un organigrama se dibuja de arriba abajo, con una línea de cada puesto a su jefe.",
        steps: [
          { tex: renglones("¿qué cambia más?", "  producto; cliente; zona; nada"), reason: "Buscamos la diferencia que obliga a trabajar de otra manera." },
          { tex: renglones("nada: por funciones"), reason: "Con pocos productos y un solo mercado, juntamos a los especialistas." },
          { tex: renglones("algo: divisiones"), reason: "Ponemos una división por cada producto, tipo de cliente o zona, con sus propios medios." },
          { tex: renglones("lo común: un departamento central"), reason: "Lo que no conviene repetir, como finanzas, cuelga de la dirección. Queda una estructura mixta." },
          { tex: renglones("un puesto, un jefe"), reason: "Repasamos las líneas. Si alguien tiene dos jefes, la estructura es matricial." },
        ],
      }}
      reto={{
        titulo: "Reto: construye el organigrama",
        lead: "Una empresa de muebles tiene una división de sillas y otra de mesas. Cada una fabrica en su taller y lleva sus ventas. Las finanzas son comunes a toda la empresa.",
        caption: "Pulsa un puesto y después a su jefe, que ya tiene que estar en el organigrama. Se pueden mover cuantas veces haga falta.",
        result,
        onCheck: () => setState((s) => ({ ...s, sel: -1, checked: true })),
        figura: (
          <Hoja label="Reto: organigrama que se construye puesto a puesto" interactive>
            {state.j.some((v, k) => k > 0 && v < 0) && (
              <>
                <rect x={4} y={219} width={472} height={97} rx={8} fill={CAL.card} stroke="#cbd5e1" strokeDasharray="6 5" />
                <T x={16} y={272} size={17} anchor="start" color={CAL.muted}>sin colocar</T>
              </>
            )}
            {state.j.map((jefe, k) => {
              if (jefe < 0) return null;
              const [a, b] = [pos[jefe]!, pos[k]!];
              return <path key={k} d={`M ${a.x} ${a.y + ALTO} V ${(a.y + ALTO + b.y) / 2} H ${b.x} V ${b.y}`} fill="none" stroke="#94a3b8" strokeWidth={1.8} />;
            })}
            {PUESTOS_3.map(([a, b], k) => {
              const c = result?.ok ? CAL.ok : state.sel === k ? CAL.p : k === 0 ? CAL.muted : CAL.f;
              const { x, y, w } = pos[k]!;
              const letra = w < 76 ? 14 : 17;
              const jefe = state.j[k]!;
              return (
                <g key={k} {...pulsable(`${nombre3(k)}: ${k === 0 ? "arriba" : jefe < 0 ? "sin colocar" : `depende de ${nombre3(jefe)}`}`, () => pulsa(k))}>
                  <rect x={x - w / 2 + 2} y={y + 3} width={w} height={ALTO} rx={6} fill="#dbe3ec" />
                  <rect x={x - w / 2} y={y} width={w} height={ALTO} rx={6} fill={tinte(c)} stroke={c} strokeWidth={state.sel === k ? 3 : 1.7} />
                  <T x={x} y={y + (b ? 16 : 25)} size={letra} bold color={c}>{a}</T>
                  {b && <T x={x} y={y + 32} size={letra} bold color={c}>{b}</T>}
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
