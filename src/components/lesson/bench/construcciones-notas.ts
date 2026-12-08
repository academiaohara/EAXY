import { CONSTRUCCIONES, etiqueta, fasesPractica, instrumentoAngulo, marcaAutomatica, medirRepetido, type Construccion, type ConstruccionId, type Nota, type Op } from "./construcciones-datos";
import type { HelpBranch } from "@/lib/lesson/types";

/**
 * Textos de las construcciones del tema 5: un texto por paso de la animación y uno por fase de la práctica, generados a
 * partir de las operaciones para que explicación y ejercicio cuenten siempre la misma construcción.
 */
/** Construcción cuyas notas se están generando (para describir los puntos sin nombre por su origen). */
let ctx: Construccion | null = null;

/** Cómo llamar a un punto sin rótulo: por de dónde sale (corte de arcos, de una recta…). */
function desc(c: Construccion, p: string): string {
  const j = c.ops.findIndex((o) => o.k === "marca" && !o.sim && o.p === p);
  if (j >= 0) {
    if ((c.ops[j] as Extract<Op, { k: "marca" }>).libre) return "el punto elegido";
    let k = j - 1;
    while (k >= 0 && c.ops[k].k === "marca") k -= 1;
    const prev = c.ops[k]?.k;
    if (prev === "arco" || prev === "circulo") {
      /* Un solo arco (sin otro arco justo antes) corta a una recta, no a otro arco. */
      let n = 0;
      for (let q = k; q >= 0 && (c.ops[q].k === "arco" || c.ops[q].k === "circulo" || c.ops[q].k === "medir"); q -= 1) if (c.ops[q].k !== "medir") n += 1;
      return n > 1 ? "el corte de los arcos" : "el corte del arco";
    }
    if (prev === "recta") return "el corte de la recta";
    if (prev === "perp") return "el corte de la perpendicular";
    return "el punto marcado";
  }
  if (c.ops.some((o) => o.k === "paralelas" && o.cortes.includes(p))) return "el corte de la paralela";
  return "el punto marcado";
}
const L = (p: string) => (etiqueta(p) ? `$${etiqueta(p)}$` : ctx ? desc(ctx, p) : "el punto");
/** Nombre de una medida entre dos puntos (vacío si alguno no tiene rótulo). */
const medidaDe = (a: string, b: string) => (etiqueta(a) && etiqueta(b) ? `${etiqueta(a)}${etiqueta(b)}` : "");
/** Nombre de un punto en un título (los puntos de la recta auxiliar no llevan rótulo). */
const tit = (p: string) => etiqueta(p) || "la última marca";
const seg = (a: string, b: string) => `$${etiqueta(a)}${etiqueta(b)}$`;

/** Puntos que se marcan justo después de la operación `i`: los nombrados, los elegidos a voluntad y los sin nombre. */
function marcasTras(c: Construccion, i: number): { nombrados: string[]; libres: number; otros: number } {
  const out = { nombrados: [] as string[], libres: 0, otros: 0 };
  for (let j = i + 1; j < c.ops.length && c.ops[j].k === "marca"; j += 1) {
    const m = c.ops[j] as Extract<Op, { k: "marca" }>;
    if (m.sim) continue;
    if (m.libre) out.libres += 1;
    else if (etiqueta(m.p)) out.nombrados.push(m.p);
    else out.otros += 1;
  }
  return out;
}

const esDato = (c: Construccion, p: string) => c.datos.some((d) => d.a === p || d.b === p || d.mitad === p);
/** Nombre de un segmento dato en el texto: en fórmula si es una letra, en texto normal si son palabras («3 unidades»). */
const nombreDato = (n: string) => (/\s/.test(n) ? `**${n}**` : `$${n}$`);
/** Segmento dato al que pertenece alguno de los dos extremos de una medida. */
const datoDe = (c: Construccion, a: string, b: string) => c.datos.find((d) => d.a === a || d.b === a || d.a === b || d.b === b);

