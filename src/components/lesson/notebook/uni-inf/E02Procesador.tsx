"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, Tabla } from "./dibujo";
import { Bloque, Bus, Marco, Pulsador } from "./hardware";
import { DATOS_2, DIRS_2, INICIAL_2, LEVEL_5, OPS_2, checkR2, siguiente, type Instr } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 2. El procesador: cómo se ejecuta un programa. */

type State = { prog: Instr[]; checked: boolean };
const INITIAL: State = { prog: INICIAL_2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const vale = (i: Instr) => (OPS_2 as readonly string[]).includes(i?.op) && (DIRS_2 as readonly number[]).includes(i?.dir);
  return Array.isArray(s.prog) && s.prog.length === 3 && s.prog.every(vale) ? { prog: s.prog, checked: s.checked === true } : INITIAL;
};

function PartesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Dentro de la CPU: unidad de control, ALU y registros">
      <Marco x={50} y={16} w={380} h={286} n="CPU" color={CAL.f} size={21}>
        <Bloque x={72} y={52} w={336} h={70} n="Unidad de control (CU)" sub="coordina las demás partes" size={20} subSize={17} color={CAL.p} />
        {beat >= 1 && <Bloque x={72} y={134} w={336} h={70} n="Unidad aritmético-lógica (ALU)" sub="suma, resta, compara" size={20} subSize={17} color={CAL.ok} />}
        {beat >= 2 && <Bloque x={72} y={216} w={336} h={70} n="Registros" sub="lo que se usa en este momento" size={20} subSize={17} color={CAL.g} />}
      </Marco>
    </Hoja>
  );
}

function CicloFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Ciclo de instrucción: leer la instrucción de la memoria y ejecutarla">
      <Marco x={12} y={22} w={206} h={214} n="CPU" color={CAL.f}>
        <Bloque x={26} y={56} w={178} h={50} n="Control" sub={beat === 0 ? "lee: SUMA 5" : "SUMA 5"} color={CAL.p} />
        <Bloque x={26} y={116} w={178} h={50} n="ALU" sub={beat === 0 ? "en espera" : "12 + 5 = 17"} color={beat === 0 ? CAL.muted : CAL.ok} />
        <Bloque x={26} y={176} w={178} h={50} n="Registro A" sub={beat === 0 ? "12" : "17"} color={CAL.g} />
      </Marco>
      <Tabla
        x={300}
        y={24}
        rh={34}
        size={18}
        headSize={15}
        cols={[{ w: 54, head: "Pos." }, { w: 112, head: "Memoria" }]}
        filas={[["0", "CARGA 4"], ["1", "SUMA 5"], ["2", "GUARDA 6"], ["4", "12"], ["5", "5"]]}
        tono={(i) => (beat === 0 && i === 1 ? { fill: CAL.pTint, color: CAL.p } : beat >= 1 && i === 4 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat === 0 ? <Bus x1={294} y1={109} x2={224} y2={109} g={12} color={CAL.p} /> : <Bus x1={294} y1={211} x2={224} y2={211} g={12} color={CAL.ok} />}
      <T x={240} y={284} size={21} bold color={beat === 0 ? CAL.p : CAL.ok}>{beat === 0 ? "1) ciclo de lectura" : "2) ciclo de ejecución"}</T>
    </Hoja>
  );
}

function RelojFigure({ beat }: { beat: number }) {
  const onda = (y: number, n: number, color: string) => {
    const p = 384 / n;
    return <path d={`M 48 ${y} ${Array.from({ length: n }, () => `v -40 h ${p / 2} v 40 h ${p / 2}`).join(" ")}`} fill="none" stroke={color} strokeWidth={2.6} strokeLinejoin="round" />;
  };
  return (
    <Hoja label="Señal de reloj: pulsos que marcan el ritmo de la CPU">
      <T x={48} y={44} size={19} bold anchor="start" color={CAL.f}>reloj a 2 GHz</T>
      {onda(104, 4, CAL.f)}
      <path d="M 48 116 v 8 h 96 v -8" fill="none" stroke={CAL.muted} strokeWidth={1.6} />
      <T x={96} y={142} size={17} color={CAL.muted}>un ciclo</T>
      {beat >= 1 && (
        <>
          <T x={48} y={186} size={19} bold anchor="start" color={CAL.ok}>reloj a 4 GHz</T>
          {onda(246, 8, CAL.ok)}
          <T x={240} y={290} size={18} bold color={CAL.ok}>el doble de ciclos en el mismo tiempo</T>
        </>
      )}
    </Hoja>
  );
}

