"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Arrow3, Dot3, S0, pr } from "./VectoresLessons";
import { Line3, Patch, Space } from "./RectasPlanosLessons";
import { Seg3 } from "./MetricaLessons";
import { checkDistPlanos, checkDistPuntoPlano, checkDistPuntoRecta, checkDistRectas, checkPuntoDistancia, checkTetraedro, es, raiz } from "./gm2b";
import { dot, type V3 } from "./vec2b";

const at = (p: V3, v: V3, t: number): V3 => [p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]];
/** Pie de X sobre el plano n · X + D = 0. */
const foot = (x: V3, n: V3, d: number): V3 => at(x, n, -(dot(n, x) + d) / dot(n, n));

/** Regla: segmento de longitud fija con dos topes, para comparar distancias sin números. */
function Ruler({ a, b, label }: { a: V3; b: V3; label: string }) {
  const [x1, y1] = pr(S0, a);
  const [x2, y2] = pr(S0, b);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = (-(y2 - y1) / len) * 6;
  const ny = ((x2 - x1) / len) * 6;
  const r = (v: number) => Math.round(v * 100) / 100;
  return (
    <g pointerEvents="none" stroke={C.tangent} strokeWidth={2.4}>
      <line x1={r(x1)} y1={r(y1)} x2={r(x2)} y2={r(y2)} />
      <line x1={r(x1 - nx)} y1={r(y1 - ny)} x2={r(x1 + nx)} y2={r(y1 + ny)} />
      <line x1={r(x2 - nx)} y1={r(y2 - ny)} x2={r(x2 + nx)} y2={r(y2 + ny)} />
      <T x={r((x1 + x2) / 2 + nx * 2)} y={r((y1 + y2) / 2 + ny * 2)} size={12} bold color={C.tangent}>
        {label}
      </T>
    </g>
  );
}

