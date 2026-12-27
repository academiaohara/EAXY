"use client";

import { Lienzo, T } from "../../uni-myt/dibujo";
import { Capas, OYE, polar, type CargaCara } from "../../uni-oye/capas";
import { Condensador, Hilo, Nodo } from "../../uni-oye/circuito";
import { CotaV, Placas } from "../../uni-oye/tema2-piezas";

type P = { beat: number };
const cara = (r: number, signo: 1 | -1 | 0, texto: string | undefined, ang = 0, lado?: "dentro" | "fuera", n?: number): CargaCara => ({ r, signo, texto, ang, lado, n });

function Punto({ x, y, nombre }: { x: number; y: number; nombre: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={5} fill="#7c3aed" />
      <T x={x + 13} y={y - 6} size={18} bold>{nombre}</T>
    </g>
  );
}

export function HuecoFig({ beat }: P) {
  return (
    <Lienzo label="Corteza conductora con una carga puntual en el centro del hueco">
      <Capas cx={200} cy={160} escala={55} capas={[{ de: 1, a: 2, tipo: "conductor" }]} centro={1}
        radios={[{ r: 1, texto: "10 cm", ang: 180 }, { r: 2, texto: "20 cm", ang: 135 }]}
        cargas={beat >= 1 ? [cara(1, -1, "−4 nC", 45, "fuera", 8), ...(beat >= 2 ? [cara(2, 1, "+3 nC", 0, undefined, 10)] : [])] : []}
        gauss={beat === 3 ? { r: 1.5 } : undefined} />
      <T x={204} y={146} size={17} color={OYE.mas} bold>+4 nC</T>
      <T x={420} y={46} size={17} bold>Q = −1 nC</T>
      {beat >= 4 && <Punto x={360} y={160} nombre="30 cm" />}
    </Lienzo>
  );
}

export function CarcasaFig({ beat }: P) {
  const bola = beat >= 2;
  const q = beat >= 5;
  const pila = beat >= 7;
  return (
    <Lienzo label="Carcasa conductora con una bola concéntrica">
      <Capas cx={190} cy={150} escala={40} capas={[{ de: 2, a: 3, tipo: "conductor" }, ...(bola ? [{ a: 1, tipo: "conductor" as const }] : [])]}
        radios={[...(bola ? [{ r: 1, texto: "10", ang: 215 }] : []), { r: 2, texto: "20 cm", ang: 160 }, { r: 3, texto: "30 cm", ang: 125 }]}
        cargas={[
          ...(q ? [cara(1, 1, "+1 nC", 0, undefined, 5), cara(2, -1, "−1 nC", -60, "fuera", 8)] : []),
          ...(beat >= 1 ? [cara(3, 1, pila ? "+2 nC" : q ? "+4 nC" : bola ? "Q + q" : "+3 nC", 45, undefined, 14)] : []),
        ]}
        conexiones={pila ? [{ r: 3, ang: 0, tipo: "pila", texto: "60 V", positivo: true }] : []} />
      <T x={396} y={36} size={17} bold>{bola ? "bola: q" : "carcasa: +3 nC"}</T>
      {bola && !pila && <T x={396} y={62} size={17} bold>V bola: 165 V</T>}
    </Lienzo>
  );
}

export function CortezaFig({ beat }: P) {
  const unidos = beat === 5;
  const tierra = beat >= 6;
  const libre = beat >= 7;
  const sinA = unidos;
  return (
    <Lienzo label="Esfera conductora A dentro de la corteza conductora B">
      <Capas cx={200} cy={150} escala={42} capas={[{ a: 1, tipo: "conductor" }, { de: 2, a: 3, tipo: "conductor" }]}
        radios={[{ r: 1, texto: "R", ang: 210 }, { r: 2, texto: "2R", ang: 160 }, { r: 3, texto: "3R", ang: 125 }]}
        hilos={unidos ? [{ de: 1, a: 2, ang: 90 }] : []}
        conexiones={tierra ? [{ r: 1, ang: -90, tipo: "tierra", hasta: 134 }] : []}
        cargas={beat < 1 ? [] : [
          cara(1, sinA || (tierra && !libre) ? 0 : 1, sinA ? undefined : libre ? "4Q/5" : tierra ? "q" : "+Q", 0, undefined, 5),
          cara(2, sinA || (tierra && !libre) ? 0 : -1, sinA ? undefined : libre ? "−4Q/5" : tierra ? "−q" : "−Q", 45, "fuera", 8),
          cara(3, -1, sinA ? "−2Q" : libre ? "−6Q/5" : tierra ? "q − 2Q" : "−2Q", 0, undefined, 14),
        ]} />
      <T x={418} y={46} size={17} bold>A: +Q</T>
      <T x={418} y={72} size={17} bold>B: −3Q</T>
    </Lienzo>
  );
}

