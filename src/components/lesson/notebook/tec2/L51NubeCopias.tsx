"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 5. Almacenamiento local y en la nube. */

export const MBPS_OPTS = ["20 MB/s", "2,5 MB/s", "160 MB/s"] as const;

export function checkBackupPlan(rule321: boolean, syncNotBackup: boolean, speedIdx: number) {
  if (!rule321) {
    return { ok: false, message: "Aplica la regla 3-2-1: 3 copias en 2 soportes distintos con al menos 1 fuera de casa (nube)." };
  }
  if (!syncNotBackup) {
    return { ok: false, message: "Si borras un archivo en una carpeta sincronizada, también se borra en la nube: no sustituye a una copia." };
  }
  if (speedIdx !== 1) {
    return { ok: false, message: "Como 1 byte = 8 bits, 20 Mbps equivalen a 20 / 8 = 2,5 MB/s." };
  }
  return { ok: true, message: "Conseguido: regla 3-2-1 activa, copia independiente de sincronización y 20 Mbps = 2,5 MB/s." };
}

type State = { rule321: boolean; syncNotBackup: boolean; speedIdx: number; checked: boolean };
const INITIAL: State = { rule321: false, syncNotBackup: false, speedIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    rule321: s.rule321 === true,
    syncNotBackup: s.syncNotBackup === true,
    speedIdx: inIdx(s.speedIdx, MBPS_OPTS.length) ? (s.speedIdx as number) : INITIAL.speedIdx,
    checked: s.checked === true,
  };
};

function LocalVsCloudScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre almacenamiento local y en la nube">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Local frente a nube" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Local (SSD / USB)" tone="blue" w={152} />
      <text x={129} y={128} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        Funciona sin internet ✓
      </text>
      <text x={129} y={160} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Control físico directo
      </text>
      <text x={129} y={196} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        Riesgo: pérdida o rotura
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Nube (Drive / OneDrive)" tone="ok" w={164} />
      <text x={351} y={128} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        Acceso desde cualquier sitio ✓
      </text>
      <text x={351} y={160} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Fácil de compartir en equipo
      </text>
      <text x={351} y={196} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        Requiere conexión a internet
      </text>
    </svg>
  );
}

function Rule321Scene({ beat }: { beat: number }) {
  const id = useTecId();
  const [disaster, setDisaster] = useState<0 | 1 | 2>(0);
  const status = [
    { pc: true, ext: true, cloud: true, msg: "3 copias · 2 soportes · 1 fuera de casa ✓" },
    { pc: false, ext: true, cloud: true, msg: "Falla el PC: recuperas al instante del disco externo o nube ✓" },
    { pc: false, ext: false, cloud: true, msg: "Incendio o robo en casa: sobrevive la copia en la nube ✓" },
  ][disaster];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simulador de la regla de copias de seguridad 3-2-1 ante fallos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Regla 3-2-1 de copias" />
      <Badge x={392} y={25} text="Datos a salvo ✓" tone="ok" w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={102} y={116} text={status.pc ? "PC: OK" : "PC: Roto ✗"} tone={status.pc ? "ok" : "warn"} w={112} />
      <Badge x={240} y={116} text={status.ext ? "Disco ext: OK" : "Disco ext: ✗"} tone={status.ext ? "ok" : "warn"} w={120} />
      <Badge x={378} y={116} text="Nube: OK ✓" tone="ok" w={112} />
      <text x={240} y={184} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        {status.msg}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="Todo sano" active={disaster === 0} color={TPAL.ok} ariaLabel="Estado sano" onClick={() => setDisaster(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="Falla disco PC" active={disaster === 1} color={TPAL.blueprint} ariaLabel="Simular fallo de PC" onClick={() => setDisaster(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="Robo en casa" active={disaster === 2} color={TPAL.warn} ariaLabel="Simular robo en casa" onClick={() => setDisaster(2)} />
        </g>
      )}
    </svg>
  );
}

function UploadSpeedScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conversión de megabits por segundo a megabytes por segundo y tiempo de subida">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Velocidad de subida (Mbps)" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={90} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
        1 byte (B) = 8 bits (b)
      </text>
      <Badge x={240} y={138} text="20 Mbps ÷ 8 = 2,5 MB/s" tone="ok" w={236} />
      <Badge x={240} y={190} text="10 GB (80 000 Mb) ÷ 80 Mbps = 1000 s" tone="blue" w={312} />
      <text x={240} y={244} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Fíjate siempre en la «b» minúscula (bits) frente a la «B» mayúscula (bytes)
      </text>
    </svg>
  );
}

function BackupChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.rule321;
  const ok2 = state.syncNotBackup;
  const ok3 = state.speedIdx === 1;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar un plan de copias 3-2-1 y convertir 20 Mbps a MB por segundo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Plan de copias de seguridad" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Estrategia:  ${state.rule321 ? "Regla 3-2-1 (PC + ext. + nube) ✓" : "Solo en un pendrive ✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Borrar en carpeta sincronizada:  ${state.syncNotBackup ? "también borra en nube ✓" : "crea copia eterna ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Velocidad 20 Mbps en MB/s:  ${MBPS_OPTS[state.speedIdx]} ${ok3 ? "✓" : "✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={state.rule321 ? "plan: 3-2-1" : "plan: 1 USB"}
        aria="Activar regla 3-2-1"
        onPress={() => onSet({ rule321: !state.rule321 })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.syncNotBackup ? "sync: replica" : "sync: copia fija"}
        aria="Cambiar comportamiento de sincronización"
        onPress={() => onSet({ syncNotBackup: !state.syncNotBackup })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={`20 Mbps: ${MBPS_OPTS[state.speedIdx]}`}
        aria={`Cambiar conversión de 20 Mbps, actual ${MBPS_OPTS[state.speedIdx]}`}
        onPress={() => onSet({ speedIdx: (state.speedIdx + 1) % MBPS_OPTS.length })}
        color={ok3 ? TPAL.ok : TPAL.blueprint}
      />

      <Badge x={240} y={290} text="3 copias · 2 soportes · 1 fuera de casa · divide Mbps entre 8" tone="blue" w={366} />
    </svg>
  );
}

export default function L51NubeCopias() {
  const [state, setState] = useNotebookState("tec2-51", INITIAL, validate);
  const result = state.checked ? checkBackupPlan(state.rule321, state.syncNotBackup, state.speedIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Almacenamiento local y en la nube",
      beats: 1,
      tutor: {
        say: ["El almacenamiento local funciona sin internet; la nube permite acceder y colaborar desde cualquier dispositivo."],
        doubts: [{ id: "sync", label: "¿Sincronizar es igual que hacer backup?", message: "No: si borras un archivo sincronizado, se borra también en la nube." }],
      },
    },
    {
      title: "La regla 3-2-1",
      beats: 2,
      tutor: {
        say: ["Tres copias, en dos soportes distintos y una fuera de casa garantizan que tus proyectos sobrevivan a cualquier accidente."],
        doubts: [{ id: "dos", label: "¿Por qué dos soportes distintos?", message: "Para que un fallo físico en un disco no destruya todas las copias." }],
      },
    },
    {
      title: "Velocidad de subida",
      beats: 1,
      tutor: {
        say: ["Las conexiones se miden en megabits por segundo (Mbps): divide entre 8 para saber cuántos megabytes por segundo subes."],
        doubts: [{ id: "tiempo", label: "¿Por qué tardan más las subidas?", message: "En muchas líneas la velocidad de subida es menor que la de bajada y los vídeos ocupan gigabytes." }],
      },
    },
    {
      title: "Diseña tu plan de copias",
      done: solved,
      tutor: {
        say: ["Configura la regla 3-2-1, distingue sincronización de copia y convierte 20 Mbps a MB/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Regla 3-2-1, la sincronización replica borrados y 20 / 8 = 2,5 MB/s." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-51" title="Almacenamiento local y en la nube" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde viven los datos">Almacenamiento local y en la nube</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Combinar almacenamiento local y en la nube une rapidez sin conexión con acceso desde cualquier lugar.</p>
                  <Note tone="blue">Sincronizar replica cambios y borrados; haz siempre copias con histórico.</Note>
                </div>
                <div>
                  <LocalVsCloudScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; copias a prueba de fallos">La regla 3-2-1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La regla 3-2-1 protege frente a averías de disco, borrados accidentales y robos o incendios.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Simula una avería del ordenador o un robo en casa para comprobar qué copia te salva.</p>
                  </Reveal>
                </div>
                <div>
                  <Rule321Scene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; bits frente a bytes">Velocidad de subida</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para estimar cuánto tarda una copia en la nube convertimos los datos y la velocidad a la misma unidad.</p>
                </div>
                <div>
                  <UploadSpeedScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña tu plan de copias</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta las tres decisiones para proteger tus proyectos digitales y calcular tu velocidad real de subida.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <BackupChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
