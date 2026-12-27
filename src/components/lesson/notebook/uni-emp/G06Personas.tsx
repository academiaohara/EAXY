"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, Organigrama, Pulsador, T, levelEmpresa, tinte } from "./dibujo";
import { COMISIONES_6, FIJOS_6, INICIAL_6, METAS_6, checkR6, salario, type R6 } from "./tema7";
import { G06_DOUBTS } from "./tema7-dudas";

/** Empresa; Tema 7; 6. Capacitación y desarrollo, medidas objetivas y subjetivas, y retribución total. */

type State = R6 & { checked: boolean };
const INITIAL: State = { ...INICIAL_6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return (FIJOS_6 as readonly unknown[]).includes(s.f) && (COMISIONES_6 as readonly unknown[]).includes(s.c) ? { f: s.f!, c: s.c!, checked: s.checked === true } : INITIAL;
};

function FormacionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Capacitación: mejorar en el puesto actual. Desarrollo: prepararse para el siguiente">
      <path d="M 16 306 V 236 H 256 V 152 H 464 V 306 Z" fill={CAL.card} stroke={CAL.axis} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={136} y={278} size={20} bold color={CAL.f}>hoy: técnica de redes</T>
      <Icono t="persona" x={70} y={202} s={1.35} />
      <path d="M 106 214 C 150 214 160 170 128 170 C 108 170 104 184 108 196" fill="none" stroke={CAL.f} strokeWidth={2.6} />
      <polygon points="109,203 102,191 115,190" fill={CAL.f} />
      <T x={16} y={106} size={21} bold anchor="start" color={CAL.f}>capacitación</T>
      <T x={16} y={130} size={18} anchor="start" color={CAL.muted}>curso del router nuevo</T>
      {beat >= 1 && (
        <>
          <T x={360} y={236} size={18.5} bold color={CAL.ok}>mañana: jefa de equipo</T>
          <Icono t="directivo" x={376} y={118} s={1.35} />
          <Flecha x1={176} y1={186} x2={326} y2={104} color={CAL.ok} width={3} />
          <T x={300} y={36} size={21} bold color={CAL.ok}>desarrollo</T>
          <T x={300} y={60} size={18} color={CAL.muted}>llevar un proyecto con ayuda</T>
        </>
      )}
    </Hoja>
  );
}

const REPARTIDORES = [["Eva", 62], ["Paco", 48], ["Nora", 55]] as const;
const RASGOS = [["trato", 5], ["ayuda", 3], ["iniciativa", 4]] as const;

function EvaluarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Medidas objetivas, con indicadores, y subjetivas, con la opinión de quien evalúa">
      <Marco x={10} y={12} w={224} h={228} n="Objetiva" color={CAL.f} size={21} />
      <T x={122} y={62} size={18} color={CAL.muted}>paquetes al día</T>
      {REPARTIDORES.map(([n, v], k) => (
        <g key={n}>
          <rect x={36 + k * 62} y={206 - v * 1.7} width={44} height={v * 1.7} fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.6} />
          <T x={58 + k * 62} y={200 - v * 1.7} size={18} bold color={CAL.f}>{v}</T>
          <T x={58 + k * 62} y={226} size={18}>{n}</T>
        </g>
      ))}
      <T x={122} y={270} size={19} bold color={CAL.f}>mide el resultado</T>
      {beat >= 1 && (
        <>
          <Marco x={246} y={12} w={224} h={228} n="Subjetiva" color={CAL.p} size={21} />
          <T x={358} y={62} size={18} color={CAL.muted}>la jefa opina sobre Eva</T>
          {RASGOS.map(([n, v], k) => (
            <g key={n}>
              <T x={260} y={106 + k * 46} size={20} anchor="start">{n}</T>
              {[1, 2, 3, 4, 5].map((i) => <circle key={i} cx={346 + i * 21} cy={100 + k * 46} r={8} fill={i <= v ? CAL.p : "#fff"} stroke={CAL.p} strokeWidth={1.5} />)}
            </g>
          ))}
          <T x={358} y={270} size={19} bold color={CAL.p}>valora la conducta</T>
        </>
      )}
    </Hoja>
  );
}

