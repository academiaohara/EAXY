"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Esquema, type TablaBD } from "./bd";
import { T, Tabla } from "./dibujo";
import { siguiente } from "./tema1";
import { CAMPOS_8, INICIAL_8, LEVEL_4, checkR8, renglones, tabla4, tablas4 } from "./tema4";
import { D08_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 8. El problema de diseño completo, como en el examen. */

const CAMPOS: readonly string[] = CAMPOS_8;
type State = { f: string[]; checked: boolean };
const INITIAL: State = { f: [...INICIAL_8], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 6 && s.f.every((v) => CAMPOS.includes(v)) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

const EDITORIALES: TablaBD = { n: "Editoriales", x: 14, y: 12, w: 142, campos: ["*IdEditorial", "Nombre", "País"] };
const SOCIOS: TablaBD = { n: "Socios", x: 324, y: 12, w: 142, campos: ["*IdSocio", "Nombre", "Teléfono"] };
const libros = (fk: boolean): TablaBD => ({ n: "Libros", x: 14, y: 166, w: 142, campos: ["*IdLibro", "Título", "Año", ...(fk ? ["#IdEditorial"] : [])] });
const PRESTAMOS: TablaBD = { n: "Préstamos", x: 324, y: 166, w: 142, color: CAL.p, campos: ["*IdPréstamo", "#IdLibro", "#IdSocio", "Fecha"] };

function EntidadesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres entidades con sus datos, sin ninguna relación">
      <Esquema
        rh={24}
        size={16}
        relaciones={[]}
        tablas={[EDITORIALES, libros(false), SOCIOS].map((t) => ({ ...t, campos: beat === 0 ? t.campos.slice(1) : t.campos }))}
      />
      <T x={395} y={216} size={20} bold color={beat === 0 ? CAL.f : CAL.g}>{beat === 0 ? "3 entidades" : "+ su Id"}</T>
    </Hoja>
  );
}

function RelacionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cada frase del enunciado con el tipo de relación y lo que hay que añadir">
      <Tabla
        x={14}
        y={50}
        rh={52}
        size={18}
        headSize={16}
        cols={[{ w: 166, head: "relación" }, { w: 62, head: "tipo" }, { w: 224, head: "qué se añade" }]}
        filas={[["Editoriales, Libros", "1:n", "IdEditorial en Libros"], ["Socios, Libros", "n:m", "la tabla Préstamos"]].slice(0, beat + 1)}
        tono={(_, j) => (j === 1 ? { fill: CAL.fTint, color: CAL.f } : j === 2 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
      />
      {beat >= 1 && <T x={240} y={250} size={20} bold color={CAL.ok}>3 entidades + 1 relación n:m = 4 tablas</T>}
    </Hoja>
  );
}

function FinalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Esquema final de la biblioteca con cuatro tablas y tres relaciones">
      <Esquema
        rh={24}
        size={16}
        r={10}
        tablas={[EDITORIALES, libros(true), SOCIOS, PRESTAMOS]}
        relaciones={[{ t1: 0, t2: 1, v1: "1", v2: "n" }, { t1: 1, t2: 3, v1: "1", v2: "n" }, { t1: 2, t2: 3, v1: "1", v2: "n" }]}
      />
      {beat >= 1 && <T x={240} y={78} size={18} bold color={CAL.p}>3 FK: 3 líneas</T>}
    </Hoja>
  );
}

export default function D08DisenoCompleto() {
  const [state, setState] = useNotebookState("inf4-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.f) : null;
  const hueco = (k: number, donde: string) => ({
    text: state.f[k]!,
    label: `Hueco de ${donde}`,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? siguiente(CAMPOS, v) : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf4-08"
      title="El problema de diseño completo"
      level={LEVEL_4}
      dudas={D08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Primero, las entidades",
          eyebrow: "leer el enunciado",
          figura: (beat) => <EntidadesFigure beat={beat} />,
          textos: [
            <p key="a">«Una biblioteca guarda sus libros (título, año), las editoriales (nombre, país) y los socios (nombre, teléfono).» Cada lista de datos es una tabla.</p>,
            <p key="b">A cada tabla se le añade su clave principal, aunque el enunciado no la pida.</p>,
          ],
        },
        {
          titulo: "Después, las relaciones",
          eyebrow: "una frase, una decisión",
          figura: (beat) => <RelacionesFigure beat={beat} />,
          textos: [
            <p key="a">«Una editorial publica varios libros, y cada libro es de una sola.» Es 1:n: la clave ajena va en Libros.</p>,
            <p key="b">«Un socio saca varios libros y un libro lo sacan varios socios; interesa la fecha.» Es n:m: tabla nueva, con la fecha dentro.</p>,
          ],
        },
        {
          titulo: "El esquema y el repaso",
          eyebrow: "lo que se entrega",
          figura: (beat) => <FinalFigure beat={beat} />,
          textos: [
            <p key="a">Se dibujan las tablas con PK y FK y se unen con líneas, poniendo el 1 y la n en cada extremo.</p>,
            <div key="b">
              <p>Antes de entregar, se cuenta: hay <strong>una línea por cada clave ajena</strong>, y la n está siempre en la tabla que la guarda.</p>
              <Note>Repasa también que cada dato del enunciado esté en una tabla, y en una sola.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: sin dibujo, en cuatro pasos",
        lead: "El examen acepta el esquema de tablas o el diagrama E-R. En los dos casos hay que indicar claves y relaciones.",
        caption: "Es el mismo problema de la biblioteca.",
        steps: [
          { tex: tablas4(["Editoriales", "*IdEditorial", "Nombre", "País"], ["Socios", "*IdSocio", "Nombre", "Teléfono"]), reason: "Escribimos las tablas que no guardan claves de otras." },
          { tex: tabla4("Libros", "*IdLibro", "Título", "Año", "#IdEditorial"), reason: "Añadimos la que está en el lado n de una 1:n, con su clave ajena." },
          { tex: tabla4("Préstamos", "*IdPréstamo", "#IdLibro", "#IdSocio", "Fecha"), reason: "Creamos la tabla de la n:m." },
          { tex: renglones("Editoriales 1:n Libros; Libros 1:n Préstamos", "Socios 1:n Préstamos"), reason: "Escribimos las relaciones: una por cada clave ajena." },
        ],
      }}
      reto={{
        titulo: "Reto: el gimnasio",
        lead: "Un monitor da varias clases y cada clase la da un solo monitor. Un socio reserva varias clases y en cada clase hay varios socios. De cada reserva se guarda la fecha. Rellena los huecos que hagan falta.",
        caption: "Pulsa un hueco para cambiarlo. Los que sobran se quedan con la raya.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tablas Monitores, Clases, Socios y Reservas con seis huecos" interactive>
            <Esquema
              rh={27}
              relaciones={[]}
              tablas={[
                { n: "Monitores", x: 20, y: 12, w: 150, campos: ["*IdMonitor", "Nombre", hueco(0, "Monitores")] },
                { n: "Clases", x: 20, y: 158, w: 150, campos: ["*IdClase", "Nombre", "Hora", hueco(1, "Clases")] },
                { n: "Socios", x: 310, y: 12, w: 150, campos: ["*IdSocio", "Nombre", hueco(2, "Socios")] },
                { n: "Reservas", x: 310, y: 158, w: 150, color: result?.ok ? CAL.ok : CAL.f, campos: ["*IdReserva", hueco(3, "Reservas, 1"), hueco(4, "Reservas, 2"), hueco(5, "Reservas, 3")] },
              ]}
            />
          </Hoja>
        ),
      }}
    />
  );
}
