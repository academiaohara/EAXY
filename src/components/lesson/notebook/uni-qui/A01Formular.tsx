"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { LEVEL, R1, checkR1 } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";
import { Caja, Contador, Q } from "./tema1-piezas";

/** Química; Tema 1; 1. Formular lo que sale en los problemas. */

type State = { ca: number; po: number; checked: boolean };
const INITIAL: State = { ca: 1, po: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.ca, R1.min, R1.max, 1) && enRango(s.po, R1.min, R1.max, 1) ? { ca: s.ca!, po: s.po!, checked: s.checked === true } : INITIAL;
};

const CATIONES = [["H^+", "hidrógeno"], ["Na^+", "sodio"], ["Ag^+", "plata"], ["NH4^+", "amonio"], ["Ca^2+", "calcio"], ["Ba^2+", "bario"], ["Cu^2+", "cobre(II)"], ["Al^3+", "aluminio"]] as const;
const ANIONES = [["Cl^−", "cloruro"], ["OH^−", "hidróxido"], ["NO3^−", "nitrato"], ["S^2−", "sulfuro"], ["O^2−", "óxido"], ["SO4^2−", "sulfato"], ["CO3^2−", "carbonato"], ["PO4^3−", "fosfato"]] as const;

function IonesFigure({ beat }: { beat: number }) {
  const columna = (x: number, titulo: string, lista: readonly (readonly [string, string])[], color: string) => (
    <g>
      <text x={x + 100} y={26} fontSize={19} fontWeight={700} textAnchor="middle" fill={color}>{titulo}</text>
      <Caja x={x} y={36} w={200} h={276} color={color} />
      {lista.map(([ion, nombre], k) => (
        <g key={ion}>
          <Q x={x + 56} y={66 + k * 33} size={20} bold anchor="end">{ion}</Q>
          <Q x={x + 74} y={66 + k * 33} size={18} anchor="start">{nombre}</Q>
        </g>
      ))}
    </g>
  );
  return (
    <Hoja label="Tabla de los iones que más aparecen en los problemas, con su carga">
      {columna(24, "positivos", CATIONES, CAL.f)}
      {beat >= 1 && columna(256, "negativos", ANIONES, CAL.bad)}
    </Hoja>
  );
}

function Fichas({ y, n, carga, texto, color, tint }: { y: number; n: number; carga: number; texto: string; color: string; tint: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <g key={k}>
          <rect x={40 + k * carga * 62} y={y} width={carga * 62 - 4} height={46} rx={6} fill={tint} stroke={color} strokeWidth={2} />
          <Q x={40 + k * carga * 62 + carga * 31 - 2} y={y + 30} size={19} bold color={color}>{texto}</Q>
        </g>
      ))}
    </g>
  );
}

function CruceFigure({ beat }: { beat: number }) {
  const [a, b] = beat >= 1 ? [2, 3] : [1, 1];
  return (
    <Hoja label="Cada ion ocupa un ancho igual a su carga: con dos aluminios y tres sulfatos las cargas se compensan">
      <text x={40} y={50} fontSize={18} fill={CAL.ink}>{`carga positiva: +${3 * a}`}</text>
      <Fichas y={62} n={a} carga={3} texto="Al^3+" color={CAL.f} tint={CAL.fTint} />
      <text x={40} y={150} fontSize={18} fill={CAL.ink}>{`carga negativa: −${2 * b}`}</text>
      <Fichas y={162} n={b} carga={2} texto="SO4^2−" color={CAL.bad} tint={CAL.badTint} />
      {beat >= 2 && <Q x={240} y={280} size={32} bold color={CAL.ok}>Al2(SO4)3</Q>}
    </Hoja>
  );
}

function FamiliasFigure({ beat }: { beat: number }) {
  const caja = (x: number, y: number, titulo: string, regla: string, ejemplo: string) => (
    <g>
      <Caja x={x} y={y} w={216} h={134} />
      <text x={x + 108} y={y + 30} fontSize={20} fontWeight={700} textAnchor="middle" fill={CAL.f}>{titulo}</text>
      <Q x={x + 108} y={y + 62} size={17} color={CAL.muted}>{regla}</Q>
      <Q x={x + 108} y={y + 108} size={24} bold>{ejemplo}</Q>
    </g>
  );
  return (
    <Hoja label="Cuatro familias: óxidos, hidróxidos, ácidos y sales, con un ejemplo de cada una">
      {caja(16, 20, "óxido", "elemento + O^2−", "Fe2O3")}
      {caja(248, 20, "hidróxido", "metal + OH", "Ca(OH)2")}
      {beat >= 1 && caja(16, 170, "ácido", "H delante", "H2SO4")}
      {beat >= 1 && caja(248, 170, "sal", "metal + anión", "BaCl2")}
    </Hoja>
  );
}

