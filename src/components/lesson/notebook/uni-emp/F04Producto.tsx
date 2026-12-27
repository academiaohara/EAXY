"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreX, Curva, Grafica, type Ejes } from "../uni-calc/grafica";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, q, tinte } from "./dibujo";
import { FASES_4, INICIAL_4, PRODUCTOS_4, beneficio4, checkR4, renglones, ventas4 } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";

/** Empresa; Tema 6; 4. El producto: atributos, gama y ciclo de vida. */

type State = { x: number[]; checked: boolean };
const INITIAL: State = { x: INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.x) && s.x.length === 4 && s.x.every((v) => typeof v === "number" && v >= 0 && v <= 8) ? { x: s.x, checked: s.checked === true } : INITIAL;
};

const ATRIBUTOS = [
  { n: "Diseño", sub: "forma, color, calidad", at: 0, c: CAL.f },
  { n: "Tamaño", sub: "cantidad por envase", at: 0, c: CAL.f },
  { n: "Marca", sub: "nombre y logotipo", at: 1, c: CAL.p },
  { n: "Envase", sub: "protege, informa y distingue", at: 1, c: CAL.p },
  { n: "Servicios", sub: "garantía, instalación", at: 2, c: CAL.ok },
];

function AtributosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los atributos de un producto: diseño, tamaño, marca, envase y servicios">
      {ATRIBUTOS.map((a, k) => a.at <= beat && <path key={a.n} d={`M 150 160 L 236 ${35 + k * 62}`} stroke={a.c} strokeWidth={1.6} strokeDasharray="5 4" />)}
      <circle cx={92} cy={154} r={76} fill="#fff" stroke="#cbd5e1" strokeWidth={1.6} />
      <Icono t="caja" x={92} y={148} s={2.3} />
      <T x={92} y={262} size={22} bold>producto</T>
      {ATRIBUTOS.map((a, k) => a.at <= beat && <Bloque key={a.n} x={236} y={8 + k * 62} w={230} h={53} n={a.n} sub={a.sub} size={21} subSize={17} color={a.c} />)}
    </Hoja>
  );
}

const LINEAS = [
  { n: "champú", c: CAL.f, p: ["liso", "rizado", "infantil", "seco"] },
  { n: "gel", c: CAL.ok, p: ["clásico", "avena"] },
  { n: "crema", c: CAL.g, p: ["manos", "cara", "solar"] },
];

function GamaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Gama con tres líneas de producto: champú, gel y crema">
      {LINEAS.map((l, k) => {
        const x = 96 + k * 126;
        return (
          <g key={l.n}>
            <T x={x + 57} y={74} size={22} bold color={l.c}>{l.n}</T>
            {l.p.map((p, i) => (
              <g key={p}>
                <rect x={x} y={86 + i * 54} width={114} height={45} rx={7} fill={tinte(l.c)} stroke={l.c} strokeWidth={1.6} />
                <T x={x + 57} y={115 + i * 54} size={20} color={l.c}>{p}</T>
              </g>
            ))}
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <Flecha x1={96} y1={42} x2={462} y2={42} color={CAL.p} doble />
          <T x={279} y={30} size={20} bold color={CAL.p}>amplitud: 3 líneas</T>
          <Flecha x1={76} y1={88} x2={76} y2={292} color={CAL.bad} doble />
          <g transform="translate(56 190) rotate(-90)"><T x={0} y={0} size={20} bold color={CAL.bad}>profundidad: 4</T></g>
        </>
      )}
    </Hoja>
  );
}

const COLOR_FASE = [CAL.p, CAL.ok, CAL.f, CAL.bad] as const;
const CLIENTES = ["innovadores", "adoptadores", "mayoría", "rezagados"] as const;

/** Las cuatro bandas del ciclo, con el nombre de la fase encima. */
function Fases({ e, y, size = 18 }: { e: Ejes; y: number; size?: number }) {
  return (
    <g>
      {FASES_4.map((f, k) => (
        <g key={f}>
          <T x={q(e.X(2 * k + 1))} y={y} size={size} bold color={COLOR_FASE[k]}>{f}</T>
          {k > 0 && <path d={`M ${q(e.X(2 * k))} ${e.top} V ${e.bottom}`} stroke="#94a3b8" strokeWidth={1.3} strokeDasharray="5 5" />}
        </g>
      ))}
    </g>
  );
}

export function CicloFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Ciclo de vida: ventas y beneficio en introducción, crecimiento, madurez y declive"
      vista={{ xMin: 1e-6, xMax: 8, yMin: -1.7, yMax: 8.4 }}
      area={{ left: 18, right: 460, top: 40, bottom: 290 }}
      xMarcas={[]}
      yMarcas={[]}
      sinCuadricula
      xLabel=""
      yLabel=""
      overlay={(e) => (
        <>
          {beat >= 1 && <Fases e={e} y={24} />}
          <T x={q(e.X(3.35))} y={q(e.Y(6.8))} size={20} bold anchor="end" color={CAL.f}>ventas</T>
          {beat >= 2 && <T x={q(e.X(5))} y={q(e.Y(2.7))} size={20} bold color={CAL.ok}>beneficio</T>}
          {beat >= 2 && <T x={q(e.X(1.05))} y={q(e.Y(-1.55)) + 5} size={17} bold color={CAL.bad}>pérdida</T>}
          {beat < 2 && <T x={456} y={q(e.Y(0)) + 20} size={17} anchor="end" color={CAL.muted}>tiempo</T>}
          {beat >= 2 && CLIENTES.map((c, k) => <T key={c} x={q(e.X(2 * k + 1))} y={312} size={17} color={COLOR_FASE[k]}>{c}</T>)}
        </>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={ventas4} from={0} to={8} />
          {beat >= 2 && <Curva e={e} f={beneficio4} from={0} to={8} color={CAL.ok} />}
        </>
      )}
    </Grafica>
  );
}

