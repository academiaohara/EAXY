import { describe, expect, it } from "vitest";
import { CONSTRUCCIONES, type Construccion, type ConstruccionId, type Lugar, type P } from "@/components/lesson/bench/construcciones-datos";
import { puntoEnLugar, puntoMedioDeLugar } from "@/components/lesson/bench/construcciones-libres";
import { ayudaPuntos } from "@/components/lesson/bench/construcciones-notas";
import { buildHelpRoute, getHelpNode } from "@/lib/lesson/help-route";
import type { LessonStep } from "@/lib/lesson/types";

/**
 * Puntos libres de las construcciones (los que no salen de ningún corte): en la práctica el alumno toca cualquier punto
 * de su lugar y la construcción se rehace desde él. Aquí se prueba con los extremos y el centro de cada lugar.
 */
const HOJA = { x0: 10, y0: 10, x1: 610, y1: 370 };

const conLibres = (Object.entries(CONSTRUCCIONES) as [ConstruccionId, Construccion][])
  .map(([id, c]) => ({ id, c, libres: c.ops.flatMap((o) => (o.k === "marca" && o.libre ? [o.p] : [])) }))
  .filter((x) => x.libres.length > 0);

/** Puntos de prueba de un lugar: extremos (un poco hacia dentro) y centro. */
function muestras(l: Lugar): P[] {
  if (l.k === "segmento") return [0.02, 0.5, 0.98].map((t) => [l.a[0] + t * (l.b[0] - l.a[0]), l.a[1] + t * (l.b[1] - l.a[1])] as P);
  if (l.k === "arco") return [0.02, 0.5, 0.98].map((t) => {
    const d = ((l.desde + t * (l.hasta - l.desde)) * Math.PI) / 180;
    return [l.c[0] + l.r * Math.cos(d), l.c[1] - l.r * Math.sin(d)] as P;
  });
  // zona: el centro de cada polígono y algunos de sus vértices llevados un poco hacia el centro
  return l.poligonos.flatMap((pol) => {
    const cx = pol.reduce((s, q) => s + q[0], 0) / pol.length;
    const cy = pol.reduce((s, q) => s + q[1], 0) / pol.length;
    const ks = [0, Math.floor(pol.length / 4), Math.floor(pol.length / 2), Math.floor((3 * pol.length) / 4)];
    return [[cx, cy] as P, ...ks.map((k) => [pol[k][0] * 0.8 + cx * 0.2, pol[k][1] * 0.8 + cy * 0.2] as P)];
  });
}

