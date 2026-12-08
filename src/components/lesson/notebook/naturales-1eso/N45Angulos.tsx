"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, angleOf, Dot, polar, Protractor, Ray } from "./geo";

/** Reto: construir con el transportador el complementario de 26°. */
type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 120, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: Math.round(num(s.deg, 120, 0, 180) / 2) * 2, checked: s.checked === true };
};

export function checkComplement(deg: number) {
  if (deg === 64) return { ok: true, message: "Conseguido: 26° + 64° = 90°. Son complementarios." };
  if (deg === 154) return { ok: false, message: "154° es el suplementario de 26° (suman 180°). Te piden el complementario: suman 90°." };
  return { ok: false, message: `26° + ${deg}° = ${26 + deg}°. Los complementarios suman 90°.` };
}

export default function N45Angulos() {
  const [state, setState] = useNotebookState("n1e-45", INITIAL, validate);
  const result = state.checked ? checkComplement(state.deg) : null;

  const pages: NotebookPage[] = [
    {
      title: "Tipos de ángulos",
      beats: 3,
      tutor: {
        say: ["Un ángulo son dos semirrectas con el mismo origen, el vértice. Según lo abierto que esté, tiene un nombre."],
        doubts: [
          {
            id: "lados",
            label: "¿Importa lo largos que sean los lados?",
            message: "No: la amplitud depende de la abertura, no de la longitud de los lados.",
          },
        ],
      },
    },
    {
      title: "Complementarios y suplementarios",
      beats: 2,
      tutor: {
        say: ["Complementarios suman 90°; suplementarios, 180°."],
        doubts: [
          {
            id: "recordar",
            label: "¿Cómo los distingo?",
            message: "Complementarios completan un ángulo recto; suplementarios, un ángulo llano.",
          },
        ],
      },
    },
    {
      title: "Opuestos por el vértice",
      beats: 2,
      tutor: {
        say: ["Al cruzarse dos rectas se forman cuatro ángulos. Los opuestos por el vértice son iguales."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué son iguales?",
            message: "Los dos son suplementarios del mismo ángulo vecino.",
          },
        ],
      },
    },
    {
      title: "Reto: el complementario",
      done: result?.ok === true,
      tutor: {
        say: ["α mide 26°. Gira el lado del transportador para construir su complementario."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Complementarios: suman 90°. 90 − 26 = ?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-45"
      title="Ángulos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const kinds = [
            { d: 50, name: "agudo", rule: "menor que 90°" },
            { d: 90, name: "recto", rule: "90°" },
            { d: 130, name: "obtuso", rule: "entre 90° y 180°" },
            { d: 180, name: "llano", rule: "180°" },
          ];
          const shown = beat === 0 ? 1 : beat === 1 ? 2 : 4;
          return (
            <>
              <PageHeading eyebrow="Explicar · según la abertura">Tipos de ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Agudo:</strong> menor que un recto.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Recto:</strong> 90°, el de una esquina de folio.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Obtuso:</strong> entre 90° y 180°. <strong>Llano:</strong> 180°, los lados en línea.
                    </p>
                    <Note tone="green">El vértice es el origen común; los lados, las dos semirrectas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulos agudo, recto, obtuso y llano">
                    {kinds.slice(0, shown).map((k, i) => {
                      const vx = i % 2 === 0 ? 70 : 300,
                        vy = i < 2 ? 130 : 280;
                      return (
                        <g key={k.name}>
                          <Ray x={vx} y={vy} deg={0} len={120} />
                          <Ray x={vx} y={vy} deg={k.d} len={k.d === 180 ? 60 : 90} />
                          <AngleArc x={vx} y={vy} from={0} to={k.d} r={28} />
                          <text x={vx + (k.d === 180 ? 0 : 20)} y={vy + 22} fontSize={14} fontWeight={600} fill={C.ink}>
                            {k.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · completar">Complementarios y suplementarios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Complementarios:</strong> suman 90°.
                    </p>
                    <Formula tex="26^\circ + 64^\circ = 90^\circ" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Suplementarios:</strong> suman 180°.
                    </p>
                    <Formula tex="64^\circ + 116^\circ = 180^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulos complementarios y suplementarios">
                    <Ray x={60} y={130} deg={0} len={140} />
                    <Ray x={60} y={130} deg={90} len={110} />
                    <Ray x={60} y={130} deg={26} len={140} color={C.secant} />
                    <AngleArc x={60} y={130} from={0} to={26} r={56} color={C.secant} label="26°" />
                    <AngleArc x={60} y={130} from={26} to={90} r={40} color={C.curve} label="64°" />
                    {beat >= 1 && (
                      <>
                        <line x1={250} x2={460} y1={280} y2={280} stroke={C.ink} strokeWidth={2.4} />
                        <Ray x={355} y={280} deg={64} len={120} color={C.secant} />
                        <AngleArc x={355} y={280} from={0} to={64} r={40} color={C.curve} label="64°" />
                        <AngleArc x={355} y={280} from={64} to={180} r={30} color={C.point} label="116°" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos rectas que se cortan">Opuestos por el vértice</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos rectas que se cortan forman cuatro ángulos. Los vecinos (consecutivos) suman 180°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los opuestos por el vértice son iguales: 40° y 40°, 140° y 140°.</p>
                    <Note tone="green">Los dos son suplementarios del mismo vecino.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos rectas que se cortan con cuatro ángulos">
                    <line x1={polar(240, 160, 200, 0)[0]} y1={160} x2={polar(240, 160, 200, 180)[0]} y2={160} stroke={C.ink} strokeWidth={2.4} />
                    <line x1={polar(240, 160, 200, 40)[0]} y1={polar(240, 160, 200, 40)[1]} x2={polar(240, 160, 200, 220)[0]} y2={polar(240, 160, 200, 220)[1]} stroke={C.ink} strokeWidth={2.4} />
                    <AngleArc x={240} y={160} from={0} to={40} r={46} color={C.secant} label="40°" />
                    <AngleArc x={240} y={160} from={40} to={180} r={32} color={C.curve} label="140°" />
                    {beat >= 1 && (
                      <>
                        <AngleArc x={240} y={160} from={180} to={220} r={46} color={C.secant} label="40°" />
                        <AngleArc x={240} y={160} from={220} to={360} r={32} color={C.curve} label="140°" />
                      </>
                    )}
                    <Dot x={240} y={160} />
                  </svg>
                </div>
              </div>
            </>
          );
        const deg = state.deg;
        const cx = 272,
          cy = 260,
          r = 160;
        const [hx, hy] = polar(cx, cy, r + 14, deg);
        const [gx, gy] = polar(cx, cy, r + 30, deg);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El complementario</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El ángulo α mide 26°. Arrastra G para construir en el transportador el complementario de α.</p>
                <p className="nb-caption">El lado gira de 2° en 2°.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: transportador">
                  <Ray x={20} y={300} deg={0} len={80} arrow={false} />
                  <Ray x={20} y={300} deg={26} len={80} arrow={false} color={C.secant} />
                  <AngleArc x={20} y={300} from={0} to={26} r={40} color={C.secant} label="α" />
                  <Protractor x={cx} y={cy} r={r} />
                  <line x1={cx - r} x2={cx + r} y1={cy} y2={cy} stroke={C.ink} strokeWidth={2} />
                  <line x1={cx} y1={cy} x2={polar(cx, cy, r, deg)[0]} y2={polar(cx, cy, r, deg)[1]} stroke={solved ? C.tangent : C.point} strokeWidth={2.6} />
                  {deg > 0 && <AngleArc x={cx} y={cy} from={0} to={deg} r={40} color={solved ? C.tangent : C.point} fill />}
                  <text x={gx} y={gy + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point} pointerEvents="none">
                    G
                  </text>
                  <DraggablePoint
                    x={hx}
                    y={hy}
                    label="G"
                    color={C.point}
                    step={8}
                    onMove={(mx, my) => {
                      const a = angleOf(cx, cy, mx, my);
                      const d = a > 270 ? 0 : a > 180 ? 180 : a;
                      setState((s) => ({ ...s, deg: Math.round(d / 2) * 2, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
