"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 1. Tracción, ley de Hooke y seguridad. */

/** E en GPa, límite elástico y resistencia en MPa, densidad en g/cm³. */
export const METALS = [
  { name: "acero", the: "El acero", e: 210, sy: 250, su: 400, rho: 7.85, fill: "#94a3b8" },
  { name: "aluminio", the: "El aluminio", e: 70, sy: 240, su: 290, rho: 2.7, fill: "#cbd5e1" },
  { name: "titanio", the: "El titanio", e: 110, sy: 830, su: 900, rho: 4.5, fill: "#a8a29e" },
  { name: "nailon", the: "El nailon", e: 3, sy: 60, su: 75, rho: 1.15, fill: "#fef3c7" },
] as const;
export const DIAMS = [6, 8, 10, 12] as const;
export const FORCE = 4000;
export const LENGTH = 2000;
export const MAX_STRETCH = 1.5;
export const MIN_SAFETY = 2;
export const MAX_MASS = 500;
export type Rod = { mat: number; dia: number };
export const areaOf = (r: Rod) => (Math.PI * DIAMS[r.dia] ** 2) / 4;
export const stressOf = (r: Rod) => FORCE / areaOf(r);
export const stretchOf = (r: Rod) => (stressOf(r) / (METALS[r.mat].e * 1000)) * LENGTH;
export const safetyOf = (r: Rod) => METALS[r.mat].sy / stressOf(r);
/** 1 mm² de sección por 1 m de largo ocupa 1 cm³. */
export const massOf = (r: Rod) => areaOf(r) * (LENGTH / 1000) * METALS[r.mat].rho;
const breaks = (r: Rod) => stressOf(r) > METALS[r.mat].su;

export function checkRod(r: Rod) {
  const m = METALS[r.mat];
  const s = n(stressOf(r), 0);
  if (breaks(r)) return { ok: false, message: `La varilla se rompe. Trabaja a ${s} MPa y ${m.the.toLowerCase()} solo resiste ${m.su}.` };
  if (safetyOf(r) < 1) return { ok: false, message: `Trabaja a ${s} MPa y supera el límite elástico, ${m.sy}. Se queda estirada para siempre.` };
  if (safetyOf(r) < MIN_SAFETY) return { ok: false, message: `Aguanta, pero con un coeficiente de ${n(safetyOf(r), 1)}. Un tirón la dejaría deformada: hace falta ${MIN_SAFETY} o más.` };
  if (stretchOf(r) > MAX_STRETCH) return { ok: false, message: `No se rompe, pero se estira ${n(stretchOf(r), 1)} mm y la plataforma queda baja. Falta rigidez o sección.` };
  if (massOf(r) > MAX_MASS) return { ok: false, message: `Es firme y segura, pero pesa ${n(massOf(r), 0)} g y el límite es ${MAX_MASS}. Busca un material más ligero o una varilla más fina.` };
  return { ok: true, message: `Se estira ${n(stretchOf(r), 1)} mm, pesa ${n(massOf(r), 0)} g y tiene un coeficiente de seguridad de ${n(safetyOf(r), 1)}. La plataforma queda en su sitio.` };
}

type State = Rod & { checked: boolean };
const INITIAL: State = { mat: 3, dia: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mat: index(s.mat, 4, 3), dia: index(s.dia, 4, 0), checked: s.checked === true };
};

