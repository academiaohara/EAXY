"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { copia, enTrozos } from "./formulas";
import { tinte } from "./hardware";
import { Barra, Excel, Formula, vista } from "./hoja";
import { GRADOS_4, INICIAL_4, LEVEL_7, LIMITES_4, OPS_4, PLAZAS, RESTO_4, checkR4, hoja3, hoja4, nombres4, renglones, siguiente, type Estado4 } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";

/** Fundamentos de Informática · Tema 7 · 4. Contar y encontrar los menores. */

type State = Estado4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.sel) && s.sel.every((f) => INICIAL_4.sel.includes(f)) && new Set(s.sel).size === s.sel.length;
  const en = (l: readonly string[], v: unknown) => l.includes(v as string);
  return ok && en(OPS_4, s.op) && en(LIMITES_4, s.lim) && en(RESTO_4, s.resto) ? { sel: s.sel!, op: s.op!, lim: s.lim!, resto: s.resto!, checked: s.checked === true } : INITIAL;
};

const BUENA = hoja3(["B2", ">=", "2*C2", "SÍ", "NO", "SÍ"]);
const TODOS = nombres4({ ...INICIAL_4, sel: [...GRADOS_4] });
const negrita = (r: string) => (/^[A-ZÁÍ]+$/.test(PLAZAS[`A${r.slice(1)}`] ?? "") ? { bold: true } : {});

function ContarFigure({ beat }: { beat: number }) {
  const elegidas = beat === 0 ? ["D2", "D4"] : ["B2", "B4", "B5"];
  return (
    <Hoja label={beat === 0 ? "CONTAR.SI cuenta dos celdas con SÍ" : "CONTAR.SI cuenta tres grados con 60 hombres o más"}>
      <Barra x={14} y={12} w={452} celda="B7" size={17} trozos={["=CONTAR.SI(", { t: beat === 0 ? "D2:D5" : "B2:B5", color: CAL.f }, ";", { t: beat === 0 ? '"SÍ"' : '">=60"', color: CAL.g }, ")"]} />
      <Excel
        x={33}
        y={58}
        anchos={[112, 92, 92, 92]}
        filas={5}
        rh={32}
        size={20}
        celda={vista(BUENA, { tono: (r) => ({ ...(r[0] === "D" && r !== "D1" ? { al: "middle" as const } : {}), ...(elegidas.includes(r) ? { fill: CAL.gTint, color: CAL.g, bold: true } : {}) }) })}
        marcas={[{ r: beat === 0 ? "D2:D5" : "B2:B5" }]}
      />
      <T x={186} y={282} size={21} anchor="end">{beat === 0 ? "celdas con SÍ" : "de 60 o más"}</T>
      <rect x={204} y={254} width={72} height={44} rx={8} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.8} />
      <T x={240} y={285} size={26} bold color={CAL.ok}>{elegidas.length}</T>
    </Hoja>
  );
}

function NombreFigure({ beat }: { beat: number }) {
  const sel = beat === 0 ? "B2:B9" : enTrozos("B", [...GRADOS_4]);
  return (
    <Hoja label={beat === 0 ? "Si se selecciona toda la columna, entran los subtotales" : "El nombre GradosCIT se da a las cinco celdas de los grados"}>
      <Excel x={14} y={14} anchos={[138, 82]} filas={9} rh={29.5} size={18} celda={vista(PLAZAS, { tono: (r) => (r[0] === "A" || r[0] === "B" ? negrita(r) : undefined) })} marcas={[{ r: sel, color: beat === 0 ? CAL.bad : CAL.ok }]} />
      {beat === 0 ? (
        <>
          <T x={360} y={96} size={22} bold color={CAL.bad}>B2:B9</T>
          <T x={360} y={128} size={20}>mezcla los grados</T>
          <T x={360} y={154} size={20}>con los subtotales,</T>
          <T x={360} y={180} size={20}>en mayúsculas</T>
        </>
      ) : (
        <>
          <T x={360} y={50} size={20} color={CAL.muted}>cuadro de nombres</T>
          <rect x={286} y={60} width={148} height={40} rx={5} fill="#fff" stroke={CAL.ok} strokeWidth={2} />
          <T x={360} y={87} size={23} bold color={CAL.ok}>GradosCIT</T>
          <T x={368} y={140} size={19}>1) se marcan con Ctrl</T>
          <T x={368} y={168} size={19}>2) se escribe el nombre</T>
          <T x={368} y={196} size={19}>3) se pulsa Intro</T>
          <Formula x={286} y={250} size={17} trozos={["=MIN(", { t: "GradosCIT", color: CAL.ok }, ")"]} />
          <T x={360} y={282} size={24} bold color={CAL.p}>95</T>
        </>
      )}
    </Hoja>
  );
}

