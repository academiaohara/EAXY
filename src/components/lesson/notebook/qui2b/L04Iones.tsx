"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { SvgToggle } from "../fis2b/ondas";
import { hund, unpaired } from "../fq4/L04Configuracion";
import { BoxRow, type BoxState } from "./cajas";

/** Química 2.º Bachillerato · 1 Estructura atómica · 4. Configuración de iones y propiedades magnéticas. */

/** Reto: del Fe ([Ar] 4s² 3d⁶) al Fe³⁺ ([Ar] 3d⁵): se van primero los dos 4s y después uno 3d. */
export const FE = { s: 2, d: 6 };

type State = { s: number; d: number; checked: boolean };
const INITIAL: State = { ...FE, checked: false };
const validate = (raw: unknown): State => {
  const x = (raw ?? {}) as Partial<State>;
  const s = typeof x.s === "number" && Number.isInteger(x.s) && x.s >= 0 && x.s <= 2 ? x.s : FE.s;
  const d = typeof x.d === "number" && Number.isInteger(x.d) && x.d >= 0 && x.d <= 6 ? x.d : FE.d;
  return { s, d, checked: x.checked === true };
};

export const chargeOf = (s: number, d: number) => FE.s - s + (FE.d - d);
const SUP: Record<number, string> = { 0: "", 1: "⁺", 2: "²⁺", 3: "³⁺", 4: "⁴⁺", 5: "⁵⁺", 6: "⁶⁺", 7: "⁷⁺", 8: "⁸⁺" };
const supN = (n: number) => String(n).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
export const configOf = (s: number, d: number) => `[Ar]${s ? ` 4s${supN(s)}` : ""}${d ? ` 3d${supN(d)}` : ""}`;

export function checkIon(s: number, d: number) {
  const q = chargeOf(s, d);
  if (q !== 3) return { ok: false, message: `Tienes Fe${SUP[q] ?? ""}: ${configOf(s, d)}. Al Fe³⁺ le faltan tres electrones respecto al átomo neutro.` };
  if (s > 0) return { ok: false, message: `La carga es +3, pero ${configOf(s, d)} no es la del Fe³⁺: al ionizar, salen primero los electrones del nivel más externo, el 4s.` };
  return { ok: true, message: `Conseguido: Fe³⁺ = [Ar] 3d⁵, con ${unpaired(5, 5)} electrones desapareados. El 3d semilleno es muy estable: por eso el Fe²⁺ se oxida con facilidad a Fe³⁺.` };
}

const asBoxes = (n: number, orbitals: number) => hund(n, orbitals).map((k) => (k === 2 ? 3 : k === 1 ? 1 : 0)) as BoxState[];