/** Varilla colgada del techo con su carga; `x` es el eje. */
function Hanging({ x, top, len, w, fill, load, color = TPAL.steelStroke }: { x: number; top: number; len: number; w: number; fill: string; load?: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 34},${top - 4} H${x + 34}`} stroke={TPAL.stoneStroke} strokeWidth={8} strokeLinecap="round" />
      <rect x={q(x - w / 2)} y={top} width={w} height={q(len)} fill={fill} stroke={color} strokeWidth={1.8} />
      {load && (
        <g>
          <rect x={x - 34} y={q(top + len)} width={68} height={32} rx={4} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={x} y={top + len + 21} size={14} bold>
            {load}
          </T>
        </g>
      )}
    </g>
  );
}

function StressScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una varilla de 50 milímetros cuadrados sujeta 4000 newtons" : "Con el doble de sección, la tensión baja a la mitad"}>
      {() => (
        <>
          <Hanging x={130} top={50} len={120} w={14} fill="#cbd5e1" load="4000 N" />
          <T x={130} y={234} size={16} bold color={TPAL.blueprint}>
            50 mm²
          </T>
          <T x={130} y={260} size={18} bold color={TPAL.warn}>
            80 MPa
          </T>
          {beat >= 1 && (
            <g>
              <Hanging x={330} top={50} len={120} w={28} fill="#cbd5e1" load="4000 N" />
              <T x={330} y={234} size={16} bold color={TPAL.blueprint}>
                100 mm²
              </T>
              <T x={330} y={260} size={18} bold color={TPAL.ok}>
                40 MPa
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CurveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tramo elástico: la tensión y la deformación crecen a la par" : beat === 1 ? "Pasado el límite elástico, la deformación es permanente" : "La tensión llega a un máximo y la probeta se rompe"}>
      {() => (
        <>
          <path d="M70,34 V256 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={82} y={42} size={15} anchor="start">
            tensión
          </T>
          <T x={400} y={280} size={15}>
            deformación
          </T>
          <path d="M70,256 L130,116" stroke={TPAL.ok} strokeWidth={4} strokeLinecap="round" />
          <T x={118} y={214} size={16} bold color={TPAL.ok} anchor="start">
            zona elástica
          </T>
          {beat >= 1 && (
            <g>
              <path d="M130,116 C160,96 200,72 290,68" fill="none" stroke={TPAL.copperMid} strokeWidth={4} />
              <circle cx={130} cy={116} r={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={3} />
              <T x={150} y={132} size={15} bold color={TPAL.accent} anchor="start">
                límite elástico
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M290,68 C330,68 360,82 384,108" fill="none" stroke={TPAL.warn} strokeWidth={4} />
              <path d="M377,101 l14,14 M391,101 l-14,14" stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" />
              <T x={290} y={52} size={15} bold color={TPAL.warn}>
                resistencia máxima
              </T>
              <T x={384} y={140} size={15} bold color={TPAL.warn}>
                rotura
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StiffScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con la misma tensión, el aluminio se estira el triple que el acero" : "Trabajar a 80 con un límite de 240 da un coeficiente de 3"}>
      {() =>
        beat === 0 ? (
          <>
            <Hanging x={130} top={50} len={122} w={16} fill="#94a3b8" load="80 MPa" />
            <Hanging x={330} top={50} len={146} w={16} fill="#e2e8f0" load="80 MPa" />
            <path d="M142,172 H318" stroke={TPAL.muted} strokeWidth={1.6} strokeDasharray="5 4" />
            <T x={130} y={262} size={17} bold>
              acero
            </T>
            <T x={330} y={262} size={17} bold>
              aluminio
            </T>
            <T x={130} y={286} size={15} color={TPAL.muted}>
              E = 210 000 MPa
            </T>
            <T x={330} y={286} size={15} color={TPAL.muted}>
              E = 70 000 MPa
            </T>
          </>
        ) : (
          <>
            <T x={70} y={92} size={16} bold color={TPAL.blueprint} anchor="start">
              tensión de trabajo
            </T>
            <rect x={70} y={104} width={110} height={36} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
            <T x={125} y={128} size={16} bold color={TPAL.blueprint}>
              80 MPa
            </T>
            <T x={70} y={182} size={16} bold color={TPAL.accent} anchor="start">
              límite elástico
            </T>
            <rect x={70} y={194} width={330} height={36} rx={4} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
            <path d="M180,194 V230 M290,194 V230" stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="4 3" />
            <T x={235} y={260} size={16} bold color={TPAL.accent}>
              240 MPa; cabe 3 veces
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RodScene({ state, onChange }: { state: State; onChange: (r: Rod) => void }) {
  const tested = state.checked;
  const rod: Rod = { mat: state.mat, dia: state.dia };
  const res = checkRod(rod);
  const m = METALS[state.mat];
  const broken = tested && breaks(rod);
  const px = (mm: number) => Math.min(46, mm * 12);
  const drop = tested && !broken ? px(stretchOf(rod)) : 0;
  const w = DIAMS[state.dia] * 1.3;
  const top = 42;
  const len = 120;
  const yBox = broken ? 236 : top + len + drop;
  const c = tested && !res.ok ? TPAL.warn : TPAL.steelStroke;
  return (
    <Lienzo label={`Varilla de ${m.name} de ${DIAMS[state.dia]} mm con ${FORCE} newtons`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Estirón ampliado" />
          <path d="M66,38 H156" stroke={TPAL.stoneStroke} strokeWidth={8} strokeLinecap="round" />
          {broken ? (
            <path d={`M${q(110 - w / 2)},${top} v50 l${q(w / 2)},8 l${q(w / 2)},-8 v-50 Z M${q(110 - w / 2)},236 v-46 l${q(w / 2)},8 l${q(w / 2)},-8 v46 Z`} fill={m.fill} stroke={TPAL.warn} strokeWidth={1.8} strokeLinejoin="round" />
          ) : (
            <rect x={q(110 - w / 2)} y={top} width={q(w)} height={q(len + drop)} fill={m.fill} stroke={c} strokeWidth={1.8} />
          )}
          <rect x={64} y={q(yBox)} width={92} height={34} rx={4} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
          <T x={110} y={yBox + 22} size={13} bold>
            4000 N
          </T>
          <path d={`M160,${top + len} H196`} stroke={TPAL.muted} strokeWidth={1.4} />
          <path d={`M160,${top + len + px(MAX_STRETCH)} H196`} stroke={TPAL.ok} strokeWidth={1.6} strokeDasharray="4 3" />
          <T x={200} y={top + len + 4} size={11} color={TPAL.muted} anchor="start">
            inicio
          </T>
          <T x={200} y={top + len + px(MAX_STRETCH) + 4} size={11} bold color={TPAL.ok} anchor="start">
            tope
          </T>
          {tested && <Badge x={122} y={296} text={res.ok ? "plataforma firme" : broken ? "se rompe" : safetyOf(rod) < 1 ? "queda estirada" : safetyOf(rod) < MIN_SAFETY ? "poco segura" : stretchOf(rod) > MAX_STRETCH ? "se estira demasiado" : "pesa demasiado"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Material" options={METALS.map((x) => x.name)} active={state.mat} name="material" onPick={(mat) => onChange({ ...rod, mat })} />
          <T x={359} y={76} size={12} bold color={TPAL.accent}>
            {`E = ${m.e} 000 MPa`}
          </T>
          <T x={359} y={92} size={12} bold color={TPAL.accent}>
            {`límite elástico; ${m.sy} MPa`}
          </T>
          <Fila y={118} title="Diámetro" options={DIAMS.map((d) => `${d} mm`)} active={state.dia} name="diámetro" onPick={(dia) => onChange({ ...rod, dia })} />
          <T x={359} y={168} size={12} bold color={TPAL.blueprint}>
            {`sección; ${n(areaOf(rod), 0)} mm²`}
          </T>
          <SpecRow x={256} y={196} w={208} label="tensión" value={tested ? `${n(stressOf(rod), 0)} MPa` : "sin probar"} status={mark(tested, safetyOf(rod) >= 1)} />
          <SpecRow x={256} y={222} w={208} label={`seguridad ≥ ${MIN_SAFETY}`} value={tested ? n(safetyOf(rod), 1) : "sin probar"} status={mark(tested, safetyOf(rod) >= MIN_SAFETY)} />
          <SpecRow x={256} y={248} w={208} label="estirón ≤ 1,5 mm" value={!tested ? "sin probar" : broken ? "rota" : `${n(stretchOf(rod), 1)} mm`} status={mark(tested, !broken && stretchOf(rod) <= MAX_STRETCH)} />
          <SpecRow x={256} y={274} w={208} label={`masa ≤ ${MAX_MASS} g`} value={tested ? `${n(massOf(rod), 0)} g` : "sin probar"} status={mark(tested, massOf(rod) <= MAX_MASS)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L07Traccion() {
  const [state, setState] = useNotebookState("tec4-07", INITIAL, validate);
  const result = state.checked ? checkRod(state) : null;
  const pages: NotebookPage[] = [
    { title: "La tensión", beats: 2, tutor: { say: ["1 MPa es 1 newton en cada milímetro cuadrado."] } },
    { title: "La curva de tracción", beats: 3, tutor: { say: ["Se obtiene estirando una probeta hasta romperla y anotando la fuerza."], doubts: [{ id: "fragil", label: "¿Todas las curvas son así?", message: "No. Un material frágil, como el vidrio, se rompe al acabar la zona elástica, sin deformarse antes." }] } },
    { title: "Rigidez y seguridad", beats: 2, tutor: { say: ["Rígido no es lo mismo que resistente. La rigidez dice cuánto se estira; la resistencia, cuándo se rompe."], doubts: [{ id: "margen", label: "¿Por qué dejar tanto margen?", message: "Porque puede haber tirones, golpes, desgaste o defectos que no están en el cálculo." }] } },
    { title: "Cuelga la plataforma", done: result?.ok === true, tutor: { say: ["Fíjate en qué fila falla: cada una se arregla de una manera."], doubts: [{ id: "pista", label: "Dame una pista", message: "El acero es el más rígido, pero también el que más pesa. Un material ligero puede ir más grueso." }] } },
  ];
  return (
    <Notebook lessonId="tec4-07" title="Tracción y ley de Hooke" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tensión"
              title="La tensión"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>tensión</strong> es la fuerza que soporta cada milímetro cuadrado de la sección:</p>
                  <Formula tex={String.raw`\sigma = \dfrac{F}{A} = \dfrac{4000}{50} = 80\ \text{MPa}`} />
                </div>,
                <p key="b">Con el doble de sección, la misma fuerza se reparte más y la tensión baja a la mitad.</p>,
              ]}
            >
              <StressScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; ensayo"
              title="La curva de tracción"
              beat={beat}
              steps={[
                <p key="a">En la <strong>zona elástica</strong>, la pieza recupera su longitud al soltarla.</p>,
                <p key="b">Pasado el <strong>límite elástico</strong>, queda estirada para siempre.</p>,
                <p key="c">La tensión llega a un máximo, la probeta se estrecha en un punto y se rompe.</p>,
              ]}
            >
              <CurveScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; Hooke"
              title="Rigidez y seguridad"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>módulo de Young</strong>, E, mide la rigidez. La ley de Hooke da el estirón:</p>
                  <Formula tex={String.raw`\Delta L = \dfrac{\sigma}{E} \cdot L`} />
                </div>,
                <div key="b">
                  <p>El <strong>coeficiente de seguridad</strong> compara el límite elástico con la tensión de trabajo:</p>
                  <Formula tex={String.raw`\dfrac{240}{80} = 3`} />
                  <Note tone="blue">Lo habitual es pedir 2 o más.</Note>
                </div>,
              ]}
            >
              <StiffScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una varilla rígida"
            title="Cuelga la plataforma"
            lead={<>Una varilla de 2&nbsp;m sujeta 4000&nbsp;N. Consigue que no se estire más de 1,5&nbsp;mm, con seguridad 2 o más y hasta {MAX_MASS}&nbsp;g.</>}
            hint="Elige el material y el diámetro, y cuelga la carga."
            action="Colgar la carga"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RodScene state={state} onChange={(r) => setState({ ...r, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
