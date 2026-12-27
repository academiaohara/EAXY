"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";
import { wavelengthColor } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 1. Naturaleza de la luz y espectro electromagnético. */

/** Reto: la luz de f = 5,0·10¹⁴ Hz. λ = c / f = 3·10⁸ / 5·10¹⁴ = 600 nm (naranja). */
export const L_MIN = 400;
export const L_MAX = 750;
export const L_STEP = 25;
export const TARGET_F = 5;

type State = { l: number; checked: boolean };
const INITIAL: State = { l: L_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.l === "number" && Number.isInteger((s.l - L_MIN) / L_STEP) && s.l >= L_MIN && s.l <= L_MAX;
  return { l: ok ? (s.l as number) : L_MIN, checked: s.checked === true };
};

/** Frecuencia en unidades de 10¹⁴ Hz para λ en nm (c = 3·10⁸ m/s). */
export const frequency14 = (nm: number) => round6(3000 / nm);

export function checkSpectrum(nm: number) {
  const f = frequency14(nm);
  if (f === TARGET_F)
    return { ok: true, message: "Conseguido: λ = c / f = 3·10⁸ / 5·10¹⁴ = 6·10⁻⁷ m = 600 nm, luz naranja." };
  return { ok: false, message: `Con ${num(nm)} nm, f ${plainRelation(f)}·10¹⁴ Hz: ${f > TARGET_F ? "frecuencia demasiado alta; alarga λ" : "frecuencia demasiado baja; acorta λ"}.` };
}

const BANDS = [
  { t: "radio", w: 90 },
  { t: "microondas", w: 72 },
  { t: "infrarrojo", w: 64 },
  { t: "visible", w: 18 },
  { t: "ultravioleta", w: 60 },
  { t: "rayos X", w: 54 },
  { t: "gamma", w: 52 },
];

/** Barra del espectro visible del reto: de x = 60 (400 nm) a x = 420 (750 nm). */
const BX = 60;
const BW = 360;
const toBar = (nm: number) => BX + ((nm - L_MIN) / (L_MAX - L_MIN)) * BW;

