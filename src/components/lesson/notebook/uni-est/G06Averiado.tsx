"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { b, Diagrama, funciona, paralelo, serie } from "./bloques";
import { LEVEL, R6, checkR6 } from "./tema7";
import { G06_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 6. Un componente ha fallado (o se sabe que funciona). */

const r = String.raw;
type State = { caidos: string[]; checked: boolean };
const INITIAL: State = { caidos: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ids: readonly string[] = R6.ids;
  return Array.isArray(s.caidos) && s.caidos.every((x) => ids.includes(x)) ? { caidos: s.caidos, checked: s.checked === true } : INITIAL;
};

const SISTEMA = serie(paralelo(serie(b("A"), b("B")), serie(b("C"), b("D"))), b("E"));
const PARES = serie(paralelo(b("A"), b("B")), b("C"), b("D"));

export default function G06Averiado() {
  const [state, setState] = useNotebookState("est7-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.caidos) : null;
  const pasa = funciona(SISTEMA, state.caidos);
  return (
    <Leccion
      id="est7-06"
      title="Un componente ha fallado"
      level={LEVEL}
      dudas={G06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sé que ha fallado",
          eyebrow: "fiabilidad 0",
          figura: (beat) => <Diagrama label="Con C averiado, su rama se corta y solo queda la otra" sistema={SISTEMA} caidos={beat >= 1 ? ["C"] : []} marcados={beat >= 2 ? ["A", "B", "E"] : []} estado />,
          textos: [
            <p key="a">El examen suele seguir así: «¿y si falla este componente?». Es una probabilidad condicionada a ese hecho.</p>,
            <p key="b">Se pone su fiabilidad a 0. Aquí, con C averiado, la rama C y D entera deja de servir.</p>,
            <p key="c">Queda un sistema más pequeño: A, B y E en serie. Se calcula solo con ellos.</p>,
          ],
        },
        {
          titulo: "Sé que funciona",
          eyebrow: "fiabilidad 1",
          figura: (beat) => <Diagrama label="Si se sabe que A funciona, el grupo en paralelo de A y B está asegurado" sistema={PARES} fijos={beat >= 1 ? ["A"] : []} />,
          textos: [
            <p key="a">También pueden decir que un componente funciona con seguridad. Su fiabilidad pasa a ser 1.</p>,
            <Fragment key="b">
              <p>Si está en paralelo, el grupo entero vale 1, aunque su pareja falle. Solo quedan C y D.</p>
              <Formula tex={r`R = 1 \cdot R_C \cdot R_D`} />
              <Note tone="red">Si falla una pieza en serie, la respuesta es 0 sin hacer cuentas.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Juntar los dos casos",
          eyebrow: "probabilidad total",
          figura: (beat) => (
            <Diagrama label="El sistema, en los casos en que C funciona o falla" sistema={SISTEMA} cy={125} caidos={beat >= 1 ? ["C"] : []} fijos={beat === 0 ? ["C"] : []} estado>
              <Tx x={240} y={260} size={20} bold anchor="middle" color={beat === 0 ? CAL.ok : CAL.bad}>{beat === 0 ? "caso 1: C funciona, probabilidad R_C" : "caso 2: C falla, probabilidad 1 − R_C"}</Tx>
            </Diagrama>
          ),
          textos: [
            <p key="a">Las dos preguntas anteriores son los dos casos posibles de un componente. En el primero, C es un cable.</p>,
            <Fragment key="b">
              <p>En el segundo, C es un corte. Pesando cada caso sale la fiabilidad completa.</p>
              <Formula tex={r`R = R_C \cdot R_{+} + (1 - R_C) \cdot R_{-}`} />
              <p>R₊ es la del sistema con C funcionando y R₋ con C averiado.</p>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conoce el estado de un componente y se pide la fiabilidad del sistema sabiendo eso.",
        caption: "Redibuja el diagrama antes de calcular.",
        steps: [
          { tex: r`P(S \mid \bar C) \Rightarrow R_C = 0`, reason: "Si ha fallado, se quita: su camino queda cortado." },
          { tex: r`P(S \mid C) \Rightarrow R_C = 1`, reason: "Si funciona, se sustituye por un cable." },
          { tex: r`R_{+} \ge R \ge R_{-}`, reason: "Se recalcula el diagrama. Saber que funciona sube la fiabilidad; que ha fallado, la baja." },
          { tex: r`R = R_C R_{+} + (1 - R_C) R_{-}`, reason: "Si hace falta la total, se pesan los dos casos." },
        ],
      }}
      reto={{
        titulo: "Reto: corta el camino",
        lead: "Deja el sistema sin funcionar averiando solo dos bloques, sin tocar E.",
        caption: "Pulsa un bloque para averiarlo o repararlo. Hay varias soluciones.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Diagrama label="Reto: averiar bloques hasta cortar el camino" interactive sistema={SISTEMA} cy={135} caidos={state.caidos} estado
            onPulsa={(id) => setState((s) => ({ caidos: s.caidos.includes(id) ? s.caidos.filter((x) => x !== id) : [...s.caidos, id], checked: false }))}>
            <Tx x={240} y={255} size={21} bold anchor="middle" color={pasa ? CAL.ok : CAL.bad}>{pasa ? "hay camino: funciona" : "sin camino: ha caído"}</Tx>
          </Diagrama>
        ),
      }}
    />
  );
}
