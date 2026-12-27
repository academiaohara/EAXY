"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Grafica, type Ejes } from "../uni-calc/grafica";
import { CAL, Hoja, Icono, Leccion, T, Tabla, levelEmpresa, n, q, tinte } from "./dibujo";
import { Barra } from "./tema4-piezas";
import { INICIAL_4, checkR4, type R4 } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 4. Rentabilidad económica. */

type State = R4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Number.isInteger(s.margen) && s.margen! >= 1 && s.margen! <= 30 && typeof s.rotacion === "number" && s.rotacion >= 0.25 && s.rotacion <= 3 && s.rotacion % 0.25 === 0;
  return ok ? { margen: s.margen!, rotacion: s.rotacion!, checked: s.checked === true } : INITIAL;
};

const R_E = <>R<sub>e</sub></>;

function ComparaFigure({ beat }: { beat: number }) {
  const lado = (x: number, t: "almacen" | "tienda", nombre: string, activo: number, bait: number) => (
    <g>
      <Icono t={t} x={x} y={36} n={nombre} size={19} />
      <path d={`M ${x - 92} 272 H ${x + 92}`} stroke={CAL.axis} strokeWidth={1.8} />
      <Barra x={x - 38} y={272} h={activo * 0.52} w={56} n={String(activo)} />
      <Barra x={x + 38} y={272} h={bait * 0.52} w={56} n={String(bait)} color={CAL.ok} />
      <T x={x - 38} y={292} size={17}>activo</T>
      <T x={x + 38} y={292} size={17}>BAIT</T>
      {beat >= 1 && <T x={x + 40} y={180} size={30} bold color={CAL.ok}>{`${(bait / activo) * 100} %`}</T>}
    </g>
  );
  return (
    <Hoja label="Un almacén gana 30 con un activo de 300; un quiosco gana 12 con un activo de 60">
      {lado(120, "almacen", "Almacén", 300, 30)}
      {lado(360, "tienda", "Quiosco", 60, 12)}
      <T x={240} y={315} size={16} color={CAL.muted}>miles de euros</T>
    </Hoja>
  );
}

/** Rectángulo de base la rotación y altura el margen: su área es la rentabilidad económica. */
function Area({ e, margen, rotacion, color }: { e: Ejes; margen: number; rotacion: number; color: string }) {
  return <rect x={q(e.X(0))} y={q(e.Y(margen))} width={q(e.X(rotacion) - e.X(0))} height={q(e.Y(0) - e.Y(margen))} fill={tinte(color)} fillOpacity={0.85} stroke={color} strokeWidth={2} />;
}

function MargenFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La joyería y el supermercado rinden lo mismo: 20 % por 0,5 y 2 % por 5" vista={{ xMin: 0, xMax: 6, yMin: 0, yMax: 25 }} xLabel="rotación" yLabel="margen (%)">
      {(e) => (
        <>
          <Area e={e} margen={20} rotacion={0.5} color={CAL.p} />
          <T x={e.X(0.5) + 12} y={e.Y(17)} size={19} bold anchor="start" color={CAL.p}>Joyería</T>
          <T x={e.X(0.5) + 12} y={e.Y(17) + 23} size={18} anchor="start">20 % × 0,5 = 10 %</T>
          {beat >= 1 && (
            <>
              <Area e={e} margen={2} rotacion={5} color={CAL.ok} />
              <T x={e.X(3.2)} y={e.Y(2) - 34} size={19} bold color={CAL.ok}>Supermercado</T>
              <T x={e.X(3.2)} y={e.Y(2) - 11} size={18}>2 % × 5 = 10 %</T>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function DeudaFigure({ beat }: { beat: number }) {
  const filas = [["Activo", "100", "100"], ["Deuda", "0", "50"], ["BAIT", "20", "20"], ["R. económica", "20 %", "20 %"], ["Intereses", "0", "5"], ["BAT", "20", "15"]];
  return (
    <Hoja label="Dos empresas iguales, una sin deuda y otra con ella, tienen la misma rentabilidad económica">
      <Tabla
        x={36}
        y={24}
        rh={40}
        size={20}
        headSize={20}
        cols={[{ w: 148, head: "" }, { w: 130, head: "Sin deuda" }, { w: 130, head: "Con deuda" }]}
        filas={filas.slice(0, beat >= 1 ? 6 : 4)}
        tono={(i, j) => (i === 3 ? { fill: CAL.okTint, color: CAL.ok } : i > 3 && j === 2 ? { fill: CAL.badTint, color: CAL.bad } : undefined)}
      />
    </Hoja>
  );
}

export default function D04Economica() {
  const [state, setState] = useNotebookState("emp4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp4-04"
      title="Rentabilidad económica"
      level={levelEmpresa(4)}
      dudas={D04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ganar más no es rendir más",
          eyebrow: "beneficio por euro invertido",
          figura: (beat) => <ComparaFigure beat={beat} />,
          textos: [
            <p key="a">El almacén gana 30 000 € al año y el quiosco, 12 000 €. Pero el almacén necesita cinco veces más activo.</p>,
            <p key="b">La <strong>rentabilidad económica</strong> ({R_E}) divide el BAIT entre el activo. Cada 100 € metidos en el almacén dan 10; en el quiosco dan 20.</p>,
          ],
        },
        {
          titulo: "Margen y rotación",
          eyebrow: "dos caminos para lo mismo",
          figura: (beat) => <MargenFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>margen</strong> es lo que se gana por cada euro vendido: BAIT entre ventas. Una joyería gana mucho en cada pieza, pero vende pocas.</p>,
            <div key="b">
              <p>La <strong>rotación</strong> es cuántas veces al año se vende el valor del activo: ventas entre activo. El supermercado gana poco en cada producto, pero vende sin parar.</p>
              <Note>{R_E} = margen × rotación: el área del rectángulo.</Note>
            </div>,
          ],
        },
        {
          titulo: "¿Por qué el BAIT?",
          eyebrow: "se mide el negocio, no la deuda",
          figura: (beat) => <DeudaFigure beat={beat} />,
          textos: [
            <p key="a">Dos empresas idénticas, una pagada por los socios y otra a medias con el banco. El negocio rinde lo mismo: {R_E} = 20 %.</p>,
            <div key="b">
              <p>Los intereses bajan el BAT de la segunda, pero eso depende de cómo se financia. Se mide con otra rentabilidad, la de los socios.</p>
              <Note tone="red">Si el enunciado mete los intereses dentro de los gastos, súmalos otra vez para tener el BAIT.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Con el BAIT, las ventas (V) y el activo (A) salen el margen, la rotación y la rentabilidad económica.",
        caption: "Si te dan dos de las tres, la que falta se despeja de R = margen × rotación.",
        steps: [
          { tex: String.raw`BAIT = V - \text{gastos de explotación}`, reason: "Calculamos el beneficio antes de intereses e impuestos." },
          { tex: String.raw`\text{margen} = \dfrac{BAIT}{V}`, reason: "Vemos cuánto se gana por euro vendido." },
          { tex: String.raw`\text{rotación} = \dfrac{V}{A}`, reason: "Vemos cuántas veces se vende el valor del activo en un año." },
          { tex: String.raw`R_e = \dfrac{BAIT}{A} = \dfrac{BAIT}{V} \cdot \dfrac{V}{A}`, reason: "Multiplicamos los dos. Las ventas se van y queda BAIT entre activo." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja la rentabilidad",
        lead: "Una empresa tiene un activo de 80 000 €, vende 120 000 € al año y su BAIT es de 24 000 €. Construye su rectángulo.",
        caption: "Arrastra la esquina: a lo ancho, la rotación; a lo alto, el margen.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: rectángulo de margen por rotación con la esquina que se arrastra"
            interactive
            vista={{ xMin: 0, xMax: 3.4, yMin: 0, yMax: 34 }}
            xLabel="rotación"
            yLabel="margen (%)"
            overlay={(e) => (
              <DraggablePoint
                x={q(e.X(state.rotacion))}
                y={q(e.Y(state.margen))}
                label={`Esquina: margen ${state.margen} %, rotación ${n(state.rotacion)}`}
                color={c}
                step={q(e.Y(0) - e.Y(1))}
                onMove={(px, py) => {
                  // Con el teclado llega un píxel de margen (7,9), menos que medio paso de rotación: cuenta como un paso.
                  const dx = px - q(e.X(state.rotacion));
                  const paso = e.X(0.25) - e.X(0);
                  const pasos = Math.abs(dx) < paso / 2 && Math.abs(dx) > 7 && py === q(e.Y(state.margen)) ? Math.sign(dx) : Math.round(dx / paso);
                  const rotacion = Math.min(3, Math.max(0.25, state.rotacion + pasos * 0.25));
                  const margen = Math.min(30, Math.max(1, Math.round(e.unY(py))));
                  if (rotacion !== state.rotacion || margen !== state.margen) setState({ rotacion, margen, checked: false });
                }}
              />
            )}
          >
            {(e) => (
              <>
                <Area e={e} margen={state.margen} rotacion={state.rotacion} color={c} />
                <T x={e.X(3.35)} y={e.Y(32)} size={18} bold anchor="end" color={c}>{`margen ${state.margen} %; rotación ${n(state.rotacion)}`}</T>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
