"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { LinearModel, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { Grid, LEVEL7, ModelCard, P, q } from "./dibujo";
import { P03_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 3. Modelos clásicos. */

const r = String.raw;

function KnapsackFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Productos con peso, volumen y beneficio y el modelo de la mochila">
      <Grid
        x={20}
        y={14}
        cw={88}
        ch={28}
        rows={["Peso (kg)", "Volumen (m³)", "Beneficio"]}
        cols={["1", "2", "3", "4"]}
        cells={[
          ["w_1", "w_2", "w_3", "w_4"],
          ["v_1", "v_2", "v_3", "v_4"],
          ["b_1", "b_2", "b_3", "b_4"],
        ]}
      />
      <text x={24} y={148} fontSize={12} fill={P.muted}>
        Caben como mucho W kg y V m³.
      </text>
      <ModelCard
        x={20}
        y={162}
        w={440}
        upTo={beat >= 1 ? 5 : 1}
        model
        lines={[
          { text: "x_i = 1 si se carga el producto i; 0 si no", color: P.purple },
          { text: "max Σ b_i·x_i", color: P.orange },
          { text: "Σ w_i·x_i ≤ W   (peso)", color: P.blue },
          { text: "Σ v_i·x_i ≤ V   (volumen)", color: P.blue },
          { text: "x_i ∈ {0, 1}", color: P.green },
        ]}
      />
    </svg>
  );
}

function AssignFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Matriz de costes de asignar trabajadores a máquinas">
      <Grid
        x={40}
        y={14}
        cw={80}
        ch={30}
        rows={["Trab. 1", "Trab. 2", "Trab. 3"]}
        cols={["Máq. 1", "Máq. 2", "Máq. 3"]}
        cells={[
          ["c_11", "c_12", "c_13"],
          ["c_21", "c_22", "c_23"],
          ["c_31", "c_32", "c_33"],
        ]}
        highlight={beat >= 1 ? [[0, 1], [1, 2], [2, 0]] : []}
      />
      <ModelCard
        x={20}
        y={150}
        w={440}
        upTo={beat >= 1 ? 4 : 2}
        model
        lines={[
          { text: "x_ij = 1 si el trabajador i va a la máquina j", color: P.purple },
          { text: "min Σ_i Σ_j c_ij·x_ij", color: P.orange },
          { text: "Σ_j x_ij = 1 (cada trabajador, una máquina)", color: P.blue },
          { text: "Σ_i x_ij = 1 (cada máquina, un trabajador)", color: P.green },
        ]}
      />
    </svg>
  );
}

function TransportFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Costes de envío de dos fábricas a tres clientes con ofertas y demandas">
      <Grid
        x={30}
        y={14}
        cw={78}
        ch={30}
        rows={["Fábrica 1", "Fábrica 2", "Demanda"]}
        cols={["Cliente 1", "Cliente 2", "Cliente 3", "Oferta"]}
        cells={[
          ["14", "13", "11", "1 200"],
          ["13", "13", "12", "1 000"],
          ["1 000", "700", "500", ""],
        ]}
        highlight={beat >= 1 ? [[0, 3], [1, 3], [2, 0], [2, 1], [2, 2]] : []}
      />
      <ModelCard
        x={20}
        y={150}
        w={440}
        upTo={beat >= 1 ? 4 : 2}
        model
        lines={[
          { text: "x_ij = cajas de la fábrica i al cliente j", color: P.purple },
          { text: "min Σ_i Σ_j c_ij·x_ij", color: P.orange },
          { text: "Σ_j x_ij ≤ a_i (lo que tiene cada fábrica)", color: P.blue },
          { text: "Σ_i x_ij ≥ d_j (lo que pide cada cliente)", color: P.green },
        ]}
      />
    </svg>
  );
}

