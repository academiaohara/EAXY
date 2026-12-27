"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 6. Seguridad, privacidad y bienestar digital. */

export const LEISURE_OPTS = ["4,5 h", "2,5 h", "2 h"] as const;

export function checkDigitalShield(twoFa: boolean, uniquePwd: boolean, ignorePhish: boolean, leisureIdx: number) {
  if (!twoFa) return { ok: false, message: "Activa la verificación en dos pasos (2FA) para proteger la cuenta aunque roben la contraseña." };
  if (!uniquePwd) return { ok: false, message: "Usa una contraseña larga y distinta en cada servicio para evitar fallos en cadena." };
  if (!ignorePhish) return { ok: false, message: "Nunca pinches en un enlace urgente de un correo sospechoso: entra escribiendo tú la dirección." };
  if (leisureIdx !== 1) return { ok: false, message: "Las horas de ocio son 1,5 h de redes + 1 h de vídeos = 2,5 h (sin sumar las 2 h de estudio)." };
  return { ok: true, message: "Conseguido: 2FA activo, contraseñas únicas, respuesta segura ante phishing y 2,5 h de ocio calculadas." };
}

type State = { twoFa: boolean; uniquePwd: boolean; ignorePhish: boolean; leisureIdx: number; checked: boolean };
const INITIAL: State = { twoFa: false, uniquePwd: false, ignorePhish: false, leisureIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    twoFa: s.twoFa === true,
    uniquePwd: s.uniquePwd === true,
    ignorePhish: s.ignorePhish === true,
    leisureIdx: inIdx(s.leisureIdx, LEISURE_OPTS.length) ? (s.leisureIdx as number) : INITIAL.leisureIdx,
    checked: s.checked === true,
  };
};

