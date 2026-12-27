"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { CAL, Flecha, Hoja, Icono, Leccion, T, Tabla, levelEmpresa, pulsable, tinte } from "./dibujo";
import { CASOS_6, INICIAL_6, MERCADOS_6, checkR6, renglones, type R6 } from "./tema1";
import { A06_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 6. Competencia perfecta, monopolio, oligopolio y competencia monopolística. */

type State = R6 & { checked: boolean };
const INITIAL: State = { ...INICIAL_6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.z) && s.z.length === CASOS_6.length && s.z.every((v) => enRango(v, -1, 3)) && enRango(s.sel, -1, CASOS_6.length - 1) ? { z: s.z, sel: s.sel, checked: s.checked === true } : INITIAL;
};

function PerfectaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cinco puestos venden lo mismo al mismo precio; el que lo sube se queda sin clientes">
      <T x={240} y={24} size={20} bold>La misma manzana en cinco puestos</T>
      {[0, 1, 2, 3, 4].map((k) => {
        const caro = beat >= 1 && k === 4;
        const x = 50 + k * 95;
        return (
          <g key={k}>
            <Icono t="tienda" x={x} y={72} s={1.2} />
            <T x={x} y={126} size={22} bold color={caro ? CAL.bad : CAL.f}>{caro ? "2,20 €" : "2 €"}</T>
            {!caro && (
              <>
                <Icono t="persona" x={x} y={218} s={0.95} />
                <Flecha x1={x} y1={190} x2={x} y2={138} color={CAL.axis} />
              </>
            )}
            {caro && <T x={x} y={190} size={18} bold color={CAL.bad}>nadie</T>}
          </g>
        );
      })}
      {beat >= 1 && <T x={240} y={284} size={20} bold color={CAL.f}>El precio lo pone el mercado, no el puesto</T>}
    </Hoja>
  );
}

function PocosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Monopolio: un solo vendedor protegido por una barrera. Oligopolio: pocos vendedores">
      <T x={118} y={28} size={22} bold color={CAL.bad}>Monopolio</T>
      <Icono t="fabrica" x={118} y={86} s={1.6} n="un solo vendedor" size={19} />
      {[52, 118, 184].map((x) => (
        <g key={x}>
          <Icono t="persona" x={x} y={258} s={1.05} />
          <Flecha x1={x} y1={228} x2={118 + (x - 118) * 0.45} y2={160} />
        </g>
      ))}
      {beat >= 1 && <Icono t="candado" x={206} y={64} s={0.9} n="barrera" size={18} color={CAL.p} />}
      {beat >= 2 && (
        <>
          <path d="M 248 20 V 296" stroke="#cbd5e1" strokeWidth={1.6} strokeDasharray="6 6" />
          <T x={364} y={28} size={22} bold color={CAL.g}>Oligopolio</T>
          {[298, 364, 430].map((x) => (
            <g key={x}>
              <Icono t="fabrica" x={x} y={90} s={0.95} />
              <Icono t="persona" x={x} y={258} s={1.05} />
              <Flecha x1={x} y1={228} x2={x} y2={160} />
            </g>
          ))}
          <T x={364} y={144} size={19} bold>pocos, y se vigilan</T>
        </>
      )}
    </Hoja>
  );
}

const COLOR = [CAL.f, CAL.bad, CAL.g, CAL.p] as const;

function ComparaFigure({ beat }: { beat: number }) {
  const locales = [["de siempre", "9 €"], ["vegana", "12 €"], ["gourmet", "16 €"]] as const;
  return (
    <Hoja label="Hamburgueserías distintas con precios distintos, y tabla con los cuatro tipos de mercado">
      {locales.map(([n, p], k) => (
        <g key={n}>
          <Icono t="tienda" x={(beat >= 1 ? 36 : 72) + k * 158} y={beat >= 1 ? 32 : 110} s={beat >= 1 ? 1 : 1.7} />
          <T x={(beat >= 1 ? 107 : 72) + k * 158} y={beat >= 1 ? 32 : 180} size={beat >= 1 ? 17 : 22} bold color={CAL.p}>{n}</T>
          <T x={(beat >= 1 ? 107 : 72) + k * 158} y={beat >= 1 ? 52 : 208} size={beat >= 1 ? 17 : 22}>{p}</T>
        </g>
      ))}
      {beat >= 1 && (
        <Tabla
          x={6}
          y={72}
          rh={46}
          size={17}
          headSize={17}
          cols={[{ w: 132, head: "" }, { w: 76, head: "Venden" }, { w: 88, head: "Producto" }, { w: 74, head: "Entrar" }, { w: 98, head: "Fija precio" }]}
          filas={[["C. perfecta", "muchos", "igual", "fácil", "no"], ["C. monopolística", "muchos", "distinto", "fácil", "algo"], ["Oligopolio", "pocos", "igual o no", "difícil", "bastante"], ["Monopolio", "uno", "único", "cerrado", "sí"]]}
          tono={(i, j) => (j === 0 ? { fill: tinte([CAL.f, CAL.p, CAL.g, CAL.bad][i]!), color: [CAL.f, CAL.p, CAL.g, CAL.bad][i] } : undefined)}
        />
      )}
    </Hoja>
  );
}

