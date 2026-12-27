"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, tinte } from "./dibujo";
import { INICIAL_8, POBLACION_8, checkR8, type R8 } from "./tema1";
import { Caja, Muneco } from "./tema1-piezas";
import { A08_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 8. Paro, inflación, tipos de interés y de cambio, y déficits. */

const r = String.raw;
type State = R8 & { checked: boolean };
const INITIAL: State = { ...INICIAL_8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.ac, 1, POBLACION_8) && enRango(s.oc, 0, s.ac) ? { oc: s.oc, ac: s.ac, checked: s.checked === true } : INITIAL;
};

function ParoFigure({ beat }: { beat: number }) {
  const barra = (x: number, y: number, w: number, n: string, v: string, c: string) => (
    <g>
      <rect x={x} y={y} width={w} height={54} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
      <T x={x + w / 2} y={y + 23} size={w < 80 ? 16 : 18} bold color={c}>{n}</T>
      <T x={x + w / 2} y={y + 45} size={18} color={c}>{v}</T>
    </g>
  );
  return (
    <Hoja label="De 20 millones de personas de 16 años o más, 12 son activas: 9 ocupadas y 3 paradas">
      {barra(20, 12, 440, "16 años o más", "20 millones", CAL.axis)}
      {barra(20, 72, 264, "activos", "12", CAL.f)}
      {barra(284, 72, 176, "inactivos", "8", CAL.muted)}
      {barra(20, 132, 198, "ocupados", "9", CAL.ok)}
      {barra(218, 132, 66, "parados", "3", CAL.bad)}
      {beat >= 1 && <Caja x={20} y={212} w={212} lines={["tasa de paro", "3 entre 12 = 25 %"]} color={CAL.bad} size={20} />}
      {beat >= 2 && <Caja x={248} y={212} w={212} lines={["tasa de actividad", "12 entre 20 = 60 %"]} color={CAL.f} size={20} />}
    </Hoja>
  );
}

function IpcFigure({ beat }: { beat: number }) {
  const v = [["100", 100], ["110", 110], ["115,5", 115.5]] as const;
  return (
    <Hoja label="IPC de tres años: 100, 110 y 115,5. Sube un 10 % y después un 5 %">
      {v.slice(0, beat + 1).map(([n, a], k) => {
        const x = 58 + k * 146;
        const h = a * 1.5;
        return (
          <g key={n}>
            <rect x={x} y={266 - h} width={76} height={h} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
            <Icono t="carrito" x={x + 38} y={222} s={0.95} />
            <T x={x + 38} y={266 - h + 32} size={23} bold color={CAL.f}>{n}</T>
            <T x={x + 38} y={292} size={19}>{`año ${k + 1}`}</T>
            {k > 0 && (
              <>
                <Flecha x1={x - 64} y1={84} x2={x - 6} y2={84} color={CAL.bad} width={2.8} />
                <T x={x - 36} y={72} size={21} bold color={CAL.bad}>{k === 1 ? "+10 %" : "+5 %"}</T>
              </>
            )}
          </g>
        );
      })}
      <path d="M 30 266 H 450" stroke={CAL.axis} strokeWidth={1.6} />
      <T x={240} y={30} size={20} bold>Lo que cuesta la misma cesta (IPC)</T>
    </Hoja>
  );
}

