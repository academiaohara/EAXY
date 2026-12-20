"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { Label, LEVEL7, ModelCard, P, q } from "./dibujo";
import { P04_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 4. Variables binarias. */

const r = String.raw;

/** Recta numérica de 0 a `max` en la hoja, con tramos marcados. */
function NumberLine({
  y,
  max,
  label,
  segments,
  points = [],
  marks,
}: {
  y: number;
  max: number;
  label: string;
  segments: { from: number; to: number; color: string }[];
  points?: { at: number; color: string }[];
  marks: { at: number; text: string }[];
}) {
  const x0 = 120;
  const w = 320;
  const X = (v: number) => q(x0 + (v / max) * w);
  return (
    <g>
      <Label x={20} y={y + 5} color={P.ink}>
        {label}
      </Label>
      <line x1={x0} y1={y} x2={x0 + w + 10} y2={y} stroke={P.ink} strokeWidth={1.4} />
      {segments.map((s, k) => (
        <line key={k} x1={X(s.from)} y1={y} x2={X(s.to)} y2={y} stroke={s.color} strokeWidth={6} strokeLinecap="round" />
      ))}
      {points.map((p, k) => (
        <circle key={k} cx={X(p.at)} cy={y} r={5.5} fill={p.color} />
      ))}
      {marks.map((m, k) => (
        <g key={k}>
          <line x1={X(m.at)} y1={y - 5} x2={X(m.at)} y2={y + 5} stroke={P.ink} strokeWidth={1.2} />
          <Label x={X(m.at)} y={y + 21} anchor="middle" color={P.muted} size={12}>
            {m.text}
          </Label>
        </g>
      ))}
    </g>
  );
}

function WatchFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valores que puede tomar x según la binaria y">
      <NumberLine y={50} max={10} label="y = 0" segments={[]} points={[{ at: 0, color: P.red }]} marks={[{ at: 0, text: "0" }, { at: 10, text: "M" }]} />
      <NumberLine
        y={110}
        max={10}
        label="y = 1"
        segments={[{ from: beat >= 2 ? 3 : 0, to: 10, color: P.green }]}
        marks={[{ at: 0, text: "0" }, ...(beat >= 2 ? [{ at: 3, text: "q" }] : []), { at: 10, text: "M" }]}
      />
      <ModelCard
        x={20}
        y={160}
        w={440}
        model
        lines={[
          { text: "min c·x + F·y    (coste fijo F si se produce)", color: P.orange, hidden: beat < 1 },
          { text: "x ≤ M·y          (si x > 0, entonces y = 1)", color: P.blue },
          { text: "q·y ≤ x ≤ M·y    (x = 0 o bien x ≥ q)", color: P.green, hidden: beat < 2 },
        ]}
      />
    </svg>
  );
}

function BigMFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una M demasiado pequeña quita soluciones; una enorme da problemas numéricos">
      <NumberLine
        y={60}
        max={10}
        label="valores posibles"
        segments={[{ from: 0, to: 8, color: P.blue }]}
        marks={[{ at: 0, text: "0" }, { at: 8, text: "máximo real" }]}
      />
      <NumberLine
        y={130}
        max={10}
        label="M = 5"
        segments={[{ from: 0, to: 5, color: P.red }]}
        marks={[{ at: 0, text: "0" }, { at: 5, text: "M" }]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <NumberLine
          y={200}
          max={10}
          label="M = 8"
          segments={[{ from: 0, to: 8, color: P.green }]}
          marks={[{ at: 0, text: "0" }, { at: 8, text: "M" }]}
        />
      </g>
      <Label x={20} y={262} color={P.red}>
        Con M = 5 se pierden los planes entre 5 y 8.
      </Label>
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <Label x={20} y={288} color={P.green}>
          La mejor M es la cota real: la capacidad, la demanda…
        </Label>
      </g>
    </svg>
  );
}