export function TresCapasFig({ beat }: P) {
  const tierra = beat >= 5;
  const nuevas = beat >= 6;
  return (
    <Lienzo label="Esfera conductora dentro de dos cortezas conductoras">
      <Capas cx={180} cy={152} escala={44} capas={[{ a: 1, tipo: "conductor" }, { de: 1.5, a: 2, tipo: "conductor" }, { de: 2.5, a: 3, tipo: "conductor" }]}
        conexiones={tierra ? [{ r: 2, ang: -90, tipo: "tierra", hasta: 136 }] : [{ r: 3, ang: 0, tipo: "pila", texto: "180 V", positivo: true }]}
        cargas={[
          cara(1, 1, "+3", 90, undefined, 5),
          ...(beat >= 2 ? [cara(1.5, -1, "−3", 150, "fuera", 6), cara(2, nuevas ? -1 : tierra ? 0 : 1, nuevas ? "−2,31" : tierra ? "x" : "+3", 30, undefined, 10), cara(2.5, nuevas ? 1 : tierra ? 0 : -1, nuevas ? "+2,31" : tierra ? "−x" : "−3", 210, "fuera", 10)] : []),
          ...(beat >= 1 ? [cara(3, tierra && !nuevas ? 0 : 1, nuevas ? "+0,69" : tierra ? "3 + x" : "+6", 60, undefined, 14)] : []),
        ]} />
      <T x={416} y={36} size={16} bold>radios en cm:</T>
      <T x={416} y={60} size={16}>10; 15 y 20;</T>
      <T x={416} y={82} size={16}>25 y 30</T>
      <T x={416} y={292} size={16} bold>cargas en nC</T>
    </Lienzo>
  );
}

export function PilaFig({ beat }: P) {
  const s = 31;
  const [ax, ay] = polar(200, 155, 1.5 * s, 0);
  const [bx, by] = polar(200, 155, 2.5 * s, 180);
  const [cx, cy] = polar(200, 155, 4.5 * s, 145);
  return (
    <Lienzo label="Capa aislante cargada dentro de una corteza conductora unida a una pila">
      <Capas cx={200} cy={155} escala={s} capas={[{ de: 1, a: 2, tipo: "aislante" }, { de: 3, a: 4, tipo: "conductor" }]}
        radios={[{ r: 1, texto: "R", ang: 245 }, { r: 2, texto: "2R", ang: 290 }, { r: 3, texto: "3R", ang: 40 }, { r: 4, texto: "4R", ang: 215 }]}
        conexiones={[{ r: 3, ang: -10, tipo: "pila", texto: "ε", positivo: true }]}
        cargas={[...(beat >= 1 ? [cara(3, -1, "−Q", 115, "fuera", 14)] : []), ...(beat >= 2 ? [cara(4, 1, "4Rε/K", 20, undefined, 18)] : [])]} />
      <Punto x={ax} y={ay} nombre="A" />
      <Punto x={bx} y={by} nombre="B" />
      <Punto x={cx} y={cy} nombre="C" />
      <T x={420} y={40} size={17} bold>aislante: Q</T>
    </Lienzo>
  );
}