export default function E02Procesador() {
  const [state, setState] = useNotebookState("inf5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.prog) : null;
  const cambia = (k: number, f: (i: Instr) => Instr) => setState((s) => ({ prog: s.prog.map((v, i) => (i === k ? f(v) : v)), checked: false }));
  return (
    <Leccion
      id="inf5-02"
      title="El procesador: cómo se ejecuta un programa"
      level={LEVEL_5}
      dudas={E02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dentro de la CPU",
          eyebrow: "tres partes",
          figura: (beat) => <PartesFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>unidad de control</strong> lee las instrucciones y dice a las demás partes qué hacer.</p>,
            <p key="b">La <strong>ALU</strong>, o UAL, hace las operaciones: sumas, restas y comparaciones lógicas.</p>,
            <p key="c">Los <strong>registros</strong> son unas pocas casillas dentro de la propia CPU, para el dato que se está usando.</p>,
          ],
        },
        {
          titulo: "El ciclo de instrucción",
          eyebrow: "leer y ejecutar",
          figura: (beat) => <CicloFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Lectura:</strong> la unidad de control trae de la memoria la instrucción que toca.</p>,
            <div key="b">
              <p><strong>Ejecución:</strong> la instrucción se cumple. Aquí, la ALU suma al registro lo que hay en la posición 5.</p>
              <Note>Después se pasa a la siguiente y se repite. Ejecutar un programa es dar vueltas a este ciclo.</Note>
            </div>,
          ],
        },
        {
          titulo: "El reloj marca el ritmo",
          eyebrow: "hercios",
          figura: (beat) => <RelojFigure beat={beat} />,
          textos: [
            <p key="a">Un circuito da pulsos a ritmo fijo y la CPU trabaja a ese compás. Un hercio (Hz) es un ciclo por segundo; un GHz, mil millones.</p>,
            <div key="b">
              <p>Con el mismo diseño de CPU, más GHz son más instrucciones por segundo.</p>
              <Note tone="red">Entre diseños distintos, los GHz no bastan: una CPU puede hacer más trabajo que otra en cada ciclo.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: de los hercios a las instrucciones",
        lead: "Se conoce la frecuencia del reloj, f, y cuántos ciclos gasta cada instrucción, c.",
        caption: "1 MHz son un millón de ciclos por segundo; 1 GHz, mil millones.",
        steps: [
          { tex: String.raw`T = \dfrac{1}{f}`, reason: "Calculamos lo que dura un ciclo: es el inverso de la frecuencia." },
          { tex: String.raw`\text{ciclos} = f \cdot t`, reason: "Contamos los ciclos que caben en un tiempo t." },
          { tex: String.raw`\text{instrucciones} = \dfrac{f \cdot t}{c}`, reason: "Repartimos esos ciclos entre los que gasta cada instrucción." },
        ],
      }}
      reto={{
        titulo: "Reto: escribe el programa",
        lead: "El registro A empieza en 0. Elige las tres instrucciones para que en la posición 6 quede 12 − 5, el dato de la 4 menos el de la 5.",
        caption: "Pulsa cada orden y cada posición para cambiarlas. CARGA copia en A; GUARDA copia desde A.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa de tres instrucciones y tres datos en la memoria" interactive>
            <T x={240} y={30} size={19} bold color={CAL.g}>Memoria principal</T>
            {state.prog.map((i, k) => (
              <g key={k}>
                <T x={76} y={67 + k * 42} size={19} color={CAL.muted}>{k}</T>
                <rect x={100} y={42 + k * 42} width={280} height={42} fill="#fff" stroke="#cbd5e1" />
                <Pulsador x={108} y={47 + k * 42} w={170} h={32} size={19} texto={i.op} ok={result?.ok} label={`Orden ${k + 1}`} onPress={() => cambia(k, (v) => ({ ...v, op: siguiente(OPS_2, v.op) }))} />
                <Pulsador x={290} y={47 + k * 42} w={80} h={32} size={19} texto={String(i.dir)} ok={result?.ok} label={`Posición de la orden ${k + 1}`} onPress={() => cambia(k, (v) => ({ ...v, dir: siguiente(DIRS_2 as readonly number[], v.dir) }))} />
              </g>
            ))}
            <T x={240} y={188} size={18} color={CAL.muted}>…</T>
            {DIRS_2.map((d, k) => (
              <g key={d}>
                <T x={76} y={225 + k * 34} size={19} color={CAL.muted}>{d}</T>
                <rect x={100} y={202 + k * 34} width={280} height={34} fill={d === 6 ? CAL.gTint : CAL.okTint} stroke="#cbd5e1" />
                <T x={240} y={226 + k * 34} size={20} bold color={d === 6 ? CAL.g : CAL.ok}>{d === 6 ? (result?.ok ? "7" : "aquí, el resultado") : String(DATOS_2[d])}</T>
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
