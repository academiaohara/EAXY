import { MANIM } from "@/components/lesson/anim/palette";
import type { AnimBuild } from "@/components/lesson/anim/types";
import { Balanza, type Plato } from "@/components/lesson/anim/scenes/balanza-dibujo";

const GRUPOS = [MANIM.blue, MANIM.green, MANIM.orange, MANIM.purple, MANIM.red];

type Fotograma = { izq: Plato; der: Plato; arriba: string; color?: string; caption: string };

function escena(label: string, x: number, fotos: Fotograma[], beatMs?: number): AnimBuild {
  const huecos = {
    izq: {
      cajas: Math.max(...fotos.map((f) => f.izq.cajas)),
      bolas: Math.max(...fotos.map((f) => f.izq.bolas)),
      globos: Math.max(...fotos.map((f) => f.izq.globos ?? 0)),
      trozos: Math.max(...fotos.map((f) => f.izq.trozos ?? 0)),
    },
    der: {
      cajas: Math.max(...fotos.map((f) => f.der.cajas)),
      bolas: Math.max(...fotos.map((f) => f.der.bolas)),
      globos: Math.max(...fotos.map((f) => f.der.globos ?? 0)),
      trozos: Math.max(...fotos.map((f) => f.der.trozos ?? 0)),
    },
  };
  return {
    label,
    beatMs: beatMs ?? 5600,
    captions: fotos.map((f) => f.caption),
    render: (beat) => {
      const f = fotos[Math.min(beat, fotos.length - 1)]!;
      return <Balanza izq={f.izq} der={f.der} x={x} huecos={huecos} arriba={f.arriba} arribaColor={f.color} />;
    },
  };
}

/** Una igualdad es una balanza en equilibrio: si cambias un solo plato se inclina; si haces lo mismo en los dos, no. */
export function buildBalanzaIgualdad(): AnimBuild {
  return escena("Balanza: una igualdad se mantiene si se hace lo mismo en los dos platos", 1, [
    {
      izq: { cajas: 0, bolas: 5 },
      der: { cajas: 0, bolas: 5 },
      arriba: "5 = 5",
      caption: "Una **igualdad** es una balanza en equilibrio: lo que hay en un plato pesa lo mismo que lo del otro.",
    },
    {
      izq: { cajas: 0, bolas: 7 },
      der: { cajas: 0, bolas: 5 },
      arriba: "5 + 2 ≠ 5",
      color: MANIM.red,
      caption: "Si añades $2$ solo en un plato, la balanza **se inclina**: ya no es una igualdad.",
    },
    {
      izq: { cajas: 0, bolas: 7 },
      der: { cajas: 0, bolas: 7 },
      arriba: "5 + 2 = 5 + 2",
      color: MANIM.green,
      caption: "Si añades lo mismo en el otro plato, **vuelve al equilibrio**. Esta es la única regla para resolver ecuaciones.",
    },
    {
      izq: { cajas: 0, bolas: 4 },
      der: { cajas: 0, bolas: 4 },
      arriba: "7 − 3 = 7 − 3",
      color: MANIM.green,
      caption: "Igual al quitar: si quitas $3$ **de los dos platos**, sigue equilibrada.",
    },
  ]);
}

