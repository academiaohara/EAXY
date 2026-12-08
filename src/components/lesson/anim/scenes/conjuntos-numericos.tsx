import { Canvas, Fade, Txt } from "@/components/lesson/anim/primitives";
import { MANIM } from "@/components/lesson/anim/palette";
import type { AnimBuild } from "@/components/lesson/anim/types";

/** Los conjuntos numéricos anidados: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, con los irracionales completando ℝ. */
export function buildConjuntosNumericos(): AnimBuild {
  return {
    label: "Conjuntos numéricos: naturales dentro de enteros, dentro de racionales; racionales e irracionales forman los reales",
    captions: [
      "Los **naturales** $\\mathbb{N}$: $0, 4, 24, \\sqrt{121} = 11$…",
      "Con los negativos, los **enteros** $\\mathbb{Z}$. Todo natural es entero: $\\mathbb{N} \\subset \\mathbb{Z}$.",
      "Con las fracciones, los **racionales** $\\mathbb{Q}$ (decimales exactos o periódicos). $\\mathbb{Z} \\subset \\mathbb{Q}$.",
      "Fuera de $\\mathbb{Q}$ quedan los **irracionales**: $\\sqrt{2}$, $\\pi$, $\\Phi$… decimales infinitos sin periodo.",
      "Racionales e irracionales juntos forman los **números reales** $\\mathbb{R}$: llenan toda la recta.",
    ],
    beatMs: 4000,
    render: (beat) => (
      <Canvas>
        <Fade show={beat >= 4}>
          <rect x={24} y={16} width={752} height={388} rx={28} fill={MANIM.purple} fillOpacity={0.08} stroke={MANIM.purple} strokeWidth={3} />
          <Txt x={56} y={56} size={28} color={MANIM.purple} anchor="start">ℝ  reales</Txt>
        </Fade>
        <Fade show={beat >= 2}>
          <ellipse cx={292} cy={224} rx={246} ry={162} fill={MANIM.green} fillOpacity={0.1} stroke={MANIM.green} strokeWidth={3} />
          <Txt x={292} y={96} size={25} color={MANIM.green}>ℚ  racionales</Txt>
          <Txt x={292} y={365} size={21} color={MANIM.green}>0,3 ;   1/3 ;   −1/2</Txt>
        </Fade>
        <Fade show={beat >= 1}>
          <ellipse cx={292} cy={224} rx={174} ry={108} fill={MANIM.orange} fillOpacity={0.1} stroke={MANIM.orange} strokeWidth={3} />
          <Txt x={292} y={146} size={24} color={MANIM.orange}>ℤ  enteros</Txt>
          <Txt x={292} y={309} size={21} color={MANIM.orange}>−5,   −11,   −3</Txt>
        </Fade>
        <ellipse cx={292} cy={220} rx={102} ry={54} fill={MANIM.blue} fillOpacity={0.16} stroke={MANIM.blue} strokeWidth={3} />
        <Txt x={292} y={206} size={23} color={MANIM.blue}>ℕ  naturales</Txt>
        <Txt x={292} y={244} size={20} color={MANIM.blue}>0,  4,  24,  11</Txt>
        <Fade show={beat >= 3} dx={20}>
          <rect x={564} y={108} width={186} height={224} rx={20} fill={MANIM.red} fillOpacity={0.12} stroke={MANIM.red} strokeWidth={3} />
          <Txt x={657} y={150} size={24} color={MANIM.red}>irracionales</Txt>
          <Txt x={657} y={204} size={28} color={MANIM.ink}>√2</Txt>
          <Txt x={657} y={248} size={28} color={MANIM.ink}>π</Txt>
          <Txt x={657} y={292} size={28} color={MANIM.ink}>Φ</Txt>
        </Fade>
      </Canvas>
    ),
  };
}
