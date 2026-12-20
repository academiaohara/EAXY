"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { DbTable, LEVEL8, Relation } from "./hojachart";
import { NOTES_TABLE, checkNorm } from "./tema8-datos";
import { H05_DOUBTS } from "./tema8-dudas";

/** Planificación de la Producción; Tema 8; 5. Tablas, claves, relaciones y las tres formas normales. */

const r = String.raw;

type State = { sel: boolean[]; checked: boolean };
const INITIAL: State = {
  sel: NOTES_TABLE.fields.map(() => false),
  checked: false,
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.sel) &&
    s.sel.length === NOTES_TABLE.fields.length &&
    s.sel.every((v) => typeof v === "boolean")
    ? { sel: [...s.sel], checked: s.checked === true }
    : INITIAL;
};

export default function H05Tablas() {
  const [state, setState] = useNotebookState("pcp8-05", INITIAL, validate);
  const result = state.checked ? checkNorm(state.sel) : null;
  const solved = result?.ok === true;
  const toggle = (k: number) =>
    setState((s) => ({
      sel: s.sel.map((v, i) => (i === k ? !v : v)),
      checked: false,
    }));

  const pages: NotebookPage[] = [
    {
      title: "Tablas, claves y relaciones",
      beats: 2,
      tutor: { doubts: H05_DOUBTS[0] },
    },
    {
      title: "Primera y segunda forma normal",
      beats: 3,
      tutor: { doubts: H05_DOUBTS[1] },
    },
    {
      title: "Tercera forma normal",
      beats: 2,
      tutor: { doubts: H05_DOUBTS[2] },
    },
    { title: "Cómo se calcula: normalizar", tutor: { doubts: H05_DOUBTS[3] } },
    {
      title: "Reto: la segunda forma normal",
      done: solved,
      tutor: { doubts: H05_DOUBTS[4] },
    },
  ];

  return (
    <Notebook
      lessonId="pcp8-05"
      title="Tablas y normalización"
      level={LEVEL8}
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada dato en su tabla">
                Tablas, claves y relaciones
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una base de datos guarda cada cosa en su tabla: clientes,
                      operarios, incidencias. La <strong>clave primaria</strong>{" "}
                      (PK) es el campo que identifica cada fila sin repetirse.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una incidencia guarda el código de su cliente: es una{" "}
                      <strong>clave ajena</strong> (FK). Un cliente puede tener
                      muchas incidencias: relación <strong>uno a varios</strong>
                      .
                    </p>
                    <Note tone="blue">
                      El nombre del cliente se escribe una sola vez, en su
                      tabla; las incidencias lo encuentran por la FK.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tabla de clientes y tabla de incidencias relacionadas"
                >
                  <DbTable
                    x={30}
                    y={60}
                    title="Clientes"
                    fields={[
                      { name: "ID_cliente", pk: true },
                      { name: "Nombre" },
                      { name: "Ciudad" },
                    ]}
                  />
                  <DbTable
                    x={290}
                    y={60}
                    w={160}
                    title="Incidencias"
                    fields={[
                      { name: "ID_incidencia", pk: true },
                      { name: "Día" },
                      { name: "Problema" },
                      {
                        name: "ID_cliente",
                        fk: beat >= 1,
                        mark: beat >= 1 ? "green" : undefined,
                      },
                    ]}
                  />
                  {beat >= 1 && <Relation x1={180} y1={96} x2={290} y2={168} />}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un valor por celda y la clave entera">
                Primera y segunda forma normal
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>1FN</strong>: cada campo guarda un solo valor. Una
                      lista de teléfonos en un campo la incumple: se lleva a
                      otra tabla con una fila por teléfono.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>2FN</strong>: con una clave de varios campos,
                      ningún campo puede depender solo de una parte. En horas
                      por empleado y proyecto, el nombre del empleado depende
                      solo del DNI.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Se arregla con tres tablas: empleados, proyectos y horas
                      de cada empleado en cada proyecto.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Tabla de horas por empleado y proyecto y su arreglo"
                >
                  {beat < 2 ? (
                    <DbTable
                      x={140}
                      y={50}
                      w={200}
                      title="Horas"
                      fields={[
                        { name: "DNI_empleado", pk: true },
                        { name: "Num_proyecto", pk: true },
                        {
                          name: "Nombre_empleado",
                          mark: beat >= 1 ? "red" : undefined,
                        },
                        {
                          name: "Nombre_proyecto",
                          mark: beat >= 1 ? "red" : undefined,
                        },
                        { name: "Horas" },
                      ]}
                    />
                  ) : (
                    <>
                      <DbTable
                        x={10}
                        y={40}
                        w={140}
                        title="Empleados"
                        fields={[
                          { name: "DNI_empleado", pk: true },
                          { name: "Nombre_emp." },
                        ]}
                      />
                      <DbTable
                        x={330}
                        y={40}
                        w={140}
                        title="Proyectos"
                        fields={[
                          { name: "Num_proyecto", pk: true },
                          { name: "Nombre_proy." },
                        ]}
                      />
                      <DbTable
                        x={180}
                        y={170}
                        w={120}
                        title="Horas"
                        fields={[
                          { name: "DNI_empleado", pk: true },
                          { name: "Num_proyecto", pk: true },
                          { name: "Horas" },
                        ]}
                      />
                      <Relation x1={150} y1={76} x2={180} y2={206} />
                      <Relation x1={330} y1={76} x2={300} y2={230} />
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; nada a través de otro campo">
                Tercera forma normal
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>3FN</strong>: los campos que no son clave dependen
                      solo de la clave, no de otro campo. Aquí el nombre y la
                      planta del departamento dependen de Id_dept, no del DNI.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se sacan a una tabla de departamentos, y en empleados
                      queda Id_dept como clave ajena.
                    </p>
                    <Note tone="red">
                      Si no, cambiar el nombre de un departamento obliga a
                      cambiarlo en todos sus empleados.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Empleados con datos del departamento y su arreglo"
                >
                  {beat < 1 ? (
                    <DbTable
                      x={140}
                      y={50}
                      w={200}
                      title="Empleados"
                      fields={[
                        { name: "DNI", pk: true },
                        { name: "Nombre" },
                        { name: "Id_dept" },
                        { name: "Nombre_dept", mark: "red" },
                        { name: "Planta_dept", mark: "red" },
                      ]}
                    />
                  ) : (
                    <>
                      <DbTable
                        x={20}
                        y={60}
                        w={160}
                        title="Empleados"
                        fields={[
                          { name: "DNI", pk: true },
                          { name: "Nombre" },
                          { name: "Id_dept", fk: true },
                        ]}
                      />
                      <DbTable
                        x={300}
                        y={60}
                        w={160}
                        title="Departamentos"
                        fields={[
                          { name: "Id_dept", pk: true },
                          { name: "Nombre_dept" },
                          { name: "Planta_dept" },
                        ]}
                      />
                      <Relation x1={300} y1={96} x2={180} y2={144} />
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
                Cómo se calcula: normalizar
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Datos: la tabla, su clave primaria y de qué depende cada
                    campo.
                  </p>
                  <p className="nb-caption">
                    Se comprueban las formas normales en orden: cada una supone
                    la anterior.
                  </p>
                </div>
                <WorkedSteps
                  id="pcp8-05-calculo"
                  steps={[
                    {
                      tex: r`\text{1FN: ¿algún campo con varios valores?}`,
                      reason: "Nueva tabla con la PK original más ese campo.",
                    },
                    {
                      tex: r`\text{2FN: ¿depende de parte de la PK?}`,
                      reason:
                        "Solo si la PK es compuesta; tabla con esa parte de PK.",
                    },
                    {
                      tex: r`\text{3FN: ¿depende de otro campo no clave?}`,
                      reason:
                        "Tabla nueva cuya PK es ese campo; aquí queda como FK.",
                    },
                    {
                      tex: r`\text{relaciones uno a varios}`,
                      reason: "De la PK de cada tabla nueva a su FK.",
                    },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Reto: la segunda forma normal
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La tabla guarda la nota de cada alumno en cada curso, con
                  clave (Cod_curso; Cod_alumno). Marca los campos que rompen la
                  2FN.
                </p>
                <p className="nb-caption">
                  Pulsa un campo para marcarlo en rojo; otra pulsación lo
                  desmarca.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  />
                </div>
                <Feedback result={result} />
              </div>
              <svg
                className="nb-graph"
                viewBox="0 0 480 320"
                role="img"
                aria-label="Tabla de notas para marcar los campos que rompen la segunda forma normal"
              >
                <DbTable
                  x={130}
                  y={40}
                  w={220}
                  rh={32}
                  title="Notas"
                  fields={[
                    ...NOTES_TABLE.key.map((k) => ({ name: k, pk: true })),
                    ...NOTES_TABLE.fields.map((f, k) => ({
                      name: f.name,
                      mark: state.sel[k] ? ("red" as const) : undefined,
                      onPress: () => toggle(k),
                      label: `Marcar ${f.name}`,
                    })),
                  ]}
                />
                <text
                  x={240}
                  y={300}
                  fontSize={12}
                  textAnchor="middle"
                  fill={P.muted}
                >
                  Un campo rompe la 2FN si depende solo del curso o solo del
                  alumno.
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