function OtrasFigure({ beat }: { beat: number }) {
  const c = [
    { t: "moneda", n: "Tipo de interés", l: ["precio del dinero", "prestado"], c: CAL.g, en: 0 },
    { t: "globo", n: "Tipo de cambio", l: ["1 € = 1,10 $", "una moneda en otra"], c: CAL.f, en: 1 },
    { t: "estado", n: "Déficit público", l: ["gastos del Estado", "mayores que ingresos"], c: CAL.bad, en: 2 },
    { t: "camion", n: "Déficit comercial", l: ["importaciones mayores", "que exportaciones"], c: CAL.p, en: 2 },
  ] as const;
  return (
    <Hoja label="Tipo de interés, tipo de cambio, déficit público y déficit comercial">
      {c.map((v, k) => {
        if (beat < v.en) return null;
        const x = 6 + (k % 2) * 238;
        const y = 8 + Math.floor(k / 2) * 154;
        return (
          <g key={v.n}>
            <rect x={x} y={y} width={230} height={146} rx={10} fill={tinte(v.c)} stroke={v.c} strokeWidth={1.7} />
            <Icono t={v.t} x={x + 42} y={y + 38} s={1.05} />
            <T x={x + 152} y={y + 45} size={18} bold color={v.c}>{v.n}</T>
            <T x={x + 115} y={y + 94} size={20}>{v.l[0]}</T>
            <T x={x + 115} y={y + 120} size={20}>{v.l[1]}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

const PASO = 22;
const X0 = 20;

export default function A08Magnitudes() {
  const [state, setState] = useNotebookState("emp1-08", INITIAL, validate);
  const result = state.checked ? checkR8(state) : null;
  const { oc, ac } = state;
  const aN = (x: number) => Math.round((x - X0) / PASO);
  const grupos = [
    { n: "ocupados", v: oc, c: CAL.ok },
    { n: "parados", v: ac - oc, c: CAL.bad },
    { n: "inactivos", v: POBLACION_8 - ac, c: CAL.muted },
  ];
  return (
    <Leccion
      id="emp1-08"
      title="Paro, inflación y otras magnitudes"
      level={levelEmpresa(1)}
      dudas={A08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Activos, ocupados y parados",
          eyebrow: "sobre quién se calcula la tasa",
          figura: (beat) => <ParoFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Son <strong>activos</strong> quienes trabajan (<strong>ocupados</strong>) o buscan empleo y pueden empezar (<strong>parados</strong>). El resto, como estudiantes o jubilados, son <strong>inactivos</strong>.</p>
              <Note>Los datos salen de la EPA, una encuesta trimestral a las familias. No hace falta estar inscrito en una oficina de empleo.</Note>
            </div>,
            <div key="b">
              <p>La <strong>tasa de paro</strong> es la parte de los <strong>activos</strong> que no encuentra trabajo.</p>
              <Note tone="red">No se divide entre toda la población: ni los niños ni los jubilados están en paro.</Note>
            </div>,
            <p key="c">La <strong>tasa de actividad</strong> es la parte de las personas de 16 años o más que trabaja o quiere trabajar.</p>,
          ],
        },
        {
          titulo: "La inflación y el IPC",
          eyebrow: "cuánto sube la vida",
          figura: (beat) => <IpcFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>IPC</strong> sigue el precio de una cesta con lo que compra una familia media. El año de partida vale 100.</p>,
            <p key="b"><strong>Inflación</strong> es una subida continua y general de los precios. Se mide con la variación del IPC de un año a otro.</p>,
            <div key="c">
              <p>El tercer año la inflación baja del 10 % al 5 %, pero los precios siguen subiendo: es <strong>desinflación</strong>.</p>
              <Note tone="red">Solo hay <strong>deflación</strong> si la cesta se abarata, es decir, si la tasa es negativa.</Note>
            </div>,
          ],
        },
        {
          titulo: "Interés, cambio y déficits",
          eyebrow: "cuatro datos de las noticias",
          figura: (beat) => <OtrasFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>El <strong>tipo de interés</strong> es lo que se paga, en %, por usar dinero prestado.</p>
              <Note>Interés real: aproximadamente, el nominal menos la inflación. Con un 5 % de interés y un 3 % de inflación, ganas un 2 %.</Note>
            </div>,
            <p key="b">El <strong>tipo de cambio</strong> es el precio de una moneda en otra. Si el euro se aprecia, viajar fuera sale más barato y exportar, más difícil.</p>,
            <p key="c">Hay <strong>déficit público</strong> si el Estado gasta más de lo que ingresa, y <strong>déficit comercial</strong> si el país importa más de lo que exporta. Al revés, <strong>superávit</strong>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: las tasas y los déficits",
        lead: "Son divisiones y restas cortas. Lo que hay que saber es qué va debajo en cada división.",
        caption: "Los subíndices 0 y 1 son el año anterior y el actual.",
        steps: [
          { tex: r`\text{activos} = \text{ocupados} + \text{parados}`, reason: "Sumamos los que trabajan y los que buscan trabajo." },
          { tex: r`\text{tasa de paro} = \dfrac{\text{parados}}{\text{activos}} \cdot 100`, reason: "Dividimos los parados entre los activos." },
          { tex: r`\text{tasa de actividad} = \dfrac{\text{activos}}{\text{población de 16 o más}} \cdot 100`, reason: "Aquí los activos van arriba." },
          { tex: r`\text{inflación} = \dfrac{\text{IPC}_1 - \text{IPC}_0}{\text{IPC}_0} \cdot 100`, reason: "Restamos los índices y dividimos entre el del año anterior." },
          { tex: r`\text{déficit público} = \text{gastos} - \text{ingresos}`, reason: "Restamos. El déficit comercial son importaciones menos exportaciones. Si sale negativo, hay superávit." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte veinte personas",
        lead: "Estas 20 personas tienen 16 años o más. Consigue una tasa de actividad del 75 % y una tasa de paro del 20 %.",
        caption: "Arrastra las dos líneas moradas: la primera separa ocupados y parados; la segunda, activos e inactivos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: repartir 20 personas entre ocupados, parados e inactivos" interactive>
            {Array.from({ length: POBLACION_8 }, (_, k) => <Muneco key={k} x={X0 + PASO * (k + 0.5)} y={110} s={1.05} color={k < oc ? CAL.ok : k < ac ? CAL.bad : CAL.muted} />)}
            {[oc, ac].map((v, k) => <path key={k} d={`M ${X0 + v * PASO} ${k === 0 ? 84 : 52} V ${k === 0 ? 172 : 140}`} stroke={CAL.p} strokeWidth={2.6} />)}
            <DraggablePoint x={X0 + oc * PASO} y={172} step={PASO} color={CAL.p} label={`Línea entre ocupados y parados: ${oc}`} onMove={(x) => { const v = Math.max(0, Math.min(ac, aN(x))); if (v !== oc) setState((s) => ({ ...s, oc: v, checked: false })); }} />
            <DraggablePoint x={X0 + ac * PASO} y={52} step={PASO} color={CAL.p} label={`Línea entre activos e inactivos: ${ac}`} onMove={(x) => { const v = Math.max(Math.max(1, oc), Math.min(POBLACION_8, aN(x))); if (v !== ac) setState((s) => ({ ...s, ac: v, checked: false })); }} />
            <T x={240} y={26} size={20} bold>20 personas de 16 años o más</T>
            {grupos.map((g, k) => (
              <g key={g.n}>
                <rect x={20 + k * 150} y={212} width={140} height={78} rx={9} fill={tinte(g.c)} stroke={g.c} strokeWidth={1.7} />
                <T x={90 + k * 150} y={248} size={30} bold color={g.c}>{g.v}</T>
                <T x={90 + k * 150} y={276} size={20} color={g.c}>{g.n}</T>
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
