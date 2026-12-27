"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 4. Imagen y memoria de vídeo. */

type K = "r" | "b";
const PANT = [[640, 480], [800, 600], [1024, 768]] as const;
const BITS = [8, 16, 24] as const;
/** Memoria de una imagen, en kB de 1024 bytes. */
export const frame = (r: number, b: number) => (PANT[r][0] * PANT[r][1] * BITS[b]) / 8 / 1024;
export function checkFrame({ r, b }: Sel<K>) {
  const m = frame(r, b);
  if (m > 1024) return mal(`La imagen ocupa ${n(m, 0)} kB y solo hay 1024. Baja los puntos o los bits de cada punto.`);
  if (!b) return mal("Con 8 bits solo hay 256 colores: el cielo de la foto sale a franjas. Se piden al menos 60 000.");
  if (!r) return mal("Cabe y tiene colores de sobra, pero los 640 puntos de ancho no llegan a los 800 pedidos.");
  return bien("800 · 600 puntos a 2 bytes cada uno son 960 000 bytes, unos 938 kB. Entra en 1 MB y hay 65 536 colores.");
}

export default crear<K>({
  id: "tec2b-145",
  title: "Imagen y memoria de vídeo",
  hojas: [
    hoja("El color", "Cuántos colores caben en unos bits", "Cada bit que añades duplica los colores.", [
      ["Una imagen es una cuadrícula de puntos, los **píxeles**. El color de cada uno se guarda con unos cuantos bits. Con **n bits** hay **2ⁿ colores**."],
      ["Con un byte se llega a 256. Con 16 bits, a 65 536. Con 24, a más de 16 millones.", "=2^8 = 256 \\qquad 2^{16} = 65\\,536"],
    ], [
      ["La imagen, punto a punto", <>{Array.from({ length: 48 }, (_, k) => { const [c, r] = [k % 8, Math.floor(k / 8)]; const sol = (c - 5.5) ** 2 + (r - 1.5) ** 2 < 2; return <R key={k} x={88 + c * 38} y={40 + r * 38} w={38} h={38} f={sol ? TPAL.accentSoft : r > 3 ? TPAL.okSoft : TPAL.blueprintSoft} s={sol ? TPAL.accent : TPAL.steelMid} sw={1.4} />; })}<T x={240} y={300} size={22} bold>cada cuadro es un píxel</T></>],
      ["Bits por píxel y colores", <Tabla key="t" x={80} y={50} cols={["bits", "colores"]} widths={[110, 210]} rowH={46} size={24} rows={[["1", "2"], ["8", "256"], ["16", "65 536"], ["24", "16 777 216"]]} />],
    ]),
    hoja("La cuenta", "Puntos por bytes", "Ancho, alto y lo que ocupa cada punto.", [
      ["La memoria de una imagen es el **número de puntos** por los **bytes de cada uno**:", "=M = ancho \\cdot alto \\cdot \\frac{bits}{8}"],
      ["Una pantalla de **1024 × 768** con 32 bits por punto necesita:", "=1024 \\cdot 768 \\cdot 4 = 3\\,145\\,728 \\; \\mathrm{bytes}", "Son 3072 kB, es decir, **3 MB**. Aquí, 1 kB son 1024 bytes."],
    ], [
      ["Medidas de la pantalla", <><R x={120} y={50} w={256} h={192} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={4} rx={6} /><Cota x1={120} y1={262} x2={376} y2={262} text="1024 puntos" tx={248} ty={292} size={21} /><T x={74} y={152} size={21} bold>768</T><P d="M104,50 V242 M98,50 H110 M98,242 H110" w={2} /></>],
      ["Lo que ocupa según el color", <Barras key="b" x={130} y={70} w={210} max={3072} h={34} gap={68} size={22} rows={[["8 bits", 768, "768 kB", TPAL.ok], ["16 bits", 1536, "1536 kB", TPAL.blueprint], ["32 bits", 3072, "3072 kB", TPAL.accent]]} />],
    ]),
    hoja("Memoria propia", "Por qué la imagen va aparte", "Una pantalla se vuelve a dibujar muchas veces por segundo.", [
      ["Un texto ocupa muy poco: **un byte por letra**. Una imagen de la misma página ocupa cientos de veces más."],
      ["Además, la imagen se **renueva** sin parar, unas 60 veces por segundo. Por eso las tarjetas gráficas llevan **su propia memoria** y un **procesador** dedicado a dibujar."],
    ], [
      ["Una página: como texto y como imagen", <Barras key="b" x={130} y={100} w={210} max={768} h={36} gap={76} size={22} rows={[["texto", 2, "2 kB", TPAL.ok], ["imagen", 768, "768 kB", TPAL.accent]]} />],
      ["Datos por segundo a 60 imágenes", <Tabla key="t" x={60} y={80} cols={["pantalla de 3 MB", "datos"]} widths={[200, 160]} rowH={52} size={24} rows={[["1 imagen", "3 MB"], ["60 imágenes", "180 MB"]]} />],
    ]),
  ],
  eyebrow: "Ajusta la pantalla",
  reto: "El marco de fotos",
  say: "Calcula la memoria antes de probar.",
  pista: "1 MB son 1024 kB, y 16 bits son 2 bytes.",
  lead: "Un marco digital tiene 1 MB de memoria de vídeo. La foto debe verse con al menos 800 puntos de ancho y 60 000 colores.",
  hint: "Elige los puntos de la pantalla y los bits de cada punto.",
  action: "Mostrar la foto",
  inicial: { r: 2, b: 2 },
  filas: [["r", "Puntos de la pantalla", "puntos", ["640×480", "800×600", "1024×768"]], ["b", "Bits por punto", "bits", ["8", "16", "24"]]],
  caption: "Marco de fotos",
  panel: "La foto",
  pruebas: ({ r, b }) => [["Ocupa ≤ 1024", `${n(frame(r, b), 0)} kB`, frame(r, b) <= 1024], ["Ancho ≥ 800", String(PANT[r][0]), r > 0], ["Colores", ["256", "65 536", "16 777 216"][b], b > 0]],
  parado: "Apagado",
  estado: (_, ok) => (ok ? "Se ve entera y nítida" : "No sirve así"),
  placa: ["Foto lista", "Revisa"],
  check: checkFrame,
  dibujo: ({ r, b }, { tested }) => {
    const m = frame(r, b);
    const lleno = Math.min(1, m / 1024) * 196;
    const cols = [6, 8, 11][r];
    const w = 180 / cols;
    const filas = Math.floor(120 / w);
    return (
      <>
        <R x={20} y={34} w={204} h={146} f="#ffffff" s={TPAL.steelDark} sw={5} rx={6} />
        {tested && m <= 1024
          ? Array.from({ length: cols * filas }, (_, k) => { const [c, f] = [k % cols, Math.floor(k / cols)]; const sol = (c / cols - 0.7) ** 2 + (f / filas - 0.3) ** 2 < 0.03; return <R key={k} x={32 + c * w} y={47 + f * w} w={w} h={w} f={sol ? TPAL.accentSoft : f / filas > 0.6 ? TPAL.okSoft : TPAL.blueprintSoft} s={sol ? TPAL.accent : TPAL.steelMid} sw={1} />; })
          : <T x={122} y={114} size={22} bold color={tested ? TPAL.warn : TPAL.muted}>{tested ? "no cabe" : "sin imagen"}</T>}
        <T x={24} y={212} size={18} bold anchor="start">memoria de vídeo</T>
        <R x={24} y={222} w={196} h={28} f="#ffffff" s={TPAL.steelStroke} rx={4} />
        {tested && <R x={24} y={222} w={lleno} h={28} f={m > 1024 ? TPAL.warnSoft : TPAL.okSoft} s={m > 1024 ? TPAL.warn : TPAL.ok} rx={4} />}
        <T x={122} y={270} size={16} color={TPAL.muted}>1024 kB</T>
      </>
    );
  },
});
