"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla, pulsable } from "./dibujo";
import { Programa, Salida } from "./programa";
import { LEVEL_2, R8, checkR8, codigo } from "./tema2";
import { B08_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 8. Escribir un programa: leer, contar, acumular y centinela. */

type State = { s: number[]; checked: boolean };
const INITIAL: State = { s: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.s) && s.s.length === 4 && s.s.every((v) => v === 0 || v === 1 || v === 2) ? { s: s.s, checked: s.checked === true } : INITIAL;
};

function LeerFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un programa que pide nombre y precio y escribe el precio con el 4 % de IVA">
      <Programa
        x={30}
        y={24}
        w={420}
        size={16}
        lh={31}
        activa={[[0], [1], [2, 3]][beat] ?? [2, 3]}
        lineas={['nombre = input("¿Nombre? ")', 'precio = float(input("¿Precio? "))', "total = precio * 1.04", "print(nombre, round(total, 2))"]}
      />
      <Salida x={120} y={200} w={240} min={3} lineas={["¿Nombre? Ana", "¿Precio? 12.75", "Ana 13.26"].slice(0, beat + 1)} color={CAL.f} size={16} />
    </Hoja>
  );
}

const PATRON = [
  ["contar", "c = 0", "c = c + 1"],
  ["sumar", "s = 0", "s = s + x"],
  ["el mayor", "m = x", "if x > m: m = x"],
];

function PatronesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres patrones: contador, acumulador y máximo, con lo que va antes y dentro del bucle">
      <Tabla
        x={20}
        y={54}
        rh={50}
        size={18}
        headSize={15}
        cols={[{ w: 100, head: "para…" }, { w: 130, head: "antes" }, { w: 210, head: "en cada vuelta" }]}
        filas={PATRON.slice(0, beat + 1)}
        tono={(_, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : j === 2 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
    </Hoja>
  );
}

function CentinelaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Leer números hasta que llega un 0 y sumarlos: 4, 9, 2 dan 15">
      <Programa
        x={24}
        y={50}
        w={250}
        size={16}
        lh={33}
        activa={[[1], [2, 4], [5]][beat] ?? [5]}
        lineas={["s = 0", "x = int(input())", "while x != 0:", "    s = s + x", "    x = int(input())", "print(s)"]}
      />
      <Tabla
        x={312}
        y={50}
        rh={33}
        size={18}
        headSize={15}
        cols={[{ w: 66, head: "x" }, { w: 66, head: "s" }]}
        filas={[["4", "0"], ["9", "4"], ["2", "13"], ["0", "15"]].slice(0, beat >= 1 ? 4 : 1)}
        tono={(i, j) => (i === 3 && j === 0 ? { fill: CAL.badTint, color: CAL.bad } : i === 3 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 2 && <T x={378} y={246} size={15} color={CAL.muted}>el 0 no se suma</T>}
    </Hoja>
  );
}

export default function B08Programar() {
  const [state, setState] = useNotebookState("inf2-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.s) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const LH = 32;
  return (
    <Leccion
      id="inf2-08"
      title="Escribir un programa"
      level={LEVEL_2}
      dudas={B08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Leer, calcular y escribir",
          eyebrow: "input y print",
          figura: (beat) => <LeerFigure beat={beat} />,
          textos: [
            <p key="a"><Py>input</Py> muestra el mensaje y espera. Lo que devuelve es <strong>siempre texto</strong>.</p>,
            <p key="b">Si es un número, se convierte al leerlo: <Py>int</Py> para unidades, <Py>float</Py> para precios y medidas.</p>,
            <p key="c"><Py>round(total, 2)</Py> redondea a dos decimales. <Py>print</Py> separa con un espacio lo que va entre comas.</p>,
          ],
        },
        {
          titulo: "Contar, sumar y buscar el mayor",
          eyebrow: "tres patrones que se repiten",
          figura: (beat) => <PatronesFigure beat={beat} />,
          textos: [
            <p key="a">Casi todos los programas de examen combinan estos tres. Para contar, un <strong>contador</strong> que sube de uno en uno.</p>,
            <p key="b">Para sumar, un <strong>acumulador</strong>. La media es el acumulador entre el contador.</p>,
            <p key="c">Para el mayor, se guarda el primero y se cambia cada vez que aparece otro más grande.</p>,
          ],
        },
        {
          titulo: "Leer hasta que llegue un aviso",
          eyebrow: "bucle con centinela",
          figura: (beat) => <CentinelaFigure beat={beat} />,
          textos: [
            <p key="a">Si no se sabe cuántos datos vienen, un valor especial avisa del final: el <strong>centinela</strong>. Se lee el primero antes del bucle.</p>,
            <p key="b">La última línea del cuerpo lee el siguiente. Al volver arriba, la condición decide si se sigue.</p>,
            <div key="c">
              <p>El resultado se escribe fuera del bucle, una sola vez.</p>
              <Note>«Hasta que la respuesta no sea S» o «hasta la cadena vacía» se hacen igual.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: media de los números leídos",
        lead: "Se leen números positivos hasta que llega un 0, y se escribe la media.",
        caption: "Primero se elige el patrón; después se rellena.",
        steps: [
          { tex: codigo("suma = 0", "cuantos = 0"), reason: "Una media pide un acumulador y un contador, los dos a 0." },
          { tex: codigo("x = float(input())", "while x != 0:"), reason: "Leemos el primero y seguimos mientras no sea el aviso." },
          { tex: codigo("    suma = suma + x", "    cuantos = cuantos + 1"), reason: "En cada vuelta sumamos y contamos." },
          { tex: codigo("    x = float(input())"), reason: "Leemos el siguiente, dentro del bucle." },
          { tex: codigo("if cuantos > 0:", "    print(suma / cuantos)"), reason: "Al acabar dividimos, si ha llegado alguno: entre 0 daría error." },
        ],
      }}
      reto={{
        titulo: "Reto: pon la sangría",
        lead: "El programa lee números hasta que llega un 0 y escribe la suma de los pares. Las líneas están en orden: falta sangrar las cuatro últimas.",
        caption: "Pulsa una línea para moverla: sin sangría, un nivel o dos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: siete líneas de un programa; las cuatro últimas se sangran" interactive>
            <Programa x={70} y={22} w={340} size={17} lh={LH} lineas={[...R8.fijas, ...R8.moviles.map(() => "")]} />
            {R8.moviles.map((texto, k) => {
              const nivel = state.s[k]!;
              const y = 22 + 7 + LH * (k + 3);
              return (
                <g key={k} {...pulsable(`Línea ${k + 4}, ${texto}: ${nivel === 0 ? "sin sangría" : nivel === 1 ? "un nivel" : "dos niveles"}`, () => setState((s) => ({ s: s.s.map((v, i) => (i === k ? (v + 1) % 3 : v)), checked: false })))}>
                  <rect x={70} y={y} width={340} height={LH} fill="transparent" />
                  {[1, 2].map((n) => <line key={n} x1={82 + 38 * n} y1={y + 2} x2={82 + 38 * n} y2={y + LH - 2} stroke="#cbd5e1" strokeDasharray="3 3" />)}
                  <rect x={76 + 38 * nivel} y={y + 3} width={texto.length * 9.52 + 16} height={LH - 6} rx={6} fill={CAL.pTint} stroke={color} strokeWidth={1.5} />
                  <text x={84 + 38 * nivel} y={y + 22} fontSize={17} fill={color} textLength={texto.length * 9.52} lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "ui-monospace, Consolas, monospace", whiteSpace: "pre" }}>{texto}</text>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
