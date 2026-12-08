import { Canvas, Fade, Txt } from "@/components/lesson/anim/primitives";
import { MANIM } from "@/components/lesson/anim/palette";
import type { AnimBuild } from "@/components/lesson/anim/types";
import type { SlideAnimParams } from "@/lib/lesson/types";

/**
 * Animación conceptual paso a paso sobre fracciones como proporción de área
 * (piezas desiguales, equivalencia 1/3 + 1/6 = 1/2 y medianas del triángulo).
 */
export function buildFraccionAreas(params?: SlideAnimParams): AnimBuild {
  const preset = Math.round(Number(params?.preset ?? 0));

  if (preset === 1) {
    // Cuadrado en 3 bandas con la central partida en dos: 1/3 + 1/6 = 1/2
    const x0 = 265;
    const y0 = 60;
    const w = 270;
    const h = 270;
    const row = h / 3;
    return {
      label: "Equivalencia de áreas: un tercio más un sexto forman la mitad",
      captions: [
        "La figura tiene **3 bandas horizontales iguales** ($\\frac{1}{3}$ cada una) y la banda central está partida por la mitad.",
        "Si trazamos esa misma división en las otras dos bandas, el cuadrado queda en **6 sextos iguales** ($\\frac{1}{6}$ cada uno).",
        "La mitad de $6$ sextos son **$3$ sextos**: una banda entera ($\\frac{1}{3} = \\frac{2}{6}$) más media banda ($\\frac{1}{6}$) suman **$\\frac{3}{6} = \\frac{1}{2}$**.",
      ],
      beatMs: 4200,
      render: (beat) => (
        <Canvas>
          {/* Relleno de 3/6 = 1/2 en el último paso */}
          <Fade show={beat >= 2}>
            <rect x={x0} y={y0} width={w} height={row} fill={MANIM.green} fillOpacity={0.28} />
            <rect x={x0} y={y0 + row} width={w / 2} height={row} fill={MANIM.green} fillOpacity={0.28} />
          </Fade>

          {/* Contorno y cortes originales */}
          <rect x={x0} y={y0} width={w} height={h} fill="none" stroke={MANIM.ink} strokeWidth={3.5} rx={4} />
          <line x1={x0} y1={y0 + row} x2={x0 + w} y2={y0 + row} stroke={MANIM.ink} strokeWidth={3} />
          <line x1={x0} y1={y0 + 2 * row} x2={x0 + w} y2={y0 + 2 * row} stroke={MANIM.ink} strokeWidth={3} />
          <line x1={x0 + w / 2} y1={y0 + row} x2={x0 + w / 2} y2={y0 + 2 * row} stroke={MANIM.ink} strokeWidth={3} />

          {/* Líneas auxiliares discontinuas para ver los 6 sextos */}
          <Fade show={beat >= 1}>
            <line
              x1={x0 + w / 2}
              y1={y0}
              x2={x0 + w / 2}
              y2={y0 + row}
              stroke={MANIM.orange}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            <line
              x1={x0 + w / 2}
              y1={y0 + 2 * row}
              x2={x0 + w / 2}
              y2={y0 + h}
              stroke={MANIM.orange}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
          </Fade>

          {/* Etiquetas de fracciones */}
          {beat === 0 ? (
            <>
              <Txt x={x0 + w / 2} y={y0 + row / 2 + 8} size={24} color={MANIM.blue}>1/3</Txt>
              <Txt x={x0 + w / 4} y={y0 + row * 1.5 + 8} size={22} color={MANIM.orange}>1/6</Txt>
              <Txt x={x0 + (w * 3) / 4} y={y0 + row * 1.5 + 8} size={22} color={MANIM.orange}>1/6</Txt>
              <Txt x={x0 + w / 2} y={y0 + row * 2.5 + 8} size={24} color={MANIM.blue}>1/3</Txt>
            </>
          ) : (
            <>
              {[0, 1, 2].map((r) =>
                [0, 1].map((c) => (
                  <Txt
                    key={`${r}-${c}`}
                    x={x0 + (c === 0 ? w / 4 : (w * 3) / 4)}
                    y={y0 + r * row + row / 2 + 8}
                    size={22}
                    color={beat >= 2 && (r === 0 || (r === 1 && c === 0)) ? MANIM.green : MANIM.muted}
                  >
                    1/6
                  </Txt>
                )),
              )}
            </>
          )}

          <Fade show={beat >= 2}>
            <Txt x={400} y={376} size={25} color={MANIM.green}>
              1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2
            </Txt>
          </Fade>
        </Canvas>
      ),
    };
  }

  if (preset === 2) {
    // Triángulo equilátero dividido por sus 3 medianas en 6 triángulos iguales
    const A = [400, 46] as const;
    const B = [232, 336] as const;
    const C = [568, 336] as const;
    const G = [400, 239.3] as const;
    const Mab = [316, 191] as const;
    const Mac = [484, 191] as const;
    const Mbc = [400, 336] as const;

    const tris = [
      { pts: `${A[0]},${A[1]} ${Mab[0]},${Mab[1]} ${G[0]},${G[1]}`, cx: 372, cy: 162, shaded: true },
      { pts: `${A[0]},${A[1]} ${Mac[0]},${Mac[1]} ${G[0]},${G[1]}`, cx: 428, cy: 162, shaded: false },
      { pts: `${Mab[0]},${Mab[1]} ${B[0]},${B[1]} ${G[0]},${G[1]}`, cx: 316, cy: 256, shaded: true },
      { pts: `${Mac[0]},${Mac[1]} ${C[0]},${C[1]} ${G[0]},${G[1]}`, cx: 484, cy: 256, shaded: false },
      { pts: `${B[0]},${B[1]} ${Mbc[0]},${Mbc[1]} ${G[0]},${G[1]}`, cx: 348, cy: 306, shaded: true },
      { pts: `${Mbc[0]},${Mbc[1]} ${C[0]},${C[1]} ${G[0]},${G[1]}`, cx: 452, cy: 306, shaded: false },
    ];

    return {
      label: "Las tres medianas dividen un triángulo en 6 partes de igual área",
      captions: [
        "Las **tres medianas** unen cada vértice con el punto medio del lado opuesto y se cruzan en el centro.",
        "Aunque cambien de orientación, los **6 triángulos tienen exactamente la misma área** ($\\frac{1}{6}$ cada uno).",
        "Por eso, colorear **3 triángulos cualesquiera** cubre $\\frac{3}{6} = \\frac{1}{2}$ del triángulo grande.",
      ],
      beatMs: 4200,
      render: (beat) => (
        <Canvas>
          {tris.map((t, idx) => (
            <polygon
              key={idx}
              points={t.pts}
              fill={beat >= 2 && t.shaded ? MANIM.green : MANIM.panel}
              fillOpacity={beat >= 2 && t.shaded ? 0.3 : 0.35}
              stroke={MANIM.ink}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          ))}

          {/* Contorno exterior remarcado */}
          <polygon
            points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
            fill="none"
            stroke={MANIM.ink}
            strokeWidth={4}
            strokeLinejoin="round"
          />

          {/* Resalte de las medianas en el primer paso */}
          <Fade show={beat === 0}>
            <line x1={A[0]} y1={A[1]} x2={Mbc[0]} y2={Mbc[1]} stroke={MANIM.blue} strokeWidth={3.5} />
            <line x1={B[0]} y1={B[1]} x2={Mac[0]} y2={Mac[1]} stroke={MANIM.blue} strokeWidth={3.5} />
            <line x1={C[0]} y1={C[1]} x2={Mab[0]} y2={Mab[1]} stroke={MANIM.blue} strokeWidth={3.5} />
          </Fade>

          <Fade show={beat >= 1}>
            {tris.map((t, idx) => (
              <Txt
                key={idx}
                x={t.cx}
                y={t.cy}
                size={20}
                color={beat >= 2 && t.shaded ? MANIM.green : MANIM.muted}
              >
                1/6
              </Txt>
            ))}
          </Fade>

          <Fade show={beat >= 2}>
            <Txt x={400} y={386} size={25} color={MANIM.green}>
              3 partes de 6 = 3/6 = 1/2
            </Txt>
          </Fade>
        </Canvas>
      ),
    };
  }

  // Preset 0 (por defecto): cuadrado partido en 1/2 arriba y 1/4 + 1/4 abajo
  const x0 = 265;
  const y0 = 60;
  const w = 270;
  const h = 270;
  return {
    label: "Una fracción mide proporción de área, no número de piezas",
    captions: [
      "Aunque hay **3 piezas**, no tienen el mismo tamaño: la superior es el doble de grande que cada una de abajo.",
      "La línea horizontal divide el cuadrado en **dos mitades iguales** ($\\frac{1}{2}$ arriba y $\\frac{1}{2}$ abajo).",
      "Si partimos también la pieza superior por la mitad, vemos que toda la figura son **4 cuartos iguales** ($\\frac{1}{4}$ cada uno).",
      "Por eso tanto la pieza superior como las dos inferiores suman **$\\frac{2}{4} = \\frac{1}{2}$ del área total**.",
    ],
    beatMs: 4000,
    render: (beat) => (
      <Canvas>
        {/* Resalte de la mitad superior en el último paso */}
        <Fade show={beat >= 3}>
          <rect x={x0} y={y0} width={w} height={h / 2} fill={MANIM.green} fillOpacity={0.28} />
        </Fade>

        {/* Contorno y cortes originales */}
        <rect x={x0} y={y0} width={w} height={h} fill="none" stroke={MANIM.ink} strokeWidth={3.5} rx={4} />
        <line
          x1={x0}
          y1={y0 + h / 2}
          x2={x0 + w}
          y2={y0 + h / 2}
          stroke={beat === 1 ? MANIM.orange : MANIM.ink}
          strokeWidth={beat === 1 ? 5 : 3}
        />
        <line x1={x0 + w / 2} y1={y0 + h / 2} x2={x0 + w / 2} y2={y0 + h} stroke={MANIM.ink} strokeWidth={3} />

        {/* Corte auxiliar discontinuo arriba para comparar en cuartos */}
        <Fade show={beat >= 2}>
          <line
            x1={x0 + w / 2}
            y1={y0}
            x2={x0 + w / 2}
            y2={y0 + h / 2}
            stroke={MANIM.orange}
            strokeWidth={3.2}
            strokeDasharray="8 6"
          />
        </Fade>

        {/* Etiquetas progresivas */}
        {beat <= 1 ? (
          <>
            <Txt x={x0 + w / 2} y={y0 + h / 4 + 8} size={26} color={MANIM.blue}>
              {beat === 0 ? "1 pieza grande" : "1/2"}
            </Txt>
            <Txt x={x0 + w / 4} y={y0 + (h * 3) / 4 + 8} size={22} color={MANIM.muted}>
              {beat === 0 ? "pequeña" : "1/4"}
            </Txt>
            <Txt x={x0 + (w * 3) / 4} y={y0 + (h * 3) / 4 + 8} size={22} color={MANIM.muted}>
              {beat === 0 ? "pequeña" : "1/4"}
            </Txt>
          </>
        ) : (
          <>
            <Txt x={x0 + w / 4} y={y0 + h / 4 + 8} size={24} color={beat >= 3 ? MANIM.green : MANIM.orange}>1/4</Txt>
            <Txt x={x0 + (w * 3) / 4} y={y0 + h / 4 + 8} size={24} color={beat >= 3 ? MANIM.green : MANIM.orange}>1/4</Txt>
            <Txt x={x0 + w / 4} y={y0 + (h * 3) / 4 + 8} size={24} color={MANIM.muted}>1/4</Txt>
            <Txt x={x0 + (w * 3) / 4} y={y0 + (h * 3) / 4 + 8} size={24} color={MANIM.muted}>1/4</Txt>
          </>
        )}

        <Fade show={beat >= 3}>
          <Txt x={400} y={376} size={25} color={MANIM.green}>
            1/2 = 2/4 = 1/4 + 1/4
          </Txt>
        </Fade>
      </Canvas>
    ),
  };
}
