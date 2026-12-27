"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { mark } from "./fila";
import { Leccion } from "./programacion";
import { u } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 6. Pruebas, documentación y proyecto de taller. */

/** Pasos del montaje y minutos que cuesta deshacer cada uno para llegar a una avería anterior. */
export const STEPS = [
  { name: "soldar la placa", undo: 15 },
  { name: "cargar el programa", undo: 5 },
  { name: "cortar la caja", undo: 0 },
  { name: "montar en la caja", undo: 20 },
  { name: "sellar la tapa", undo: 90 },
] as const;
/** Averías del registro de la primera versión y el paso en que aparecen. */
export const FAULTS = [
  { name: "soldadura fría", at: 0 },
  { name: "error de programa", at: 1 },
  { name: "cable pellizcado", at: 3 },
  { name: "entra agua", at: 4 },
] as const;
export const TEST_MIN = 10;
export const LIMIT = 35;
export type Plan = { tests: boolean[] };

/** Minutos de desmontar cada avería al descubrirla; `null` si ninguna prueba la descubre. */
export function lossOf(p: Plan, at: number): number | null {
  const seen = p.tests.findIndex((on, k) => on && k >= at);
  return seen < 0 ? null : STEPS.slice(at + 1, seen + 1).reduce((sum, s) => sum + s.undo, 0);
}
export const totalOf = (p: Plan) => p.tests.filter(Boolean).length * TEST_MIN + FAULTS.reduce((sum, f) => sum + (lossOf(p, f.at) ?? 0), 0);

export function checkPlan(p: Plan) {
  const missed = FAULTS.find((f) => lossOf(p, f.at) === null);
  if (!p.tests.some(Boolean)) return { ok: false, message: "Sin ninguna prueba, las cuatro averías llegan al buzón. Coloca alguna entre los pasos." };
  if (missed) return { ok: false, message: "Nadie prueba el aviso terminado: con la primera lluvia entra agua. Hace falta una prueba al final." };
  const total = totalOf(p);
  if (lossOf(p, 3) !== 0) return { ok: false, message: "El cable pellizcado se descubre con la tapa ya sellada, y abrirla cuesta 90\u00a0minutos. Prueba antes de sellar." };
  if (total > LIMIT) {
    const tests = p.tests.filter(Boolean).length;
    return { ok: false, message: tests > 3 ? `Pierdes ${u(total, "min")}. Alguna prueba no descubre nada que justifique sus ${TEST_MIN}\u00a0minutos.` : `Pierdes ${u(total, "min")}. Alguna avería se descubre tarde y hay que desmontar para llegar a ella.` };
  }
  return { ok: true, message: `Las cuatro averías se descubren a tiempo y se pierden ${u(total, "min")}. Anótalo en el plan de montaje.` };
}

