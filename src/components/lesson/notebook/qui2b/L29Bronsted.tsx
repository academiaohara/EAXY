"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Química 2.º Bachillerato · 7 Ácidos y bases · 1. Teoría de Brønsted-Lowry y pares conjugados. */

/** NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Papel de cada especie: 0 sin marcar, 1 ácido, 2 base. */
export const SPECIES = ["NH₃", "H₂O", "NH₄⁺", "OH⁻"];
/** Reto: NH₃ base, H₂O ácido, NH₄⁺ ácido, OH⁻ base. */
export const TARGET = [2, 1, 1, 2];
const ROLE = ["?", "ácido", "base"];

type State = { roles: number[]; checked: boolean };
const INITIAL: State = { roles: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.roles) && s.roles.length === 4 && s.roles.every((r) => r === 0 || r === 1 || r === 2);
  return { roles: ok ? (s.roles as number[]) : INITIAL.roles, checked: s.checked === true };
};

export function checkRoles(roles: number[]) {
  if (roles.some((r) => r === 0)) return { ok: false, message: "Marca el papel de las cuatro especies." };
  if (roles.every((r, i) => r === TARGET[i]))
    return { ok: true, message: "Conseguido: el H₂O cede un protón (ácido) al NH₃ (base). En sentido inverso, el NH₄⁺ lo devuelve (ácido) al OH⁻ (base). Pares conjugados: NH₄⁺/NH₃ y H₂O/OH⁻; cada par se diferencia en un H⁺." };
  if (roles[0] !== 2) return { ok: false, message: "Compara NH₃ y NH₄⁺: ¿cuál de los dos tiene un H⁺ más? El NH₃ lo gana al pasar a NH₄⁺." };
  if (roles[1] !== 1) return { ok: false, message: "El agua pasa a OH⁻: ¿gana o pierde un protón?" };
  return { ok: false, message: "En la reacción inversa también hay un ácido y una base: el que tiene el H⁺ de más lo cede." };
}

