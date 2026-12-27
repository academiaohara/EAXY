"use client";

import { useNotebookState } from "../state";
import { CAL, Hoja, Icono, Leccion, Pulsador, T, Tabla, levelEmpresa, tinte, type TipoIcono } from "./dibujo";
import { INICIAL_6, RELACION_6, VIA_6, checkR6, renglones, siguiente, type R6 } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";
import { Fila, TresEjes } from "./tema3-piezas";

/** Empresa; Tema 3; 6. Diversificar, internacionalizar y crecer. */

type State = R6 & { checked: boolean };
const INITIAL: State = { ...INICIAL_6, checked: false };
const bit = (v: unknown) => v === 0 || v === 1;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = bit(s.producto) && bit(s.vertical) && bit(s.paises) && (RELACION_6 as readonly string[]).includes(s.relacion as string) && (VIA_6 as readonly string[]).includes(s.via as string);
  return ok ? { ...(s as R6), checked: s.checked === true } : INITIAL;
};

function EjesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los tres ejes de desarrollo de una empresa: productos, integración vertical y países">
      <TresEjes pos={beat >= 1 ? { producto: 1, vertical: 1, paises: 1 } : { producto: 0, vertical: 0, paises: 0 }} />
      <T x={352} y={262} size={19} bold color={CAL.p}>{beat >= 1 ? "crece en los tres ejes" : "empresa pequeña"}</T>
    </Hoja>
  );
}

const DIVERSIFICAR: { t: TipoIcono; n: string; sub: string; color: string }[] = [
  { t: "engranaje", n: "Relación tecnológica", sub: "motores de barco; cortacéspedes; motosierras", color: CAL.f },
  { t: "familia", n: "Relación comercial", sub: "juguetes; ropa infantil; cochecitos", color: CAL.f },
  { t: "casa", n: "Las dos a la vez", sub: "hornos; cocinas; lavadoras", color: CAL.f },
  { t: "globo", n: "No relacionada", sub: "electricidad; fertilizantes; vuelos", color: CAL.g },
];

function DiversificarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Diversificación relacionada y no relacionada">
      {DIVERSIFICAR.slice(0, beat >= 1 ? 4 : 3).map((f, k) => <Fila key={f.n} y={6 + k * 78} h={68} {...f} size={20} subSize={18} />)}
    </Hoja>
  );
}

const SALIR = [
  ["Exportar", "fabrica aquí y vende allí"],
  ["Licencia", "otro lo fabrica y paga por el derecho"],
  ["Franquicia", "otro abre tiendas con su marca y método"],
  ["Conjunta", "sociedad nueva, a medias con un socio"],
  ["Planta propia", "su fábrica en el otro país"],
];
const VIAS: { t: TipoIcono; n: string; sub: string }[] = [
  { t: "maquina", n: "Interno", sub: "amplía lo suyo" },
  { t: "documento", n: "Externo", sub: "compra o fusión" },
  { t: "familia", n: "Acuerdo", sub: "coopera sin unirse" },
];

function PaisesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cinco maneras de ir a otro país y tres vías de crecimiento">
      <Tabla
        x={14}
        y={6}
        rh={31}
        size={17}
        headSize={17}
        cols={[{ w: 122, head: "Para salir" }, { w: 330, head: "Qué hace la empresa" }]}
        filas={SALIR.slice(0, beat >= 1 ? 5 : 3)}
        tono={(_, j) => (j === 0 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
      />
      {beat >= 2 &&
        VIAS.map((v, k) => (
          <g key={v.n}>
            <rect x={14 + k * 153} y={204} width={146} height={110} rx={9} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.6} />
            <Icono t={v.t} x={87 + k * 153} y={234} s={0.95} />
            <T x={87 + k * 153} y={279} size={19} bold color={CAL.ok}>{v.n}</T>
            <T x={87 + k * 153} y={301} size={17}>{v.sub}</T>
          </g>
        ))}
    </Hoja>
  );
}

