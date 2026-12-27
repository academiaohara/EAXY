"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { calcula, copia, enTrozos, muestra } from "./formulas";
import { Pulsador } from "./hardware";
import { Barra, Excel, Renglon, vista } from "./hoja";
import { CLAVES_2, ENTRE_2, FILAS_2, FORMATOS_2, INICIAL_2, LEVEL_7, RAMAS, RETO_2, checkR2, formula2, renglones, siguiente, type Estado2 } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";

/** Fundamentos de Informática · Tema 7 · 2. Sumas, porcentajes y decimales. */

type State = Estado2 & { checked: boolean };
const INITIAL: State = { ...INICIAL_2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.sel) && s.sel.every((f) => (FILAS_2 as readonly number[]).includes(f)) && new Set(s.sel).size === s.sel.length;
  return ok && (ENTRE_2 as readonly string[]).includes(s.entre!) && CLAVES_2.includes(s.fmt!) ? { sel: s.sel!, entre: s.entre!, fmt: s.fmt!, checked: s.checked === true } : INITIAL;
};

const SOLO_AB = Object.fromEntries(Object.entries(RAMAS).filter(([k]) => k[0] !== "C"));

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label={beat === 0 ? "SUMA de un rango seguido" : "SUMA de dos celdas sueltas"}>
      <Barra x={14} y={12} w={452} celda="B6" trozos={beat === 0 ? ["=SUMA(", { t: "B2:B5", color: CAL.f }, ")"] : ["=SUMA(", { t: "B2", color: CAL.f }, ";", { t: "B4", color: CAL.f }, ")"]} size={18} />
      <Excel x={14} y={60} anchos={[126, 100]} filas={6} rh={34} size={20} celda={vista(beat === 0 ? SOLO_AB : { ...SOLO_AB, A6: "Las dos", B6: "=SUMA(B2;B4)" })} marcas={[{ r: beat === 0 ? "B2:B5" : "B2;B4" }]} activa="B6" />
      <T x={372} y={120} size={48} bold color={CAL.p}>{beat === 0 ? ":" : ";"}</T>
      <T x={372} y={164} size={23} bold color={CAL.p}>{beat === 0 ? "se lee «hasta»" : "se lee «y»"}</T>
      <T x={374} y={198} size={18} color={CAL.muted}>{beat === 0 ? "de B2 hasta B5: 4 celdas" : "B2 y B4: 2 celdas"}</T>
    </Hoja>
  );
}

function ParteFigure({ beat }: { beat: number }) {
  const hoja = { ...RAMAS, ...Object.fromEntries([2, 3, 4, 5].map((f) => [`C${f}`, copia("=B2/B$6", f - 2)])) };
  return (
    <Hoja label={beat === 0 ? "Cada rama dividida entre el total" : "El mismo valor con formato de porcentaje"}>
      <Barra x={14} y={12} w={452} celda="C2" trozos={["=", { t: "B2", color: CAL.f }, "/", { t: "B$6", color: CAL.g }]} size={18} />
      <Excel x={14} y={60} anchos={[126, 100, 116]} filas={6} rh={34} size={20} celda={vista(hoja, { formatos: { C: beat === 0 ? { dec: 4 } : { pct: true, dec: 2 } } })} marcas={[{ r: "B2" }, { r: "B6", color: CAL.g }]} activa="C2" />
      <T x={424} y={130} size={21} bold color={CAL.f}>parte</T>
      <line x1={388} y1={142} x2={460} y2={142} stroke={CAL.ink} strokeWidth={1.8} />
      <T x={424} y={164} size={21} bold color={CAL.g}>total</T>
      <T x={426} y={232} size={22} bold color={CAL.p}>{beat === 0 ? "0,1714" : "17,14 %"}</T>
      <T x={424} y={258} size={18} color={CAL.muted}>{beat === 0 ? "de 0 a 1" : "lo mismo"}</T>
    </Hoja>
  );
}

function DecimalesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El formato cambia lo que se ve; REDONDEAR cambia lo que vale">
      <T x={14} y={32} size={21} bold anchor="start" color={CAL.f}>Con el formato, 2 decimales</T>
      <Renglon y={44} h={44} n="se ve" d="17,14 %" corte={150} size={22} />
      <Renglon y={94} h={44} n="vale" d="0,171428…" corte={150} size={22} color={CAL.ok} />
      {beat >= 1 && (
        <>
          <T x={14} y={186} size={21} bold anchor="start" color={CAL.g}>Con =REDONDEAR(B2/B$6;2)</T>
          <Renglon y={198} h={44} n="se ve" d="17,00 %" corte={150} size={22} color={CAL.g} />
          <Renglon y={248} h={44} n="vale" d="0,17: se han perdido cifras" corte={150} size={22} color={CAL.bad} />
        </>
      )}
    </Hoja>
  );
}