export default function L29Bronsted() {
  const [state, setState] = useNotebookState("qui2b-29", INITIAL, validate);
  const result = state.checked ? checkRoles(state.roles) : null;
  const solved = result?.ok === true;
  const XS = [70, 170, 310, 410];

  const pages: NotebookPage[] = [
    {
      title: "Ácidos que ceden protones",
      beats: 3,
      tutor: {
        say: ["Para Brønsted y Lowry, un ácido es quien cede un protón (H⁺) y una base, quien lo acepta."],
        doubts: [{ id: "arrhenius", label: "¿Y la definición de Arrhenius?", message: "Arrhenius solo hablaba de sustancias que liberan H⁺ u OH⁻ en agua. Brønsted-Lowry incluye bases sin OH, como el NH₃, y reacciones fuera del agua." }],
      },
    },
    {
      title: "El agua y la escala de pH",
      beats: 3,
      tutor: {
        say: ["El agua puede actuar como ácido o como base: es anfótera, y se ioniza un poquito consigo misma."],
        doubts: [{ id: "neutro", label: "¿pH 7 es siempre neutro?", message: "Solo a 25 °C. Kw crece con la temperatura; a 60 °C el agua pura tiene pH ≈ 6,5 y sigue siendo neutra, porque [H₃O⁺] = [OH⁻]." }],
      },
    },
    {
      title: "Quién cede y quién acepta",
      done: solved,
      tutor: {
        say: ["En NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, marca cada especie como ácido o como base."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sigue el protón: busca qué especie gana un H y cuál lo pierde en cada sentido." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-29" title="Ácidos y bases de Brønsted-Lowry" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; un protón que salta">Ácidos que ceden protones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al disolver HCl en agua, el HCl cede su protón al agua.</p>
                    <Formula tex="\text{HCl} + \text{H}_2\text{O} \to \text{H}_3\text{O}^+ + \text{Cl}^-" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al perder el protón, el ácido se convierte en su <strong>base conjugada</strong> (Cl⁻); la base que lo gana, en su <strong>ácido conjugado</strong> (H₃O⁺).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Un ácido fuerte, como el HCl, tiene una base conjugada muy débil: el Cl⁻ no recupera el protón.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transferencia de un protón del HCl al agua">
                    <circle cx={110} cy={160} r={28} fill={`${C.secant}44`} stroke={C.secant} />
                    <text x={110} y={165} textAnchor="middle" fontSize={14} fill={C.ink}>Cl</text>
                    <circle cx={beat >= 1 ? 300 : 150} cy={160} r={11} fill={`${C.curve}66`} stroke={C.curve} />
                    <text x={beat >= 1 ? 300 : 150} y={164} textAnchor="middle" fontSize={11} fill={C.ink}>H</text>
                    <circle cx={360} cy={160} r={24} fill={`${C.point}44`} stroke={C.point} />
                    <text x={360} y={165} textAnchor="middle" fontSize={13} fill={C.ink}>{hsub("H₂O")}</text>
                    {beat >= 1 && (
                      <g>
                        <path d="M155,130 Q230,80 295,140" fill="none" stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 3" />
                        <text x={110} y={215} textAnchor="middle" fontSize={12} fill={C.secant}>{hsub("Cl⁻")}</text>
                        <text x={340} y={215} textAnchor="middle" fontSize={12} fill={C.point}>{hsub("H₃O⁺")}</text>
                        <text x={225} y={80} textAnchor="middle" fontSize={11} fill={C.curve}>{hsub("H⁺")}</text>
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
              <PageHeading eyebrow="Demostrar; autoionización">El agua y la escala de pH</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2\,\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{OH}^-;\quad K_w = 10^{-14}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{pH} = -\log[\text{H}_3\text{O}^+];\quad \text{pH} + \text{pOH} = 14" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada unidad de pH es un factor 10 en [H₃O⁺]: pH 3 es diez veces más ácido que pH 4.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de pH con ejemplos">
                    <PhRuler x={40} y={150} width={400} />
                    {beat >= 1 &&
                      [
                        [2, "limón"],
                        [7, "agua pura"],
                        [10, "jabón"],
                        [13, "lejía"],
                      ].map(([p, t]) => (
                        <g key={t as string}>
                          <line x1={40 + ((p as number) / 14) * 400} y1={130} x2={40 + ((p as number) / 14) * 400} y2={112} stroke={C.ink} />
                          <text x={40 + ((p as number) / 14) * 400} y={104} textAnchor="middle" fontSize={11} fill={C.ink}>{t as string}</text>
                        </g>
                      ))}
                    {beat >= 2 && <text x={240} y={240} textAnchor="middle" fontSize={12} fill={C.ink}>← más ácido · más básico →</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Quién cede y quién acepta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El amoniaco es una base aunque no tenga OH. Marca el papel de cada especie en NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.</p>
                <p className="nb-caption">Pulsa cada especie para cambiar entre ácido y base. Al acertar aparecen los pares conjugados.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: papel ácido o base de cada especie">
                  <text x={120} y={150} textAnchor="middle" fontSize={18} fill={C.ink}>+</text>
                  <text x={240} y={150} textAnchor="middle" fontSize={18} fill={C.ink}>⇌</text>
                  <text x={360} y={150} textAnchor="middle" fontSize={18} fill={C.ink}>+</text>
                  {SPECIES.map((sp, i) => {
                    const r = state.roles[i];
                    const col = r === 1 ? C.curve : r === 2 ? C.secant : C.muted;
                    const press = () => setState((s) => ({ roles: s.roles.map((v, k) => (k === i ? (v % 2) + 1 : v)), checked: false }));
                    return (
                      <g
                        key={sp}
                        role="button"
                        tabIndex={0}
                        aria-label={`${sp}: ${ROLE[r]}`}
                        style={{ cursor: "pointer" }}
                        onClick={press}
                        onKeyDown={(ev) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            press();
                          }
                        }}
                      >
                        <rect x={XS[i] - 40} y={120} width={80} height={44} rx={10} fill={r ? `${col}22` : "#fff"} stroke={col} strokeWidth={2} />
                        <text x={XS[i]} y={148} textAnchor="middle" fontSize={16} fill={C.ink}>{hsub(sp)}</text>
                        <text x={XS[i]} y={186} textAnchor="middle" fontSize={12} fill={col}>{ROLE[r]}</text>
                      </g>
                    );
                  })}
                  {solved && (
                    <g>
                      <path d={`M${XS[0]},112 C${XS[0]},50 ${XS[2]},50 ${XS[2]},112`} fill="none" stroke={C.tangent} strokeWidth={1.8} />
                      <text x={(XS[0] + XS[2]) / 2} y={60} textAnchor="middle" fontSize={11} fill={C.tangent}>{hsub("par NH₄⁺/NH₃")}</text>
                      <path d={`M${XS[1]},196 C${XS[1]},260 ${XS[3]},260 ${XS[3]},196`} fill="none" stroke={C.tangent} strokeWidth={1.8} />
                      <text x={(XS[1] + XS[3]) / 2} y={262} textAnchor="middle" fontSize={11} fill={C.tangent}>{hsub("par H₂O/OH⁻")}</text>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

/** Regla de pH de 0 a 14 con degradado de color. */
export function PhRuler({ x, y, width, ph, color }: { x: number; y: number; width: number; ph?: number; color?: string }) {
  const stops = ["#dc2626", "#f97316", "#facc15", "#22c55e", "#0ea5e9", "#6366f1", "#7c3aed"];
  return (
    <g>
      <defs>
        <linearGradient id="ph-ruler-grad" x1="0" x2="1" y1="0" y2="0">
          {stops.map((c, i) => (
            <stop key={c} offset={i / (stops.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect x={x} y={y - 18} width={width} height={36} rx={6} fill="url(#ph-ruler-grad)" opacity={0.55} />
      {Array.from({ length: 15 }, (_, i) => (
        <text key={i} x={x + (i / 14) * width} y={y + 36} textAnchor="middle" fontSize={10} fill={C.muted}>{i}</text>
      ))}
      {ph !== undefined && <path d={`M${x + (ph / 14) * width},${y - 20} l-8,-14 h16 z`} fill={color ?? C.ink} />}
    </g>
  );
}
