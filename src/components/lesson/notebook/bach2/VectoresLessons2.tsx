"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Arrow3, Axes3, Box3, Dot3, S0, pr } from "./VectoresLessons";
import { checkCoplanares, checkCuartoVertice, checkNormal, checkPerp3, checkTetraedro, checkVectorial, dot, es, mixto45, type V3 } from "./vec2b";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const v3 = (v: V3) => `(${v.map((c) => es(c)).join(", ")})`;
const Seg = ({ a, b, color = C.muted, dashed = false }: { a: V3; b: V3; color?: string; dashed?: boolean }) => {
  const [x1, y1] = pr(S0, a);
  const [x2, y2] = pr(S0, b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.4} strokeDasharray={dashed ? "4 3" : undefined} pointerEvents="none" />;
};
const Poly = ({ pts, color }: { pts: V3[]; color: string }) => <polygon points={pts.map((p) => pr(S0, p).join(",")).join(" ")} fill={`${color}22`} stroke={color} strokeWidth={1.6} pointerEvents="none" />;
/** Paralelepípedo de aristas u, v, w desde el origen. */
function Box({ u, v, w, color = C.secant }: { u: V3; v: V3; w: V3; color?: string }) {
  const O: V3 = [0, 0, 0];
  const pts = { O, u, v, w, uv: add(u, v), uw: add(u, w), vw: add(v, w), uvw: add(add(u, v), w) };
  const e: [V3, V3][] = [
    [pts.u, pts.uv],
    [pts.v, pts.uv],
    [pts.u, pts.uw],
    [pts.w, pts.uw],
    [pts.v, pts.vw],
    [pts.w, pts.vw],
    [pts.uv, pts.uvw],
    [pts.uw, pts.uvw],
    [pts.vw, pts.uvw],
  ];
  return (
    <g>
      {e.map(([a, b], i) => (
        <Seg key={i} a={a} b={b} color={color} dashed />
      ))}
    </g>
  );
}
function Sliders3({ vals, min, max, names, color, onChange, x0 = 340 }: { vals: number[]; min: number; max: number; names: string[]; color: string; onChange: (i: number, v: number) => void; x0?: number }) {
  return (
    <g>
      {vals.map((v, i) => (
        <Slider key={i} x0={x0} w={110} y={70 + i * 50} min={min} max={max} value={v} label={names[i]!} color={color} text={`${"xyz"[i]} = ${es(v)}`} onChange={(n) => onChange(i, n)} />
      ))}
    </g>
  );
}
const ints3 = (raw: unknown, fb: number, lo: number, hi: number) => Array.from({ length: 3 }, (_, i) => clamp(Array.isArray(raw) ? raw[i] : undefined, fb, lo, hi));

