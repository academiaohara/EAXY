"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 3. Hoja de cálculo: fórmulas y presupuestos. */

export const SUM_OPTS = ["=D2+D5", "SUMA(D2:D5)", "=SUMA(D2:D5)"] as const;
export const IVA_REF_OPTS = ["=D6*(1+B1)", "=D6*(1+$B$1)"] as const;

export function checkSpreadsheet(sumIdx: number, ivaIdx: number, startsEq: boolean) {
  if (sumIdx !== 2) {
    return {
      ok: false,
      message: sumIdx === 0 ? "=D2+D5 solo suma dos celdas: usa el rango D2:D5 con SUMA." : "Toda fórmula debe empezar por el signo «=».",
    };
  }
  if (ivaIdx !== 1) {
    return { ok: false, message: "Para fijar la celda del IVA al copiar la fórmula hacia abajo usa referencia absoluta ($B$1)." };
  }
  if (!startsEq) {
    return { ok: false, message: "Sin «=» al principio, la hoja guarda B2*C2 como texto literal y no calcula." };
  }
  return { ok: true, message: "Conseguido: =SUMA(D2:D5), referencia absoluta $B$1 para el IVA y fórmulas con «=»." };
}

type State = { sumIdx: number; ivaIdx: number; startsEq: boolean; checked: boolean };
const INITIAL: State = { sumIdx: 0, ivaIdx: 0, startsEq: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    sumIdx: inIdx(s.sumIdx, SUM_OPTS.length) ? (s.sumIdx as number) : INITIAL.sumIdx,
    ivaIdx: inIdx(s.ivaIdx, IVA_REF_OPTS.length) ? (s.ivaIdx as number) : INITIAL.ivaIdx,
    startsEq: s.startsEq === true,
    checked: s.checked === true,
  };
};

function CellGridScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estructura de celdas, filas, columnas y fórmulas en una hoja de cálculo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Celdas y fórmulas (=)" />

      <rect x={26} y={50} width={428} height={160} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <rect x={44} y={66} width={392} height={26} rx={4} fill={TPAL.blueprintSoft} />
      <text x={96} y={83} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        A (Pieza)
      </text>
      <text x={200} y={83} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        B (Cant.)
      </text>
      <text x={294} y={83} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        C (Precio)
      </text>
      <text x={386} y={83} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        D (Importe)
      </text>

      <text x={96} y={118} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Listones
      </text>
      <text x={200} y={118} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        6
      </text>
      <text x={294} y={118} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        1,50 €
      </text>
      <text x={386} y={118} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        =B2*C2 (9 €)
      </text>

      <text x={96} y={154} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Tornillos
      </text>
      <text x={200} y={154} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        20
      </text>
      <text x={294} y={154} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        0,15 €
      </text>
      <text x={386} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        =B3*C3 (3 €)
      </text>

      <Badge x={144} y={248} text="Funciones: SUMA, PROMEDIO" tone="blue" w={212} />
      <Badge x={364} y={248} text="Recalcula al instante" tone="ok" w={164} />
    </svg>
  );
}

function FormulaViewScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showFormulas, setShowFormulas] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alternar entre vista de valores y vista de fórmulas en un presupuesto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Presupuesto automático" />
      <Badge x={388} y={25} text={showFormulas ? "Vista: Fórmulas" : "Vista: Valores"} tone={showFormulas ? "ok" : "blue"} w={128} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={showFormulas ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
      <text x={52} y={88} fontSize={11.5} fill={TPAL.ink}>
        Fila 2 (Madera · 6 × 1,50 €):
      </text>
      <Badge x={352} y={84} text={showFormulas ? "=B2*C2" : "9,00 €"} tone="blue" w={132} />

      <text x={52} y={134} fontSize={11.5} fill={TPAL.ink}>
        Subtotal (D6):
      </text>
      <Badge x={352} y={130} text={showFormulas ? "=SUMA(D2:D5)" : "20,00 €"} tone="ok" w={132} />

      <text x={52} y={180} fontSize={11.5} fill={TPAL.ink}>
        Total con 21 % IVA:
      </text>
      <Badge x={352} y={176} text={showFormulas ? "=D6*1,21" : "24,20 €"} tone="warn" w={132} />

      {beat >= 1 && (
        <ToggleChip
          x={124}
          y={254}
          w={232}
          h={28}
          label={showFormulas ? "Ver resultados (€)" : "Ver fórmulas (=)"}
          active={showFormulas}
          color={TPAL.ok}
          ariaLabel="Alternar vista de valores y fórmulas"
          onClick={() => setShowFormulas((v) => !v)}
        />
      )}
    </svg>
  );
}

function RefsScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Referencias relativas frente a referencias absolutas con dólar">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Relativa (B2) frente a absoluta ($B$1)" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Relativa: B2" tone="blue" w={144} />
      <text x={129} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Se desplaza al copiar
      </text>
      <text x={129} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        =B2*C2 pasa a =B3*C3
      </text>
      <text x={129} y={196} textAnchor="middle" fontSize={10} fill={TPAL.blueprintDark}>
        Ideal para importes por fila
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Absoluta: $B$1" tone="ok" w={152} />
      <text x={351} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Queda fija con $
      </text>
      <text x={351} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Siempre apunta a B1
      </text>
      <text x={351} y={196} textAnchor="middle" fontSize={10} fill={TPAL.ok}>
        Ideal para un IVA único (21 %)
      </text>
    </svg>
  );
}

function SpreadsheetChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.sumIdx === 2;
  const ok2 = state.ivaIdx === 1;
  const ok3 = state.startsEq;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar fórmulas de suma, referencia absoluta de IVA y prefijo igual">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Fórmulas del presupuesto" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Sumar de D2 a D5:  ${SUM_OPTS[state.sumIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Aplicar IVA fijo en B1:  ${IVA_REF_OPTS[state.ivaIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Calcular importe:  ${state.startsEq ? "=B2*C2 (empieza por =) ✓" : "B2*C2 (texto sin =) ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={SUM_OPTS[state.sumIdx]}
        aria={`Cambiar fórmula de suma, actual ${SUM_OPTS[state.sumIdx]}`}
        onPress={() => onSet({ sumIdx: (state.sumIdx + 1) % SUM_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={ok2 ? "IVA: $B$1" : "IVA: B1"}
        aria="Cambiar referencia de IVA entre relativa y absoluta"
        onPress={() => onSet({ ivaIdx: (state.ivaIdx + 1) % IVA_REF_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.startsEq ? "=B2*C2" : "B2*C2"}
        aria="Añadir o quitar el signo igual inicial"
        onPress={() => onSet({ startsEq: !state.startsEq })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Con 20 € de subtotal y 21 % de IVA el total es 24,20 €" tone="blue" w={354} />
    </svg>
  );
}

export default function L49HojaCalculo() {
  const [state, setState] = useNotebookState("tec2-49", INITIAL, validate);
  const result = state.checked ? checkSpreadsheet(state.sumIdx, state.ivaIdx, state.startsEq) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Una tabla que calcula",
      beats: 1,
      tutor: {
        say: ["En una hoja de cálculo, cada celda tiene coordenadas (B2) y las fórmulas empiezan siempre por «=»."],
        doubts: [{ id: "recalc", label: "¿Qué pasa si cambio una cantidad?", message: "Todas las fórmulas que dependen de esa celda se recalculan automáticamente." }],
      },
    },
    {
      title: "Presupuesto con fórmulas",
      beats: 2,
      tutor: {
        say: ["Detrás de los importes visibles en euros hay fórmulas que multiplican y suman rangos."],
        doubts: [{ id: "rango", label: "¿Qué significa D2:D5?", message: "Todas las celdas seguidas desde D2 hasta D5 (D2, D3, D4 y D5)." }],
      },
    },
    {
      title: "Referencias relativas y absolutas",
      beats: 1,
      tutor: {
        say: ["Las relativas cambian al copiar la fórmula; las absolutas ($B$1) quedan ancladas a una celda fija."],
        doubts: [{ id: "iva", label: "¿Cuánto son 20 € con 21 % de IVA?", message: "20 · 1,21 = 24,20 €." }],
      },
    },
    {
      title: "Programa las fórmulas del presupuesto",
      done: solved,
      tutor: {
        say: ["Elige la suma del rango, la referencia absoluta para el IVA y el prefijo correcto de fórmula."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "=SUMA(D2:D5), referencia absoluta $B$1 y =B2*C2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-49" title="Hoja de cálculo: fórmulas y presupuestos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; filas, columnas y celdas">Una tabla que calcula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una hoja de cálculo automatiza presupuestos, notas y gráficas sin repetir cuentas a mano.</p>
                  <Note tone="blue">Si no escribes «=» al inicio, la celda guarda texto y no calcula.</Note>
                </div>
                <div>
                  <CellGridScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; valores frente a fórmulas">Presupuesto con fórmulas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En pantalla vemos los importes finales, pero debajo están las fórmulas que los generan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Ver fórmulas» para descubrir qué hay dentro de cada celda.</p>
                  </Reveal>
                </div>
                <div>
                  <FormulaViewScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; copiar fórmulas">Referencias relativas y absolutas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Usar el símbolo $ fija una celda constante, como el tipo de IVA, al arrastrar una fórmula.</p>
                </div>
                <div>
                  <RefsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Programa las fórmulas del presupuesto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las tres reglas de fórmulas para que el presupuesto del taller se recalcule bien al copiar filas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SpreadsheetChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
