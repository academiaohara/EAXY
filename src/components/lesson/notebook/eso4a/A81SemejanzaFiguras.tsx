"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GeoBoard, Label, Poly, Seg } from "./semejanza-dibujo";
import { checkRectanguloSemejante } from "./semejanza";

export { checkRectanguloSemejante };

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 5, h: 4, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: half(num(s.w, INITIAL.w, 0.5, 11)), h: half(num(s.h, INITIAL.h, 0.5, 11)), checked: s.checked === true };
};

// Casa de 3 de ancho y 3,5 de alto y su copia con razón 2.
const HOUSE: [number, number][] = [
  [1, 1],
  [4, 1],
  [4, 3],
  [2.5, 4.5],
  [1, 3],
];
const scaleFrom = (o: [number, number], k: number, pts: [number, number][], to: [number, number]) =>
  pts.map(([x, y]) => [to[0] + k * (x - o[0]), to[1] + k * (y - o[1])] as [number, number]);
const HOUSE2 = scaleFrom([1, 1], 2, HOUSE, [7, 1]);

/** Barra de altura `h` casillas con su nombre debajo y su medida encima. */
function Bar({ b, x, h, color, name, value }: { b: Parameters<typeof Poly>[0]["b"]; x: number; h: number; color: string; name: string; value: string }) {
  return (
    <g>
      <Poly b={b} pts={[[x, 1], [x + 1.4, 1], [x + 1.4, 1 + h], [x, 1 + h]]} color={color} />
      <Label b={b} at={[x + 0.7, 1]} dy={18} text={name} color={color} size={13} />
      <Label b={b} at={[x + 0.7, 1 + h]} dy={-7} text={value} color={color} size={13} bold />
    </g>
  );
}

