import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LeccionDatos } from "@/components/lesson/notebook/uni-extra/LeccionDatos";
import type { LeccionExtra } from "@/components/lesson/notebook/uni-extra/tipos";
import type { EjExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { NUM } from "@/components/lesson/notebook/uni-extra/num";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import { OYE_X } from "@/components/lesson/notebook/uni-extra/oye";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import { EST } from "@/components/lesson/notebook/uni-extra/est";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import { QUI } from "@/components/lesson/notebook/uni-extra/qui";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import { EGR } from "@/components/lesson/notebook/uni-extra/egr";
import { EJ_EGR } from "@/components/lesson/notebook/uni-extra/ej-egr";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

const LECCIONES: LeccionExtra[] = [...Object.values(NUM), ...Object.values(OYE_X), ...Object.values(EST), ...Object.values(QUI), ...Object.values(EGR)];
const EJERCICIOS: EjExtra[] = [...EJ_NUM, ...EJ_OYE, ...EJ_EST, ...EJ_QUI, ...EJ_EGR];
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const pulsa = (name: string | RegExp) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const comprobar = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; lecciones descritas con datos", () => {
  it.each(LECCIONES.map((l) => [l.id, l] as const))("%s se dibuja entera y su reto se resuelve", (id, spec) => {
    for (let page = 0; page < 5; page += 1) {
      openAt(id, page);
      const { container } = render(<LeccionDatos spec={spec} />);
      for (let k = 0; k < 6; k += 1) {
        expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
    localStorage.clear();
    openAt(id, 4);
    render(<LeccionDatos spec={spec} />);
    expect(comprobar(), id).toBe("false");
    const r = spec.reto;
    if (r.tipo === "elegir") {
      r.filas.forEach(([fila, sol]) => {
        for (let k = 0; k <= sol; k += 1) pulsa(`Elegir para ${fila}`);
      });
    } else {
      const pasos = (r.objetivo - r.inicial) / r.paso;
      expect(Number.isInteger(pasos), id).toBe(true);
      for (let k = 0; k < Math.abs(pasos); k += 1) pulsa(pasos > 0 ? "Subir el valor" : "Bajar el valor");
    }
    expect(comprobar(), id).toBe("true");
  }, 30_000);

  it("las cuentas de los ejercicios se escriben a mano", () => {
    for (const e of EJERCICIOS)
      for (const [tex] of [...e.steps, [e.answerTex]])
        for (const p of splitHandMath(tex!)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
  });
});