export default function F04Producto() {
  const [state, setState] = useNotebookState("emp6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.x) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp6-04"
      title="El producto y su ciclo de vida"
      level={levelEmpresa(6)}
      dudas={F04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Más que un objeto",
          eyebrow: "los atributos del producto",
          figura: (beat) => <AtributosFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>producto</strong> es todo lo que se ofrece para satisfacer una necesidad: un bien o un servicio. Se empieza por su <strong>diseño</strong> y su <strong>tamaño</strong>.</p>,
            <p key="b">La <strong>marca</strong> puede ser del fabricante, <strong>única</strong> para todos sus productos o <strong>múltiple</strong>, o del distribuidor, como las de los supermercados. El <strong>envase</strong> protege, informa y distingue.</p>,
            <p key="c">Los <strong>servicios</strong> también se compran: garantía, montaje, financiación. En una caldera pueden pesar más que el diseño.</p>,
          ],
        },
        {
          titulo: "La gama",
          eyebrow: "amplitud y profundidad",
          figura: (beat) => <GamaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>gama</strong>, o surtido, es todo lo que vende la empresa. Se agrupa en <strong>líneas</strong>: productos que cubren una necesidad parecida.</p>,
            <div key="b">
              <p>La <strong>amplitud</strong> es el número de líneas. La <strong>profundidad</strong>, el número de productos de cada línea.</p>
              <Note>Una ferretería de barrio es amplia y poco profunda: de todo, pero un modelo de cada. Una tienda de zapatillas, al revés.</Note>
            </div>,
          ],
        },
        {
          titulo: "El ciclo de vida",
          eyebrow: "cuatro fases",
          figura: (beat) => <CicloFigure beat={beat} />,
          textos: [
            <p key="a">Las <strong>ventas</strong> de un producto no son constantes: despegan despacio, suben, se frenan y acaban bajando.</p>,
            <p key="b">Son cuatro fases: <strong>introducción</strong>, <strong>crecimiento</strong>, <strong>madurez</strong> y <strong>declive</strong>. En cada una cambia lo que hay que hacer: dar a conocer, llegar a más gente, competir en precio, y renovar o retirar.</p>,
            <p key="c">El <strong>beneficio</strong> va por detrás. Al principio es negativo, porque ya se ha pagado el desarrollo. También cambian los compradores: de los innovadores a los rezagados.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: reconocer la fase",
        lead: "Te dan las ventas y el beneficio de varios años, y preguntan en qué fase está el producto.",
        caption: "Lo que decide es hacia dónde van las ventas, no si son muchas o pocas.",
        steps: [
          { tex: renglones("ventas bajas y beneficio negativo"), reason: "Si vende poco y todavía pierde dinero, está en la introducción." },
          { tex: renglones("ventas que suben deprisa"), reason: "Si las ventas se multiplican y aparece el beneficio, está en el crecimiento." },
          { tex: renglones("ventas altas y casi iguales"), reason: "Si de un año a otro apenas cambian, está en la madurez." },
          { tex: renglones("ventas que bajan año tras año"), reason: "Si caen y arrastran al beneficio, está en el declive." },
        ],
      }}
      reto={{
        titulo: "Reto: cada producto en su fase",
        lead: "Una empresa vende cuatro productos. Lee cómo le va a cada uno y llévalo a su sitio en la curva de ventas.",
        caption: "Arrastra los puntos A, B, C y D por la curva.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: cuatro productos sobre la curva del ciclo de vida"
            vista={{ xMin: 1e-6, xMax: 8, yMin: 0, yMax: 8.8 }}
            area={{ left: 14, right: 462, top: 28, bottom: 190 }}
            xMarcas={[]}
            yMarcas={[]}
            sinCuadricula
            xLabel=""
            yLabel=""
            interactive
            overlay={(e) => (
              <>
                <Fases e={e} y={16} />
                {PRODUCTOS_4.map((p, k) => (
                  <g key={p.n}>
                    <ArrastreX e={e} x={state.x[k]!} f={ventas4} min={0} max={8} paso={0.5} color={c} label={`Producto ${p.n}: ${String(state.x[k]).replace(".", ",")}`} onChange={(v) => setState((s) => ({ x: s.x.map((u, i) => (i === k ? v : u)), checked: false }))} />
                    <T x={q(e.X(state.x[k]!)) - 13} y={q(e.Y(ventas4(state.x[k]!))) - 9} size={20} bold color={c}>{p.n}</T>
                  </g>
                ))}
                {PRODUCTOS_4.map((p, k) => {
                  const x = 6 + (k % 2) * 238;
                  const y = 204 + Math.floor(k / 2) * 58;
                  return (
                    <g key={p.n}>
                      <rect x={x} y={y} width={230} height={52} rx={8} fill="#fff" stroke="#cbd5e1" strokeWidth={1.5} />
                      <T x={x + 20} y={y + 35} size={26} bold color={c}>{p.n}</T>
                      <T x={x + 38} y={y + 22} size={18} anchor="start">{p.t[0]}</T>
                      <T x={x + 38} y={y + 42} size={18} anchor="start">{p.t[1]}</T>
                    </g>
                  );
                })}
              </>
            )}
          >
            {(e) => <Curva e={e} f={ventas4} from={0} to={8} />}
          </Grafica>
        ),
      }}
    />
  );
}