function ThreatsScene() {
  const id = useTecId();
  const list = [
    { name: "Phishing", desc: "Correos o SMS falsos con urgencia para robar claves", tone: "warn" as const },
    { name: "Malware", desc: "Virus, ransomware o espías en adjuntos desconocidos", tone: "warn" as const },
    { name: "Defensas", desc: "2FA + contraseñas únicas + actualizaciones al día", tone: "ok" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Riesgos digitales habituales y medidas de defensa">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Amenazas y defensas" />
      {list.map((it, k) => {
        const y = 54 + k * 80;
        return (
          <g key={it.name}>
            <rect x={26} y={y} width={428} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={90} y={y + 32} text={it.name} tone={it.tone} w={106} />
            <text x={160} y={y + 36} fontSize={10.5} fontWeight={600} fill={TPAL.ink}>
              {it.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PhishingInspectorScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [safe, setSafe] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cómo actuar ante un correo urgente sospechoso de phishing">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Detector de phishing" />
      <Badge x={388} y={25} text={safe ? "Actuación segura ✓" : "¡Peligro: phishing!"} tone={safe ? "ok" : "warn"} w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={safe ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={46} y={84} fontSize={11} fontWeight={700} fill={TPAL.warn}>
        Correo: «¡URGENTE! Tu cuenta se bloqueará hoy. Pincha aquí.»
      </text>
      <text x={46} y={114} fontSize={10.5} fill={TPAL.muted}>
        Remitente: soporte@banc0-seguro-alerta.xyz
      </text>
      <Badge
        x={240}
        y={164}
        text={safe ? "No pinchar: entra escribiendo tú la web oficial ✓" : "Si pinchas o respondes, entregas tus claves ✗"}
        tone={safe ? "ok" : "warn"}
        w={348}
      />
      <text x={240} y={210} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        La prisa artificial y los dominios extraños son las pistas clásicas del phishing
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={112}
          y={254}
          w={256}
          h={28}
          label={safe ? "Ver riesgo si pinchas" : "Aplicar respuesta segura"}
          active={safe}
          color={TPAL.ok}
          ariaLabel="Alternar entre riesgo y respuesta segura ante phishing"
          onClick={() => setSafe((v) => !v)}
        />
      )}
    </svg>
  );
}

function WellbeingScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Equilibrio de tiempo de pantalla entre estudio y ocio">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Privacidad y bienestar digital" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={86} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        Ejemplo de reparto diario de pantallas
      </text>
      <Badge x={118} y={136} text="Estudio: 2 h" tone="blue" w={132} />
      <Badge x={260} y={136} text="Redes: 1,5 h" tone="warn" w={122} />
      <Badge x={386} y={136} text="Vídeos: 1 h" tone="warn" w={112} />
      <Badge x={240} y={194} text="Ocio total = 1,5 + 1 = 2,5 h" tone="ok" w={236} />
      <text x={240} y={244} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Cuida tu huella digital, descansa la vista y pide ayuda si algo te incomoda
      </text>
    </svg>
  );
}

function ShieldChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok4 = state.leisureIdx === 1;
  const count = [state.twoFa, state.uniquePwd, state.ignorePhish, ok4].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: activar escudo de seguridad digital y calcular horas de ocio">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Escudo de seguridad digital" />
      <Badge x={402} y={25} text={`${count}/4 activas`} tone={count === 4 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={140} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={state.twoFa ? TPAL.ok : TPAL.warn}>
        {`1. Verificación en dos pasos (2FA):  ${state.twoFa ? "Activada ✓" : "Desactivada ✗"}`}
      </text>
      <text x={42} y={106} fontSize={11} fontWeight={700} fill={state.uniquePwd ? TPAL.ok : TPAL.warn}>
        {`2. Contraseñas:  ${state.uniquePwd ? "Distinta y larga en cada web ✓" : "Misma clave en todo ✗"}`}
      </text>
      <text x={42} y={136} fontSize={11} fontWeight={700} fill={state.ignorePhish ? TPAL.ok : TPAL.warn}>
        {`3. Correo urgente del banco:  ${state.ignorePhish ? "Entrar por web oficial ✓" : "Pinchar enlace ✗"}`}
      </text>
      <text x={42} y={166} fontSize={11} fontWeight={700} fill={ok4 ? TPAL.ok : TPAL.warn}>
        {`4. Ocio (2 h estudio, 1,5 h redes, 1 h vídeo):  ${LEISURE_OPTS[state.leisureIdx]} ${ok4 ? "✓" : "✗"}`}
      </text>

      <SvgButton
        x={28}
        y={204}
        w={202}
        h={32}
        label={state.twoFa ? "2FA: activo" : "2FA: apagado"}
        aria="Activar o desactivar verificación en dos pasos"
        onPress={() => onSet({ twoFa: !state.twoFa })}
        color={state.twoFa ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={204}
        w={202}
        h={32}
        label={state.uniquePwd ? "claves: únicas" : "claves: repetidas"}
        aria="Cambiar política de contraseñas"
        onPress={() => onSet({ uniquePwd: !state.uniquePwd })}
        color={state.uniquePwd ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={28}
        y={248}
        w={202}
        h={32}
        label={state.ignorePhish ? "phishing: web oficial" : "phishing: pinchar"}
        aria="Cambiar respuesta ante correo sospechoso"
        onPress={() => onSet({ ignorePhish: !state.ignorePhish })}
        color={state.ignorePhish ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={248}
        w={202}
        h={32}
        label={`ocio: ${LEISURE_OPTS[state.leisureIdx]}`}
        aria={`Cambiar horas de ocio, actual ${LEISURE_OPTS[state.leisureIdx]}`}
        onPress={() => onSet({ leisureIdx: (state.leisureIdx + 1) % LEISURE_OPTS.length })}
        color={ok4 ? TPAL.ok : TPAL.blueprint}
      />
    </svg>
  );
}

export default function L52SeguridadPrivacidad() {
  const [state, setState] = useNotebookState("tec2-52", INITIAL, validate);
  const result = state.checked ? checkDigitalShield(state.twoFa, state.uniquePwd, state.ignorePhish, state.leisureIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Amenazas y defensas",
      beats: 1,
      tutor: {
        say: ["Actualizar el equipo, usar contraseñas únicas y activar el 2FA bloquea la inmensa mayoría de ataques."],
        doubts: [{ id: "2fa", label: "¿Qué es el 2FA?", message: "Un segundo código temporal (en móvil o app) además de la contraseña." }],
      },
    },
    {
      title: "Cómo frenar el phishing",
      beats: 2,
      tutor: {
        say: ["Desconfía siempre de mensajes con urgencia o premios inesperados: nunca uses sus enlaces."],
        doubts: [{ id: "hacer", label: "¿Cómo compruebo si es real?", message: "Abre el navegador aparte y escribe tú la dirección oficial o llama por teléfono." }],
      },
    },
    {
      title: "Privacidad y bienestar digital",
      beats: 1,
      tutor: {
        say: ["Cuida qué publicas porque deja huella digital, y equilibra el tiempo de pantallas con descanso."],
        doubts: [{ id: "ayuda", label: "¿Qué hago si sufro acoso en línea?", message: "Guarda capturas como prueba y avisa enseguida a una persona adulta de confianza." }],
      },
    },
    {
      title: "Activa el escudo digital",
      done: solved,
      tutor: {
        say: ["Activa las tres defensas de ciberseguridad y selecciona las horas correctas de ocio con pantalla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2FA activo, claves únicas, entrar por web oficial y 1,5 + 1 = 2,5 h de ocio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-52" title="Seguridad, privacidad y bienestar digital" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ciberseguridad diaria">Amenazas y defensas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La mayoría de incidentes digitales explotan prisas o contraseñas débiles, no fallos imposibles de evitar.</p>
                  <Note tone="blue">Nunca compartas tu contraseña ni abras adjuntos inesperados.</Note>
                </div>
                <div>
                  <ThreatsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ingeniería social">Cómo frenar el phishing</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El phishing suplanta a bancos o plataformas conocidas para que entregues tus datos voluntariamente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para comparar el riesgo con la respuesta segura.</p>
                  </Reveal>
                </div>
                <div>
                  <PhishingInspectorScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; hábitos sanos">Privacidad y bienestar digital</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Distinguir el tiempo de estudio del de ocio ayuda a mantener un uso equilibrado de las pantallas.</p>
                </div>
                <div>
                  <WellbeingScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Activa el escudo digital</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las tres medidas de protección y calcula el tiempo diario de ocio con pantallas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ShieldChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
