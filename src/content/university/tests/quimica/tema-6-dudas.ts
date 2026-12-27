import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)],
});

export const DUDAS_TEMA_6: TestDoubts = {
  "qca6-orden-global": [en(1, "qca6-orden-global-d", "¿Puede salir orden 2?", [["Claro que podemos obtenerlo, si la medida lo dice.", r`m + n = 2`], ["Lo que no hacemos es suponerlo sin datos.", r``]], "Puede salir 2, pero no siempre.")],
  "qca6-unidades-segundo": [en(1, "qca6-unidades-segundo-d", "¿Y en orden 1?", [["Dividimos la velocidad entre una sola concentración.", r`k = \dfrac{v}{[A]}`], ["Nos quedan solo segundos en el denominador.", r`\text{s}^{-1}`]], "En orden 1, k va en s⁻¹.")],
  "qca6-duplicar": [en(1, "qca6-duplicar-d", "¿Y si el orden es 0?", [["Elevamos 2 a cero.", r`2^0 = 1`], ["Obtenemos la misma velocidad.", r``]], "Con orden 0, no cambia.")],
  "qca6-pareja": [en(1, "qca6-pareja-d", "¿Por qué no miro k?", [["Dividimos las dos ecuaciones y k se cancela.", r`\dfrac{v_2}{v_1} = 3^m`], ["Nos queda m como única incógnita.", r`3^m = 9`]], "No hace falta para el orden.")],
  "qca6-tabla-k": [en(1, "qca6-tabla-k-d", "¿Qué unidades lleva esa k?", [["Tenemos orden 3, así que dividimos entre tres concentraciones.", r`\dfrac{\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}}{\text{mol}^3\,\text{L}^{-3}}`], ["Simplificamos moles y litros.", r`\text{L}^2\,\text{mol}^{-2}\,\text{s}^{-1}`]], "L²·mol⁻²·s⁻¹.")],
  "qca6-tabla-cero": [en(1, "qca6-tabla-cero-d", "¿Uso [B] para k?", [["No, porque tenemos orden 0 y ese factor vale 1.", r`[B]^0 = 1`], ["Nos queda solo [A] en el denominador.", r`k = \dfrac{v}{[A]^2}`]], "B no entra en la cuenta.")],
  "qca6-catalizador-t": [en(1, "qca6-catalizador-t-d", "¿Desaparece la E_a con un catalizador?", [["Solo la rebajamos, no la anulamos.", r`E_{a,cat} < E_a`], ["Seguimos necesitando energía para llegar a la cima, solo que menos.", r``]], "Sigue habiendo barrera.")],
  "qca6-perfil": [en(1, "qca6-perfil-d", "¿Cuál es la E_a inversa?", [["La medimos desde los productos hasta la cima.", r`240 - 50 = 190`], ["Lo comprobamos con ΔH: directa menos inversa.", r`180 - 190 = -10`]], "190 kJ.")],
  "qca6-dos-t": [en(1, "qca6-dos-t-d", "¿Y en una endotérmica?", [["Aplicamos la misma ecuación, con su E_a.", r`E_a > 0`], ["Vemos que ΔH no aparece en ella.", r``]], "También aumenta k.")],
  "qca6-elemental": [en(1, "qca6-elemental-d", "¿Cuál es su molecularidad?", [["Contamos una sola partícula que reacciona.", r``], ["Si chocaran dos, la llamaríamos bimolecular.", r``]], "Es unimolecular.")],
  "qca6-intermedio": [en(1, "qca6-intermedio-d", "¿Y el NO₂ que se regenera?", [["Gastamos dos y recuperamos uno, así que nos queda uno neto como reactivo.", r``], ["Lo vemos a la izquierda al sumar las etapas.", r`NO_2 + CO \rightarrow NO + CO_2`]], "NO₂ es reactivo de la global.")],
  "qca6-rango": [en(1, "qca6-rango-d", "¿Qué predice el de dos etapas?", [["Cogemos la etapa lenta, con dos NO₂.", r`v = k\,[NO_2]^2`], ["Vemos que el CO no aparece.", r``]], "Es el de baja temperatura.")],
  "qca6-previo": [en(1, "qca6-previo-d", "¿Por qué una raíz?", [["Despejamos I, que en el equilibrio va al cuadrado.", r`[I]^2 = K\,[I_2]`], ["Sacamos la raíz en los dos lados.", r`[I] = \sqrt{K\,[I_2]}`]], "Por eso queda la raíz.")],
  "qca6-previo-nocl": [en(1, "qca6-previo-nocl-d", "¿Cuál es la global?", [["Sumamos las dos etapas y tachamos el intermedio.", r`2\,NO + Cl_2 \rightarrow 2\,NOCl`], ["El NOCl₂ se forma y se gasta: no lo escribimos.", r``]], "2 NO + Cl₂ → 2 NOCl.")],
};
