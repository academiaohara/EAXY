"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, T, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { HECHOS_1, INICIAL_1, ZONAS_1, checkR1, renglones } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";
import { Fila, Lineas } from "./tema3-piezas";

/** Empresa; Tema 3; 1. Entorno general y específico. */

type State = { z: number[]; checked: boolean };
const INITIAL: State = { z: INICIAL_1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.z) && s.z.length === HECHOS_1.length && s.z.every((v) => v === 0 || v === 1 || v === 2) ? { z: s.z, checked: s.checked === true } : INITIAL;
};

const FUERA: { t: TipoIcono; n: string; x: number; y: number }[] = [
  { t: "estado", n: "leyes", x: 62, y: 44 },
  { t: "banco", n: "intereses", x: 418, y: 44 },
  { t: "familia", n: "gustos", x: 62, y: 178 },
  { t: "tienda", n: "rivales", x: 418, y: 178 },
];

function FueraFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La empresa en el centro y, fuera de ella, leyes, intereses, gustos y rivales">
      <circle cx={240} cy={120} r={66} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <Icono t="fabrica" x={240} y={110} s={1.35} n="empresa" size={18} color={CAL.f} />
      {FUERA.map((f) => <Icono key={f.n} t={f.t} x={f.x} y={f.y} s={1.1} n={f.n} size={18} />)}
      <Flecha x1={104} y1={58} x2={170} y2={88} width={2.4} />
      <Flecha x1={376} y1={58} x2={310} y2={88} width={2.4} />
      <Flecha x1={104} y1={176} x2={170} y2={150} width={2.4} />
      <Flecha x1={376} y1={176} x2={310} y2={150} width={2.4} />
      {beat >= 1 &&
        [["cambia", "dinámico"], ["mezcla de todo", "complejo"], ["no se sabe", "incierto"]].map(([sub, n], k) => (
          <g key={n}>
            <rect x={14 + k * 154} y={250} width={144} height={58} rx={8} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.6} />
            <T x={86 + k * 154} y={275} size={19} bold color={CAL.g}>{n}</T>
            <T x={86 + k * 154} y={297} size={17} color={CAL.muted}>{sub}</T>
          </g>
        ))}
    </Hoja>
  );
}

const FACTORES: { t: TipoIcono; n: string; sub: string }[] = [
  { t: "estado", n: "Político-legales", sub: "impuestos; ley laboral; permisos" },
  { t: "grafico", n: "Económicos", sub: "inflación; tipo de interés; renta" },
  { t: "familia", n: "Socioculturales", sub: "edad; costumbres; nivel de estudios" },
  { t: "engranaje", n: "Tecnológicos", sub: "inventos; procesos nuevos; I+D" },
  { t: "campo", n: "Medioambientales", sub: "residuos; energía; contaminación" },
];

function FactoresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los cinco grupos de factores del entorno general">
      {FACTORES.slice(0, beat >= 1 ? 5 : 3).map((f, k) => <Fila key={f.n} y={6 + k * 62} h={54} {...f} color={k < 3 ? CAL.f : CAL.ok} />)}
    </Hoja>
  );
}

function SectorFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El entorno específico, dentro del entorno general">
      <rect x={8} y={8} width={464} height={304} rx={16} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.8} />
      <T x={24} y={34} size={19} bold anchor="start" color={CAL.g}>Entorno general: todas las empresas</T>
      <Icono t="estado" x={410} y={46} s={0.95} n="normas" size={17} color={CAL.g} />
      {beat >= 1 && (
        <Marco x={26} y={100} w={428} h={198} n="Entorno específico: su sector" color={CAL.p} size={19}>
          <Icono t="fabrica" x={240} y={192} s={1.35} n="empresa" size={18} color={CAL.f} />
          <Icono t="camion" x={84} y={192} s={1.1} n="proveedores" size={18} color={CAL.p} />
          <Icono t="persona" x={396} y={192} s={1.1} n="clientes" size={18} color={CAL.p} />
          <Flecha x1={122} y1={192} x2={190} y2={192} />
          <Flecha x1={290} y1={192} x2={364} y2={192} />
          <T x={240} y={282} size={18} bold color={CAL.p}>y competidores, estén donde estén</T>
        </Marco>
      )}
    </Hoja>
  );
}

const ALTO = 98;
const TONOS = [CAL.g, CAL.p, CAL.f] as const;

