"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Aparato, Bloque, Bus, Marco, tinte } from "./hardware";
import { Ordenar } from "./sistema";
import { INICIAL_2, LEVEL_6, PASOS_2, checkR2, renglones } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 2. El arranque del ordenador. */

type State = { orden: number[]; checked: boolean };
const INITIAL: State = { orden: [...INICIAL_2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.orden) && s.orden.length === PASOS_2.length && PASOS_2.every((_, k) => s.orden!.includes(k)) ? { orden: s.orden, checked: s.checked === true } : INITIAL;
};

function FirmwareFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Al encender, la CPU ejecuta el firmware, que está en la placa base y comprueba el hardware">
      <Marco x={14} y={14} w={212} h={292} n="Placa base" color={CAL.ok} size={20}>
        <Bloque x={32} y={52} w={176} h={66} n="ROM" sub="firmware" color={CAL.p} size={22} subSize={18} />
        <Bus x1={120} y1={128} x2={120} y2={172} g={13} color={CAL.p} />
        <Bloque x={32} y={178} w={176} h={52} n="CPU" size={22} />
        <T x={120} y={264} size={18} color={CAL.muted}>RAM: sin programas</T>
        <T x={120} y={288} size={18} color={CAL.muted}>al encender</T>
      </Marco>
      {beat >= 1 && (
        <>
          <T x={358} y={34} size={20} bold color={CAL.p}>¿responde todo?</T>
          {(["ram", "teclado", "hdd"] as const).map((t, k) => (
            <g key={t}>
              <rect x={250} y={50 + k * 86} width={216} height={76} rx={9} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.5} />
              <Aparato t={t} x={308} y={88 + k * 86} s={1.25} />
              <path d={`M 400 ${88 + k * 86} l 11 12 l 22 -26`} fill="none" stroke={CAL.ok} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

const CADENA = [
  { n: "Firmware", d: "está en la placa base", c: CAL.p },
  { n: "Gestor de arranque", d: "busca los S.O. del disco", c: CAL.g },
  { n: "Núcleo del S.O.", d: "toma el control", c: CAL.f },
];

function CadenaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El firmware carga el gestor de arranque, y este carga el núcleo del sistema operativo">
      {CADENA.slice(0, beat + 1).map((p, k) => (
        <g key={p.n}>
          <Bloque x={26} y={10 + k * 110} w={286} h={72} n={p.n} sub={p.d} color={p.c} size={23} subSize={18} />
          {k > 0 && (
            <>
              <Bus x1={169} y1={-23 + k * 110} x2={169} y2={6 + k * 110} g={11} color={CAL.muted} />
              <T x={190} y={-2 + k * 110} size={18} anchor="start" color={CAL.muted}>carga</T>
            </>
          )}
        </g>
      ))}
      <Aparato t="placa" x={396} y={47} s={1.25} />
      {beat >= 1 && <Aparato t="hdd" x={396} y={206} s={1.5} n="en el disco" size={18} />}
    </Hoja>
  );
}

const VENTAJAS = ["discos de más de 2 TB", "menús gráficos antes del S.O.", "drivers independientes de la CPU"];

function UefiFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="BIOS y UEFI: dos clases de firmware">
      <Bloque x={20} y={18} w={194} h={84} n="BIOS" sub="el firmware clásico" color={CAL.g} size={26} subSize={18} />
      {beat >= 1 && (
        <>
          <Bus x1={222} y1={60} x2={260} y2={60} g={13} color={CAL.muted} />
          <Bloque x={266} y={18} w={194} h={84} n="UEFI" sub="el actual" color={CAL.f} size={26} subSize={18} />
          <T x={240} y={140} size={19} bold color={CAL.f}>qué añade</T>
          {VENTAJAS.map((v, k) => (
            <g key={v}>
              <rect x={62} y={154 + k * 50} width={356} height={42} rx={8} fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.4} />
              <T x={240} y={181 + k * 50} size={19}>{v}</T>
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

export default function F02Arranque() {
  const [state, setState] = useNotebookState("inf6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.orden) : null;
  return (
    <Leccion
      id="inf6-02"
      title="El arranque del ordenador"
      level={LEVEL_6}
      dudas={F02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Lo primero, el firmware",
          eyebrow: "antes del sistema operativo",
          figura: (beat) => <FirmwareFigure beat={beat} />,
          textos: [
            <p key="a">Al encender, en la RAM no hay ningún programa. La CPU ejecuta el <strong>firmware</strong>, que está guardado en la placa base, en una memoria que no se borra.</p>,
            <p key="b">El firmware <strong>comprueba el hardware</strong>. Si algo falla, avisa.</p>,
          ],
        },
        {
          titulo: "Cada programa carga al siguiente",
          eyebrow: "firmware, gestor de arranque y núcleo",
          figura: (beat) => <CadenaFigure beat={beat} />,
          textos: [
            <p key="a">Si todo está bien, el firmware va al disco de arranque.</p>,
            <p key="b">De ahí carga el <strong>gestor de arranque</strong> (<em>bootloader</em>), que localiza los sistemas operativos instalados. Si hay varios, deja elegir.</p>,
            <div key="c">
              <p>El gestor carga el <strong>núcleo</strong> y le pasa el control. Desde ese momento manda el S.O.</p>
              <Note>El firmware carga el gestor, y no al revés. Tampoco es una parte del S.O.</Note>
            </div>,
          ],
        },
        {
          titulo: "BIOS y UEFI",
          eyebrow: "dos clases de firmware",
          figura: (beat) => <UefiFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>BIOS</strong> es el firmware de los primeros PC. Mucha gente sigue llamando así a cualquier firmware.</p>,
            <p key="b">Los ordenadores de hoy llevan <strong>UEFI</strong>, que hace el mismo trabajo y añade ventajas.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: el arranque",
        lead: "«El gestor de arranque se ocupa de la carga del firmware.» ¿Verdadero o falso? Se decide escribiendo quién carga a quién.",
        caption: "Si la frase recorre la cadena al revés, es falsa.",
        steps: [
          { tex: renglones("firmware: ya está en la placa base"), reason: "Escribimos lo que hay guardado al encender. A él no lo carga nadie." },
          { tex: renglones("firmware: carga el gestor"), reason: "El firmware prueba el hardware y va al disco de arranque." },
          { tex: renglones("gestor: carga el núcleo"), reason: "El gestor encuentra el S.O. y le pasa el control." },
          { tex: renglones("«gestor: carga el firmware»: falsa"), reason: "Comparamos con la frase, que dice lo contrario." },
        ],
      }}
      reto={{
        titulo: "Reto: ordena el arranque",
        lead: "Pon los cinco pasos en el orden en que ocurren.",
        caption: "Pulsa las flechas para intercambiar dos filas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco pasos del arranque para ordenar" interactive>
            <Ordenar filas={PASOS_2} orden={state.orden} ok={result?.ok} onCambia={(orden) => setState({ orden, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
