"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Aparato, Bloque, Bus, tinte } from "./hardware";
import { Encargos, Papel, Persona, esLista } from "./sistema";
import { CLASES_4, ENCARGOS_4, LEVEL_6, checkR4, renglones } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 4. Usuarios y entorno seguro. */

type State = { c: string[]; checked: boolean };
const INITIAL: State = { c: ENCARGOS_4.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.c, ENCARGOS_4.length, CLASES_4) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

function AisladosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cada proceso trabaja en su zona de memoria y usa el hardware a través del sistema operativo">
      <Bloque x={20} y={16} w={168} h={78} n="proceso A" sub="su memoria" size={22} subSize={18} />
      <Bloque x={292} y={16} w={168} h={78} n="proceso B" sub="su memoria" size={22} subSize={18} color={CAL.p} />
      <path d="M 196 55 H 222 M 258 55 H 284" stroke={CAL.bad} strokeWidth={2.6} strokeDasharray="6 5" />
      <path d="M 228 43 L 252 67 M 252 43 L 228 67" stroke={CAL.bad} strokeWidth={4.5} strokeLinecap="round" />
      {beat >= 1 && (
        <>
          <Bus x1={104} y1={102} x2={104} y2={142} g={12} color={CAL.f} doble />
          <Bus x1={376} y1={102} x2={376} y2={142} g={12} color={CAL.p} doble />
          <rect x={20} y={148} width={440} height={58} rx={9} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.8} />
          <T x={240} y={184} size={23} bold color={CAL.ok}>sistema operativo</T>
          <Bus x1={240} y1={212} x2={240} y2={244} g={12} color={CAL.ok} doble />
          <Aparato t="hdd" x={150} y={280} s={1.3} />
          <Aparato t="placa" x={240} y={280} s={1.2} />
          <Aparato t="impresora" x={330} y={280} s={1.3} />
        </>
      )}
    </Hoja>
  );
}

function MultiFigure({ beat }: { beat: number }) {
  const zona = (x: number, n: string, c: string) => (
    <g>
      <rect x={x} y={12} width={218} height={150} rx={10} fill="#fff" stroke={c} strokeWidth={1.7} />
      <Persona x={x + 54} y={58} n={n} color={c} />
      {[0, 1, 2].map((k) => <Papel key={k} x={x + 104 + k * 34} y={44} s={1.4} color={c} />)}
      <T x={x + 109} y={144} size={19} bold color={c}>usa lo suyo</T>
    </g>
  );
  return (
    <Hoja label="Dos usuarios, cada uno con sus ficheros, y un administrador que se ocupa de lo común">
      {zona(14, "Ana", CAL.f)}
      {zona(248, "Luis", CAL.p)}
      {beat >= 1 && (
        <g>
          <rect x={14} y={184} width={452} height={122} rx={10} fill="#fff" stroke={CAL.ok} strokeWidth={1.7} />
          <Persona x={90} y={232} n="administrador" color={CAL.ok} />
          <T x={190} y={222} size={20} anchor="start">instala y quita programas</T>
          <T x={190} y={252} size={20} anchor="start">configura los aparatos</T>
          <T x={190} y={282} size={20} anchor="start">crea usuarios</T>
        </g>
      )}
    </Hoja>
  );
}

function ExcepcionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Si un proceso hace algo prohibido, el sistema operativo genera una excepción">
      <Bloque x={50} y={14} w={380} h={52} n="un proceso intenta algo prohibido" color={CAL.f} size={21} />
      <Bus x1={240} y1={74} x2={240} y2={104} g={12} color={CAL.bad} />
      <Bloque x={100} y={110} w={280} h={52} n="excepción (error)" color={CAL.bad} size={22} />
      {beat >= 1 && (
        <>
          <path d="M 170 170 L 126 204 m 1 -12 l -1 12 l 12 1 M 310 170 L 354 204 m -12 1 l 12 -1 l -1 -12" fill="none" stroke={CAL.bad} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <Bloque x={14} y={212} w={218} h={90} n="puede corregirlo" sub="si no lo hace, se cierra" color={CAL.g} size={21} subSize={18} />
          <Bloque x={248} y={212} w={218} h={90} n="caso grave" sub="el S.O. lo cierra ya" color={CAL.bad} size={21} subSize={18} />
        </>
      )}
    </Hoja>
  );
}

export default function F04Usuarios() {
  const [state, setState] = useNotebookState("inf6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.c) : null;
  return (
    <Leccion
      id="inf6-04"
      title="Usuarios y entorno seguro"
      level={LEVEL_6}
      dudas={F04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cada proceso, en su sitio",
          eyebrow: "un entorno seguro de ejecución",
          figura: (beat) => <AisladosFigure beat={beat} />,
          textos: [
            <p key="a">El S.O. ofrece a los procesos un <strong>entorno seguro</strong>. Lo primero que garantiza es que un proceso no puede interferir en otro.</p>,
            <p key="b">Lo segundo, que ninguno usa el hardware de forma descontrolada: tiene que pedírselo al S.O.</p>,
          ],
        },
        {
          titulo: "Usuarios y administrador",
          eyebrow: "sistemas multiusuario",
          figura: (beat) => <MultiFigure beat={beat} />,
          textos: [
            <p key="a">En un sistema <strong>multiusuario</strong>, el proceso de un usuario no puede borrar los datos de otro, y su información es privada.</p>,
            <p key="b">Lo que afecta a todos queda para el <strong>administrador</strong>. Un usuario normal no puede desinstalar programas ni reconfigurar un aparato.</p>,
          ],
        },
        {
          titulo: "Si un proceso lo intenta",
          eyebrow: "excepciones",
          figura: (beat) => <ExcepcionFigure beat={beat} />,
          textos: [
            <p key="a">El S.O. lo detiene y genera una <strong>excepción</strong>, que es un error.</p>,
            <div key="b">
              <p>Si se puede, deja que el proceso lo corrija. En los casos graves lo cierra y lo anota para el administrador.</p>
              <Note>En Python pasa algo parecido: si nadie se ocupa del error, el programa termina.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: permitido o error",
        lead: "Una frase cuenta lo que hace un proceso. Con tres preguntas se sabe si el sistema lo permite.",
        caption: "Lo que cuenta es el usuario que ha lanzado el proceso.",
        steps: [
          { tex: renglones("¿interfiere en otro proceso?", "  sí: error"), reason: "Miramos si toca un proceso ajeno. Eso no se permite nunca." },
          { tex: renglones("¿toca datos de otro usuario?", "  sí, sin ser administrador: error"), reason: "Miramos de quién son los datos." },
          { tex: renglones("¿cambia algo de todos?", "  sí, sin ser administrador: error"), reason: "Miramos si instala, desinstala o reconfigura un aparato." },
          { tex: renglones("tres veces no: permitido"), reason: "Si no pasa nada de eso, el proceso sigue." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿lo permite el sistema?",
        lead: "Ana y Luis son usuarios normales de la misma máquina. Decide qué acciones se permiten y cuáles dan error.",
        caption: "Pulsa la ficha de cada fila para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis acciones, permitidas o no" interactive>
            <Encargos encargos={ENCARGOS_4} clases={CLASES_4} valor={state.c} ok={result?.ok} ancho={112} onCambia={(c) => setState({ c, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
