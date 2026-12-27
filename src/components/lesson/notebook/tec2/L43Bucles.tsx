"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 5. Bucles: repetir con para y mientras. */

export const LOOP_KIND_OPTS = ["para (n.º fijo)", "mientras (hasta condición)"] as const;
export const LOOP_TURNS_OPTS = [7, 8, 10] as const;

export function checkLoopBench(pwdLoopIdx: number, turnsIdx: number, fixInfinite: boolean) {
  if (pwdLoopIdx !== 1) {
    return { ok: false, message: "No sabes cuántos intentos necesitará el usuario para la contraseña: usa un bucle «mientras»." };
  }
  if (LOOP_TURNS_OPTS[turnsIdx] !== 8) {
    return { ok: false, message: "«para i de 3 a 10» recorre 3, 4, 5, 6, 7, 8, 9 y 10: son 8 vueltas (10 − 3 + 1)." };
  }
  if (!fixInfinite) {
    return { ok: false, message: "Sin «n ← n − 1» dentro del bucle, n siempre vale 3 y el bucle nunca termina." };
  }
  return { ok: true, message: "Conseguido: «mientras» para contraseñas, 8 vueltas de 3 a 10 y actualización n ← n − 1 para terminar." };
}

type State = { pwdLoopIdx: number; turnsIdx: number; fixInfinite: boolean; checked: boolean };
const INITIAL: State = { pwdLoopIdx: 0, turnsIdx: 0, fixInfinite: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    pwdLoopIdx: inIdx(s.pwdLoopIdx, LOOP_KIND_OPTS.length) ? (s.pwdLoopIdx as number) : INITIAL.pwdLoopIdx,
    turnsIdx: inIdx(s.turnsIdx, LOOP_TURNS_OPTS.length) ? (s.turnsIdx as number) : INITIAL.turnsIdx,
    fixInfinite: s.fixInfinite === true,
    checked: s.checked === true,
  };
};

function ForVsWhileScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre bucle para y bucle mientras">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Bucle para frente a mientras" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={129} y={80} text="para i de 1 a N" tone="blue" w={156} />
      <text x={129} y={124} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Número fijo de vueltas
      </text>
      <text x={129} y={156} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Dibujar 4 lados
      </text>
      <text x={129} y={180} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Contar del 1 al 100
      </text>
      <text x={129} y={204} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Repetir 5 pitidos
      </text>
      <text x={129} y={244} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        El contador i avanza solo
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={351} y={80} text="mientras condición" tone="ok" w={156} />
      <text x={351} y={124} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Hasta que cambie algo
      </text>
      <text x={351} y={156} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Pedir contraseña válida
      </text>
      <text x={351} y={180} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Avanzar hasta muro
      </text>
      <text x={351} y={204} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        • Esperar un botón
      </text>
      <text x={351} y={244} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        Debe cambiar la condición
      </text>
    </svg>
  );
}

function InfiniteLoopScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [fixed, setFixed] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cómo evitar un bucle infinito actualizando la variable de control">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Evitar el bucle infinito" />
      <Badge x={386} y={25} text={fixed ? "Termina en 3 pasos" : "¡Bucle infinito!"} tone={fixed ? "ok" : "warn"} w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={fixed ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={48} y={84} fontSize={12} fontWeight={700} fill={TPAL.ink}>
        n ← 3
      </text>
      <text x={48} y={110} fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
        mientras n &gt; 0:
      </text>
      <text x={72} y={136} fontSize={12} fill={TPAL.ink}>
        mostrar n
      </text>
      <text x={72} y={162} fontSize={12} fontWeight={700} fill={fixed ? TPAL.ok : TPAL.warn}>
        {fixed ? "n ← n − 1   ✓" : "(falta restar 1 a n)  ✗"}
      </text>
      <Badge x={240} y={206} text={fixed ? "Salida: 3, 2, 1 → Fin" : "Salida: 3, 3, 3, 3, 3, ... (no acaba)"} tone={fixed ? "ok" : "warn"} w={292} />

      {beat >= 1 && (
        <ToggleChip
          x={116}
          y={254}
          w={248}
          h={28}
          label={fixed ? "Quitar «n ← n − 1»" : "Añadir «n ← n − 1»"}
          active={fixed}
          color={TPAL.ok}
          ariaLabel="Añadir o quitar actualización de n"
          onClick={() => setFixed((v) => !v)}
        />
      )}
    </svg>
  );
}

