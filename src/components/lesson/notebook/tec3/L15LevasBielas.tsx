"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "./hoja";
import { Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 3. Levas, bielas y manivelas. */

/** El perfil se define cada 45° con alturas de 0; 4; 8 o 12 mm. */
export const STEP_MM = 4;
export const LEVELS = 4;
export const OPEN_AT = 2;
export const CLOSED = [4, 5, 6, 7] as const;
export const MAX_JUMP = 8;

export const jump = (p: number[]) => Math.max(...p.map((v, k) => Math.abs(v - p[(k + 1) % 8]) * STEP_MM));

/** Altura del seguidor, en mm, cuando la leva ha girado `deg`; pasa con suavidad de un punto al siguiente. */
export function lift(p: number[], deg: number) {
  const u = ((((deg % 360) + 360) % 360) / 45) % 8;
  const k = Math.floor(u);
  const f = (1 - Math.cos((u - k) * Math.PI)) / 2;
  return STEP_MM * (p[k] + (p[(k + 1) % 8] - p[k]) * f);
}

export function checkCam(p: number[]) {
  const top = p[OPEN_AT] * STEP_MM;
  if (top < 12) return { ok: false, message: `A 90° la válvula solo se abre ${top} mm y debe abrirse 12.` };
  const leak = CLOSED.find((k) => p[k] > 0);
  if (leak !== undefined) return { ok: false, message: `A ${leak * 45}° la válvula sigue abierta ${p[leak] * STEP_MM} mm. Entre 180° y 315° debe estar cerrada.` };
  const j = jump(p);
  if (j > MAX_JUMP) {
    const k = p.findIndex((v, i) => Math.abs(v - p[(i + 1) % 8]) * STEP_MM > MAX_JUMP);
    return { ok: false, message: `Entre ${k * 45}° y ${(k + 1) * 45}° hay un escalón de ${j} mm: el seguidor da un golpe. Reparte la subida o la bajada.` };
  }
  return { ok: true, message: "La válvula se abre 12 mm a 90°, se cierra de 180° a 315° y el seguidor no da golpes." };
}

type State = { profile: number[]; checked: boolean };
const INITIAL: State = { profile: [0, 0, 0, 0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.profile) ? s.profile : [];
  return { profile: INITIAL.profile.map((_, k) => index(p[k], LEVELS, 0)), checked: s.checked === true };
};

/** Contorno de la leva girada `rot` grados: el punto de perfil `rot` queda arriba, bajo el seguidor. */
function camPath(cx: number, cy: number, r0: number, k: number, h: (deg: number) => number, rot: number) {
  const pts = Array.from({ length: 72 }, (_, i) => {
    const deg = i * 5;
    const a = ((deg - rot - 90) * Math.PI) / 180;
    const r = r0 + h(deg) * k;
    return `${q(cx + r * Math.cos(a))},${q(cy + r * Math.sin(a))}`;
  });
  return `M${pts.join(" L")} Z`;
}

/** Seguidor con su muelle y su guía fija; `y` es la punta que apoya en la leva. */
function Follower({ id, x, y, top = 46 }: { id: string; x: number; y: number; top?: number }) {
  const plate = y - 26;
  const coils = 6;
  const zig = Array.from({ length: coils * 2 + 1 }, (_, i) => `${q(x + (i % 2 ? 11 : -11))},${q(top + ((plate - top) * i) / (coils * 2))}`).join(" L");
  return (
    <g pointerEvents="none">
      <rect x={x - 30} y={top - 9} width={60} height={9} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
      <path d={`M${zig}`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M${x - 14},${q(plate)} H${x + 14} V${q(plate + 6)} H${x + 5} V${q(y - 6)} L${x},${q(y)} L${x - 5},${q(y - 6)} V${q(plate + 6)} H${x - 14} Z`} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
    </g>
  );
}

const ecc = (deg: number) => 15 * (1 - Math.cos((deg * Math.PI) / 180));
const heart = (deg: number) => {
  const d = ((deg % 360) + 360) % 360;
  return 30 * (d <= 180 ? d / 180 : (360 - d) / 180);
};

function CamScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const rot = t * 70;
  const y = 214 - 38 - ecc(rot) * 1.5;
  return (
    <Lienzo label="Una leva excéntrica gira y mueve un seguidor arriba y abajo">
      {(id) => (
        <>
          <path d={camPath(190, 214, 38, 1.5, ecc, rot)} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
          <circle cx={190} cy={214} r={6} fill={TPAL.ink} />
          <Follower id={id} x={190} y={y} top={40} />
          <T x={190} y={246} size={13} bold color={TPAL.copperDark}>
            leva
          </T>
          {beat >= 1 && (
            <g>
              <T x={232} y={q(y) - 8} size={13} bold anchor="start" color={TPAL.steelStroke}>
                seguidor
              </T>
              <Badge x={390} y={214} text="gira siempre igual" tone="blue" />
              <Badge x={390} y={110} text="sube y baja" tone="accent" />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <T x={146} y={58} size={13} bold anchor="end" color={TPAL.blueprint}>
                muelle; empuja
              </T>
              <T x={146} y={75} size={13} bold anchor="end" color={TPAL.blueprint}>
                hacia la leva
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ProfileScene({ beat }: { beat: number }) {
  const X = (deg: number) => 210 + (deg / 360) * 240;
  const curve = (h: (d: number) => number, base: number) => `M${Array.from({ length: 73 }, (_, i) => `${q(X(i * 5))},${q(base - h(i * 5) * 2.4)}`).join(" L")}`;
  const rows = [
    { name: "excéntrica", h: ecc, base: 132, c: TPAL.copperDark, note: "se mueve con suavidad" },
    { name: "de corazón", h: heart, base: 268, c: TPAL.accent, note: "velocidad constante" },
  ];
  return (
    <Lienzo label="Altura del seguidor durante una vuelta con una leva excéntrica y con una leva de corazón">
      {() =>
        rows.map((r, k) =>
          beat >= k ? (
            <g key={r.name}>
              <path d={camPath(86, r.base - 28, 20, 0.9, r.h, 0)} fill={k ? TPAL.accentSoft : TPAL.copperLight} stroke={r.c} strokeWidth={2} />
              <circle cx={86} cy={r.base - 28} r={4} fill={TPAL.ink} />
              <T x={86} y={r.base + 38} size={13.5} bold color={r.c}>
                {r.name}
              </T>
              <path d={`M210,${r.base - 80} V${r.base} H456`} fill="none" stroke={TPAL.muted} strokeWidth={1.2} />
              <path d={curve(r.h, r.base)} fill="none" stroke={r.c} strokeWidth={2.8} />
              <T x={204} y={r.base - 68} size={12} anchor="end" color={TPAL.muted}>
                30 mm
              </T>
              {[0, 180, 360].map((d) => (
                <T key={d} x={X(d)} y={r.base + 16} size={11.5} color={TPAL.muted}>
                  {`${d}°`}
                </T>
              ))}
              <T x={330} y={r.base + 36} size={13} bold color={r.c}>
                {r.note}
              </T>
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

function CrankScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const a = t * 1.5;
  const r = 40;
  const L = 130;
  const px = 110 + r * Math.cos(a);
  const py = 130 + r * Math.sin(a);
  const bx = px + Math.sqrt(L * L - (py - 130) ** 2);
  return (
    <Lienzo label="Biela y manivela: el giro de la manivela mueve el pistón de un lado a otro">
      {(id) => (
        <>
          <circle cx={110} cy={130} r={r} fill="none" stroke={TPAL.muted} strokeDasharray="4 4" />
          <path d="M196,100 H384 M196,160 H384" stroke={TPAL.steelStroke} strokeWidth={5} />
          <line x1={110} y1={130} x2={q(px)} y2={q(py)} stroke={TPAL.copperDark} strokeWidth={11} strokeLinecap="round" />
          <line x1={q(px)} y1={q(py)} x2={q(bx)} y2={130} stroke={TPAL.blueprint} strokeWidth={7} strokeLinecap="round" />
          <rect x={q(bx - 14)} y={103} width={44} height={54} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <circle cx={110} cy={130} r={6} fill={TPAL.ink} />
          <circle cx={q(px)} cy={q(py)} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
          <circle cx={q(bx)} cy={130} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
          <T x={110} y={76} size={14} bold color={TPAL.copperDark}>
            manivela
          </T>
          <T x={206} y={84} size={14} bold color={TPAL.blueprint}>
            biela
          </T>
          <T x={330} y={84} size={14} bold color={TPAL.steelStroke}>
            pistón
          </T>
          {beat >= 1 && <DimLine x1={200} y1={172} x2={280} y2={172} label="carrera" offset={22} />}
          {beat >= 1 && <Badge x={240} y={236} text="manivela de 40 mm; carrera de 80 mm" tone="blue" />}
          {beat >= 2 && <Badge x={240} y={280} text="motor; el pistón empuja y el eje gira" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function ChooseScene({ beat }: { beat: number }) {
  const rows = [
    ["el movimiento", "el que dibuje su perfil", "vaivén, siempre igual"],
    ["funciona al revés", "no", "sí"],
    ["para volver", "necesita un muelle", "tira la propia biela"],
    ["ejemplo", "válvulas; cajas de música", "motores; bombas; sierras"],
  ];
  return (
    <Lienzo label="Diferencias entre la leva y la biela-manivela">
      {() => (
        <>
          <T x={224} y={42} size={16} bold color={TPAL.copperDark}>
            Leva
          </T>
          <T x={386} y={42} size={16} bold color={TPAL.blueprint}>
            Biela-manivela
          </T>
          {rows.map((r, k) => (
            <g key={r[0]} opacity={beat >= Math.floor(k / 2) ? 1 : 0.12}>
              <line x1={16} x2={464} y1={60 + k * 60} y2={60 + k * 60} stroke={TPAL.panelBorder} strokeWidth={1.2} />
              <T x={16} y={95 + k * 60} size={12.5} anchor="start" color={TPAL.muted}>
                {r[0]}
              </T>
              <T x={224} y={95 + k * 60} size={12.5} bold>
                {r[1]}
              </T>
              <T x={386} y={95 + k * 60} size={12.5} bold>
                {r[2]}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const GX = (k: number) => 226 + k * 29;
const GY = (level: number) => 176 - level * 38;

function CamDesignScene({ state, onChange }: { state: State; onChange: (p: number[]) => void }) {
  const { profile, checked } = state;
  const t = useLiveClock(checked, 1);
  const rot = (t * 60) % 360;
  const h = (deg: number) => lift(profile, deg);
  const open = profile[OPEN_AT] * STEP_MM === 12;
  const shut = CLOSED.every((k) => profile[k] === 0);
  const smooth = jump(profile) <= MAX_JUMP;
  const line = `M${Array.from({ length: 81 }, (_, i) => `${q(GX(i / 10))},${q(GY(h(i * 4.5) / STEP_MM))}`).join(" L")}`;
  const st = (ok: boolean) => (!checked ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Leva con alturas de ${profile.map((v) => v * STEP_MM).join("; ")} mm cada 45 grados`}>
      {(id) => (
        <>
          <path d={camPath(94, 206, 34, 2.6, h, rot)} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
          <circle cx={94} cy={206} r={6} fill={TPAL.ink} />
          <Follower id={id} x={94} y={206 - 34 - h(rot) * 2.6} top={36} />
          <T x={94} y={302} size={12.5} color={TPAL.muted}>
            {checked ? `giro; ${Math.round(rot)}°` : "leva parada; 0°"}
          </T>

          <T x={226} y={26} size={12.5} bold anchor="start" color={TPAL.muted}>
            altura del seguidor en una vuelta
          </T>
          <rect x={q(GX(3.7))} y={GY(0) - 7} width={q(GX(7.3) - GX(3.7))} height={14} rx={7} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.2} />
          <circle cx={GX(2)} cy={GY(3)} r={12} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
          {[0, 1, 2, 3].map((lv) => (
            <g key={lv}>
              <line x1={GX(0)} x2={GX(8)} y1={GY(lv)} y2={GY(lv)} stroke={TPAL.blueprintGrid} strokeWidth={1} />
              <T x={214} y={GY(lv) + 4} size={11.5} anchor="end" color={TPAL.muted}>
                {String(lv * STEP_MM)}
              </T>
            </g>
          ))}
          <path d={line} fill="none" stroke={TPAL.copperDark} strokeWidth={2.4} pointerEvents="none" />
          {checked && <line x1={q(GX(rot / 45))} x2={q(GX(rot / 45))} y1={52} y2={184} stroke={TPAL.accent} strokeWidth={1.4} pointerEvents="none" />}
          {profile.map((v, k) => (
            <g key={k}>
              {[0, 1, 2, 3].map((lv) => (
                <Press key={lv} label={`giro ${k * 45}°: altura ${lv * STEP_MM} mm`} pressed={v === lv} onPress={() => onChange(profile.map((o, i) => (i === k ? lv : o)))}>
                  <rect x={GX(k) - 14} y={GY(lv) - 17} width={28} height={34} fill="transparent" />
                  <circle cx={GX(k)} cy={GY(lv)} r={v === lv ? 6 : 2.6} fill={v === lv ? TPAL.accent : TPAL.steelDark} stroke={v === lv ? "#ffffff" : "none"} strokeWidth={1.4} />
                </Press>
              ))}
              <T x={GX(k)} y={204} size={11} color={TPAL.muted}>
                {`${k * 45}°`}
              </T>
            </g>
          ))}
          <T x={GX(8)} y={204} size={11} color={TPAL.muted}>
            360°
          </T>
          <SpecRow x={220} y={222} w={240} label="abierta 12 mm a 90°" value={checked ? `${profile[OPEN_AT] * STEP_MM} mm` : "sin probar"} status={st(open)} />
          <SpecRow x={220} y={249} w={240} label="cerrada de 180° a 315°" value={checked ? (shut ? "sí" : "no") : "sin probar"} status={st(shut)} />
          <SpecRow x={220} y={276} w={240} label={`cambios de ${MAX_JUMP} mm como máximo`} value={checked ? `${n(jump(profile))} mm` : "sin probar"} status={st(smooth)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L15LevasBielas() {
  const [state, setState] = useNotebookState("tec3-15", INITIAL, validate);
  const result = state.checked ? checkCam(state.profile) : null;
  const pages: NotebookPage[] = [
    { title: "Una leva en marcha", beats: 3, tutor: { say: ["Mira la distancia entre el eje y el borde de la leva: es lo que decide la altura del seguidor."] } },
    {
      title: "El perfil decide el movimiento",
      beats: 2,
      tutor: { say: ["La gráfica es la leva desenrollada: cada grado de giro tiene su altura."], doubts: [{ id: "cuarto", label: "¿Cuánto sube en 90°?", message: "Con la de corazón, la mitad: 15 de los 30 mm, porque tarda 180° en subir y lo hace a ritmo constante." }] },
    },
    {
      title: "Biela y manivela",
      beats: 3,
      tutor: { say: ["El pistón va de un extremo al otro mientras la manivela da media vuelta."], doubts: [{ id: "ciguenal", label: "¿Qué es un cigüeñal?", message: "Un eje con varias manivelas. En un motor de cuatro cilindros recibe el empuje de los cuatro pistones por turnos." }] },
    },
    { title: "¿Leva o biela?", beats: 2, tutor: { say: ["Si necesitas pausas, busca una leva. Si quieres convertir vaivén en giro, una biela."] } },
    {
      title: "Diseña la leva de una válvula",
      done: result?.ok === true,
      tutor: { say: ["Pulsa los puntos de la gráfica. La leva de la izquierda cambia de forma a la vez."], doubts: [{ id: "pista", label: "Dame una pista", message: "Coloca primero el punto de 90° arriba. Luego sube y baja en dos tramos, sin pasar de 8 mm de un punto al siguiente." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-15" title="Levas, bielas y manivelas" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; leva"
              title="Una leva en marcha"
              beat={beat}
              steps={[
                <p key="a">Una <strong>leva</strong> es una pieza que gira y no es redonda respecto a su eje.</p>,
                <p key="b">Al girar empuja al <strong>seguidor</strong>. El giro continuo se convierte en subida y bajada.</p>,
                <p key="c">La leva solo empuja. Para bajar sin separarse, el seguidor lleva un <strong>muelle</strong>.</p>,
              ]}
            >
              <CamScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; perfil"
              title="El perfil decide el movimiento"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Una <strong>excéntrica</strong> es un círculo con el eje desplazado. Si está a 15 mm del centro, el seguidor recorre el doble:</p>
                  <Formula tex={String.raw`\text{carrera} = 2 \cdot 15 = 30\ \text{mm}`} />
                </div>,
                <p key="b">La leva <strong>de corazón</strong> sube y baja siempre a la misma velocidad. Sirve, por ejemplo, para repartir el hilo en una bobina.</p>,
              ]}
            >
              <ProfileScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; biela-manivela"
              title="Biela y manivela"
              beat={beat}
              steps={[
                <p key="a">La <strong>manivela</strong> gira. La <strong>biela</strong> la une al pistón, que solo puede ir y venir.</p>,
                <div key="b">
                  <p>El recorrido es el doble del radio de la manivela:</p>
                  <Formula tex={String.raw`c = 2r = 2 \cdot 40 = 80\ \text{mm}`} />
                </div>,
                <Note key="c" tone="blue">Es reversible. En una bomba, el giro mueve el pistón; en un motor, el pistón hace girar el eje.</Note>,
              ]}
            >
              <CrankScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; comparar"
              title="¿Leva o biela?"
              beat={beat}
              steps={[
                <p key="a">Con una leva se elige cuándo sube, cuánto y cuánto tiempo espera. La biela-manivela repite siempre el mismo vaivén, pero también funciona al revés.</p>,
                <p key="b">En un motor de gasolina trabajan juntas: las bielas mueven el cigüeñal y las levas abren las válvulas.</p>,
              ]}
            >
              <ChooseScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseñar"
            title="Diseña la leva de una válvula"
            lead="La válvula debe abrirse 12 mm a 90° y estar cerrada de 180° a 315°. El resto del perfil lo decides tú."
            hint={`Pulsa la altura que quieres en cada ángulo. De un punto al siguiente puede cambiar ${MAX_JUMP} mm como máximo.`}
            action="Girar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <CamDesignScene state={state} onChange={(profile) => setState({ profile, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