function notaOp(c: Construccion, o: Op, i: number): Nota {
  const { nombrados: marcas, libres, otros } = marcasTras(c, i);
  const donde =
    (marcas.length === 1 ? ` Donde corta está el punto ${L(marcas[0])}.` : marcas.length > 1 ? ` Donde cortan están los puntos ${marcas.map((q) => L(q)).join(" y ")}.` : otros === 1 ? " Donde corta se marca un punto." : otros > 1 ? ` Donde cortan se marcan ${otros} puntos.` : "") +
    (marcas.length > 0 && otros > 0 ? " Se marcan también otros puntos de corte sin nombre." : "") +
    (libres > 0 ? ` Sobre ella se ${libres === 1 ? "elige, a voluntad, un punto" : `eligen, a voluntad, ${libres} puntos`}.` : "");
  switch (o.k) {
    case "medir": {
      const dato = datoDe(c, o.de, o.a);
      if (dato) return { title: `Se toma la medida ${dato.nombre}`, text: `Se abre el compás con la punta seca en un extremo del segmento ${nombreDato(dato.nombre)} y la mina en el otro: así se toma su medida.`, fact: "Abertura tomada" };
      const que = medidaDe(o.de, o.a) ? `la distancia ${seg(o.de, o.a)}` : "la distancia entre esos dos puntos";
      return { title: `Se toma la medida${medidaDe(o.de, o.a) ? ` ${medidaDe(o.de, o.a)}` : ""}`, text: `Se abre el compás hasta que la punta seca esté en ${L(o.de)} y la mina en ${L(o.a)}: así se toma ${que}.`, fact: medidaDe(o.de, o.a) ? `Abertura = ${medidaDe(o.de, o.a)}` : "Abertura tomada" };
    }
    case "arco":
      return { title: `Arco con centro en ${tit(o.c)}`, text: `Se clava la punta seca en ${L(o.c)} y, sin cambiar la abertura, se traza un arco hacia ${esDato(c, o.hacia) ? "el segmento" : L(o.hacia)}.${donde}` };
    case "circulo":
      return { title: `Circunferencia de centro ${tit(o.c)}`, text: `Se clava la punta seca en ${L(o.c)} y se da la vuelta completa con la mina: la circunferencia pasa por ${L(o.hacia)}.`, fact: `Centro ${tit(o.c)}` };
    case "marca":
      return { title: etiqueta(o.p) ? `Punto ${etiqueta(o.p)}` : "Marca del corte", text: `Se marca el punto ${L(o.p)}.` };
    case "recta":
      return { title: `Recta por ${tit(o.a)} y ${tit(o.b)}`, text: `Se apoya la regla en ${L(o.a)} y ${L(o.b)} y se traza la recta.${o.limpia ? " Se borran los arcos auxiliares y queda solo la recta." : ""}${donde}` };
    case "perp":
      return { title: `Perpendicular por ${tit(o.punto)}`, text: `Con la escuadra apoyada por un cateto en la recta (y el cartabón de guía, si hace falta) se desliza hasta que su otro cateto pasa por ${L(o.punto)}. Se traza la perpendicular.${donde}`, fact: "90°" };
    case "angulo": {
      const inst = instrumentoAngulo(o.obj);
      if (inst) {
        const quien = inst === "escuadra45" ? "la escuadra" : "el cartabón";
        return { title: `Ángulo de ${o.obj}° en ${etiqueta(o.v)}`, text: `Se apoya ${quien} con un cateto sobre la recta y su vértice de $${o.obj}^\\circ$ en ${L(o.v)}; el lápiz traza por la hipotenusa.${donde}`, fact: `${o.obj}°` };
      }
      return { title: `Ángulo de ${o.obj}° en ${etiqueta(o.v)}`, text: `Se centra el transportador en ${L(o.v)}, se marca el ángulo de $${o.obj}^\\circ$ y con la regla se traza su lado.${donde}`, fact: `${o.obj}°` };
    }
    case "paralelas":
      /* Una sola paralela: se dice por dónde pasa y dónde corta; «partes iguales» solo vale para la división de Tales. */
      if (o.marcas.length === 1) {
        const corte = o.cortes[0]!;
        const fin = etiqueta(corte) ? ` Su trazo llega a ${L(corte)}.` : "";
        return { title: `Paralela a ${etiqueta(o.recta[0])}${etiqueta(o.recta[1])} por ${tit(o.marcas[0]!)}`, text: `Con la escuadra y el cartabón se traza por ${L(o.marcas[0]!)} la **paralela** a ${seg(o.recta[0], o.recta[1])}: el cartabón se apoya en esa recta y la escuadra desliza hasta el punto.${fin}${donde}`, fact: "Paralela" };
      }
      return { title: "Paralelas con escuadra y cartabón", text: `Por ${o.marcas.map((q) => L(q)).join(", ")} se trazan **paralelas** a ${seg(o.recta[0], o.recta[1])}: el cartabón se apoya en esa recta y la escuadra desliza hasta cada punto.${o.cortes.every((q) => etiqueta(q)) ? " Cortan al segmento en partes iguales." : ""}` };
    case "lados":
      return { title: o.pts.length === 3 && c.ops.filter((x) => x.k === "lados").length > 1 ? "Se unen los vértices alternos" : "Se dibuja la figura", text: `Con la regla se unen ${o.pts.map(L).join(", ")} en orden. Los lados definitivos se dibujan en trazo grueso.` };
    case "solucion":
      return o.hasta
        ? { title: "Se dibuja el arco de enlace", text: `Con centro en ${L(o.c)} se traza el arco entre ${L(o.hacia)} y ${L(o.hasta)}, que son los puntos de tangencia. Queda en trazo grueso.`, fact: "Arco de enlace" }
        : { title: "Se dibuja la solución", text: `Con centro en ${L(o.c)} y pasando por ${L(o.hacia)} se traza la circunferencia solución, en trazo grueso.`, fact: `Centro ${tit(o.c)}` };
    case "elipseConjugada":
      return { title: "Se dibuja la elipse", text: `Con los diámetros conjugados por ${L(o.c)} y la elipse inscrita en el paralelogramo de sus tangentes, se traza a lápiz y a mano alzada, o con plantilla, la elipse de centro ${L(o.c)} en trazo grueso.`, fact: "Elipse" };
    case "elipse":
      return { title: "Se dibuja la elipse", text: `Se unen los puntos obtenidos con una curva suave, a mano alzada o con plantilla de curvas, y se remarca la elipse de centro ${L(o.c)} en trazo grueso.`, fact: "Elipse" };
    case "curvaPuntos":
      return { title: "Se dibuja la curva", text: `Se unen ${o.pts.map(L).join(", ")} con una curva suave, a mano alzada o con plantilla de curvas, en trazo grueso.`, fact: "Curva por los puntos" };
    case "curva":
      return { title: "Se dibuja la parábola", text: `Se traza a mano alzada, o con plantilla, la curva tangente a las rectas ${seg(o.a, o.c)} y ${seg(o.c, o.b)} en ${L(o.a)} y ${L(o.b)}: es el arco de parábola, en trazo grueso.`, fact: "Envolvente de las rectas" };
    default:
      return { title: "", text: "" };
  }
}

