"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";
import { Cifras, Eje, Marca, Tramo, escala } from "./tema1-piezas";

/** Métodos Numéricos; Tema 1; 3. Coma flotante y redondeo. */

function Normalizada({ beat }: { beat: number }) {
  return (
    <Lienzo label="Menos 4827,3 se escribe en notación normalizada como menos 4,827 por 10 al cubo">
      <T x={240} y={46} size={26} bold>−4827,3</T>
      {beat >= 1 && (
        <>
          <T x={70} y={150} size={34} bold color={CAL.bad}>−</T>
          <Cifras x={104} y={122} texto="4,827" w={36} />
          <T x={330} y={150} size={26} bold>· 10³</T>
          <T x={70} y={204} size={17} color={CAL.bad}>signo</T>
          <T x={192} y={204} size={17} color={CAL.f}>mantisa: 4 cifras</T>
          <T x={350} y={204} size={17} color={CAL.g}>exponente 3</T>
        </>
      )}
      {beat >= 1 && <T x={240} y={270} size={18} bold color={CAL.p}>siempre una sola cifra, no nula, antes de la coma</T>}
    </Lienzo>
  );
}

function Redondear({ beat }: { beat: number }) {
  const x = escala(1.352, 1.353, 80, 400);
  return (
    <Lienzo label="Con 4 cifras, entre 1,352 y 1,353 no hay más números: cada valor salta al más cercano">
      <T x={240} y={40} size={18} bold>Con 4 cifras solo existen los dos de los extremos</T>
      <Eje y={180} x={x} marcas={[{ v: 1.352, label: "1,352" }, { v: 1.3525, label: "1,3525" }, { v: 1.353, label: "1,353" }]} />
      <Marca x={x(1.352)} y={180} color={CAL.f} />
      <Marca x={x(1.353)} y={180} color={CAL.f} />
      {beat >= 1 && (
        <>
          <Marca x={x(1.3523)} y={180} color={CAL.g} />
          <Marca x={x(1.3527)} y={180} color={CAL.ok} />
          <path d={`M ${x(1.3523)} 164 Q ${x(1.35215)} 112 ${x(1.352) + 4} 164`} fill="none" stroke={CAL.g} strokeWidth={2.4} />
          <path d={`M ${x(1.3527)} 164 Q ${x(1.35285)} 112 ${x(1.353) - 4} 164`} fill="none" stroke={CAL.ok} strokeWidth={2.4} />
          <T x={x(1.3523)} y={100} size={18} bold color={CAL.g}>1,3523 baja</T>
          <T x={x(1.3527)} y={100} size={18} bold color={CAL.ok}>1,3527 sube</T>
          <T x={240} y={260} size={18} bold color={CAL.p}>desde la mitad (1,3525) hacia arriba, sube</T>
        </>
      )}
    </Lienzo>
  );
}

function Salto({ beat }: { beat: number }) {
  const x = escala(999.7, 1001.3);
  return (
    <Lienzo label="Alrededor de 1000 con 4 cifras, los números de la máquina están más juntos por debajo que por encima">
      <T x={240} y={36} size={18} bold>Números de 4 cifras cerca de 1000</T>
      <Eje y={170} x={x} marcas={[{ v: 999.8, label: "999,8" }, { v: 999.9, label: "" }, { v: 1000, label: "1000" }, { v: 1001, label: "1001" }]} />
      {[999.8, 999.9, 1000, 1001].map((v) => <Marca key={v} x={x(v)} y={170} color={CAL.f} />)}
      {beat >= 1 && (
        <>
          <T x={x(999.85)} y={92} size={18} bold color={CAL.g}>paso 0,1</T>
          <T x={x(1000.5)} y={92} size={18} bold color={CAL.ok}>paso 1</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <Tramo x0={x(999.95)} x1={x(1000.5)} y={170} />
          <Marca x={x(1000)} y={170} color={CAL.f} />
          <T x={240} y={250} size={20} bold color={CAL.p}>se guardan como 1000: [999,95; 1000,5)</T>
          <T x={240} y={284} size={17} color={CAL.muted}>0,05 por la izquierda y 0,5 por la derecha</T>
        </>
      )}
    </Lienzo>
  );
}

export default function A03Flotante() {
  return (
    <Leccion
      id="num1-03"
      title="Coma flotante y redondeo"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Notación normalizada",
          eyebrow: "mantisa y exponente",
          figura: (beat) => <Normalizada beat={beat} />,
          textos: [
            <p key="a">Un ordenador guarda cada número con una cantidad fija de cifras. Para verlas, se escribe en forma <strong>normalizada</strong>.</p>,
            <Fragment key="b">
              <p>La <strong>mantisa</strong> son las cifras, con una sola (no nula) antes de la coma. El <strong>exponente</strong> dice dónde va la coma.</p>
              <Formula tex={String.raw`x = \pm d_1{,}d_2 \ldots d_k \cdot 10^{n}; \quad d_1 \ne 0`} />
              <Note>«4 dígitos» o «3 decimales en la mantisa» es lo mismo: k = 4.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Redondear a k cifras",
          eyebrow: "el más cercano",
          figura: (beat) => <Redondear beat={beat} />,
          textos: [
            <p key="a">Entre dos números de la máquina seguidos no hay nada. Cualquier otro valor se sustituye por uno de ellos.</p>,
            <Fragment key="b">
              <p>Se mira la primera cifra que sobra: de 0 a 4 se deja; de 5 a 9 se suma 1 a la última que queda.</p>
              <Formula tex={String.raw`\dfrac{|x - fl(x)|}{|x|} \le \dfrac{1}{2} \cdot 10^{1-k}`} />
              <Note>fl(x) es el número que de verdad se guarda.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Qué números se confunden",
          eyebrow: "el salto en las potencias de 10",
          figura: (beat) => <Salto beat={beat} />,
          textos: [
            <p key="a">Se pregunta al revés: ¿qué números reales se guardan igual que uno dado? Forman un intervalo.</p>,
            <p key="b">La separación entre vecinos depende del exponente: al llegar a una potencia de 10 se multiplica por 10.</p>,
            <Fragment key="c">
              <p>Por eso el intervalo llega hasta la <strong>mitad de cada lado</strong>, y junto a 1000 no es simétrico.</p>
              <Note tone="red">No restes y sumes la misma cantidad sin mirar los dos vecinos.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el intervalo que se redondea igual",
        lead: "Se da un número x y una precisión de k cifras. Piden qué reales se guardan como x.",
        caption: "Si fl(x) es potencia de 10, el vecino de abajo está diez veces más cerca que el de arriba.",
        steps: [
          { tex: String.raw`y = fl(x) = d_1{,}d_2 \ldots d_k \cdot 10^{n}`, reason: "Primero se redondea el propio número." },
          { tex: String.raw`y^{-} < y < y^{+}`, reason: "Se escriben los vecinos de k cifras, por abajo y por arriba." },
          { tex: String.raw`\left[\dfrac{y^{-} + y}{2},\; \dfrac{y + y^{+}}{2}\right)`, reason: "Hasta medio camino de cada vecino; el extremo de arriba ya salta." },
        ],
      }}
    />
  );
}
