"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { PageHeading } from "../primitives";
import { Feedback } from "../derivadas-1bach/shared";
import type { NotebookDoubt } from "../tutor";
import type { HojaTeoria } from "../uni-alg/hojas";
import { Papel, type DatosPapel } from "./capas";
import { Dos } from "./figuras";
import type { UsoLamina } from "./lamina";

/**
 * Armazón de las lecciones de Expresión Gráfica: el problema, cómo se ve, cómo se dibuja, tu lámina y en papel. Cada lección
 * aporta la pieza, los textos y la definición de su lámina.
 */
export type HojaProblema = {
  titulo: string;
  texto: ReactNode;
  /** Dos dibujos, que se ponen lado a lado a todo el ancho. */
  dibujos: readonly ReactNode[];
};
export type HojaDibujar = { titulo: string; pasos: readonly ReactNode[]; figura: (beat: number) => ReactNode };
export type HojaTrabajo = { titulo: string; lead: ReactNode; pista: string; uso: UsoLamina };

export function LeccionLamina({ id, title, level, problema, verse = [], dibujar, lamina, papel, dudas }: {
  id: string;
  title: string;
  level: string;
  problema: HojaProblema;
  verse?: HojaTeoria[];
  dibujar?: HojaDibujar;
  lamina: HojaTrabajo;
  papel?: DatosPapel;
  /** Una lista por hoja, en orden. */
  dudas: readonly (readonly NotebookDoubt[])[];
}) {
  type Hoja = { page: Exclude<NotebookPage, string>; ver: (beat: number) => ReactNode };
  const columnas = (titulo: string, eyebrow: string, textos: readonly ReactNode[], figura: (beat: number) => ReactNode, beat: number) => (
    <>
      <PageHeading eyebrow={eyebrow}>{titulo}</PageHeading>
      <div className="nb-columns">
        <div>
          {textos.map((t, k) => (
            <Reveal key={k} at={k} beat={beat}>{t}</Reveal>
          ))}
        </div>
        <div>{figura(beat)}</div>
      </div>
    </>
  );
  const { uso } = lamina;
  const hojas: Hoja[] = [
    {
      page: { title: problema.titulo },
      ver: () => (
        <>
          <PageHeading eyebrow="El problema; como cae en el examen">{problema.titulo}</PageHeading>
          <div className="egr-ancho" style={{ marginBottom: "0.6em" }}>{problema.texto}</div>
          <Dos fila>{problema.dibujos}</Dos>
        </>
      ),
    },
    ...verse.map((h): Hoja => ({
      page: { title: h.titulo, beats: h.textos.length },
      ver: (beat) => columnas(h.titulo, `Cómo se ve; ${h.eyebrow}`, h.textos, h.figura, beat),
    })),
    ...(dibujar
      ? [{
          page: { title: dibujar.titulo, beats: dibujar.pasos.length },
          ver: (beat: number) => columnas(dibujar.titulo, "Cómo se dibuja; paso a paso", dibujar.pasos, dibujar.figura, beat),
        }]
      : []),
    {
      page: { title: lamina.titulo, done: uso.result?.ok === true },
      ver: () => (
        <>
          <PageHeading eyebrow="Tu lámina; dibuja y comprueba">{lamina.titulo}</PageHeading>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "1.4em", alignItems: "start", minHeight: "3.9em" }}>
            <div style={{ fontSize: "0.92em" }}>{typeof lamina.lead === "string" ? <p>{lamina.lead}</p> : lamina.lead}</div>
            <div style={{ fontSize: "0.86em" }}>{uso.result ? <Feedback result={uso.result} /> : <p className="nb-caption">{lamina.pista}</p>}</div>
          </div>
          <CheckButton onClick={uso.onCheck} />
          {uso.hoja}
        </>
      ),
    },
    ...(papel
      ? [{
          page: { title: papel.titulo },
          ver: () => (
            <>
              <PageHeading eyebrow="En papel; escuadra, cartabón y compás">{papel.titulo}</PageHeading>
              <Papel id={id} papel={papel} />
            </>
          ),
        }]
      : []),
  ];
  return (
    <Notebook lessonId={id} title={title} level={level} pages={hojas.map((h, k) => ({ ...h.page, tutor: { doubts: dudas[k] ?? [] } }))} onReset={uso.onReset}>
      {(page, beat) => hojas[page]!.ver(beat)}
    </Notebook>
  );
}