const PUESTOS = [95, 120, 150, 175, 210];

function MenoresFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Hoja label="Los cinco valores ordenados: K.ESIMO.MENOR con 1, 2 y 3">
        {PUESTOS.map((v, k) => {
          const c = k < 2 ? CAL.p : CAL.muted;
          return (
            <g key={v}>
              <rect x={24 + k * 88} y={46} width={76} height={54} rx={8} fill={k < 2 ? CAL.pTint : CAL.card} stroke={c} strokeWidth={1.7} />
              <T x={62 + k * 88} y={82} size={25} bold color={c}>{v}</T>
              <T x={62 + k * 88} y={32} size={19} color={CAL.muted}>{`${k + 1}.º`}</T>
            </g>
          );
        })}
        {[{ f: "=MIN(GradosCIT)", v: "95" }, { f: "=K.ESIMO.MENOR(GradosCIT;1)", v: "95" }, { f: "=K.ESIMO.MENOR(GradosCIT;2)", v: "120" }].map((r, k) => (
          <g key={r.f}>
            <rect x={24} y={128 + k * 60} width={428} height={48} rx={8} fill={CAL.card} stroke="#cbd5e1" strokeWidth={1.4} />
            <Formula x={40} y={158 + k * 60} size={18} trozos={[r.f]} />
            <T x={420} y={161 + k * 60} size={24} bold color={CAL.p}>{r.v}</T>
          </g>
        ))}
      </Hoja>
    );
  const f = '=SI(B3<=K.ESIMO.MENOR(GradosCIT;2);B3;"")';
  const hoja = { ...PLAZAS, ...Object.fromEntries(GRADOS_4.map((n) => [`C${n}`, copia(f, n - 3)])) };
  return (
    <Hoja label="La columna C solo enseña 95 y 120">
      <Barra x={14} y={8} w={452} celda="C3" size={16} trozos={["=SI(", { t: "B3<=K.ESIMO.MENOR(GradosCIT;2)", color: CAL.f }, ";B3;", { t: '""', color: CAL.g }, ")"]} />
      <Excel x={14} y={48} anchos={[138, 80, 80]} filas={9} rh={27.4} size={18} celda={vista(hoja, { nombres: TODOS, tono: (r, t) => (r[0] === "C" && r !== "C1" ? { bold: true, color: CAL.ok, fill: t ? CAL.okTint : "#fff" } : negrita(r)) })} activa="C3" />
      <T x={408} y={142} size={18} bold color={CAL.g}>{'"" es un texto'}</T>
      <T x={408} y={166} size={18} bold color={CAL.g}>sin nada dentro</T>
    </Hoja>
  );
}

