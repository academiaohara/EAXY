"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";

/** Física 2.º Bachillerato · 6 El sonido · 4. Aplicaciones y contaminación acústica.
 *  Lección de explicación: no lleva reto. */

const SOURCES = [
  { t: "biblioteca", b: 35 },
  { t: "oficina", b: 60 },
  { t: "calle con tráfico", b: 80 },
  { t: "discoteca", b: 105 },
  { t: "avión al despegar", b: 130 },
];

export default function L31AplicacionesSonido() {
  const pages: NotebookPage[] = [
    {
      title: "Ecos y ultrasonidos",
      beats: 3,
      tutor: {
        say: ["Medir el tiempo que tarda un eco en volver sirve para medir distancias sin tocar nada."],
        doubts: [{ id: "murcielago", label: "¿Los murciélagos hacen lo mismo?", message: "Sí: emiten ultrasonidos y se orientan con los ecos. Los delfines también; es la ecolocalización." }],
      },
    },
    {
      title: "Contaminación acústica",
      beats: 3,
      tutor: {
        say: ["El ruido es sonido no deseado. A partir de cierto nivel y tiempo de exposición daña el oído y la salud."],
        doubts: [{ id: "auriculares", label: "¿Y los auriculares?", message: "A volumen alto superan con facilidad 90–100 dB justo junto al tímpano. La regla práctica: no más del 60 % del volumen ni más de 60 minutos seguidos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-31" title="Aplicaciones y contaminación acústica" level="Física; 2.º Bachillerato" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; d = v·t / 2">Ecos y ultrasonidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>sonar</strong> emite un pulso y mide el tiempo t hasta que vuelve el eco. El sonido recorre dos veces la distancia:</p>
                    <Formula tex="d = \dfrac{v\,t}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el agua, v ≈ 1500 m/s: un eco que tarda 0,2 s indica un fondo a 150 m.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La <strong>ecografía</strong> usa ultrasonidos de varios MHz: λ es de décimas de milímetro y permite ver detalles pequeños. Cada tejido refleja una parte distinta del pulso.</p>
                    <Note tone="blue">Los ultrasonidos no son radiación ionizante: por eso la ecografía se usa en el embarazo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barco que mide la profundidad con el eco de un pulso">
                    <rect x={0} y={90} width={480} height={190} fill={`${C.secant}14`} />
                    <line x1={0} y1={90} x2={480} y2={90} stroke={C.secant} strokeWidth={2} />
                    <path d="M170,70 L310,70 L290,96 L190,96 Z" fill="#fff" stroke={C.ink} strokeWidth={2} />
                    <rect x={222} y={50} width={36} height={20} fill="#fff" stroke={C.ink} strokeWidth={2} />
                    <path d="M0,280 Q120,268 240,280 T480,276 L480,320 L0,320 Z" fill={`${C.muted}55`} stroke={C.ink} />
                    <text x={60} y={306} fontSize={11} fill={C.ink}>fondo</text>
                    {beat >= 0 && <Arrow x1={226} y1={102} x2={226} y2={270} color={C.point} label="pulso" labelSide="left" width={2} />}
                    {beat >= 1 && <Arrow x1={254} y1={270} x2={254} y2={102} color={C.curve} label="eco" labelSide="right" width={2} dashed />}
                    {beat >= 1 && <text x={420} y={190} textAnchor="middle" fontSize={12} fill={C.ink}>d = 150 m</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; nivel y protección">Contaminación acústica</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La exposición continuada por encima de unos 85 dB daña de forma permanente las células del oído interno. Por encima de 120 dB, el sonido produce dolor.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Se protege actuando sobre la fuente (motores más silenciosos), el camino (pantallas, distancia, materiales absorbentes) y el receptor (protectores, menos tiempo de exposición).</p>
                </Reveal>
                <Reveal at={2} beat={beat}>
                  <p>Cada 3 dB más es el doble de intensidad: a 88 dB, el tiempo seguro es la mitad que a 85 dB.</p>
                  <Note tone="blue">La OMS recomienda no superar unos 53 dB de ruido de tráfico de día en el exterior de las viviendas.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles de ruido de fuentes cotidianas con la zona de riesgo">
                  {beat >= 0 && <rect x={170 + 85 * 2.2} y={30} width={480 - 170 - 85 * 2.2} height={250} fill={`${C.curve}18`} />}
                  {beat >= 0 && <line x1={170 + 85 * 2.2} y1={30} x2={170 + 85 * 2.2} y2={280} stroke={C.curve} strokeDasharray="4 3" />}
                  <text x={170 + 85 * 2.2 + 6} y={46} fontSize={11} fill={C.curve}>85 dB; riesgo</text>
                  {SOURCES.map((s, i) => (
                    <g key={s.t}>
                      <text x={160} y={84 + i * 44} textAnchor="end" fontSize={12} fill={C.ink}>{s.t}</text>
                      <rect x={170} y={70 + i * 44} width={Math.min(s.b, 135) * 2.2} height={20} rx={3} fill={s.b >= 85 ? C.curve : C.secant} opacity={0.8} />
                      <text x={170 + Math.min(s.b, 135) * 2.2 - 6} y={84 + i * 44} textAnchor="end" fontSize={11} fill="#fff">{`${s.b} dB`}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