export default function G02Porcentajes() {
  const [state, setState] = useNotebookState("inf7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state) : null;
  const cambia = (s: Partial<Estado2>) => setState((v) => ({ ...v, ...s, checked: false }));
  const f = formula2(state);
  const sale = f ? muestra(calcula(f, RETO_2), FORMATOS_2[state.fmt]) : "—";
  const [tipo, dec] = state.fmt.split("; ") as [string, string];
  return (
    <Leccion
      id="inf7-02"
      title="Sumas, porcentajes y decimales"
      level={LEVEL_7}
      dudas={G02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sumar un rango o celdas sueltas",
          eyebrow: "la función SUMA",
          figura: (beat) => <SumaFigure beat={beat} />,
          textos: [
            <p key="a"><Py>SUMA</Py> suma todo lo que se le da entre paréntesis. <Py>B2:B5</Py> es un <strong>rango</strong>: las celdas que van de B2 a B5.</p>,
            <p key="b">Las celdas que no están seguidas se separan con punto y coma. Es también lo que separa los datos de cualquier función.</p>,
          ],
        },
        {
          titulo: "Qué parte del total",
          eyebrow: "porcentajes",
          figura: (beat) => <ParteFigure beat={beat} />,
          textos: [
            <p key="a">Un porcentaje es la <strong>parte dividida entre el total</strong>. El total es el mismo para todas las filas, así que su fila se fija: <Py>B$6</Py>.</p>,
            <div key="b">
              <p>Después se le da a la celda <strong>formato de porcentaje</strong>, con dos decimales.</p>
              <Note>No multipliques por 100: el formato ya lo hace. Si haces las dos cosas, sale 1714,29 %.</Note>
            </div>,
          ],
        },
        {
          titulo: "Lo que se ve y lo que vale",
          eyebrow: "decimales visibles",
          figura: (beat) => <DecimalesFigure beat={beat} />,
          textos: [
            <p key="a">«Con dos decimales» se consigue con el <strong>formato</strong> de la celda. Por dentro se guardan todas las cifras, y son las que se usan en las demás cuentas.</p>,
            <p key="b"><Py>REDONDEAR</Py> cambia el valor de verdad. Úsala solo si lo pide el enunciado.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: total de varias partes y su porcentaje",
        lead: "Se pide cuánto suman varios apartados y qué parte son del total.",
        caption: "Antes de sumar, mira si la tabla lleva subtotales: ya incluyen las filas de debajo.",
        steps: [
          { tex: renglones("=SUMA(parte1;parte2;parte3)"), reason: "Se suman los subtotales de los apartados, o sus filas; nunca las dos cosas." },
          { tex: renglones("=suma/total"), reason: "Se divide entre la celda del total de la tabla." },
          { tex: renglones("formato: porcentaje; 2 decimales"), reason: "El formato multiplica por 100 y escribe el signo." },
          { tex: renglones("entre 0 % y 100 %"), reason: "Si sale más de 100 %, algo se ha contado dos veces." },
        ],
      }}
      reto={{
        titulo: "Reto: el peso de dos ramas",
        lead: "¿Qué porcentaje del total son los alumnos de Ciencias e Ingeniería juntas? Con dos decimales.",
        caption: "Pulsa en la columna B las celdas que hay que sumar. Pulsa las fichas para elegir entre qué se divide y qué formato tiene.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: elegir las celdas de la suma, el divisor y el formato" interactive>
            <Barra x={14} y={8} w={452} celda="D2" size={16} ok={result?.ok} trozos={["=SUMA(", state.sel.length ? { t: enTrozos("B", state.sel), color: CAL.f } : " ", ")/", { t: state.entre, label: "Dividir entre", onPress: () => cambia({ entre: siguiente(ENTRE_2 as readonly string[], state.entre) }) }]} />
            <Excel
              x={14}
              y={48}
              anchos={[140, 84]}
              filas={9}
              rh={27.4}
              size={19}
              celda={vista(RETO_2, { tono: (r) => ({ ...(RETO_2[`A${r.slice(1)}`] === RETO_2[`A${r.slice(1)}`]!.toUpperCase() ? { bold: true } : {}), ...(r[0] === "B" && state.sel.includes(Number(r[1])) ? { fill: CAL.fTint, color: CAL.f, bold: true } : {}) }) })}
              marcas={[...(state.sel.length ? [{ r: enTrozos("B", state.sel) }] : []), { r: state.entre, color: CAL.g, dashed: true }]}
              onCelda={(r) =>
                r[0] === "B" && r !== "B1"
                  ? { label: `Celda ${r}, ${RETO_2[`A${r[1]}`]}: ${state.sel.includes(Number(r[1])) ? "en la suma" : "fuera de la suma"}`, onPress: () => cambia({ sel: state.sel.includes(Number(r[1])) ? state.sel.filter((v) => v !== Number(r[1])) : [...state.sel, Number(r[1])] }) }
                  : undefined
              }
            />
            <T x={366} y={78} size={20} color={CAL.muted}>se ve en D2</T>
            <rect x={276} y={88} width={182} height={54} rx={8} fill={result?.ok ? CAL.okTint : "#fff"} stroke={CAL.ok} strokeWidth={2.4} />
            <T x={367} y={125} size={29} bold color={result?.ok ? CAL.ok : CAL.ink}>{sale}</T>
            <T x={366} y={184} size={20} color={CAL.muted}>formato de D2</T>
            <Pulsador x={276} y={194} w={182} h={44} size={20} texto={`${tipo}; ${dec.replace("decimales", "dec.")}`} label="Formato" ok={result?.ok} onPress={() => cambia({ fmt: siguiente(CLAVES_2, state.fmt) })} />
          </Hoja>
        ),
      }}
    />
  );
}