function AbsFigure({ beat }: { beat: number }) {
  const ox = 240;
  const oy = 230;
  const s = 26;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valor absoluto: la menor y que está por encima de x y de menos x">
      <line x1={60} y1={oy} x2={420} y2={oy} stroke={P.ink} strokeWidth={1.4} />
      <line x1={ox} y1={oy + 10} x2={ox} y2={40} stroke={P.ink} strokeWidth={1.4} />
      <Label x={426} y={oy + 4}>
        x
      </Label>
      <line x1={ox} y1={oy} x2={ox + 6.5 * s} y2={oy - 6.5 * s} stroke={P.blue} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={ox - 6.5 * s} y2={oy - 6.5 * s} stroke={P.green} strokeWidth={2.2} />
      <Label x={ox + 6.5 * s - 10} y={oy - 6.5 * s - 8} color={P.blue}>
        y ≥ x
      </Label>
      <Label x={ox - 6.5 * s - 16} y={oy - 6.5 * s - 8} color={P.green}>
        y ≥ −x
      </Label>
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <line x1={ox + 3 * s} y1={oy} x2={ox + 3 * s} y2={oy - 3 * s} stroke={P.orange} strokeWidth={1.4} strokeDasharray="5 4" />
        <circle cx={ox + 3 * s} cy={oy - 3 * s} r={5} fill={P.orange} />
        <Label x={ox + 3 * s + 10} y={oy - 3 * s + 16} color={P.orange}>
          min y → y = |x|
        </Label>
      </g>
      <Label x={24} y={290} color={P.muted} size={12.5}>
        y queda encima de las dos rectas; al minimizarla, se apoya en la más alta.
      </Label>
    </svg>
  );
}

function MinMaxFigure({ beat }: { beat: number }) {
  const vals = [5, 7, 4, 6];
  const u = 7;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de las cargas de cada máquina y la variable u por encima de todas">
      <line x1={50} y1={220} x2={300} y2={220} stroke={P.ink} strokeWidth={1.4} />
      {vals.map((v, k) => (
        <g key={k}>
          <rect x={70 + k * 56} y={220 - v * 24} width={36} height={v * 24} fill="#cfe3f7" stroke={P.blue} strokeWidth={1.2} />
          <Label x={88 + k * 56} y={238} anchor="middle" size={12}>
            {`x_${k + 1}`}
          </Label>
        </g>
      ))}
      <line x1={56} y1={220 - u * 24} x2={300} y2={220 - u * 24} stroke={P.orange} strokeWidth={2.2} strokeDasharray="6 4" />
      <Label x={306} y={220 - u * 24 + 4} color={P.orange}>
        u ≥ x_j
      </Label>
      <ModelCard
        x={20}
        y={250}
        w={440}
        upTo={beat >= 1 ? 2 : 1}
        lines={[
          { text: "min u;  u ≥ x_j  → u = máx x_j  (sin binarias)", color: P.orange },
          { text: "max u;  u ≤ x_j + M·(1 − y_j),  Σ y_j = 1", color: P.purple },
        ]}
      />
    </svg>
  );
}

function ProductFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Linealizar productos de variables y variables que toman unos valores sueltos">
      <ModelCard
        x={16}
        y={12}
        w={216}
        title="z = y₁·y₂ (binarias)"
        lines={[{ text: "z ≤ y₁;   z ≤ y₂;   z ≥ y₁ + y₂ − 1", color: P.blue }]}
      />
      <ModelCard
        x={248}
        y={12}
        w={216}
        title="z = y·x (y binaria, 0 ≤ x ≤ M)"
        lines={[{ text: "z ≤ M·y;   z ≤ x;   z ≥ x − M·(1 − y);   z ≥ 0", color: P.green }]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard
          x={16}
          y={164}
          w={448}
          title="x solo puede valer k₁, k₂, …, k_p"
          lines={[
            { text: "x = k₁·y₁ + k₂·y₂ + … + k_p·y_p", color: P.purple },
            { text: "y₁ + y₂ + … + y_p = 1   (con ≤ 1, también x = 0)", color: P.purple },
          ]}
        />
      </g>
    </svg>
  );
}

