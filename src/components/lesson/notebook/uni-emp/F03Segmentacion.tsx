"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Hoja, Icono, Leccion, T, levelEmpresa, tinte } from "./dibujo";
import { GRUPOS_3, INICIAL_3, RIVALES_3, checkR3, type Punto6 } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";
import { Gente, Mapa, PASO_MAPA, PX, PY, deMapa } from "./tema6-piezas";

/** Empresa; Tema 6; 3. Segmentar el mercado, elegir segmentos y posicionarse. */

type State = { m: Punto6; checked: boolean };
const INITIAL: State = { m: INICIAL_3, checked: false };
const enMapa = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 10;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return s.m && enMapa(s.m.p) && enMapa(s.m.c) ? { m: { p: s.m.p, c: s.m.c }, checked: s.checked === true } : INITIAL;
};

const SITIOS: readonly [number, number][] = [[-34, -36], [-72, -30], [-48, -76], [-28, -100], [-84, -62]];

function DividirFigure({ beat }: { beat: number }) {
  const color = (sx: number, sy: number) => (beat < 1 ? CAL.muted : beat < 2 ? (sx < 0 ? CAL.f : CAL.g) : sx < 0 ? (sy < 0 ? CAL.f : CAL.p) : sy < 0 ? CAL.g : CAL.ok);
  return (
    <Hoja label="Un mercado dividido por edad y después por lugar">
      <circle cx={240} cy={162} r={124} fill={CAL.card} stroke="#94a3b8" strokeWidth={1.8} />
      {beat >= 1 && (
        <>
          <path d="M 240 38 V 286" stroke={CAL.axis} strokeWidth={2} />
          <T x={60} y={168} size={21} bold color={CAL.f}>jóvenes</T>
          <T x={422} y={168} size={21} bold color={CAL.g}>mayores</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 116 162 H 364" stroke={CAL.axis} strokeWidth={2} />
          <T x={240} y={27} size={21} bold>ciudad</T>
          <T x={240} y={309} size={21} bold>pueblo</T>
        </>
      )}
      {[-1, 1].flatMap((sx) => [-1, 1].flatMap((sy) => SITIOS.map(([dx, dy]) => <Gente key={`${sx}${sy}${dx}`} x={240 + (sx < 0 ? dx : -dx)} y={162 + (sy < 0 ? dy : -dy)} s={1.35} color={color(sx, sy)} />)))}
    </Hoja>
  );
}