function CoverFigure({ beat }: { beat: number }) {
  const people = ["P1", "P2", "P3", "P4"];
  const topics = ["A", "B", "C"];
  const knows: [number, number][] = [
    [0, 0],
    [0, 1],
    [1, 1],
    [2, 2],
    [3, 0],
    [3, 2],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Personas expertas en materias: cubrir o no repetir materias">
      {people.map((p, i) => (
        <g key={p}>
          <circle cx={70} cy={40 + i * 50} r={17} fill={P.paper} stroke={P.purple} strokeWidth={1.8} />
          <text x={70} y={45 + i * 50} textAnchor="middle" fontSize={13} fill={P.purple}>
            {p}
          </text>
        </g>
      ))}
      {topics.map((t, j) => (
        <g key={t}>
          <rect x={232} y={36 + j * 66} width={40} height={32} rx={8} fill={P.card} stroke={P.blue} strokeWidth={1.6} />
          <text x={252} y={57 + j * 66} textAnchor="middle" fontSize={13} fill={P.blue}>
            {t}
          </text>
        </g>
      ))}
      {knows.map(([i, j]) => (
        <line key={`${i}${j}`} x1={87} y1={40 + i * 50} x2={232} y2={q(52 + j * 66)} stroke={P.muted} strokeWidth={1.3} />
      ))}
      <ModelCard
        x={290}
        y={22}
        w={186}
        model
        title="Cobertura"
        lines={[
          { text: "min Σ x_j", color: P.orange },
          { text: "Σ_{j sabe A} x_j ≥ 1", color: P.blue },
        ]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard
          x={290}
          y={140}
          w={186}
          model
          title="Empaquetamiento"
          lines={[
            { text: "max Σ x_j", color: P.orange },
            { text: "Σ_{j sabe A} x_j ≤ 1", color: P.green },
          ]}
        />
      </g>
      <text x={30} y={252} fontSize={12.5} fill={P.muted}>
        <tspan x={30} dy={0}>Una restricción por materia: suma las personas</tspan>
        <tspan x={30} dy={18}>que la dominan.</tspan>
      </text>
    </svg>
  );
}

function BinFigure({ beat }: { beat: number }) {
  const bars = [
    [3, 3, 2],
    [4, 3],
    [2, 2, 2, 1],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloques de longitud L de los que se cortan piezas">
      {bars.map((pieces, j) => {
        let x0 = 40;
        return (
          <g key={j} opacity={j < 2 || beat >= 1 ? 1 : 0.25} style={{ transition: "opacity 400ms" }}>
            <text x={30} y={44 + j * 46} fontSize={12.5} textAnchor="end" fill={P.ink}>
              {`${j + 1}`}
            </text>
            <rect x={40} y={26 + j * 46} width={320} height={26} rx={3} fill="#f3f1ea" stroke={P.muted} strokeWidth={1.2} />
            {pieces.map((len, k) => {
              const w = len * 40;
              const g = (
                <rect key={k} x={x0} y={26 + j * 46} width={w} height={26} rx={3} fill={["#cfe3f7", "#fde7c7", "#dcefd9", "#eadcf3"][len - 1]} stroke={P.ink} strokeWidth={1} />
              );
              x0 += w;
              return g;
            })}
          </g>
        );
      })}
      <text x={370} y={44} fontSize={12} fill={P.muted}>
        L
      </text>
      <ModelCard
        x={20}
        y={168}
        w={440}
        upTo={beat >= 1 ? 5 : 4}
        model
        lines={[
          { text: "y_j = 1 si se usa el bloque j;  x_ij = piezas i del bloque j", color: P.purple },
          { text: "min Σ y_j", color: P.orange },
          { text: "Σ_j x_ij = d_i  (piezas pedidas)", color: P.orange },
          { text: "Σ_i l_i·x_ij ≤ L·y_j  (no se pasa del largo)", color: P.blue },
          { text: "y_{j+1} ≤ y_j  (se usan por orden)", color: P.green },
        ]}
      />
    </svg>
  );
}

export default function P03Clasicos() {
  const pages: NotebookPage[] = [
    { title: "La mochila", beats: 2, tutor: { doubts: P03_DOUBTS[0] } },
    { title: "Asignación", beats: 2, tutor: { doubts: P03_DOUBTS[1] } },
    { title: "Transporte", beats: 2, tutor: { doubts: P03_DOUBTS[2] } },
    { title: "Cobertura y empaquetamiento", beats: 2, tutor: { doubts: P03_DOUBTS[3] } },
    { title: "Cortar piezas de bloques", beats: 2, tutor: { doubts: P03_DOUBTS[4] } },
    { title: "Cómo se calcula: reconocer el modelo", tutor: { doubts: P03_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp7-03" title="Modelos clásicos" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; elegir qué cargar">La mochila</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Hay objetos con un beneficio y un consumo (peso, volumen) y una capacidad limitada. Se elige qué objetos llevar: una variable binaria por objeto.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con dos capacidades (peso y volumen) es la mochila multidimensional: una restricción por recurso.</p>
                    <Note tone="blue">
                      Si de cada objeto se pueden llevar varias unidades, <M tex={r`x_i`} /> es entera y no binaria. Si hay varios vehículos, se añade un índice para
                      el vehículo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <KnapsackFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; emparejar uno con uno">Asignación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      n trabajadores y n máquinas, con el coste de cada pareja. Cada trabajador va a una máquina y cada máquina recibe a uno: una binaria por casilla
                      de la matriz.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos familias de restricciones: cada fila suma 1 y cada columna suma 1. Una solución marca una casilla por fila y por columna.</p>
                    <Note tone="purple">
                      Si hay más candidatos que puestos (6 nadadores para 4 estilos), la de los candidatos pasa a ser <M tex={r`\le 1`} />: alguno se queda fuera.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <AssignFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; de los orígenes a los destinos">Transporte</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Unos orígenes con oferta, unos destinos con demanda y un coste por unidad enviada en cada ruta. La variable es la cantidad que va por cada ruta.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada fila no puede repartir más de lo que tiene su origen y cada columna debe recibir al menos lo que pide su destino. Aquí sobran 1 200 + 1 000 −
                      2 200 = 0 cajas: oferta y demanda cuadran y las restricciones se cumplirán con igualdad.
                    </p>
                    <LinearModel
                      sense="min"
                      objective={r`\sum_i \sum_j c_{ij}\,x_{ij}`}
                      constraints={[
                        { tex: r`\sum_j x_{ij} \le a_i`, forall: "i" },
                        { tex: r`\sum_i x_{ij} \ge d_j`, forall: "j" },
                        { tex: r`x_{ij} \ge 0`, forall: "i, j" },
                      ]}
                    />
                    <p className="nb-caption">Si son cajas, las variables son además enteras.</p>
                  </Reveal>
                </div>
                <div>
                  <TransportFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; cubrir o no repetir">Cobertura y empaquetamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Cobertura</strong>: elegir el menor número de personas (o centros, o turnos) de modo que cada materia quede cubierta al menos una vez.
                      Es un problema de minimizar con restricciones ≥ 1.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Empaquetamiento</strong>: elegir el mayor número posible sin que dos coincidan en una materia. Es de maximizar con restricciones ≤ 1, y no
                      obliga a cubrir todas.
                    </p>
                    <Note tone="blue">Las dos usan la misma tabla: en cada restricción entran las personas que saben esa materia.</Note>
                  </Reveal>
                </div>
                <div>
                  <CoverFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar; usar el menor número de bloques">Cortar piezas de bloques</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      De bloques de largo L se cortan piezas de largos <M tex={r`l_i`} /> con una demanda <M tex={r`d_i`} />. Se quiere usar los menos bloques
                      posibles (<em>bin packing</em>). Una binaria dice si se usa cada bloque y una entera cuántas piezas de cada tipo salen de él.
                    </p>
                    <p>
                      La restricción del largo lleva <M tex={r`L\,y_j`} /> a la derecha: si el bloque no se usa, no se puede cortar nada de él.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Hay muchas soluciones iguales que solo cambian el número de los bloques. Con <M tex={r`y_{j+1} \le y_j`} /> se usan por orden y el solver va más
                      rápido.
                    </p>
                    <Note tone="purple">Con patrones de corte fijados de antemano, la variable es cuántas veces se usa cada patrón y se cuentan las piezas que salen.</Note>
                  </Reveal>
                </div>
                <div>
                  <BinFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: reconocer el modelo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: un enunciado que encaja en un modelo conocido. Se pide escribirlo.</p>
                <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-03-calculo"
                steps={[
                  { tex: r`x_i \in \{0,1\}`, reason: "¿Se elige o no cada objeto? Mochila, cobertura o empaquetamiento." },
                  { tex: r`\sum_j x_{ij} = 1,\ \sum_i x_{ij} = 1`, reason: "¿Se emparejan dos conjuntos uno a uno? Asignación." },
                  { tex: r`\sum_j x_{ij} \le a_i,\ \sum_i x_{ij} \ge d_j`, reason: "¿Se reparte una cantidad de unos orígenes a unos destinos? Transporte." },
                  { tex: r`\sum_i l_i\,x_{ij} \le L\,y_j`, reason: "¿Se llenan recipientes o bloques usando los menos posibles? Bin packing." },
                  { tex: r`x_{ij} \ge 0`, reason: "Al final se añaden los cambios del enunciado (costes que dependen de la cantidad, condiciones lógicas) con las técnicas de las lecciones siguientes." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