function PlanScene({ beat }: { beat: number }) {
  const rows = [
    ["cortar", "sierra", "40 min"],
    ["taladrar", "taladro", "15 min"],
    ["montar", "llave Allen", "30 min"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Plan con tareas, herramientas y tiempos" : "El tiempo total es de 85 minutos"}>
      {() => (
        <>
          <rect x={40} y={48} width={400} height={176} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <path d="M40,92 H440 M174,48 V224 M320,48 V224" stroke={TPAL.panelBorder} strokeWidth={2} />
          {["tarea", "herramienta", "tiempo"].map((h, k) => (
            <T key={h} x={[107, 247, 380][k]} y={77} size={17} bold color={TPAL.accent}>
              {h}
            </T>
          ))}
          {rows.map((r, k) =>
            r.map((c, j) => (
              <T key={c} x={[107, 247, 380][j]} y={122 + k * 40} size={18} bold={j === 0} color={j === 2 && beat ? TPAL.ok : TPAL.ink}>
                {c}
              </T>
            )),
          )}
          {beat >= 1 && (
            <T x={380} y={258} size={20} bold color={TPAL.ok}>
              85 min
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LateScene({ beat }: { beat: number }) {
  const rows = [
    { name: "recién soldado", v: 0 },
    { name: "montado en la caja", v: 25 },
    { name: "con la tapa sellada", v: 115 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Probar al soldar no obliga a desmontar nada" : "Cuanto más tarde aparece la avería, más hay que desmontar"}>
      {() => (
        <>
          <T x={240} y={42} size={17} bold color={TPAL.muted}>
            minutos perdidos en desmontar
          </T>
          {rows.slice(0, beat === 0 ? 1 : 3).map((r, k) => (
            <g key={r.name}>
              <T x={40} y={86 + k * 80} size={18} bold anchor="start">
                {r.name}
              </T>
              <rect x={40} y={96 + k * 80} width={Math.max(4, r.v * 2.8)} height={26} rx={3} fill={[TPAL.ok, TPAL.copperMid, TPAL.warn][k]} fillOpacity={0.75} />
              <T x={56 + Math.max(4, r.v * 2.8)} y={116 + k * 80} size={19} bold anchor="start" color={[TPAL.ok, TPAL.copperDark, TPAL.warn][k]}>
                {String(r.v)}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function DocsScene({ beat }: { beat: number }) {
  const docs = [
    { t: "planos", s: "fabricarlo" },
    { t: "lista de materiales", s: "comprar las piezas" },
    { t: "manual", s: "usarlo" },
    { t: "registro de fallos", s: "repararlo y mejorarlo" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Los planos y la lista de materiales permiten repetir el proyecto" : "El manual y el registro sirven a quien lo usa o lo repara"}>
      {() => (
        <>
          {docs.slice(0, beat === 0 ? 2 : 4).map((d, k) => (
            <g key={d.t}>
              <Caja x={138} y={62 + k * 64} w={200} h={46} size={17} text={d.t} color={k < 2 ? TPAL.blueprint : TPAL.accent} fill={k < 2 ? TPAL.blueprintSoft : TPAL.accentSoft} />
              <Flecha x1={244} y1={62 + k * 64} x2={286} y2={62 + k * 64} width={2.2} head={7} />
              <T x={298} y={68 + k * 64} size={17} bold anchor="start">
                {d.s}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function PlanBoard({ p, tested, onChange }: { p: Plan; tested: boolean; onChange: (p: Plan) => void }) {
  const res = checkPlan(p);
  const total = totalOf(p);
  const all = FAULTS.every((f) => lossOf(p, f.at) !== null);
  return (
    <Lienzo label={`Plan de montaje con ${p.tests.filter(Boolean).length} pruebas`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Pasos; minutos de deshacerlos" />
          {STEPS.map((s, k) => {
            const y = 28 + k * 56;
            const on = p.tests[k];
            return (
              <g key={s.name}>
                <rect x={12} y={y} width={220} height={27} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
                <T x={24} y={y + 18} size={13} bold anchor="start" color={TPAL.blueprintDark}>
                  {`${k + 1}. ${s.name}`}
                </T>
                <T x={222} y={y + 18} size={13} bold anchor="end" color={TPAL.muted}>
                  {String(s.undo)}
                </T>
                <Press label={`${on ? "quitar" : "poner"} prueba tras ${s.name}`} pressed={on} onPress={() => onChange({ tests: p.tests.map((v, i) => (i === k ? !v : v)) })}>
                  <rect x={52} y={y + 31} width={140} height={21} rx={10} fill={on ? TPAL.okSoft : "#ffffff"} stroke={on ? TPAL.ok : TPAL.steelDark} strokeWidth={1.4} strokeDasharray={on ? undefined : "4 3"} />
                  <T x={122} y={y + 46} size={12} bold color={on ? TPAL.ok : TPAL.muted}>
                    {on ? `prueba; ${TEST_MIN} min` : "+ prueba"}
                  </T>
                </Press>
              </g>
            );
          })}

          <Caption x={256} y={20} text="Averías de la primera versión" />
          {FAULTS.map((f, k) => {
            const loss = lossOf(p, f.at);
            return <SpecRow key={f.name} x={256} y={q(28 + k * 28)} w={208} label={`${f.name}; paso ${f.at + 1}`} value={!tested ? undefined : loss === null ? "no se ve" : `${loss} min`} status={!tested ? "pending" : loss !== null && (res.ok || loss === 0) ? "ok" : "fail"} />;
          })}
          <Caption x={256} y={164} text="Balance" />
          <SpecRow x={256} y={172} w={208} label="averías descubiertas" value={!tested ? "sin probar" : `${n(FAULTS.filter((f) => lossOf(p, f.at) !== null).length)} de 4`} status={mark(tested, all)} />
          <SpecRow x={256} y={200} w={208} label={`tiempo perdido ≤ ${LIMIT} min`} value={!tested ? undefined : all ? `${total} min` : "—"} status={mark(tested, all && total <= LIMIT)} />
          <T x={256} y={244} size={13} anchor="start" color={TPAL.muted}>
            tiempo perdido:
          </T>
          <T x={256} y={262} size={13} anchor="start" color={TPAL.muted}>
            las pruebas y lo que se desmonta
          </T>
          {tested && <Badge x={360} y={292} text={res.ok ? "plan aprobado" : all ? "se pierde tiempo" : "llega averiado"} tone={res.ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L58Pruebas() {
  return (
    <Leccion<Plan>
      id="tec4-58"
      title="Pruebas y documentación"
      teoria={[
        {
          eyebrow: "plan",
          title: "El plan de construcción",
          steps: [
            <p key="a">Antes de cortar nada se escriben las <strong>tareas</strong> en orden, con su herramienta y su tiempo. Así no falta nada a mitad del trabajo.</p>,
            <div key="b">
              <p>Si una tarea espera a la anterior, los tiempos se suman:</p>
              <Formula tex={String.raw`40 + 15 + 30 = 85\ \text{min}`} />
            </div>,
          ],
          scene: (beat) => <PlanScene beat={beat} />,
          tutor: { say: ["Apunta también lo que tardas de verdad. El próximo plan será mejor."] },
        },
        {
          eyebrow: "pruebas",
          title: "Probar por partes",
          steps: [
            <p key="a">Un prototipo se construye por partes. Si se prueba el circuito nada más soldarlo, una avería se arregla en el momento.</p>,
            <p key="b">Más tarde hay que <strong>desmontar</strong> para llegar a ella. La misma avería cuesta más cuanto más se tarda en descubrirla.</p>,
          ],
          scene: (beat) => <LateScene beat={beat} />,
          tutor: { say: ["Prueba siempre antes de un paso difícil de deshacer: pegar, sellar o pintar."] },
        },
        {
          eyebrow: "documentación",
          title: "Que otra persona pueda repetirlo",
          steps: [
            <p key="a">Con los <strong>planos</strong> y la <strong>lista de materiales</strong>, cualquiera puede construir otro igual.</p>,
            <div key="b">
              <p>El <strong>manual</strong> es para quien lo usa. El <strong>registro de fallos</strong> guarda qué falló, por qué y cómo se arregló.</p>
              <Note tone="blue">Escríbelo mientras trabajas. Después se olvidan los detalles.</Note>
            </div>,
          ],
          scene: (beat) => <DocsScene beat={beat} />,
          tutor: { say: ["Todo junto, con las decisiones y los costes, forma la memoria del proyecto."] },
        },
      ]}
      reto={{
        eyebrow: "un aviso de buzón",
        title: "Coloca las pruebas a tiempo",
        lead: <>Vas a montar otra vez un aviso de buzón. La primera versión tuvo cuatro averías. Descúbrelas todas perdiendo {LIMIT}&nbsp;minutos como máximo.</>,
        hint: "Pulsa entre los pasos para poner o quitar una prueba de 10\u00a0minutos. Al descubrir una avería, se deshacen los pasos dados desde que apareció.",
        action: "Montar con este plan",
        initial: { tests: STEPS.map(() => false) },
        read: (s) => ({ tests: STEPS.map((_, k) => Array.isArray(s.tests) && s.tests[k] === true) }),
        check: checkPlan,
        scene: (s, tested, onChange) => <PlanBoard p={s} tested={tested} onChange={(v) => onChange({ ...s, ...v })} />,
        tutor: { say: ["Cada prueba cuesta tiempo. Ponla donde ahorre más del que gasta."], doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por los pasos caros de deshacer: haz una prueba justo antes de cada uno." }] },
      }}
    />
  );
}