export default function A06Mercados() {
  const [state, setState] = useNotebookState("emp1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.z) : null;
  const elige = (k: number) => setState((s) => ({ ...s, sel: s.sel === k ? -1 : k, checked: false }));
  const coloca = (m: number) => setState((s) => (s.sel < 0 ? s : { z: s.z.map((v, i) => (i === s.sel ? m : v)), sel: -1, checked: false }));
  return (
    <Leccion
      id="emp1-06"
      title="Tipos de mercado"
      level={levelEmpresa(1)}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Competencia perfecta",
          eyebrow: "nadie manda en el precio",
          figura: (beat) => <PerfectaFigure beat={beat} />,
          textos: [
            <p key="a">Muchos compradores y muchos vendedores de un producto <strong>homogéneo</strong>: da igual a quién comprarlo. Todos conocen los precios y cualquiera puede entrar o salir.</p>,
            <p key="b">Por eso ninguna empresa tiene <strong>poder de mercado</strong>: si sube el precio, pierde a los clientes. Se dice que es precio-aceptante.</p>,
          ],
        },
        {
          titulo: "Monopolio y oligopolio",
          eyebrow: "pregunta de examen",
          figura: (beat) => <PocosFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>En el <strong>monopolio</strong> hay un <strong>único vendedor</strong>. Quien quiera el producto tiene que comprárselo a él, y puede poner un precio alto.</p>
              <Note tone="red">Lo que lo define es quién vende. Un solo comprador es otra cosa: un monopsonio.</Note>
            </div>,
            <p key="b">Dura porque una <strong>barrera de entrada</strong> frena a los demás: una patente, una concesión, una red carísima o el control de un recurso.</p>,
            <p key="c">En el <strong>oligopolio</strong> hay <strong>pocos</strong> vendedores grandes. Si uno baja el precio, los otros responden; a veces siguen a un líder.</p>,
          ],
        },
        {
          titulo: "Competencia monopolística",
          eyebrow: "muchos, pero distintos",
          figura: (beat) => <ComparaFigure beat={beat} />,
          textos: [
            <p key="a">Muchas empresas venden productos <strong>parecidos, pero diferenciados</strong> por marca, calidad o sitio. Cada una puede cobrar algo más sin perder a todos sus clientes.</p>,
            <div key="b">
              <p>Los cuatro tipos se distinguen por cuántos venden, si el producto es igual y si es fácil entrar.</p>
              <Note>Todos menos el primero son competencia imperfecta: el vendedor influye en el precio.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: reconocer el mercado",
        lead: "Dan un caso y hay que decir en qué tipo de mercado está. Se pregunta siempre en este orden.",
        caption: "Se cuentan los vendedores, no los compradores.",
        steps: [
          { tex: renglones("un vendedor: monopolio"), reason: "Contamos los vendedores que tiene a mano el comprador." },
          { tex: renglones("pocos vendedores: oligopolio"), reason: "Si son pocos y cada uno pesa mucho, paramos aquí." },
          { tex: renglones("muchos y producto igual: competencia perfecta", "muchos y producto distinto: monopolística"), reason: "Si son muchos, miramos si al comprador le da igual a quién comprar." },
          { tex: renglones("barreras: monopolio u oligopolio", "entrada libre: los otros dos"), reason: "Comprobamos con la facilidad para montar una empresa nueva." },
        ],
      }}
      reto={{
        titulo: "Reto: cada caso en su mercado",
        lead: "Coloca los seis casos en los cuatro tipos de mercado. Algún mercado se lleva más de uno.",
        caption: "Pulsa un caso y después el recuadro donde va.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis casos y cuatro tipos de mercado" interactive>
            {MERCADOS_6.map((m, k) => {
              const x = 6 + (k % 2) * 237;
              const y = 6 + Math.floor(k / 2) * 100;
              const c = COLOR[k]!;
              const dentro = CASOS_6.filter((_, i) => state.z[i] === k);
              return (
                <g key={m} {...pulsable(`Mercado: ${m}`, () => coloca(k))}>
                  <rect x={x} y={y} width={231} height={93} rx={9} fill={tinte(c)} stroke={c} strokeWidth={state.sel >= 0 ? 2.4 : 1.6} />
                  <T x={x + 115} y={y + 22} size={19} bold color={c}>{m}</T>
                  {dentro.map((v, i) => <T key={v.n} x={x + (dentro.length > 2 && i % 2 ? 172 : dentro.length > 2 ? 60 : 115)} y={y + 48 + (dentro.length > 2 ? Math.floor(i / 2) * 18 : i * 22)} size={dentro.length > 2 ? 16 : 19}>{v.n}</T>)}
                </g>
              );
            })}
            {CASOS_6.map((v, k) => {
              const x = 6 + (k % 3) * 158;
              const y = 212 + Math.floor(k / 3) * 54;
              const on = state.sel === k;
              const puesto = state.z[k]! >= 0;
              return (
                <g key={v.n} {...pulsable(`Caso: ${v.n}`, () => elige(k))} opacity={puesto && !on ? 0.5 : 1}>
                  <rect x={x} y={y} width={152} height={48} rx={8} fill={on ? CAL.pTint : "#fff"} stroke={on ? CAL.p : CAL.axis} strokeWidth={on ? 2.6 : 1.4} />
                  <T x={x + 76} y={y + 21} size={18} bold color={on ? CAL.p : CAL.ink}>{v.n}</T>
                  <T x={x + 76} y={y + 40} size={16} color={CAL.muted}>{v.sub}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
