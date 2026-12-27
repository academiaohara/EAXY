"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Leccion, Pulsador, T, Tabla, levelEmpresa } from "./dibujo";
import { BASE_5, CADENA_5, INICIAL_5, TIPOS_5, checkR5, estira, renglones, siguiente, type R5 } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";
import { CadenaRopa } from "./tema3-piezas";

/** Empresa; Tema 3; 5. Integración vertical. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Number.isInteger(s.ini) && Number.isInteger(s.fin) && s.ini! >= 0 && s.ini! <= BASE_5 && s.fin! >= BASE_5 && s.fin! < CADENA_5.length && (TIPOS_5 as readonly string[]).includes(s.tipo as string);
  return ok ? { ini: s.ini!, fin: s.fin!, tipo: s.tipo!, checked: s.checked === true } : INITIAL;
};

export function CadenaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cadena de la ropa: algodón, tela, ropa, reparto y tienda">
      <CadenaRopa ini={beat >= 1 ? 1 : 2} fin={beat >= 2 ? 4 : 2} />
      {beat >= 1 && (
        <>
          <Flecha x1={204} y1={234} x2={24} y2={234} color={CAL.g} width={3} />
          <T x={114} y={262} size={19} bold color={CAL.g}>hacia atrás</T>
          <T x={114} y={284} size={18} color={CAL.muted}>aguas arriba</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={276} y1={234} x2={456} y2={234} color={CAL.p} width={3} />
          <T x={366} y={262} size={19} bold color={CAL.p}>hacia delante</T>
          <T x={366} y={284} size={18} color={CAL.muted}>aguas abajo</T>
        </>
      )}
    </Hoja>
  );
}

function TotalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Integración total e integración parcial">
      <T x={12} y={24} size={20} bold anchor="start" color={CAL.f}>Total: todas las fases</T>
      <CadenaRopa ini={0} fin={4} y={46} compacta />
      {beat >= 1 && (
        <>
          <T x={12} y={184} size={20} bold anchor="start" color={CAL.f}>Parcial: solo algunas</T>
          <CadenaRopa ini={2} fin={3} y={206} compacta />
        </>
      )}
    </Hoja>
  );
}

const FILAS = [
  ["+ suministro seguro", "+ cada una es experta"],
  ["+ menos contratos", "+ se cambia rápido"],
  ["− mucho capital", "− dependes de otras"],
  ["− poca flexibilidad", "− hay que vigilar"],
];

function CompararFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Ventajas e inconvenientes de integrar y de subcontratar">
      <Tabla
        x={14}
        y={24}
        rh={54}
        size={21}
        headSize={21}
        hasta={beat >= 1 ? 2 : 1}
        cols={[{ w: 226, head: "Integrar" }, { w: 226, head: "Subcontratar" }]}
        filas={FILAS}
        tono={(i) => (i < 2 ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.badTint, color: CAL.bad })}
      />
    </Hoja>
  );
}

export default function C05Integracion() {
  const [state, setState] = useNotebookState("emp3-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  return (
    <Leccion
      id="emp3-05"
      title="Integración vertical"
      level={levelEmpresa(3)}
      dudas={C05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Hacia atrás y hacia delante",
          eyebrow: "ocuparse de otra fase de la cadena",
          figura: (beat) => <CadenaFigure beat={beat} />,
          textos: [
            <p key="a">Un producto pasa por varias fases, y cada una puede ser de una empresa distinta. Hay <strong>integración vertical</strong> cuando una empresa asume una fase que antes hacía otra.</p>,
            <p key="b"><strong>Hacia atrás</strong>, o aguas arriba: se acerca a la materia prima y hace lo que hacía su proveedor. Una empresa textil que compra plantaciones de algodón, por ejemplo. Es la que pregunta el examen.</p>,
            <p key="c"><strong>Hacia delante</strong>, o aguas abajo: se acerca al cliente final. Un fabricante de electrónica que abre sus propias tiendas, por ejemplo.</p>,
          ],
        },
        {
          titulo: "Total o parcial",
          eyebrow: "cuántas fases son suyas",
          figura: (beat) => <TotalFigure beat={beat} />,
          textos: [
            <p key="a">En la integración <strong>total</strong>, la empresa controla toda la cadena, de la materia prima a la venta. Es una empresa larga.</p>,
            <p key="b">En la <strong>parcial</strong>, solo algunas fases, casi siempre las que deciden la calidad o el plazo. El resto lo compra fuera.</p>,
          ],
        },
        {
          titulo: "¿Integrar o subcontratar?",
          eyebrow: "hacerlo dentro o encargarlo",
          figura: (beat) => <CompararFigure beat={beat} />,
          textos: [
            <p key="a">Integrar asegura el suministro y la venta, y ahorra contratos. A cambio, pide mucho dinero y ata: si cambia la demanda, las fábricas siguen ahí.</p>,
            <div key="b">
              <p><strong>Subcontratar</strong> es encargar la fase a otra empresa. Se aprovecha su especialización y se cambia con facilidad, pero se depende de ella.</p>
              <Note>Se suele integrar lo que da la ventaja y subcontratar lo que cualquiera hace igual de bien.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: identificar la integración",
        lead: "Una empresa compra otra. ¿Es integración vertical? ¿En qué sentido?",
        caption: "Todo se decide dibujando la cadena del producto.",
        steps: [
          { tex: renglones("materia prima; fábrica; venta; cliente"), reason: "Escribimos la cadena en orden y señalamos dónde está la empresa." },
          { tex: renglones("¿la otra está en esa cadena? no: diversifica"), reason: "Si la otra no participa en ese producto, no es integración vertical." },
          { tex: renglones("antes que ella: hacia atrás"), reason: "Si la otra le vende a ella, se integra hacia su proveedor." },
          { tex: renglones("después que ella: hacia delante"), reason: "Si la otra le compra a ella, se integra hacia el cliente final." },
        ],
      }}
      reto={{
        titulo: "Reto: estira la empresa",
        lead: "Una empresa cose ropa. Quiere tejer su propia tela y vender ella misma al público, pero no depender de las cosechas. Estírala hasta donde haga falta y di qué integración es.",
        caption: "Pulsa una fase para añadirla o soltarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cadena de cinco fases con la empresa en el centro" interactive>
            <CadenaRopa ini={state.ini} fin={state.fin} y={70} ok={result?.ok} onPress={(k) => setState((s) => ({ ...s, ...estira(s, k), checked: false }))} />
            <T x={222} y={252} size={20} bold anchor="end">la integración es</T>
            <Pulsador x={236} y={226} w={140} h={40} size={21} texto={state.tipo} label="Tipo de integración" ok={result?.ok} onPress={() => setState((s) => ({ ...s, tipo: siguiente(TIPOS_5 as readonly string[], s.tipo), checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