/* ── n2b-67 · Distancia de un punto a un plano ── */
type SD = { d: number; checked: boolean };
const P67: V3 = [1, 2, 3];
const N67: V3 = [2, 2, -1];
const U67: V3 = [1, -1, 0];
const W67: V3 = [1, 0, 2];
const Q67: V3 = [1, 1, 1];
const N69: V3 = [1, 2, 2];
export function G67DistPlano() {
  return (
    <FnLesson<SD>
      id="n2b-67"
      level={LEVEL}
      title="Distancia entre puntos y de un punto a un plano"
      initial={{ d: 5, checked: false }}
      validate={(raw) => ({ d: clamp((raw as Partial<SD>)?.d, 5, -14, 5), checked: (raw as Partial<SD>)?.checked === true })}
      check={(s) => checkDistPuntoPlano(s.d)}
      theory={[
        {
          eyebrow: "Explicar · dos puntos",
          title: "Distancia entre dos puntos",
          say: "La distancia entre dos puntos es el módulo del vector que los une.",
          doubt: ["¿A(1, 1, 3) y B(1, 1, 2)?", "AB = (0, 0, −1): distancia 1."],
          text: [<Formula key="0" tex="d(A, B) = |\overrightarrow{AB}|" />, <p key="1">A(1, 1, 3), B(1, 1, 2).</p>, <p key="2">d = 1.</p>],
          draw: () => (
            <Space label="Distancia entre dos puntos">
              <Seg3 a={[1, 1, 3]} b={[1, 1, 2]} color={C.point} dashed={false} />
              <Dot3 p={[1, 1, 3]} color={BLUE} label="A" />
              <Dot3 p={[1, 1, 2]} color={BLUE} label="B" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · punto y plano",
          title: "La fórmula",
          say: "La distancia de un punto a un plano se obtiene sustituyendo el punto en la ecuación, en valor absoluto, y dividiendo por el módulo de la normal.",
          doubt: ["¿Por qué funciona?", "Es la longitud de PF, con F la proyección de P sobre el plano."],
          text: [<Formula key="0" tex="d(P, \pi) = \dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}" />, <p key="1">P(1, 2, 3), 2x + 2y − z − 6 = 0.</p>, <p key="2">d = |2 + 4 − 3 − 6| / 3 = 1.</p>],
          draw: () => {
            const f = foot(P67, N67, -6);
            return (
              <Space label="Distancia de un punto a un plano">
                <Patch p={f} u={U67} v={W67} a={-1} b={1} />
                <Seg3 a={P67} b={f} color={C.point} dashed={false} />
                <Dot3 p={P67} color={C.point} label="P" />
                <Dot3 p={f} color={BLUE} label="F" />
              </Space>
            );
          },
        },
        {
          eyebrow: "Explicar · origen",
          title: "Distancia del origen",
          say: "Para el origen, la fórmula se queda en |D| dividido por el módulo de la normal.",
          doubt: ["¿x + 2y + 2z − 6 = 0?", "|−6| / 3 = 2."],
          text: [<Formula key="0" tex="d(O, \pi) = \dfrac{|D|}{\sqrt{A^2 + B^2 + C^2}}" />, <p key="1">x + 2y + 2z − 6 = 0.</p>, <p key="2">d = 6/3 = 2.</p>],
          draw: () => (
            <Space label="Distancia del origen a un plano">
              <Patch p={[2 / 3, 4 / 3, 4 / 3]} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} />
              <Seg3 a={[0, 0, 0]} b={[2 / 3, 4 / 3, 4 / 3]} color={C.point} dashed={false} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el plano a distancia 2",
        say: "El plano x + 2y + 2z + D = 0 se desliza al cambiar D. Muévelo hasta que quede a distancia 2 de Q(1, 1, 1): la regla verde mide 2.",
        hint: "|1 + 2 + 2 + D| / 3 = 2. Hay dos soluciones.",
        lead: (
          <>
            π: x + 2y + 2z + <strong>D</strong> = 0. Desliza π con <strong>D</strong> hasta que diste <strong>2</strong> de Q(1, 1, 1) (la regla verde mide 2).
          </>
        ),
        draw: (s, set, ink) => {
          const f = foot(Q67, N69, s.d);
          return (
            <Space label="Reto: plano a distancia dada" group>
              <Patch p={f} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.3} b={1.3} color={ink} />
              <Ruler a={Q67} b={at(Q67, N69, 2 / 3)} label="2" />
              <Ruler a={Q67} b={at(Q67, N69, -2 / 3)} label="2" />
              <Seg3 a={Q67} b={f} />
              <Dot3 p={Q67} color={C.point} label="Q" />
              <Slider x0={330} w={120} y={110} min={-14} max={5} value={s.d} label="Término D" color={ink} text={`D = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-68 · Distancia de un punto a una recta ── */
type ST = { t: number; checked: boolean };
const P68: V3 = [2, 1, 3];
export function G68DistRecta() {
  return (
    <FnLesson<ST>
      id="n2b-68"
      level={LEVEL}
      title="Distancia de un punto a una recta"
      initial={{ t: -1, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<ST>)?.t, -1, -1, 4), checked: (raw as Partial<ST>)?.checked === true })}
      check={(s) => checkDistPuntoRecta(s.t)}
      theory={[
        {
          eyebrow: "Explicar · producto vectorial",
          title: "Área entre base",
          say: "Si r pasa por A con director v, la distancia de P a r es el área del paralelogramo de AP y v dividida entre la base |v|.",
          doubt: ["¿Por qué?", "Área = base · altura, y la altura es la distancia."],
          text: [<Formula key="0" tex="d(P, r) = \dfrac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}" />, <p key="1">Altura del paralelogramo.</p>, <Note key="2" tone="blue">Base |v|.</Note>],
          draw: (beat) => (
            <Space label="Paralelogramo de AP y v">
              <Line3 p={[0, 0, 0]} v={[0, 1, 1]} t0={-1} t1={3.5} />
              <Arrow3 to={[0, 1, 1]} color={BLUE} label="v" />
              <Arrow3 to={P68} color={C.secant} label="AP" />
              {beat >= 1 && <polygon points={[[0, 0, 0], [0, 1, 1], [2, 2, 4], P68].map((p) => pr(S0, p as V3).join(",")).join(" ")} fill={`${C.secant}22`} stroke="none" pointerEvents="none" />}
              {beat >= 2 && <Seg3 a={P68} b={[0, 2, 2]} color={C.point} dashed={false} />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un cálculo",
          say: "P(2, 1, 3) y r: t(0, 1, 1). AP = (2, 1, 3), v = (0, 1, 1).",
          doubt: ["¿AP × v?", "(1 · 1 − 3 · 1, 3 · 0 − 2 · 1, 2 · 1 − 1 · 0) = (−2, −2, 2)."],
          text: [<p key="0">AP × v = (−2, −2, 2).</p>, <p key="1">|AP × v| = √12, |v| = √2.</p>, <p key="2">d = √6 ≈ 2,45.</p>],
          draw: () => (
            <Space label="Distancia de P a r">
              <Line3 p={[0, 0, 0]} v={[0, 1, 1]} t0={-1} t1={3.5} />
              <Dot3 p={P68} color={C.point} label="P" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · otra forma",
          title: "Proyectando",
          say: "También se puede proyectar P sobre r (punto F) y medir |PF|: F es el punto de la recta más cercano a P.",
          doubt: ["¿Cómo se halla F?", "Con PF · v = 0."],
          text: [<p key="0">F(0, t, t).</p>, <p key="1">(t − 1) + (t − 3) = 0: t = 2.</p>, <p key="2">|PF| = |(−2, 1, −1)| = √6.</p>],
          draw: () => (
            <Space label="Proyección de P sobre r">
              <Line3 p={[0, 0, 0]} v={[0, 1, 1]} t0={-1} t1={3.5} />
              <Seg3 a={P68} b={[0, 2, 2]} color={C.point} dashed={false} />
              <Dot3 p={P68} color={C.point} label="P" />
              <Dot3 p={[0, 2, 2]} color={BLUE} label="F" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el punto más cercano",
        say: "P(2, 1, 3) y r: t(0, 1, 1). Mueve F por la recta hasta el punto más cercano a P: el segmento PF tiene que ser lo más corto posible.",
        hint: "En el más cercano, PF es perpendicular a (0, 1, 1).",
        lead: (
          <>
            Mueve <strong>F</strong> por r hasta que <strong>|PF|</strong> sea la menor posible.
          </>
        ),
        draw: (s, set, ink) => {
          const f: V3 = [0, s.t, s.t];
          const d2 = 4 + (s.t - 1) ** 2 + (s.t - 3) ** 2;
          return (
            <Space label="Reto: distancia de un punto a una recta" group>
              <Line3 p={[0, 0, 0]} v={[0, 1, 1]} t0={-1.2} t1={4.2} label="r" />
              <Seg3 a={P68} b={f} color={ink} dashed={false} />
              <Dot3 p={P68} color={C.point} label="P" />
              <Dot3 p={f} color={ink} label="F" />
              <T x={390} y={40} size={13} bold color={ink}>{`|PF| ${raiz(d2)}`}</T>
              <Slider x0={330} w={120} y={110} min={-1} max={4} value={s.t} label="Parámetro t" color={ink} text={`t = ${es(s.t)}`} onChange={(t) => set((q) => ({ ...q, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-69 · Distancia entre planos y de recta a plano ── */
type SK = { k: number; checked: boolean };
const A69: V3 = [0, 0, 3];
export function G69DistPlanos() {
  return (
    <FnLesson<SK>
      id="n2b-69"
      level={LEVEL}
      title="Distancia entre planos paralelos y de una recta a un plano"
      initial={{ k: -6, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SK>)?.k, -6, -16, 6), checked: (raw as Partial<SK>)?.checked === true })}
      check={(s) => checkDistPlanos(s.k)}
      theory={[
        {
          eyebrow: "Explicar · se reduce a un punto",
          title: "Tomar un punto",
          say: "Si dos planos son paralelos, su distancia es la de un punto cualquiera de uno al otro. Si se cortan, la distancia es 0.",
          doubt: ["¿Y recta y plano paralelos?", "Igual: un punto de la recta y su distancia al plano."],
          text: [<p key="0">Planos paralelos: punto de uno al otro.</p>, <p key="1">Recta ∥ plano: punto de la recta al plano.</p>, <Note key="2" tone="blue">Si se cortan: 0.</Note>],
          draw: () => (
            <Space label="Dos planos paralelos">
              <Patch p={foot(A69, N69, -6)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} color={BLUE} />
              <Patch p={foot(A69, N69, 3)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} color={C.secant} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "Con la misma normal",
          say: "Con la misma normal, Ax + By + Cz + D₁ = 0 y Ax + By + Cz + D₂ = 0 distan |D₁ − D₂| entre el módulo de la normal.",
          doubt: ["¿x + 2y + 2z − 6 = 0 y x + 2y + 2z + 3 = 0?", "|−6 − 3| / 3 = 3."],
          text: [<Formula key="0" tex="d = \dfrac{|D_1 - D_2|}{\sqrt{A^2 + B^2 + C^2}}" />, <p key="1">|−6 − 3| / 3.</p>, <p key="2">d = 3.</p>],
          draw: () => (
            <Space label="Distancia entre planos">
              <Patch p={foot(A69, N69, -6)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} color={BLUE} />
              <Patch p={foot(A69, N69, 3)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} color={C.secant} />
              <Seg3 a={A69} b={foot(A69, N69, 3)} color={C.point} dashed={false} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · recta y plano",
          title: "Recta paralela a un plano",
          say: "r: t(1, −1, 0) es paralela a x + y + z − 3 = 0, porque n · v = 0. Su distancia es la del origen al plano.",
          doubt: ["¿Cuánto?", "|−3| / √3 = √3 ≈ 1,73."],
          text: [<p key="0">n · v = 1 − 1 + 0 = 0.</p>, <p key="1">d(O, π) = 3/√3.</p>, <p key="2">d = √3 ≈ 1,73.</p>],
          draw: () => (
            <Space label="Recta paralela a un plano">
              <Patch p={[1, 1, 1]} u={[1, -1, 0]} v={[1, 0, -1]} a={-1.5} b={1.5} />
              <Line3 p={[0, 0, 0]} v={[1, -1, 0]} t0={-2} t1={2} color={C.point} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "un plano a distancia 3",
        say: "π₁: x + 2y + 2z − 6 = 0. Desliza π₂: x + 2y + 2z + k = 0 hasta que los dos planos disten 3: la regla verde mide 3.",
        hint: "|k + 6| / 3 = 3. Hay dos soluciones.",
        lead: (
          <>
            π₂: x + 2y + 2z + <strong>k</strong> = 0. Desliza π₂ hasta que diste <strong>3</strong> de π₁ (la regla verde mide 3).
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: distancia entre planos" group>
            <Patch p={A69} u={[2, -1, 0]} v={[0, 1, -1]} a={-1} b={1} color={BLUE} />
            <Ruler a={A69} b={at(A69, N69, 1)} label="3" />
            <Ruler a={A69} b={at(A69, N69, -1)} label="3" />
            <Patch p={foot(A69, N69, s.k)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1} b={1} color={ink} />
            <Slider x0={330} w={120} y={110} min={-16} max={6} value={s.k} label="Término k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
          </Space>
        ),
      }}
    />
  );
}

/* ── n2b-70 · Distancia entre rectas ── */
type STL = { t: number; l: number; checked: boolean };
export function G70DistRectas() {
  return (
    <FnLesson<STL>
      id="n2b-70"
      level={LEVEL}
      title="Distancia entre dos rectas"
      initial={{ t: 0, l: 3, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<STL>;
        return { t: clamp(r.t, 0, -1, 4), l: clamp(r.l, 3, -1, 4), checked: r.checked === true };
      }}
      check={(s) => checkDistRectas(s.t, s.l)}
      theory={[
        {
          eyebrow: "Explicar · se cruzan",
          title: "Volumen entre área",
          say: "Si r y s se cruzan, la distancia es la altura del paralelepípedo de u, v y PQ: el volumen entre el área de la base.",
          doubt: ["¿Y si son paralelas?", "Un punto de una y su distancia a la otra. Si se cortan, 0."],
          text: [<Formula key="0" tex="d(r, s) = \dfrac{|[\vec u, \vec v, \overrightarrow{PQ}]|}{|\vec u\times\vec v|}" />, <p key="1">Volumen / área.</p>, <Note key="2" tone="blue">La altura.</Note>],
          draw: () => (
            <Space label="Dos rectas que se cruzan">
              <Line3 p={[0, 1, 0]} v={[1, 0, 0]} t0={-1} t1={4} label="r" />
              <Line3 p={[2, 0, 3]} v={[0, 1, 0]} t0={-1} t1={4} color={C.secant} label="s" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un cálculo",
          say: "r: t(1, 0, 0) y s: (0, 0, 5) + λ(0, 1, 0). u × v = (0, 0, 1) y PQ = (0, 0, 5).",
          doubt: ["¿Producto mixto?", "(0, 0, 1) · (0, 0, 5) = 5."],
          text: [<p key="0">[u, v, PQ] = 5.</p>, <p key="1">|u × v| = 1.</p>, <p key="2">d = 5.</p>],
          draw: () => (
            <Space label="Rectas a distancia 5">
              <Line3 p={[0, 0, 0]} v={[1, 0, 0]} t0={-1} t1={4} label="r" />
              <Line3 p={[0, 0, 5]} v={[0, 1, 0]} t0={-1} t1={4} color={C.secant} label="s" />
              <Seg3 a={[0, 0, 0]} b={[0, 0, 5]} color={C.point} dashed={false} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · perpendicular común",
          title: "El segmento más corto",
          say: "La distancia se alcanza en la perpendicular común: el único segmento PQ, con P en r y Q en s, perpendicular a las dos rectas.",
          doubt: ["¿Cómo se halla?", "PQ · u = 0 y PQ · v = 0: dos ecuaciones en t y λ."],
          text: [<p key="0">PQ · u = 0.</p>, <p key="1">PQ · v = 0.</p>, <Note key="2" tone="green">Perpendicular a las dos.</Note>],
          draw: () => (
            <Space label="Perpendicular común">
              <Line3 p={[0, 1, 0]} v={[1, 0, 0]} t0={-1} t1={4} label="r" />
              <Line3 p={[2, 0, 3]} v={[0, 1, 0]} t0={-1} t1={4} color={C.secant} label="s" />
              <Seg3 a={[2, 1, 0]} b={[2, 1, 3]} color={C.point} dashed={false} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "la perpendicular común",
        say: "r: (0, 1, 0) + t(1, 0, 0) y s: (2, 0, 3) + λ(0, 1, 0) se cruzan. Mueve P por r y Q por s hasta que PQ sea el segmento más corto.",
        hint: "PQ tiene que ser perpendicular a las dos rectas.",
        lead: (
          <>
            Mueve <strong>P</strong> por r y <strong>Q</strong> por s hasta que <strong>|PQ|</strong> sea la menor posible.
          </>
        ),
        draw: (s, set, ink) => {
          const p: V3 = [s.t, 1, 0];
          const q: V3 = [2, s.l, 3];
          const d2 = (2 - s.t) ** 2 + (s.l - 1) ** 2 + 9;
          return (
            <Space label="Reto: distancia entre rectas" group>
              <Line3 p={[0, 1, 0]} v={[1, 0, 0]} t0={-1.2} t1={4.2} label="r" />
              <Line3 p={[2, 0, 3]} v={[0, 1, 0]} t0={-1.2} t1={4.2} color={C.secant} label="s" />
              <Seg3 a={p} b={q} color={ink} dashed={false} />
              <Dot3 p={p} color={BLUE} label="P" />
              <Dot3 p={q} color={ink} label="Q" />
              <T x={390} y={30} size={13} bold color={ink}>{`|PQ| ${raiz(d2)}`}</T>
              <Slider x0={330} w={120} y={90} min={-1} max={4} value={s.t} label="Mover P (t)" color={BLUE} text={`t = ${es(s.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
              <Slider x0={330} w={120} y={150} min={-1} max={4} value={s.l} label="Mover Q (λ)" color={ink} text={`λ = ${es(s.l)}`} onChange={(l) => set((q2) => ({ ...q2, l }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-71 · Problemas métricos 1 ── */
type SA = { a: number; checked: boolean };
const N71: V3 = [1, 2, 2];
export function G71Problemas1() {
  return (
    <FnLesson<SA>
      id="n2b-71"
      level={LEVEL}
      title="Problemas métricos: ecuaciones con una incógnita"
      initial={{ a: 4, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, 4, -3, 8), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkPuntoDistancia(s.a)}
      theory={[
        {
          eyebrow: "Explicar · plantear",
          title: "La fórmula con una incógnita",
          say: "Muchos problemas piden un punto o un plano con una condición de distancia: se escribe la fórmula con la incógnita y se resuelve.",
          doubt: ["¿Por qué suele haber dos soluciones?", "Por el valor absoluto: un lado y el otro del plano."],
          text: [<Formula key="0" tex="\dfrac{|a - 3|}{3} = 1" />, <p key="1">a − 3 = 3 o a − 3 = −3.</p>, <p key="2">a = 6 o a = 0.</p>],
          draw: () => (
            <Space label="Dos puntos a la misma distancia">
              <Patch p={foot([3, 0, 0], N71, -3)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.2} b={1.2} />
              <Line3 p={[0, 0, 0]} v={[1, 0, 0]} t0={-1} t1={7} color={C.muted} />
              <Dot3 p={[0, 0, 0]} color={C.point} label="a = 0" />
              <Dot3 p={[6, 0, 0]} color={C.point} label="a = 6" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · planos",
          title: "Planos a una distancia",
          say: "Los planos x + 2y + 2z + D = 0 que distan 4 del origen cumplen |D| / 3 = 4: D = 12 o D = −12.",
          doubt: ["¿Cuántos son?", "Dos, uno a cada lado del origen."],
          text: [<Formula key="0" tex="\dfrac{|D|}{3} = 4" />, <p key="1">|D| = 12.</p>, <p key="2">D = ±12.</p>],
          draw: () => (
            <Space label="Dos planos a distancia 4 del origen">
              <Patch p={foot([0, 0, 0], N71, -6)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1} b={1} color={BLUE} />
              <Patch p={foot([0, 0, 0], N71, 6)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1} b={1} color={C.secant} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · parámetro",
          title: "Un parámetro en el plano",
          say: "Si el parámetro está en la normal, la ecuación ya no es lineal: hay que elevar al cuadrado.",
          doubt: ["¿mx + 3y + 4z = 0 a distancia √2 de (2, 0, 0)?", "|2m| / √(m² + 25) = √2: 4m² = 2m² + 50, m = 5."],
          text: [<Formula key="0" tex="\dfrac{|2m|}{\sqrt{m^2 + 25}} = \sqrt 2" />, <p key="1">2m² = 50.</p>, <p key="2">m = 5 (positivo).</p>],
          draw: () => (
            <Space label="Plano con un parámetro">
              <Patch p={[0, 0, 0]} u={[3, -5, 0]} v={[4, 0, -5]} a={-0.4} b={0.4} />
              <Dot3 p={[2, 0, 0]} color={C.point} label="(2, 0, 0)" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "un punto a distancia 1",
        say: "Mueve el punto (a, 0, 0) por el eje X hasta que diste 1 del plano x + 2y + 2z − 3 = 0. La regla verde, puesta sobre la perpendicular, mide 1.",
        hint: "|a − 3| / 3 = 1. Hay dos soluciones.",
        lead: (
          <>
            Mueve <strong>(a, 0, 0)</strong> hasta que diste <strong>1</strong> del plano: el segmento gris tiene que medir lo que la regla verde.
          </>
        ),
        draw: (s, set, ink) => {
          const x: V3 = [s.a, 0, 0];
          const f = foot(x, N71, -3);
          const side = Math.sign(dot(N71, x) - 3) || 1;
          return (
            <Space label="Reto: punto a distancia dada" group>
              <Patch p={foot([3, 0, 0], N71, -3)} u={[2, -1, 0]} v={[0, 1, -1]} a={-1.4} b={1.4} />
              <Line3 p={[0, 0, 0]} v={[1, 0, 0]} t0={-3.5} t1={8.5} color={C.muted} />
              <Ruler a={at(f, [0, 0, 1], 0.8)} b={at(at(f, N71, side / 3), [0, 0, 1], 0.8)} label="1" />
              <Seg3 a={x} b={f} color={C.muted} dashed={false} />
              <Dot3 p={x} color={ink} label={`(${es(s.a)}, 0, 0)`} />
              <Slider x0={330} w={120} y={110} min={-3} max={8} value={s.a} label="Coordenada a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-72 · Problemas métricos 2 ── */
const A72: V3 = [1, 0, 1];
const B72: V3 = [0, 1, 1];
const C72: V3 = [0, 0, 2];
export function G72Problemas2() {
  return (
    <FnLesson<SD>
      id="n2b-72"
      level={LEVEL}
      title="Problemas métricos: áreas, volúmenes y alturas"
      initial={{ d: 3, checked: false }}
      validate={(raw) => ({ d: clamp((raw as Partial<SD>)?.d, 3, -2, 6), checked: (raw as Partial<SD>)?.checked === true })}
      check={(s) => checkTetraedro(s.d)}
      theory={[
        {
          eyebrow: "Explicar · área",
          title: "Área de un triángulo",
          say: "El área de un triángulo ABC es la mitad del módulo de AB × AC.",
          doubt: ["¿Por qué la mitad?", "|AB × AC| es el área del paralelogramo; el triángulo es la mitad."],
          text: [<Formula key="0" tex="S = \tfrac12\,|\overrightarrow{AB}\times\overrightarrow{AC}|" />, <p key="1">AB × AC = (1, 1, 1).</p>, <p key="2">S = √3/2 ≈ 0,87.</p>],
          draw: () => (
            <Space label="Triángulo ABC">
              <polygon points={[A72, B72, C72].map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
              {[A72, B72, C72].map((p, i) => (
                <Dot3 key={i} p={p} color={BLUE} label={"ABC"[i]} />
              ))}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · volumen",
          title: "Volumen de un tetraedro",
          say: "El volumen del tetraedro ABCD es un sexto del valor absoluto del producto mixto de AB, AC y AD.",
          doubt: ["¿Por qué un sexto?", "El paralelepípedo se divide en seis tetraedros iguales."],
          text: [<Formula key="0" tex="V = \tfrac16\,|[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}]|" />, <p key="1">También V = ⅓ · área · altura.</p>, <Note key="2" tone="blue">Las dos tienen que coincidir.</Note>],
          draw: () => <Tetra d={5} />,
        },
        {
          eyebrow: "Explicar · altura",
          title: "La altura desde D",
          say: "La altura desde D es la distancia de D al plano ABC, o 3V entre el área de la base: los dos caminos dan lo mismo.",
          doubt: ["¿El plano ABC?", "Normal (1, 1, 1) por A: x + y + z − 2 = 0."],
          text: [<Formula key="0" tex="h = \dfrac{3V}{S}" />, <p key="1">h = d(D, ABC).</p>, <p key="2">Plano ABC: x + y + z − 2 = 0.</p>],
          draw: () => <Tetra d={5} height />,
        },
      ]}
      reto={{
        title: "un tetraedro de volumen ½",
        say: "A(1, 0, 1), B(0, 1, 1), C(0, 0, 2) y D(0, 0, d). Mueve D por el eje Z hasta que el tetraedro tenga volumen 1/2.",
        hint: "Área de la base √3/2, altura |d − 2| / √3.",
        lead: (
          <>
            Mueve <strong>D(0, 0, d)</strong> hasta que el tetraedro ABCD tenga <strong>volumen ½</strong>. Base: área √3/2.
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: volumen de un tetraedro" group>
            <Tetra d={s.d} height color={ink} />
            <Slider x0={330} w={120} y={110} min={-2} max={6} value={s.d} label="Altura de D (d)" color={ink} text={`d = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
          </Space>
        ),
      }}
    />
  );
}

function Tetra({ d, height = false, color = C.point }: { d: number; height?: boolean; color?: string }) {
  const D: V3 = [0, 0, d];
  const f = foot(D, [1, 1, 1], -2);
  return (
    <>
      <polygon points={[A72, B72, C72].map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
      {d !== 2 && [A72, B72, C72].map((p, i) => <Seg3 key={i} a={p} b={D} color={color} dashed={false} />)}
      {height && d !== 2 && <Seg3 a={D} b={f} />}
      {[A72, B72, C72].map((p, i) => (
        <Dot3 key={i} p={p} color={BLUE} label={"ABC"[i]} />
      ))}
      <Dot3 p={D} color={color} label="D" />
    </>
  );
}
