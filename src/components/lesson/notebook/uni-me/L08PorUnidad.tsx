"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { C } from "../kit";
import { Wire } from "../fq3/circuito";
import { LEVEL } from "./dibujo";

/** Máquinas Eléctricas · Tema 1 · 8. Valores por unidad. */

/** Transformador en esquema unifilar: dos círculos que se cortan. */
function Tr({ x, y, vertical = false }: { x: number; y: number; vertical?: boolean }) {
  const dx = vertical ? 0 : 11;
  const dy = vertical ? 11 : 0;
  return (
    <g>
      <circle cx={x - dx} cy={y - dy} r={15} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
      <circle cx={x + dx} cy={y + dy} r={15} fill="none" stroke={C.point} strokeWidth={2} />
    </g>
  );
}

/** Esquema unifilar: red → T1 → línea → T2 ∥ T3 → barras de 6 kV. `zones` sombrea las tres zonas de tensión. */
function OneLine({ zones = false }: { zones?: boolean }) {
  const y = 150;
  return (
    <g>
      {zones && (
        <g>
          <rect x={20} y={60} width={110} height={170} fill={`${C.curve}12`} />
          <rect x={130} y={60} width={200} height={170} fill={`${C.secant}12`} />
          <rect x={330} y={60} width={130} height={170} fill={`${C.point}12`} />
          <text x={75} y={250} textAnchor="middle" fontSize={13} fill={C.curve}>U<tspan baselineShift="sub" fontSize={10}>b</tspan> = 66 kV</text>
          <text x={230} y={250} textAnchor="middle" fontSize={13} fill={C.secant}>U<tspan baselineShift="sub" fontSize={10}>b</tspan> = 20 kV</text>
          <text x={395} y={250} textAnchor="middle" fontSize={13} fill={C.point}>U<tspan baselineShift="sub" fontSize={10}>b</tspan> = 6 kV</text>
        </g>
      )}
      <circle cx={45} cy={y} r={18} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <path d={`M${33},${y} q6,-10 12,0 t12,0`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <text x={45} y={y - 28} textAnchor="middle" fontSize={12} fill={C.ink}>red</text>
      <Wire points={[[63, y], [104, y]]} />
      <Tr x={130} y={y} />
      <text x={130} y={y - 26} textAnchor="middle" fontSize={12} fill={C.ink}>T1</text>
      <Wire points={[[156, y], [300, y]]} />
      <text x={228} y={y - 10} textAnchor="middle" fontSize={12} fill={C.ink}>línea</text>
      <Wire points={[[300, y - 40], [300, y + 40]]} />
      <Wire points={[[300, y - 40], [314, y - 40]]} />
      <Wire points={[[300, y + 40], [314, y + 40]]} />
      <Tr x={330} y={y - 40} />
      <Tr x={330} y={y + 40} />
      <text x={330} y={y - 64} textAnchor="middle" fontSize={12} fill={C.ink}>T2</text>
      <text x={330} y={y + 72} textAnchor="middle" fontSize={12} fill={C.ink}>T3</text>
      <Wire points={[[356, y - 40], [370, y - 40]]} />
      <Wire points={[[356, y + 40], [370, y + 40]]} />
      <line x1={370} y1={y - 60} x2={370} y2={y + 60} stroke={C.ink} strokeWidth={5} />
      <text x={380} y={y + 4} fontSize={12} fill={C.ink}>barras 6 kV</text>
    </g>
  );
}

export default function L08PorUnidad() {
  const pages: NotebookPage[] = [
    { title: "Una base para todo el sistema", beats: 3 },
    { title: "Cambiar de base", beats: 2 },
    { title: "Cómo se calcula: cortocircuito por unidad" },
  ];

  return (
    <Notebook lessonId="me1-08" title="Valores por unidad" level={LEVEL} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · los transformadores desaparecen del cálculo">Una base para todo el sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con varios transformadores, cada tramo tiene su tensión. En lugar de reducir impedancias de un lado a otro, se expresa todo como fracción de unas magnitudes base.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se elige una potencia base S<sub>b</sub>, la misma para todo el sistema, y una tensión base en un tramo. Las demás tensiones base salen de las relaciones de transformación.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`Z_b = \frac{U_b^2}{S_b},\qquad I_b = \frac{S_b}{\sqrt3\,U_b},\qquad z = \frac{Z}{Z_b}`} />
                    <Note tone="blue">Con bases así elegidas, cada transformador es solo su impedancia en p.u.: la relación de transformación ya no aparece.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema unifilar con tres zonas de tensión base">
                    <OneLine zones={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada dato viene en su propia base">Cambiar de base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La ε<sub>cc</sub> de un transformador es su impedancia en p.u. en sus propios valores nominales. Para pasarla a la base del sistema:</p>
                    <Formula tex={String.raw`z_{nueva} = z_{vieja}\;\frac{S_{b,nueva}}{S_{b,vieja}}\left(\frac{U_{b,vieja}}{U_{b,nueva}}\right)^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La red se da por su potencia de cortocircuito S<sub>cc</sub>, y las líneas, en ohmios:</p>
                    <Formula tex={String.raw`x_{red} = \frac{S_b}{S_{cc}},\qquad z_{línea} = \frac{Z_{línea}}{Z_b}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema unifilar del ejemplo">
                    <OneLine zones />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
    <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: cortocircuito por unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia de cortocircuito de la red, transformadores con su tensión de cortocircuito y líneas en ohmios. Se pide la corriente de un cortocircuito en un punto.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-08-calculo"
                  steps={[
                    { tex: String.raw`S_b\ \text{común},\quad U_b = \text{tensión nominal de cada zona}`, reason: "Una sola potencia base y, en cada zona entre transformadores, su tensión nominal." },
                    { tex: String.raw`x_{red} = \frac{S_b}{S_{cc}},\quad x_{T} = \varepsilon_{cc}\,\frac{S_b}{S_n}`, reason: "La red por su potencia de cortocircuito; cada transformador, cambiado a la base común." },
                    { tex: String.raw`Z_b = \frac{U_b^2}{S_b},\quad x_{L} = \frac{X}{Z_b}`, reason: "Una línea en ohmios se pasa con la impedancia base de su zona." },
                    { tex: String.raw`x_{total} = \textstyle\sum x,\quad i_{cc} = \frac{1}{x_{total}}`, reason: "Se reduce el esquema hasta el punto de falta (serie y paralelo) con tensión de 1 p.u." },
                    { tex: String.raw`I_b = \frac{S_b}{\sqrt3\,U_b},\quad I_{cc} = i_{cc}\,I_b`, reason: "Se vuelve a amperios con la corriente base de la zona donde está la falta." },
                  ]}
                />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
