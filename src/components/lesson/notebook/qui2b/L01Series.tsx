"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { wavelengthColor } from "../fis2b/optica";

/** Química 2.º Bachillerato · 1 Estructura atómica · 1. Espectros atómicos y series espectrales. */

/** Rydberg: 1/λ = R·(1/n_f² − 1/n_i²), con R = 1,097·10⁷ m⁻¹.
 *  Reto: un detector de infrarrojo cercano (750–2000 nm) debe recoger todas las rayas de una serie → Paschen (n_f = 3),
 *  de 1875 nm (4 → 3) hasta el límite de 820 nm. */
export const RYDBERG = 1.097e7;
export const DETECTOR = { min: 750, max: 2000 };
export const SERIES = ["Lyman", "Balmer", "Paschen", "Brackett"];

type State = { nf: number; checked: boolean };
const INITIAL: State = { nf: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.nf === "number" && Number.isInteger(s.nf) && s.nf >= 1 && s.nf <= 4;
  return { nf: ok ? (s.nf as number) : 1, checked: s.checked === true };
};

/** λ (nm) de la raya n_i → n_f; con n_i = Infinity, el límite de la serie. */
export const lineNm = (nf: number, ni: number) => 1e9 / (RYDBERG * (1 / nf ** 2 - (Number.isFinite(ni) ? 1 / ni ** 2 : 0)));
/** Primera raya (la de menor energía) y límite de la serie. */
export const seriesRange = (nf: number) => ({ first: lineNm(nf, nf + 1), limit: lineNm(nf, Infinity) });

const band = (nm: number) => (nm < 380 ? "ultravioleta" : nm > 750 ? "infrarrojo" : "visible");

export function checkSeries(nf: number) {
  const { first, limit } = seriesRange(nf);
  const name = SERIES[nf - 1];
  if (first <= DETECTOR.max && limit >= DETECTOR.min)
    return { ok: true, message: `Conseguido: la serie de Paschen (nivel final 3) va de ${num(first, 0)} nm (4 → 3) a ${num(limit, 0)} nm (∞ → 3). Todas sus rayas caen en el infrarrojo cercano, dentro del detector.` };
  if (limit < DETECTOR.min) return { ok: false, message: `La serie de ${name} llega hasta ${num(limit, 0)} nm (${band(limit)}): se sale del detector por las longitudes de onda cortas.` };
  return { ok: false, message: `La serie de ${name} empieza en ${num(first, 0)} nm: su primera raya cae más allá de 2000 nm, fuera del detector.` };
}

/** Eje logarítmico de λ: 80 nm … 5000 nm en x 40…440. */
const LMIN = Math.log10(80);
const LMAX = Math.log10(5000);
const toX = (nm: number) => 40 + ((Math.log10(nm) - LMIN) / (LMAX - LMIN)) * 400;

function Axis({ y }: { y: number }) {
  return (
    <g>
      {Array.from({ length: 15 }, (_, i) => 380 + i * 25).map((nm) => (
        <rect key={nm} x={toX(nm)} y={y + 2} width={toX(nm + 25) - toX(nm) + 0.4} height={6} fill={wavelengthColor(nm + 12)} />
      ))}
      <line x1={40} y1={y} x2={440} y2={y} stroke={C.muted} />
      {[100, 200, 500, 1000, 2000, 5000].map((nm) => (
        <g key={nm}>
          <line x1={toX(nm)} y1={y - 3} x2={toX(nm)} y2={y + 3} stroke={C.muted} />
          <text x={toX(nm)} y={y + 22} textAnchor="middle" fontSize={10} fill={C.muted}>{nm}</text>
        </g>
      ))}
      <text x={440} y={y + 36} textAnchor="end" fontSize={10} fill={C.muted}>λ (nm), escala logarítmica</text>
    </g>
  );
}

function Lines({ nf, y, h, color }: { nf: number; y: number; h: number; color: string }) {
  const nis = Array.from({ length: 8 }, (_, i) => nf + 1 + i);
  const { limit } = seriesRange(nf);
  return (
    <g>
      {nis.map((ni) => {
        const nm = lineNm(nf, ni);
        const vis = nm >= 380 && nm <= 750;
        return <line key={ni} x1={toX(nm)} y1={y - h} x2={toX(nm)} y2={y} stroke={vis ? wavelengthColor(nm) : color} strokeWidth={ni === nf + 1 ? 3 : 1.6} />;
      })}
      <line x1={toX(limit)} y1={y - h - 6} x2={toX(limit)} y2={y} stroke={color} strokeDasharray="3 3" />
    </g>
  );
}

