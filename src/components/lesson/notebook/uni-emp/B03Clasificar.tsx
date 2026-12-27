"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, Pulsador, T, Tabla, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { BALANCES_3, EMPLEADOS_3, ESTADO_3, FACTURA_3, INICIAL_3, SECTORES_3, checkR3, renglones, type R3 } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 3. Clasificar por sector, tamaño, propiedad y ámbito. */

type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const LARGOS = { s: SECTORES_3.length, e: EMPLEADOS_3.length, b: BALANCES_3.length, p: ESTADO_3.length } as const;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (Object.keys(LARGOS) as (keyof R3)[]).every((k) => Number.isInteger(s[k]) && s[k]! >= 0 && s[k]! < LARGOS[k]);
  return ok ? { s: s.s!, e: s.e!, b: s.b!, p: s.p!, checked: s.checked === true } : INITIAL;
};

const SECTOR: { t: TipoIcono; n: string; v: string; e: string; c: string }[] = [
  { t: "campo", n: "Primario", v: "extrae", e: "trigo", c: CAL.ok },
  { t: "fabrica", n: "Secundario", v: "transforma", e: "harina y pan", c: CAL.f },
  { t: "tienda", n: "Terciario", v: "da servicios", e: "venta de pan", c: CAL.p },
];

function SectoresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Del trigo a la tienda: sector primario, secundario y terciario">
      {SECTOR.slice(0, beat + 1).map((s, k) => {
        const x = 8 + k * 160;
        return (
          <g key={s.n}>
            <Marco x={x} y={40} w={142} h={226} n={s.n} color={s.c} size={22}>
              <Icono t={s.t} x={x + 71} y={136} s={1.6} />
              <T x={x + 71} y={212} size={20} bold color={s.c}>{s.v}</T>
              <T x={x + 71} y={242} size={19} color={CAL.muted}>{s.e}</T>
            </Marco>
            {k > 0 && <Flecha x1={x - 17} y1={136} x2={x - 1} y2={136} width={2.2} />}
          </g>
        );
      })}
    </Hoja>
  );
}

export function TamanoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Límites de micro, pequeña y mediana empresa: empleados y, además, facturación o balance">
      <Tabla
        x={12}
        y={34}
        rh={46}
        size={18}
        headSize={19}
        cols={[{ w: 88, head: "Tamaño" }, { w: 128, head: "Empleados" }, { w: 120, head: "Facturación" }, { w: 120, head: "Balance" }]}
        filas={[["Micro", "menos de 10", "hasta 2 M€", "hasta 2 M€"], ["Pequeña", "menos de 50", "hasta 10 M€", "hasta 10 M€"], ["Mediana", "menos de 250", "hasta 50 M€", "hasta 43 M€"], ["Grande", "", "", ""]]}
        tono={(_, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
      <rect x={101} y={219} width={366} height={44} fill="#fff" />
      <T x={284} y={247} size={20} color={CAL.muted}>todas las demás</T>
      {beat >= 1 && (
        <>
          <rect x={100} y={34} width={128} height={184} fill="none" stroke={CAL.bad} strokeWidth={3} rx={4} />
          <rect x={228} y={34} width={240} height={184} fill="none" stroke={CAL.ok} strokeWidth={3} rx={4} />
          <T x={164} y={22} size={20} bold color={CAL.bad}>siempre</T>
          <T x={348} y={22} size={20} bold color={CAL.ok}>basta una de las dos</T>
        </>
      )}
      <T x={240} y={286} size={18} color={CAL.muted}>M€: millones de euros</T>
      <T x={240} y={308} size={18} color={CAL.muted}>balance: lo que vale todo lo que tiene la empresa</T>
    </Hoja>
  );
}

const CAPITAL = [["Privada", 0], ["Pública", 100], ["Mixta", 40]] as const;

function PropiedadFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Empresas privada, pública y mixta según de quién es el capital">
      <T x={10} y={28} size={20} bold anchor="start">¿De quién es el capital?</T>
      {CAPITAL.map(([n, p], k) => {
        const y = 44 + k * 46;
        return (
          <g key={n}>
            <T x={92} y={y + 24} size={21} bold anchor="end">{n}</T>
            <rect x={106} y={y} width={356} height={34} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
            {p > 0 && <rect x={106} y={y} width={3.56 * p} height={34} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.6} />}
            {p > 0 && <T x={106 + 1.78 * p} y={y + 23} size={18} bold color={CAL.g}>Estado</T>}
            {p < 100 && <T x={106 + 1.78 * (100 + p)} y={y + 23} size={18} bold color={CAL.f}>personas o empresas</T>}
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <T x={10} y={212} size={20} bold anchor="start">¿Hasta dónde llega?</T>
          {([["tienda", "local"], ["camion", "regional"], ["estado", "nacional"], ["globo", "multinacional"]] as const).map(([t, n], k) => <Icono key={n} t={t} x={62 + k * 118} y={254} s={1.05} n={n} size={19} />)}
        </>
      )}
    </Hoja>
  );
}

