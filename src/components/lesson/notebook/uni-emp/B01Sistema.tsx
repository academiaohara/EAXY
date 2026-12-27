"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, Marco, T, esLista, levelEmpresa, pulsable, tinte } from "./dibujo";
import { FLUJOS_1, NADA, SENTIDOS, checkR1, renglones } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 1. La empresa como sistema: factores, transformación, producto y tres subsistemas. */

type State = { s: string[]; checked: boolean };
const INITIAL: State = { s: FLUJOS_1.map(() => NADA), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.s, FLUJOS_1.length, SENTIDOS) ? { s: s.s, checked: s.checked === true } : INITIAL;
};

function TransformarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una carpintería transforma madera, máquinas y trabajo en muebles que vende">
      <Marco x={10} y={20} w={136} h={200} n="Factores" color={CAL.g} size={21}>
        <Icono t="materia" x={78} y={74} s={0.75} />
        <Icono t="maquina" x={78} y={126} s={0.75} />
        <Icono t="operario" x={78} y={178} s={0.75} />
      </Marco>
      <Flecha x1={152} y1={120} x2={178} y2={120} width={2.6} />
      <Marco x={184} y={20} w={128} h={200} n="Empresa" color={CAL.f} size={21}>
        <Icono t="fabrica" x={248} y={116} s={1.5} />
        <T x={248} y={196} size={19} color={CAL.muted}>transforma</T>
      </Marco>
      <Flecha x1={318} y1={120} x2={344} y2={120} width={2.6} />
      <Marco x={350} y={20} w={120} h={200} n="Productos" color={CAL.ok} size={21}>
        <Icono t="caja" x={410} y={116} s={1.4} />
        <T x={410} y={196} size={19} color={CAL.muted}>muebles</T>
      </Marco>
      {beat >= 1 && (
        <>
          <Flecha x1={410} y1={226} x2={78} y2={226} codo={278} color={CAL.ok} dashed width={2.4} />
          <Icono t="billetes" x={244} y={278} s={0.95} />
          <T x={330} y={300} size={19} color={CAL.ok}>lo que cobra</T>
          <T x={150} y={300} size={19} color={CAL.ok}>paga factores</T>
        </>
      )}
    </Hoja>
  );
}

function AbiertoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La empresa intercambia información, bienes y dinero con su entorno">
      <rect x={8} y={8} width={464} height={304} rx={16} fill={CAL.card} stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="8 6" />
      <T x={28} y={38} size={22} bold anchor="start" color={CAL.muted}>Entorno</T>
      <Marco x={150} y={50} w={180} h={236} n="Empresa" color={CAL.f} size={22}>
        <Icono t="engranaje" x={208} y={136} s={1.3} />
        <Icono t="engranaje" x={262} y={172} s={1.3} />
        <Icono t="engranaje" x={204} y={218} s={1.3} />
      </Marco>
      {beat >= 1 &&
        ([["información", 108, CAL.p], ["bienes y servicios", 178, CAL.g], ["dinero", 248, CAL.ok]] as const).map(([n, y, c]) => (
          <g key={n}>
            <Flecha x1={34} y1={y} x2={144} y2={y} color={c} width={3} />
            <Flecha x1={336} y1={y} x2={446} y2={y} color={c} width={3} />
            <T x={82} y={y - 12} size={17} bold color={c}>{n}</T>
            <T x={396} y={y - 12} size={17} bold color={c}>{n}</T>
          </g>
        ))}
    </Hoja>
  );
}

function SubsistemasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres subsistemas unidos: directivo, real y financiero">
      <Marco x={10} y={176} w={212} h={134} n="Real" color={CAL.g} size={22}>
        <Icono t="fabrica" x={62} y={236} s={1.1} />
        <T x={156} y={226} size={18}>comprar</T>
        <T x={156} y={249} size={18}>producir; I+D</T>
        <T x={156} y={272} size={18}>vender</T>
        <T x={116} y={300} size={17} color={CAL.muted}>mueve bienes y servicios</T>
      </Marco>
      {beat >= 1 && (
        <>
          <Marco x={258} y={176} w={212} h={134} n="Financiero" color={CAL.ok} size={22}>
            <Icono t="banco" x={312} y={236} s={1.1} />
            <T x={404} y={236} size={18}>financiación</T>
            <T x={404} y={260} size={18}>inversión</T>
            <T x={364} y={300} size={17} color={CAL.muted}>mueve dinero</T>
          </Marco>
          <Flecha x1={225} y1={244} x2={255} y2={244} doble />
        </>
      )}
      {beat >= 2 && (
        <>
          <Marco x={124} y={8} w={232} h={128} n="Directivo" color={CAL.f} size={22}>
            <Icono t="directivo" x={174} y={72} s={1.1} />
            <T x={272} y={56} size={18}>planificar</T>
            <T x={272} y={78} size={18}>organizar</T>
            <T x={272} y={100} size={18}>controlar</T>
            <T x={240} y={126} size={17} color={CAL.muted}>mueve información y decide</T>
          </Marco>
          <Flecha x1={170} y1={140} x2={140} y2={173} doble />
          <Flecha x1={310} y1={140} x2={340} y2={173} doble />
        </>
      )}
    </Hoja>
  );
}