/** Notas de la animación: una por paso (los datos y cada operación salvo las marcas). */
export function notasAnimacion(id: ConstruccionId): Nota[] {
  const c = CONSTRUCCIONES[id] as Construccion;
  ctx = c;
  const out: Nota[] = [{ title: "Los datos", text: c.intro }];
  c.ops.forEach((o, i) => {
    if (o.k === "marca") return;
    out.push(c.notas?.[i] ?? notaOp(c, o, i));
  });
  return out;
}

/** Notas de la práctica: una por fase. */
export function notasPractica(id: ConstruccionId): Nota[] {
  const c = CONSTRUCCIONES[id] as Construccion;
  ctx = c;
  const out: Nota[] = [];
  for (const [i, o] of c.ops.entries()) {
    switch (o.k) {
      case "medir":
        if (medirRepetido(c, i)) break;
        {
          const dato = datoDe(c, o.de, o.a);
          out.push(dato
            ? { title: `Toma la medida ${dato.nombre}`, text: `Toca los dos extremos del segmento ${nombreDato(dato.nombre)} para tomar su medida con el compás.`, fact: "Misma abertura" }
            : { title: `Toma la medida${medidaDe(o.de, o.a) ? ` ${medidaDe(o.de, o.a)}` : ""}`, text: `Toca los dos extremos, ${L(o.de)} y ${L(o.a)}, para tomar su medida con el compás.`, fact: "Misma abertura" });
        }
        break;
      case "arco":
      case "circulo":
        out.push({ title: `Clava la punta en ${tit(o.c)}`, text: `Toca ${L(o.c)} para clavar la punta seca del compás.` });
        out.push({ title: o.k === "circulo" ? "Circunferencia" : `Arco desde ${tit(o.c)}`, text: o.k === "circulo" ? "Da la vuelta completa con la mina siguiendo la circunferencia." : "Arrastra la mina para trazar el arco por donde debe cortar." });
        break;
      case "marca":
        if (marcaAutomatica(c, i)) break;
        if (o.libre) out.push({ title: etiqueta(o.p) ? `Elige ${etiqueta(o.p)}` : "Elige un punto", text: `${etiqueta(o.p) ? L(o.p) : "Este punto"} no sale de ningún corte: lo eliges tú. Toca donde quieras dentro de lo resaltado y la construcción sigue desde ese punto.` });
        else out.push({ title: etiqueta(o.p) ? `Marca ${etiqueta(o.p)}` : "Marca el corte", text: etiqueta(o.p) ? `Toca el punto ${L(o.p)} donde se cortan los trazos.` : "Toca el punto donde se cortan los trazos." });
        break;
      case "recta":
        out.push({ title: `Regla por ${tit(o.a)} y ${tit(o.b)}`, text: `Toca ${L(o.a)} y ${L(o.b)}: la regla traza la recta.${o.limpia ? " Después se borran los arcos auxiliares." : ""}` });
        break;
      case "perp":
        out.push({ title: `Perpendicular por ${tit(o.punto)}`, text: `Arrastra la escuadra a lo largo de la recta hasta que su filo pase por ${L(o.punto)}: queda trazada la perpendicular.`, fact: "90°" });
        break;
      case "angulo": {
        const inst = instrumentoAngulo(o.obj);
        out.push({ title: `Ángulo de ${o.obj}° en ${etiqueta(o.v)}`, text: inst ? `Desliza ${inst === "escuadra45" ? "la escuadra" : "el cartabón"} a lo largo de la recta hasta que su vértice de ${o.obj}° llegue a ${L(o.v)}: el lápiz traza el lado.` : "Con el transportador, arrastra el segundo lado hasta ese ángulo.", fact: `${o.obj}°` });
        break;
      }
      case "paralelas":
        o.marcas.forEach((m) => out.push({ title: `Paralela por ${tit(m)}`, text: `Desliza la escuadra sobre el cartabón hasta que su filo pase por ${L(m)}.`, fact: "Paralela" }));
        break;
      default:
        break;
    }
  }
  out.push({ title: "Cierra la figura", text: "Lo que has construido se dibuja solo, ya en trazo grueso." });
  return out;
}