export default function L04Iones() {
  const [state, setState] = useNotebookState("qui2b-04", INITIAL, validate);
  const result = state.checked ? checkIon(state.s, state.d) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const q = chargeOf(state.s, state.d);
  const un = unpaired(state.s, 1) + unpaired(state.d, 5);

  const pages: NotebookPage[] = [
    {
      title: "Cationes de los metales de transición",
      beats: 3,
      tutor: {
        say: ["Para llenar, el 4s va antes que el 3d. Para vaciar, en cambio, el 4s sale primero."],
        doubts: [{ id: "contradiccion", label: "¿No es una contradicción?", message: "Una vez ocupado el 3d, la energía de los orbitales cambia: el 4s queda por encima y más lejos del núcleo. Los electrones que se pierden son los más externos." }],
      },
    },
    {
      title: "Magnetismo",
      beats: 3,
      tutor: {
        say: ["Los electrones desapareados convierten al átomo o al ion en un pequeño imán."],
        doubts: [{ id: "medida", label: "¿Cómo se mide?", message: "Con una balanza magnética: la muestra paramagnética pesa algo más cuando se acerca un imán por debajo, porque la atrae." }],
      },
    },
    {
      title: "Del hierro al Fe³⁺",
      done: solved,
      tutor: {
        say: ["Quita electrones al átomo de hierro hasta tener el ion Fe³⁺, en el orden correcto."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tres electrones: primero los del nivel más alto, el 4s, y el que falta, del 3d." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-04" title="Configuración de iones y magnetismo" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; primero sale el 4s">Cationes de los metales de transición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un anión gana electrones en el siguiente orbital libre: Cl⁻ = [Ne] 3s² 3p⁶, la configuración del argón.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un catión de transición pierde primero los electrones ns y después los (n − 1)d:</p>
                    <Formula tex="\text{Zn} = [\text{Ar}]\,4s^2\,3d^{10} \;\to\; \text{Zn}^{2+} = [\text{Ar}]\,3d^{10}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Muchos metales de transición forman varios iones: Cu⁺ y Cu²⁺, Fe²⁺ y Fe³⁺.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinc y catión cinc: se vacía el 4s">
                    <BoxRow x={150} y={90} boxes={[3]} label="4s" color={C.point} />
                    <BoxRow x={150} y={170} boxes={[3, 3, 3, 3, 3]} label="3d" color={C.point} w={30} />
                    <text x={150} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>Zn</text>
                    {beat >= 1 && (
                      <g>
                        <BoxRow x={360} y={90} boxes={[0]} label="4s" color={C.secant} />
                        <BoxRow x={360} y={170} boxes={[3, 3, 3, 3, 3]} label="3d" color={C.secant} w={30} />
                        <text x={360} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>{hsub("Zn²⁺")}</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explorar; para y diamagnetismo">Magnetismo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con electrones desapareados, la sustancia es <strong>paramagnética</strong>: un imán la atrae. Si todos están emparejados, es <strong>diamagnética</strong> y la repele débilmente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El Zn²⁺ (3d¹⁰) es diamagnético: sus sales son blancas. El Cu²⁺ (3d⁹), paramagnético y azul.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cuantos más electrones desapareados, más intenso es el paramagnetismo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustancia paramagnética atraída por un imán">
                    <path d="M180,250 L180,170 A60,60 0 0 1 300,170 L300,250 L265,250 L265,170 A25,25 0 0 0 215,170 L215,250 Z" fill={`${C.curve}55`} stroke={C.ink} />
                    <text x={197} y={268} textAnchor="middle" fontSize={12} fill={C.ink}>N</text>
                    <text x={283} y={268} textAnchor="middle" fontSize={12} fill={C.ink}>S</text>
                    <circle cx={240} cy={beat >= 1 ? 80 : 60} r={18} fill={`${C.point}55`} stroke={C.ink} />
                    <text x={240} y={beat >= 1 ? 84 : 64} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub("Cu²⁺")}</text>
                    {beat >= 1 && <text x={290} y={84} fontSize={11} fill={C.point}>atraído ↓</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Del hierro al Fe³⁺</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El hierro es [Ar] 4s² 3d⁶. Quita electrones de un subnivel o de otro hasta tener el ion Fe³⁺.</p>
                <p className="nb-caption">Pulsa los botones del dibujo; «Restablecer» devuelve los electrones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configuración del ion hierro tres más">
                  <BoxRow x={190} y={70} boxes={asBoxes(state.s, 1)} label="4s" color={color} />
                  <BoxRow x={190} y={150} boxes={asBoxes(state.d, 5)} label="3d" color={color} w={34} />
                  <text x={190} y={204} textAnchor="middle" fontSize={14} fill={color}>{hsub(`Fe${SUP[q] ?? ""}: ${configOf(state.s, state.d)}`)}</text>
                  <text x={190} y={226} textAnchor="middle" fontSize={12} fill={C.ink}>{`${un} electrones desapareados`}</text>
                  <SvgToggle x={400} y={70} label="quitar del 4s" value={`${state.s} electrones`} text="− e⁻" color={C.curve} onToggle={() => setState((s) => (s.s > 0 ? { ...s, s: s.s - 1, checked: false } : s))} />
                  <SvgToggle x={400} y={150} label="quitar del 3d" value={`${state.d} electrones`} text="− e⁻" color={C.curve} onToggle={() => setState((s) => (s.d > 0 ? { ...s, d: s.d - 1, checked: false } : s))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
