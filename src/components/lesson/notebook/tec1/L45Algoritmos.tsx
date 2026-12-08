"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 1. Algoritmos.
 *  Lección de explicación: no lleva reto; la práctica con programas empieza en la lección siguiente. */

const TOAST = ["sacar el pan", "meterlo en la tostadora", "bajar la palanca", "esperar a que salte", "untar la mantequilla"];
const SWAPPED = [0, 4, 1, 2, 3];

export default function L45Algoritmos() {
  const pages: NotebookPage[] = [
    {
      title: "Pensar como un ordenador",
      beats: 3,
      tutor: {
        say: ["El pensamiento computacional es una forma de resolver problemas que también sirve sin ordenador."],
        doubts: [{ id: "abstraer", label: "¿Qué es abstraer?", message: "Quedarse con lo que importa. Para ir al instituto importan las calles y los giros, no el color de las casas." }],
      },
    },
    {
      title: "Ordenado, preciso y finito",
      beats: 3,
      tutor: {
        say: ["Un algoritmo es una secuencia de pasos que cualquiera, persona o máquina, puede seguir sin dudar."],
        doubts: [{ id: "receta", label: "¿Una receta es un algoritmo?", message: "Si da cantidades y tiempos exactos y los pasos en orden, sí. «Un poco de sal» no es preciso." }],
      },
    },
    {
      title: "El orden cambia el resultado",
      beats: 2,
      tutor: {
        say: ["Los mismos pasos en otro orden pueden dar un resultado distinto."],
        doubts: [{ id: "siempre", label: "¿Siempre importa el orden?", message: "No siempre: ponerse el calcetín izquierdo o el derecho primero da igual. Pero hay que comprobarlo, no suponerlo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-45" title="Algoritmos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · descomponer, buscar patrones, abstraer">Pensar como un ordenador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Descomponer: partir un problema grande en partes pequeñas que se resuelven por separado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Buscar patrones y abstraer: ver qué pasos se repiten y quedarse solo con lo importante.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Diseñar el algoritmo: la lista de pasos que resuelve el problema, y comprobar que funciona.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las fases del pensamiento computacional">
                    <Card x={240} y={50} w={260} h={46} label="descomponer" sub="partes pequeñas" color={C.curve} />
                    {beat >= 1 && <Link x1={240} y1={74} x2={240} y2={112} />}
                    {beat >= 1 && <Card x={240} y={138} w={260} h={46} label="patrones y abstracción" sub="qué se repite, qué importa" color={C.secant} />}
                    {beat >= 2 && <Link x1={240} y1={162} x2={240} y2={200} />}
                    {beat >= 2 && <Card x={240} y={226} w={260} h={46} label="algoritmo" sub="pasos ordenados y comprobados" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres condiciones de un algoritmo">Ordenado, preciso y finito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ordenado: cada paso tiene su lugar, y se sabe cuál va después.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Preciso: no deja nada a la interpretación. «Echa 5 g de sal», no «echa un poco».</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Finito: termina después de un número de pasos.</p>
                    <Note tone="blue">Un ordenador no adivina: hace exactamente lo que dice el algoritmo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de pasos precisos y vagos">
                    <Card x={240} y={60} w={300} h={46} label="ordenado" sub="1. abrir · 2. entrar · 3. cerrar" color={C.curve} />
                    {beat >= 1 && <Card x={160} y={150} w={140} h={46} label="«echa 5 g»" sub="preciso" color={C.tangent} />}
                    {beat >= 1 && <Card x={320} y={150} w={140} h={46} label="«echa un poco»" sub="vago" color={C.derivative} />}
                    {beat >= 2 && <Card x={240} y={240} w={300} h={46} label="finito" sub="acaba tras un número de pasos" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · mismos pasos, otro orden">El orden cambia el resultado</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>El algoritmo de una tostada tiene cinco pasos en un orden concreto.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Si «untar la mantequilla» pasa al segundo lugar, se unta el pan frío y luego se tuesta: la mantequilla se quema en la tostadora.</p>
                  <Note tone="blue">Cambiar el orden es cambiar el algoritmo.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Algoritmo de la tostada en orden y con un paso cambiado de sitio">
                  {TOAST.map((t, k) => (
                    <g key={t}>
                      <rect x={20} y={40 + k * 50} width={200} height={36} rx={6} fill={`${C.tangent}18`} stroke={C.tangent} />
                      <text x={120} y={63 + k * 50} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {`${k + 1}. ${t}`}
                      </text>
                    </g>
                  ))}
                  {beat >= 1 &&
                    SWAPPED.map((i, k) => (
                      <g key={TOAST[i]}>
                        <rect x={260} y={40 + k * 50} width={200} height={36} rx={6} fill={i === 4 ? `${C.derivative}22` : `${C.muted}18`} stroke={i === 4 ? C.derivative : C.muted} />
                        <text x={360} y={63 + k * 50} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {`${k + 1}. ${TOAST[i]}`}
                        </text>
                      </g>
                    ))}
                  <text x={120} y={26} textAnchor="middle" fontSize={12} fill={C.tangent}>
                    en orden
                  </text>
                  {beat >= 1 && (
                    <text x={360} y={26} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      un paso fuera de sitio
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