export function textoTarea(id: ConstruccionId) {
  const c = CONSTRUCCIONES[id] as Construccion;
  return {
    question: `Construye: ${c.titulo.charAt(0).toLowerCase()}${c.titulo.slice(1)}.`,
    hint: "Repite los pasos de la animación: cada trazo lleva al siguiente.",
    explanation: c.intro.replace(/\$/g, ""),
  };
}

/** Comprobación interna: la práctica debe tener una nota por fase. */
export const fasesDe = (id: ConstruccionId) => fasesPractica(CONSTRUCCIONES[id] as Construccion).length;

/** Lista en texto: «A», «A y B», «A, B y C». */
const enLista = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`);
const formula = (p: string) => `$${etiqueta(p)}$`;

/** De dónde sale el punto `p`, que se marca en la operación `j` (o es un corte de la paralela `j`). */
function origenDe(c: Construccion, p: string, j: number): string {
  const o = c.ops[j];
  const n = formula(p);
  if (o.k === "paralelas") {
    const k = o.cortes.indexOf(p);
    return `${n} es donde la **paralela** a ${seg(o.recta[0], o.recta[1])} trazada por ${formula(o.marcas[k] ?? o.marcas[0])} corta a lo que ya está dibujado: la escuadra se detiene en él.`;
  }
  if (o.k !== "marca") return `${n} sale de la construcción.`;
  if (o.libre) return `${n} no sale de ningún corte: **lo eliges tú** (en la práctica, dentro de lo que se resalta). Con cualquier punto la construcción funciona igual.`;
  if (o.sim) return `${n} es el **simétrico** de otro punto ya hallado: sale solo.`;
  let k = j - 1;
  while (k >= 0 && c.ops[k].k === "marca") k -= 1;
  const prev = c.ops[k];
  if (prev?.k === "arco" || prev?.k === "circulo") {
    const centros: string[] = [];
    for (let q = k; q >= 0 && (c.ops[q].k === "arco" || c.ops[q].k === "circulo" || c.ops[q].k === "medir"); q -= 1) {
      const x = c.ops[q];
      if ((x.k === "arco" || x.k === "circulo") && etiqueta(x.c) && !centros.includes(formula(x.c))) centros.unshift(formula(x.c));
    }
    if (centros.length > 1) return `${n} es el **corte de los arcos** trazados con centro en ${enLista(centros)}.`;
    if (centros.length === 1) return `${n} es donde el **arco** de centro ${centros[0]} corta a lo que ya está dibujado.`;
    return `${n} es el **corte de los arcos** del paso anterior.`;
  }
  if (prev?.k === "recta") return etiqueta(prev.a) && etiqueta(prev.b) ? `${n} es donde la **recta** ${seg(prev.a, prev.b)} corta a lo que ya está dibujado.` : `${n} es el corte de la recta del paso anterior.`;
  if (prev?.k === "perp") return `${n} es donde la **perpendicular** a ${seg(prev.recta[0], prev.recta[1])} por ${formula(prev.punto)} corta a lo que ya está dibujado.`;
  if (prev?.k === "paralelas") return `${n} sale de la **paralela** del paso anterior.`;
  return `${n} se marca en la construcción.`;
}

/**
 * Ayuda del tutor en la práctica de una construcción: «¿De dónde sale cada punto?». Dice qué es dato del ejercicio y,
 * para cada uno de los demás puntos, de qué corte o de qué elección sale.
 */
export function ayudaPuntos(id: ConstruccionId): HelpBranch[] {
  const c = CONSTRUCCIONES[id] as Construccion;
  ctx = c;
  const soloRotulo = new Set(c.soloRotulo ?? []);
  const datos = c.dados.filter((p, i, todos) => etiqueta(p) && !soloRotulo.has(p) && !esDato(c, p) && todos.findIndex((q) => etiqueta(q) === etiqueta(p)) === i);
  const rectas = c.dados.filter((p) => etiqueta(p) && soloRotulo.has(p));
  const segmentos = c.datos.map((d) => nombreDato(d.nombre));
  // Por rótulo: hay construcciones con varios puntos que se rotulan igual (se pregunta una vez por cada nombre).
  const vistos = new Set(c.dados.map(etiqueta));
  const puntos: { p: string; texto: string }[] = [];
  const anota = (p: string, j: number) => {
    if (!etiqueta(p) || vistos.has(etiqueta(p)) || soloRotulo.has(p)) return;
    vistos.add(etiqueta(p));
    puntos.push({ p, texto: origenDe(c, p, j) });
  };
  c.ops.forEach((o, j) => {
    if (o.k === "marca") anota(o.p, j);
    if (o.k === "paralelas") o.cortes.forEach((q) => anota(q, j));
  });
  if (datos.length + rectas.length + segmentos.length + puntos.length === 0) return [];

  const partes = [
    datos.length ? `${datos.length === 1 ? "el punto" : "los puntos"} ${enLista(datos.map(formula))}` : "",
    rectas.length ? `${rectas.length === 1 ? "la recta" : "las rectas"} ${enLista(rectas.map(formula))}` : "",
    segmentos.length ? `${segmentos.length === 1 ? "el segmento" : "los segmentos"} ${enLista(segmentos)}` : "",
  ].filter(Boolean);
  const message = partes.length
    ? `Los **datos del ejercicio** son ${enLista(partes)}: vienen dados, no salen de nada. Todo lo demás sale de la construcción.`
    : "Todos los puntos salen de la construcción.";
  return [
    {
      label: "¿De dónde sale cada punto?",
      message,
      otherLabel: "Preguntar por otro punto",
      branches: [
        ...datos.map((p) => ({ label: `¿De dónde sale ${etiqueta(p)}?`, message: `${formula(p)} es un **dato del ejercicio**: viene dado desde el principio, no hay que hallarlo.` })),
        ...puntos.map(({ p, texto }) => ({ label: `¿De dónde sale ${etiqueta(p)}?`, message: texto })),
      ],
    },
  ];
}
