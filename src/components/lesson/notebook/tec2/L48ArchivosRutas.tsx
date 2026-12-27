"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 2. Archivos, carpetas y rutas. */

export const PATH_OPTS = ["Descargas/instalador.exe", "../Descargas/instalador.exe", "../../Descargas/instalador.exe"] as const;
export const FILENAME_OPTS = ["foto final (1).jpg", "2025-03-14_plano_v2.dxf"] as const;

export function checkFilePaths(pathIdx: number, nameIdx: number, noRenameExt: boolean) {
  if (pathIdx !== 2) {
    return { ok: false, message: "Desde Documentos/Tecnologia debes subir dos niveles («../..») para llegar a la raíz y entrar en Descargas." };
  }
  if (nameIdx !== 1) {
    return { ok: false, message: "Evita espacios y paréntesis: usa fecha ISO (AAAA-MM-DD) y guion bajo." };
  }
  if (!noRenameExt) {
    return { ok: false, message: "Cambiar la extensión a mano no convierte el archivo; suele impedir que se abra bien." };
  }
  return { ok: true, message: "Conseguido: ruta relativa ../../Descargas/instalador.exe, nombre limpio con fecha y extensión intacta." };
}

type State = { pathIdx: number; nameIdx: number; noRenameExt: boolean; checked: boolean };
const INITIAL: State = { pathIdx: 0, nameIdx: 0, noRenameExt: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    pathIdx: inIdx(s.pathIdx, PATH_OPTS.length) ? (s.pathIdx as number) : INITIAL.pathIdx,
    nameIdx: inIdx(s.nameIdx, FILENAME_OPTS.length) ? (s.nameIdx as number) : INITIAL.nameIdx,
    noRenameExt: s.noRenameExt === true,
    checked: s.checked === true,
  };
};

function FolderTreeScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de carpetas y archivos con extensiones">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Árbol de carpetas" />

      <rect x={26} y={50} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={52} y={84} fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
        / (Raíz)
      </text>
      <text x={78} y={114} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        ├── Documentos/
      </text>
      <text x={112} y={142} fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
        │   └── Tecnologia/  ← estás aquí
      </text>
      <text x={144} y={170} fontSize={11} fill={TPAL.muted}>
        │       └── memoria_v2.pdf
      </text>
      <text x={78} y={202} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        └── Descargas/
      </text>
      <text x={112} y={230} fontSize={11} fill={TPAL.warn}>
        └── instalador.exe
      </text>
      <text x={240} y={260} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Cada «..» sube una carpeta hacia la raíz
      </text>
    </svg>
  );
}

function PathExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [relative, setRelative] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre ruta absoluta y ruta relativa">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ruta absoluta frente a relativa" />
      <Badge x={392} y={25} text={relative ? "Ruta relativa" : "Ruta absoluta"} tone={relative ? "ok" : "blue"} w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={relative ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
      <text x={240} y={86} textAnchor="middle" fontSize={11.5} fill={TPAL.muted}>
        Carpeta actual: /Documentos/Tecnologia
      </text>
      <Badge
        x={240}
        y={138}
        text={relative ? "../../Descargas/instalador.exe" : "/Descargas/instalador.exe"}
        tone={relative ? "ok" : "blue"}
        w={298}
      />
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        {relative ? "Parte de donde estás: sube 2 niveles (../..) y baja a Descargas" : "Empieza siempre desde la raíz (/), da igual dónde estés"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={116}
          y={254}
          w={248}
          h={28}
          label={relative ? "Ver ruta absoluta" : "Ver ruta relativa (con ..)"}
          active={relative}
          color={TPAL.ok}
          ariaLabel="Alternar entre ruta absoluta y relativa"
          onClick={() => setRelative((v) => !v)}
        />
      )}
    </svg>
  );
}