export default function P04Binarias() {
  const pages: NotebookPage[] = [
    { title: "Una binaria que vigila una cantidad", beats: 3, tutor: { doubts: P04_DOUBTS[0] } },
    { title: "Elegir la M", beats: 2, tutor: { doubts: P04_DOUBTS[1] } },
    { title: "Valor absoluto", beats: 2, tutor: { doubts: P04_DOUBTS[2] } },
    { title: "El mínimo del máximo", beats: 2, tutor: { doubts: P04_DOUBTS[3] } },
    { title: "Productos y valores sueltos", beats: 2, tutor: { doubts: P04_DOUBTS[4] } },
    { title: "Cómo se calcula: una condición con binarias", tutor: { doubts: P04_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp7-04" title="Variables binarias" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; encender y apagar una variable">Una binaria que vigila una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una variable binaria y vale 0 o 1. Con <M tex={r`x \le M\,y`} />, si y = 0 la cantidad x queda en 0; si y = 1 puede llegar hasta M. Así y
                      «sabe» si se produce algo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sirve para los <strong>costes fijos</strong>: el de preparar una máquina se paga entero si se produce algo, sea poco o mucho. El objetivo suma{" "}
                      <M tex={r`F\,y`} />, y al minimizar el solver pone y = 0 siempre que puede.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Y para un <strong>lote mínimo</strong>: o no se fabrica nada o se fabrican al menos q unidades. Basta con añadir <M tex={r`x \ge q\,y`} />.
                    </p>
                    <Note tone="blue">Si x es entera, «x &gt; 0» es lo mismo que «x ≥ 1»: para que y = 1 obligue a producir, se pone x ≥ y.</Note>
                  </Reveal>
                </div>
                <div>
                  <WatchFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una cota que no estorbe">Elegir la M</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      M representa «sin límite»: con y = 1 la restricción debe dejar pasar cualquier valor posible de x. Si es demasiado pequeña, quita soluciones
                      buenas sin avisar.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si es enorme, el solver trabaja con números muy distintos y se vuelve lento e impreciso. Lo correcto es la menor cota que se sepa que x nunca
                      pasa: la capacidad, la demanda total, el stock disponible.
                    </p>
                    <Formula tex={r`M = \min\{\text{capacidad},\ \text{demanda total}\}`} />
                  </Reveal>
                </div>
                <div>
                  <BigMFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; quitar las barras">Valor absoluto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Minimizar <M tex={r`|x|`} />, con x libre de signo, no es lineal. Se cambia por una variable y que esté por encima de x y de −x:
                    </p>
                    <Formula tex={r`\min\ y;\quad x \le y;\quad -x \le y`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al minimizar, y baja hasta la mayor de las dos, que es justo |x|. Otra forma: <M tex={r`x = x^+ - x^-`} /> con las dos no negativas, y se
                      minimiza <M tex={r`x^+ + x^-`} />.
                    </p>
                    <Note tone="purple">
                      Solo funciona si el valor absoluto se minimiza (o se resta al maximizar). Para maximizarlo hacen falta binarias.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <AbsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir la carga">El mínimo del máximo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Minimizar la carga de la máquina más cargada (o el instante en que acaba el último trabajo) es <M tex={r`\min \max_j x_j`} />. Se introduce u
                      por encima de todas y se minimiza: u acaba pegada a la mayor.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al revés, <M tex={r`\max \max_j x_j`} />, no basta con poner u por encima: el solver la subiría sin fin. Hay que obligar a u a quedarse por
                      debajo de una de ellas, elegida con una binaria.
                    </p>
                    <Note tone="blue">Regla: el min de un max (o el max de un min) es lineal; el max de un max y el min de un min necesitan binarias.</Note>
                  </Reveal>
                </div>
                <div>
                  <MinMaxFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar; sustituir lo que no es lineal">Productos y valores sueltos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El producto de dos binarias vale 1 solo si las dos valen 1: es una nueva binaria z con tres restricciones. El de una binaria por una continua
                      acotada vale 0 o la continua.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si una variable solo puede tomar unos valores concretos (tamaños de lote, potencias de máquinas), se usa una binaria por valor y se obliga a
                      elegir uno.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <ProductFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una condición con binarias</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: una condición del enunciado que no es lineal (coste fijo, lote mínimo, máximo, valor absoluto). Se piden las restricciones.</p>
                <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-04-calculo"
                steps={[
                  { tex: r`y = 1 \Leftrightarrow \text{se cumple la condición}`, reason: "Se define la binaria con su significado exacto, en una frase." },
                  { tex: r`x \le M\,y`, reason: "Se ata a la variable continua: si y = 0 la condición desaparece o fuerza x = 0." },
                  { tex: r`M \ge x_{\max}`, reason: "Se elige M con la menor cota segura de lo que puede valer la expresión." },
                  { tex: r`\min\ c\,x + F\,y`, reason: "Si la condición cuesta, la binaria entra en el objetivo con su coste." },
                  { tex: r`y = 0:\ x = 0;\quad y = 1:\ 0 \le x \le M`, reason: "Se comprueba dando a la binaria los dos valores." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
