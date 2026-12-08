"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Arrow3, Box3, Dot3, S0, pr } from "./VectoresLessons";
import { Line3, Patch, Space } from "./RectasPlanosLessons";
import { checkAnguloRectaPlano, checkPlanosPerp, checkProyRecta, checkProyeccion, checkSimetricoEje, checkSimetricoPlano, es, foot63 } from "./gm2b";
import type { V3 } from "./vec2b";

const at = (p: V3, v: V3, t: number): V3 => [p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]];
const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Segmento 3D, discontinuo si dashed. */
export function Seg3({ a, b, color = C.muted, dashed = true }: { a: V3; b: V3; color?: string; dashed?: boolean }) {
  const [x1, y1] = pr(S0, a);
  const [x2, y2] = pr(S0, b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.6} strokeDasharray={dashed ? "5 4" : undefined} pointerEvents="none" />;
}
/** Arco 3D de radio R desde la dirección u hacia la w (unitarias y perpendiculares), de 0 a ang radianes. */
function Arc3({ c = [0, 0, 0], u, w, ang, R = 1.4, color = C.point }: { c?: V3; u: V3; w: V3; ang: number; R?: number; color?: string }) {
  const n = 16;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const f = (ang * i) / n;
    const p = pr(S0, [c[0] + R * (Math.cos(f) * u[0] + Math.sin(f) * w[0]), c[1] + R * (Math.cos(f) * u[1] + Math.sin(f) * w[1]), c[2] + R * (Math.cos(f) * u[2] + Math.sin(f) * w[2])]);
    return `${r2(p[0])},${r2(p[1])}`;
  });
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={2} pointerEvents="none" />;
}
export const Floor = ({ color = C.secant }: { color?: string }) => <Patch p={[0, 0, 0]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={4} color={color} />;

/* ── n2b-61 · Ángulos entre rectas y entre recta y plano ── */
type SK = { k: number; checked: boolean };
export function G61Angulos() {
  return (
    <FnLesson<SK>
      id="n2b-61"
      level={LEVEL}
      title="Ángulo entre dos rectas y entre recta y plano"
      initial={{ k: 3, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SK>)?.k, 3, -3, 3), checked: (raw as Partial<SK>)?.checked === true })}
      check={(s) => checkAnguloRectaPlano(s.k)}
      theory={[
        {
          eyebrow: "Explicar · dos rectas",
          title: "El ángulo de los directores",
          say: "El ángulo entre dos rectas es el agudo que forman sus vectores directores. El valor absoluto asegura que sale agudo.",
          doubt: ["¿Y si las rectas se cruzan?", "Se usa igual: el ángulo depende solo de las direcciones."],
          text: [<Formula key="0" tex="\cos\alpha = \dfrac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}" />, <p key="1">(1, 1, 0) y (1, 0, 0): cos α = 1/√2.</p>, <p key="2">α = 45°.</p>],
          draw: (beat) => (
            <Space label="Ángulo entre dos rectas">
              <Arrow3 to={[0, 3, 0]} color={BLUE} label="v" />
              <Arrow3 to={[0, 3, 3]} color={C.secant} label="u" />
              {beat >= 1 && <Arc3 u={[0, 1, 0]} w={[0, 0, 1]} ang={Math.PI / 4} />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · recta y plano",
          title: "Con la normal, el seno",
          say: "El ángulo entre una recta y un plano es el que forma la recta con su proyección sobre el plano: el complementario del que forma con la normal. Por eso se usa el seno.",
          doubt: ["¿Por qué seno?", "cos(90° − α) = sen α."],
          text: [<Formula key="0" tex="\operatorname{sen}\alpha = \dfrac{|\vec n\cdot\vec v|}{|\vec n|\,|\vec v|}" />, <p key="1">v = (1, 1, 0), n = (0, 1, 0).</p>, <p key="2">sen α = 1/√2: α = 45°.</p>],
          draw: (beat) => (
            <Space label="Ángulo entre recta y plano">
              <Floor />
              <Arrow3 to={[0, 3, 2]} color={BLUE} label="r" />
              {beat >= 1 && <Seg3 a={[0, 0, 0]} b={[0, 3, 0]} />}
              {beat >= 1 && <Seg3 a={[0, 3, 0]} b={[0, 3, 2]} />}
              {beat >= 2 && <Arrow3 to={[0, 0, 3]} color={C.point} label="n" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · casos límite",
          title: "0° y 90°",
          say: "Si n · v = 0, la recta es paralela al plano o está en él: 0°. Si v es proporcional a n, la recta es perpendicular: 90°.",
          doubt: ["¿(0, 0, 1) y z = 0?", "v es la propia normal: 90°."],
          text: [<p key="0">n · v = 0: 0°.</p>, <p key="1">v ∥ n: 90°.</p>, <Note key="2" tone="blue">Entre medias, con el seno.</Note>],
          draw: () => (
            <Space label="Recta perpendicular a un plano">
              <Floor />
              <Arrow3 from={[1, 1, 0]} to={[1, 1, 3]} color={BLUE} label="r" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "inclinar la recta a 45°",
        say: "La recta r pasa por el origen con dirección (0, 1, k). Mueve k hasta que r forme 45° con el plano z = 0.",
        hint: "sen α = |k| / √(1 + k²) tiene que valer 1/√2.",
        lead: (
          <>
            r: dirección (0, 1, <strong>k</strong>). Inclínala con <strong>k</strong> hasta que forme <strong>45°</strong> con el plano z = 0.
          </>
        ),
        draw: (s, set, ink) => {
          const v: V3 = [0, 1, s.k];
          const L = 3.5 / Math.hypot(1, s.k);
          const ang = Math.atan(Math.abs(s.k));
          return (
            <Space label="Reto: ángulo de recta y plano" group>
              <Floor />
              <Seg3 a={[0, 0, 0]} b={[0, 3.5, 0]} />
              <Arrow3 to={sc(v, L)} color={ink} label="r" />
              {s.k !== 0 && <Arc3 u={[0, 1, 0]} w={[0, 0, Math.sign(s.k)]} ang={ang} R={1.5} color={ink} />}
              <Slider x0={330} w={120} y={110} min={-3} max={3} value={s.k} label="Inclinación k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-62 · Ángulo entre planos y perpendicularidad ── */
const N2: V3 = [3, -1, 1];
export function G62Planos() {
  return (
    <FnLesson<SK>
      id="n2b-62"
      level={LEVEL}
      title="Ángulo entre planos, paralelismo y perpendicularidad"
      initial={{ k: 0, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SK>)?.k, 0, -2, 6), checked: (raw as Partial<SK>)?.checked === true })}
      check={(s) => checkPlanosPerp(s.k)}
      theory={[
        {
          eyebrow: "Explicar · dos planos",
          title: "El ángulo de las normales",
          say: "El ángulo entre dos planos es el agudo que forman sus vectores normales.",
          doubt: ["¿Por qué las normales?", "Giran lo mismo que los planos: forman el mismo ángulo."],
          text: [<Formula key="0" tex="\cos\alpha = \dfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}" />, <p key="1">x = 0 y x + y = 0: (1, 0, 0) y (1, 1, 0).</p>, <p key="2">cos α = 1/√2: α = 45°.</p>],
          draw: () => (
            <Space label="Dos planos y sus normales">
              <Patch p={[0, 0, 0]} u={[0, 1, 0]} v={[0, 0, 1]} a={0} b={3} color={BLUE} />
              <Patch p={[0, 0, 0]} u={[-1, 1, 0]} v={[0, 0, 1]} a={0} b={3} color={C.secant} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · posiciones",
          title: "Paralelos y perpendiculares",
          say: "Dos planos son paralelos si sus normales son proporcionales, y perpendiculares si el producto escalar de las normales es 0.",
          doubt: ["¿Y recta y plano perpendiculares?", "El director de la recta es proporcional a la normal."],
          text: [<p key="0">n₁ ∥ n₂: paralelos.</p>, <Formula key="1" tex="\vec n_1\cdot\vec n_2 = 0" />, <p key="2">Perpendiculares.</p>],
          draw: () => (
            <Space label="Planos perpendiculares">
              <Floor color={BLUE} />
              <Patch p={[0, 0, 0]} u={[1, 0, 0]} v={[0, 0, 1]} a={0} b={3} color={C.secant} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Recta perpendicular a un plano",
          say: "La recta de director (2, 4, m) es perpendicular a x + 2y + 3z = 0 si (2, 4, m) es proporcional a (1, 2, 3).",
          doubt: ["¿Por qué no producto escalar 0?", "Eso daría paralela al plano. Perpendicular: proporcional a la normal."],
          text: [<p key="0">(2, 4, m) = 2(1, 2, 3).</p>, <p key="1">m = 6.</p>, <Note key="2" tone="green">Director ∥ normal.</Note>],
          draw: () => (
            <Space label="Recta perpendicular">
              <Patch p={[1, 1, -1]} u={[2, -1, 0]} v={[3, 0, -1]} a={-0.6} b={0.6} />
              <Line3 p={[1, 1, -1]} v={[1, 2, 3]} t0={-0.3} t1={1} color={C.point} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "planos perpendiculares",
        say: "π₁ tiene normal (1, k, 2) y π₂ tiene normal (3, −1, 1). Mueve k hasta que los dos planos sean perpendiculares.",
        hint: "Producto escalar de las normales igual a 0.",
        lead: (
          <>
            n₁ = (1, <strong>k</strong>, 2), n₂ = (3, −1, 1). Mueve <strong>k</strong> hasta que los planos sean <strong>perpendiculares</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: normales perpendiculares" group>
            <Arrow3 to={sc(N2, 1.1)} color={BLUE} label="n₂" />
            <Arrow3 to={sc([1, s.k, 2], 0.7)} color={ink} label="n₁" />
            <T x={390} y={40} size={13} bold color={ink}>{`n₁ = (1, ${es(s.k)}, 2)`}</T>
            <Slider x0={330} w={120} y={110} min={-2} max={6} value={s.k} label="Componente k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
          </Space>
        ),
      }}
    />
  );
}

/* ── n2b-63 · Proyección de un punto ── */
type SST = { s: number; t: number; checked: boolean };
const P63: V3 = [3, 1, 2];
const Plane63 = () => <Patch p={[1, 1, 1]} u={[1, -1, 0]} v={[1, 0, -1]} a={-1.5} b={1.8} />;
export function G63Proyeccion() {
  return (
    <FnLesson<SST>
      id="n2b-63"
      level={LEVEL}
      title="Proyección ortogonal de un punto"
      initial={{ s: -1, t: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SST>;
        return { s: clamp(r.s, -1, -2, 2), t: clamp(r.t, 1, -2, 2), checked: r.checked === true };
      }}
      check={(st) => checkProyeccion(st.s, st.t)}
      theory={[
        {
          eyebrow: "Explicar · sobre un plano",
          title: "La recta perpendicular",
          say: "Para proyectar P sobre un plano se traza la recta por P con dirección la normal y se corta con el plano. El corte F es la proyección.",
          doubt: ["¿Por qué la normal?", "Es la dirección perpendicular al plano."],
          text: [<p key="0">P(3, 1, 2), π: x + y + z − 3 = 0.</p>, <p key="1">(3 + t) + (1 + t) + (2 + t) − 3 = 0.</p>, <p key="2">t = −1: F(2, 0, 1).</p>],
          draw: (beat) => (
            <Space label="Proyección de un punto sobre un plano">
              <Plane63 />
              <Dot3 p={P63} color={C.point} label="P" />
              {beat >= 1 && <Line3 p={P63} v={[1, 1, 1]} t0={-1.6} t1={0.6} color={C.muted} />}
              {beat >= 2 && <Dot3 p={[2, 0, 1]} color={BLUE} label="F" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · sobre una recta",
          title: "El plano perpendicular",
          say: "Para proyectar P sobre una recta, se impone que PF sea perpendicular al director: PF · v = 0.",
          doubt: ["¿Otra forma?", "Cortar la recta con el plano perpendicular a ella que pasa por P."],
          text: [<p key="0">P(2, 3, 4), r: (1, 1, 1) + λ(1, 1, 0).</p>, <p key="1">(F − P) · v = (λ − 1) + (λ − 2) = 0.</p>, <p key="2">λ = 3/2: F(5/2, 5/2, 1).</p>],
          draw: () => (
            <Space label="Proyección sobre una recta">
              <Line3 p={[1, 1, 1]} v={[1, 1, 0]} t0={-1} t1={3} />
              <Dot3 p={[2, 3, 4]} color={C.point} label="P" />
              <Seg3 a={[2, 3, 4]} b={[2.5, 2.5, 1]} />
              <Dot3 p={[2.5, 2.5, 1]} color={BLUE} label="F" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · la clave",
          title: "Qué se impone",
          say: "En los dos casos, el segmento PF tiene que ser perpendicular a lo que se proyecta: paralelo a la normal del plano, o perpendicular al director de la recta.",
          doubt: ["¿F siempre existe?", "Sí: la proyección ortogonal es única."],
          text: [<p key="0">Plano: PF ∥ n.</p>, <p key="1">Recta: PF · v = 0.</p>, <Note key="2" tone="green">F es el punto más cercano.</Note>],
          draw: () => (
            <Space label="Segmento perpendicular">
              <Plane63 />
              <Dot3 p={P63} color={C.point} label="P" />
              <Seg3 a={P63} b={[2, 0, 1]} color={C.point} dashed={false} />
              <Dot3 p={[2, 0, 1]} color={BLUE} label="F" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el pie de la perpendicular",
        say: "Mueve el punto F por el plano x + y + z − 3 = 0 hasta que el segmento PF sea perpendicular al plano: F será la proyección de P(3, 1, 2).",
        hint: "PF tiene que ser proporcional a la normal (1, 1, 1).",
        lead: (
          <>
            Mueve <strong>F</strong> por el plano hasta que <strong>PF</strong> sea perpendicular a él.
          </>
        ),
        draw: (st, set, ink) => {
          const f = foot63(st.s, st.t);
          return (
            <Space label="Reto: proyección de un punto" group>
              <Plane63 />
              <Line3 p={P63} v={[1, 1, 1]} t0={-1.6} t1={0.6} color={C.muted} />
              <Dot3 p={P63} color={C.point} label="P" />
              <Seg3 a={P63} b={f} color={ink} dashed={false} />
              <Dot3 p={f} color={ink} label="F" />
              <Slider x0={330} w={120} y={90} min={-2} max={2} value={st.s} label="Mover F en s" color={ink} text={`s = ${es(st.s)}`} onChange={(s) => set((q) => ({ ...q, s }))} />
              <Slider x0={330} w={120} y={150} min={-2} max={2} value={st.t} label="Mover F en t" color={ink} text={`t = ${es(st.t)}`} onChange={(t) => set((q) => ({ ...q, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-64 · Proyección de una recta sobre un plano ── */
type SAB = { a: number; b: number; checked: boolean };
const P64: V3 = [1, 0, 0];
const V64: V3 = [1, 1, 1];
export function G64ProyRecta() {
  return (
    <FnLesson<SAB>
      id="n2b-64"
      level={LEVEL}
      title="Proyección de una recta sobre un plano"
      initial={{ a: 2, b: -1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: clamp(r.a, 2, -2, 2), b: clamp(r.b, -1, -2, 2), checked: r.checked === true };
      }}
      check={(s) => checkProyRecta(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · plano auxiliar",
          title: "Un plano perpendicular",
          say: "La proyección de r sobre π es el corte de π con el plano que contiene a r y es perpendicular a π. Su normal es v × n.",
          doubt: ["¿Por qué v × n?", "Es perpendicular a v (contiene a r) y a n (es perpendicular a π)."],
          text: [<Formula key="0" tex="\vec v\times\vec n" />, <p key="1">(1, 1, 1) × (0, 0, 1) = (1, −1, 0).</p>, <p key="2">Plano auxiliar: x − y − 1 = 0.</p>],
          draw: (beat) => (
            <Space label="Plano auxiliar">
              <Floor />
              <Line3 p={P64} v={V64} t0={0} t1={2} color={C.point} label="r" />
              {beat >= 1 && <Patch p={P64} u={[1, 1, 0]} v={[0, 0, 1]} a={0} b={2} color={BLUE} />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · la sombra",
          title: "La recta proyectada",
          say: "La proyección es la recta x − y = 1, z = 0: la sombra de r sobre el suelo si la luz cae perpendicular.",
          doubt: ["¿Su director?", "(1, 1, 0): el de r sin la componente z."],
          text: [<p key="0">z = 0, x − y = 1.</p>, <p key="1">Director (1, 1, 0).</p>, <Note key="2" tone="blue">La sombra de r.</Note>],
          draw: () => (
            <Space label="Recta y su proyección">
              <Floor />
              <Line3 p={P64} v={V64} t0={0} t1={2} color={C.point} label="r" />
              <Line3 p={P64} v={[1, 1, 0]} t0={-0.5} t1={2.5} color={BLUE} label="r′" />
              {[1, 2].map((t) => (
                <Seg3 key={t} a={at(P64, V64, t)} b={at(P64, [1, 1, 0], t)} />
              ))}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ángulo",
          title: "El ángulo con su proyección",
          say: "El ángulo entre r y π es el que forman r y su proyección r′.",
          doubt: ["¿Cuánto vale aquí?", "sen α = 1/√3: unos 35°."],
          text: [<Formula key="0" tex="\operatorname{sen}\alpha = \dfrac{1}{\sqrt 3}" />, <p key="1">α ≈ 35,26°.</p>, <Note key="2" tone="green">El mismo que con el seno.</Note>],
          draw: () => (
            <Space label="Ángulo de la recta con su proyección">
              <Floor />
              <Line3 p={P64} v={V64} t0={0} t1={2} color={C.point} />
              <Line3 p={P64} v={[1, 1, 0]} t0={0} t1={2.5} color={BLUE} />
              <Arc3 c={P64} u={[Math.SQRT1_2, Math.SQRT1_2, 0]} w={[0, 0, 1]} ang={Math.asin(1 / Math.sqrt(3))} R={1.3} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "dibujar la sombra",
        say: "La recta r: (1, 0, 0) + t(1, 1, 1) toca el suelo z = 0 en (1, 0, 0). Ajusta el director (a, b, 0) de la recta del suelo hasta que sea la proyección de r.",
        hint: "Las líneas discontinuas bajan cada punto de r en vertical hasta el suelo.",
        lead: (
          <>
            Ajusta el director <strong>(a, b, 0)</strong> hasta que la recta del suelo sea la <strong>proyección</strong> de r sobre z = 0.
          </>
        ),
        draw: (s, set, ink) => {
          const v: V3 = [s.a, s.b, 0];
          const zero = s.a === 0 && s.b === 0;
          const L = zero ? 0 : 3.5 / Math.hypot(s.a, s.b);
          return (
            <Space label="Reto: proyección de una recta" group>
              <Floor />
              <Line3 p={P64} v={V64} t0={0} t1={3} color={C.point} label="r" />
              {[1, 2, 3].map((t) => (
                <Seg3 key={t} a={at(P64, V64, t)} b={at(P64, [1, 1, 0], t)} />
              ))}
              {!zero && <Line3 p={P64} v={sc(v, L)} t0={-0.4} t1={1} color={ink} label="r′" />}
              <Dot3 p={P64} color={C.point} />
              <Slider x0={330} w={120} y={90} min={-2} max={2} value={s.a} label="Componente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              <Slider x0={330} w={120} y={150} min={-2} max={2} value={s.b} label="Componente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-65 · Simétrico respecto de un punto y de un plano ── */
type ST = { t: number; checked: boolean };
export function G65SimPlano() {
  return (
    <FnLesson<ST>
      id="n2b-65"
      level={LEVEL}
      title="Simétrico de un punto respecto de un punto y de un plano"
      initial={{ t: 1, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<ST>)?.t, 1, -3, 1), checked: (raw as Partial<ST>)?.checked === true })}
      check={(s) => checkSimetricoPlano(s.t)}
      theory={[
        {
          eyebrow: "Explicar · respecto de un punto",
          title: "El punto medio",
          say: "El simétrico P′ de P respecto de M es el punto tal que M es el punto medio de PP′. Despejando: P′ = 2M − P.",
          doubt: ["¿P(1, −1, 1) respecto de M(0, −1, 2)?", "2M − P = (−1, −1, 3)."],
          text: [<Formula key="0" tex="P′ = 2M - P" />, <p key="1">P(1, −1, 1), M(0, −1, 2).</p>, <p key="2">P′(−1, −1, 3).</p>],
          draw: () => (
            <Space label="Simétrico respecto de un punto">
              <Seg3 a={[1, -1, 1]} b={[-1, -1, 3]} color={C.muted} dashed={false} />
              <Dot3 p={[1, -1, 1]} color={C.point} label="P" />
              <Dot3 p={[0, -1, 2]} color={BLUE} label="M" />
              <Dot3 p={[-1, -1, 3]} color={C.tangent} label="P′" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · respecto de un plano",
          title: "Proyectar y duplicar",
          say: "Respecto de un plano: se proyecta P (punto F) y P′ es el simétrico de P respecto de F.",
          doubt: ["¿P(3, 1, 2) y x + y + z − 3 = 0?", "F(2, 0, 1), P′ = 2F − P = (1, −1, 0)."],
          text: [<p key="0">1. F: proyección de P.</p>, <p key="1">2. P′ = 2F − P.</p>, <p key="2">P′(1, −1, 0).</p>],
          draw: (beat) => (
            <Space label="Simétrico respecto de un plano">
              <Plane63 />
              <Dot3 p={P63} color={C.point} label="P" />
              <Dot3 p={[2, 0, 1]} color={BLUE} label="F" />
              {beat >= 1 && <Seg3 a={P63} b={[1, -1, 0]} />}
              {beat >= 2 && <Dot3 p={[1, -1, 0]} color={C.tangent} label="P′" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · plano de coordenadas",
          title: "Un caso rápido",
          say: "Respecto de un plano z = c solo cambia la z: queda a la misma distancia al otro lado.",
          doubt: ["¿P(2, 1, 4) respecto de z = 1?", "Está 3 por encima: P′ queda 3 por debajo, en z = −2."],
          text: [<p key="0">P(2, 1, 4), z = 1.</p>, <p key="1">4 − 1 = 3.</p>, <p key="2">P′(2, 1, −2).</p>],
          draw: () => (
            <Space label="Simétrico respecto de z = 1">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-0.5} b={3} />
              <Seg3 a={[2, 1, 4]} b={[2, 1, -2]} />
              <Dot3 p={[2, 1, 4]} color={C.point} label="P" />
              <Dot3 p={[2, 1, -2]} color={C.tangent} label="P′" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el simétrico al otro lado",
        say: "P(3, 1, 2) y π: x + y + z − 3 = 0. Mueve P′ por la recta perpendicular P + t(1, 1, 1) hasta que sea el simétrico de P respecto de π.",
        hint: "El punto medio de PP′ tiene que estar en el plano.",
        lead: (
          <>
            Mueve <strong>P′</strong> por la perpendicular hasta que sea el <strong>simétrico</strong> de P respecto de π.
          </>
        ),
        draw: (s, set, ink) => {
          const q = at(P63, [1, 1, 1], s.t);
          const m = at(P63, [1, 1, 1], s.t / 2);
          return (
            <Space label="Reto: simétrico respecto de un plano" group>
              <Plane63 />
              <Line3 p={P63} v={[1, 1, 1]} t0={-3.2} t1={1.2} color={C.muted} />
              <Dot3 p={P63} color={C.point} label="P" />
              {s.t !== 0 && <Dot3 p={m} color={C.muted} label="M" />}
              <Dot3 p={q} color={ink} label="P′" />
              <Slider x0={330} w={120} y={110} min={-3} max={1} value={s.t} label="Parámetro t" color={ink} text={`t = ${es(s.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-66 · Simétrico respecto de una recta ── */
const P66: V3 = [1, 3, 1];
export function G66SimRecta() {
  return (
    <FnLesson<SAB>
      id="n2b-66"
      level={LEVEL}
      title="Simétrico de un punto respecto de una recta"
      initial={{ a: 1, b: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: clamp(r.a, 1, -4, 4), b: clamp(r.b, 2, -4, 4), checked: r.checked === true };
      }}
      check={(s) => checkSimetricoEje(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Pie de la perpendicular y punto medio",
          say: "Es el mismo procedimiento que con el plano: se halla el pie F de la perpendicular desde P a la recta y P′ = 2F − P.",
          doubt: ["¿Qué cambia?", "Solo cómo se calcula F: con PF · v = 0."],
          text: [<p key="0">1. F: proyección de P sobre r.</p>, <p key="1">2. P′ = 2F − P.</p>, <Note key="2" tone="blue">F es el punto medio.</Note>],
          draw: () => (
            <Space label="Simétrico respecto de una recta">
              <Line3 p={[1, 1, 1]} v={[1, 1, 0]} t0={-1} t1={3} />
              <Dot3 p={[2, 3, 4]} color={C.point} label="P" />
              <Dot3 p={[2.5, 2.5, 1]} color={BLUE} label="F" />
              <Seg3 a={[2, 3, 4]} b={[3, 2, -2]} />
              <Dot3 p={[3, 2, -2]} color={C.tangent} label="P′" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Con una recta cualquiera",
          say: "P(2, 3, 4) y r: (1, 1, 1) + λ(1, 1, 0). El pie es F(5/2, 5/2, 1).",
          doubt: ["¿P′?", "2F − P = (5 − 2, 5 − 3, 2 − 4) = (3, 2, −2)."],
          text: [<p key="0">F(5/2, 5/2, 1).</p>, <Formula key="1" tex="P′ = 2F - P" />, <p key="2">P′(3, 2, −2).</p>],
          draw: () => (
            <Space label="Simétrico calculado">
              <Line3 p={[1, 1, 1]} v={[1, 1, 0]} t0={-1} t1={3} />
              <Dot3 p={[3, 2, -2]} color={C.tangent} label="P′" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ejes",
          title: "Respecto de un eje",
          say: "Respecto del eje X, la x se queda igual y las otras dos cambian de signo.",
          doubt: ["¿Y si P está en la recta?", "Es su propio simétrico: distancia 0."],
          text: [<p key="0">Eje X: (x, y, z) → (x, −y, −z).</p>, <p key="1">Eje Y: (x, y, z) → (−x, y, −z).</p>, <p key="2">Eje Z: (x, y, z) → (−x, −y, z).</p>],
          draw: () => (
            <Space label="Simetría respecto del eje X">
              <Line3 p={[0, 0, 0]} v={[1, 0, 0]} t0={-1} t1={4} color={BLUE} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el simétrico respecto del eje X",
        say: "Coloca P′(1, a, b) para que sea el simétrico de P(1, 3, 1) respecto del eje X.",
        hint: "El punto medio de PP′ tiene que estar en el eje: y = 0 y z = 0.",
        lead: (
          <>
            Coloca <strong>P′(1, a, b)</strong> como simétrico de <strong>P(1, 3, 1)</strong> respecto del eje X.
          </>
        ),
        draw: (s, set, ink) => {
          const q: V3 = [1, s.a, s.b];
          const m: V3 = [1, (3 + s.a) / 2, (1 + s.b) / 2];
          return (
            <Space label="Reto: simétrico respecto de un eje" group>
              <Line3 p={[0, 0, 0]} v={[1, 0, 0]} t0={-1} t1={4} color={BLUE} />
              <Seg3 a={P66} b={q} />
              <Dot3 p={P66} color={C.point} label="P" />
              <Box3 p={q} color={ink} />
              <Dot3 p={m} color={C.muted} label="M" />
              <Dot3 p={q} color={ink} label="P′" />
              <Slider x0={330} w={120} y={90} min={-4} max={4} value={s.a} label="Coordenada a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q2) => ({ ...q2, a }))} />
              <Slider x0={330} w={120} y={150} min={-4} max={4} value={s.b} label="Coordenada b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q2) => ({ ...q2, b }))} />
            </Space>
          );
        },
      }}
    />
  );
}
