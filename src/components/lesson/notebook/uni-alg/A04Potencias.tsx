"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { Arco, ArrastrePolar, Circulo, Plano, Vector, conSub, principalK, type Cx } from "./plano";
import { A04_DOUBTS } from "./tema1-dudas";
import { LEVEL, R4, argumento, binomica, checkR4, cociente, piLabel, polar, potencia, producto } from "./tema1";

/** Álgebra Lineal · Tema 1 · 4. Producto, cociente y potencias en forma exponencial; fórmula de De Moivre. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: R4.k, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && Number.isInteger(s.k) && s.k > -12 && s.k <= 12 ? s.k : R4.k;
  return { k, checked: s.checked === true };
};

const PI = Math.PI;
const Z1: Cx = polar(1.2, PI / 6);
const Z2: Cx = polar(1.5, PI / 3);

function ProductoFigure({ beat }: { beat: number }) {
  const p = producto(Z1, Z2);
  return (
    <Plano label="Producto: los módulos se multiplican y los argumentos se suman" centro={[0.3, 0.9]} alto={2.6}>
      {(e) => (
        <>
          <Vector e={e} b={Z1} />
          <Rotulo e={e} x={Z1[0]} y={Z1[1]} dx={8} dy={6} color={CAL.f} anchor="start">{conSub("z₁ = 1,2_{π/6}")}</Rotulo>
          <Vector e={e} b={Z2} color={CAL.g} />
          <Rotulo e={e} x={Z2[0]} y={Z2[1]} dx={8} dy={-2} color={CAL.g} anchor="start">{conSub("z₂ = 1,5_{π/3}")}</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={p} color={CAL.ok} />
              <Arco e={e} desde={0} hasta={PI / 2} radio={34} color={CAL.ok} flecha />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={10} dy={4} color={CAL.ok} anchor="start">{conSub("z₁z₂ = 1,8_{π/2}")}</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

const ZC: Cx = [1, 1];

function InversoFigure({ beat }: { beat: number }) {
  const inv = cociente([1, 0], ZC);
  return (
    <Plano label="1/z tiene módulo inverso y el argumento cambiado de signo" alto={3.2}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          <Vector e={e} b={ZC} />
          <Arco e={e} desde={0} hasta={PI / 4} radio={30} flecha />
          <Rotulo e={e} x={1} y={1} dx={8} dy={-4} color={CAL.f} anchor="start">{conSub("z = √2_{π/4}")}</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={inv} color={CAL.p} />
              <Arco e={e} desde={0} hasta={-PI / 4} radio={30} color={CAL.p} flecha />
              <Rotulo e={e} x={inv[0]} y={inv[1]} dx={8} dy={14} color={CAL.p} anchor="start">{conSub("1/z = (1/√2)_{−π/4}")}</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

const ZP: Cx = polar(1.15, PI / 5);

function MoivreFigure({ beat }: { beat: number }) {
  const shown = beat >= 1 ? 6 : 3;
  const pts = Array.from({ length: shown }, (_, k) => potencia(ZP, k + 1));
  return (
    <Plano label="Potencias de z = 1,15 con ángulo π/5: cada una gira π/5 y crece un 15 %" centro={[-0.2, 0.6]} alto={4.2}>
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          {pts.map((p, k) => (
            <g key={k}>
              <Vector e={e} b={p} color={k === shown - 1 ? CAL.ok : CAL.f} width={1.6} />
              <Punto e={e} x={p[0]} y={p[1]} color={k === shown - 1 ? CAL.ok : CAL.f} r={3.5} />
              <Rotulo e={e} x={p[0]} y={p[1]} dx={p[0] >= 0 ? 8 : -8} dy={p[1] >= 0 ? -6 : 14} color={CAL.f} anchor={p[0] >= 0 ? "start" : "end"}>
                {k === 0 ? "z" : `z${["", "²", "³", "⁴", "⁵", "⁶"][k]}`}
              </Rotulo>
            </g>
          ))}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const t = (k * PI) / 12;
  const w = polar(1, t);
  const p = producto(R4.z, w);
  return (
    <Plano
      label="Reto: girar 3 + i un ángulo π/4 multiplicándolo por w"
      centro={[0.6, 1.2]}
      alto={5.2}
      interactive
      overlay={() => (
        <Lectura x={302} y={14} w={158} lines={[conSub(`w = 1_{${piLabel(principalK(k))}}`), `w(3 + i) = ${binomica(p)}`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Circulo e={e} r={1} />
          <Circulo e={e} r={Math.sqrt(10)} color={CAL.grid} width={1} />
          <Vector e={e} b={R4.z} color={CAL.muted} width={1.6} />
          <Rotulo e={e} x={3} y={1} dx={8} dy={14} color={CAL.muted} anchor="start">3 + i</Rotulo>
          {k !== 0 && <Arco e={e} desde={argumento(R4.z)} hasta={argumento(p)} radio={70} color={solved ? CAL.ok : CAL.p} flecha />}
          <Vector e={e} b={p} color={solved ? CAL.ok : CAL.f} />
          <Vector e={e} b={w} color={CAL.p} width={1.6} />
          <ArrastrePolar
            e={e}
            r={1}
            k={k}
            rMin={1}
            rMax={1}
            label={`Punto w en la circunferencia: ángulo ${piLabel(principalK(k))}`}
            color={solved ? CAL.ok : CAL.p}
            onChange={(_, nk) => onChange(nk)}
          />
        </>
      )}
    </Plano>
  );
}

export default function A04Potencias() {
  const [state, setState] = useNotebookState("alg1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Producto en forma exponencial", beats: 2, tutor: { doubts: A04_DOUBTS[0] } },
    { title: "Cociente e inverso", beats: 2, tutor: { doubts: A04_DOUBTS[1] } },
    { title: "Potencias: fórmula de De Moivre", beats: 2, tutor: { doubts: A04_DOUBTS[2] } },
    { title: "Cómo se calcula: una potencia con dos complejos", tutor: { doubts: A04_DOUBTS[3] } },
    { title: "Reto: girar un complejo", done: solved, tutor: { doubts: A04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-04" title="Producto, cociente y potencias" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar es girar y estirar">Producto en forma exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En forma exponencial el producto se hace con las reglas de las potencias:</p>
                    <Formula tex={String.raw`r_1 e^{i\theta_1} \cdot r_2 e^{i\theta_2} = r_1 r_2\, e^{i(\theta_1 + \theta_2)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>módulos se multiplican</strong> y los <strong>argumentos se suman</strong>: multiplicar por z₂ estira por |z₂| y gira su ángulo.</p>
                    <Note tone="blue">Multiplicar por i (módulo 1, ángulo π/2) gira π/2 sin estirar; por 2i, además, duplica la longitud.</Note>
                  </Reveal>
                </div>
                <div>
                  <ProductoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dividir es deshacer el giro">Cociente e inverso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al dividir, los módulos se dividen y los argumentos se restan:</p>
                    <Formula tex={String.raw`\frac{r_1 e^{i\theta_1}}{r_2 e^{i\theta_2}} = \frac{r_1}{r_2}\, e^{i(\theta_1 - \theta_2)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El inverso tiene el módulo inverso y el argumento cambiado de signo. Si el ángulo que sale se escapa de (−π; π], se le suma o resta 2π.</p>
                    <Formula tex={String.raw`\frac{1}{r e^{i\theta}} = \frac{1}{r}\, e^{-i\theta}`} />
                  </Reveal>
                </div>
                <div>
                  <InversoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; muchas veces el mismo giro">Potencias: fórmula de De Moivre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Multiplicar z por sí mismo n veces eleva el módulo a n y multiplica el ángulo por n:</p>
                    <Formula tex={String.raw`\left(r e^{i\theta}\right)^n = r^n e^{in\theta}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con r = 1 es la <strong>fórmula de De Moivre</strong>. Las potencias de un complejo de módulo mayor que 1 dibujan una espiral hacia fuera.</p>
                    <Formula tex={String.raw`(\cos\theta + i\operatorname{sen}\theta)^n = \cos n\theta + i\operatorname{sen} n\theta`} />
                  </Reveal>
                </div>
                <div>
                  <MoivreFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una potencia con dos complejos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con <M tex="z = 1 + i" /> y <M tex="w = 1 - \sqrt{3}\,i" />, se calcula <M tex="z^4 w^2" /> en exponencial y en binómica.</p>
                  <p className="nb-caption">En binómica habría que multiplicar seis paréntesis; en exponencial son dos potencias.</p>
                </div>
                <WorkedSteps
                  id="alg1-04-calculo"
                  steps={[
                    { tex: String.raw`z = \sqrt{2}\,e^{i\pi/4}; \quad w = 2\,e^{-i\pi/3}`, reason: "Pasamos los dos a exponencial: w está en el cuarto cuadrante." },
                    { tex: String.raw`z^4 = 4\,e^{i\pi}; \quad w^2 = 4\,e^{-2\pi i/3}`, reason: "Elevamos los módulos y multiplicamos los ángulos." },
                    { tex: String.raw`z^4 w^2 = 16\,e^{i\pi/3}`, reason: "Multiplicamos los módulos y sumamos los ángulos: π − 2π/3 = π/3." },
                    { tex: String.raw`16\left(\cos\frac{\pi}{3} + i\operatorname{sen}\frac{\pi}{3}\right) = 8 + 8\sqrt{3}\,i`, reason: "Volvemos a binómica con el coseno y el seno de π/3." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: girar un complejo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Elige w en la circunferencia de radio 1 para que <M tex="w\,(3 + i)" /> sea 3 + i girado π/4 en sentido antihorario.</p>
                <p className="nb-caption">Arrastra w por la circunferencia; salta de π/12 en π/12. Con el teclado, ← gira en sentido antihorario y → en el horario.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.k} solved={solved} onChange={(k) => setState({ k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