function EstrategiasFigure({ beat }: { beat: number }) {
  const cols = [
    { n: "indiferenciado", a: "una oferta", b: "para todos", on: [CAL.f, CAL.f, CAL.f] },
    { n: "diferenciado", a: "una oferta", b: "por segmento", on: [CAL.f, CAL.g, CAL.ok] },
    { n: "concentrado", a: "solo uno", b: "de los segmentos", on: [null, CAL.p, null] },
  ];
  return (
    <Hoja label="Marketing indiferenciado, diferenciado y concentrado">
      {cols.slice(0, beat + 1).map((c, k) => {
        const x = 10 + k * 157;
        return (
          <g key={c.n}>
            <T x={x + 73} y={30} size={20} bold>{c.n}</T>
            {c.on.map((color, i) => (
              <g key={i}>
                <rect x={x} y={44 + i * 70} width={146} height={62} rx={8} fill={color ? tinte(color) : "#fff"} stroke={color ?? "#cbd5e1"} strokeWidth={1.7} />
                {[0, 1, 2].map((j) => <Gente key={j} x={x + 22 + j * 20} y={75 + i * 70} s={1.2} color={color ?? "#cbd5e1"} />)}
                {color && k > 0 && <Icono t="caja" x={x + 112} y={74 + i * 70} s={0.85} />}
              </g>
            ))}
            {k === 0 && <Icono t="caja" x={x + 110} y={145} s={1.15} />}
            <T x={x + 73} y={276} size={19}>{c.a}</T>
            <T x={x + 73} y={298} size={19}>{c.b}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

export function PosicionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Mapa de posicionamiento con tres marcas, por precio y calidad">
      <Mapa rivales={RIVALES_3} grupos={beat >= 1 ? GRUPOS_3 : []}>
        {beat >= 1 && <circle cx={PX(4)} cy={PY(7)} r={50} fill="none" stroke={CAL.ok} strokeWidth={2.2} strokeDasharray="7 5" />}
      </Mapa>
      {beat >= 1 && <T x={54} y={92} size={20} bold color={CAL.ok}>hueco</T>}
    </Hoja>
  );
}

export default function F03Segmentacion() {
  const [state, setState] = useNotebookState("emp6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.m) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp6-03"
      title="Segmentación y posicionamiento"
      level={levelEmpresa(6)}
      dudas={F03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dividir el mercado",
          eyebrow: "qué es un segmento",
          figura: (beat) => <DividirFigure beat={beat} />,
          textos: [
            <p key="a">En un mercado no todos buscan lo mismo. <strong>Segmentar</strong> es dividirlo en grupos de clientes que se parecen entre sí al comprar.</p>,
            <p key="b">En un mercado de <strong>consumo</strong> se usan variables geográficas, demográficas (edad, renta), psicográficas (estilo de vida) y conductuales (cuánto y para qué se compra).</p>,
            <p key="c">Se pueden cruzar dos. En un mercado <strong>industrial</strong>, donde compran empresas, se miran el lugar, el sector, el tamaño del cliente y el usuario final.</p>,
          ],
        },
        {
          titulo: "A cuántos segmentos dirigirse",
          eyebrow: "tres estrategias",
          figura: (beat) => <EstrategiasFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Indiferenciado:</strong> la misma oferta para todo el mercado. Es lo normal con la sal o las servilletas.</p>,
            <p key="b"><strong>Diferenciado:</strong> una oferta distinta para cada segmento. Una operadora de móvil tiene tarifas para jóvenes, familias y empresas.</p>,
            <p key="c"><strong>Concentrado:</strong> se elige un segmento, o muy pocos, y se deja el resto. Es lo que hace un taller que solo fabrica guitarras para zurdos.</p>,
          ],
        },
        {
          titulo: "El mapa de posicionamiento",
          eyebrow: "el sitio en la mente del cliente",
          figura: (beat) => <PosicionFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>posicionamiento</strong> es cómo ve el cliente una marca, comparada con las demás. Se dibuja en un mapa con dos ejes: aquí, precio y calidad.</p>,
            <div key="b">
              <p>Si se añaden los clientes, aparecen los huecos: gente que quiere algo que ninguna marca ofrece.</p>
              <Note>No basta con que un sitio esté libre. Junto a C tampoco hay clientes, y por algo será.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: segmento y cuota",
        lead: "Antes de elegir un segmento hay que saber cuánto vale. Después, qué parte de él se lleva la empresa.",
        caption: "La cuota compara a la empresa con todo el mercado, no consigo misma.",
        steps: [
          { tex: String.raw`\text{clientes} = \text{población} \cdot \frac{\%}{100}`, reason: "Calculamos cuántas personas forman el segmento. Si hay varios filtros, multiplicamos por cada uno." },
          { tex: String.raw`\text{mercado} = \text{clientes} \cdot \text{gasto medio}`, reason: "Multiplicamos por lo que gasta cada uno al año: es el tamaño del segmento en euros." },
          { tex: String.raw`\text{cuota} = \frac{\text{ventas de la empresa}}{\text{ventas del mercado}} \cdot 100`, reason: "Dividimos las ventas de la empresa entre las de todas las empresas juntas." },
          { tex: String.raw`\text{ventas previstas} = \text{mercado} \cdot \frac{\text{cuota}}{100}`, reason: "Al revés, con la cuota que esperamos conseguir estimamos nuestras ventas." },
        ],
      }}
      reto={{
        titulo: "Reto: encuentra tu sitio",
        lead: "Vas a lanzar una marca de cafeteras. Las figuras son clientes, colocados según lo que buscan; A, B y C son las marcas que ya existen.",
        caption: "Arrastra el punto «tú» hasta el mejor sitio. También se mueve con las flechas del teclado.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: mapa de posicionamiento con tres marcas y tres grupos de clientes" interactive>
            <Mapa rivales={RIVALES_3} grupos={GRUPOS_3} />
            <DraggablePoint
              x={PX(state.m.p)}
              y={PY(state.m.c)}
              label={`Tu marca: precio ${state.m.p}, calidad ${state.m.c}`}
              color={c}
              step={PASO_MAPA}
              onMove={(x, y) => {
                const m = deMapa(x, y);
                if (m.p !== state.m.p || m.c !== state.m.c) setState({ m, checked: false });
              }}
            />
            <T x={PX(state.m.p) + (state.m.p > 9 ? -11 : 11)} y={PY(state.m.c) + 6} size={17} bold anchor={state.m.p > 9 ? "end" : "start"} color={c}>tú</T>
          </Hoja>
        ),
      }}
    />
  );
}
