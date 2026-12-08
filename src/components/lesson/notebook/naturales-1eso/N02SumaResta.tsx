"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, LinePoint, Mark, nat, NumberLine } from "./shared";

type State = { j: number; checked: boolean };
const INITIAL: State = { j: 397, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { j: Math.round(num(s.j, 397, 397, 683)), checked: s.checked === true };
};

/** Reto: partir 397 + 286 en un primer salto hasta la centena redonda y el resto. */
export function checkCompensation(j: number) {
  if (j === 400)
    return {
      ok: true,
      message: "Conseguido: 397 + 286 = 400 + 283 = 683. Los 3 que se suman al primero se quitan al segundo.",
    };
  if (j === 397)
    return { ok: false, message: "J sigue en 397: no has partido el salto. Arrástralo hasta un número redondo." };
  if (j % 100 === 0)
    return {
      ok: false,
      message: `J está en ${nat(j)}: el primer salto, +${j - 397}, no es cómodo. Busca la centena más cercana a 397.`,
    };
  return {
    ok: false,
    message: `J está en ${nat(j)}, que no es un número redondo. Llévalo a la centena más cercana a 397.`,
  };
}

export default function N02SumaResta() {
  const [state, setState] = useNotebookState("n1e-02", INITIAL, validate);
  const result = state.checked ? checkCompensation(state.j) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sumar es avanzar",
      beats: 3,
      tutor: {
        say: ["En la recta, sumar es dar un salto hacia la derecha."],
        doubts: [
          {
            id: "juntar",
            label: "¿Por qué un salto?",
            message: "Sumar es juntar o añadir. Partes de una cantidad y avanzas lo que añades.",
          },
        ],
      },
    },
    {
      title: "Restar es medir la diferencia",
      beats: 3,
      tutor: {
        say: ["La resta es la distancia entre dos números: lo que falta o lo que sobra."],
        doubts: [
          {
            id: "orden",
            label: "¿Puedo cambiar el orden?",
            message: "No: 828 − 693 no es lo mismo que 693 − 828.",
            detail: ["Con números naturales solo se resta un número menor o igual de otro mayor."],
          },
        ],
      },
    },
    {
      title: "El orden de los sumandos",
      beats: 3,
      tutor: {
        say: ["Si cambias el orden de los saltos, llegas al mismo sitio."],
        doubts: [
          {
            id: "nombres",
            label: "¿Cómo se llaman estas propiedades?",
            message: "Conmutativa: cambiar el orden. Asociativa: cambiar cómo se agrupan.",
          },
          {
            id: "resta",
            label: "¿Sirve para la resta?",
            message: "No. En la resta, el orden y la agrupación cambian el resultado.",
          },
        ],
      },
    },
    {
      title: "El paréntesis manda",
      beats: 2,
      tutor: {
        say: ["Lo que está entre paréntesis se calcula primero."],
        doubts: [
          {
            id: "sin",
            label: "¿Y si no hay paréntesis?",
            message: "Sumas y restas se hacen de izquierda a derecha.",
          },
        ],
      },
    },
    {
      title: "Compensar",
      beats: 3,
      tutor: {
        say: ["Para sumar de cabeza, busca números redondos: lo que das a un sumando se lo quitas al otro."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué no cambia el resultado?",
            message: "Sumas 2 y restas 2: en total no añades nada.",
          },
        ],
      },
    },
    {
      title: "Reto: calcula de cabeza",
      done: result?.ok === true,
      tutor: {
        say: ["Parte el salto de 397 + 286 para que el primer trozo acabe en un número redondo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A 397 le faltan 3 para la centena siguiente.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-02"
      title="Suma y resta"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la suma como salto">Sumar es avanzar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Sumar es juntar, añadir. En la recta, es avanzar hacia la derecha.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Partimos de 245.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Añadir 130 es dar un salto de 130 hacia la derecha.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="245 + 130 = 375" />
                    <p className="nb-caption">Los números que se suman son los sumandos; el resultado, la suma.</p>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de 0 a 500 con el salto 245 + 130" min={0} max={500} tick={10} every={10}>
                    {(line) => (
                      <>
                        <Jump line={line} from={0} to={245} label="245" color={C.muted} dashed />
                        {beat >= 1 && <Jump line={line} from={245} to={375} label="+130" color={C.curve} />}
                        <Mark line={line} at={245} />
                        {beat >= 2 && <Mark line={line} at={375} label="375" color={C.tangent} above={false} />}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Gris: de dónde partimos. Azul: lo que se añade.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la resta como distancia">Restar es medir la diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ahorras 693 € y quieres algo que cuesta 828 €. ¿Cuánto te falta?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Quitar: de 828 quito 693.</p>
                    <Formula tex="828 - 693 = 135" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Completar: ¿cuánto sumo a 693 para llegar a 828? El mismo salto.</p>
                    <Formula tex="693 + 135 = 828" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">El orden importa: 828 − 693 ≠ 693 − 828.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de 650 a 850 con la diferencia entre 693 y 828" min={650} max={850} tick={10} every={5}>
                    {(line) => (
                      <>
                        <Mark line={line} at={693} label="693" color={C.secant} above={false} />
                        <Mark line={line} at={828} label="828" color={C.ink} above={false} />
                        {beat === 0 && <Jump line={line} from={693} to={828} label="?" color={C.muted} dashed />}
                        {beat >= 1 && <Jump line={line} from={693} to={828} label="+135" color={C.tangent} />}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Lo que falta es la distancia entre los dos números.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · conmutativa y asociativa">El orden de los sumandos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Calculamos 27 + 45 + 13 de dos formas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Arriba: en el orden escrito. Se llega a 85.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Abajo: primero 27 + 13, que da 40, y después 45. Se llega al mismo sitio.</p>
                    <Formula tex="(27 + 13) + 45 = 40 + 45 = 85" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Conmutativa: el orden de los sumandos no cambia la suma. Asociativa: tampoco cómo se agrupan.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="27 + 45 + 13 en el orden escrito" min={0} max={100} tick={1} every={10} height={150} y={100}>
                    {(line) => (
                      <>
                        <Jump line={line} from={0} to={27} label="27" color={C.curve} />
                        <Jump line={line} from={27} to={72} label="+45" color={C.curve} />
                        <Jump line={line} from={72} to={85} label="+13" color={C.curve} />
                        <Mark line={line} at={85} color={C.tangent} />
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="27 + 13 primero y después 45" min={0} max={100} tick={1} every={10} height={150} y={100}>
                      {(line) => (
                        <>
                          <Jump line={line} from={0} to={27} label="27" color={C.secant} />
                          <Jump line={line} from={27} to={40} label="+13" color={C.secant} />
                          <Jump line={line} from={40} to={85} label="+45" color={C.secant} />
                          <Mark line={line} at={85} color={C.tangent} />
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Arriba: en orden. Abajo: agrupando 27 + 13.</p>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué se calcula primero">El paréntesis manda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Los mismos números, dos resultados distintos.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(50 - 20) - 10 = 30 - 10 = 20" />
                    <p className="nb-caption">Arriba: se quitan 20 y luego 10.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="50 - (20 - 10) = 50 - 10 = 40" />
                    <p className="nb-caption">Abajo: primero el paréntesis, 20 − 10 = 10, y se quita solo eso.</p>
                    <Note tone="green">El paréntesis indica qué operación se hace primero.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="(50 − 20) − 10 en la recta" min={0} max={60} tick={1} every={10} height={150} y={100}>
                    {(line) => (
                      <>
                        <Jump line={line} from={50} to={30} label="−20" color={C.curve} />
                        <Jump line={line} from={30} to={20} label="−10" color={C.curve} />
                        <Mark line={line} at={50} />
                        <Mark line={line} at={20} color={C.curve} />
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="50 − (20 − 10) en la recta" min={0} max={60} tick={1} every={10} height={150} y={100}>
                      {(line) => (
                        <>
                          <Jump line={line} from={50} to={40} label="−(20 − 10)" color={C.secant} lift={1.4} />
                          <Mark line={line} at={50} />
                          <Mark line={line} at={40} color={C.secant} />
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Arriba: (50 − 20) − 10. Abajo: 50 − (20 − 10).</p>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar · cálculo mental">Compensar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">398 + 145 cuesta de cabeza. 400 + 143, no.</p>
                  <Reveal at={0} beat={beat}>
                    <p>A 398 le faltan 2 para llegar a 400.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esos 2 se los quitamos al otro sumando: 145 − 2 = 143.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="398 + 145 = 400 + 143 = 543" />
                    <Note tone="green">Lo que se suma a un sumando se resta al otro: la suma no cambia.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de 380 a 560 con 398 + 145" min={380} max={560} tick={10} every={2}>
                    {(line) => (
                      <>
                        <Mark line={line} at={398} label="398" above={false} />
                        {beat === 0 && <Jump line={line} from={398} to={543} label="+145" color={C.curve} />}
                        {beat >= 1 && (
                          <>
                            <Jump line={line} from={398} to={400} label="+2" color={C.secant} below />
                            <Jump line={line} from={400} to={543} label="+143" color={C.curve} />
                          </>
                        )}
                        {beat >= 2 && <Mark line={line} at={543} label="543" color={C.tangent} above={false} />}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">El salto se parte en dos: hasta 400 y el resto.</p>
                </div>
              </div>
            </>
          );
        const j = state.j;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Calcula de cabeza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El salto azul es 397 + 286. Arrastra J para partirlo en dos saltos, de modo que el primero acabe en
                  un número redondo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
                {solved && <Formula tex="397 + 286 = 400 + 283 = 683" />}
              </div>
              <div>
                <NumberLine label="Reto: 397 + 286 en la recta" min={350} max={700} tick={10} every={5} height={220}>
                  {(line) => (
                    <>
                      <Mark line={line} at={397} label="397" above={false} />
                      {j > 397 && <Jump line={line} from={397} to={j} label={`+${j - 397}`} color={C.secant} below={j - 397 <= 20} />}
                      {j < 683 && <Jump line={line} from={j} to={683} label={`+${683 - j}`} color={C.curve} />}
                      <text x={line.x(683)} y={line.y + 44} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                        {solved ? "683" : "?"}
                      </text>
                      <text x={line.x(j)} y={line.y + 72} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                        J = {nat(j)}
                      </text>
                      <LinePoint line={line} at={j} name="J" step={1} min={397} max={683} onMove={(v) => setState((s) => ({ ...s, j: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
                <p className="nb-caption">J se mueve de 1 en 1. Las flechas del teclado también lo mueven.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
