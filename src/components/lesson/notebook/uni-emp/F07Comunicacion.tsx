"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, T, Tabla, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { ACCIONES_7, CUADRANTES_7, checkR7, renglones } from "./tema6";
import { F07_DOUBTS } from "./tema6-dudas";
import { Gente } from "./tema6-piezas";

/** Empresa; Tema 6; 7. La comunicación: cinco herramientas, comparadas por sentido, alcance y plazo. */

/** `l[k]`: cuadrante de la acción k, o −1 si está en la bandeja; `sel`: la que se va a colocar. */
type State = { l: number[]; sel: number; checked: boolean };
const INITIAL: State = { l: ACCIONES_7.map(() => -1), sel: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.l) && s.l.length === ACCIONES_7.length && s.l.every((v) => [-1, 0, 1, 2, 3].includes(v)) ? { l: s.l, sel: Number.isInteger(s.sel) && s.sel! >= 0 && s.sel! < ACCIONES_7.length ? s.sel! : -1, checked: s.checked === true } : INITIAL;
};

function UnSentidoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Publicidad y promoción: el mensaje va en un solo sentido">
      <Marco x={10} y={8} w={460} h={146} n="publicidad" color={CAL.f} size={22}>
        <Icono t="megafono" x={72} y={90} s={1.6} />
        <Flecha x1={132} y1={90} x2={240} y2={90} color={CAL.f} width={3} />
        <T x={184} y={76} size={19} color={CAL.muted}>mensaje</T>
        {Array.from({ length: 24 }, (_, k) => <Gente key={k} x={268 + (k % 8) * 24} y={62 + Math.floor(k / 8) * 32} s={1.2} color={CAL.f} />)}
      </Marco>
      {beat >= 1 && (
        <Marco x={10} y={166} w={460} h={146} n="promoción" color={CAL.g} size={22}>
          <g>
            <rect x={36} y={206} width={86} height={62} rx={8} fill={CAL.gTint} stroke={CAL.g} strokeWidth={2} strokeDasharray="7 4" />
            <T x={79} y={247} size={32} bold color={CAL.g}>2x1</T>
            <T x={84} y={294} size={18} color={CAL.muted}>hasta el domingo</T>
          </g>
          <Flecha x1={160} y1={238} x2={272} y2={238} color={CAL.g} width={3} />
          <Icono t="carrito" x={352} y={234} s={1.5} />
          <T x={352} y={296} size={19} bold color={CAL.g}>compra ahora</T>
        </Marco>
      )}
    </Hoja>
  );
}

const DIALOGOS: readonly { n: string; t: TipoIcono; a: string; b: string; c: string }[] = [
  { n: "relaciones públicas", t: "oficina", a: "confianza", b: "visitas, patrocinios", c: CAL.ok },
  { n: "fuerza de ventas", t: "directivo", a: "venta en persona", b: "comerciales, tienda", c: CAL.p },
  { n: "marketing directo", t: "documento", a: "contacto a distancia", b: "teléfono, correo", c: CAL.f },
];

function DosSentidosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Relaciones públicas, fuerza de ventas y marketing directo: el cliente puede responder">
      {DIALOGOS.slice(0, beat + 1).map((g, k) => {
        const y = 6 + k * 104;
        return (
          <g key={g.n}>
            <rect x={8} y={y} width={464} height={98} rx={10} fill="#fff" stroke={g.c} strokeWidth={1.7} />
            <Icono t={g.t} x={54} y={y + 50} s={1.25} />
            <T x={236} y={y + 29} size={22} bold color={g.c}>{g.n}</T>
            <Flecha x1={102} y1={y + 46} x2={370} y2={y + 46} color={g.c} width={2.6} doble />
            <T x={236} y={y + 68} size={19}>{g.a}</T>
            <T x={236} y={y + 88} size={18} color={CAL.muted}>{g.b}</T>
            <Icono t={k === 0 ? "familia" : "persona"} x={422} y={y + 50} s={1.25} />
          </g>
        );
      })}
    </Hoja>
  );
}

const FILAS = [
  ["publicidad", "uno", "masivo", "largo plazo"],
  ["promoción", "uno", "grupo o zona", "inmediato"],
  ["relaciones públicas", "dos", "grupos elegidos", "largo plazo"],
  ["fuerza de ventas", "dos", "uno a uno", "inmediato"],
  ["marketing directo", "dos", "personalizado", "inmediato"],
];

function CompararFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla que compara las cinco herramientas por sentidos, alcance y efecto">
      <Tabla
        x={6}
        y={14}
        rh={48}
        size={18}
        headSize={19}
        cols={[{ w: 152, head: "herramienta" }, { w: 86, head: "sentidos" }, { w: 122, head: "alcance" }, { w: 108, head: "efecto" }]}
        hasta={beat + 2}
        filas={FILAS}
        tono={(i, j) => {
          const v = FILAS[i]![j];
          if (v === "uno" || v === "largo plazo") return { fill: CAL.gTint, color: CAL.g };
          if (v === "dos" || v === "inmediato") return { fill: CAL.okTint, color: CAL.ok };
          return undefined;
        }}
      />
    </Hoja>
  );
}

const QX = [92, 286];
const QY = [30, 128];

