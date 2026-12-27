"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Leccion, Organigrama, T, levelEmpresa, pulsable, tinte, type Puesto } from "./dibujo";
import { GENTE_4, PAREJAS_4, checkR4, pareja } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";
import { ArbolMando, Informal } from "./tema7-piezas";

/** Empresa; Tema 7; 4. Ámbito de control, cadena de mando, centralizar o descentralizar y organización informal. */

type State = { l: string[]; sel: string; checked: boolean };
const INITIAL: State = { l: [], sel: "", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!Array.isArray(s.l) || !s.l.every((v) => PAREJAS_4.includes(v)) || new Set(s.l).size !== s.l.length) return INITIAL;
  return { l: s.l, sel: GENTE_4.some((g) => g.id === s.sel) ? s.sel! : "", checked: s.checked === true };
};

/** 16 operarios con ámbito 2 y con ámbito 4. */
export function AmbitoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Dieciséis operarios con dos ámbitos de control: 2 y 4 personas por jefe">
      <T x={118} y={26} size={20} bold>ámbito 2: alta</T>
      <ArbolMando x={8} w={220} y={52} paso={50} ambito={2} filas={5} />
      <T x={118} y={286} size={19} bold color={CAL.p}>15 jefes; 5 niveles</T>
      {beat >= 1 && (
        <>
          <path d="M 240 14 V 300" stroke="#cbd5e1" strokeWidth={1.4} />
          <T x={362} y={26} size={20} bold>ámbito 4: plana</T>
          <ArbolMando x={252} w={220} y={52} paso={100} ambito={4} filas={3} />
          <T x={362} y={286} size={19} bold color={CAL.p}>5 jefes; 3 niveles</T>
        </>
      )}
    </Hoja>
  );
}

function DecideFigure({ beat }: { beat: number }) {
  const lado = (x: number, centro: boolean) => (
    <g>
      <T x={x} y={24} size={20} bold color={centro ? CAL.bad : CAL.ok}>{centro ? "centralizada" : "descentralizada"}</T>
      {["Dirección", "Jefa de zona", "Tienda"].map((n, k) => {
        const decide = centro ? k === 0 : k === 2;
        return <Bloque key={n} x={x - 76} y={40 + k * 86} w={152} h={44} n={decide ? `${n}: decide` : n} color={decide ? (centro ? CAL.bad : CAL.ok) : CAL.muted} size={18} />;
      })}
      {centro &&
        [0, 1].map((k) => (
          <g key={k}>
            <Flecha x1={x - 34} y1={122 + k * 86} x2={x - 34} y2={90 + k * 86} color={CAL.p} width={2.4} />
            <Flecha x1={x + 34} y1={90 + k * 86} x2={x + 34} y2={122 + k * 86} color={CAL.bad} width={2.4} />
          </g>
        ))}
      {!centro && [0, 1].map((k) => <path key={k} d={`M ${x} ${88 + k * 86} V ${126 + k * 86}`} stroke="#94a3b8" strokeWidth={2} />)}
      <Flecha x1={x} y1={284} x2={x} y2={262} color={CAL.p} width={2.4} />
      <T x={x} y={304} size={18} bold color={CAL.p}>¿me cambia el abrigo?</T>
    </g>
  );
  return (
    <Hoja label="Una reclamación en una tienda: sube hasta la dirección o la resuelve la propia tienda">
      {lado(114, true)}
      {beat >= 1 && (
        <>
          <path d="M 240 14 V 306" stroke="#cbd5e1" strokeWidth={1.4} />
          {lado(364, false)}
        </>
      )}
    </Hoja>
  );
}

const OFICINA: Puesto[] = [
  { id: "d", n: "Dirección", x: 240, y: 16, w: 116 },
  { id: "c", n: "Compras", x: 120, y: 104, w: 104, padre: "d" },
  { id: "a", n: "Almacén", x: 360, y: 104, w: 104, padre: "d" },
  { id: "eva", n: "Eva", x: 62, y: 192, w: 84, padre: "c" },
  { id: "paco", n: "Paco", x: 178, y: 192, w: 84, padre: "c" },
  { id: "nora", n: "Nora", x: 302, y: 192, w: 84, padre: "a" },
  { id: "hugo", n: "Hugo", x: 418, y: 192, w: 84, padre: "a" },
];

export function InformalFigure({ beat }: { beat: number }) {
  const p = (id: string) => OFICINA.find((o) => o.id === id)!;
  return (
    <Hoja label="Organigrama con las relaciones informales dibujadas encima, en línea discontinua">
      <Organigrama puestos={OFICINA} h={36} size={19} />
      {beat >= 1 && (
        <>
          <Informal a={p("paco")} b={p("nora")} h={36} />
          <T x={240} y={284} size={19} bold color={CAL.bad}>comen juntos</T>
          <Informal a={{ x: 268, y: 16 }} b={p("hugo")} h={36} />
          <T x={412} y={22} size={19} bold color={CAL.bad}>son vecinos</T>
        </>
      )}
    </Hoja>
  );
}

const FRASES = [
  "Rosa reparte los objetivos del año a Iván y a Mar.",
  "Ana y Leo van en el mismo coche y se cuentan los problemas de cada departamento.",
  "Mar aprueba las vacaciones de Leo.",
  "Cuando falla el programa de pedidos, Luis pregunta a Sol, que es quien más sabe.",
  "Rosa y Sol estudiaron juntas y desayunan todos los viernes.",
];