export default function A81SemejanzaFiguras() {
  const [state, setState] = useNotebookState("n4a-81", INITIAL, validate);
  const result = state.checked ? checkRectanguloSemejante(state.w, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Misma forma, distinto tamaño",
      beats: 3,
      tutor: {
        say: ["Dos figuras son semejantes si una es la otra ampliada o reducida: mismos ángulos y lados proporcionales."],
        doubts: [{ id: "razon", label: "¿Qué es la razón de semejanza?", message: "El número k por el que se multiplican todas las longitudes: lado de la copia entre lado del original." }],
      },
    },
    {
      title: "¿Son semejantes?",
      beats: 3,
      tutor: {
        say: ["No basta con que se parezcan: todos los lados tienen que multiplicarse por el mismo número."],
        doubts: [{ id: "cuadrados", label: "¿Dos cuadrados son siempre semejantes?", message: "Sí: sus ángulos son rectos y sus lados, todos iguales, así que la razón es la misma para todos." }],
      },
    },
    {
      title: "Una fotografía",
      beats: 3,
      tutor: {
        say: ["Una foto es una figura semejante a la realidad: la razón se saca de una medida que conozcas en los dos."],
        doubts: [{ id: "unidades", label: "¿En qué unidades trabajo?", message: "En las mismas en la foto y en la realidad: 1,76 m = 176 cm." }],
      },
    },
    {
      title: "Reto: un rectángulo semejante",
      done: solved,
      tutor: {
        say: ["Arrastra P hasta que el rectángulo sea semejante al de 2 × 3 y tenga perímetro 20."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "El modelo tiene perímetro 10. Si el perímetro se duplica, ¿por cuánto se multiplican los lados?" },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-81" title="Figuras semejantes" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · razón de semejanza">Misma forma, distinto tamaño</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Dos figuras son <strong>semejantes</strong> si tienen los mismos ángulos y sus lados son proporcionales.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>Todas las longitudes de la copia son las del original multiplicadas por el mismo número, la <strong>razón de semejanza</strong>:</p>
                    <Formula tex="k = \dfrac{6}{3} = \dfrac{4}{2} = 2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los ángulos no cambian. El perímetro se multiplica por k.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El área se multiplica por k²: cada casilla del original ocupa 2 × 2 = 4 casillas en la copia.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Casa y su copia ampliada con razón 2">
                    {(b) => (
                      <>
                        <Poly b={b} pts={HOUSE} color={C.curve} />
                        <Poly b={b} pts={HOUSE2} color={C.point} />
                        <Label b={b} at={[2.5, 1]} dy={18} text="3" color={C.curve} />
                        <Label b={b} at={[4, 2]} dx={8} dy={5} anchor="start" text="2" color={C.curve} />
                        {beat >= 0 && (
                          <>
                            <Label b={b} at={[10, 1]} dy={18} text="6" color={C.point} bold />
                            <Label b={b} at={[13, 3]} dx={8} dy={5} anchor="start" text="4" color={C.point} bold />
                          </>
                        )}
                        {beat >= 1 && (
                          <>
                            {[
                              [4, 1],
                              [13, 1],
                            ].map(([x, y]) => (
                              <path
                                key={x}
                                d={`M${b.px(x - 0.5)},${b.py(y)} v${-10} h10`}
                                fill="none"
                                stroke={C.tangent}
                                strokeWidth={1.6}
                                pointerEvents="none"
                              />
                            ))}
                            <Label b={b} at={[10, 8]} dy={-12} text="los ángulos no cambian" color={C.tangent} size={13} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            {/* Una casilla del original y las cuatro que ocupa en la copia */}
                            <rect x={b.px(1)} y={b.py(2)} width={20} height={20} fill={`${C.tangent}55`} pointerEvents="none" />
                            <rect x={b.px(7)} y={b.py(3)} width={40} height={40} fill={`${C.tangent}55`} stroke={C.tangent} pointerEvents="none" />
                            <Seg b={b} from={[8, 1]} to={[8, 3]} color={C.tangent} />
                            <Seg b={b} from={[7, 2]} to={[9, 2]} color={C.tangent} />
                          </>
                        )}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · comprobar la razón">¿Son semejantes?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Son semejantes un rectángulo de 4 × 6 y otro de 6 × 8?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se compara cada lado del grande con su correspondiente del pequeño:</p>
                    <Formula tex="\dfrac{6}{4} = 1{,}5 \qquad \dfrac{8}{6} \approx 1{,}33" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">Las razones no coinciden: no son semejantes, aunque los dos sean rectángulos.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con una esquina común, dos rectángulos son semejantes si la esquina opuesta cae en <strong>la misma diagonal</strong>. El de 6 × 9 sí lo es.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Rectángulos de 4 × 6 y 6 × 8 con una esquina común">
                    {(b) => (
                      <>
                        <Poly b={b} pts={[[1, 1], [5, 1], [5, 7], [1, 7]]} color={C.curve} />
                        <Poly b={b} pts={[[1, 1], [7, 1], [7, 9], [1, 9]]} color={INK.red} fill={false} />
                        <Label b={b} at={[3, 1]} dy={18} text="4" color={C.curve} />
                        <Label b={b} at={[1, 4]} dx={-8} dy={5} anchor="end" text="6" color={C.curve} />
                        <Label b={b} at={[7, 5]} dx={8} dy={5} anchor="start" text="8" color={INK.red} />
                        <Label b={b} at={[4, 9]} dy={17} text="6" color={INK.red} />
                        {beat >= 2 && (
                          <>
                            <Seg b={b} from={[1, 1]} to={[8, 11.5]} color={C.tangent} dashed width={2} />
                            <Poly b={b} pts={[[1, 1], [7, 1], [7, 10], [1, 10]]} color={C.tangent} fill={false} dashed />
                            <circle cx={b.px(7)} cy={b.py(10)} r={4} fill={C.tangent} pointerEvents="none" />
                            <circle cx={b.px(7)} cy={b.py(9)} r={4} fill={INK.red} pointerEvents="none" />
                            <Label b={b} at={[4, 10]} dy={-8} text="6 × 9" color={C.tangent} bold />
                          </>
                        )}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un problema">Una fotografía</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En una foto, Alberto mide 8 cm e Iván 7,5 cm. Alberto mide en realidad 1,76 m. ¿Y Iván?</p>
                  <Reveal at={0} beat={beat}>
                    <p>La realidad es la foto ampliada. La razón sale de Alberto:</p>
                    <Formula tex="k = \dfrac{176\ \text{cm}}{8\ \text{cm}} = 22" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Iván se multiplica por la misma razón:</p>
                    <Formula tex="7{,}5 \cdot 22 = 165\ \text{cm} = 1{,}65\ \text{m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Sin la razón: 176 : 8 = x : 7,5 da lo mismo. Es una proporción.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Alturas en la foto y en la realidad">
                    {(b) => (
                      <>
                        <Label b={b} at={[3.2, 11]} text="En la foto" color={C.muted} bold />
                        <Bar b={b} x={1.2} h={8 * 0.9} color={C.curve} name="Alberto" value="8 cm" />
                        <Bar b={b} x={3.8} h={7.5 * 0.9} color={C.curve} name="Iván" value="7,5 cm" />
                        {beat >= 0 && <Label b={b} at={[10.5, 6]} text="× 22" color={C.point} size={20} bold />}
                        <Label b={b} at={[15.7, 11]} text="En la realidad" color={C.muted} bold />
                        <Bar b={b} x={13.6} h={176 * 0.045} color={C.point} name="Alberto" value="1,76 m" />
                        {beat >= 1 && <Bar b={b} x={16.2} h={165 * 0.045} color={C.tangent} name="Iván" value="1,65 m" />}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );

        const p: [number, number] = [8 + state.w, 1 + state.h];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un rectángulo semejante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P hasta tener un rectángulo <strong>semejante</strong> al azul, de 2 × 3, y con <strong>perímetro 20</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: rectángulo semejante al de 2 × 3" interactive>
                  {(b) => (
                    <>
                      <Poly b={b} pts={[[1, 1], [3, 1], [3, 4], [1, 4]]} color={C.curve} />
                      <Label b={b} at={[2, 1]} dy={18} text="2" color={C.curve} />
                      <Label b={b} at={[1, 2.5]} dx={-8} dy={5} anchor="end" text="3" color={C.curve} />
                      <Poly b={b} pts={[[8, 1], [p[0], 1], p, [8, p[1]]]} color={solved ? C.tangent : C.point} />
                      <Label b={b} at={p} dx={10} dy={-8} anchor="start" text="P" color={solved ? C.tangent : C.point} bold />
                      <DraggablePoint
                        x={b.px(p[0])}
                        y={b.py(p[1])}
                        label="Esquina P del rectángulo"
                        color={solved ? C.tangent : C.point}
                        step={10}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            w: half(Math.max(0.5, Math.min(11, b.unx(mx) - 8))),
                            h: half(Math.max(0.5, Math.min(11, b.uny(my) - 1))),
                            checked: false,
                          }))
                        }
                      />
                    </>
                  )}
                </GeoBoard>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