export default function L01Series() {
  const [state, setState] = useNotebookState("qui2b-01", INITIAL, validate);
  const result = state.checked ? checkSeries(state.nf) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const { first, limit } = seriesRange(state.nf);

  const pages: NotebookPage[] = [
    {
      title: "Espectros de rayas",
      beats: 3,
      tutor: {
        say: ["Un gas caliente no emite todos los colores: solo unas rayas, que son la huella de cada elemento."],
        doubts: [{ id: "absorcion", label: "¿Y el espectro de absorción?", message: "Si la luz blanca atraviesa el gas frío, faltan justo las rayas que ese gas emitiría caliente: aparecen rayas negras en las mismas posiciones." }],
      },
    },
    {
      title: "La fórmula de Rydberg",
      beats: 3,
      tutor: {
        say: ["Todas las rayas del hidrógeno salen de una fórmula con dos números enteros."],
        doubts: [{ id: "limite", label: "¿Qué es el límite de la serie?", message: "La raya que corresponde a un electrón que llega desde muy lejos (nivel inicial → ∞). Las rayas se van apiñando hacia él." }],
      },
    },
    {
      title: "Una serie para el detector",
      done: solved,
      tutor: {
        say: ["Elige el nivel de llegada para que todas las rayas de la serie caigan dentro del detector de infrarrojo cercano."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira dónde empieza la serie (la primera raya, la más larga) y dónde se apiña (el límite): las dos tienen que quedar dentro de la franja." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-01" title="Espectros atómicos y series espectrales" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; luz que sale de un gas">Espectros de rayas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La luz de una bombilla, al pasar por un prisma, da un espectro continuo. La de un tubo de hidrógeno, solo cuatro rayas visibles.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada raya es un fotón emitido cuando el electrón baja de un nivel a otro: la energía está <strong>cuantizada</strong>.</p>
                    <Formula tex="E_{\text{fotón}} = h\,f = E_i - E_f" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Fuera del visible hay muchas más rayas, en el ultravioleta y en el infrarrojo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Espectro continuo y espectro de rayas del hidrógeno">
                    {Array.from({ length: 60 }, (_, i) => 380 + i * 6).map((nm) => (
                      <rect key={nm} x={60 + (nm - 380) * 1.0} y={50} width={6.5} height={50} fill={wavelengthColor(nm)} />
                    ))}
                    <text x={240} y={124} textAnchor="middle" fontSize={11} fill={C.ink}>bombilla: espectro continuo</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={160} width={370} height={50} fill="#111" />
                        {[410, 434, 486, 656].map((nm) => (
                          <line key={nm} x1={60 + (nm - 380)} y1={160} x2={60 + (nm - 380)} y2={210} stroke={wavelengthColor(nm)} strokeWidth={3} />
                        ))}
                        <text x={240} y={234} textAnchor="middle" fontSize={11} fill={C.ink}>hidrógeno: rayas</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={40} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>UV ←</text>
                        <text x={452} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>→ IR</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; cuatro series">La fórmula de Rydberg</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{1}{\lambda} = R\left(\dfrac{1}{n_f^2} - \dfrac{1}{n_i^2}\right);\quad R = 1{,}097\cdot10^{7}\ \text{m}^{-1}" />
                    <p>Las rayas que acaban en el mismo nivel <em>n</em><sub>f</sub> forman una <strong>serie</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lyman (<em>n</em><sub>f</sub> = 1) cae en el ultravioleta; Balmer (<em>n</em><sub>f</sub> = 2), en el visible y el ultravioleta cercano.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Paschen (<em>n</em><sub>f</sub> = 3) y Brackett (<em>n</em><sub>f</sub> = 4), en el infrarrojo: cuanto más alto el nivel de llegada, menor el salto de energía.</p>
                    <Note tone="blue">Bohr dedujo esta fórmula en 1913 con su modelo; la mecánica cuántica la mantiene.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayas de las series de Lyman, Balmer, Paschen y Brackett">
                    <Axis y={262} />
                    {[1, 2, 3, 4].map((nf) => {
                      const show = nf === 1 ? true : nf === 2 ? beat >= 1 : beat >= 2;
                      const y = 60 + (nf - 1) * 50;
                      return show ? (
                        <g key={nf}>
                          <Lines nf={nf} y={y} h={26} color={C.ink} />
                          <text x={toX(seriesRange(nf).first) + 6} y={y - 14} fontSize={11} fill={C.ink}>{SERIES[nf - 1]}</text>
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una serie para el detector</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un detector de infrarrojo cercano solo ve entre 750 y 2000 nm. Elige el nivel de llegada del electrón para que todas las rayas de su serie caigan dentro de esa franja.</p>
                <p className="nb-caption">Arrastra el punto de la escala del nivel final.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: serie espectral dentro de la franja del detector">
                  <rect x={toX(DETECTOR.min)} y={60} width={toX(DETECTOR.max) - toX(DETECTOR.min)} height={150} fill={`${C.secant}1c`} stroke={C.secant} strokeDasharray="5 4" />
                  <text x={(toX(DETECTOR.min) + toX(DETECTOR.max)) / 2} y={54} textAnchor="middle" fontSize={11} fill={C.secant}>detector: 750–2000 nm</text>
                  <Lines nf={state.nf} y={180} h={90} color={color} />
                  <text x={240} y={36} textAnchor="middle" fontSize={13} fill={color}>{`Serie de ${SERIES[state.nf - 1]}: ${num(limit, 0)}–${num(first, 0)} nm`}</text>
                  <Axis y={222} />
                  <Scale x0={200} y={300} width={140} min={1} max={4} step={1} value={state.nf} label="nivel final" unit="" color={C.point} onChange={(n) => setState((s) => (s.nf === n ? s : { nf: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