export function DosPilasFig({ beat }: P) {
  if (beat >= 7)
    return (
      <Lienzo label="Las dos esferas unidas lejos de la capa">
        <Hilo puntos={[[190, 140], [356, 140]]} />
        <circle cx={130} cy={140} r={60} fill={OYE.metal} stroke={OYE.metalBorde} strokeWidth={2} />
        <circle cx={386} cy={140} r={30} fill={OYE.metal} stroke={OYE.metalBorde} strokeWidth={2} />
        <T x={130} y={146} size={17} bold>1 m</T>
        <T x={386} y={146} size={15} bold>0,5 m</T>
        {beat >= 8 && <T x={130} y={244} size={19} bold>200/(3k)</T>}
        {beat >= 8 && <T x={386} y={244} size={19} bold>100/(3k)</T>}
        <T x={240} y={296} size={18} color={OYE.E} bold>mismo potencial</T>
      </Lienzo>
    );
  const tierra = beat >= 3;
  const despues = beat >= 5;
  return (
    <Lienzo label="Esfera y capa conectadas a pilas o a tierra">
      <Capas cx={240} cy={140} escala={29} capas={[{ a: 1, tipo: "conductor" }, { de: 2, a: 4, tipo: "conductor" }]}
        radios={[{ r: 2, texto: "2 m", ang: -30 }, { r: 4, texto: "4 m", ang: 130 }]}
        conexiones={tierra ? [{ r: 1, ang: 180, tipo: "tierra", hasta: 140 }]
          : [{ r: 1, ang: 180, tipo: "pila", texto: "150 V", positivo: false, hasta: 140 }, { r: 4, ang: 0, tipo: "pila", texto: "100 V", positivo: false }]}
        cargas={beat < 1 ? [] : [
          ...(beat >= 2 ? [cara(1, despues ? 1 : tierra ? 0 : -1, despues ? "+100/k" : tierra ? "q₁" : "−100/k", 90, undefined, 5), cara(2, despues ? -1 : tierra ? 0 : 1, despues ? "−100/k" : tierra ? "−q₁" : "+100/k", -90, "fuera", 8)] : []),
          cara(4, tierra && !despues ? 0 : -1, despues ? "−200/k" : tierra ? "q₃" : "−400/k", -45, undefined, 16),
        ]} />
      <T x={392} y={30} size={17} bold>radio esfera: 1 m</T>
    </Lienzo>
  );
}

export function LejanasFig({ beat }: P) {
  return (
    <Lienzo label="Dos esferas conductoras muy alejadas unidas con un cable">
      <Hilo puntos={[[170, 140], [330, 140]]} />
      <circle cx={380} cy={140} r={70} fill={OYE.metal} stroke={OYE.metalBorde} strokeWidth={2} />
      <circle cx={130} cy={140} r={40} fill={OYE.metal} stroke={OYE.metalBorde} strokeWidth={2} />
      <T x={130} y={146} size={17} bold>6 cm</T>
      <T x={380} y={146} size={17} bold>15 cm</T>
      <T x={380} y={48} size={18} color={OYE.E} bold>E = 560 V/m</T>
      {beat >= 2 && <T x={380} y={250} size={19} bold>1,4 nC</T>}
      {beat >= 4 && <T x={130} y={250} size={19} bold>0,56 nC</T>}
    </Lienzo>
  );
}

export function SerieFig({ beat }: P) {
  const paralelo = beat >= 4;
  return (
    <Lienzo label={paralelo ? "Los dos condensadores en paralelo" : "Los dos condensadores en serie con la batería"}>
      {paralelo ? (
        <g>
          <Hilo puntos={[[130, 116], [130, 70], [350, 70], [350, 116]]} />
          <Hilo puntos={[[130, 164], [130, 210], [350, 210], [350, 164]]} />
          <Condensador x={130} y={140} vertical texto="C_1" />
          <Condensador x={350} y={140} vertical texto="C_2" />
          <T x={240} y={262} size={19} bold>armaduras del mismo signo unidas</T>
          {beat >= 5 && <T x={240} y={296} size={19} color={OYE.E} bold>V = 200 V</T>}
        </g>
      ) : (
        <g>
          <Hilo puntos={[[96, 90], [156, 90]]} />
          <Condensador x={180} y={90} texto="C_1" />
          <Hilo puntos={[[204, 90], [276, 90]]} />
          <Condensador x={300} y={90} texto="C_2 = 2C_1" />
          <Hilo puntos={[[324, 90], [384, 90]]} />
          <Nodo x={96} y={90} /><Nodo x={384} y={90} />
          <T x={240} y={180} size={19} bold>entre los extremos: 450 V</T>
          {beat >= 3 && <T x={240} y={232} size={19} color={OYE.E} bold>cada uno: Q = 300 µC</T>}
        </g>
      )}
    </Lienzo>
  );
}