function ExtensionsScene() {
  const id = useTecId();
  const groups = [
    { name: "Documentos", ext: ".docx · .odt · .pdf", tone: "blue" as const },
    { name: "Imágenes", ext: ".jpg · .png · .svg", tone: "warn" as const },
    { name: "Hojas cálculo", ext: ".xlsx · .ods · .csv", tone: "ok" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de archivos según su extensión">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Extensiones y tamaños" />
      {groups.map((g, k) => {
        const y = 52 + k * 66;
        return (
          <g key={g.name}>
            <rect x={26} y={y} width={428} height={52} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={96} y={y + 26} text={g.name} tone={g.tone} w={116} />
            <text x={174} y={y + 30} fontSize={12} fontWeight={700} fill={TPAL.ink}>
              {g.ext}
            </text>
          </g>
        );
      })}
      <Badge x={240} y={276} text="Ejemplo de tamaño: 2,5 MB × 1024 = 2560 KB" tone="blue" w={322} />
    </svg>
  );
}

function PathsChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.pathIdx === 2;
  const ok2 = state.nameIdx === 1;
  const ok3 = state.noRenameExt;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir ruta relativa correcta y buenas prácticas de archivos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Rutas y nombres limpios" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Ruta relativa:  ${PATH_OPTS[state.pathIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Mejor nombre:  ${FILENAME_OPTS[state.nameIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Convertir formato:  ${state.noRenameExt ? "Exportar (no renombrar ext.) ✓" : "Cambiar .docx a .pdf a mano ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`ruta: #${state.pathIdx + 1}`}
        aria={`Cambiar ruta relativa, actual ${PATH_OPTS[state.pathIdx]}`}
        onPress={() => onSet({ pathIdx: (state.pathIdx + 1) % PATH_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={ok2 ? "nombre: ISO_v2" : "nombre: espacios"}
        aria="Cambiar estilo de nombre de archivo"
        onPress={() => onSet({ nameIdx: (state.nameIdx + 1) % FILENAME_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.noRenameExt ? "ext: exportar" : "ext: renombrar"}
        aria="Cambiar forma de cambiar formato de archivo"
        onPress={() => onSet({ noRenameExt: !state.noRenameExt })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Desde Documentos/Tecnologia hasta Descargas/instalador.exe" tone="blue" w={366} />
    </svg>
  );
}

export default function L48ArchivosRutas() {
  const [state, setState] = useNotebookState("tec2-48", INITIAL, validate);
  const result = state.checked ? checkFilePaths(state.pathIdx, state.nameIdx, state.noRenameExt) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Archivos y árbol de carpetas",
      beats: 1,
      tutor: {
        say: ["Las carpetas forman una estructura en árbol desde la raíz; cada archivo tiene nombre y extensión."],
        doubts: [{ id: "ext", label: "¿Qué indica la extensión?", message: "El formato del archivo (.pdf, .png, .xlsx) y qué programa lo abre." }],
      },
    },
    {
      title: "Ruta absoluta y relativa",
      beats: 2,
      tutor: {
        say: ["La ruta absoluta parte de la raíz; la relativa parte de la carpeta donde estás usando «..» para subir."],
        doubts: [{ id: "puntos", label: "¿Qué significa «..»?", message: "Subir un nivel hacia la carpeta padre." }],
      },
    },
    {
      title: "Extensiones y unidades",
      beats: 1,
      tutor: {
        say: ["Conocer las extensiones habituales y pasar entre KB, MB y GB ayuda a organizar proyectos sin errores."],
        doubts: [{ id: "kb", label: "¿Cuántos KB son 2,5 MB?", message: "2,5 · 1024 = 2560 KB." }],
      },
    },
    {
      title: "Navega y organiza archivos",
      done: solved,
      tutor: {
        say: ["Indica la ruta relativa desde Documentos/Tecnologia hasta Descargas/instalador.exe y elige buenas prácticas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sube dos niveles (../../Descargas/instalador.exe), usa fecha ISO y exporta en vez de renombrar extensión." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-48" title="Archivos, carpetas y rutas" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden digital">Archivos y árbol de carpetas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una buena estructura por asignaturas o proyectos ahorra tiempo y evita perder entregas.</p>
                  <Note tone="blue">Poner la fecha al revés (2025-03-14) ordena automáticamente por cronología.</Note>
                </div>
                <div>
                  <FolderTreeScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo llegar a un archivo">Ruta absoluta y relativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Podemos indicar la dirección de un archivo desde la raíz (absoluta) o desde nuestra carpeta actual (relativa).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alterna entre ambas vistas para ver cómo «../..» sube dos carpetas.</p>
                  </Reveal>
                </div>
                <div>
                  <PathExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; formatos">Extensiones y unidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Nunca cambies la extensión a mano para «convertir» un archivo: usa Guardar como o Exportar.</p>
                </div>
                <div>
                  <ExtensionsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Navega y organiza archivos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura la ruta relativa correcta desde Documentos/Tecnologia hasta Descargas/instalador.exe y las dos buenas prácticas de gestión.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PathsChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