/** La solución es el peso de la caja que deja la balanza equilibrada: se prueban valores y se ve cómo se inclina. */
export function buildBalanzaProbar(): AnimBuild {
  const izq: Plato = { cajas: 1, bolas: 3 };
  const der: Plato = { cajas: 0, bolas: 7 };
  // La balanza se inclina según el valor que se prueba, así que cada fotograma es una escena con su propio `x`.
  const prueba = (x: number, caption: string, arriba: string, color?: string) => ({ x, caption, arriba, color });
  const fotos = [
    prueba(0, "En la balanza hay una caja **x** de peso desconocido y $3$ bolitas, frente a $7$ bolitas. Es la ecuación $x + 3 = 7$.", "x + 3 = 7"),
    prueba(2, "¿Y si la caja pesa $2$? El plato izquierdo pesa $2 + 3 = 5$, menos que $7$: **sube**. $2$ no es solución.", "x = 2 → 5 ≠ 7", MANIM.red),
    prueba(6, "¿Y si pesa $6$? Ahora pesa $6 + 3 = 9$, más que $7$: **baja**. Tampoco.", "x = 6 → 9 ≠ 7", MANIM.red),
    prueba(4, "Con $4$: $4 + 3 = 7$. **Equilibrio**. La **solución** es el valor que deja la balanza equilibrada: $x = 4$.", "x = 4 → 7 = 7", MANIM.green),
  ];
  return {
    label: "Balanza x + 3 = 7: se prueba x = 2, x = 6 y x = 4; solo con 4 queda equilibrada",
    beatMs: 5600,
    captions: fotos.map((f) => f.caption),
    render: (beat) => {
      const f = fotos[Math.min(beat, fotos.length - 1)]!;
      // En el primer fotograma la caja aún no tiene peso conocido: se dibuja equilibrada.
      const x = beat === 0 ? 4 : f.x;
      return (
        <Balanza
          izq={izq}
          der={der}
          x={x}
          huecos={{ izq: { cajas: 1, bolas: 3 }, der: { cajas: 0, bolas: 7 } }}
          arriba={f.arriba}
          arribaColor={f.color}
          pie={beat === 0 ? undefined : `la caja pesa ${f.x}`}
        />
      );
    },
  };
}

/**
 * Resolver con la balanza, deshaciendo lo que acompaña a la x:
 * - `op: "+"`: `x + b = c` → quitar `b` de un plato (se inclina) y del otro (equilibrio).
 * - `op: "-"`: `x − b = c` → los `b` globos tiran hacia arriba; se añaden `b` bolitas a los dos platos y cada globo se anula con una.
 * - `op: "*"`: `a·x = c` → se reparten las bolitas en `a` grupos; una caja equilibra a un grupo.
 * - `op: "/"`: `x / a = c` → un trozo de caja; se pone `a` veces lo mismo en cada plato.
 */
