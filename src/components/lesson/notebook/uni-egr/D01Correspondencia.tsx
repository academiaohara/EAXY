"use client";

import { Fragment, useState } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { LeccionLamina } from "./hojas";
import type { UsoLamina } from "./lamina";
import { TINTA } from "./linea";
import { LEVEL, P1, P1T, SITIOS, TARJETAS, check1, type Colocadas, type Sitio } from "./tema4";
import { D01_DOUBTS } from "./tema4-dudas";
import { Diedro, VistaSuelta } from "./tema4-piezas";
import { Visor } from "./visor";

type State = { s: Colocadas; checked: boolean };
const INITIAL: State = { s: {}, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const s: Colocadas = {};
  for (const { id } of SITIOS) {
    const t = v.s?.[id];
    if (TARJETAS.some((x) => x.id === t)) s[id] = t;
  }
  return { s, checked: v.checked === true };
};
const tarjeta = (id: string) => TARJETAS.find((t) => t.id === id)!;
const caja = (activo: boolean) => ({ border: `1.5px ${activo ? "solid" : "dashed"} ${activo ? TINTA.corte : "#94a3b8"}`, background: activo ? "#e7eefe" : "#fff", borderRadius: 10, padding: 3, height: 112, minWidth: 0, display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center" });

function useColocar(): UsoLamina {
  const [state, setState] = useNotebookState<State>("egr4-01", INITIAL, validate);
  const [sel, setSel] = useState<string | null>(null);
  const usadas = Object.values(state.s);
  const pon = (sitio: Sitio) => {
    const s: Colocadas = { ...state.s };
    if (sel) {
      for (const { id } of SITIOS) if (s[id] === sel) delete s[id];
      s[sitio] = sel;
    } else delete s[sitio];
    setSel(null);
    setState({ s, checked: false });
  };
  const hueco = (sitio: Sitio, col: number, fila: number) => {
    const id = state.s[sitio];
    const nombre = SITIOS.find((x) => x.id === sitio)!.nombre;
    return (
      <button type="button" key={sitio} aria-label={`Sitio ${nombre}: ${id ?? "vacío"}`} onClick={() => pon(sitio)} style={{ ...caja(false), gridColumn: col, gridRow: fila }}>
        {id ? <VistaSuelta modelo={P1} nombre={tarjeta(id).vista} label={`Vista ${id}`} /> : <span style={{ fontSize: "0.75em", color: "#475569" }}>{nombre}</span>}
      </button>
    );
  };
  return {
    result: state.checked ? check1(state.s) : null,
    onCheck: () => setState((v) => ({ ...v, checked: true })),
    onReset: () => {
      setSel(null);
      setState(INITIAL);
    },
    hoja: (
      <div data-notebook-interactive="true" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1.2em", alignItems: "start" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {TARJETAS.map((t) => (
            <button type="button" key={t.id} aria-label={`Tarjeta ${t.id}`} aria-pressed={sel === t.id} onClick={() => setSel(sel === t.id ? null : t.id)}
              style={{ ...caja(sel === t.id), height: 130, opacity: usadas.includes(t.id) && sel !== t.id ? 0.35 : 1 }}>
              <strong style={{ fontSize: "0.75em" }}>Vista {t.id}</strong>
              <VistaSuelta modelo={P1} nombre={t.vista} label={`Vista ${t.id}`} />
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "repeat(3, 112px)", gap: 8 }}>
          {hueco("arriba", 2, 1)}
          {hueco("izq", 1, 2)}
          <div style={{ ...caja(false), border: `2px solid ${TINTA.linea}`, gridColumn: 2, gridRow: 2 }}>
            <strong style={{ fontSize: "0.7em" }}>Alzado</strong>
            <VistaSuelta modelo={P1} nombre="alzado" label="Alzado" />
          </div>
          {hueco("der", 3, 2)}
          {hueco("abajo", 2, 3)}
        </div>
      </div>
    ),
  };
}

