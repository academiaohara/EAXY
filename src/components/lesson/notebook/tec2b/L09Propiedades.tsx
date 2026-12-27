"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { Ficha, Leccion2, leerReparto, poner, type Reparto } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 9. Propiedades mecánicas y tipos de ensayos. */

export const TESTS = ["choque", "análisis químico", "microscopio", "tracción", "ultrasonidos", "fatiga"] as const;
export const JOBS = [
  { a: "soldadura de un puente", b: "¿hay grietas dentro?", test: 4 },
  { a: "montón de chatarra", b: "¿qué aleación es?", test: 1 },
  { a: "biela de un motor", b: "¿aguanta 10 millones de ciclos?", test: 5 },
  { a: "chapa muy calentada", b: "¿ha crecido el grano?", test: 2 },
] as const;
const REPLY = [
  "El ensayo de choque rompe una probeta de un golpe y mide la energía que absorbe",
  "El análisis químico dice de qué está hecho el material",
  "El microscopio metalográfico enseña el grano de una muestra pulida",
  "El ensayo de tracción rompe una probeta estirándola despacio",
  "Los ultrasonidos buscan defectos internos sin dañar la pieza",
  "El ensayo de fatiga repite un esfuerzo muchas veces hasta la rotura",
];

export function checkJobs(place: readonly number[]) {
  const empty = JOBS.findIndex((_, s) => !place.includes(s));
  if (empty >= 0) return { ok: false, message: `Falta un ensayo para el encargo «${JOBS[empty].a}».` };
  const bad = JOBS.findIndex((j, s) => place[j.test] !== s);
  if (bad >= 0) {
    const said = place.indexOf(bad);
    const extra = bad === 0 && said !== 1 && said !== 2 ? ", y el puente está en uso" : "";
    return { ok: false, message: `${REPLY[said]}${extra}. No responde al encargo «${JOBS[bad].a}».` };
  }
  return { ok: true, message: "Cada pregunta tiene su ensayo. Tracción y choque sobran: miden cómo se rompe el material, y aquí nadie lo pregunta." };
}

const INITIAL: Reparto = { sel: -1, place: [-1, -1, -1, -1, -1, -1], checked: false };

/** Regla sujeta por la izquierda, con una flecha `drop` en su extremo libre. */
function Regla({ y, drop, ghost = false }: { y: number; drop: number; ghost?: boolean }) {
  return <path d={`M70,${y} C130,${y} 190,${q(y + drop * 0.45)} 236,${y + drop}`} fill="none" stroke={ghost ? TPAL.steelDark : TPAL.steelStroke} strokeWidth={ghost ? 3 : 9} strokeDasharray={ghost ? "6 6" : undefined} strokeLinecap="butt" pointerEvents="none" />;
}
const Mordaza = ({ y }: { y: number }) => <rect x={34} y={y - 26} width={38} height={52} rx={4} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />;

function BendScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una regla se dobla y recupera la forma" : "Una regla recupera la forma y un alambre queda doblado"}>
      {() => (
        <>
          <Regla y={76} drop={46} ghost />
          <Regla y={76} drop={0} />
          <Mordaza y={76} />
          <T x={366} y={74} size={22} bold color={TPAL.ok}>
            elástica
          </T>
          <T x={366} y={102} size={19}>
            vuelve a su forma
          </T>
          {beat >= 1 && (
            <g>
              <Regla y={206} drop={0} ghost />
              <Regla y={206} drop={52} />
              <Mordaza y={206} />
              <T x={366} y={216} size={22} bold color={TPAL.warn}>
                plástica
              </T>
              <T x={366} y={244} size={19}>
                queda deformada
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function WordsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dureza, tenacidad y resiliencia" : "Seis propiedades mecánicas"}>
      {() => (
        <Tabla
          x={20}
          y={beat ? 14 : 70}
          cols={["propiedad", "qué es"]}
          widths={[140, 300]}
          rowH={41}
          size={20}
          rows={[
            ["dureza", "resiste que lo rayen"],
            ["tenacidad", "resiste sin romperse"],
            ["resiliencia", "absorbe un golpe"],
            ...(beat >= 1
              ? [
                  ["fatiga", "falla por repetición"],
                  ["ductilidad", "se estira en hilos"],
                  ["maleabilidad", "se extiende en láminas"],
                ]
              : []),
          ]}
        />
      )}
    </Lienzo>
  );
}

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Probeta rota y pieza inspeccionada" : "Los cuatro métodos de ensayo"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2}>
              <path d="M40,64 h44 v16 h44 l-8,8 l10,8 l-6,8 h-40 v16 h-44 Z" />
              <path d="M210,64 h-44 v16 h-26 l-8,8 l10,8 l-6,8 h30 v16 h44 Z" />
              <rect x={280} y={76} width={160} height={52} rx={4} />
              <rect x={336} y={56} width={40} height={20} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} />
            </g>
            <Flecha x1={356} y1={82} x2={356} y2={122} color={TPAL.accent} width={2.6} head={6} />
            <T x={125} y={172} size={21} bold color={TPAL.warn}>
              destructivo
            </T>
            <T x={125} y={202} size={18}>
              la probeta no sirve más
            </T>
            <T x={360} y={172} size={21} bold color={TPAL.ok}>
              no destructivo
            </T>
            <T x={360} y={202} size={18}>
              la pieza sigue en uso
            </T>
          </>
        ) : (
          <Tabla
            x={20}
            y={40}
            cols={["método", "averigua"]}
            widths={[160, 280]}
            rowH={46}
            size={20}
            rows={[
              ["químico", "de qué está hecho"],
              ["metalográfico", "cómo es su grano"],
              ["físico", "densidad, punto de fusión"],
              ["mecánico", "cómo responde a esfuerzos"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function LabScene({ state, change }: { state: Reparto; change: (p: Partial<Reparto>) => void }) {
  const { sel, place, checked } = state;
  const ok = checkJobs(place).ok;
  return (
    <Lienzo label={`Encargos con ensayo asignado: ${JOBS.filter((_, s) => place.includes(s)).length} de 4`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Elige un ensayo" />
          {TESTS.map((name, k) => (
            <Ficha key={name} x={14 + (k % 3) * 153} y={28 + Math.floor(k / 3) * 36} w={146} h={30} text={name} name={name} active={sel === k} used={place[k] >= 0} onPress={() => change({ sel: sel === k ? -1 : k })} />
          ))}
          <Caption x={14} y={118} text="Dáselo a un encargo" />
          {JOBS.map((j, s) => {
            const x = 14 + (s % 2) * 230;
            const y = 126 + Math.floor(s / 2) * 78;
            const k = place.indexOf(s);
            const good = k === j.test;
            const tone = !checked || k < 0 ? (sel >= 0 ? TPAL.accent : TPAL.steelDark) : good ? TPAL.ok : TPAL.warn;
            return (
              <Press key={j.a} label={`hueco: ${j.a}`} onPress={() => change(poner(state, s, 1))}>
                <rect x={x} y={y} width={222} height={72} rx={8} fill={!checked || k < 0 ? TPAL.panel : good ? TPAL.okSoft : TPAL.warnSoft} stroke={tone} strokeWidth={2} />
                <T x={x + 111} y={y + 20} size={16} bold>
                  {j.a}
                </T>
                <T x={x + 111} y={y + 39} size={15} color={TPAL.muted}>
                  {j.b}
                </T>
                <T x={x + 111} y={y + 62} size={17} bold color={k < 0 ? TPAL.steelDark : TPAL.accent}>
                  {k < 0 ? "sin ensayo" : TESTS[k]}
                </T>
              </Press>
            );
          })}
          {checked && <Badge x={240} y={300} text={ok ? "cuatro respuestas" : "revisa los encargos"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "deformación",
    title: "Volver o quedarse",
    say: "Un muelle de bolígrafo trabaja siempre en la zona elástica. Si te pasas estirándolo, ya no vuelve.",
    doubt: ["¿Y si tarda en volver?", "Entonces el comportamiento es anelástico: la deformación es elástica, pero depende del tiempo."],
    steps: [
      <p key="a">La deformación es <strong>elástica</strong> si desaparece al quitar la fuerza. Los átomos se separan un poco y vuelven a su sitio.</p>,
      <p key="b">Es <strong>plástica</strong> si queda. La tensión que separa los dos casos es el <strong>límite elástico</strong>.</p>,
    ],
    scene: (beat) => <BendScene beat={beat} />,
  },
  {
    eyebrow: "vocabulario",
    title: "Resistir, ¿a qué?",
    say: "Un vidrio es duro y muy poco tenaz: cuesta rayarlo y se rompe enseguida.",
    steps: [
      <p key="a">Decir que un material es resistente no basta. Hay que decir a qué.</p>,
      <div key="b">
        <p>La plasticidad se llama <strong>ductilidad</strong> si permite hacer hilos y <strong>maleabilidad</strong> si permite hacer láminas.</p>
        <Note tone="purple">La fragilidad es lo contrario de la tenacidad.</Note>
      </div>,
    ],
    scene: (beat) => <WordsScene beat={beat} />,
  },
  {
    eyebrow: "ensayos",
    title: "Elegir la pregunta",
    say: "En fábrica se hacen ensayos de control, rápidos y sencillos. En investigación importa la precisión, no la prisa.",
    steps: [
      <p key="a">Un ensayo <strong>destructivo</strong> deja la muestra inservible. Uno <strong>no destructivo</strong> permite seguir usando la pieza.</p>,
      <p key="b">Según el método, los ensayos son químicos, metalográficos, físicos o mecánicos. Cada uno responde a una pregunta distinta.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
];

const RETO: Reto<Reparto> = {
  eyebrow: "laboratorio",
  title: "Un ensayo para cada encargo",
  say: "Lee la pregunta del cliente antes de mirar los ensayos. Sobran dos.",
  pista: "El puente no se puede cortar en probetas. Y fíjate en la palabra «ciclos».",
  lead: <>Al laboratorio llegan cuatro encargos. Dale a cada uno el ensayo que responde a su pregunta.</>,
  hint: "Pulsa un ensayo y después el encargo. Dos ensayos no se usan.",
  action: "Enviar al laboratorio",
  scene: (state, change) => <LabScene state={state} change={change} />,
};

export default function L09Propiedades() {
  return <Leccion2 id="tec2b-09" title="Propiedades mecánicas y tipos de ensayos" initial={INITIAL} validate={(raw) => leerReparto(raw, 6, 4)} check={(s) => checkJobs(s.place)} hojas={HOJAS} reto={RETO} />;
}
