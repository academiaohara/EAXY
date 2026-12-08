"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Toggle } from "./dibujo";
import { LEVEL4, Limits, PQAxes, pq, type PQFrame } from "./capacidad";
import { W42, checkW2, excitation, w42Covers, w42Rated } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 2. Elegir la potencia y el factor de potencia nominales. */

type State = { size: number; fp: number; checked: boolean };
const INITIAL: State = { size: 0, fp: 0, checked: false };
const idx = (v: unknown, n: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < n ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { size: idx(s.size, W42.sizes.length), fp: idx(s.fp, W42.fps.length), checked: s.checked === true };
};

const F: PQFrame = { ox: 190, oy: 270, s: 150 };

export default function W02Placa() {
  const [state, setState] = useNotebookState("me4-02", INITIAL, validate);
  const size = W42.sizes[state.size]!;
  const fp = W42.fps[state.fp]!;
  const result = state.checked ? checkW2(size, fp) : null;
  const solved = result?.ok === true;
  const need = pq(F, W42.q / size, W42.p / size);
  const ok = w42Covers(size, fp);

  const pages: NotebookPage[] = [
    { title: "Lo que fija la placa", beats: 2 },
    { title: "El regulador de tensión", beats: 2 },
    { title: "Cómo se calcula: elegir la placa" },
    { title: "Reto: la placa justa", done: solved },
  ];

  return (
    <Notebook lessonId="me4-02" title="Potencia y factor de potencia nominales" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dimensionar el generador">Lo que fija la placa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La potencia aparente nominal S<sub>n</sub> fija el tamaño del estátor: el círculo del inducido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El factor de potencia nominal fija la excitación máxima, y con ella el rotor. Un fp nominal más bajo permite ceder más reactiva, pero pide un rotor más grande y caro.</p>
                    <Note tone="purple">Se escoge la máquina más pequeña y el fp nominal más alto que cubren todos los puntos que se le piden.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Límites del inducido y del inductor para dos factores de potencia nominales">
                    <PQAxes f={F} qMin={-0.9} qMax={1.1} pMax={1.1} />
                    <Limits f={F} x={1.2} eMax={w42Rated(0.9)} />
                    {beat >= 1 && <Limits f={F} x={1.2} eMax={w42Rated(0.8)} dim />}
                    {beat >= 1 && <text x={pq(F, 0.62, 0.3).x} y={pq(F, 0.62, 0.3).y} fontSize={12} fill={C.derivative}>fp 0,8: más Q</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · quién mueve la excitación">El regulador de tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El regulador automático de tensión mide la tensión en bornes y actúa sobre la corriente del rotor: más excitación, más E₀ y más reactiva cedida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la red pide mucha reactiva, el regulador sube la excitación hasta su límite; a partir de ahí la tensión ya no se sostiene. Por eso el operador de la red exige un margen de Q a cada generador.</p>
                    <Note tone="blue">El regulador de velocidad, en cambio, actúa sobre la turbina: mueve P.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lazo del regulador de tensión">
                    <rect x={40} y={130} width={110} height={60} rx={8} fill={`${C.ink}0d`} stroke={C.ink} />
                    <text x={95} y={165} textAnchor="middle" fontSize={13} fill={C.ink}>generador</text>
                    <rect x={300} y={130} width={130} height={60} rx={8} fill={`${C.point}18`} stroke={C.point} />
                    <text x={365} y={158} textAnchor="middle" fontSize={13} fill={C.point}>regulador</text>
                    <text x={365} y={176} textAnchor="middle" fontSize={12} fill={C.point}>de tensión</text>
                    <line x1={150} y1={160} x2={300} y2={160} stroke={C.muted} strokeWidth={2} />
                    <text x={225} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>mide U en bornes</text>
                    {beat >= 1 && <path d="M365,190 V250 H95 V190" fill="none" stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 1 && <text x={230} y={270} textAnchor="middle" fontSize={12} fill={C.derivative}>corriente de excitación del rotor</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: elegir la placa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la potencia activa y reactiva que hay que entregar, la tensión de red y las máquinas disponibles. Se elige la potencia y el factor de potencia nominales.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-02-calculo"
                  steps={[
                    { tex: String.raw`S = \sqrt{P^2 + Q^2}`, reason: "El inducido tiene que poder con el punto pedido: la potencia de placa ha de ser igual o mayor." },
                    { tex: String.raw`p = \frac{P}{S_n},\ q = \frac{Q}{S_n},\quad E_0 = \left|U + \frac{X_s\,q}{U} + j\,\frac{X_s\,p}{U}\right|`, reason: "Excitación que pide ese punto, en la base de la máquina elegida." },
                    { tex: String.raw`E_{0,\max} = \left|U + jX_s\,(\cos\varphi_n - j\sin\varphi_n)\right|`, reason: "Excitación máxima de cada placa posible." },
                    { tex: String.raw`E_{0,\max} \ge E_0`, reason: "Vale la placa cuyo rotor llega; entre las que valen, la de factor de potencia nominal más alto es la más barata." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: la placa justa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay que entregar 80 MW con 45 Mvar a una red de 1 p.u. Los generadores disponibles tienen X<sub>s</sub> = 1,2 p.u. Escoge la potencia y el factor de potencia nominales: la máquina más pequeña y barata que lo cubra.</p>
                <p className="nb-caption">Pulsa los selectores del dibujo. El punto es lo que se pide, en la base de la máquina.</p>
                <p className="nb-caption">{`Hace falta E₀ ≈ ${es(excitation(W42.p / size, W42.q / size, W42.xs), 3)}; la nominal es ${es(w42Rated(fp), 3)}.`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: límites de la máquina elegida y punto pedido">
                  <PQAxes f={F} qMin={-0.9} qMax={1.1} pMax={1.1} />
                  <Limits f={F} x={W42.xs} eMax={w42Rated(fp)} />
                  <circle cx={need.x} cy={need.y} r={7} fill={ok ? C.tangent : C.derivative} />
                  <text x={need.x + 10} y={need.y - 8} fontSize={12} fill={ok ? C.tangent : C.derivative}>80 MW + 45 Mvar</text>
                  <Toggle x={300} y={20} w={150} label={`S nominal: ${size} MVA`} on color={C.curve} onPress={() => setState((s) => ({ ...s, size: (s.size + 1) % W42.sizes.length, checked: false }))} />
                  <Toggle x={300} y={56} w={150} label={`fp nominal: ${es(fp, 2)}`} on color={C.derivative} onPress={() => setState((s) => ({ ...s, fp: (s.fp + 1) % W42.fps.length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
