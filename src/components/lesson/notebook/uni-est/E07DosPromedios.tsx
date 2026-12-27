"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { Encargos } from "../uni-inf/sistema";
import { ArbolContraste } from "./arbol";
import { CLASES, ENCARGOS, LEVEL, checkR7 } from "./tema5";
import { E07_DOUBTS } from "./tema5-dudas";
import { Muestras } from "./tema5-piezas";

/** Estadística; Tema 5; 7. Dos promedios. */

const r = String.raw;
type State = { v: string[]; checked: boolean };
const INITIAL: State = { v: ENCARGOS.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === ENCARGOS.length && s.v.every((x) => (CLASES as readonly string[]).includes(x));
  return ok ? { v: s.v as string[], checked: s.checked === true } : INITIAL;
};
const PAR = [["dos promedios"], ["dos promedios", "relacionadas"], ["dos promedios", "relacionadas", "sí"], ["dos promedios", "relacionadas", "no"]] as const;
const IND = [["dos promedios", "independientes"], ["dos promedios", "independientes", "sí"], ["dos promedios", "independientes", "sí", "sí"], ["dos promedios", "independientes", "sí", "no"], ["dos promedios", "independientes", "no"]] as const;

export default function E07DosPromedios() {
  const [state, setState] = useNotebookState("est5-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.v) : null;
  return (
    <Leccion
      id="est5-07"
      title="Dos promedios"
      level={LEVEL}
      dudas={E07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "¿Hay parejas?",
          eyebrow: "independientes o relacionadas",
          figura: (beat) => (
            <Hoja label="Muestras independientes frente a relacionadas">
              <Muestras x={20} pareadas={false} titulo="Independientes" />
              {beat >= 1 && <Muestras x={260} pareadas titulo="Relacionadas" />}
            </Hoja>
          ),
          textos: [
            <p key="a"><strong>Independientes</strong>: individuos distintos en cada grupo, como dos ciudades o dos máquinas. Los tamaños pueden ser distintos.</p>,
            <p key="b"><strong>Relacionadas</strong>: cada dato tiene su pareja, como el mismo individuo en dos momentos o en dos condiciones.</p>,
          ],
        },
        {
          titulo: "Relacionadas",
          eyebrow: "se mira la diferencia",
          figura: (beat) => <ArbolContraste label="Árbol para dos muestras relacionadas" camino={PAR[Math.min(beat, 3)]!} />,
          textos: [
            <p key="a">Se compara el promedio de dos grupos.</p>,
            <p key="b">Con parejas, se restan y queda una sola variable: la <strong>diferencia</strong>.</p>,
            <p key="c">Diferencia normal: <strong>t pareada</strong>.</p>,
            <p key="d">Diferencia no normal: <strong>Wilcoxon pareado</strong>. La normalidad que importa es la de la diferencia.</p>,
          ],
        },
        {
          titulo: "Independientes",
          eyebrow: "normalidad y varianzas",
          figura: (beat) => <ArbolContraste label="Árbol para dos muestras independientes" camino={IND[Math.min(beat, 4)]!} />,
          textos: [
            <p key="a">Sin parejas, se mira la normalidad de cada grupo.</p>,
            <p key="b">Si las dos son normales, falta saber si las varianzas son iguales (test F).</p>,
            <p key="c">Iguales: <strong>t de muestras independientes</strong>.</p>,
            <p key="d">Distintas: <strong>t de Welch</strong>.</p>,
            <Fragment key="e">
              <p>Si alguna no es normal: <strong>Wilcoxon de dos muestras</strong> (Mann-Whitney).</p>
              <Note>Con t se escriben medias μ; con Wilcoxon, medianas Me.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se justifica el contraste en este orden, se plantea y se decide con el p-valor.",
        caption: "«¿A es menor que B?» es de una cola; «¿son distintos?», de dos.",
        steps: [
          { tex: r`\text{¿parejas?} \Rightarrow \text{normalidad} \Rightarrow \text{varianzas}`, reason: "Las varianzas solo en independientes y normales." },
          { tex: r`H_0 : \mu_A \ge \mu_B; \quad H_1 : \mu_A < \mu_B`, reason: "Para «distinto»: igual frente a distinto." },
          { tex: r`p < \alpha \Rightarrow \text{se rechaza } H_0`, reason: "Y se contesta a la pregunta con una frase." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿hay parejas?",
        lead: "Di cómo son las dos muestras de cada estudio.",
        caption: "Pulsa cada ficha para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: clasificar estudios en independientes o relacionadas" interactive>
            <Encargos encargos={ENCARGOS} clases={CLASES} valor={state.v} ok={result?.ok} ancho={130} size={15} onCambia={(v) => setState({ v, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