describe("puntos libres de las construcciones", () => {
  it("hay construcciones con puntos libres y cada punto libre tiene su lugar", () => {
    expect(conLibres.map((x) => x.id).sort()).toEqual(
      ["eje-radical-auxiliar", "elipse-afinidad", "elipse-envolventes", "hiperbola-envolventes", "parabola-envolventes", "piramide-desarrollo", "recta-concurrente-inaccesible"].sort(),
    );
    for (const { id, c, libres } of conLibres) {
      for (const n of libres) expect(c.libres?.[n], `${id}: ${n}`).toBeDefined();
    }
  });

  it("el punto por defecto está en su lugar (la animación usa el mismo que la práctica propone)", () => {
    for (const { id, c, libres } of conLibres) {
      for (const n of libres) {
        const lugar = c.libres![n].lugar;
        expect(puntoEnLugar(lugar, c.pts[n], 2), `${id}: ${n}`).not.toBeNull();
      }
    }
  });

  it.each(conLibres.map((x) => [x.id, x] as const))("%s: con cualquier punto del lugar, la construcción cabe en la hoja y lo anterior no cambia", (_id, { id, c, libres }) => {
    for (const n of libres) {
      const lugar = c.libres![n].lugar;
      const iLibre = c.ops.findIndex((o) => o.k === "marca" && o.p === n);
      // Puntos que ya se han usado antes de elegir este: no pueden moverse.
      const previos = new Set(c.dados);
      c.ops.slice(0, iLibre).forEach((o) => {
        for (const v of Object.values(o)) {
          if (typeof v === "string" && c.pts[v]) previos.add(v);
          if (Array.isArray(v)) v.forEach((x) => typeof x === "string" && c.pts[x] && previos.add(x));
        }
      });
      for (const q of [...muestras(lugar), puntoMedioDeLugar(lugar)]) {
        const toque = puntoEnLugar(lugar, q, 4);
        expect(toque, `${id}: ${n} en ${q.map(Math.round)}`).not.toBeNull();
        const r = c.libres![n].con(toque!);
        expect(r.ops.length, id).toBe(c.ops.length);
        expect(r.pts[n][0], `${id}: ${n}`).toBeCloseTo(toque![0], 6);
        expect(r.pts[n][1], `${id}: ${n}`).toBeCloseTo(toque![1], 6);
        for (const [m, p] of Object.entries(r.pts)) {
          expect(Number.isFinite(p[0]) && Number.isFinite(p[1]), `${id}: ${m}`).toBe(true);
          if (m.startsWith("_") || (r.soloRotulo ?? []).includes(m)) continue;
          expect(p[0] >= HOJA.x0 && p[0] <= HOJA.x1 && p[1] >= HOJA.y0 && p[1] <= HOJA.y1, `${id}: ${m} = ${p.map(Math.round)} con ${n} en ${toque!.map(Math.round)}`).toBe(true);
        }
        for (const m of previos) {
          if (m === n) continue;
          expect(r.pts[m], `${id}: ${m} no se mueve al elegir ${n}`).toEqual(c.pts[m]);
        }
        // Los demás puntos libres siguen pudiéndose elegir después.
        expect(Object.keys(r.libres ?? {}).sort(), id).toEqual(libres.slice().sort());
      }
    }
  });

  it("el tutor sabe de dónde sale cada punto (P es dato; N, M y N' se eligen; M' y P' salen de paralelas)", () => {
    const [rama] = ayudaPuntos("recta-concurrente-inaccesible");
    expect(rama.label).toBe("¿De dónde sale cada punto?");
    expect(rama.message).toMatch(/datos del ejercicio/);
    expect(rama.message).toMatch(/\$P\$/);
    const sale = (n: string) => rama.branches!.find((b) => b.label === `¿De dónde sale ${n}?`)?.message ?? "";
    expect(sale("P")).toMatch(/dato del ejercicio/);
    expect(sale("N")).toMatch(/lo eliges tú/);
    expect(sale("M")).toMatch(/lo eliges tú/);
    expect(sale("N'")).toMatch(/lo eliges tú/);
    expect(sale("M'")).toMatch(/paralela/);
    expect(sale("P'")).toMatch(/paralela/);
  });

  it("tras responder por un punto, el tutor deja preguntar por otro", () => {
    const step = { id: "x", type: "slide", title: "x", blocks: [], help: ayudaPuntos("recta-concurrente-inaccesible") } as unknown as LessonStep;
    const route = buildHelpRoute(step, null);
    const respuesta = getHelpNode(route, "help:0.0")!;
    const otra = respuesta.options.find((o) => o.id === "other");
    expect(otra?.label).toBe("Preguntar por otro punto");
    expect(otra?.next).toBe("help:0");
    // La lista de puntos no ofrece volver a sí misma.
    expect(getHelpNode(route, "help:0")!.options.some((o) => o.id === "other")).toBe(false);
  });

  it("todas las prácticas de construcción llevan la ayuda de los puntos y cada punto aparece una vez", () => {
    for (const id of Object.keys(CONSTRUCCIONES) as ConstruccionId[]) {
      const ramas = ayudaPuntos(id);
      if (ramas.length === 0) continue;
      const labels = ramas[0].branches!.map((b) => b.label);
      expect(new Set(labels).size, id).toBe(labels.length);
      for (const b of ramas[0].branches!) expect(b.message.length, `${id}: ${b.label}`).toBeGreaterThan(10);
    }
  });

  it("un toque lejos del lugar no vale", () => {
    for (const { c, libres } of conLibres) {
      const lugar = c.libres![libres[0]].lugar;
      expect(puntoEnLugar(lugar, [-500, -500])).toBeNull();
    }
  });
});
