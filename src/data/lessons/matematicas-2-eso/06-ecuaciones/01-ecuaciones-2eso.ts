import type { InteractiveLesson } from "@/lib/lesson/types";
import { TEMA_2ESO_6_SUBTITLE } from "@/data/lessons/shared";

/**
 * Lección hecha como las de Dibujo Técnico: cada idea se explica con una animación sobre un objeto (la balanza) y la
 * práctica es manipular ese objeto. No hay preguntas de «escribe el resultado»: los ejercicios resueltos irán fuera.
 */
export const ecuaciones2esoLesson: InteractiveLesson = {
  slug: "ecuaciones-2eso",
  title: "1. Ecuaciones",
  subtitle: TEMA_2ESO_6_SUBTITLE,
  stage: { theme: "board" },
  steps: [
    {
      id: "igualdad-balanza",
      type: "slide",
      help: [
        {
          label: "Por qué una balanza",
          message: "El signo $=$ dice que los dos lados valen lo mismo. Una balanza equilibrada dice lo mismo con pesos: por eso cualquier cambio tiene que hacerse en los dos platos.",
        },
      ],
      title: "Una igualdad es una balanza",
      blocks: [
        {
          kind: "definition",
          text: "Una **igualdad** es como una balanza en **equilibrio**: lo que hay a cada lado del $=$ pesa lo mismo.",
        },
        {
          kind: "rule",
          title: "La única regla",
          text: "Si sumas, restas, multiplicas o divides **lo mismo en los dos lados**, la igualdad se mantiene.",
        },
      ],
      visual: { kind: "anim", scene: "balanza-igualdad" },
    },
    {
      id: "identidad-ecuacion",
      type: "slide",
      help: [
        {
          label: "Prueba con valores",
          message: "Sustituye varios números. Si la igualdad sale siempre, es identidad; si solo sale con alguno, es ecuación.",
        },
      ],
      title: "Identidad y ecuación",
      blocks: [
        {
          kind: "compare",
          left: {
            title: "Identidad",
            text: "Se cumple **siempre**, para cualquier valor de las letras.",
            math: ["6x - 4x = 2x"],
            tone: "ok",
          },
          right: {
            title: "Ecuación",
            text: "Se cumple **solo para ciertos valores** de las letras.",
            math: ["3x - 4 = 8 \\quad (x = 4)"],
            tone: "info",
          },
        },
      ],
      visual: { kind: "anim", scene: "ecuacion-identidad" },
    },
    {
      id: "solucion-equilibra",
      type: "slide",
      help: [
        {
          label: "Los miembros",
          message: "El signo igual divide la ecuación en dos: lo de la izquierda es el primer miembro (un plato) y lo de la derecha, el segundo (el otro plato).",
        },
      ],
      title: "La solución equilibra la balanza",
      blocks: [
        {
          kind: "steps",
          items: [
            "**Miembros**: lo que hay a cada lado del $=$, cada uno en un plato.",
            "**Incógnita**: la caja $x$, cuyo peso no conocemos.",
            "**Solución**: el peso de la caja que deja la balanza equilibrada.",
          ],
        },
        {
          kind: "text",
          text: "Para **comprobar** una solución se sustituye: si los dos miembros dan lo mismo, la balanza queda equilibrada.",
        },
      ],
      visual: { kind: "anim", scene: "balanza-probar" },
    },
    {
      id: "suma-pasa-restando",
      type: "slide",
      help: [
        {
          label: "Un atajo",
          message: "Quitar $4$ en los dos platos es lo mismo que «pasar» el $4$ al otro lado cambiando la operación: lo que suma pasa restando.",
        },
      ],
      title: "Lo que suma, pasa restando",
      blocks: [
        {
          kind: "rule",
          title: "Si a la x le suman",
          text: "Se **quita** $a$ de los dos platos. Lo que suma a la $x$ pasa al otro miembro **restando**.",
          formula: "x + 4 = 7 \\;\\to\\; x = 7 - 4 = 3",
        },
      ],
      visual: { kind: "anim", scene: "balanza-quitar", params: { b: 4, c: 7 } },
    },
    {
      id: "resta-pasa-sumando",
      type: "slide",
      help: [
        {
          label: "Por qué globos",
          message: "Restar es quitar peso. Un globo atado al plato hace justo eso: tira hacia arriba. Una bolita y un globo juntos no pesan nada.",
        },
      ],
      title: "Lo que resta, pasa sumando",
      blocks: [
        {
          kind: "rule",
          title: "Si a la x le restan",
          text: "Se **añade** $a$ a los dos platos para anular lo que resta. Lo que resta pasa al otro miembro **sumando**.",
          formula: "x - 2 = 6 \\;\\to\\; x = 6 + 2 = 8",
        },
      ],
      visual: { kind: "anim", scene: "balanza-globos", params: { b: 2, c: 6 } },
    },
    {
      id: "multiplica-pasa-dividiendo",
      type: "slide",
      help: [
        {
          label: "Operación inversa",
          message: "Si $3$ cajas iguales pesan $12$, cada una pesa la tercera parte: dividir deshace multiplicar.",
        },
      ],
      title: "Lo que multiplica, pasa dividiendo",
      blocks: [
        {
          kind: "rule",
          title: "Si la x está multiplicada",
          text: "Se **reparte** en $a$ grupos iguales: se divide entre $a$ en los dos miembros.",
          formula: "3x = 12 \\;\\to\\; x = \\dfrac{12}{3} = 4",
        },
      ],
      visual: { kind: "anim", scene: "balanza-repartir", params: { a: 3, c: 12 } },
    },
    {
      id: "divide-pasa-multiplicando",
      type: "slide",
      help: [
        {
          label: "Operación inversa",
          message: "Si un tercio de la caja pesa $5$, la caja entera son tres tercios: multiplicar deshace dividir.",
        },
      ],
      title: "Lo que divide, pasa multiplicando",
      blocks: [
        {
          kind: "rule",
          title: "Si la x está dividida",
          text: "Se pone $a$ veces lo mismo en cada plato: se multiplica por $a$ en los dos miembros.",
          formula: "\\dfrac{x}{3} = 5 \\;\\to\\; x = 5 \\cdot 3 = 15",
        },
      ],
      visual: { kind: "anim", scene: "balanza-trozos", params: { a: 3, c: 5 } },
    },
  ],
};
