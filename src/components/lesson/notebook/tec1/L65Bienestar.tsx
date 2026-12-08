"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 7. Bienestar digital y propiedad intelectual. */

/** Reto: licencia Creative Commons de una foto que se puede usar citando, modificar compartiendo igual y sin uso comercial (CC BY-NC-SA). */
export const MODIFY = ["sí", "sí, compartiendo igual", "no"] as const;
export const license = (commercial: boolean, modify: number) => ["CC BY", commercial ? "" : "-NC", modify === 1 ? "-SA" : modify === 2 ? "-ND" : ""].join("");
export const TARGET = "CC BY-NC-SA";

type State = { commercial: boolean; modify: number; checked: boolean };
const INITIAL: State = { commercial: true, modify: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const modify = s.modify === 0 || s.modify === 1 || s.modify === 2 ? s.modify : INITIAL.modify;
  return { commercial: typeof s.commercial === "boolean" ? s.commercial : INITIAL.commercial, modify, checked: s.checked === true };
};

export function checkLicense(commercial: boolean, modify: number) {
  const l = license(commercial, modify);
  if (l === TARGET) return { ok: true, message: "Conseguido: CC BY-NC-SA. Hay que citarte, no se puede vender y las versiones modificadas llevan la misma licencia." };
  if (commercial) return { ok: false, message: `${l} permite que una empresa use la foto para ganar dinero, y tú no quieres.` };
  if (modify === 0) return { ok: false, message: `${l} permite modificarla, pero no obliga a compartir las versiones con la misma licencia.` };
  return { ok: false, message: `${l} prohíbe modificarla, y tú sí quieres que se pueda.` };
}

const PARTS = [
  { code: "BY", text: "citar al autor", color: C.curve },
  { code: "NC", text: "sin uso comercial", color: C.secant },
  { code: "SA", text: "compartir igual", color: C.tangent },
  { code: "ND", text: "sin obras derivadas", color: C.derivative },
];