function FactorialTraceScene() {
  const id = useTecId();
  const steps = [
    ["Inicio", "—", "1"],
    ["i = 1", "1 · 1", "1"],
    ["i = 2", "1 · 2", "2"],
    ["i = 3", "2 · 3", "6"],
    ["i = 4", "6 · 4", "24"],
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Traza del cálculo del factorial de 4 mediante un bucle para">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Acumulador · factorial de 4" />

      <rect x={28} y={50} width={424} height={228} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
        f ← 1 · para i de 1 a 4: f ← f · i
      </text>
      {steps.map((r, k) => {
        const y = 112 + k * 32;
        return (
          <g key={r[0]}>
            <rect x={54} y={y - 16} width={372} height={24} rx={4} fill={k === 4 ? TPAL.okSoft : "#f8fafc"} />
            <text x={118} y={y} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
              {r[0]}
            </text>
            <text x={240} y={y} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
              {r[1]}
            </text>
            <text x={362} y={y} textAnchor="middle" fontSize={11} fontWeight={700} fill={k === 4 ? TPAL.ok : TPAL.blueprintDark}>
              {`f = ${r[2]}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LoopChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.pwdLoopIdx === 1;
  const ok2 = LOOP_TURNS_OPTS[state.turnsIdx] === 8;
  const ok3 = state.fixInfinite;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar correctamente los tres bucles del banco">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Banco de bucles" />
      <Badge x={402} y={25} text={`${count}/3 correctos`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Pedir contraseña hasta acertar:  ${LOOP_KIND_OPTS[state.pwdLoopIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Vueltas de «para i de 3 a 10»:  ${LOOP_TURNS_OPTS[state.turnsIdx]} vueltas ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Cuenta atrás «mientras n > 0»:  ${state.fixInfinite ? "incluye n ← n − 1 ✓" : "no cambia n (infinito) ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={ok1 ? "tipo: mientras" : "tipo: para"}
        aria="Cambiar tipo de bucle para pedir contraseña"
        onPress={() => onSet({ pwdLoopIdx: (state.pwdLoopIdx + 1) % LOOP_KIND_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`vueltas: ${LOOP_TURNS_OPTS[state.turnsIdx]}`}
        aria={`Cambiar número de vueltas, actual ${LOOP_TURNS_OPTS[state.turnsIdx]}`}
        onPress={() => onSet({ turnsIdx: (state.turnsIdx + 1) % LOOP_TURNS_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.fixInfinite ? "n ← n − 1: SÍ" : "n ← n − 1: NO"}
        aria="Añadir o quitar actualización n menos 1"
        onPress={() => onSet({ fixInfinite: !state.fixInfinite })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Elige bucle adecuado, cuenta las vueltas y evita el infinito" tone="blue" w={366} />
    </svg>
  );
}

export default function L43Bucles() {
  const [state, setState] = useNotebookState("tec2-43", INITIAL, validate);
  const result = state.checked ? checkLoopBench(state.pwdLoopIdx, state.turnsIdx, state.fixInfinite) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Repetir con para y mientras",
      beats: 1,
      tutor: {
        say: ["Usa «para» cuando conozcas el número de repeticiones y «mientras» cuando dependa de una condición."],
        doubts: [{ id: "dif", label: "¿Puedo hacer un «para» con «mientras»?", message: "Sí, pero «para» es más claro y seguro cuando el número de vueltas es fijo." }],
      },
    },
    {
      title: "El bucle infinito",
      beats: 2,
      tutor: {
        say: ["Si nada modifica la variable de la condición dentro del bucle, el programa queda atrapado para siempre."],
        doubts: [{ id: "salir", label: "¿Cómo se evita?", message: "Asegurándote de acercar la variable hacia la condición de salida en cada vuelta." }],
      },
    },
    {
      title: "Traza de un acumulador",
      beats: 1,
      tutor: {
        say: ["Un acumulador guarda el resultado parcial en cada vuelta: para el factorial arrancamos en 1 y multiplicamos por i."],
        doubts: [{ id: "cero", label: "¿Por qué f empieza en 1 y no en 0?", message: "Porque si empezara en 0, multiplicar por i siempre daría 0." }],
      },
    },
    {
      title: "Configura los tres bucles",
      done: solved,
      tutor: {
        say: ["Ajusta el tipo de bucle para contraseñas, las vueltas de 3 a 10 y la salida del bucle mientras."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "mientras para contraseñas, 8 vueltas (10 − 3 + 1) y n ← n − 1 activo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-43" title="Bucles: repetir con para y mientras" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; repetir sin copiar">Repetir con para y mientras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los bucles evitan copiar y pegar código y permiten repetir tareas tantas veces como haga falta.</p>
                  <Note tone="blue">«para» = vueltas conocidas · «mientras» = hasta que cambie una condición.</Note>
                </div>
                <div>
                  <ForVsWhileScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; error típico">El bucle infinito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una cuenta atrás con «mientras n &gt; 0», olvidar restar 1 a n provoca un bucle infinito.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para añadir «n ← n − 1» y comprobar que el programa termina en 3 pasos.</p>
                  </Reveal>
                </div>
                <div>
                  <InfiniteLoopScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; paso a paso">Traza de un acumulador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al multiplicar f por i desde 1 hasta 4 obtenemos el factorial 4! = 24.</p>
                </div>
                <div>
                  <FactorialTraceScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura los tres bucles</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta los tres módulos del banco de bucles para elegir la estructura correcta, contar vueltas y evitar un bucle infinito.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LoopChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