export function buildBalanzaResolver(params: { op?: "+" | "-" | "*" | "/"; a?: number; b?: number; c?: number }): AnimBuild {
  const op = params.op ?? "+";
  if (op === "-") {
    const b = params.b ?? 2;
    const c = params.c ?? 6;
    const v = c + b;
    return escena(`Balanza x − ${b} = ${c}: se añaden ${b} bolitas a los dos platos y x = ${v}`, v, [
      {
        izq: { cajas: 1, bolas: 0, globos: b },
        der: { cajas: 0, bolas: c },
        arriba: `x − ${b} = ${c}`,
        caption: `Restar se ve como **globos**: cada uno tira hacia arriba con fuerza $1$. La caja con ${b} globos pesa lo mismo que $${c}$ bolitas.`,
      },
      {
        izq: { cajas: 1, bolas: b, globos: b },
        der: { cajas: 0, bolas: c + b },
        arriba: `x − ${b} + ${b} = ${c} + ${b}`,
        caption: `Para anular los globos se añaden $${b}$ bolitas, **en los dos platos** para no desequilibrar.`,
      },
      {
        izq: { cajas: 1, bolas: 0, globos: 0 },
        der: { cajas: 0, bolas: c + b },
        arriba: `x = ${c} + ${b}`,
        caption: "Cada globo y su bolita se anulan: en el plato izquierdo queda la caja sola. **Lo que resta pasa sumando.**",
      },
      {
        izq: { cajas: 1, bolas: 0 },
        der: { cajas: 0, bolas: v },
        arriba: `x = ${v}`,
        color: MANIM.green,
        caption: `La caja pesa $${v}$. Comprobación: $${v} - ${b} = ${c}$.`,
      },
    ]);
  }
  if (op === "*") {
    const a = Math.max(2, params.a ?? 3);
    const c = params.c ?? 12;
    const v = Math.round(c / a);
    const porGrupo = (i: number) => GRUPOS[Math.floor(i / v) % GRUPOS.length]!;
    return escena(`Balanza ${a}x = ${c}: se reparten las bolitas en ${a} grupos y x = ${v}`, v, [
      {
        izq: { cajas: a, bolas: 0 },
        der: { cajas: 0, bolas: c },
        arriba: `${a}x = ${c}`,
        caption: `$${a}$ cajas iguales pesan lo mismo que $${c}$ bolitas.`,
      },
      {
        izq: { cajas: a, bolas: 0, colorCaja: (i) => GRUPOS[i % GRUPOS.length]! },
        der: { cajas: 0, bolas: c, colorBola: porGrupo },
        arriba: `${a}x = ${c}`,
        caption: `Como las cajas son iguales, se reparten las bolitas en **${a} grupos iguales**: uno por caja.`,
      },
      {
        izq: { cajas: 1, bolas: 0, colorCaja: () => GRUPOS[0]! },
        der: { cajas: 0, bolas: v, colorBola: porGrupo },
        arriba: `x = ${c} : ${a}`,
        caption: `Se quita a la vez una caja y su grupo, hasta dejar **una** caja. Sigue equilibrada. **Lo que multiplica pasa dividiendo.**`,
      },
      {
        izq: { cajas: 1, bolas: 0 },
        der: { cajas: 0, bolas: v },
        arriba: `x = ${v}`,
        color: MANIM.green,
        caption: `Una caja pesa $${v}$. Comprobación: $${a} \\cdot ${v} = ${c}$.`,
      },
    ]);
  }
  if (op === "/") {
    const a = Math.max(2, params.a ?? 3);
    const c = params.c ?? 5;
    const v = a * c;
    return escena(`Balanza x/${a} = ${c}: se pone ${a} veces lo mismo en cada plato y x = ${v}`, v, [
      {
        izq: { cajas: 0, bolas: 0, trozos: 1, trozoDe: a },
        der: { cajas: 0, bolas: c },
        arriba: `x : ${a} = ${c}`,
        caption: `En el plato hay **un trozo** de caja: la caja partida en $${a}$. Ese trozo pesa $${c}$.`,
      },
      {
        izq: { cajas: 0, bolas: 0, trozos: a, trozoDe: a },
        der: { cajas: 0, bolas: v },
        arriba: `${a} · (x : ${a}) = ${a} · ${c}`,
        caption: `Se pone **${a} veces** lo mismo en cada plato: ${a} trozos a un lado, ${a} veces $${c}$ bolitas al otro.`,
      },
      {
        izq: { cajas: 1, bolas: 0 },
        der: { cajas: 0, bolas: v },
        arriba: `x = ${v}`,
        color: MANIM.green,
        caption: `${a} trozos juntos son la caja entera: $x = ${c} \\cdot ${a} = ${v}$. **Lo que divide pasa multiplicando.**`,
      },
    ]);
  }
  const b = params.b ?? 4;
  const c = params.c ?? 7;
  const v = c - b;
  return escena(`Balanza x + ${b} = ${c}: se quitan ${b} bolitas de los dos platos y x = ${v}`, v, [
    {
      izq: { cajas: 1, bolas: b },
      der: { cajas: 0, bolas: c },
      arriba: `x + ${b} = ${c}`,
      caption: `La caja y $${b}$ bolitas pesan lo mismo que $${c}$ bolitas. Hay que dejar la caja **sola**.`,
    },
    {
      izq: { cajas: 1, bolas: 0 },
      der: { cajas: 0, bolas: c },
      arriba: `x ≠ ${c}`,
      color: MANIM.red,
      caption: `Si quitas las $${b}$ bolitas **solo** de la izquierda, la balanza se inclina: ya no vale.`,
    },
    {
      izq: { cajas: 1, bolas: 0 },
      der: { cajas: 0, bolas: v },
      arriba: `x = ${c} − ${b}`,
      caption: `Quitando también $${b}$ de la derecha vuelve al equilibrio. **Lo que suma pasa restando.**`,
    },
    {
      izq: { cajas: 1, bolas: 0 },
      der: { cajas: 0, bolas: v },
      arriba: `x = ${v}`,
      color: MANIM.green,
      caption: `La caja pesa $${v}$. Comprobación: $${v} + ${b} = ${c}$.`,
    },
  ]);
}