export default function L65Bienestar() {
  const [state, setState] = useNotebookState("tec1-65", INITIAL, validate);
  const result = state.checked ? checkLicense(state.commercial, state.modify) : null;
  const solved = result?.ok === true;
  const l = license(state.commercial, state.modify);
  const codes = l.replace("CC ", "").split("-");

  const pages: NotebookPage[] = [
    {
      title: "Cuidarte en el mundo digital",
      beats: 2,
      tutor: {
        say: ["El bienestar digital es usar la tecnología cuidando la salud física, emocional y social."],
        doubts: [{ id: "huella", label: "¿Se puede borrar lo que publico?", message: "Es difícil: alguien puede haberlo copiado o guardado. Piensa antes de publicar." }],
      },
    },
    {
      title: "Ciberacoso: qué hacer",
      beats: 2,
      tutor: {
        say: ["Ante el ciberacoso o la sextorsión, quien lo sufre no tiene la culpa y no está solo."],
        doubts: [{ id: "testigo", label: "¿Y si solo lo veo?", message: "No lo difundas ni le des «me gusta», apoya a la víctima y cuéntalo a un adulto." }],
      },
    },
    {
      title: "Propiedad intelectual",
      beats: 2,
      tutor: {
        say: ["Una foto, una canción o un texto tienen autor, aunque estén en internet."],
        doubts: [{ id: "internet", label: "¿Si está en internet es libre?", message: "No: que se pueda descargar no significa que se pueda usar. Hay que mirar la licencia." }],
      },
    },
    {
      title: "Elige la licencia",
      done: solved,
      tutor: {
        say: ["Creative Commons combina condiciones: citar (BY), sin uso comercial (NC), compartir igual (SA) o sin cambios (ND)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Quieres que se pueda modificar, pero solo si la versión nueva se comparte en las mismas condiciones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-65" title="Bienestar digital y propiedad intelectual" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · descanso, equilibrio e intimidad">Cuidarte en el mundo digital</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Descanso: menos pantallas antes de dormir y pausas frecuentes. Equilibrio: combinar el tiempo en línea con deporte y amistades en persona.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Intimidad: tu imagen y tus datos son tuyos, y los de los demás también. Lo que publicas deja una huella difícil de borrar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descanso, equilibrio, intimidad y huella digital">
                    <Card x={130} y={90} w={190} h={56} label="descanso" sub="sin pantalla antes de dormir" color={C.curve} />
                    <Card x={350} y={90} w={190} h={56} label="equilibrio" sub="deporte y amistades" color={C.tangent} />
                    {beat >= 1 && <Card x={130} y={210} w={190} h={56} label="intimidad" sub="la tuya y la de los demás" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={210} w={190} h={56} label="huella digital" sub="difícil de borrar" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · no responder, guardar, contar">Ciberacoso: qué hacer</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ciberacoso: insultos, rumores o exclusión repetidos por medios digitales. Sextorsión: amenazar con difundir imágenes íntimas para conseguir algo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>No respondas, guarda pruebas con capturas, bloquea y denuncia en la plataforma, y cuéntalo a un adulto de confianza o al centro.</p>
                    <Note tone="blue">Pedir ayuda es la forma más rápida de pararlo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos ante el ciberacoso">
                    {["no responder", "guardar pruebas", "bloquear y denunciar", "contarlo a un adulto"].map((t, k) =>
                      k === 0 || beat >= 1 ? <Card key={t} x={240} y={50 + k * 70} w={280} h={46} label={`${k + 1}. ${t}`} color={k === 3 ? C.tangent : C.curve} /> : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · derechos de autor y licencias">Propiedad intelectual</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una obra tiene autor y está protegida por derechos de autor. Para usarla hay que pedir permiso o comprobar su licencia, y siempre citar la fuente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las licencias Creative Commons dejan usar una obra con las condiciones que fija el autor, combinando cuatro piezas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piezas de las licencias Creative Commons">
                    <Card x={240} y={50} w={300} h={44} label="© todos los derechos reservados" color={C.muted} />
                    {beat >= 1 && PARTS.map((p, k) => <Card key={p.code} x={k % 2 === 0 ? 130 : 350} y={140 + Math.floor(k / 2) * 80} w={190} h={56} label={p.code} sub={p.text} color={p.color} />)}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige la licencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Publicas una foto tuya. Quieres que cualquiera la use citándote y que pueda modificarla, siempre que comparta su versión en las mismas condiciones. Pero nadie debe ganar dinero con ella.</p>
                <p className="nb-caption">Pulsa cada condición para cambiarla. La licencia se monta al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: condiciones de una licencia Creative Commons">
                  <text x={30} y={50} fontSize={12} fill={C.ink}>
                    ¿Uso comercial?
                  </text>
                  <SvgButton x={230} y={32} w={220} h={28} label={state.commercial ? "sí" : "no"} aria={`uso comercial: ${state.commercial ? "sí" : "no"}`} onPress={() => setState((s) => ({ ...s, commercial: !s.commercial, checked: false }))} color={C.secant} />
                  <text x={30} y={98} fontSize={12} fill={C.ink}>
                    ¿Se puede modificar?
                  </text>
                  <SvgButton x={230} y={80} w={220} h={28} label={MODIFY[state.modify]} aria={`modificar: ${MODIFY[state.modify]}`} onPress={() => setState((s) => ({ ...s, modify: (s.modify + 1) % 3, checked: false }))} color={C.tangent} />
                  <rect x={60} y={150} width={360} height={130} rx={12} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                  <text x={240} y={184} textAnchor="middle" fontSize={20} fill={solved ? C.tangent : C.ink}>
                    {l}
                  </text>
                  {codes.map((c, k) => {
                    const p = PARTS.find((q) => q.code === c);
                    const x = 240 + (k - (codes.length - 1) / 2) * 114;
                    return p ? <Card key={c} x={x} y={236} w={110} h={50} label={c} sub={p.text} color={p.color} /> : null;
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
