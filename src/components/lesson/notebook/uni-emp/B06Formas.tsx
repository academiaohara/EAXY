"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Hoja, Icono, Leccion, Marco, T, Tabla, levelEmpresa, pulsable, tinte } from "./dibujo";
import { FORMAS_6, PROYECTOS_6, checkR6, renglones } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 6. Sociedades laborales, cooperativas y cómo elegir la forma jurídica. */

type State = { p: number[]; sel: number; checked: boolean };
const INITIAL: State = { p: PROYECTOS_6.map(() => -1), sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const vale = Array.isArray(s.p) && s.p.length === 5 && s.p.every((v) => Number.isInteger(v) && v >= -1 && v < 5) && Number.isInteger(s.sel) && s.sel! >= 0 && s.sel! < 5;
  return vale ? { p: s.p!, sel: s.sel!, checked: s.checked === true } : INITIAL;
};

const REPARTO = [["Ana", 26, true], ["Leo", 26, true], ["Sara", 18, true], ["inversor", 30, false]] as const;

function LaboralFigure({ beat }: { beat: number }) {
  const W = 452;
  const desde = (k: number) => 14 + (REPARTO.slice(0, k).reduce((s, r) => s + r[1], 0) / 100) * W;
  return (
    <Hoja label="Capital de una sociedad laboral: la mayoría es de los trabajadores fijos y nadie pasa de un tercio">
      <T x={240} y={30} size={22} bold>Capital de un taller</T>
      {REPARTO.map(([n, p, t], k) => {
        const c = t ? CAL.f : CAL.g;
        const w = (p / 100) * W;
        return (
          <g key={n}>
            <Icono t={t ? "operario" : "persona"} x={desde(k) + w / 2} y={74} s={0.9} />
            <rect x={desde(k)} y={102} width={w} height={62} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
            <T x={desde(k) + w / 2} y={128} size={19} bold color={c}>{n}</T>
            <T x={desde(k) + w / 2} y={152} size={20} bold color={c}>{`${p} %`}</T>
          </g>
        );
      })}
      <path d={`M 14 172 v 10 H ${desde(3)} v -10`} fill="none" stroke={CAL.f} strokeWidth={2} />
      <T x={(14 + desde(3)) / 2} y={204} size={20} bold color={CAL.f}>trabajadores fijos: más de la mitad</T>
      {beat >= 1 && (
        <>
          <path d={`M 14 246 H ${14 + W / 3}`} stroke={CAL.bad} strokeWidth={3} />
          <path d={`M 14 238 v 16 M ${14 + W / 3} 238 v 16`} stroke={CAL.bad} strokeWidth={2.4} />
          <T x={24 + W / 3} y={253} size={20} bold anchor="start" color={CAL.bad}>tope por socio: un tercio</T>
          <T x={240} y={298} size={20} color={CAL.muted}>puede ser limitada (SLL) o anónima (SAL)</T>
        </>
      )}
    </Hoja>
  );
}

function CooperativaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cooperativa: cada socio tiene un voto, ponga lo que ponga">
      <T x={240} y={28} size={22} bold color={CAL.ok}>Un socio, un voto</T>
      {[3, 8, 2, 5].map((alto, k) => {
        const x = 66 + k * 116;
        return (
          <g key={k}>
            <Icono t="persona" x={x - 16} y={76} s={1.05} />
            {Array.from({ length: alto }, (_, j) => <rect key={j} x={x + 16} y={96 - j * 7} width={26} height={6} rx={2} fill="#e9bd55" stroke="#b98a24" strokeWidth={1} />)}
            <rect x={x - 32} y={112} width={66} height={32} rx={6} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.7} />
            <T x={x + 1} y={134} size={20} bold color={CAL.ok}>1 voto</T>
          </g>
        );
      })}
      {beat >= 1 && (
        <Marco x={14} y={164} w={452} h={144} n="Qué comparten" color={CAL.f} size={21}>
          <Icono t="campo" x={74} y={228} s={1.05} n="agraria" size={19} />
          <Icono t="operario" x={184} y={228} s={1.05} n="de trabajo" size={19} />
          <Icono t="carrito" x={296} y={228} s={1.05} n="de consumo" size={19} />
          <Icono t="casa" x={406} y={228} s={1.05} n="de viviendas" size={19} />
        </Marco>
      )}
    </Hoja>
  );
}

const FILAS = [
  ["Individual", "ninguno", "con todo", "decide solo"],
  ["SL", "1 €", "lo aportado", "por capital"],
  ["SA", "60 000 €", "lo aportado", "por acción"],
  ["Laboral", "el de SL o SA", "lo aportado", "por capital"],
  ["Cooperativa", "sus estatutos", "lo aportado", "uno por socio"],
] as const;

function CompararFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Comparación de cinco formas jurídicas">
      <Tabla
        x={6}
        y={12}
        rh={41}
        size={19}
        headSize={19}
        cols={[{ w: 106, head: "Forma" }, { w: 116, head: "Capital mín." }, { w: 112, head: "Se arriesga" }, { w: 134, head: "Votos" }]}
        filas={FILAS}
        tono={(i, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : i === 0 && j === 2 ? { fill: CAL.badTint, color: CAL.bad } : i === 4 && j === 3 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 1 && (
        <>
          <rect x={6} y={268} width={468} height={46} rx={8} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.5} />
          <T x={240} y={297} size={19} bold color={CAL.bad}>colectiva: 2 socios como mínimo, y responden con todo</T>
        </>
      )}
    </Hoja>
  );
}