export function CoaxialFig({ beat }: P) {
  return (
    <Lienzo label="Corte de un cable coaxial">
      <Capas cx={190} cy={150} escala={40} capas={[{ a: 1, tipo: "conductor" }, { de: 2.75, a: 3, tipo: "conductor" }]}
        cargas={beat >= 2 ? [cara(1, 1, undefined, 0, undefined, 6), cara(2.75, -1, undefined, 0, "fuera", 16)] : []}
        flechas={beat >= 1 ? [{ r: 1.9, sentido: 1, n: 8, largo: 30 }] : []}
        conexiones={[{ r: 3, ang: 0, tipo: "tierra" }]} />
      <T x={190} y={145} size={15} bold>8000 V</T>
      <T x={412} y={40} size={16} bold>diámetros:</T>
      <T x={412} y={64} size={16}>0,5 y 1,5 cm</T>
    </Lienzo>
  );
}

export function MitadFig({ beat }: P) {
  const dentro = beat >= 1;
  return (
    <Lienzo label="Condensador con dieléctrico en la mitad de la separación">
      <Placas x={90} y={90} w={260} h={140} franjas={[
        { f: 0.5, tipo: "aire", campo: 1 },
        { f: 0.5, tipo: dentro ? "diel" : "aire", campo: dentro ? 0.4 : 1, texto: dentro ? "ε_r" : undefined },
      ]} />
      <CotaV x={382} y0={90} y1={160} texto="d/2" />
      <CotaV x={382} y0={160} y1={230} texto="d/2" />
      <T x={220} y={40} size={18} bold>sin batería: Q fija</T>
      <T x={220} y={294} size={18} color={OYE.E} bold>{beat >= 2 ? "U pasa a 2U_0/3" : "área S; separación d"}</T>
    </Lienzo>
  );
}

const DOS = (metal: boolean) => [
  metal ? { f: 1 / 3, tipo: "metal" as const, texto: "metal" } : { f: 1 / 3, tipo: "diel" as const, texto: "ε = 3" },
  { f: 2 / 3, tipo: "diel" as const, tinte: "#a5f3fc", texto: "ε = 6" },
];

export function CircularFig({ beat }: P) {
  const paralelo = beat >= 2 && beat < 6;
  const chapa = beat >= 7;
  return (
    <Lienzo label="Condensador con dos dieléctricos en capas">
      {paralelo ? (
        <g>
          <Placas x={40} y={100} w={160} h={120} signos={false} franjas={DOS(false)} />
          <Placas x={280} y={100} w={160} h={120} signos={false} franjas={[{ f: 1, tipo: "diel", tinte: "#fecaca", texto: "ε = 9" }]} />
          <Hilo puntos={[[120, 89], [120, 56], [360, 56], [360, 89]]} />
          <Hilo puntos={[[120, 231], [120, 264], [360, 264], [360, 231]]} />
          {beat >= 4 && <T x={240} y={40} size={19} color={OYE.E} bold>V = 200/3 V</T>}
          {beat >= 5 && <T x={240} y={300} size={18} bold>reparto de carga</T>}
        </g>
      ) : (
        <g>
          <Placas x={90} y={80} w={260} h={150} franjas={DOS(chapa)} />
          <CotaV x={382} y0={80} y1={130} texto="d/3" />
          <CotaV x={382} y0={130} y1={230} texto="2d/3" />
          <T x={220} y={296} size={18} bold>{beat >= 6 ? "cargado a 400 V y suelto" : "cargado con 200 V"}</T>
          {beat >= 8 && <T x={220} y={36} size={19} color={OYE.E} bold>V = 200 V</T>}
        </g>
      )}
    </Lienzo>
  );
}

export function TresDielFig({ beat }: P) {
  const metal = beat >= 4;
  const suelto = beat >= 7;
  const campo = (e: number) => (beat >= 3 ? (metal && !suelto ? 2.8 : 2) / e : 0);
  return (
    <Lienzo label="Condensador con tres dieléctricos en serie">
      <Placas x={90} y={80} w={260} h={150} franjas={[
        { f: 1 / 3, tipo: "diel", campo: campo(2), texto: "ε = 2" },
        metal ? { f: 1 / 3, tipo: "metal", texto: "Al" } : { f: 1 / 3, tipo: "diel", tinte: "#a5f3fc", campo: campo(4), texto: "ε = 4" },
        { f: 1 / 3, tipo: "diel", tinte: "#fecaca", campo: campo(6), texto: "ε = 6" },
      ]} />
      <CotaV x={382} y0={80} y1={130} texto="1 mm" />
      <T x={220} y={36} size={18} bold>S = 100 cm²</T>
      <T x={220} y={296} size={18} color={OYE.E} bold>{suelto ? "sin batería: misma Q que al principio" : "con la batería de 12 V"}</T>
    </Lienzo>
  );
}
