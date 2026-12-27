"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Organigrama, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { BLOQUE_5, INICIAL_5, N_5, checkR5, eur, type R5 } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 5. Sociedad anónima: acciones, capital y desembolso, junta general y consejo de administración. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const cabe = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= N_5;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return cabe(s.c) && cabe(s.d) ? { c: s.c, d: s.d, checked: s.checked === true } : INITIAL;
};

function AccionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Capital de una sociedad anónima dividido en acciones; una cuarta parte pagada al constituirla">
      <T x={240} y={32} size={22} bold color={CAL.f}>Capital: 60 000 € como mínimo</T>
      {Array.from({ length: 24 }, (_, k) => {
        const fila = Math.floor(k / 4);
        const col = k % 4;
        const pagada = beat >= 1 && col === 0;
        const c = pagada ? CAL.ok : CAL.f;
        return (
          <g key={k}>
            <rect x={42 + col * 100} y={50 + fila * 30} width={94} height={25} rx={3} fill={tinte(c)} stroke={c} strokeWidth={1.4} strokeDasharray={beat >= 1 && !pagada ? "5 4" : undefined} />
            <T x={89 + col * 100} y={68 + fila * 30} size={16} color={c}>{pagada ? "pagado" : beat >= 1 ? "pendiente" : "acción"}</T>
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <Flecha x1={42} y1={246} x2={136} y2={246} color={CAL.ok} doble />
          <Flecha x1={142} y1={246} x2={436} y2={246} color={CAL.f} doble />
          <T x={89} y={274} size={20} bold color={CAL.ok}>25 % al firmar</T>
          <T x={290} y={274} size={20} bold color={CAL.f}>75 % más adelante</T>
          <T x={240} y={306} size={18} color={CAL.muted}>lo pendiente es una deuda de los socios con la sociedad</T>
        </>
      )}
    </Hoja>
  );
}

const SOCIOS = [["Eva", 50], ["Luis", 30], ["Noa", 20]] as const;

function JuntaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="En la junta, los votos de cada socio son proporcionales a sus acciones">
      <T x={240} y={30} size={22} bold color={CAL.f}>Junta general: una acción, un voto</T>
      {SOCIOS.map(([n, p], k) => {
        const y = 50 + k * 58;
        return (
          <g key={n}>
            <Icono t="persona" x={40} y={y + 22} s={0.8} />
            <T x={70} y={y + 30} size={20} bold anchor="start">{n}</T>
            {Array.from({ length: p / 10 }, (_, j) => (
              <rect key={j} x={130 + j * 46} y={y + 4} width={40} height={36} rx={4} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.5} />
            ))}
            <T x={136 + (p / 10) * 46} y={y + 30} size={21} bold anchor="start" color={CAL.f}>{`${p} %`}</T>
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <rect x={14} y={232} width={452} height={76} rx={10} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.6} />
          <Icono t="documento" x={48} y={270} s={0.95} />
          <T x={84} y={262} size={20} bold anchor="start" color={CAL.ok}>Una vez al año, como mínimo</T>
          <T x={84} y={290} size={19} anchor="start">cuentas anuales; ampliar capital; fusiones</T>
        </>
      )}
    </Hoja>
  );
}

function ConsejoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los accionistas eligen al consejo, y el consejo vigila a los directivos">
      <Organigrama
        h={42}
        size={20}
        puestos={[
          { id: "j", n: "Junta de accionistas", x: 150, y: 12, w: 210 },
          { id: "c", n: "Consejo de administración", x: 150, y: 104, w: 238, padre: "j", color: CAL.p },
          { id: "d", n: "Directivos", x: 150, y: 196, w: 150, padre: "c", color: CAL.g },
        ]}
      />
      <T x={160} y={84} size={18} anchor="start" color={CAL.muted}>elige</T>
      <T x={160} y={176} size={18} anchor="start" color={CAL.muted}>nombra y vigila</T>
      {beat >= 1 && (
        <>
          <rect x={290} y={50} width={182} height={150} rx={10} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.5} />
          <T x={381} y={76} size={20} bold color={CAL.p}>Consejeros</T>
          <T x={300} y={104} size={18} anchor="start"><tspan fontWeight={700}>internos</tspan>: directivos</T>
          <T x={300} y={134} size={18} anchor="start"><tspan fontWeight={700}>dominicales</tspan>: de los</T>
          <T x={300} y={154} size={18} anchor="start">grandes accionistas</T>
          <T x={300} y={184} size={18} anchor="start"><tspan fontWeight={700}>independientes</tspan></T>
        </>
      )}
      {beat >= 2 && (
        <>
          <rect x={14} y={256} width={452} height={54} rx={10} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.6} />
          <T x={240} y={278} size={19} bold color={CAL.bad}>conflicto de intereses</T>
          <T x={240} y={300} size={18}>dueños: dividendos y valor; directivos: sueldo y poder</T>
        </>
      )}
    </Hoja>
  );
}

