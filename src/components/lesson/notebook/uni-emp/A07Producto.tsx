"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { CELDAS_7, INICIAL_7, checkR7, total7, type R7 } from "./tema1";
import { Caja } from "./tema1-piezas";
import { A07_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 7. Valor añadido, PIB, PNB y productos netos. */

const r = String.raw;
type State = R7 & { checked: boolean };
const INITIAL: State = { ...INICIAL_7, checked: false };
const fichas = (v: unknown): v is boolean[] => Array.isArray(v) && v.length === 8 && v.every((u) => typeof u === "boolean");
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return fichas(s.pib) && fichas(s.pnn) && (s.ver === "pib" || s.ver === "pnn") ? { pib: s.pib, pnn: s.pnn, ver: s.ver, checked: s.checked === true } : INITIAL;
};

function CadenaFigure({ beat }: { beat: number }) {
  const e = [
    { t: "campo", n: "trigo", p: "100 €", va: 100, c: CAL.g },
    { t: "fabrica", n: "harina", p: "250 €", va: 150, c: CAL.f },
    { t: "tienda", n: "pan", p: "400 €", va: 150, c: CAL.p },
  ] as const;
  return (
    <Hoja label="Del trigo al pan: 100, 250 y 400 euros. Los valores añadidos, 100, 150 y 150, suman 400">
      {e.map((v, k) => (
        <g key={v.n}>
          <Icono t={v.t} x={70 + k * 170} y={46} s={1.4} n={v.n} size={20} />
          <T x={70 + k * 170} y={128} size={22} bold>{v.p}</T>
          {k < 2 && <Flecha x1={122 + k * 170} y1={54} x2={186 + k * 170} y2={54} width={2.6} />}
        </g>
      ))}
      {beat >= 1 && (
        <>
          <T x={240} y={172} size={20} bold>Lo que añade cada empresa</T>
          {e.map((v, k) => {
            const x = 20 + e.slice(0, k).reduce((s, u) => s + u.va, 0) * 1.1;
            return (
              <g key={v.n}>
                <rect x={x} y={186} width={v.va * 1.1} height={48} fill={tinte(v.c)} stroke={v.c} strokeWidth={1.7} />
                <T x={x + v.va * 0.55} y={217} size={21} bold color={v.c}>{`${v.va} €`}</T>
              </g>
            );
          })}
          <path d="M 20 246 v 8 H 460 v -8" fill="none" stroke={CAL.ok} strokeWidth={1.8} />
          <T x={240} y={282} size={21} bold color={CAL.ok}>400 €: el precio del pan</T>
        </>
      )}
    </Hoja>
  );
}

function DondeFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El PIB cuenta la columna de lo producido en el país; el PNB, la fila de las empresas nacionales">
      <T x={206} y={21} size={20} bold>En el país</T>
      <T x={374} y={21} size={20} bold>Fuera</T>
      {[0, 1].map((i) => (
        <g key={i}>
          <T x={60} y={94 + i * 112} size={19} bold>Empresa</T>
          <T x={60} y={116 + i * 112} size={19} bold>{i === 0 ? "nacional" : "extranjera"}</T>
          {[0, 1].map((j) => (
            <g key={j}>
              <rect x={130 + j * 168} y={48 + i * 112} width={152} height={96} rx={8} fill="#fff" stroke="#94a3b8" strokeWidth={1.4} />
              <Icono t={i === 0 ? "fabrica" : "oficina"} x={206 + j * 168} y={96 + i * 112} s={1.4} />
            </g>
          ))}
        </g>
      ))}
      {beat >= 1 && (
        <>
          <rect x={122} y={40} width={168} height={224} rx={12} fill={CAL.f} fillOpacity={0.09} stroke={CAL.f} strokeWidth={3} />
          <T x={206} y={294} size={24} bold color={CAL.f}>PIB</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <rect x={116} y={34} width={350} height={118} rx={12} fill={CAL.bad} fillOpacity={0.09} stroke={CAL.bad} strokeWidth={3} strokeDasharray="9 6" />
          <T x={60} y={62} size={24} bold color={CAL.bad}>PNB</T>
        </>
      )}
    </Hoja>
  );
}

function NetoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Si al PIB se le quita la depreciación queda el PIN; si se reparte entre los habitantes, el PIB per cápita">
      <rect x={24} y={50} width={104} height={210} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
      <T x={76} y={164} size={26} bold color={CAL.f}>PIB</T>
      <T x={76} y={284} size={19}>bruto</T>
      <Flecha x1={136} y1={155} x2={166} y2={155} />
      <rect x={174} y={50} width={116} height={44} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.8} />
      <T x={232} y={78} size={18} bold color={CAL.bad}>depreciación</T>
      <rect x={174} y={94} width={116} height={166} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.8} />
      <T x={232} y={184} size={26} bold color={CAL.ok}>PIN</T>
      <T x={232} y={284} size={19}>neto</T>
      {beat >= 1 && (
        <>
          <Icono t="familia" x={392} y={92} s={1.5} />
          <Caja x={314} y={142} w={156} lines={["PIB per cápita", "entre habitantes"]} color={CAL.p} size={18} />
          <T x={392} y={228} size={18}>lo que tocaría a cada</T>
          <T x={392} y={250} size={18}>uno a partes iguales</T>
        </>
      )}
    </Hoja>
  );
}

export default function A07Producto() {
  const [state, setState] = useNotebookState("emp1-07", INITIAL, validate);
  const result = state.checked ? checkR7(state) : null;
  const { ver } = state;
  const color = result?.ok ? CAL.ok : ver === "pib" ? CAL.f : CAL.bad;
  const ficha = (k: number, x: number, y: number, texto: string, nombre: string) => {
    const on = state[ver][k]!;
    return (
      <g {...pulsable(`${nombre}, en el ${ver.toUpperCase()}: ${on ? "sí" : "no"}`, () => setState((s) => ({ ...s, [s.ver]: s[s.ver].map((v, i) => (i === k ? !v : v)), checked: false })))}>
        <rect x={x} y={y} width={76} height={36} rx={8} fill={on ? color : "#fff"} stroke={color} strokeWidth={1.7} strokeDasharray={on ? undefined : "5 4"} />
        <T x={x + 38} y={y + 25} size={20} bold color={on ? "#fff" : color}>{texto}</T>
      </g>
    );
  };
  return (
    <Leccion
      id="emp1-07"
      title="PIB, PNB y productos netos"
      level={levelEmpresa(1)}
      dudas={A07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El valor añadido",
          eyebrow: "para no contar dos veces",
          figura: (beat) => <CadenaFigure beat={beat} />,
          textos: [
            <p key="a">El agricultor vende trigo por 100 €, el molino lo convierte en harina y la vende por 250 €, y el panadero saca 400 € de pan. ¿Cuánto se ha producido? No 750 €: el trigo se contaría tres veces.</p>,
            <p key="b">El <strong>valor añadido</strong> de cada empresa son sus ventas menos lo que compra a otras para producir. Al sumarlos salen los 400 € del producto final.</p>,
          ],
        },
        {
          titulo: "PIB: dónde. PNB: de quién",
          eyebrow: "la clave del ejercicio",
          figura: (beat) => <DondeFigure beat={beat} />,
          textos: [
            <p key="a">Una empresa puede ser nacional o extranjera, y producir en el país o fuera. Salen cuatro casos.</p>,
            <p key="b">El <strong>producto interior bruto</strong> suma el valor añadido <strong>dentro del territorio</strong> durante un año, sea de quien sea la empresa. Una fábrica extranjera instalada aquí cuenta.</p>,
            <p key="c">El <strong>producto nacional bruto</strong> suma el de las empresas <strong>nacionales</strong>, estén donde estén. La casilla común está en los dos.</p>,
          ],
        },
        {
          titulo: "De bruto a neto",
          eyebrow: "la depreciación",
          figura: (beat) => <NetoFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Al producir, las máquinas se gastan. Ese desgaste es la <strong>depreciación</strong>. Si se resta, el producto pasa de bruto a <strong>neto</strong>: PIB a PIN y PNB a PNN.</p>
              <Note tone="red">Al PIB se le resta la depreciación de lo que está en el país; al PNB, la de las empresas nacionales.</Note>
            </div>,
            <div key="b">
              <p>El <strong>PIB per cápita</strong> permite comparar países de distinto tamaño. Es una media: no dice cómo está repartido.</p>
              <Note>Si el PIB sube, la economía crece; si baja, está en recesión.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: PIB, PNB, PIN y PNN",
        lead: "Dan una tabla con ventas, compras y depreciación de cada empresa, dentro y fuera del país.",
        caption: "VA es el valor añadido y D, la depreciación.",
        steps: [
          { tex: r`\text{VA} = \text{ventas} - \text{compras a otras empresas}`, reason: "Calculamos el valor añadido de cada empresa en cada sitio." },
          { tex: r`\text{PIB} = \text{VA de todas, en el país}`, reason: "Sumamos la columna del país: nacionales y extranjeras." },
          { tex: r`\text{PNB} = \text{VA de las nacionales, en el país y fuera}`, reason: "Sumamos la fila de las empresas nacionales." },
          { tex: r`\text{PIN} = \text{PIB} - D_{\text{en el país}}`, reason: "Restamos la depreciación de las mismas casillas que hemos sumado en el PIB." },
          { tex: r`\text{PNN} = \text{PNB} - D_{\text{nacionales}}`, reason: "Hacemos lo mismo con las casillas del PNB." },
        ],
      }}
      reto={{
        titulo: "Reto: forma el PIB y el PNN",
        lead: "Cada casilla da un valor añadido y una depreciación. Elige las fichas que entran en el PIB y, después, las del PNN.",
        caption: "Pulsa «PIB» o «PNN» para cambiar de magnitud, y las fichas para meterlas o sacarlas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: elegir las piezas del PIB y del PNN" interactive>
            {(["pib", "pnn"] as const).map((m, k) => {
              const on = ver === m;
              const c = m === "pib" ? CAL.f : CAL.bad;
              return (
                <g key={m} {...pulsable(`Ver el ${m.toUpperCase()}`, () => setState((s) => ({ ...s, ver: m })))}>
                  <rect x={118 + k * 180} y={6} width={168} height={40} rx={9} fill={on ? c : "#fff"} stroke={c} strokeWidth={1.8} />
                  <T x={202 + k * 180} y={33} size={22} bold color={on ? "#fff" : c}>{`${m.toUpperCase()} = ${String(total7(state[m])).replace("-", "−")}`}</T>
                </g>
              );
            })}
            <T x={202} y={70} size={19} bold>En el país</T>
            <T x={382} y={70} size={19} bold>Fuera</T>
            {["nacional", "extranjera"].map((n, i) => (
              <g key={n}>
                <Icono t={i === 0 ? "fabrica" : "oficina"} x={56} y={118 + i * 120} s={1.1} n={n} size={19} />
                {[0, 1].map((j) => {
                  const k = 2 * i + j;
                  const c = CELDAS_7[k]!;
                  const x = 118 + j * 180;
                  const y = 80 + i * 120;
                  return (
                    <g key={j}>
                      <rect x={x} y={y} width={168} height={110} rx={9} fill="#fff" stroke="#94a3b8" strokeWidth={1.3} />
                      <T x={x + 84} y={y + 23} size={16}>{`ventas ${c.v}; compras ${c.c}`}</T>
                      <T x={x + 42} y={y + 50} size={16} color={CAL.muted}>VA</T>
                      <T x={x + 126} y={y + 50} size={16} color={CAL.muted}>deprec.</T>
                      {ficha(2 * k, x + 5, y + 60, `+${c.v - c.c}`, `Valor añadido ${c.n}`)}
                      {ficha(2 * k + 1, x + 87, y + 60, `−${c.d}`, `Depreciación ${c.n}`)}
                    </g>
                  );
                })}
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
