"use client";

import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { ArbolContraste } from "./arbol";
import { LEVEL, checkR8, recorrer } from "./tema5";
import { E08_DOUBTS } from "./tema5-dudas";

/** Estadística; Tema 5; 8. ¿Qué contraste toca? */

const r = String.raw;
type State = { camino: string[]; checked: boolean };
const INITIAL: State = { camino: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = Array.isArray(s.camino) && s.camino.every((x) => typeof x === "string") ? s.camino : [];
  return recorrer(c).filas.filter((f) => f.elegida).length === c.length ? { camino: c, checked: s.checked === true } : INITIAL;
};
const RAIZ = [[], ["una media"], ["dos promedios"], ["proporciones"], ["varianzas"]] as const;
const PROP = [["proporciones"], ["proporciones", "una"], ["proporciones", "dos"]] as const;
const VAR = [["varianzas"], ["varianzas", "sí"], ["varianzas", "no"]] as const;

export default function E08Eleccion() {
  const [state, setState] = useNotebookState("est5-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.camino) : null;
  return (
    <Leccion
      id="est5-08"
      title="¿Qué contraste toca?"
      level={LEVEL}
      dudas={E08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La primera pregunta",
          eyebrow: "qué se compara",
          figura: (beat) => <ArbolContraste label="Raíz del árbol de contrastes" camino={RAIZ[Math.min(beat, 4)]!} />,
          textos: [
            <p key="a">Lee la pregunta del enunciado y busca <strong>qué se compara</strong>.</p>,
            <p key="b">Un promedio frente a un número: <strong>una media</strong>.</p>,
            <p key="c">El promedio de dos grupos o dos momentos: <strong>dos promedios</strong>.</p>,
            <p key="d">Un porcentaje, o «la mayoría»: <strong>proporciones</strong>.</p>,
            <p key="e">Dispersión, variabilidad, regularidad: <strong>varianzas</strong>.</p>,
          ],
        },
        {
          titulo: "Proporciones",
          eyebrow: "una o dos",
          figura: (beat) => <ArbolContraste label="Rama de proporciones" camino={PROP[Math.min(beat, 2)]!} />,
          textos: [
            <p key="a">Con porcentajes no se mira la normalidad.</p>,
            <p key="b">Un grupo frente a un valor: contraste de una proporción.</p>,
            <p key="c">Dos grupos entre sí: contraste de dos proporciones.</p>,
          ],
        },
        {
          titulo: "Varianzas",
          eyebrow: "F o Levene",
          figura: (beat) => <ArbolContraste label="Rama de varianzas" camino={VAR[Math.min(beat, 2)]!} />,
          textos: [
            <p key="a">Con dispersiones solo se pregunta por la normalidad.</p>,
            <p key="b">Las dos normales: F.</p>,
            <p key="c">Alguna no normal: Levene.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "La respuesta completa de examen tiene siempre las mismas cuatro partes.",
        caption: "Sin justificar el contraste, la respuesta está incompleta.",
        steps: [
          { tex: r`\text{contraste y motivo}`, reason: "Qué se compara, parejas, normalidad y varianzas." },
          { tex: r`H_0 \text{ y } H_1`, reason: "Sobre parámetros de la población: μ, Me, p o σ²." },
          { tex: r`p \text{ frente a } \alpha`, reason: "O el estadístico frente a la región de rechazo." },
          { tex: r`\text{conclusión escrita}`, reason: "«Hay (o no hay) evidencia suficiente de que…»." },
        ],
      }}
      reto={{
        titulo: "Reto: recorre el árbol",
        lead: "Tiempos de reparación de dos talleres. Shapiro-Wilk da p < 0,05 en los dos. ¿El tiempo típico del taller A es menor que el del B?",
        caption: "Contesta cada pregunta pulsando.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <ArbolContraste label="Reto: elegir el contraste para dos talleres" camino={state.camino} ok={result?.ok} onCamino={(camino) => setState({ camino, checked: false })} />,
      }}
    />
  );
}