export default function B05Anonima() {
  const [state, setState] = useNotebookState("emp2-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const fila = (clave: "c" | "d", y: number, titulo: string, color: string) => (
    <g>
      <T x={12} y={y} size={21} bold anchor="start" color={color}>{titulo}</T>
      <T x={468} y={y} size={22} bold anchor="end" color={color}>{eur(state[clave] * BLOQUE_5)}</T>
      {Array.from({ length: N_5 }, (_, k) => {
        const lleno = k < state[clave];
        return (
          <g key={k} {...pulsable(`${titulo}, bloque ${k + 1}: ${lleno ? "puesto" : "vacío"}`, () => setState((s) => ({ ...s, [clave]: s[clave] === k + 1 ? k : k + 1, checked: false })))}>
            <rect x={12 + (k % 10) * 46} y={y + 12 + Math.floor(k / 10) * 44} width={42} height={40} rx={5} fill={lleno ? tinte(color) : "#fff"} stroke={lleno ? color : "#94a3b8"} strokeWidth={lleno ? 1.8 : 1.3} strokeDasharray={lleno ? undefined : "4 4"} />
            {lleno && <circle cx={33 + (k % 10) * 46} cy={y + 32 + Math.floor(k / 10) * 44} r={11} fill="#e9bd55" stroke="#b98a24" strokeWidth={1.5} />}
          </g>
        );
      })}
    </g>
  );
  return (
    <Leccion
      id="emp2-05"
      title="Sociedad anónima"
      level={levelEmpresa(2)}
      dudas={B05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El capital, en acciones",
          eyebrow: "SA",
          figura: (beat) => <AccionesFigure beat={beat} />,
          textos: [
            <p key="a">El capital de una <strong>sociedad anónima</strong> es de 60 000 € como mínimo y se divide en <strong>acciones</strong>. La responsabilidad es limitada, y basta con un socio.</p>,
            <p key="b">Al constituirla hay que haber pagado, o <strong>desembolsado</strong>, al menos el 25 % de cada acción.</p>,
            <Note key="c">Las acciones se venden, en general, sin pedir permiso. Por eso una empresa que quiere cotizar en bolsa y reunir a miles de socios es una SA.</Note>,
          ],
        },
        {
          titulo: "La junta general de accionistas",
          eyebrow: "la reunión de los dueños",
          figura: (beat) => <JuntaFigure beat={beat} />,
          textos: [
            <p key="a">Cada socio tiene tantos votos como acciones. Eva, con la mitad, no puede decidir sola: necesita <strong>más</strong> de la mitad de los votos.</p>,
            <div key="b">
              <p>La junta tiene la última palabra en lo importante, pero <strong>no gestiona el día a día</strong>.</p>
              <Note>Si se amplía el capital, los socios antiguos tienen preferencia para comprar acciones nuevas y así conservar su porcentaje.</Note>
            </div>,
          ],
        },
        {
          titulo: "El consejo de administración",
          eyebrow: "quién vigila a quien manda",
          figura: (beat) => <ConsejoFigure beat={beat} />,
          textos: [
            <p key="a">La junta elige al <strong>consejo de administración</strong>. Este supervisa a los directivos y fija su sueldo. Decide por mayoría: cada consejero, un voto.</p>,
            <p key="b">Los consejeros <strong>internos</strong> son directivos. Los <strong>externos</strong> vienen de fuera: los dominicales representan a los grandes accionistas y los independientes no dependen de nadie.</p>,
            <p key="c">Hace falta porque en una SA grande los dueños no dirigen, y los directivos pueden mirar por lo suyo. Para vigilarlos bien conviene que haya más externos que internos.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula el capital, el desembolso y los votos",
        lead: "C es el capital de la SA y N, el número de acciones. Un socio tiene n acciones.",
        caption: "Todo sale de dividir el capital en partes iguales.",
        steps: [
          { tex: String.raw`V = \dfrac{C}{N}`, reason: "Dividimos el capital entre las acciones y sale el valor nominal de cada una." },
          { tex: String.raw`D_{\text{mín}} = 0{,}25 \cdot C`, reason: "Calculamos lo que hay que pagar al constituirla: la cuarta parte, como mínimo." },
          { tex: String.raw`\text{pendiente} = C - D`, reason: "Restamos lo ya pagado, D. Es lo que los socios todavía deben a la sociedad." },
          { tex: String.raw`\text{votos} = \dfrac{n}{N} \cdot 100`, reason: "Los votos de un socio, en tanto por ciento, son su parte de las acciones." },
        ],
      }}
      reto={{
        titulo: "Reto: constituye una SA con lo mínimo",
        lead: "Quieres crear una sociedad anónima y poner sobre la mesa el menor dinero que permite la ley. Decide el capital y cuánto se paga al firmar.",
        caption: "Cada bloque son 5000 €. Pulsa un bloque para llenar hasta él.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: bloques de 5000 € para el capital y para lo pagado al firmar" interactive>
            {fila("c", 34, "Capital", result?.ok ? CAL.ok : CAL.f)}
            {fila("d", 190, "Pagado al firmar", result?.ok ? CAL.ok : CAL.p)}
          </Hoja>
        ),
      }}
    />
  );
}