export default function B03Clasificar() {
  const [state, setState] = useNotebookState("emp2-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const ok = result?.ok === true;
  const cambia = (k: keyof R3) => setState((s) => ({ ...s, [k]: (s[k] + 1) % LARGOS[k], checked: false }));
  const c = ok ? CAL.ok : CAL.p;
  const estado = ESTADO_3[state.p]!;
  return (
    <Leccion
      id="emp2-03"
      title="Sector, tamaño y propiedad"
      level={levelEmpresa(2)}
      dudas={B03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Según el sector",
          eyebrow: "a qué se dedica",
          figura: (beat) => <SectoresFigure beat={beat} />,
          textos: [
            <p key="a">El sector <strong>primario</strong> obtiene recursos de la naturaleza: agricultura, ganadería, pesca y minería.</p>,
            <p key="b">El <strong>secundario</strong> transforma unos bienes en otros: industria y construcción.</p>,
            <div key="c">
              <p>El <strong>terciario</strong> presta servicios: comercio, transporte, banca, sanidad.</p>
              <Note>Para afinar más se usa la CNAE, una lista oficial que da un código a cada actividad.</Note>
            </div>,
          ],
        },
        {
          titulo: "Según el tamaño",
          eyebrow: "micro, pequeña, mediana y grande",
          figura: (beat) => <TamanoFigure beat={beat} />,
          textos: [
            <p key="a">Las tres primeras juntas son las <strong>pymes</strong>. Los límites los fija la Unión Europea y miran la plantilla, lo que factura y el total de su balance.</p>,
            <div key="b">
              <p>El límite de empleados hay que cumplirlo <strong>siempre</strong>. De los otros dos <strong>basta con uno</strong>.</p>
              <Note tone="red">Más del 99 % de las empresas españolas son pymes, y más de la mitad no tiene ningún asalariado. Es pregunta de examen.</Note>
            </div>,
          ],
        },
        {
          titulo: "Según la propiedad y el ámbito",
          eyebrow: "de quién es y hasta dónde llega",
          figura: (beat) => <PropiedadFigure beat={beat} />,
          textos: [
            <p key="a">Es <strong>privada</strong> si su capital es de personas o empresas, <strong>pública</strong> si es del Estado u otra Administración, y <strong>mixta</strong> si hay de los dos.</p>,
            <p key="b">Por el <strong>ámbito</strong> en el que trabaja puede ser local, regional, nacional o multinacional. Una multinacional tiene actividad en varios países, no basta con exportar.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: decir el tamaño de una empresa",
        lead: "Datos: empleados E, facturación F y balance B. Se prueba de la categoría más pequeña a la más grande.",
        caption: "La primera categoría que cumple es la suya.",
        steps: [
          { tex: String.raw`E < E_{\text{límite}}`, reason: "Comprobamos la plantilla. Si no cumple, pasamos a la categoría siguiente." },
          { tex: String.raw`F \le F_{\text{límite}}\ \text{o}\ B \le B_{\text{límite}}`, reason: "Miramos los dos límites de dinero: con que se cumpla uno es suficiente." },
          { tex: renglones("cumple: esa es su categoría", "no cumple: probar con la siguiente"), reason: "Si fallan los dos, subimos de categoría aunque tenga pocos empleados." },
          { tex: renglones("ni siquiera mediana: grande"), reason: "Si no cabe en ninguna de las tres, es una gran empresa." },
        ],
      }}
      reto={{
        titulo: "Reto: fabrica la empresa que te piden",
        lead: "Esta empresa hace muebles y factura 60 millones de euros al año. Cambia el resto para que sea una mediana empresa del sector que le toca y de propiedad mixta.",
        caption: "Pulsa el sector, los empleados, el balance y la barra del capital.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ficha de una empresa con sector, empleados, balance y capital por elegir" interactive>
            <rect x={13} y={14} width={458} height={300} rx={14} fill="#dbe3ec" />
            <rect x={10} y={10} width={458} height={300} rx={14} fill="#fff" stroke={CAL.axis} strokeWidth={1.6} />
            <g {...pulsable(`Sector: ${SECTORES_3[state.s]}`, () => cambia("s"))}>
              <rect x={26} y={26} width={150} height={170} rx={10} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
              <Icono t={SECTOR[state.s]!.t} x={101} y={100} s={1.75} />
              <T x={101} y={176} size={21} bold color={c}>{SECTORES_3[state.s]}</T>
            </g>
            <T x={306} y={52} size={20} anchor="end">Factura</T>
            <T x={390} y={52} size={21} bold>{`${FACTURA_3} M€`}</T>
            <T x={306} y={111} size={20} anchor="end">Empleados</T>
            <Pulsador x={322} y={84} w={136} h={42} size={21} texto={`${EMPLEADOS_3[state.e]}`} label="Empleados" ok={ok} onPress={() => cambia("e")} />
            <T x={306} y={175} size={20} anchor="end">Balance</T>
            <Pulsador x={322} y={148} w={136} h={42} size={21} texto={`${BALANCES_3[state.b]} M€`} label="Balance" ok={ok} onPress={() => cambia("b")} />
            <T x={26} y={228} size={20} anchor="start">Capital</T>
            <g {...pulsable(`Capital del Estado: ${estado} %`, () => cambia("p"))}>
              <rect x={26} y={238} width={426} height={54} rx={4} fill={CAL.fTint} stroke={c} strokeWidth={1.8} />
              {estado > 0 && <rect x={26} y={238} width={4.26 * estado} height={54} rx={4} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.8} />}
              {estado > 0 && <T x={26 + 2.13 * estado} y={272} size={20} bold color={CAL.g}>{`Estado ${estado} %`}</T>}
              {estado < 100 && <T x={26 + 2.13 * (100 + estado)} y={272} size={20} bold color={CAL.f}>{`privado ${100 - estado} %`}</T>}
            </g>
          </Hoja>
        ),
      }}
    />
  );
}
