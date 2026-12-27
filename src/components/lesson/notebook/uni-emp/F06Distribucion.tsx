"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, T, esLista, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { CANALES_6, COBERTURAS_6, PRODUCTOS_6, checkR6, renglones, siguiente } from "./tema6";
import { F06_DOUBTS } from "./tema6-dudas";

/** Empresa; Tema 6; 6. La distribución: intermediarios, canal y cobertura. */

type State = { v: string[]; checked: boolean };
const INITIAL: State = { v: PRODUCTOS_6.flatMap(() => ["?", "?"]), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.v, 6, [...CANALES_6, ...COBERTURAS_6]) ? { v: s.v, checked: s.checked === true } : INITIAL;
};

const FAB = [82, 162, 242];
const CLI = [64, 126, 188, 250];

function ContactosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres fabricantes y cuatro clientes: 12 contactos sin intermediario y 7 con él">
      <Marco x={8} y={8} w={226} h={304} n="sin intermediario" color={CAL.bad} size={20}>
        {FAB.flatMap((a) => CLI.map((b) => <path key={`${a};${b}`} d={`M 66 ${a} L 184 ${b}`} stroke={CAL.bad} strokeWidth={1.5} opacity={0.7} />))}
        {FAB.map((y) => <Icono key={y} t="fabrica" x={42} y={y} s={0.75} />)}
        {CLI.map((y) => <Icono key={y} t="persona" x={200} y={y} s={0.75} />)}
        <T x={121} y={300} size={20} bold color={CAL.bad}>3 por 4 = 12 contactos</T>
      </Marco>
      {beat >= 1 && (
        <Marco x={246} y={8} w={226} h={304} n="con intermediario" color={CAL.ok} size={20}>
          {FAB.map((a) => <path key={a} d={`M 304 ${a} L 358 160`} stroke={CAL.ok} strokeWidth={2} />)}
          {CLI.map((b) => <path key={b} d={`M 358 160 L 422 ${b}`} stroke={CAL.ok} strokeWidth={2} />)}
          {FAB.map((y) => <Icono key={y} t="fabrica" x={280} y={y} s={0.75} />)}
          {CLI.map((y) => <Icono key={y} t="persona" x={438} y={y} s={0.75} />)}
          <Icono t="almacen" x={358} y={158} s={0.95} />
          <T x={359} y={300} size={20} bold color={CAL.ok}>3 + 4 = 7 contactos</T>
        </Marco>
      )}
    </Hoja>
  );
}

const CADENA: Record<string, readonly [TipoIcono, string][]> = {
  directo: [["fabrica", "productor"], ["persona", "cliente"]],
  corto: [["fabrica", "productor"], ["tienda", "minorista"], ["persona", "cliente"]],
  largo: [["fabrica", "productor"], ["almacen", "mayorista"], ["tienda", "minorista"], ["persona", "cliente"]],
};

function CanalesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Canal directo, corto y largo, según las empresas que hay en medio">
      {(["directo", "corto", "largo"] as const).slice(0, beat + 1).map((n, k) => {
        const y = 44 + k * 106;
        const pasos = CADENA[n]!;
        const X = (i: number) => 142 + (i * 300) / (pasos.length - 1);
        return (
          <g key={n}>
            {k > 0 && <path d={`M 12 ${y - 47} H 468`} stroke={CAL.grid} strokeWidth={1.5} />}
            <T x={48} y={y + 2} size={23} bold color={CAL.f}>{n}</T>
            <T x={48} y={y + 24} size={17} color={CAL.muted}>{["nadie", "una empresa", "dos o más"][k]}</T>
            {pasos.slice(1).map((_, i) => <Flecha key={i} x1={X(i) + 30} y1={y} x2={X(i + 1) - 30} y2={y} color={CAL.f} />)}
            {pasos.map(([t, r], i) => <Icono key={r} t={t} x={X(i)} y={y} s={0.9} n={r} size={18} />)}
          </g>
        );
      })}
    </Hoja>
  );
}

/** Doce locales de una ciudad: encendidos los que venden el producto. */
const LOCALES = Array.from({ length: 12 }, (_, k) => k);
function CoberturaFigure({ beat }: { beat: number }) {
  const cols = [
    { n: "intensiva", on: LOCALES, a: "en todos los sitios", b: "chicles, recargas", c: CAL.f },
    { n: "selectiva", on: [1, 5, 6, 9], a: "en unos elegidos", b: "ropa deportiva", c: CAL.p },
    { n: "exclusiva", on: [4], a: "uno por zona", b: "coches de lujo", c: CAL.g },
  ];
  return (
    <Hoja label="Distribución intensiva, selectiva y exclusiva">
      {cols.slice(0, beat + 1).map((col, k) => (
        <Marco key={col.n} x={6 + k * 158} y={8} w={152} h={304} n={col.n} color={col.c} size={22}>
          {LOCALES.map((i) => {
            const x = 34 + k * 158 + (i % 3) * 48;
            const y = 66 + Math.floor(i / 3) * 44;
            return col.on.includes(i) ? <Icono key={i} t="tienda" x={x} y={y} s={0.66} /> : <rect key={i} x={x - 13} y={y - 11} width={26} height={24} rx={3} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.3} />;
          })}
          <T x={82 + k * 158} y={258} size={18} bold color={col.c}>{col.a}</T>
          <T x={82 + k * 158} y={286} size={18} color={CAL.muted}>{col.b}</T>
        </Marco>
      ))}
    </Hoja>
  );
}

const PUNTOS: Record<string, readonly number[]> = { "?": [], intensiva: [0, 1, 2, 3, 4, 5, 6, 7, 8], selectiva: [1, 3, 8], exclusiva: [4] };