function RetribucionFigure({ beat }: { beat: number }) {
  const textos = (x: number, y: number, l: readonly string[]) => l.map((t, k) => <T key={t} x={x} y={y + k * 23} size={18} color={CAL.muted}>{t}</T>);
  return (
    <Hoja label="Retribución total: intrínseca y extrínseca; la extrínseca, directa e indirecta">
      <Organigrama
        h={40}
        size={20}
        puestos={[
          { id: "t", n: "Retribución total", x: 215, y: 12, w: 170, color: CAL.muted },
          { id: "i", n: "Intrínseca", x: 82, y: 94, w: 130, padre: "t", color: CAL.p },
          { id: "e", n: "Extrínseca", x: 330, y: 94, w: 130, padre: "t", color: CAL.f },
          ...(beat >= 1
            ? [
                { id: "d", n: "Directa", x: 248, y: 184, w: 124, padre: "e", color: CAL.f },
                { id: "in", n: "Indirecta", x: 402, y: 184, w: 124, padre: "e", color: CAL.f },
              ]
            : []),
        ]}
      />
      {textos(82, 162, ["orgullo por", "un trabajo", "bien hecho"])}
      {beat >= 1 && (
        <>
          {textos(248, 252, ["dinero:", "sueldo, comisiones"])}
          {textos(402, 252, ["servicios:", "comedor, seguro"])}
        </>
      )}
    </Hoja>
  );
}

/** Recta del salario según las ventas del mes, con ejes de 0 a 40 miles de euros y de 1000 a 3000 €. */
const GX = (v: number) => 74 + v * 9.6;
const GY = (s: number) => 234 - (s - 1000) * 0.1;
export function EjesSalario() {
  return (
    <g>
      {[1000, 1500, 2000, 2500, 3000].map((s) => (
        <g key={s}>
          <path d={`M ${GX(0)} ${GY(s)} H ${GX(40)}`} stroke={CAL.grid} strokeWidth={1.2} />
          <T x={GX(0) - 8} y={GY(s) + 5} size={16} anchor="end" color={CAL.muted}>{s}</T>
        </g>
      ))}
      {[0, 10, 20, 30, 40].map((v) => (
        <g key={v}>
          <path d={`M ${GX(v)} ${GY(1000)} V ${GY(3000)}`} stroke={CAL.grid} strokeWidth={1.2} />
          <T x={GX(v)} y={GY(1000) + 18} size={16} color={CAL.muted}>{v}</T>
        </g>
      ))}
      <path d={`M ${GX(0)} ${GY(3000)} V ${GY(1000)} H ${GX(40)}`} fill="none" stroke={CAL.axis} strokeWidth={2} />
      <T x={GX(0) - 6} y={20} size={17} bold anchor="start">salario (€)</T>
      <T x={GX(40)} y={GY(1000) - 8} size={17} bold anchor="end">ventas (miles de €)</T>
    </g>
  );
}
export function RectaSalario({ f, c, color }: { f: number; c: number; color: string }) {
  const v = c === 0 ? 40 : Math.min(40, (3000 - f) / (c * 10));
  return <path d={`M ${GX(0)} ${GY(f)} L ${GX(v)} ${GY(salario(f, c, v))}`} stroke={color} strokeWidth={3} strokeLinecap="round" />;
}
export const PuntoSalario = ({ v, s, color }: { v: number; s: number; color: string }) => <circle cx={GX(v)} cy={GY(s)} r={7} fill="#fff" stroke={color} strokeWidth={3} />;

