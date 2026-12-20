"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { Grid, Label, LEVEL7, ModelCard, P, q } from "./dibujo";
import { P05_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 5. Disyunción de restricciones y lógica. */

const r = String.raw;

function EitherFigure({ beat }: { beat: number }) {
  const x0 = 70;
  const w = 360;
  const X = (v: number) => q(x0 + (v / 9) * w);
  const y = 70;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dureza permitida: menos de 2, o entre 3 y 6">
      <Label x={20} y={30} color={P.muted} size={12.5}>
        Dureza de la mezcla
      </Label>
      <line x1={x0} y1={y} x2={x0 + w + 10} y2={y} stroke={P.ink} strokeWidth={1.4} />
      <line x1={X(0)} y1={y} x2={X(2)} y2={y} stroke={P.green} strokeWidth={7} strokeLinecap="round" />
      <line x1={X(3)} y1={y} x2={X(6)} y2={y} stroke={P.blue} strokeWidth={7} strokeLinecap="round" />
      {[0, 2, 3, 6, 9].map((v) => (
        <g key={v}>
          <line x1={X(v)} y1={y - 5} x2={X(v)} y2={y + 5} stroke={P.ink} />
          <Label x={X(v)} y={y + 22} anchor="middle" size={12} color={P.muted}>
            {`${v}`}
          </Label>
        </g>
      ))}
      <Label x={X(1)} y={y - 14} anchor="middle" color={P.green} size={12}>
        y = 1
      </Label>
      <Label x={X(4.5)} y={y - 14} anchor="middle" color={P.blue} size={12}>
        y = 0
      </Label>
      <ModelCard
        x={20}
        y={118}
        w={440}
        upTo={beat >= 1 ? 3 : 1}
        lines={[
          { text: "Dos zonas que no se tocan: no es una región convexa.", color: P.muted },
          { text: "Σ (h_i − 3)·x_i ≥ −M·y;   Σ (h_i − 6)·x_i ≤ M·y", color: P.blue },
          { text: "Σ (h_i − 2)·x_i ≤ M·(1 − y)", color: P.green },
        ]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <Label x={24} y={250} color={P.purple}>
          Con y = 0 rigen las azules; la verde queda libre.
        </Label>
        <Label x={24} y={274} color={P.purple}>
          Con y = 1, al revés.
        </Label>
      </g>
    </svg>
  );
}

function KofNFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al menos k de N restricciones deben cumplirse">
      <ModelCard
        x={16}
        y={14}
        w={448}
        title="Una binaria por restricción"
        lines={[
          { text: "Σ_j a_1j·x_j ≤ b_1 + M·(1 − y_1)", color: P.blue },
          { text: "…", color: P.muted },
          { text: "Σ_j a_Nj·x_j ≤ b_N + M·(1 − y_N)", color: P.blue },
        ]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard x={16} y={140} w={448} title="Cuántas se cumplen" lines={[{ text: "y_1 + y_2 + … + y_N ≥ k", color: P.orange }]} />
        <Label x={24} y={252} color={P.purple}>
          y_i = 1 obliga a cumplir la i;
        </Label>
        <Label x={24} y={276} color={P.purple}>
          y_i = 0 la deja libre (la M la anula).
        </Label>
      </g>
    </svg>
  );
}

function IfThenFigure({ beat }: { beat: number }) {
  const box = (x: number, y: number, w: number, text: string, color: string, show: boolean) => (
    <g opacity={show ? 1 : 0} style={{ transition: "opacity 400ms" }}>
      <rect x={x} y={y} width={w} height={44} rx={10} fill={P.paper} stroke={color} strokeWidth={1.6} />
      <Label x={x + w / 2} y={y + 27} anchor="middle" color={color}>
        {text}
      </Label>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condición, binaria que la detecta y consecuencia">
      {box(16, 20, 140, "x ≥ 10", P.blue, true)}
      {box(170, 20, 140, "δ₁ = 1", P.purple, beat >= 1)}
      {box(170, 110, 140, "δ₂ = 1", P.purple, beat >= 2)}
      {box(324, 110, 140, "y ≤ 5", P.green, beat >= 2)}
      <g opacity={beat >= 1 ? 1 : 0}>
        <line x1={156} y1={42} x2={170} y2={42} stroke={P.ink} strokeWidth={1.6} />
      </g>
      <g opacity={beat >= 2 ? 1 : 0}>
        <line x1={240} y1={64} x2={240} y2={110} stroke={P.ink} strokeWidth={1.6} />
        <Label x={250} y={92} size={12} color={P.muted}>
          δ₁ ≤ δ₂
        </Label>
        <line x1={310} y1={132} x2={324} y2={132} stroke={P.ink} strokeWidth={1.6} />
      </g>
      <ModelCard
        x={16}
        y={176}
        w={448}
        upTo={beat >= 2 ? 3 : beat >= 1 ? 1 : 0}
        lines={[
          { text: "x ≤ 9 + M·δ₁;   x ≥ 10·δ₁   (δ₁ = 1 ⇔ x ≥ 10)", color: P.blue },
          { text: "y ≤ 5 + M·(1 − δ₂)", color: P.green },
          { text: "δ₁ ≤ δ₂", color: P.purple },
        ]}
      />
    </svg>
  );
}

function LogicFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Relaciones lógicas entre binarias y su restricción lineal">
      <Grid
        x={16}
        y={14}
        cw={148}
        ch={32}
        rows={["Si A, entonces B", "A o B (o los dos)", "A o B, solo uno", "Si A, no B"]}
        cols={["Restricción", "Prohíbe"]}
        cells={[
          ["a ≤ b", "a = 1, b = 0"],
          ["a + b ≥ 1", "a = b = 0"],
          ["a + b = 1", "a = b"],
          ["a + b ≤ 1", "a = b = 1"],
        ]}
        highlight={beat >= 1 ? [[2, 0]] : [[0, 0]]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <Label x={24} y={210} color={P.purple}>
          «Para fabricar sillas (s), nada de armarios (a)
        </Label>
        <Label x={24} y={232} color={P.purple}>
          ni de mesas (m)»:  s ≤ 1 − a;   s ≤ 1 − m
        </Label>
      </g>
      <Label x={24} y={280} color={P.muted} size={12.5}>
        Se comprueba probando las cuatro combinaciones de a y b.
      </Label>
    </svg>
  );
}

function SequenceFigure({ beat }: { beat: number }) {
  const bar = (x: number, y: number, w: number, label: string, color: string) => (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={4} fill={color} stroke={P.ink} strokeWidth={1} />
      <Label x={x + w / 2} y={y + 18} anchor="middle" size={12.5}>
        {label}
      </Label>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos órdenes posibles de dos trabajos en una máquina">
      <Label x={20} y={36} color={P.muted} size={12}>
        y_ij = 0: i antes que j
      </Label>
      {bar(40, 46, 120, "i", "#cfe3f7")}
      {bar(160, 46, 90, "j", "#fde7c7")}
      <g opacity={beat >= 1 ? 1 : 0.25} style={{ transition: "opacity 400ms" }}>
        <Label x={20} y={110} color={P.muted} size={12}>
          y_ij = 1: j antes que i
        </Label>
        {bar(40, 120, 90, "j", "#fde7c7")}
        {bar(130, 120, 120, "i", "#cfe3f7")}
      </g>
      <line x1={40} y1={160} x2={440} y2={160} stroke={P.ink} strokeWidth={1.2} />
      <Label x={444} y={164} size={12}>
        t
      </Label>
      <ModelCard
        x={16}
        y={176}
        w={448}
        upTo={beat >= 1 ? 3 : 1}
        lines={[
          { text: "x_i + p_i ≤ x_j + M·y_ij", color: P.blue },
          { text: "x_j + p_j ≤ x_i + M·(1 − y_ij)", color: P.green },
          { text: "x_i + p_i − d_i ≤ M·r_i    (r_i = 1 si llega tarde)", color: P.orange },
        ]}
      />
    </svg>
  );
}