export default function B06Formas() {
  const [state, setState] = useNotebookState("emp2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.p) : null;
  const Y = (k: number) => 6 + k * 63;
  const c = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp2-06"
      title="Laborales, cooperativas y cómo elegir"
      level={levelEmpresa(2)}
      dudas={B06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sociedad laboral",
          eyebrow: "los trabajadores son los dueños",
          figura: (beat) => <LaboralFigure beat={beat} />,
          textos: [
            <p key="a">Es una SL o una SA en la que <strong>la mayoría del capital</strong> es de trabajadores con contrato indefinido. Es típica cuando la plantilla se queda con la empresa para que no cierre.</p>,
            <div key="b">
              <p>Ningún socio puede tener más de <strong>un tercio</strong> del capital. Los votos siguen dependiendo del capital de cada uno.</p>
              <Note>Los socios trabajadores controlan la sociedad y hay ayudas fiscales. A cambio, las acciones no se venden libremente: los trabajadores tienen preferencia.</Note>
            </div>,
          ],
        },
        {
          titulo: "Sociedad cooperativa",
          eyebrow: "un socio, un voto",
          figura: (beat) => <CooperativaFigure beat={beat} />,
          textos: [
            <p key="a">Los socios se unen para cubrir una necesidad común. Hacen falta al menos <strong>tres</strong>, que entran y salen voluntariamente. Cada uno tiene <strong>un voto</strong>, ponga el capital que ponga.</p>,
            <div key="b">
              <p>Los agricultores venden juntos, los consumidores compran juntos y en la de trabajo asociado los trabajadores son dueños y gestores.</p>
              <Note>El capital mínimo lo fijan sus estatutos. Tiene ventajas fiscales; su punto débil son los desacuerdos entre socios.</Note>
            </div>,
          ],
        },
        {
          titulo: "Las formas, lado a lado",
          eyebrow: "capital, riesgo y votos",
          figura: (beat) => <CompararFigure beat={beat} />,
          textos: [
            <p key="a">El empresario individual es el único de la tabla que arriesga todo lo suyo. La cooperativa, la única en la que el voto no depende del capital.</p>,
            <p key="b">Hay sociedades <strong>personalistas</strong>, como la colectiva, en las que importa quién es cada socio y se responde con todo. La SL y la SA son <strong>capitalistas</strong>: importa cuánto pone.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir la forma jurídica",
        lead: "Te describen un proyecto y hay que recomendar una forma. Cuatro preguntas la dejan casi decidida.",
        caption: "Quiénes son, qué arriesgan, cuánto ponen y cómo votan.",
        steps: [
          { tex: renglones("una persona: individual, SLU o SAU"), reason: "Contamos los socios. Con uno quedan fuera la cooperativa y la laboral." },
          { tex: renglones("proteger sus bienes: una sociedad"), reason: "Miramos si acepta responder con lo suyo. Si no, descartamos la individual y la colectiva." },
          { tex: renglones("menos de 60 000 €: SL", "bolsa: SA"), reason: "Miramos el dinero y si va a haber muchos socios que compren y vendan su parte." },
          { tex: renglones("mandan los trabajadores: laboral", "un voto por socio: cooperativa"), reason: "Por último, vemos quién manda y cómo se vota." },
        ],
      }}
      reto={{
        titulo: "Reto: una forma para cada proyecto",
        lead: "Une cada proyecto con la forma jurídica que más le conviene. Cada forma se usa una vez.",
        caption: "Pulsa un proyecto y después su forma. Para cambiarlo, repite.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco proyectos y cinco formas jurídicas por unir" interactive>
            {state.p.map((f, k) => f >= 0 && <path key={k} d={`M 262 ${Y(k) + 28} L 324 ${Y(f) + 28}`} stroke={c} strokeWidth={3} strokeLinecap="round" />)}
            {PROYECTOS_6.map((q, k) => {
              const activo = state.sel === k && !result?.ok;
              return (
                <g key={q.n} {...pulsable(`Proyecto ${k + 1}: ${q.n} ${q.m}`, () => setState((s) => ({ ...s, sel: k })))}>
                  <rect x={6} y={Y(k)} width={250} height={56} rx={8} fill={activo ? CAL.pTint : "#fff"} stroke={activo ? CAL.p : "#94a3b8"} strokeWidth={activo ? 2.6 : 1.4} />
                  <T x={131} y={Y(k) + 24} size={q.n.length > 32 ? 17 : 18}>{q.n}</T>
                  <T x={131} y={Y(k) + 45} size={18}>{q.m}</T>
                  <circle cx={260} cy={Y(k) + 28} r={5} fill={state.p[k]! >= 0 ? c : "#fff"} stroke={c} strokeWidth={1.6} />
                </g>
              );
            })}
            {FORMAS_6.map((n, f) => (
              <g key={n} {...pulsable(`Forma: ${n}`, () => setState((s) => {
                const p = s.p.map((v, k) => (k === s.sel ? f : v === f ? -1 : v));
                const libre = p.indexOf(-1);
                return { p, sel: libre < 0 ? s.sel : libre, checked: false };
              }))}>
                <rect x={330} y={Y(f)} width={144} height={56} rx={8} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
                {n.length > 16
                  ? n.split(" ").map((p, k) => <T key={p} x={402} y={Y(f) + 24 + k * 21} size={18} bold color={CAL.f}>{p}</T>)
                  : <T x={402} y={Y(f) + 34} size={18} bold color={CAL.f}>{n}</T>}
                <circle cx={326} cy={Y(f) + 28} r={5} fill={state.p.includes(f) ? c : "#fff"} stroke={c} strokeWidth={1.6} />
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
