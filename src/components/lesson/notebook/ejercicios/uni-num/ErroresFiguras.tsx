import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Caja, Eje, Marca, Tramo, escala } from "../../uni-num/tema1-piezas";

/** Figuras de los ejercicios del Tema 1: `beat` 0 son los datos y `beat` k, lo que se sabe tras el paso k. */

export function BarrasFigure({ beat }: { beat: number }) {
  const px = 6700;
  const barra = (y: number, v: number, color: string, fill: string) => <rect x={150} y={y} width={v * px} height={30} fill={fill} stroke={color} strokeWidth={1.8} />;
  return (
    <Lienzo label="Errores relativos de pi y del diámetro, y la cota del error de la distancia">
      <T x={240} y={28} size={18} bold>errores relativos</T>
      <T x={136} y={76} size={17} anchor="end">de π ≈ 3,1</T>
      <T x={136} y={136} size={17} anchor="end">del diámetro</T>
      {beat >= 1 && (
        <>
          {barra(55, 0.013, CAL.g, CAL.gTint)}
          <T x={150 + 0.013 * px + 10} y={76} size={18} bold anchor="start" color={CAL.g}>0,013</T>
        </>
      )}
      {beat >= 2 && (
        <>
          {barra(115, 0.026, CAL.f, CAL.fTint)}
          <T x={150 + 0.026 * px + 10} y={136} size={18} bold anchor="start" color={CAL.f}>0,026</T>
        </>
      )}
      {beat >= 3 && (
        <>
          <T x={136} y={212} size={17} anchor="end">distancia, 3,1</T>
          {barra(191, 0.013, CAL.g, CAL.gTint)}
          <rect x={150 + 0.013 * px} y={191} width={0.026 * px} height={30} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
          <T x={150 + 0.039 * px + 8} y={212} size={17} bold anchor="start">0,039</T>
        </>
      )}
      {beat >= 4 && (
        <>
          <T x={136} y={272} size={17} anchor="end">distancia, 3,14</T>
          {barra(251, 0.0005, CAL.g, CAL.gTint)}
          <rect x={150 + 0.0005 * px} y={251} width={0.026 * px} height={30} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
          <T x={150 + 0.0265 * px + 8} y={272} size={17} bold anchor="start">0,026</T>
        </>
      )}
    </Lienzo>
  );
}

export function CocienteFigure({ beat }: { beat: number }) {
  const x = escala(0.98, 1.22);
  return (
    <Lienzo label="Datos redondeados de A y B y los valores posibles del cociente">
      <Caja x={24} y={24} w={204} texto="a = 1,2" />
      <Caja x={252} y={24} w={204} texto="b = 1,1" />
      {beat >= 1 && (
        <>
          <T x={126} y={104} size={18} color={CAL.f}>[1,15; 1,25)</T>
          <T x={354} y={104} size={18} color={CAL.f}>[1,05; 1,15)</T>
        </>
      )}
      <Eje y={206} x={x} marcas={[{ v: 1, label: beat >= 3 ? "1" : "" }, { v: 12 / 11, label: beat >= 2 ? "12/11" : "" }, { v: 25 / 21, label: beat >= 3 ? "25/21" : "" }]} />
      {beat >= 3 && <Tramo x0={x(1)} x1={x(25 / 21)} y={206} />}
      {beat >= 2 && <Marca x={x(12 / 11)} y={206} color={CAL.f} />}
      {beat >= 4 && (
        <>
          <T x={x(1.045)} y={182} size={18} bold color={CAL.g}>21/231</T>
          <T x={x(1.14)} y={182} size={18} bold color={CAL.bad}>23/231</T>
        </>
      )}
      <T x={240} y={288} size={18} bold color={CAL.p}>{beat >= 3 ? "valores posibles de A/B" : "¿dónde puede estar A/B?"}</T>
    </Lienzo>
  );
}

export function VecinosFigure({ beat }: { beat: number }) {
  const x = escala(99970, 100130);
  return (
    <Lienzo label="Los números de 4 cifras alrededor de 100 000 y el intervalo que se redondea a él">
      <T x={240} y={36} size={18} bold>dato: 99 995, con 4 cifras</T>
      <Eje y={160} x={x} marcas={beat >= 2 ? [{ v: 99990, label: "99 990" }, { v: 100000, label: "" }, { v: 100100, label: "100 100" }] : []} />
      {beat >= 2 && [99990, 100000, 100100].map((v) => <Marca key={v} x={x(v)} y={160} color={CAL.f} />)}
      {beat >= 2 && <T x={x(100000)} y={136} size={18} bold color={CAL.f}>100 000</T>}
      {beat >= 3 && <Tramo x0={x(99995)} x1={x(100050)} y={160} />}
      {beat >= 3 && <Marca x={x(100000)} y={160} color={CAL.f} />}
      {beat < 3 && <Marca x={x(99995)} y={160} color={CAL.p} />}
      {beat < 2 && <T x={x(99995)} y={136} size={18} bold color={CAL.p}>99 995</T>}
      {beat >= 4 && <T x={240} y={250} size={19} bold color={CAL.p}>[99 995; 100 050) se guardan como 100 000</T>}
    </Lienzo>
  );
}

export function PuntoMedioFigure({ beat }: { beat: number }) {
  const x = escala(1.3518, 1.3534);
  return (
    <Lienzo label="El intervalo de a a b y el punto medio calculado con 4 cifras">
      <Eje y={170} x={x} marcas={[{ v: 1.352, label: "1,352" }, { v: 1.353, label: "1,353" }]} />
      <path d={`M ${x(1.3524)} 170 H ${x(1.3528)}`} stroke={CAL.f} strokeWidth={9} opacity={0.4} />
      <Marca x={x(1.3524)} y={170} color={CAL.f} />
      <Marca x={x(1.3528)} y={170} color={CAL.f} />
      <T x={x(1.3524)} y={142} size={17} bold color={CAL.f}>a = 1,3524</T>
      <T x={x(1.3528)} y={112} size={17} bold color={CAL.f}>b = 1,3528</T>
      {beat >= 1 && (
        <>
          <path d={`M ${x(1.352)} 224 V 210 M ${x(1.353)} 224 V 210`} stroke={CAL.g} strokeWidth={2} />
          <T x={240} y={270} size={18} bold color={CAL.g}>datos guardados: 1,352 y 1,353</T>
        </>
      )}
      {beat >= 3 && (
        <>
          <Marca x={x(1.353)} y={170} color={CAL.bad} />
          <T x={x(1.353)} y={60} size={19} bold color={CAL.bad}>p = 1,353: fuera</T>
          <path d={`M ${x(1.353)} 70 V 160`} stroke={CAL.bad} strokeWidth={1.6} strokeDasharray="5 4" />
        </>
      )}
    </Lienzo>
  );
}