export default function G06Personas() {
  const [state, setState] = useNotebookState("emp7-06", INITIAL, validate);
  const result = state.checked ? checkR6(state) : null;
  const mueve = (campo: "f" | "c", d: number) =>
    setState((s) => {
      const lista: readonly number[] = campo === "f" ? FIJOS_6 : COMISIONES_6;
      const i = Math.min(lista.length - 1, Math.max(0, lista.indexOf(s[campo]) + d));
      return { ...s, [campo]: lista[i]!, checked: false };
    });
  const mando = (campo: "f" | "c", x: number, nombre: string, valor: string) => (
    <g>
      <Pulsador x={x} y={276} w={38} h={36} size={24} texto="−" label={`Bajar ${nombre}`} ok={result?.ok} onPress={() => mueve(campo, -1)} />
      <T x={x + 104} y={300} size={19} bold>{`${nombre}: ${valor}`}</T>
      <Pulsador x={x + 170} y={276} w={38} h={36} size={24} texto="+" label={`Subir ${nombre}`} ok={result?.ok} onPress={() => mueve(campo, 1)} />
    </g>
  );
  return (
    <Leccion
      id="emp7-06"
      title="Formar, evaluar y retribuir"
      level={levelEmpresa(7)}
      dudas={G06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Formar para hoy y para mañana",
          eyebrow: "capacitación y desarrollo",
          figura: (beat) => <FormacionFigure beat={beat} />,
          textos: [
            <p key="a">Nadie encaja del todo al llegar, y el trabajo cambia. La <strong>capacitación</strong> corrige carencias en el puesto <strong>actual</strong>: forma especialistas.</p>,
            <div key="b">
              <p>El <strong>desarrollo</strong> prepara para puestos <strong>futuros</strong>: forma perfiles más generales, que entienden varias áreas.</p>
              <Note tone="red">La formación puede ser interna o externa. «La empresa debe darla siempre internamente» es falso, y sale en el examen.</Note>
            </div>,
          ],
        },
        {
          titulo: "Evaluar el trabajo",
          eyebrow: "medidas objetivas y subjetivas",
          figura: (beat) => <EvaluarFigure beat={beat} />,
          textos: [
            <p key="a">Una medida <strong>objetiva</strong> usa un indicador que se cuenta: paquetes, ventas, averías. Nadie discute el número, pero la gente acaba trabajando solo para él: más paquetes, y peor tratados.</p>,
            <div key="b">
              <p>Una medida <strong>subjetiva</strong> recoge la opinión de quien evalúa sobre la conducta. Ve lo que no se cuenta, pero puede ser parcial.</p>
              <Note>Evaluar por equipos tiene otro riesgo: alguien puede dejar que trabajen los demás y cobrar lo mismo.</Note>
            </div>,
          ],
        },
        {
          titulo: "La retribución total",
          eyebrow: "no todo es el sueldo",
          figura: (beat) => <RetribucionFigure beat={beat} />,
          textos: [
            <p key="a">La recompensa <strong>intrínseca</strong> la siente la propia persona: satisfacción, autoestima. La <strong>extrínseca</strong> la da la empresa.</p>,
            <div key="b">
              <p>La extrínseca es <strong>directa</strong> si es dinero, e <strong>indirecta</strong> si son servicios o prestaciones por trabajar allí.</p>
              <Note>El dinero puede ser fijo o depender del resultado: <strong>destajo</strong>, un precio por pieza; <strong>comisión</strong>, un porcentaje de las ventas; <strong>opciones</strong> sobre acciones, para directivos.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un salario con incentivos",
        lead: "F es el sueldo fijo; c, la comisión en tanto por uno, y V, las ventas del mes.",
        caption: "Un 3 % se escribe 0,03 antes de multiplicar.",
        steps: [
          { tex: String.raw`S = F + c \cdot V`, reason: "Fijo más comisión: la parte variable crece con las ventas." },
          { tex: String.raw`S = p \cdot q`, reason: "A destajo no hay fijo: un precio por pieza, p, por las piezas hechas, q." },
          { tex: String.raw`F_1 + c_1 \cdot V = F_2 + c_2 \cdot V`, reason: "Para comparar dos ofertas, buscamos las ventas con las que se cobra lo mismo." },
          { tex: String.raw`V = \dfrac{F_2 - F_1}{c_1 - c_2}`, reason: "Despejamos V. Por encima de esas ventas gana la oferta con más comisión; por debajo, la de más fijo." },
        ],
      }}
      reto={{
        titulo: "Reto: diseña el salario",
        lead: "Quien vende 10 000 € al mes tiene que cobrar 1700 €, y quien vende 30 000 €, 2300 €. Ajusta el fijo y la comisión para que la recta pase por los dos puntos.",
        caption: "Pulsa − y + debajo de la gráfica. La recta se mueve con cada cambio.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: recta del salario según las ventas, con fijo y comisión ajustables" interactive>
            <EjesSalario />
            <RectaSalario f={state.f} c={state.c} color={result?.ok ? CAL.ok : CAL.f} />
            {METAS_6.map((m) => <PuntoSalario key={m.v} v={m.v} s={m.s} color={CAL.p} />)}
            {mando("f", 12, "fijo", `${state.f} €`)}
            {mando("c", 256, "comisión", `${state.c} %`)}
          </Hoja>
        ),
      }}
    />
  );
}