export default function F06Distribucion() {
  const [state, setState] = useNotebookState("emp6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.v) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  const cambia = (i: number) => setState((s) => ({ v: s.v.map((u, j) => (j === i ? siguiente<string>(i % 2 ? COBERTURAS_6 : CANALES_6, u) : u)), checked: false }));
  return (
    <Leccion
      id="emp6-06"
      title="La distribución"
      level={levelEmpresa(6)}
      dudas={F06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Para qué sirve un intermediario",
          eyebrow: "acercar el producto",
          figura: (beat) => <ContactosFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>distribución</strong> pone el producto donde, cuando y en la cantidad que el cliente lo quiere. Si cada fabricante vende a cada cliente, los contactos se multiplican.</p>,
            <div key="b">
              <p>Un <strong>intermediario</strong> los reduce y además almacena, transporta y ofrece variedad.</p>
              <Note>El <strong>mayorista</strong> vende a otras empresas. El <strong>minorista</strong>, al consumidor final.</Note>
            </div>,
          ],
        },
        {
          titulo: "El canal",
          eyebrow: "cuántas empresas hay en medio",
          figura: (beat) => <CanalesFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Directo:</strong> el productor vende al cliente, en tiendas propias o en su web. Es lo normal en la venta de maquinaria a empresas.</p>,
            <p key="b"><strong>Corto:</strong> hay un solo intermediario, el minorista. Es indirecto, igual que el largo.</p>,
            <p key="c"><strong>Largo:</strong> hay dos o más. Llega a miles de tiendas pequeñas, pero el fabricante controla menos el precio y el servicio.</p>,
          ],
        },
        {
          titulo: "La cobertura",
          eyebrow: "en cuántos puntos se vende",
          figura: (beat) => <CoberturaFigure beat={beat} />,
          textos: [
            <div key="a">
              <p><strong>Intensiva:</strong> en todos los puntos de venta posibles. Es para compras frecuentes y sin pensar.</p>
              <Note tone="red">Sale en el examen: si el móvil de prepago se recarga en tiendas propias, quioscos y supermercados, la distribución es intensiva.</Note>
            </div>,
            <p key="b"><strong>Selectiva:</strong> en un número limitado de tiendas, elegidas porque asesoran bien o cuidan la marca.</p>,
            <p key="c"><strong>Exclusiva:</strong> en un único punto de venta por zona. Da prestigio y control, a cambio de estar en menos sitios.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: describir una distribución",
        lead: "Un enunciado cuenta cómo se vende un producto. Hay dos preguntas distintas, y se contestan por separado.",
        caption: "Canal: cuántas empresas. Cobertura: cuántos puntos de venta.",
        steps: [
          { tex: renglones("productor ... cliente final"), reason: "Escribimos los dos extremos y ponemos en medio cada empresa que compra para revender." },
          { tex: renglones("0: directo; 1: corto; 2 o más: largo"), reason: "Contamos las de en medio. Las tiendas propias no cuentan." },
          { tex: renglones("todos; algunos; uno por zona"), reason: "Miramos en cuántos puntos de venta está el producto." },
          { tex: renglones("intensiva; selectiva; exclusiva"), reason: "Ponemos nombre a la cobertura." },
        ],
      }}
      reto={{
        titulo: "Reto: tres productos, tres caminos",
        lead: "Lee cómo se vende cada producto y dibuja su distribución: a la izquierda, el canal; a la derecha, la cobertura.",
        caption: "Pulsa cada recuadro para cambiarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: canal y cobertura de tres productos" interactive>
            {PRODUCTOS_6.map((p, k) => {
              const y = 4 + k * 106;
              const canal = state.v[2 * k]!;
              const cob = state.v[2 * k + 1]!;
              const pasos = CADENA[canal];
              return (
                <g key={p.n}>
                  <T x={8} y={y + 19} size={19} bold anchor="start">{p.t}</T>
                  <g {...pulsable(`Canal de ${p.n}: ${canal}`, () => cambia(2 * k))}>
                    <rect x={6} y={y + 28} width={302} height={66} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.6} strokeDasharray={pasos ? undefined : "6 5"} />
                    {pasos ? (
                      <>
                        {pasos.slice(1).map((_, i) => {
                          const X = (j: number) => 34 + (j * 184) / (pasos.length - 1);
                          return <Flecha key={i} x1={X(i) + 20} y1={y + 61} x2={X(i + 1) - 18} y2={y + 61} color={c} />;
                        })}
                        {pasos.map(([t], i) => <Icono key={t} t={t} x={34 + (i * 184) / (pasos.length - 1)} y={y + 61} s={0.62} />)}
                        <T x={272} y={y + 67} size={20} bold color={c}>{canal}</T>
                      </>
                    ) : (
                      <T x={157} y={y + 68} size={21} bold color={c}>¿canal?</T>
                    )}
                  </g>
                  <g {...pulsable(`Cobertura de ${p.n}: ${cob}`, () => cambia(2 * k + 1))}>
                    <rect x={318} y={y + 28} width={156} height={66} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.6} strokeDasharray={cob === "?" ? "6 5" : undefined} />
                    {cob === "?" ? (
                      <T x={396} y={y + 68} size={21} bold color={c}>¿cobertura?</T>
                    ) : (
                      <>
                        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={328 + (i % 3) * 17} y={y + 36 + Math.floor(i / 3) * 17} width={13} height={13} rx={2} fill={PUNTOS[cob]!.includes(i) ? c : "#fff"} stroke={c} strokeWidth={1.2} />)}
                        <T x={426} y={y + 67} size={20} bold color={c}>{cob}</T>
                      </>
                    )}
                  </g>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