export default function F07Comunicacion() {
  const [state, setState] = useNotebookState("emp6-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.l) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  const elige = (k: number) => setState((s) => ({ l: s.l.map((v, i) => (i === k ? -1 : v)), sel: s.sel === k ? -1 : k, checked: false }));
  const coloca = (z: number) => setState((s) => (s.sel < 0 ? s : { l: s.l.map((v, i) => (i === s.sel ? z : v)), sel: -1, checked: false }));
  return (
    <Leccion
      id="emp6-07"
      title="La comunicación"
      level={levelEmpresa(6)}
      dudas={F07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Mensajes en un sentido",
          eyebrow: "publicidad y promoción",
          figura: (beat) => <UnSentidoFigure beat={beat} />,
          textos: [
            <p key="a">Comunicar sirve para informar de la oferta, distinguirla de la competencia y animar a comprar. La <strong>publicidad</strong> es masiva e impersonal: la empresa habla y el público no contesta. Cambia la actitud poco a poco.</p>,
            <p key="b">La <strong>promoción</strong> da un incentivo que caduca: rebajas, 2x1, regalos, concursos, muestras. Busca que se compre ya.</p>,
          ],
        },
        {
          titulo: "Mensajes en dos sentidos",
          eyebrow: "el cliente responde",
          figura: (beat) => <DosSentidosFigure beat={beat} />,
          textos: [
            <p key="a">Las <strong>relaciones públicas</strong> crean confianza y buena imagen: visitas a la fábrica, patrocinios, actos. No venden nada en ese momento.</p>,
            <p key="b">La <strong>fuerza de ventas</strong> son los vendedores y comerciales. Hablan con el cliente, adaptan el mensaje y buscan cerrar la venta.</p>,
            <p key="c">El <strong>marketing directo</strong> contacta con cada persona a distancia, por teléfono, correo o mensaje, y le pide una respuesta.</p>,
          ],
        },
        {
          titulo: "Comparar las herramientas",
          eyebrow: "sentido, alcance y efecto",
          figura: (beat) => <CompararFigure beat={beat} />,
          textos: [
            <p key="a">Primera pregunta: ¿puede contestar el cliente? En publicidad y promoción, no. En las otras tres, sí.</p>,
            <p key="b">Segunda: ¿a cuánta gente llega? La publicidad, a millones. Un vendedor, a una persona cada vez.</p>,
            <div key="c">
              <p>Tercera: ¿cuándo se nota en las ventas? La promoción y los vendedores, enseguida.</p>
              <Note tone="red">El examen cambia estas casillas: «las relaciones públicas son unilaterales» y «la promoción tarda mucho en notarse» son falsas.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir la herramienta",
        lead: "Una empresa tiene un objetivo y hay que decir qué herramienta de comunicación le conviene.",
        caption: "Unilateral es en un sentido; bilateral, en dos.",
        steps: [
          { tex: renglones("objetivo: conocer; confiar; comprar ya"), reason: "Escribimos qué queremos conseguir." },
          { tex: renglones("muchos y parecidos; pocos y distintos"), reason: "Miramos cuántos clientes hay. A pocos y muy distintos les conviene un vendedor." },
          { tex: renglones("un sentido; dos sentidos"), reason: "Decidimos si hace falta diálogo, por ejemplo para resolver dudas técnicas." },
          { tex: renglones("corto plazo; largo plazo"), reason: "Comprobamos que el efecto llegue a tiempo, y elegimos." },
        ],
      }}
      reto={{
        titulo: "Reto: la matriz de la comunicación",
        lead: "Coloca seis acciones de una marca de helados según dos preguntas: si hay diálogo con el cliente y cuándo se espera el efecto.",
        caption: "Pulsa una acción y después su cuadrante. Si pulsas una ya colocada, vuelve abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, sel: -1, checked: true })),
        figura: (
          <Hoja label="Reto: seis acciones de comunicación y cuatro cuadrantes" interactive>
            <T x={QX[0]! + 94} y={22} size={20} bold>corto plazo</T>
            <T x={QX[1]! + 94} y={22} size={20} bold>largo plazo</T>
            {["un", "dos"].map((v, k) => (
              <g key={v}>
                <T x={44} y={QY[k]! + 42} size={20} bold>{v}</T>
                <T x={44} y={QY[k]! + 63} size={20} bold>{k ? "sentidos" : "sentido"}</T>
              </g>
            ))}
            {CUADRANTES_7.map((n, z) => {
              const x = QX[z % 2]!;
              const y = QY[Math.floor(z / 2)]!;
              const dentro = ACCIONES_7.flatMap((_, k) => (state.l[k] === z ? [k] : []));
              const h = Math.min(28, 84 / Math.max(1, dentro.length) - 2);
              return (
                <g key={n}>
                  <g {...pulsable(`Cuadrante ${n}`, () => coloca(z))}>
                    <rect x={x} y={y} width={188} height={92} rx={9} fill={state.sel >= 0 ? CAL.pTint : CAL.card} stroke={state.sel >= 0 ? CAL.p : "#94a3b8"} strokeWidth={1.6} />
                  </g>
                  {dentro.map((k, i) => (
                    <g key={k} {...pulsable(`${ACCIONES_7[k]!.t}: ${n}`, () => elige(k))}>
                      <rect x={x + 8} y={y + 5 + i * (h + 2)} width={172} height={h} rx={7} fill={tinte(c)} stroke={c} strokeWidth={1.5} />
                      <T x={x + 94} y={y + 5 + i * (h + 2) + h / 2 + 6} size={Math.min(19, h + 1)} bold color={c}>{ACCIONES_7[k]!.t}</T>
                    </g>
                  ))}
                </g>
              );
            })}
            {ACCIONES_7.map((a, k) => {
              if (state.l[k] !== -1) return null;
              const x = 6 + (k % 2) * 238;
              const y = 229 + Math.floor(k / 2) * 30;
              const on = state.sel === k;
              return (
                <g key={a.t} {...pulsable(`${a.t}: sin colocar`, () => elige(k))}>
                  <rect x={x} y={y} width={230} height={26} rx={8} fill={on ? CAL.p : "#fff"} stroke={CAL.p} strokeWidth={1.7} />
                  <T x={x + 115} y={y + 19} size={19} bold color={on ? "#fff" : CAL.p}>{a.t}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