export default function D01Correspondencia() {
  const uso = useColocar();
  return (
    <LeccionLamina
      id="egr4-01" title="Correspondencia entre vistas" level={LEVEL} dudas={D01_DOUBTS}
      problema={{
        titulo: "Tres dibujos de una misma pieza",
        texto: <p>«Representa la pieza por su alzado, planta y perfil.» No basta con dibujar bien cada vista: cada una tiene <strong>su sitio</strong>, y las medidas tienen que casar entre ellas.</p>,
        dibujos: [
          <Diedro key="d" modelo={P1T} label="Alzado, planta y perfil de un escalón con rebaje" />,
          <Visor key="3d" modelo={P1T} label="Escalón con rebaje" h={340} />,
        ],
      }}
      verse={[
        {
          titulo: "Dónde va cada vista", eyebrow: "primer diedro",
          textos: [
            <p key="a">El <strong>alzado</strong> es la vista de frente. Se elige la que mejor enseña la forma. Las demás se colocan alrededor de él.</p>,
            <p key="b">La <strong>planta</strong> es lo que se ve desde arriba, y se dibuja <strong>debajo</strong> del alzado.</p>,
            <Fragment key="c">
              <p>El <strong>perfil izquierdo</strong> es lo que se ve desde la izquierda, y se dibuja <strong>a la derecha</strong>.</p>
              <Note>Cada vista cae al lado contrario de donde te pones.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedro modelo={P1T} label="Las tres vistas, una a una" ver={(["alzado", "planta", "perfil"] as const).slice(0, beat + 1)} />,
        },
        {
          titulo: "Cada medida está en dos vistas", eyebrow: "correspondencia",
          textos: [
            <p key="a">Los <strong>anchos</strong> son los mismos en alzado y planta: bajan en vertical.</p>,
            <p key="b">Las <strong>alturas</strong> son las mismas en alzado y perfil: pasan en horizontal.</p>,
            <Fragment key="c">
              <p>Los <strong>fondos</strong> están en planta y perfil. Se llevan girando en una recta a 45°.</p>
              <Note tone="red">En planta y en perfil, la parte de delante es la más alejada del alzado.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Diedro modelo={P1T} label="Líneas de correspondencia entre las vistas" nombres={false}
              anchos={beat === 0 ? [0, 25, 45, 70] : undefined} alturas={beat === 1 ? [0, 5, 15, 45] : undefined} fondos={beat === 2 ? [0, 20, 40] : undefined} />
          ),
        },
      ]}
      dibujar={{
        titulo: "Cómo se colocan",
        pasos: [
          <p key="1"><strong>1. Elige el alzado</strong>: la vista con más forma y menos líneas ocultas. Dibújalo.</p>,
          <p key="2"><strong>2. Baja los anchos</strong> y dibuja la planta debajo.</p>,
          <p key="3"><strong>3. Pasa las alturas</strong> a la derecha y los fondos por la recta a 45°. Sale el perfil.</p>,
          <p key="4"><strong>4. Repasa</strong>: cada arista de una vista tiene que aparecer en las otras, como línea o como punto.</p>,
        ],
        figura: (beat) => (
          <Diedro modelo={P1T} label="Las vistas, paso a paso" ver={beat === 0 ? ["alzado"] : beat === 1 ? ["alzado", "planta"] : ["alzado", "planta", "perfil"]}
            anchos={beat === 1 ? [0, 25, 45, 70] : undefined} alturas={beat === 2 ? [0, 5, 15, 45] : undefined} fondos={beat === 2 ? [0, 20, 40] : undefined} />
        ),
      }}
      lamina={{
        titulo: "Pon cada vista en su sitio",
        lead: "El alzado ya está. Coloca alrededor las otras cuatro vistas de la misma pieza, en primer diedro.",
        pista: "Pulsa una vista y después su sitio. Pulsa un sitio lleno para vaciarlo.",
        uso,
      }}
    />
  );
}
