"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "./FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "./ProbabilidadLessons";
import { capital118, checkAportacion, checkCuota, checkDuplica, checkIPC, checkSimple, checkTAE, checkTasa, es, precio117, saldo120, tae } from "./fin1b";

const GREEN = C.tangent;

/** Escala de un gráfico de tiempo: años 0…n en horizontal y euros de lo a hi en vertical. */
const scale = (n: number, lo: number, hi: number, x0 = 70, x1 = 450, top = 50, bottom = 260) => ({
  X: (t: number) => x0 + (t / n) * (x1 - x0),
  Y: (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top),
  x0,
  x1,
  top,
  bottom,
});
type Scale = ReturnType<typeof scale>;

function Frame({ s, xs, ys, fmt = (v: number) => es(v), xLabel = "años" }: { s: Scale; xs: number[]; ys: number[]; fmt?: (v: number) => string; xLabel?: string }) {
  return (
    <g pointerEvents="none">
      <line x1={s.x0} x2={s.x1} y1={s.bottom} y2={s.bottom} stroke={C.muted} strokeWidth={1.6} />
      <line x1={s.x0} x2={s.x0} y1={s.top - 10} y2={s.bottom} stroke={C.muted} strokeWidth={1.6} />
      {ys.map((v) => (
        <g key={`y${v}`}>
          <line x1={s.x0} x2={s.x1} y1={s.Y(v)} y2={s.Y(v)} stroke="#e3e9f2" />
          <T x={s.x0 - 6} y={s.Y(v) + 4} anchor="end" size={11} color={C.muted}>
            {fmt(v)}
          </T>
        </g>
      ))}
      {xs.map((t) => (
        <T key={`x${t}`} x={s.X(t)} y={s.bottom + 16} size={11} color={C.muted}>
          {t}
        </T>
      ))}
      <T x={s.x1} y={s.bottom + 32} anchor="end" size={11} color={C.muted}>
        {xLabel}
      </T>
    </g>
  );
}