export default function C01Entorno() {
  const [state, setState] = useNotebookState("emp3-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.z) : null;
  return (
    <Leccion
      id="emp3-01"
      title="Entorno general y específico"
      level={levelEmpresa(3)}
      dudas={C01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Lo que la empresa no controla",
          eyebrow: "qué es el entorno",
          figura: (beat) => <FueraFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>entorno</strong> es todo lo que está fuera de la empresa y condiciona sus resultados. No lo decide ella: tiene que vigilarlo y adaptarse.</p>,
            <div key="b">
              <p>Cambia sin parar, mezcla factores muy distintos y no se puede predecir del todo.</p>
              <Note>La influencia va en los dos sentidos: una empresa grande también cambia los gustos, los precios y hasta las leyes.</Note>
            </div>,
          ],
        },
        {
          titulo: "El entorno general",
          eyebrow: "macroentorno: cinco factores",
          figura: (beat) => <FactoresFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>entorno general</strong>, o macroentorno, afecta a <strong>todas</strong> las empresas de una zona. Si sube el tipo de interés, se encarece el crédito de la panadería y el de la fábrica de coches.</p>,
            <p key="b">También cuentan la tecnología disponible y el medio ambiente: un límite de emisiones obliga a cambiar de caldera a empresas de sectores muy distintos.</p>,
          ],
        },
        {
          titulo: "El entorno específico",
          eyebrow: "microentorno: su sector",
          figura: (beat) => <SectorFigure beat={beat} />,
          textos: [
            <p key="a">Una multinacional abre una planta. La normativa municipal para instalar <strong>cualquier</strong> empresa es entorno general, aunque sea de un solo municipio.</p>,
            <div key="b">
              <p>El <strong>entorno específico</strong>, o microentorno, solo afecta a las empresas del mismo <strong>sector</strong>: competidores, clientes y proveedores.</p>
              <Note tone="red">Cae en el examen: un competidor es entorno específico tanto si está en el municipio como si está fuera. Manda la actividad, no la distancia.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: clasificar un factor",
        lead: "Te dan un hecho y tienes que decir si es entorno general, entorno específico o algo de la propia empresa.",
        caption: "Dos preguntas en orden: quién lo decide y a quién afecta.",
        steps: [
          { tex: renglones("¿lo decide la empresa? sí: es interno"), reason: "Separamos lo que depende de ella: sus máquinas, su plantilla, sus precios." },
          { tex: renglones("¿afecta a todos los sectores? sí: general"), reason: "Si viene de fuera, miramos si le importaría a una empresa de otro sector." },
          { tex: renglones("¿solo a los que venden lo mismo? específico"), reason: "Si solo cuenta para su actividad, es del sector, esté cerca o lejos." },
          { tex: renglones("general: legal; económico; social;", "tecnológico; medioambiental"), reason: "Si es general, decimos cuál de los cinco grupos es." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿de dónde viene cada hecho?",
        lead: "Una empresa fabrica bicicletas. Ahora todos los hechos están dentro de ella. Sube cada uno a la zona que le toca.",
        caption: "Pulsa un hecho para subirlo. Desde arriba vuelve abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis hechos repartidos en tres zonas" interactive>
            {ZONAS_1.map((n, k) => (
              <g key={n}>
                <rect x={6} y={6 + k * 105} width={468} height={ALTO} rx={10} fill={tinte(TONOS[k]!)} stroke={TONOS[k]} strokeWidth={1.7} />
                <T x={18} y={24 + k * 105} size={17} bold anchor="start" color={TONOS[k]}>{n}</T>
              </g>
            ))}
            {HECHOS_1.map((h, k) => {
              const z = state.z[k]!;
              const x = 12 + k * 76.5;
              const y = 29 + z * 105;
              const c = result?.ok ? CAL.ok : TONOS[z]!;
              return (
                <g key={h.l.join(" ")} {...pulsable(`${h.l.join(" ")}: ${ZONAS_1[z]}`, () => setState((s) => ({ z: s.z.map((v, i) => (i === k ? (v + 2) % 3 : v)), checked: false })))}>
                  <rect x={x} y={y} width={73} height={71} rx={7} fill="#fff" stroke={c} strokeWidth={1.6} />
                  <Icono t={h.t} x={x + 36.5} y={y + 19} s={0.62} />
                  <Lineas x={x + 36.5} y={y + 47} l={h.l} size={15.5} bold />
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