export default function G04Contar() {
  const [state, setState] = useNotebookState("inf7-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const cambia = (s: Partial<Estado4>) => setState((v) => ({ ...v, ...s, checked: false }));
  return (
    <Leccion
      id="inf7-04"
      title="Contar y encontrar los menores"
      level={LEVEL_7}
      dudas={G04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Contar las celdas que cumplen algo",
          eyebrow: "la función CONTAR.SI",
          figura: (beat) => <ContarFigure beat={beat} />,
          textos: [
            <p key="a"><Py>CONTAR.SI</Py> lleva dos datos: en qué celdas busca y qué tienen que cumplir. Aquí cuenta los SÍ que ya estaban calculados.</p>,
            <p key="b">Si el criterio es una comparación, va entera entre comillas: <Py>{'">=60"'}</Py>.</p>,
          ],
        },
        {
          titulo: "Un rango con nombre",
          eyebrow: "elegir bien las celdas",
          figura: (beat) => <NombreFigure beat={beat} />,
          textos: [
            <p key="a">Para comparar grados no sirve toda la columna, porque hay subtotales por medio. Hay que elegir solo las celdas de los grados.</p>,
            <p key="b">A esas celdas, aunque estén separadas, se les da un <strong>nombre</strong>. En las fórmulas se usa como un rango, y no se mueve al copiar: no necesita dólares.</p>,
          ],
        },
        {
          titulo: "El mínimo y el siguiente",
          eyebrow: "pregunta de laboratorio",
          figura: (beat) => <MenoresFigure beat={beat} />,
          textos: [
            <p key="a"><Py>MIN</Py> da el valor más pequeño. <Py>K.ESIMO.MENOR</Py> da el que ocupa el puesto que se le pide: con 2, el segundo más pequeño.</p>,
            <div key="b">
              <p>Los dos menores son los que <strong>no pasan del segundo</strong>. En las demás filas se devuelve un texto vacío, y no se ve nada.</p>
              <Note>Para los más grandes están <Py>MAX</Py> y <Py>K.ESIMO.MAYOR</Py>.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: mostrar solo los dos menores",
        lead: "«Muestra el mínimo y el siguiente en sus filas, y nada en las demás.»",
        caption: "Para los tres menores se cambia el 2 por un 3. Lo demás queda igual.",
        steps: [
          { tex: renglones("nombre del rango: solo los datos"), reason: "Se seleccionan las celdas, sin subtotales ni títulos, y se les da nombre." },
          { tex: renglones("K.ESIMO.MENOR(rango;2)"), reason: "Es el valor límite: el segundo más pequeño." },
          { tex: renglones("dato<=límite"), reason: "La condición la cumplen el mínimo y el siguiente." },
          { tex: renglones('=SI(dato<=límite;dato;"")'), reason: "Si se cumple, se ve el dato; si no, un texto vacío." },
        ],
      }}
      reto={{
        titulo: "Reto: los dos grados con menos alumnos",
        lead: "En la columna C solo se tienen que ver los dos grados con menos alumnos. En las demás filas, nada.",
        caption: "Pulsa las celdas de la columna B para meterlas o sacarlas de GradosCIT. Después completa la fórmula con las fichas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: elegir las celdas de GradosCIT y completar la fórmula de C3" interactive>
            <Barra
              x={8}
              y={8}
              w={464}
              celda="C3"
              cajetin={44}
              size={15}
              ok={result?.ok}
              trozos={[
                "=SI(B3",
                { t: state.op, label: "Comparación", onPress: () => cambia({ op: siguiente(OPS_4 as readonly string[], state.op) }) },
                { t: state.lim, label: "Límite", onPress: () => cambia({ lim: siguiente(LIMITES_4 as readonly string[], state.lim) }) },
                ";B3;",
                { t: state.resto, label: "En las demás", onPress: () => cambia({ resto: siguiente(RESTO_4 as readonly string[], state.resto) }) },
                ")",
              ]}
            />
            <Excel
              x={8}
              y={48}
              anchos={[138, 76, 76]}
              filas={9}
              rh={27.4}
              size={18}
              celda={vista(hoja4(state), {
                nombres: nombres4(state),
                tono: (r, t) => (r === "C1" ? undefined : r[0] === "C" ? { bold: true, color: CAL.ok, fill: t ? CAL.okTint : "#fff" } : { ...negrita(r), ...(r[0] === "B" && state.sel.includes(Number(r[1])) ? { fill: CAL.pTint, color: CAL.p } : {}) }),
              })}
              onCelda={(r) =>
                r[0] === "B" && r !== "B1"
                  ? { label: `Celda ${r}, ${PLAZAS[`A${r[1]}`]}: ${state.sel.includes(Number(r[1])) ? "en GradosCIT" : "fuera de GradosCIT"}`, onPress: () => cambia({ sel: state.sel.includes(Number(r[1])) ? state.sel.filter((v) => v !== Number(r[1])) : [...state.sel, Number(r[1])] }) }
                  : undefined
              }
              activa="C3"
            />
            <T x={402} y={96} size={21} bold color={CAL.p}>GradosCIT</T>
            {(enTrozos("B", state.sel) || "vacío").split(";").map((t, k) => <T key={t} x={402} y={124 + k * 25} size={20} color={CAL.p}>{t}</T>)}
          </Hoja>
        ),
      }}
    />
  );
}