export default function G04Centralizacion() {
  const [state, setState] = useNotebookState("emp7-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.l) : null;
  const pulsa = (id: string) =>
    setState((s) => {
      if (!s.sel) return { ...s, sel: id };
      if (s.sel === id) return { ...s, sel: "" };
      const par = pareja(s.sel, id);
      return { l: s.l.includes(par) ? s.l.filter((v) => v !== par) : [...s.l, par], sel: "", checked: false };
    });
  return (
    <Leccion
      id="emp7-04"
      title="Centralización y organización informal"
      level={levelEmpresa(7)}
      dudas={G04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ámbito de control y cadena de mando",
          eyebrow: "cuántos dependen de cada jefe",
          figura: (beat) => <AmbitoFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>ámbito de control</strong> es el número de personas que dependen directamente de un jefe. La <strong>cadena de mando</strong> es la línea que une al último empleado con la dirección. Con un ámbito pequeño, la cadena es larga.</p>,
            <div key="b">
              <p>Con un ámbito mayor, los mismos 16 operarios necesitan 5 jefes en vez de 15. Hay menos escalones, y los mensajes llegan antes y mejor.</p>
              <Note>A cambio, cada jefe atiende a más gente. Un ámbito grande funciona con tareas sencillas o equipos con experiencia.</Note>
            </div>,
          ],
        },
        {
          titulo: "Centralizar o descentralizar",
          eyebrow: "quién tiene autoridad para decidir",
          figura: (beat) => <DecideFigure beat={beat} />,
          textos: [
            <p key="a">Una empresa está <strong>centralizada</strong> cuando deciden una o muy pocas personas. Todas las tiendas actúan igual, pero cada consulta sube y vuelve a bajar.</p>,
            <div key="b">
              <p>Está <strong>descentralizada</strong> cuando la decisión se reparte entre muchos. Decide quien conoce el problema, se responde antes y la gente se implica más.</p>
              <Note tone="red">El inconveniente es la coordinación: dos tiendas pueden dar respuestas distintas al mismo caso.</Note>
            </div>,
          ],
        },
        {
          titulo: "Lo que el organigrama no enseña",
          eyebrow: "organización formal e informal",
          figura: (beat) => <InformalFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>organización formal</strong> es la que diseña la dirección: puestos, departamentos y autoridad. Es la que dibuja el organigrama.</p>,
            <div key="b">
              <p>La <strong>organización informal</strong> surge sola del trato entre las personas: amistades, aficiones, alguien a quien todos preguntan. Puede acelerar el trabajo o llenar la oficina de rumores.</p>
              <Note tone="red">Cae en el examen: el organigrama refleja la organización formal; la informal no suele aparecer en él.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: jefes y niveles",
        lead: "Una empresa tiene N operarios y un ámbito de control a, igual en todos los niveles.",
        caption: "Si una división no es exacta, se redondea hacia arriba: nadie se queda sin jefe.",
        steps: [
          { tex: String.raw`J_1 = \dfrac{N}{a}`, reason: "Los jefes de primera línea: uno por cada a operarios." },
          { tex: String.raw`J_2 = \dfrac{J_1}{a}`, reason: "Esos jefes también tienen jefe, con el mismo ámbito." },
          { tex: String.raw`J_k = 1`, reason: "Seguimos dividiendo hasta que queda una sola persona: la dirección." },
          { tex: String.raw`J = J_1 + J_2 + \dots + 1`, reason: "El total de jefes es la suma de todas las divisiones." },
          { tex: String.raw`\text{niveles} = k + 1`, reason: "Los k niveles de jefes y el de los operarios." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja la organización informal",
        lead: (
          <>
            Une con una línea a quienes tienen una relación <strong>informal</strong>. No todas las frases lo son.
            {FRASES.map((f, k) => <span key={f} style={{ display: "block", marginTop: "0.35em" }}>{k + 1}. {f}</span>)}
          </>
        ),
        caption: "Pulsa a una persona y después a la otra. Si repites la pareja, la línea se quita.",
        result,
        onCheck: () => setState((s) => ({ ...s, sel: "", checked: true })),
        figura: (
          <Hoja label="Reto: organigrama de siete personas para unir relaciones informales" interactive>
            {GENTE_4.map((g) => {
              const j = "padre" in g ? GENTE_4.find((o) => o.id === g.padre)! : null;
              return j && <path key={g.id} d={`M ${j.x} ${j.y + 46} V ${(j.y + 46 + g.y) / 2} H ${g.x} V ${g.y}`} fill="none" stroke="#94a3b8" strokeWidth={1.8} />;
            })}
            {state.l.map((p) => {
              const [a, b] = p.split("-").map((id) => GENTE_4.find((g) => g.id === id)!);
              return <Informal key={p} a={a!} b={b!} h={46} color={result?.ok ? CAL.ok : CAL.bad} />;
            })}
            {GENTE_4.map((g) => {
              const c = state.sel === g.id ? CAL.p : CAL.f;
              const cargo = { rosa: "dirección", ivan: "jefe de ventas", mar: "jefa de taller", ana: "ventas", luis: "ventas", leo: "taller", sol: "taller" }[g.id];
              return (
                <g key={g.id} {...pulsable(`${g.n}, ${cargo}${state.sel === g.id ? ": elegida" : ""}`, () => pulsa(g.id))}>
                  <rect x={g.x - 50 + 2} y={g.y + 3} width={100} height={46} rx={7} fill="#dbe3ec" />
                  <rect x={g.x - 50} y={g.y} width={100} height={46} rx={7} fill={tinte(c)} stroke={c} strokeWidth={state.sel === g.id ? 3 : 1.7} />
                  <T x={g.x} y={g.y + 20} size={19} bold color={c}>{g.n}</T>
                  <T x={g.x} y={g.y + 38} size={15.5} color={CAL.muted}>{cargo}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
