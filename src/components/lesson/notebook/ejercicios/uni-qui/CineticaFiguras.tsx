/** Química; Tema 6: dibujos de los ejercicios de cinética. */
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento } from "../../uni-calc/grafica";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Etapas, perfil, type Etapa } from "../../uni-qui/tema6-piezas";

const SIN = perfil(62.44, 246.44, 51.8);
const CON = perfil(62.44, 121.44, 51.8);

/** Perfil de H₂ + I₂ → 2 HI: primero los niveles; las curvas, al final. */
export function PerfilYodo({ beat }: { beat: number }) {
  return (
    <Grafica label="Niveles de energía de reactivos y productos y perfil de la reacción" vista={{ xMin: -0.3, xMax: 10.3, yMin: -40, yMax: 290 }} xLabel="" yLabel="kJ" xMarcas={[]} yMarcas={[]} sinCuadricula>
      {(e) => (<>
        <Segmento e={e} a={[0, 62.44]} b={[2, 62.44]} width={4} />
        <Segmento e={e} a={[8, 51.8]} b={[10, 51.8]} width={4} />
        <Rotulo e={e} x={0.15} y={32} size={17} anchor="start">H₂ + I₂: 62,44</Rotulo>
        {beat >= 4 ? <Rotulo e={e} x={9} y={28} size={17}>2 HI: 51,8</Rotulo> : <Rotulo e={e} x={9} y={28} size={17}>2 HI</Rotulo>}
        {beat >= 5 && (<>
          <Curva e={e} f={SIN} from={2} to={8} width={3} />
          <Curva e={e} f={CON} from={2} to={8} width={3} color={CAL.ok} dashed />
          <Rotulo e={e} x={6.4} y={234} size={17} color={CAL.p} anchor="start">sin catalizador</Rotulo>
          <Rotulo e={e} x={7.1} y={160} size={17} color={CAL.ok} anchor="start">con Pt</Rotulo>
          <Segmento e={e} a={[5, 62.44]} b={[5, 246.44]} color={CAL.p} width={2.5} />
          <Rotulo e={e} x={6.4} y={202} size={17} color={CAL.p} anchor="start">E_a = 184</Rotulo>
          <Segmento e={e} a={[2, 62.44]} b={[5, 62.44]} color={CAL.muted} width={1.5} dashed />
          <Segmento e={e} a={[4.1, 121.44]} b={[5, 121.44]} color={CAL.ok} width={1.5} dashed />
          <Segmento e={e} a={[4.1, 62.44]} b={[4.1, 121.44]} color={CAL.ok} width={2.5} />
          <Rotulo e={e} x={7.1} y={128} size={17} color={CAL.ok} anchor="start">E_a = 59</Rotulo>
        </>)}
        {beat >= 6 && <Rotulo e={e} x={8.9} y={90} size={17} color={CAL.g}>ΔH = −10,6</Rotulo>}
      </>)}
    </Grafica>
  );
}

const PUNTOS: [number, number][] = [[2, 4.35], [3, 6.33], [4, 8.01], [5, 10.54], [6, 11.75]];

/** v frente a [IO₃⁻]: en 10⁻³ mol/L y 10⁻⁵ mol/(L·s). */
export function RelojYodato({ beat }: { beat: number }) {
  return (
    <Grafica label="Velocidad frente a la concentración de yodato" vista={{ xMin: 0, xMax: 7, yMin: 0, yMax: 15 }} xLabel="[IO₃⁻]·10³" yLabel="v·10⁵"
      area={{ left: 52, right: 460, top: 24, bottom: 282 }}
      xMarcas={[2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} yMarcas={[4, 8, 12].map((v) => ({ v, label: String(v) }))}>
      {(e) => (<>
        {beat >= 4 && <Curva e={e} f={(x) => 2.07 * x} from={0} to={6.6} width={2.5} color={CAL.ok} />}
        {beat >= 1 && PUNTOS.map(([x, y]) => <Punto key={x} e={e} x={x} y={y} r={6} />)}
        {beat >= 4 && <Rotulo e={e} x={2.2} y={12.6} size={17} color={CAL.ok}>recta por el origen: orden 1</Rotulo>}
      </>)}
    </Grafica>
  );
}

function Mecanismo({ titulo, filas, notas }: { titulo: string; filas: Etapa[]; notas: string[] }) {
  return (
    <Lienzo label={titulo}>
      <T x={240} y={34} size={20} bold>{titulo}</T>
      <Etapas y={54} filas={filas} />
      {notas.map((t, i) => <T key={t} x={240} y={60 + filas.length * 56 + 16 + i * 30} size={20} bold color={CAL.p}>{t}</T>)}
    </Lienzo>
  );
}

export function DosMecanismos({ beat }: { beat: number }) {
  return (
    <Mecanismo titulo="NO₂ + CO → CO₂ + NO"
      filas={[
        { eq: "a) NO₂ + CO → CO₂ + NO", color: CAL.f },
        { eq: "b) NO₂ + NO₂ → NO₃ + NO", tag: "lenta", color: CAL.bad },
        { eq: "b) NO₃ + CO ⇌ NO₂ + CO₂", tag: "rápida" },
      ]}
      notas={[...(beat >= 1 ? ["a) predice v = k[NO₂][CO]"] : []), ...(beat >= 2 ? ["b) predice v = k[NO₂]²"] : []), ...(beat >= 4 ? ["T < 500 K: b;  T > 500 K: a"] : [])]} />
  );
}

export function NoHidrogeno({ beat }: { beat: number }) {
  return (
    <Mecanismo titulo="Reducción de NO con H₂"
      filas={[
        { eq: "1)  2 NO ⇌ N₂O₂", tag: beat >= 1 ? "bimolecular" : "", color: CAL.f },
        { eq: "2)  N₂O₂ + H₂ → N₂O + H₂O", tag: beat >= 3 ? "lenta" : beat >= 1 ? "bimolecular" : "", color: beat >= 3 ? CAL.bad : CAL.f },
        { eq: "3)  N₂O + H₂ → N₂ + H₂O", tag: beat >= 1 ? "bimolecular" : "", color: CAL.f },
      ]}
      notas={[...(beat >= 2 ? ["2 NO + 2 H₂ → N₂ + 2 H₂O"] : []), ...(beat >= 5 ? ["v = k[NO]²[H₂]"] : [])]} />
  );
}