export default function L32Espectro() {
  const [state, setState] = useNotebookState("fis2b-32", INITIAL, validate);
  const result = state.checked ? checkSpectrum(state.l) : null;
  const solved = result?.ok === true;
  const f = frequency14(state.l);
  const mx = toBar(state.l);

  const pages: NotebookPage[] = [
    {
      title: "Naturaleza de la luz",
      beats: 3,
      tutor: {
        say: ["La pregunta «¿qué es la luz?» tuvo dos respuestas durante siglos: partículas u ondas."],
        doubts: [{ id: "medio", label: "¿Por qué viaja por el vacío?", message: "Porque no es la vibración de un medio: son campos eléctrico y magnético que se generan uno al otro al variar." }],
      },
    },
    {
      title: "Espectro electromagnético",
      beats: 2,
      tutor: {
        say: ["Todas las ondas electromagnéticas son iguales en naturaleza; solo cambian su frecuencia y su longitud de onda."],
        doubts: [{ id: "peligro", label: "¿Por qué los rayos X son peligrosos y la radio no?", message: "Por la energía de cada fotón, E = h·f: a frecuencias altas basta un fotón para romper moléculas, como el ADN." }],
      },
    },
    {
      title: "Busca la frecuencia",
      done: solved,
      tutor: {
        say: ["Desliza λ por el espectro visible hasta la luz de 5,0·10¹⁴ Hz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "c = λ·f, con c = 3·10⁸ m/s. Despeja λ y pásala a nanómetros (1 nm = 10⁻⁹ m)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-32" title="Naturaleza de la luz y espectro electromagnético" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; onda electromagnética">Naturaleza de la luz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Newton la imaginó como un chorro de partículas; Huygens, como una onda. La interferencia (Young, 1801) dio la razón a la onda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Maxwell demostró que es una <strong>onda electromagnética</strong>: un campo eléctrico y otro magnético perpendiculares, que avanzan en el vacío a</p>
                    <Formula tex="c = \dfrac{1}{\sqrt{\varepsilon_0\,\mu_0}} = 3\cdot10^8\ \text{m/s}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El efecto fotoeléctrico mostró después que la energía llega en paquetes, los fotones: la luz tiene comportamiento dual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Campos eléctrico y magnético perpendiculares de una onda electromagnética">
                    <line x1={40} y1={170} x2={450} y2={170} stroke={C.muted} />
                    {beat === 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={70 + i * 44} cy={110} r={5} fill={C.muted} />)}
                    {beat === 0 && <text x={240} y={90} textAnchor="middle" fontSize={11} fill={C.muted}>¿partículas…</text>}
                    {beat === 0 && <path d={curvePath((u) => Math.sin(u), 0, 4 * Math.PI, (u) => 50 + (u / (4 * Math.PI)) * 380, (v) => 220 - 26 * v)} fill="none" stroke={C.muted} strokeWidth={2} />}
                    {beat === 0 && <text x={240} y={270} textAnchor="middle" fontSize={11} fill={C.muted}>…u ondas?</text>}
                    {beat >= 1 && (
                      <g>
                        <path d={curvePath((u) => Math.sin(u), 0, 4 * Math.PI, (u) => 50 + (u / (4 * Math.PI)) * 380, (v) => 170 - 70 * v)} fill="none" stroke={C.point} strokeWidth={2.5} />
                        <path d={curvePath((u) => Math.sin(u), 0, 4 * Math.PI, (u) => 50 + (u / (4 * Math.PI)) * 380 - 28 * Math.sin(u), (v) => 170 + 22 * v)} fill="none" stroke={C.curve} strokeWidth={2} strokeDasharray="5 3" />
                        <text x={128} y={88} fontSize={13} fill={C.point}>E</text>
                        <text x={86} y={206} fontSize={13} fill={C.curve}>B</text>
                        <text x={450} y={160} textAnchor="end" fontSize={12} fill={C.ink}>c →</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          let x = 30;
          return (
            <>
              <PageHeading eyebrow="Explicar; c = λ·f">Espectro electromagnético</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todas viajan a c en el vacío, así que λ y f son inversas:</p>
                    <Formula tex="c = \lambda\, f" />
                    <p>De las ondas de radio, de metros o kilómetros, a los rayos gamma, de menos de 10⁻¹² m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El ojo solo ve una franja estrecha: de unos 400 nm (violeta) a 750 nm (rojo).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandas del espectro electromagnético con el visible ampliado">
                    {BANDS.map((b, i) => {
                      const x0 = x;
                      x += b.w;
                      const visible = b.t === "visible";
                      return (
                        <g key={b.t}>
                          <rect x={x0} y={90} width={b.w} height={40} fill={visible ? "url(#nb-visible)" : i % 2 ? `${C.secant}33` : `${C.secant}1f`} stroke={C.ink} strokeWidth={0.8} />
                          {!visible && (
                            <text x={x0 + b.w / 2} y={i % 2 ? 150 : 80} textAnchor="middle" fontSize={11} fill={C.ink}>{b.t}</text>
                          )}
                        </g>
                      );
                    })}
                    <defs>
                      <linearGradient id="nb-visible" x1="0" x2="1" y1="0" y2="0">
                        {[750, 650, 580, 530, 480, 420].map((nm, i) => (
                          <stop key={nm} offset={i / 5} stopColor={wavelengthColor(nm)} />
                        ))}
                      </linearGradient>
                      <linearGradient id="nb-visible-zoom" x1="0" x2="1" y1="0" y2="0">
                        {[400, 440, 480, 530, 580, 650, 750].map((nm, i) => (
                          <stop key={nm} offset={i / 6} stopColor={wavelengthColor(nm)} />
                        ))}
                      </linearGradient>
                    </defs>
                    <text x={30} y={60} fontSize={11} fill={C.muted}>← λ grande; f pequeña</text>
                    <text x={450} y={60} textAnchor="end" fontSize={11} fill={C.muted}>λ pequeña; f grande →</text>
                    {beat >= 1 && (
                      <g>
                        <line x1={256} y1={130} x2={60} y2={220} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={274} y1={130} x2={420} y2={220} stroke={C.muted} strokeDasharray="3 3" />
                        <rect x={60} y={220} width={360} height={34} fill="url(#nb-visible-zoom)" />
                        <text x={60} y={274} fontSize={11} fill={C.ink}>400 nm</text>
                        <text x={420} y={274} textAnchor="end" fontSize={11} fill={C.ink}>750 nm</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca la frecuencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Desliza la longitud de onda por el espectro visible hasta la luz de frecuencia 5,0·10¹⁴ Hz (c = 3·10⁸ m/s).</p>
                <p className="nb-caption">Arrastra el punto de la escala de λ.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de onda de una frecuencia dada">
                  <defs>
                    <linearGradient id="nb-visible-reto" x1="0" x2="1" y1="0" y2="0">
                      {[400, 440, 480, 530, 580, 650, 750].map((nm) => (
                        <stop key={nm} offset={(nm - L_MIN) / (L_MAX - L_MIN)} stopColor={wavelengthColor(nm)} />
                      ))}
                    </linearGradient>
                  </defs>
                  <rect x={BX} y={110} width={BW} height={40} fill="url(#nb-visible-reto)" />
                  <path d={`M${mx - 8},${96} L${mx + 8},${96} L${mx},${108} Z`} fill={C.ink} />
                  <line x1={mx} y1={108} x2={mx} y2={152} stroke={C.ink} strokeWidth={2} />
                  <circle cx={240} cy={210} r={26} fill={wavelengthColor(state.l)} stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                  <text x={240} y={60} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>{`f ${plainRelation(f)}·10¹⁴ Hz`}</text>
                  <Scale x0={180} y={290} width={180} min={L_MIN} max={L_MAX} step={L_STEP} value={state.l} label="λ" unit="nm" color={C.point} onChange={(n) => setState((s) => (s.l === n ? s : { l: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