export default function B01Sistema() {
  const [state, setState] = useNotebookState("emp2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.s) : null;
  const flujo = (k: number) => {
    const f = FLUJOS_1[k]!;
    const v = state.s[k]!;
    const izq = k < 3;
    const y = 74 + (k % 3) * 96;
    const x = izq ? 20 : 330;
    const c = result?.ok ? CAL.ok : CAL.p;
    // A la izquierda, entrar es ir hacia la derecha; a la derecha, al revés.
    const derecha = (v === "entra") === izq;
    return (
      <g key={f.n} {...pulsable(`Flujo ${f.n}: ${v}`, () => setState((s) => ({ s: s.s.map((u, i) => (i === k ? SENTIDOS[(SENTIDOS.indexOf(u as (typeof SENTIDOS)[number]) + 1) % 3]! : u)), checked: false })))}>
        <rect x={x - 10} y={y - 36} width={150} height={78} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.6} strokeDasharray={v === NADA ? "6 5" : undefined} />
        <T x={x + 65} y={y - 13} size={20} bold color={c}>{f.n}</T>
        {v === NADA ? <T x={x + 65} y={y + 15} size={22} bold color={c}>?</T> : <Flecha x1={derecha ? x + 10 : x + 120} y1={y + 6} x2={derecha ? x + 120 : x + 10} y2={y + 6} color={c} width={3.4} />}
        <T x={x + 65} y={y + 34} size={17} color={CAL.muted}>{f.de}</T>
      </g>
    );
  };
  return (
    <Leccion
      id="emp2-01"
      title="La empresa como sistema"
      level={levelEmpresa(2)}
      dudas={B01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué hace una empresa",
          eyebrow: "factores, transformación y producto",
          figura: (beat) => <TransformarFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>empresa</strong> es un conjunto de factores de producción coordinados para producir bienes o servicios y venderlos. Una carpintería coordina madera, máquinas y personas para hacer muebles.</p>,
            <p key="b">Con lo que cobra vuelve a pagar los factores. Si sobra, hay <strong>beneficio</strong>.</p>,
            <div key="c">
              <p>Alguien tiene que ponerla en marcha. El <strong>empresario</strong> hace tres cosas: dirige y coordina, asume el riesgo e innova.</p>
              <Note>El empresario cobra el último: se queda con lo que sobra después de pagar a todos. Si no sobra, no cobra.</Note>
            </div>,
          ],
        },
        {
          titulo: "Un sistema con un fin y abierto",
          eyebrow: "la empresa y lo que la rodea",
          figura: (beat) => <AbiertoFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>sistema</strong> es un conjunto de partes relacionadas: si cambia una, lo notan las demás. Si se para el almacén, producción se queda sin material y ventas no puede entregar.</p>,
            <p key="b">La empresa es un sistema <strong>abierto</strong>, porque intercambia información, bienes y dinero con su entorno. Y es <strong>finalista</strong>, porque persigue un objetivo.</p>,
          ],
        },
        {
          titulo: "Los tres subsistemas",
          eyebrow: "bienes, dinero y decisiones",
          figura: (beat) => <SubsistemasFigure beat={beat} />,
          textos: [
            <p key="a">El subsistema <strong>real</strong>, o de operaciones, mueve los bienes y servicios: aprovisionamiento, producción, I+D y comercialización.</p>,
            <p key="b">El <strong>financiero</strong> mueve el dinero. Financiación es conseguirlo; inversión, decidir en qué se gasta.</p>,
            <div key="c">
              <p>El <strong>directivo</strong>, o administrativo, fija los objetivos y decide: planifica, organiza y controla.</p>
              <Note>Comprar una máquina es del real. Pedir el préstamo para pagarla, del financiero. Decidir si se compra, del directivo.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: situar una tarea en su subsistema",
        lead: "Te dan una tarea de la empresa y hay que decir a qué subsistema pertenece. Se mira qué es lo que mueve.",
        caption: "Bienes: real. Dinero: financiero. Decisiones: directivo.",
        steps: [
          { tex: renglones("tarea = verbo + objeto"), reason: "Subrayamos qué se hace y sobre qué. Si la frase junta dos tareas, las separamos." },
          { tex: renglones("bienes o servicios: real"), reason: "Miramos si compra, fabrica, diseña o vende el producto." },
          { tex: renglones("dinero: financiero"), reason: "Miramos si consigue dinero o decide dónde colocarlo." },
          { tex: renglones("objetivos y órdenes: directivo"), reason: "Si no mueve ni bienes ni dinero, sino que fija metas, reparte tareas o comprueba resultados, es del directivo." },
        ],
      }}
      reto={{
        titulo: "Reto: los flujos de una panadería",
        lead: "Cada recuadro es un flujo entre la panadería y alguien de fuera o de la plantilla. Pon la flecha en su sentido: hacia la panadería si entra, hacia fuera si sale.",
        caption: "Pulsa un recuadro para girar su flecha.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis flujos entre una panadería y su entorno" interactive>
            <Bloque x={176} y={38} w={128} h={270} n="" color={CAL.f} />
            <T x={240} y={70} size={22} bold color={CAL.f}>Panadería</T>
            <Icono t="tienda" x={240} y={172} s={1.6} />
            {FLUJOS_1.map((_, k) => flujo(k))}
          </Hoja>
        ),
      }}
    />
  );
}