/* ── n2b-43 · Producto vectorial ── */
type SV = { w: number[]; checked: boolean };
export function V43Vectorial() {
  return (
    <FnLesson<SV>
      id="n2b-43"
      level={LEVEL}
      title="Producto vectorial: definición y cálculo"
      initial={{ w: [0, 0, 0], checked: false }}
      validate={(raw) => ({ w: ints3((raw as Partial<SV>)?.w, 0, -6, 6), checked: (raw as Partial<SV>)?.checked === true })}
      check={(s) => checkVectorial(s.w as V3)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Un vector perpendicular a los dos",
          say: "u × v es un vector perpendicular a u y a v, con el sentido de la regla de la mano derecha y de módulo |u||v| sen α.",
          doubt: ["¿Qué dice la mano derecha?", "Dedos de u hacia v: el pulgar marca el sentido de u × v."],
          text: [<p key="0">Dirección: perpendicular a u y v.</p>, <p key="1">Sentido: mano derecha.</p>, <Formula key="2" tex="|\vec u \times \vec v| = |\vec u|\,|\vec v|\sin\alpha" />],
          draw: (beat) => (
            <Svg label="Producto vectorial perpendicular">
              <Axes3 />
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
              {beat >= 1 && <Arrow3 to={[0, 0, 4]} color={C.point} label="u × v" />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cálculo",
          title: "Con un determinante",
          say: "Se calcula como un determinante con i, j, k en la primera fila y las componentes de u y v debajo.",
          doubt: ["¿Es un determinante de verdad?", "Es una regla para recordar las componentes: se desarrolla por la primera fila."],
          text: [<Formula key="0" tex="\vec u\times\vec v = \begin{vmatrix} \vec i & \vec j & \vec k \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix}" />, <p key="1">(1, 2, 3) × (1, 1, 1):</p>, <p key="2">= (−1, 2, −1).</p>],
          draw: () => (
            <Svg label="Dos vectores y su producto vectorial">
              <Axes3 />
              <Arrow3 to={[1, 2, 3]} color={BLUE} label="u" />
              <Arrow3 to={[1, 1, 1]} color={C.secant} label="v" />
              <Arrow3 to={[-1, 2, -1]} color={C.point} label="u × v" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · propiedades",
          title: "Propiedades",
          say: "No es conmutativo: v × u = −(u × v). Si u y v son paralelos, u × v = 0.",
          doubt: ["¿u × u?", "Es el vector nulo: un vector es paralelo a sí mismo."],
          text: [<Formula key="0" tex="\vec v\times\vec u = -(\vec u\times\vec v)" />, <p key="1">Paralelos: u × v = 0.</p>, <Note key="2" tone="red">Cambiar el orden cambia el sentido.</Note>],
          draw: () => (
            <Svg label="Sentidos opuestos">
              <Axes3 />
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
              <Arrow3 to={[0, 0, 3]} color={C.point} label="u × v" />
              <Arrow3 to={[0, 0, -3]} color={RED} label="v × u" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "construir u × v",
        say: "u = (2, 0, 0) y v = (0, 3, 0). Ajusta las componentes de w hasta que sea u × v.",
        hint: "Perpendicular al suelo, sentido por la mano derecha y módulo 2 · 3.",
        lead: (
          <>
            u = (2, 0, 0), v = (0, 3, 0). Ajusta <strong>w</strong> hasta que <strong>w = u × v</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: producto vectorial" group>
            <Axes3 />
            <Poly pts={[[0, 0, 0], [2, 0, 0], [2, 3, 0], [0, 3, 0]]} color={C.muted} />
            <Arrow3 to={[2, 0, 0]} color={BLUE} label="u" />
            <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
            <Arrow3 to={s.w as V3} color={ink} label={`w${v3(s.w as V3)}`} />
            <Sliders3 vals={s.w} min={-6} max={6} names={["Componente x de w", "Componente y de w", "Componente z de w"]} color={ink} onChange={(i, v) => set((q) => ({ ...q, w: q.w.map((x, t) => (t === i ? v : x)) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-44 · Áreas y vector normal ── */
const A44: V3 = [1, 0, 0];
const B44: V3 = [0, 2, 0];
const C44: V3 = [0, 0, 3];
export function V44Areas() {
  return (
    <FnLesson<SV>
      id="n2b-44"
      level={LEVEL}
      title="Áreas y vector perpendicular a un plano"
      initial={{ w: [1, 1, 1], checked: false }}
      validate={(raw) => ({ w: ints3((raw as Partial<SV>)?.w, 1, -2, 6), checked: (raw as Partial<SV>)?.checked === true })}
      check={(s) => checkNormal(s.w as V3)}
      theory={[
        {
          eyebrow: "Explicar · área",
          title: "El módulo es un área",
          say: "|u × v| es el área del paralelogramo que forman u y v; la mitad, la del triángulo.",
          doubt: ["¿Por qué?", "Base |u| por altura |v| sen α."],
          text: [<Formula key="0" tex="\text{Área paralelogramo} = |\vec u\times\vec v|" />, <Formula key="1" tex="\text{Área triángulo} = \tfrac12|\vec u\times\vec v|" />, <Note key="2" tone="blue">Base por altura.</Note>],
          draw: (beat) => (
            <Svg label="Paralelogramo de dos vectores">
              <Axes3 />
              <Poly pts={beat >= 1 ? [[0, 0, 0], [3, 0, 0], [3, 2, 2], [0, 2, 2]] : [[0, 0, 0], [3, 0, 0], [0, 2, 2]]} color={C.secant} />
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 2, 2]} color={C.secant} label="v" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · normal",
          title: "Un vector normal al plano",
          say: "u × v es perpendicular al plano que contiene a u y v: es un vector normal.",
          doubt: ["¿Para qué sirve?", "Para escribir la ecuación de un plano y para hallar perpendiculares."],
          text: [<p key="0">A(1, 0, 0), B(0, 2, 0), C(0, 0, 3).</p>, <p key="1">AB = (−1, 2, 0), AC = (−1, 0, 3).</p>, <Formula key="2" tex="\overrightarrow{AB}\times\overrightarrow{AC} = (6, 3, 2)" />],
          draw: (beat) => (
            <Svg label="Triángulo y su normal">
              <Axes3 />
              <Poly pts={[A44, B44, C44]} color={C.secant} />
              {beat >= 2 && <Arrow3 from={[1 / 3, 2 / 3, 1]} to={add([1 / 3, 2 / 3, 1], [1.2, 0.6, 0.4])} color={C.point} label="n" />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cálculo",
          title: "Área de un triángulo",
          say: "Con los vértices, se forman dos lados desde un mismo vértice, se multiplican vectorialmente y se divide el módulo entre 2.",
          doubt: ["¿Importa el vértice?", "No: cualquier par de lados desde un vértice común da el mismo área."],
          text: [<Formula key="0" tex="|(6, 3, 2)| = \sqrt{49} = 7" />, <Formula key="1" tex="\text{Área} = \tfrac72" />, <p key="2">= 3,5 unidades cuadradas.</p>],
          draw: () => (
            <Svg label="Área del triángulo">
              <Axes3 />
              <Poly pts={[A44, B44, C44]} color={C.tangent} />
              <Dot3 p={A44} color={BLUE} label="A" />
              <Dot3 p={B44} color={BLUE} label="B" />
              <Dot3 p={C44} color={BLUE} label="C" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el vector normal al triángulo",
        say: "A(1, 0, 0), B(0, 2, 0) y C(0, 0, 3). Ajusta n hasta que sea AB × AC.",
        hint: "AB = (−1, 2, 0), AC = (−1, 0, 3). Desarrolla el determinante con i, j, k.",
        lead: (
          <>
            Ajusta <strong>n</strong> hasta que sea <strong>AB × AC</strong>. Saldrá perpendicular al triángulo.
          </>
        ),
        draw: (s, set, ink) => {
          const n = s.w as V3;
          const ab: V3 = [-1, 2, 0];
          const ac: V3 = [-1, 0, 3];
          const g: V3 = [1 / 3, 2 / 3, 1];
          return (
            <Svg label="Reto: vector normal" group>
              <Axes3 />
              <Poly pts={[A44, B44, C44]} color={C.secant} />
              <Arrow3 from={g} to={add(g, n.map((c) => c * 0.25) as V3)} color={ink} label="n" />
              <T x={390} y={40} size={13} bold color={ink}>{`n·AB = ${es(dot(n, ab))} · n·AC = ${es(dot(n, ac))}`}</T>
              <Sliders3 vals={s.w} min={-2} max={6} names={["Componente x de n", "Componente y de n", "Componente z de n"]} color={ink} onChange={(i, v) => set((q) => ({ ...q, w: q.w.map((x, t) => (t === i ? v : x)) }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-45 · Producto mixto ── */
type SC = { c: number; checked: boolean };
export function V45Mixto() {
  return (
    <FnLesson<SC>
      id="n2b-45"
      level={LEVEL}
      title="Producto mixto"
      initial={{ c: 2, checked: false }}
      validate={(raw) => ({ c: clamp((raw as Partial<SC>)?.c, 2, -4, 4), checked: (raw as Partial<SC>)?.checked === true })}
      check={(s) => checkCoplanares(s.c)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Escalar por vectorial",
          say: "El producto mixto [u, v, w] = u · (v × w) es un número: el determinante de las tres filas de componentes.",
          doubt: ["¿Qué significa?", "Su valor absoluto es el volumen del paralelepípedo que forman los tres."],
          text: [<Formula key="0" tex="[\vec u, \vec v, \vec w] = \vec u\cdot(\vec v\times\vec w)" />, <Formula key="1" tex="= \begin{vmatrix} u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \\ w_1 & w_2 & w_3 \end{vmatrix}" />, <p key="2">[(1,2,3), (0,1,4), (5,6,0)] = 1.</p>],
          draw: () => (
            <Svg label="Paralelepípedo de tres vectores">
              <Axes3 />
              <Box u={[3, 0, 0]} v={[0, 3, 0]} w={[1, 1, 3]} />
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
              <Arrow3 to={[1, 1, 3]} color={C.tangent} label="w" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orden",
          title: "El orden importa al signo",
          say: "Intercambiar dos vectores cambia el signo del producto mixto (como permutar filas de un determinante).",
          doubt: ["¿Y si los rotamos?", "Rotar [u, v, w] → [v, w, u] no cambia el signo: son dos intercambios."],
          text: [<p key="0">[v, u, w] = −[u, v, w].</p>, <p key="1">[v, w, u] = [u, v, w].</p>, <Note key="2" tone="blue">Determinante con filas permutadas.</Note>],
          draw: () => (
            <Svg label="Ejes de coordenadas">
              <Axes3 />
              <Arrow3 to={[2, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 2, 0]} color={C.secant} label="v" />
              <Arrow3 to={[0, 0, 3]} color={C.tangent} label="w" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · coplanares",
          title: "Coplanares: producto mixto 0",
          say: "Si los tres vectores están en un plano, el paralelepípedo se aplasta y el producto mixto vale 0.",
          doubt: ["¿Es lo mismo que dependientes?", "Sí: tres vectores coplanares son linealmente dependientes."],
          text: [<p key="0">[u, v, w] = 0 ⇔ coplanares.</p>, <p key="1">Volumen 0.</p>, <Note key="2" tone="red">No forman base.</Note>],
          draw: () => (
            <Svg label="Vectores coplanares">
              <Axes3 />
              <Box u={[3, 0, 0]} v={[0, 3, 0]} w={[2, 2, 0]} color={RED} />
              <Arrow3 to={[2, 2, 0]} color={RED} label="w" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "tres vectores coplanares",
        say: "u = (1, 2, 3), v = (0, 1, 4) y w = (5, 6, c). Mueve c hasta que el producto mixto valga 0.",
        hint: "Desarrolla el determinante por la tercera fila o por la primera: sale c + 1.",
        lead: (
          <>
            u = (1, 2, 3), v = (0, 1, 4), w = (5, 6, <strong>c</strong>). Arrastra <strong>c</strong> hasta que sean <strong>coplanares</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: producto mixto" group>
            <Axes3 />
            <Arrow3 to={[1, 2, 3]} color={BLUE} label="u" />
            <Arrow3 to={[0, 1, 4]} color={C.secant} label="v" />
            <Arrow3 to={[5, 6, s.c].map((x) => x * 0.6) as V3} color={ink} label="w (escala 0,6)" />
            <T x={390} y={40} size={13} bold color={ink}>{`[u, v, w] = ${es(mixto45(s.c))}`}</T>
            <Slider x0={330} w={120} y={110} min={-4} max={4} value={s.c} label="Componente c de w" color={ink} text={`c = ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-46 · Volúmenes ── */
type SH = { h: number; checked: boolean };
export function V46Volumen() {
  return (
    <FnLesson<SH>
      id="n2b-46"
      level={LEVEL}
      title="Volumen de un paralelepípedo y de un tetraedro"
      initial={{ h: 1, checked: false }}
      validate={(raw) => ({ h: clamp((raw as Partial<SH>)?.h, 1, 1, 6), checked: (raw as Partial<SH>)?.checked === true })}
      check={(s) => checkTetraedro(s.h)}
      theory={[
        {
          eyebrow: "Explicar · paralelepípedo",
          title: "El valor absoluto del producto mixto",
          say: "El volumen del paralelepípedo es el valor absoluto del producto mixto de sus tres aristas desde un vértice.",
          doubt: ["¿Por qué valor absoluto?", "El producto mixto puede ser negativo según el orden; el volumen no."],
          text: [<Formula key="0" tex="V = \left|[\vec u, \vec v, \vec w]\right|" />, <p key="1">u = (3,0,0), v = (1,3,0), w = (1,1,3).</p>, <p key="2">V = 3 · 3 · 3 = 27.</p>],
          draw: () => (
            <Svg label="Paralelepípedo">
              <Axes3 />
              <Box u={[3, 0, 0]} v={[1, 3, 0]} w={[1, 1, 3]} />
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[1, 3, 0]} color={C.secant} label="v" />
              <Arrow3 to={[1, 1, 3]} color={C.tangent} label="w" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tetraedro",
          title: "El tetraedro es un sexto",
          say: "Un tetraedro con las mismas tres aristas tiene un sexto del volumen del paralelepípedo.",
          doubt: ["¿Por qué un sexto?", "Es un tercio de un prisma triangular, que es la mitad del paralelepípedo."],
          text: [<Formula key="0" tex="V_{\text{tetraedro}} = \tfrac16\left|[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}]\right|" />, <p key="1">A(0,0,0), B(2,0,0), C(0,3,0), D(0,0,4).</p>, <p key="2">V = 24/6 = 4.</p>],
          draw: () => (
            <Svg label="Tetraedro">
              <Axes3 />
              <Poly pts={[[0, 0, 0], [2, 0, 0], [0, 3, 0]]} color={BLUE} />
              <Poly pts={[[2, 0, 0], [0, 3, 0], [0, 0, 4]]} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · altura",
          title: "Despejar una altura",
          say: "Si se conoce el volumen y el área de la base, la altura sale de V = ⅓ · base · altura.",
          doubt: ["¿Y la distancia de un punto a un plano?", "Es la altura de un tetraedro: se calcula así en geometría métrica."],
          text: [<Formula key="0" tex="V = \tfrac13\,A_{\text{base}}\,h" />, <Formula key="1" tex="h = \dfrac{3V}{A_{\text{base}}}" />, <Note key="2" tone="green">Volumen ↔ distancia.</Note>],
          draw: () => (
            <Svg label="Altura de un tetraedro">
              <Axes3 />
              <Poly pts={[[0, 0, 0], [2, 0, 0], [0, 3, 0]]} color={BLUE} />
              <Seg a={[0, 0, 0]} b={[0, 0, 4]} color={C.point} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un tetraedro de volumen 4",
        say: "La base es el triángulo de vértices (0, 0, 0), (2, 0, 0) y (0, 3, 0). Sube el cuarto vértice por el eje z hasta que el volumen sea 4.",
        hint: "Área de la base: 2 · 3 / 2 = 3. V = ⅓ · 3 · h.",
        lead: (
          <>
            Base: (0,0,0), (2,0,0), (0,3,0). Sube <strong>D(0, 0, h)</strong> hasta que el <strong>volumen sea 4</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: volumen de un tetraedro" group>
            <Axes3 />
            <Poly pts={[[0, 0, 0], [2, 0, 0], [0, 3, 0]]} color={BLUE} />
            <Poly pts={[[2, 0, 0], [0, 3, 0], [0, 0, s.h]]} color={ink} />
            <Box3 p={[0, 0, s.h]} />
            <Dot3 p={[0, 0, s.h]} color={ink} label={`D(0, 0, ${s.h})`} />
            <Slider x0={330} w={120} y={110} min={1} max={6} value={s.h} label="Altura h" color={ink} text={`h = ${s.h}`} onChange={(h) => set((q) => ({ ...q, h }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-47 · Problemas (I): paralelogramos ── */
const A47: V3 = [1, 2, 3];
const B47: V3 = [2, 0, 1];
const C47: V3 = [4, 1, 0];
export function V47Paralelogramo() {
  return (
    <FnLesson<SV>
      id="n2b-47"
      level={LEVEL}
      title="Problemas con vectores: puntos y paralelogramos"
      initial={{ w: [1, 1, 1], checked: false }}
      validate={(raw) => ({ w: ints3((raw as Partial<SV>)?.w, 1, 0, 5), checked: (raw as Partial<SV>)?.checked === true })}
      check={(s) => checkCuartoVertice(s.w as V3)}
      theory={[
        {
          eyebrow: "Explicar · herramientas",
          title: "Tres herramientas",
          say: "Vector entre dos puntos, punto medio y baricentro: con ellos se resuelven muchos problemas de puntos.",
          doubt: ["¿Qué es el baricentro?", "La media de las coordenadas de los tres vértices del triángulo."],
          text: [<Formula key="0" tex="\overrightarrow{AB} = B - A" />, <Formula key="1" tex="M = \tfrac{A + B}{2}" />, <Formula key="2" tex="G = \tfrac{A + B + C}{3}" />],
          draw: () => (
            <Svg label="Triángulo y baricentro">
              <Axes3 />
              <Poly pts={[[0, 0, 0], [3, 6, 0].map((c) => c / 2) as V3, [3, 0, 9].map((c) => c / 2) as V3]} color={C.secant} />
              <Dot3 p={[1, 1, 1.5]} color={C.point} label="G" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · paralelogramo",
          title: "El cuarto vértice",
          say: "En un paralelogramo ABCD, AB = DC. De ahí sale D = A + C − B.",
          doubt: ["¿Y si el orden es otro?", "Depende de qué vértices son consecutivos: hay tres paralelogramos posibles con tres puntos."],
          text: [<Formula key="0" tex="\overrightarrow{AB} = \overrightarrow{DC}" />, <Formula key="1" tex="D = A + C - B" />, <p key="2">A(1,2,3), B(2,0,1), C(4,1,0) → D(3,3,2).</p>],
          draw: () => (
            <Svg label="Paralelogramo ABCD">
              <Axes3 />
              <Poly pts={[A47, B47, C47, [3, 3, 2]]} color={C.tangent} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "Comprobar con vectores",
          say: "Para comprobar un paralelogramo basta ver que dos lados opuestos son el mismo vector.",
          doubt: ["¿Y las diagonales?", "Se cortan en su punto medio: también sirve para comprobar."],
          text: [<p key="0">AB = (1, −2, −2).</p>, <p key="1">DC = (1, −2, −2).</p>, <Note key="2" tone="green">Iguales: es un paralelogramo.</Note>],
          draw: () => (
            <Svg label="Lados opuestos iguales">
              <Axes3 />
              <Arrow3 from={A47} to={B47} color={BLUE} label="AB" />
              <Arrow3 from={[3, 3, 2]} to={C47} color={BLUE} label="DC" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "completar el paralelogramo",
        say: "A(1, 2, 3), B(2, 0, 1) y C(4, 1, 0) son vértices consecutivos del paralelogramo ABCD. Ajusta las coordenadas de D.",
        hint: "D = A + C − B.",
        lead: (
          <>
            A, B, C consecutivos. Ajusta las coordenadas de <strong>D</strong> para cerrar el <strong>paralelogramo</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const d = s.w as V3;
          return (
            <Svg label="Reto: cuarto vértice" group>
              <Axes3 />
              <Poly pts={[A47, B47, C47, d]} color={ink} />
              <Dot3 p={A47} color={BLUE} label="A" />
              <Dot3 p={B47} color={BLUE} label="B" />
              <Dot3 p={C47} color={BLUE} label="C" />
              <Dot3 p={d} color={ink} label={`D${v3(d)}`} />
              <Sliders3 vals={s.w} min={0} max={5} names={["Coordenada x de D", "Coordenada y de D", "Coordenada z de D"]} color={ink} onChange={(i, v) => set((q) => ({ ...q, w: q.w.map((x, t) => (t === i ? v : x)) }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-48 · Problemas (II) ── */
type SA = { a: number; checked: boolean };
export function V48Problemas() {
  const u: V3 = [2, 1, -3];
  return (
    <FnLesson<SA>
      id="n2b-48"
      level={LEVEL}
      title="Problemas con vectores: áreas, volúmenes y perpendicularidad"
      initial={{ a: -2, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, -2, -4, 4), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkPerp3(s.a)}
      theory={[
        {
          eyebrow: "Explicar · elegir",
          title: "Qué producto uso",
          say: "Escalar para ángulos y perpendicularidad; vectorial para áreas y normales; mixto para volúmenes y coplanaridad.",
          doubt: ["¿Y para paralelos?", "Componentes proporcionales, o producto vectorial nulo."],
          text: [<p key="0">u·v: ángulos, perpendiculares.</p>, <p key="1">u × v: áreas, normales.</p>, <p key="2">[u, v, w]: volúmenes, coplanares.</p>],
          draw: (beat) => (
            <Svg label="Tres productos">
              {["u · v", "u × v", "[u, v, w]"].map((t, i) => (
                <g key={t} opacity={beat >= i ? 1 : 0.15} pointerEvents="none">
                  <rect x={60 + i * 130} y={120} width={110} height={60} rx={12} fill={`${[BLUE, C.secant, C.tangent][i]}22`} stroke={[BLUE, C.secant, C.tangent][i]} strokeWidth={2} />
                  <T x={115 + i * 130} y={156} bold color={[BLUE, C.secant, C.tangent][i]}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · área",
          title: "Área de un triángulo",
          say: "Con A(1,2,0), B(3,2,1), C(1,5,2): AB × AC = (−3, −4, 6), de módulo √61. El área es √61/2.",
          doubt: ["¿Puedo dejarlo con raíz?", "Sí: √61/2 es exacto; ≈ 3,9 si se pide aproximado."],
          text: [<Formula key="0" tex="\overrightarrow{AB}\times\overrightarrow{AC} = (-3, -4, 6)" />, <Formula key="1" tex="|\cdot| = \sqrt{61}" />, <Formula key="2" tex="\text{Área} = \tfrac{\sqrt{61}}{2}" />],
          draw: () => (
            <Svg label="Triángulo en el espacio">
              <Axes3 />
              <Poly pts={[[1, 2, 0], [3, 2, 1], [1, 5, 2]]} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · perpendicular",
          title: "Un ángulo recto",
          say: "Para que dos vectores sean perpendiculares se iguala su producto escalar a 0 y se despeja.",
          doubt: ["¿Y si hay dos incógnitas?", "Hace falta otra condición: por ejemplo, el módulo."],
          text: [<Formula key="0" tex="(1, a, 1)\cdot(2, 1, -3) = 0" />, <p key="1">2 + a − 3 = 0.</p>, <p key="2">a = 1.</p>],
          draw: () => (
            <Svg label="Dos vectores perpendiculares">
              <Axes3 />
              <Arrow3 to={u} color={BLUE} label="u" />
              <Arrow3 to={[1, 1, 1]} color={C.tangent} label="v" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un vector perpendicular",
        say: "u = (2, 1, −3) y v = (1, a, 1). Mueve a hasta que sean perpendiculares.",
        hint: "u · v = 2 + a − 3.",
        lead: (
          <>
            u = (2, 1, −3), v = (1, <strong>a</strong>, 1). Arrastra <strong>a</strong> hasta que sean <strong>perpendiculares</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: vector perpendicular" group>
            <Axes3 />
            <Arrow3 to={u} color={BLUE} label="u" />
            <Arrow3 to={[1, s.a, 1]} color={ink} label={`v(1, ${es(s.a)}, 1)`} />
            <Slider x0={330} w={120} y={110} min={-4} max={4} value={s.a} label="Componente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Svg>
        ),
      }}
    />
  );
}