const Bar = ({ s, t, v, w = 24, color = BLUE, base, label }: { s: Scale; t: number; v: number; w?: number; color?: string; base?: number; label?: string }) => {
  const y0 = s.Y(base ?? 0);
  const y1 = s.Y(v);
  return (
    <g pointerEvents="none">
      <rect x={s.X(t) - w / 2} y={Math.min(y0, y1)} width={w} height={Math.abs(y0 - y1)} fill={`${color}55`} stroke={color} strokeWidth={1.8} />
      {label && (
        <T x={s.X(t)} y={Math.min(y0, y1) - 6} size={11} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
};

/** Deslizador horizontal con valores enteros de `min` a `max`. */
function Slider({ x0 = 80, w = 320, y = 300, min, max, value, label, color, onChange, show }: { x0?: number; w?: number; y?: number; min: number; max: number; value: number; label: string; color: string; onChange: (v: number) => void; show: (v: number) => string }) {
  const u = w / (max - min);
  const x = x0 + (value - min) * u;
  return (
    <g>
      <g pointerEvents="none">
        <line x1={x0} x2={x0 + w} y1={y} y2={y} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <T x={x0 - 8} y={y + 4} anchor="end" size={11} color={C.muted}>
          {show(min)}
        </T>
        <T x={x0 + w + 8} y={y + 4} anchor="start" size={11} color={C.muted}>
          {show(max)}
        </T>
      </g>
      <DraggablePoint x={x} y={y} label={label} color={color} step={u} onMove={(mx) => onChange(clamp(min + (mx - x0) / u, value, min, max))} />
    </g>
  );
}

const euro = (v: number, d = 0) => `${es(v, d)} €`;
const Dot = ({ x, y, color = BLUE, r = 4 }: { x: number; y: number; color?: string; r?: number }) => <circle cx={x} cy={y} r={r} fill={color} pointerEvents="none" />;

/* ── n1b-115 · Tasas y números índice ── */
type S115 = { y1: number; y2: number; checked: boolean };
export function Fi115Tasas() {
  const s = scale(2.6, 150, 250);
  return (
    <FnLesson<S115>
      id="n1b-115"
      title="Tasas y números índice"
      initial={{ y1: 200, y2: 200, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S115>;
        const even = (v: number) => v - (v % 2);
        return { y1: even(clamp(r.y1, 200, 150, 250)), y2: even(clamp(r.y2, 200, 150, 250)), checked: r.checked === true };
      }}
      check={(st) => checkIPC(st.y1, st.y2)}
      theory={[
        {
          eyebrow: "Explicar · tasas",
          title: "Una cantidad respecto a una referencia",
          say: "Una tasa compara lo que interesa con una cantidad de referencia: por cada 100 (%) o por cada 1 000 (‰). Así se comparan poblaciones de distinto tamaño.",
          doubt: ["¿Cómo paso de la tasa a la cantidad?", "Se divide la población entre 100 (o 1 000) y se multiplica por la tasa."],
          text: [<p key="0">Paro del 12 %: 12 parados de cada 100.</p>, <p key="1">Natalidad del 8 ‰ en 250 000 habitantes.</p>, <Formula key="2" tex="\tfrac{250\,000}{1\,000}\cdot 8 = 2\,000" />],
          draw: (beat) => (
            <Svg label="Cien personas, doce en paro">
              {Array.from({ length: 100 }, (_, i) => (
                <circle key={i} cx={120 + (i % 10) * 26} cy={50 + Math.floor(i / 10) * 24} r={8} fill={beat >= 1 && i < 12 ? `${RED}aa` : `${BLUE}44`} stroke={beat >= 1 && i < 12 ? RED : BLUE} pointerEvents="none" />
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · número índice",
          title: "Número índice",
          say: "Un número índice divide la medida actual entre la antigua. Por encima de 1 indica subida; por debajo, bajada.",
          doubt: ["¿Qué es el IPC?", "El índice de precios al consumo: compara el precio de una cesta de la compra con el de otra fecha."],
          text: [<Formula key="0" tex="\text{NI} = \dfrac{\text{actual}}{\text{antigua}}" />, <Formula key="1" tex="\dfrac{265}{250} = 1{,}06" />, <p key="2">Subida del 6 %.</p>],
          draw: (beat) => {
            const q = scale(2.6, 200, 280);
            return (
              <Svg label="Cesta de la compra en dos años">
                <Frame s={q} xs={[]} ys={[200, 220, 240, 260, 280]} fmt={(v) => euro(v)} xLabel="" />
                <Bar s={q} t={0.8} v={250} w={60} base={200} label="250 €" />
                {beat >= 1 && <Bar s={q} t={1.8} v={265} w={60} base={200} color={RED} label="265 €" />}
                {beat >= 2 && <T x={q.X(1.3)} y={q.top - 4} bold color={C.point}>NI = 1,06</T>}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · encadenar",
          title: "Las variaciones no se suman",
          say: "Si los precios suben un 3 % y luego un 2 %, la subida total no es un 5 %: se multiplican los índices.",
          doubt: ["¿Por qué no se suman?", "Porque el 2 % se calcula sobre el precio ya subido."],
          text: [<Formula key="0" tex="1{,}03 \cdot 1{,}02 = 1{,}0506" />, <p key="1">Subida acumulada: 5,06 %.</p>, <Note key="2" tone="blue">Cada porcentaje actúa sobre el resultado anterior.</Note>],
          draw: (beat) => {
            const q = scale(3.2, 95, 106);
            return (
              <Svg label="Dos subidas encadenadas">
                <Frame s={q} xs={[]} ys={[96, 98, 100, 102, 104, 106]} xLabel="" />
                <Bar s={q} t={0.6} v={100} w={50} base={95} label="100" />
                {beat >= 1 && <Bar s={q} t={1.6} v={103} w={50} base={95} color={RED} label="103" />}
                {beat >= 2 && <Bar s={q} t={2.6} v={105.06} w={50} base={95} color={GREEN} label="105,06" />}
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "sube un 10 % y baja un 10 %",
        say: "Un producto cuesta 200 €. Sube un 10 % y al año siguiente baja un 10 %. Arrastra las dos barras hasta sus precios.",
        hint: "El segundo 10 % se calcula sobre el precio ya subido.",
        lead: (
          <>
            Precio inicial <strong>200 €</strong>. Sube un <strong>10 %</strong> y luego baja un <strong>10 %</strong>. Arrastra las barras de los dos años.
          </>
        ),
        draw: (st, set, ink) => (
          <Svg label="Reto: variaciones encadenadas" group>
            <Frame s={s} xs={[0, 1, 2]} ys={[150, 175, 200, 225, 250]} fmt={(v) => euro(v)} />
            <line x1={s.x0} x2={s.x1} y1={s.Y(200)} y2={s.Y(200)} stroke={C.muted} strokeDasharray="5 4" pointerEvents="none" />
            <Bar s={s} t={0} v={200} w={40} base={150} label="200 €" />
            <Bar s={s} t={1} v={st.y1} w={40} base={150} color={ink} label={euro(st.y1)} />
            <Bar s={s} t={2} v={st.y2} w={40} base={150} color={ink} label={euro(st.y2)} />
            {(["y1", "y2"] as const).map((k, i) => (
              <DraggablePoint key={k} x={s.X(i + 1)} y={s.Y(st[k])} label={`Precio del año ${i + 1}`} color={ink} step={(s.Y(150) - s.Y(152))} onMove={(_, my) => set((q) => ({ ...q, [k]: Math.round(clamp(150 + ((s.Y(150) - my) / (s.Y(150) - s.Y(250))) * 100, q[k], 150, 250) / 2) * 2 }))} />
            ))}
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-116 · Interés simple ── */
type S116 = { t: number; checked: boolean };
export function Fi116Simple() {
  const s = scale(10.6, 0, 600);
  return (
    <FnLesson<S116>
      id="n1b-116"
      title="Interés simple"
      initial={{ t: 2, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<S116>)?.t, 2, 0, 10), checked: (raw as Partial<S116>)?.checked === true })}
      check={(st) => checkSimple(st.t)}
      theory={[
        {
          eyebrow: "Explicar · interés",
          title: "Capital, rédito e interés",
          say: "Al depositar un capital C se le presta al banco, que paga un porcentaje R anual: el rédito. En interés simple los intereses se cobran y no se reinvierten.",
          doubt: ["¿Qué es r?", "El rédito en tanto por uno: r = R/100."],
          text: [<Formula key="0" tex="I = \dfrac{C\cdot R\cdot t}{100} = C\,r\,t" />, <p key="1">50 000 € al 1,5 %: 750 € cada año.</p>, <p key="2">En 4 años: 3 000 €.</p>],
          draw: (beat) => {
            const q = scale(4.6, 0, 3200);
            return (
              <Svg label="Intereses de 50 000 euros al 1,5 por ciento">
                <Frame s={q} xs={[1, 2, 3, 4]} ys={[0, 1000, 2000, 3000]} fmt={(v) => euro(v)} />
                {[1, 2, 3, 4].map((t) => (beat >= 1 || t === 1 ? <Bar key={t} s={q} t={t} v={750 * t} w={40} color={GREEN} label={beat >= 2 ? euro(750 * t) : undefined} /> : null))}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · recta",
          title: "El interés crece en línea recta",
          say: "Cada año produce exactamente lo mismo, así que el interés es proporcional al tiempo: sus puntos están en una recta.",
          doubt: ["¿Y el capital total?", "C + I: también crece en línea recta, empezando en C."],
          text: [<p key="0">1 000 € al 5 %: 50 € por año.</p>, <Formula key="1" tex="I = 50\,t" />, <Note key="2" tone="green">Doble de tiempo, doble de interés.</Note>],
          draw: (beat) => (
            <Svg label="Interés simple en línea recta">
              <Frame s={s} xs={[0, 2, 4, 6, 8, 10]} ys={[0, 100, 200, 300, 400, 500, 600]} fmt={(v) => euro(v)} />
              {Array.from({ length: 10 }, (_, i) => <Dot key={i} x={s.X(i + 1)} y={s.Y(50 * (i + 1))} color={GREEN} />)}
              {beat >= 1 && <line x1={s.X(0)} y1={s.Y(0)} x2={s.X(10)} y2={s.Y(500)} stroke={GREEN} strokeWidth={2} strokeDasharray="6 4" pointerEvents="none" />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · meses",
          title: "El tiempo en meses",
          say: "El rédito es anual. Si el tiempo está en meses, se divide entre 12: en la fórmula aparece 1 200.",
          doubt: ["¿Y en días?", "Se divide entre 360 (año comercial): 36 000 en la fórmula."],
          text: [<Formula key="0" tex="I = \dfrac{C\cdot R\cdot m}{1\,200}" />, <p key="1">3 000 € al 6 % durante 8 meses.</p>, <Formula key="2" tex="I = \dfrac{3\,000\cdot 6\cdot 8}{1\,200} = 120" />],
          draw: (beat) => {
            const q = scale(12.6, 0, 200, 70, 450);
            return (
              <Svg label="Interés mes a mes">
                <Frame s={q} xs={[0, 4, 8, 12]} ys={[0, 60, 120, 180]} fmt={(v) => euro(v)} xLabel="meses" />
                {Array.from({ length: 12 }, (_, i) => <Bar key={i} s={q} t={i + 1} v={15 * (i + 1)} w={18} color={beat >= 2 && i === 7 ? C.point : GREEN} />)}
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "ganar 300 € a interés simple",
        say: "Se depositan 1 000 € al 5 % anual de interés simple. Arrastra el tiempo hasta que el interés acumulado sea 300 €.",
        hint: "Cada año produce 1 000 · 0,05 = 50 €.",
        lead: (
          <>
            <strong>1 000 €</strong> al <strong>5 %</strong> simple. Arrastra el <strong>tiempo</strong> hasta que los intereses sumen <strong>300 €</strong>.
          </>
        ),
        draw: (st, set, ink) => (
          <Svg label="Reto: interés simple" group>
            <Frame s={s} xs={[0, 2, 4, 6, 8, 10]} ys={[0, 100, 200, 300, 400, 500, 600]} fmt={(v) => euro(v)} />
            <line x1={s.x0} x2={s.x1} y1={s.Y(300)} y2={s.Y(300)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
            {Array.from({ length: st.t }, (_, i) => <Bar key={i} s={s} t={i + 1} v={50 * (i + 1)} w={20} color={ink} />)}
            <T x={260} y={40} bold color={ink}>{`t = ${st.t} años · I = ${euro(50 * st.t)}`}</T>
            <DraggablePoint x={s.X(st.t)} y={s.bottom} label="Tiempo en años" color={ink} step={s.X(1) - s.X(0)} onMove={(mx) => set((q) => ({ ...q, t: clamp((mx - s.x0) / (s.X(1) - s.X(0)), q.t, 0, 10) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-117 · Interés compuesto ── */
type S117 = { t: number; checked: boolean };
export function Fi117Compuesto() {
  const s = scale(20, 10, 50);
  return (
    <FnLesson<S117>
      id="n1b-117"
      title="Interés compuesto"
      initial={{ t: 5, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<S117>)?.t, 5, 0, 20), checked: (raw as Partial<S117>)?.checked === true })}
      check={(st) => checkDuplica(st.t)}
      theory={[
        {
          eyebrow: "Explicar · capitalizar",
          title: "Intereses sobre intereses",
          say: "En interés compuesto los intereses de cada periodo se suman al capital y producen intereses a su vez. Cada año se multiplica por 1 + r.",
          doubt: ["¿Qué es el montante?", "El capital que hay en cada momento, con los intereses ya sumados."],
          text: [<p key="0">1 000 € al 10 %.</p>, <p key="1">1 100 €, 1 210 €, 1 331 €…</p>, <Note key="2" tone="blue">Progresión geométrica de razón 1,1.</Note>],
          draw: (beat) => {
            const q = scale(3.6, 900, 1400);
            return (
              <Svg label="Montante año a año al 10 por ciento">
                <Frame s={q} xs={[0, 1, 2, 3]} ys={[900, 1000, 1100, 1200, 1300, 1400]} fmt={(v) => euro(v)} />
                {[1000, 1100, 1210, 1331].map((v, t) => (t <= beat + 1 ? <Bar key={t} s={q} t={t} v={v} w={40} base={900} color={t ? GREEN : BLUE} label={euro(v)} /> : null))}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "El montante",
          say: "Tras t años, M = C(1 + r)^t. Si se capitaliza n veces al año, el rédito de cada periodo es r/n y hay T periodos.",
          doubt: ["¿Simple o compuesto da más?", "A partir del primer año, el compuesto: la curva se separa de la recta."],
          text: [<Formula key="0" tex="M = C\,(1 + r)^t" />, <Formula key="1" tex="M = C\left(1 + \tfrac{r}{n}\right)^{T}" />, <p key="2">2 000 € al 5 %, 2 años: 2 205 €.</p>],
          draw: (beat) => {
            const q = scale(20, 1000, 3000);
            return (
              <Svg label="Interés simple frente a compuesto">
                <Frame s={q} xs={[0, 5, 10, 15, 20]} ys={[1000, 1500, 2000, 2500, 3000]} fmt={(v) => euro(v)} />
                <line x1={q.X(0)} y1={q.Y(1000)} x2={q.X(20)} y2={q.Y(2000)} stroke={BLUE} strokeWidth={2.4} pointerEvents="none" />
                {beat >= 1 && <path d={Array.from({ length: 21 }, (_, t) => `${t ? "L" : "M"}${q.X(t)},${q.Y(1000 * 1.05 ** t)}`).join(" ")} fill="none" stroke={GREEN} strokeWidth={2.6} pointerEvents="none" />}
                <T x={q.X(19)} y={q.Y(2000) + 18} anchor="end" size={12} bold color={BLUE}>simple</T>
                {beat >= 1 && <T x={q.X(19)} y={q.Y(2600) - 8} anchor="end" size={12} bold color={GREEN}>compuesto</T>}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · tiempo",
          title: "Calcular el tiempo",
          say: "Para despejar el tiempo, que está en el exponente, se toman logaritmos.",
          doubt: ["¿Y si sale decimal?", "Se redondea hacia arriba si se pregunta cuándo se alcanza."],
          text: [<Formula key="0" tex="t = \dfrac{\log M - \log C}{\log (1 + r)}" />, <p key="1">3 600 € al 3 % durante 25 años.</p>, <Formula key="2" tex="M = 3\,600\cdot 1{,}03^{25} \approx 7\,538" />],
          draw: () => {
            const q = scale(25, 3000, 8000);
            return (
              <Svg label="El regalo del abuelo">
                <Frame s={q} xs={[0, 5, 10, 15, 20, 25]} ys={[3000, 4000, 5000, 6000, 7000, 8000]} fmt={(v) => euro(v)} />
                <path d={Array.from({ length: 26 }, (_, t) => `${t ? "L" : "M"}${q.X(t)},${q.Y(3600 * 1.03 ** t)}`).join(" ")} fill="none" stroke={GREEN} strokeWidth={2.6} pointerEvents="none" />
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "cuándo se duplica el precio",
        say: "Un producto de 18 € sube un 5 % cada año. Arrastra el punto hasta el primer año en que su precio llega a 36 €.",
        hint: "t = log 2 / log 1,05. Busca el primer año entero que lo supera.",
        lead: (
          <>
            Precio <strong>18 €</strong>, sube un <strong>5 %</strong> al año. Arrastra el punto al <strong>primer año</strong> en que el precio se ha duplicado.
          </>
        ),
        draw: (st, set, ink) => (
          <Svg label="Reto: duplicar un precio" group>
            <Frame s={s} xs={[0, 5, 10, 15, 20]} ys={[10, 20, 30, 40, 50]} fmt={(v) => euro(v)} />
            <line x1={s.x0} x2={s.x1} y1={s.Y(36)} y2={s.Y(36)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
            <T x={s.x0 + 6} y={s.Y(36) - 6} anchor="start" size={11} color={C.secant}>36 €</T>
            {Array.from({ length: 21 }, (_, t) => <Dot key={t} x={s.X(t)} y={s.Y(precio117(t))} />)}
            <T x={260} y={36} bold color={ink}>{`t = ${st.t} · precio ≈ ${euro(precio117(st.t), 2)}`}</T>
            <DraggablePoint x={s.X(st.t)} y={s.Y(precio117(st.t))} label="Año" color={ink} step={s.X(1) - s.X(0)} onMove={(mx) => set((q) => ({ ...q, t: clamp((mx - s.x0) / (s.X(1) - s.X(0)), q.t, 0, 20) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-118 · Anualidades de capitalización ── */
type S118 = { a: number; checked: boolean };
export function Fi118Capitalizacion() {
  const s = scale(10.6, 0, 16000, 130, 450);
  const layers = (a: number, n: number, r: number) => Array.from({ length: n }, (_, k) => Array.from({ length: k + 1 }, (_, j) => a * (1 + r) ** (k + 1 - j)));
  return (
    <FnLesson<S118>
      id="n1b-118"
      title="Anualidades de capitalización"
      initial={{ a: 600, checked: false }}
      validate={(raw) => {
        const v = clamp((raw as Partial<S118>)?.a, 600, 500, 1500);
        return { a: v - (v % 100), checked: (raw as Partial<S118>)?.checked === true };
      }}
      check={(st) => checkAportacion(st.a)}
      theory={[
        {
          eyebrow: "Explicar · aportaciones",
          title: "Ahorrar con aportaciones fijas",
          say: "Al principio de cada año se aporta la misma cantidad a. Cada aportación crece a interés compuesto el tiempo que le queda.",
          doubt: ["¿Cuánto crece la primera?", "Está t años: a(1 + r)^t. La última solo un año: a(1 + r)."],
          text: [<p key="0">1 000 € al principio de cada año, al 10 %.</p>, <p key="1">Cada franja es una aportación con sus intereses.</p>, <Note key="2" tone="green">Las de abajo llevan más tiempo y han crecido más.</Note>],
          draw: (beat) => {
            const q = scale(4.6, 0, 5200);
            const L = layers(1000, 4, 0.1);
            return (
              <Svg label="Aportaciones apiladas año a año">
                <Frame s={q} xs={[1, 2, 3, 4]} ys={[0, 1000, 2000, 3000, 4000, 5000]} fmt={(v) => euro(v)} />
                {L.map((col, k) =>
                  col.map((v, j) => {
                    const b = col.slice(0, j).reduce((x, y) => x + y, 0);
                    return beat >= 1 || j === 0 ? <rect key={`${k}${j}`} x={q.X(k + 1) - 22} y={q.Y(b + v)} width={44} height={q.Y(b) - q.Y(b + v)} fill={`${[BLUE, GREEN, C.secant, C.point][j]}55`} stroke={[BLUE, GREEN, C.secant, C.point][j]} pointerEvents="none" /> : null;
                  }),
                )}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "El capital reunido",
          say: "Sumar los montantes es sumar una progresión geométrica de razón 1 + r: de ahí sale la fórmula.",
          doubt: ["¿Y si se aporta cada mes?", "Se usa r/n por periodo y T aportaciones."],
          text: [<Formula key="0" tex="C = \dfrac{a\,(1 + r)\left[(1 + r)^{t} - 1\right]}{r}" />, <p key="1">90 € cada trimestre, 20 años al 3 %.</p>, <p key="2">C ≈ 9 890 €, de ellos 7 200 aportados.</p>],
          draw: (beat) => {
            const q = scale(2.6, 0, 10000);
            return (
              <Svg label="Aportado frente a reunido">
                <Frame s={q} xs={[]} ys={[0, 2500, 5000, 7500, 10000]} fmt={(v) => euro(v)} xLabel="" />
                <Bar s={q} t={0.8} v={7200} w={70} label="aportado 7 200 €" />
                {beat >= 2 && <Bar s={q} t={1.8} v={9890} w={70} color={GREEN} label="reunido 9 890 €" />}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · despejar",
          title: "¿Cuánto hay que aportar?",
          say: "Si se conoce el capital que se quiere reunir, se despeja la aportación a de la misma fórmula.",
          doubt: ["¿Ahorran mucho los intereses?", "Para 18 000 € en 12 años al 3 %, la anualidad es 1 231 € en vez de 1 500 €."],
          text: [<Formula key="0" tex="a = \dfrac{r\,C}{(1 + r)\left[(1 + r)^t - 1\right]}" />, <p key="1">18 000 € en 12 años al 3 %.</p>, <Formula key="2" tex="a \approx 1\,231{,}38" />],
          draw: () => {
            const q = scale(2.6, 0, 1600);
            return (
              <Svg label="Anualidad con y sin intereses">
                <Frame s={q} xs={[]} ys={[0, 400, 800, 1200, 1600]} fmt={(v) => euro(v)} xLabel="" />
                <Bar s={q} t={0.8} v={1500} w={70} color={RED} label="sin intereses 1 500 €" />
                <Bar s={q} t={1.8} v={1231} w={70} color={GREEN} label="con intereses 1 231 €" />
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "reunir 12 000 € en 10 años",
        say: "Al principio de cada año se aporta lo mismo, al 4 % anual. Sube o baja la aportación, de 100 en 100 €, hasta la más pequeña con la que se reúnen 12 000 € en 10 años.",
        hint: "C = a · 1,04 · (1,04¹⁰ − 1)/0,04 ≈ 12,49 · a.",
        lead: (
          <>
            Aportación al principio de cada año, <strong>4 %</strong>, <strong>10 años</strong>. Arrastra la <strong>aportación</strong> hasta la más pequeña que reúne <strong>12 000 €</strong>.
          </>
        ),
        draw: (st, set, ink) => {
          const aY = (v: number) => 260 - (v / 1500) * 180;
          return (
            <Svg label="Reto: anualidades de capitalización" group>
              <Frame s={s} xs={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} ys={[0, 4000, 8000, 12000, 16000]} fmt={(v) => `${es(v / 1000)} mil`} />
              <line x1={s.x0} x2={s.x1} y1={s.Y(12000)} y2={s.Y(12000)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
              {Array.from({ length: 10 }, (_, k) => (
                <Bar key={k} s={s} t={k + 1} v={(st.a * 1.04 * (1.04 ** (k + 1) - 1)) / 0.04} w={20} color={k === 9 ? ink : BLUE} />
              ))}
              <g pointerEvents="none">
                <rect x={30} y={aY(st.a)} width={36} height={260 - aY(st.a)} fill={`${ink}44`} stroke={ink} strokeWidth={2} />
                <T x={48} y={278} size={11} bold color={ink}>a</T>
                <T x={290} y={34} bold color={ink}>{`a = ${euro(st.a)} · capital ≈ ${euro(capital118(st.a))}`}</T>
              </g>
              <DraggablePoint x={48} y={aY(st.a)} label="Aportación anual" color={ink} step={(100 / 1500) * 180} onMove={(_, my) => set((q) => ({ ...q, a: Math.round(clamp(((260 - my) / 180) * 1500, q.a, 500, 1500) / 100) * 100 }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-119 · TAE ── */
type S119 = { h: number; checked: boolean };
export function Fi119TAE() {
  return (
    <FnLesson<S119>
      id="n1b-119"
      title="Tasa anual equivalente (TAE)"
      initial={{ h: 285, checked: false }}
      validate={(raw) => ({ h: clamp((raw as Partial<S119>)?.h, 285, 280, 310), checked: (raw as Partial<S119>)?.checked === true })}
      check={(st) => checkTAE(st.h)}
      theory={[
        {
          eyebrow: "Explicar · nominal",
          title: "El rédito nominal engaña",
          say: "Si se capitaliza varias veces al año, los intereses del primer periodo ya producen intereses en el siguiente: se gana algo más que el rédito nominal.",
          doubt: ["¿Cuánto más?", "Con 600 € al 2 % trimestral, 12,09 € en vez de 12 €."],
          text: [<p key="0">600 € al 2 % nominal, capitalización trimestral.</p>, <Formula key="1" tex="600\left(1 + \tfrac{0{,}02}{4}\right)^4 \approx 612{,}09" />, <p key="2">Un solo pago anual daría 612 €.</p>],
          draw: (beat) => {
            const q = scale(4.6, 600, 613);
            const m = [600, 603, 606.015, 609.045, 612.09];
            return (
              <Svg label="Montante trimestre a trimestre">
                <Frame s={q} xs={[0, 1, 2, 3, 4]} ys={[600, 603, 606, 609, 612]} fmt={(v) => euro(v)} xLabel="trimestres" />
                {m.map((v, t) => (t <= (beat + 1) * 2 ? <Bar key={t} s={q} t={t} v={v} w={34} base={600} color={GREEN} /> : null))}
                {beat >= 2 && <line x1={q.x0} x2={q.x1} y1={q.Y(612)} y2={q.Y(612)} stroke={C.secant} strokeDasharray="6 4" pointerEvents="none" />}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · TAE",
          title: "La tasa anual equivalente",
          say: "La TAE es el rédito que, con un solo pago al año, da el mismo montante. Sirve para comparar productos con distinta periodicidad.",
          doubt: ["¿Puede ser menor que el nominal?", "No: con n = 1 coinciden y con n > 1 la TAE es mayor."],
          text: [<Formula key="0" tex="1 + \tfrac{\text{TAE}}{100} = \left(1 + \tfrac{r}{n}\right)^{n}" />, <p key="1">4 % nominal mensual.</p>, <Formula key="2" tex="\text{TAE} \approx 4{,}07\ \%" />],
          draw: (beat) => {
            const q = scale(4.6, 3.95, 4.1);
            return (
              <Svg label="TAE según el número de capitalizaciones">
                <Frame s={q} xs={[]} ys={[4, 4.05, 4.1]} fmt={(v) => `${es(v)} %`} xLabel="" />
                {[1, 2, 4, 12].map((n, i) => (i <= beat + 1 ? <Bar key={n} s={q} t={i + 0.8} v={tae(4, n)} w={50} base={3.95} color={GREEN} label={`n = ${n}`} /> : null))}
              </Svg>
            );
          },
        },
        {
          eyebrow: "Explicar · comparar",
          title: "Comparar dos cuentas",
          say: "A paga un 3 % anual; B, un 2,95 % nominal con capitalización mensual. Para compararlas, se calcula la TAE de B.",
          doubt: ["¿Entonces gana A?", "Sí, por poco: 3 % frente a 2,99 %."],
          text: [<p key="0">A: TAE = 3 %.</p>, <Formula key="1" tex="\text{B: } \left(1 + \tfrac{0{,}0295}{12}\right)^{12} - 1 \approx 2{,}99\ \%" />, <Note key="2" tone="blue">Conviene A.</Note>],
          draw: () => {
            const q = scale(2.6, 2.9, 3.05);
            return (
              <Svg label="TAE de dos cuentas">
                <Frame s={q} xs={[]} ys={[2.9, 2.95, 3, 3.05]} fmt={(v) => `${es(v)} %`} xLabel="" />
                <Bar s={q} t={0.8} v={3} w={70} base={2.9} label="A · 3 %" />
                <Bar s={q} t={1.8} v={tae(2.95, 12)} w={70} base={2.9} color={RED} label={`B · ${es(tae(2.95, 12))} %`} />
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "igualar la TAE de dos cuentas",
        say: "La cuenta A paga un 3 % anual. Mueve el rédito nominal de la cuenta B, con capitalización mensual, hasta el más bajo con el que rinde lo mismo que A.",
        hint: "Mira cuándo la TAE de B alcanza el 3 %, redondeada a centésimas.",
        lead: (
          <>
            A: <strong>3 %</strong> anual. B: capitalización <strong>mensual</strong>. Arrastra el rédito nominal de B hasta el <strong>más bajo</strong> con TAE del 3 %.
          </>
        ),
        draw: (st, set, ink) => {
          const q = scale(2.6, 2.8, 3.1, 70, 450, 50, 230);
          const t = tae(st.h / 100, 12);
          return (
            <Svg label="Reto: tasa anual equivalente" group>
              <Frame s={q} xs={[]} ys={[2.8, 2.9, 3, 3.1]} fmt={(v) => `${es(v)} %`} xLabel="" />
              <Bar s={q} t={0.8} v={3} w={70} base={2.8} label="A · TAE 3 %" />
              <Bar s={q} t={1.8} v={t} w={70} base={2.8} color={ink} label={`B · TAE ${es(t, 3)} %`} />
              <T x={240} y={276} size={13} bold color={ink}>{`Nominal de B: ${es(st.h / 100)} %`}</T>
              <Slider min={280} max={310} value={st.h} label="Rédito nominal de B" color={ink} show={(v) => `${es(v / 100)} %`} onChange={(h) => set((s0) => ({ ...s0, h }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-120 · Anualidades de amortización ── */
type S120 = { a: number; checked: boolean };
export function Fi120Amortizacion() {
  const s = scale(5.6, -2000, 11000);
  return (
    <FnLesson<S120>
      id="n1b-120"
      title="Anualidades de amortización"
      initial={{ a: 2000, checked: false }}
      validate={(raw) => {
        const v = clamp((raw as Partial<S120>)?.a, 2000, 2000, 2600);
        return { a: v - (v % 50), checked: (raw as Partial<S120>)?.checked === true };
      }}
      check={(st) => checkCuota(st.a)}
      theory={[
        {
          eyebrow: "Explicar · amortizar",
          title: "Devolver una deuda con cuotas iguales",
          say: "Se paga una cuota fija al final de cada año. Cada año la deuda crece con los intereses y baja con la cuota, hasta quedar en 0.",
          doubt: ["¿Por qué baja cada vez más deprisa?", "Porque al deber menos, los intereses son menores y la cuota amortiza más."],
          text: [<p key="0">10 000 € al 5 % en 5 años.</p>, <p key="1">Cuota ≈ 2 309,75 €.</p>, <Note key="2" tone="green">Tras la 5.ª cuota, la deuda es 0.</Note>],
          draw: (beat) => (
            <Svg label="Deuda pendiente año a año">
              <Frame s={s} xs={[0, 1, 2, 3, 4, 5]} ys={[0, 2500, 5000, 7500, 10000]} fmt={(v) => euro(v)} />
              {saldo120(2309.75).map((v, t) => (t <= beat * 2 + 1 ? <Bar key={t} s={s} t={t} v={Math.max(0, v)} w={34} color={RED} /> : null))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "La cuota de amortización",
          say: "Se iguala lo que crece la deuda, D(1 + r)^t, con lo que suman las cuotas capitalizadas. Despejando sale la cuota.",
          doubt: ["¿Y al revés?", "Conocida la cuota, D = a[(1 + r)^t − 1] / [r(1 + r)^t]."],
          text: [<Formula key="0" tex="a = \dfrac{D\,r\,(1 + r)^{t}}{(1 + r)^{t} - 1}" />, <p key="1">Coche de 1 800 € al 2 %, 24 cuotas mensuales.</p>, <p key="2">a ≈ 76,57 €.</p>],
          draw: () => (
            <Svg label="Deuda pendiente año a año">
              <Frame s={s} xs={[0, 1, 2, 3, 4, 5]} ys={[0, 2500, 5000, 7500, 10000]} fmt={(v) => euro(v)} />
              {saldo120(2309.75).map((v, t) => <Bar key={t} s={s} t={t} v={Math.max(0, v)} w={34} color={RED} label={euro(Math.max(0, v))} />)}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · hipoteca",
          title: "Lo que se paga de más",
          say: "En una hipoteca larga, los intereses suman mucho: se devuelve bastante más de lo que se pidió.",
          doubt: ["¿Cómo se calcula?", "Cuota por número de cuotas, menos la deuda."],
          text: [<p key="0">72 000 € al 2 %, 240 cuotas mensuales.</p>, <p key="1">a ≈ 364,24 €.</p>, <Formula key="2" tex="240 \cdot 364{,}24 \approx 87\,417" />],
          draw: (beat) => {
            const q = scale(2.6, 0, 100000);
            return (
              <Svg label="Prestado frente a devuelto">
                <Frame s={q} xs={[]} ys={[0, 25000, 50000, 75000, 100000]} fmt={(v) => `${es(v / 1000)} mil`} xLabel="" />
                <Bar s={q} t={0.8} v={72000} w={70} label="prestado 72 000 €" />
                {beat >= 2 && <Bar s={q} t={1.8} v={87417} w={70} color={RED} label="devuelto 87 417 €" />}
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "saldar la deuda en 5 cuotas",
        say: "Se deben 10 000 € al 5 % anual y se pagan 5 cuotas iguales al final de cada año. Mueve la cuota, de 50 en 50 €, hasta la más pequeña que deja la deuda saldada.",
        hint: "Cada año: deuda · 1,05 − cuota. La cuota exacta está entre 2 300 y 2 350 €.",
        lead: (
          <>
            Deuda <strong>10 000 €</strong>, <strong>5 %</strong>, <strong>5 cuotas</strong> anuales. Arrastra la <strong>cuota</strong> hasta la más pequeña que salda la deuda.
          </>
        ),
        draw: (st, set, ink) => {
          const sal = saldo120(st.a);
          return (
            <Svg label="Reto: anualidades de amortización" group>
              <Frame s={s} xs={[0, 1, 2, 3, 4, 5]} ys={[-2000, 0, 2500, 5000, 7500, 10000]} fmt={(v) => euro(v)} />
              <line x1={s.x0} x2={s.x1} y1={s.Y(0)} y2={s.Y(0)} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
              {sal.map((v, t) => <Bar key={t} s={s} t={t} v={v} w={30} color={v < 0 ? GREEN : t === 5 ? ink : RED} />)}
              <T x={270} y={34} bold color={ink}>{`cuota ${euro(st.a)} · tras 5 años: ${euro(sal[5]!, 0)}`}</T>
              <Slider min={0} max={12} y={300} value={(st.a - 2000) / 50} label="Cuota anual" color={ink} show={(v) => euro(2000 + v * 50)} onChange={(v) => set((q) => ({ ...q, a: 2000 + v * 50 }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-121 · Problemas de matemática financiera ── */
type S121 = { r: number; checked: boolean };
export function Fi121Problemas() {
  const s = scale(20, 1, 4);
  const MODELS: [string, string, string, string][] = [
    ["Interés simple", "un capital", "se cobran", BLUE],
    ["Interés compuesto", "un capital", "se reinvierten", GREEN],
    ["Capitalización", "pagos al principio", "para reunir", C.secant],
    ["Amortización", "pagos al final", "para devolver", RED],
  ];
  return (
    <FnLesson<S121>
      id="n1b-121"
      title="Problemas de matemática financiera"
      initial={{ r: 2, checked: false }}
      validate={(raw) => ({ r: clamp((raw as Partial<S121>)?.r, 2, 1, 10), checked: (raw as Partial<S121>)?.checked === true })}
      check={(st) => checkTasa(st.r)}
      theory={[
        {
          eyebrow: "Explicar · modelos",
          title: "¿Qué fórmula uso?",
          say: "Hay cuatro modelos: un solo capital a interés simple o compuesto, y pagos iguales para reunir un capital o para devolver una deuda.",
          doubt: ["¿Cómo distingo capitalización y amortización?", "En la capitalización se ahorra y se paga al principio; en la amortización se devuelve una deuda y se paga al final."],
          text: [<p key="0">Un solo capital: simple o compuesto.</p>, <p key="1">Pagos iguales: capitalización o amortización.</p>, <Note key="2" tone="blue">Primero, identificar el modelo.</Note>],
          draw: (beat) => (
            <Svg label="Cuatro modelos financieros">
              {MODELS.map(([t, a, b, c], i) => (
                <g key={t} opacity={beat >= (i < 2 ? 0 : 1) ? 1 : 0.15} pointerEvents="none">
                  <rect x={30 + (i % 2) * 215} y={50 + Math.floor(i / 2) * 120} width={200} height={100} rx={12} fill={`${c}22`} stroke={c} strokeWidth={2} />
                  <T x={130 + (i % 2) * 215} y={88 + Math.floor(i / 2) * 120} bold color={c}>{t}</T>
                  <T x={130 + (i % 2) * 215} y={112 + Math.floor(i / 2) * 120} size={12}>{`${a} · ${b}`}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · método",
          title: "Tres preguntas",
          say: "¿Los intereses se cobran o se reinvierten? ¿Hay un ingreso único o pagos periódicos? Si hay pagos, ¿son al principio o al final?",
          doubt: ["¿Un precio que sube un 5 % al año?", "Es interés compuesto: cada subida actúa sobre el precio anterior."],
          text: [<p key="0">1. ¿Se cobran o se reinvierten?</p>, <p key="1">2. ¿Un ingreso o pagos?</p>, <p key="2">3. ¿Al principio o al final?</p>],
          draw: (beat) => (
            <Svg label="Preguntas para elegir el modelo">
              {["¿Se reinvierten?", "¿Pagos periódicos?", "¿Al principio?"].map((q, i) => (
                <g key={q} opacity={beat >= i ? 1 : 0.15} pointerEvents="none">
                  <rect x={140} y={50 + i * 84} width={200} height={56} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                  <T x={240} y={84 + i * 84} bold>{q}</T>
                  {i < 2 && <path d={`M240,${106 + i * 84} l0,26`} stroke={C.muted} strokeWidth={2} />}
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · duplicar",
          title: "¿Cuándo se duplica un capital?",
          say: "Con interés compuesto, el tiempo para duplicar no depende del capital, solo del rédito: t = log 2 / log(1 + r).",
          doubt: ["¿Hay un truco rápido?", "La regla del 72: unos 72/R años. Al 2 %, unos 36 (exacto: 35)."],
          text: [<Formula key="0" tex="(1 + r)^t = 2" />, <Formula key="1" tex="t = \dfrac{\log 2}{\log (1 + r)}" />, <p key="2">Al 2 %: 35 años. Al 3 %: 23,4.</p>],
          draw: (beat) => (
            <Svg label="Curvas de crecimiento al 2 y al 3 por ciento">
              <Frame s={s} xs={[0, 5, 10, 15, 20]} ys={[1, 2, 3, 4]} fmt={(v) => `${v}·C`} />
              <line x1={s.x0} x2={s.x1} y1={s.Y(2)} y2={s.Y(2)} stroke={C.secant} strokeDasharray="6 4" pointerEvents="none" />
              {[2, 3, 7].slice(0, beat + 1).map((r, i) => (
                <path key={r} d={Array.from({ length: 21 }, (_, t) => `${t ? "L" : "M"}${s.X(t)},${s.Y((1 + r / 100) ** t)}`).join(" ")} fill="none" stroke={[BLUE, GREEN, RED][i]} strokeWidth={2.4} pointerEvents="none" />
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "duplicar en 12 años",
        say: "Mueve el rédito anual, en números enteros, hasta el más bajo con el que un capital se duplica en 12 años a interés compuesto.",
        hint: "Mira si (1 + r)¹² llega a 2.",
        lead: (
          <>
            Arrastra el <strong>rédito</strong> hasta el más bajo con el que un capital se <strong>duplica en 12 años</strong>.
          </>
        ),
        draw: (st, set, ink) => {
          const f = (1 + st.r / 100) ** 12;
          return (
            <Svg label="Reto: rédito para duplicar" group>
              <Frame s={s} xs={[0, 4, 8, 12, 16, 20]} ys={[1, 2, 3, 4]} fmt={(v) => `${v}·C`} />
              <line x1={s.x0} x2={s.x1} y1={s.Y(2)} y2={s.Y(2)} stroke={C.secant} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
              <line x1={s.X(12)} x2={s.X(12)} y1={s.top} y2={s.bottom} stroke={C.muted} strokeDasharray="3 3" pointerEvents="none" />
              <path d={Array.from({ length: 21 }, (_, t) => `${t ? "L" : "M"}${s.X(t)},${s.Y(Math.min(4, (1 + st.r / 100) ** t))}`).join(" ")} fill="none" stroke={ink} strokeWidth={2.6} pointerEvents="none" />
              <Dot x={s.X(12)} y={s.Y(Math.min(4, f))} color={ink} r={6} />
              <T x={260} y={34} bold color={ink}>{`R = ${st.r} % · a los 12 años: ${es(f, 3)} · C`}</T>
              <Slider min={1} max={10} y={300} value={st.r} label="Rédito anual" color={ink} show={(v) => `${v} %`} onChange={(r) => set((q) => ({ ...q, r }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