export default function C06Crecimiento() {
  const [state, setState] = useNotebookState("emp3-06", INITIAL, validate);
  const result = state.checked ? checkR6(state) : null;
  return (
    <Leccion
      id="emp3-06"
      title="Diversificar, internacionalizar y crecer"
      level={levelEmpresa(3)}
      dudas={C06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Tres direcciones para crecer",
          eyebrow: "los tres ejes de desarrollo",
          figura: (beat) => <EjesFigure beat={beat} />,
          textos: [
            <p key="a">Una empresa se sitúa en tres ejes: cuántos <strong>productos</strong> hace, cuántas <strong>fases</strong> de la cadena son suyas y en cuántos <strong>países</strong> está. Un taller que solo hace quesos para su comarca está cerca del origen en los tres.</p>,
            <p key="b">Crecer es alejarse en uno o en varios: <strong>diversificar</strong>, <strong>integrarse</strong> en vertical o <strong>internacionalizarse</strong>. Son decisiones corporativas.</p>,
          ],
        },
        {
          titulo: "Diversificar",
          eyebrow: "negocios distintos en la misma empresa",
          figura: (beat) => <DiversificarFigure beat={beat} />,
          textos: [
            <p key="a">En la diversificación <strong>relacionada</strong>, los negocios comparten algo: la técnica, los clientes o las dos cosas. Así se reparten costes fijos: la misma fábrica, los mismos vendedores.</p>,
            <p key="b">En la <strong>no relacionada</strong> no comparten nada. No ahorra costes, pero reparte el riesgo: si un sector va mal, los otros sostienen la empresa.</p>,
          ],
        },
        {
          titulo: "Otros países y otras empresas",
          eyebrow: "cómo se sale y cómo se crece",
          figura: (beat) => <PaisesFigure beat={beat} />,
          textos: [
            <p key="a">Para vender fuera se puede empezar con poco dinero: exportar, ceder una <strong>licencia</strong> o abrir <strong>franquicias</strong>, en las que otro pone el local y paga por usar la marca y el método.</p>,
            <p key="b">Con más inversión y más control: una <strong>empresa conjunta</strong> con un socio, o una planta propia.</p>,
            <p key="c">Y se crece de tres modos. <strong>Interno</strong>: invierte en lo suyo. <strong>Externo</strong>: compra otra empresa o se fusiona. <strong>Acuerdo</strong>: coopera con otra sin dejar de ser dos.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: describir un crecimiento",
        lead: "Te cuentan un plan de crecimiento. Hay que decir hacia dónde crece y por qué vía.",
        caption: "Dirección y vía son dos respuestas distintas: se dan las dos.",
        steps: [
          { tex: renglones("¿producto, fase o país nuevo?"), reason: "Buscamos en qué ejes se mueve. Puede ser en más de uno." },
          { tex: renglones("¿comparte técnica o clientes?"), reason: "Si hay producto nuevo, vemos si la diversificación es relacionada." },
          { tex: renglones("¿quién produce en el otro país?"), reason: "Si hay país nuevo, distinguimos entre exportar, licencia, franquicia, conjunta y planta propia." },
          { tex: renglones("sola: interno", "compra o fusión: externo", "con otra, sin unirse: acuerdo"), reason: "Terminamos con la vía, mirando de quién son los recursos." },
        ],
      }}
      reto={{
        titulo: "Reto: el plan de una fábrica de neveras",
        lead: "Hace neveras para su país. Ahora hará también hornos y lavadoras, y montará una planta en otro continente con una sociedad a medias con un socio de allí. Seguirá comprando el acero y los motores. Coloca la empresa.",
        caption: "Pulsa los puntos de cada eje y los dos recuadros.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: los tres ejes, el tipo de diversificación y la vía de crecimiento" interactive>
            <TresEjes pos={state} ok={result?.ok} onPress={(e) => setState((s) => ({ ...s, [e]: 1 - s[e], checked: false }))} />
            <T x={316} y={262} size={18} bold anchor="end">diversificación</T>
            <Pulsador x={326} y={240} w={146} h={33} size={18} texto={state.relacion} label="Diversificación" ok={result?.ok} onPress={() => setState((s) => ({ ...s, relacion: siguiente(RELACION_6 as readonly string[], s.relacion), checked: false }))} />
            <T x={316} y={302} size={18} bold anchor="end">vía de crecimiento</T>
            <Pulsador x={326} y={280} w={146} h={33} size={18} texto={state.via} label="Vía de crecimiento" ok={result?.ok} onPress={() => setState((s) => ({ ...s, via: siguiente(VIA_6 as readonly string[], s.via), checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