export default function P05Disyuncion() {
  const pages: NotebookPage[] = [
    { title: "O una o la otra", beats: 2, tutor: { doubts: P05_DOUBTS[0] } },
    { title: "Al menos k de N", beats: 2, tutor: { doubts: P05_DOUBTS[1] } },
    { title: "Si… entonces…", beats: 3, tutor: { doubts: P05_DOUBTS[2] } },
    { title: "Lógica entre binarias", beats: 2, tutor: { doubts: P05_DOUBTS[3] } },
    { title: "Secuenciar en una máquina", beats: 2, tutor: { doubts: P05_DOUBTS[4] } },
    { title: "Cómo se calcula: una disyunción", tutor: { doubts: P05_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp7-05" title="Disyunción de restricciones y lógica" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; activar una restricción u otra">O una o la otra</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      «La dureza debe estar entre 3 y 6, o bien ser menor que 2» deja dos zonas separadas. Un modelo lineal solo describe zonas convexas, así que una
                      binaria y elige cuál rige.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      A cada grupo se le suma M multiplicada por y o por 1 − y. Cuando ese término vale M, la restricción se cumple siempre: es como si no estuviera.
                    </p>
                    <Formula tex={r`f(x) \le b_1 + M\,y;\qquad g(x) \le b_2 + M\,(1 - y)`} />
                    <Note tone="blue">Con restricciones ≥ el término se resta: <M tex={r`f(x) \ge b_1 - M\,y`} />.</Note>
                  </Reveal>
                </div>
                <div>
                  <EitherFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar cuántas se cumplen">Al menos k de N</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con N restricciones de las que basta con cumplir k, se pone una binaria por restricción: <M tex={r`y_i = 1`} /> la obliga y{" "}
                      <M tex={r`y_i = 0`} /> la anula con M.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una restricción más cuenta las que se exigen: <M tex={r`\sum y_i \ge k`} />. Con = k se exigen exactamente k (las demás pueden cumplirse o no).
                    </p>
                    <Note tone="purple">La disyunción «una u otra» es el caso N = 2, k = 1, con <M tex={r`y_2 = 1 - y_1`} />.</Note>
                  </Reveal>
                </div>
                <div>
                  <KofNFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una condición y su consecuencia">Si… entonces…</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      «Si de A se fabrican 10 o más palés, de B no se fabrican más de 5.» La condición y la consecuencia son restricciones sobre variables distintas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una binaria <M tex={r`\delta_1`} /> detecta la condición en los dos sentidos: con x entera, <M tex={r`x \ge 10`} /> obliga a{" "}
                      <M tex={r`\delta_1 = 1`} /> y <M tex={r`x \le 9`} /> a <M tex={r`\delta_1 = 0`} />.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Otra, <M tex={r`\delta_2`} />, activa la consecuencia. La implicación entre las dos es <M tex={r`\delta_1 \le \delta_2`} />.
                    </p>
                    <Note tone="blue">
                      Más corto, sin <M tex={r`\delta_2`} />: <M tex={r`y \le 5 + M\,(1 - \delta_1)`} />. Pero la condición siempre necesita sus dos restricciones.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <IfThenFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; frases lógicas como restricciones">Lógica entre binarias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cuando las binarias ya existen (se fabrica o no cada producto), las frases del enunciado se escriben con sumas y desigualdades entre ellas, sin
                      variables nuevas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      «O exclusivo» (uno de los dos, pero no ambos) es <M tex={r`a + b = 1`} />. Si solo debe cumplirse cuando otra binaria c vale 1, se relaja:{" "}
                      <M tex={r`a + b \ge c`} /> y <M tex={r`a + b \le 2 - c`} />.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <LogicFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar; que dos trabajos no se solapen">Secuenciar en una máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <M tex={r`x_i`} /> el instante en que empieza el trabajo i y <M tex={r`p_i`} /> su duración, en una máquina dos trabajos no pueden ir a la
                      vez: o i acaba antes de que empiece j, o al revés. Es una disyunción por cada pareja.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con la fecha de entrega <M tex={r`d_i`} />, una binaria <M tex={r`r_i`} /> se ve obligada a valer 1 si el trabajo acaba tarde. Minimizar{" "}
                      <M tex={r`\sum r_i`} /> da la secuencia con menos retrasos.
                    </p>
                    <Note tone="purple">Basta una binaria por pareja i &lt; j: la misma decide los dos órdenes.</Note>
                  </Reveal>
                </div>
                <div>
                  <SequenceFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una disyunción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: una condición con «o», «si… entonces…» o «al menos k». Se piden las restricciones.</p>
                <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-05-calculo"
                steps={[
                  { tex: r`f(x) \le b_1;\quad g(x) \le b_2`, reason: "Se escribe cada alternativa como una restricción normal." },
                  { tex: r`f(x) \le b_1 + M\,y`, reason: "Se le suma M por la binaria que la anula (o se resta, si es ≥)." },
                  { tex: r`g(x) \le b_2 + M\,(1 - y)`, reason: "La otra se anula con 1 − y: siempre rige una de las dos." },
                  { tex: r`\sum_i y_i \ge k`, reason: "Con más de dos, una binaria por restricción y una suma que cuenta cuántas rigen." },
                  { tex: r`\delta_1 \le \delta_2`, reason: "Si hay «si… entonces…», una binaria detecta la condición y la implicación se escribe entre binarias." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