export default function A01Formular() {
  const [state, setState] = useNotebookState("qca1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.ca, state.po) : null;
  const ancho = 36;
  return (
    <Leccion
      id="qca1-01"
      title="Formular lo que sale en los problemas"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Los iones de siempre",
          eyebrow: "cargas que hay que saber",
          figura: (beat) => <IonesFigure beat={beat} />,
          textos: [
            <p key="a">Los enunciados dan nombres y tú tienes que escribir fórmulas. Empieza por los iones <strong>positivos</strong> y su carga.</p>,
            <p key="b">Y estos son los <strong>negativos</strong>. Además, hierro puede ser Fe²⁺ o Fe³⁺: lo dice el número romano.</p>,
          ],
        },
        {
          titulo: "Las cargas se anulan",
          eyebrow: "sulfato de aluminio",
          figura: (beat) => <CruceFigure beat={beat} />,
          textos: [
            <p key="a">Un compuesto es <strong>neutro</strong>. Con un Al³⁺ y un SO₄²⁻ sobra carga positiva.</p>,
            <p key="b">Con 2 aluminios y 3 sulfatos hay +6 y −6.</p>,
            <Fragment key="c">
              <p>Los números van de subíndice.</p>
              <Note>Atajo: la carga de un ion pasa de subíndice al otro, y se simplifica si se puede.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Cuatro familias",
          eyebrow: "óxidos, hidróxidos, ácidos y sales",
          figura: (beat) => <FamiliasFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>óxido</strong> lleva oxígeno como O²⁻. Un <strong>hidróxido</strong> lleva el grupo OH⁻.</p>,
            <p key="b">En un <strong>ácido</strong> el catión es H⁺: HCl, HNO₃, H₂SO₄. Una <strong>sal</strong> cambia ese H⁺ por un metal o por amonio.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: del nombre a la fórmula",
        lead: "Catión C con carga a y anión A con carga b.",
        caption: "Antes de seguir con el problema, repasa que la fórmula sea neutra.",
        steps: [
          { tex: String.raw`\mathrm{C}^{a+} \quad \mathrm{A}^{b-}`, reason: "Escribimos los dos iones que pide el nombre, cada uno con su carga." },
          { tex: String.raw`x \cdot a = y \cdot b`, reason: "Buscamos los números más pequeños que igualan la carga positiva y la negativa." },
          { tex: String.raw`\mathrm{C}_x \mathrm{A}_y`, reason: "Los ponemos de subíndice; un ion de varios átomos repetido va entre paréntesis." },
        ],
      }}
      reto={{
        titulo: "Reto: fosfato de calcio",
        lead: "Junta iones Ca²⁺ y PO₄³⁻ hasta que el compuesto sea neutro, con los menos posibles.",
        caption: "Usa los botones y mira las dos barras de carga.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: barras de carga positiva y negativa del fosfato de calcio" interactive>
            <Q x={120} y={36} size={21} bold color={CAL.f}>iones Ca^2+</Q>
            <Contador x={120} y={48} nombre="calcio" valor={state.ca} min={R1.min} max={R1.max} onChange={(ca) => setState((s) => ({ ...s, ca, checked: false }))} />
            <Q x={360} y={36} size={21} bold color={CAL.bad}>iones PO4^3−</Q>
            <Contador x={360} y={48} nombre="fosfato" valor={state.po} min={R1.min} max={R1.max} onChange={(po) => setState((s) => ({ ...s, po, checked: false }))} />
            {[[state.ca * 2, 130, CAL.f, CAL.fTint, `+${state.ca * 2}`], [state.po * 3, 220, CAL.bad, CAL.badTint, `−${state.po * 3}`]].map(([q, y, color, tint, rot], k) => (
              <g key={k}>
                {Array.from({ length: q as number }, (_, i) => (
                  <rect key={i} x={20 + (i % 12) * ancho} y={(y as number) + Math.floor(i / 12) * 38} width={ancho - 3} height={34} rx={4} fill={tint as string} stroke={color as string} strokeWidth={1.8} />
                ))}
                <text x={20} y={(y as number) - 8} fontSize={18} fontWeight={700} fill={color as string}>{`carga ${rot}`}</text>
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
