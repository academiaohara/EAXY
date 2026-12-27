import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)],
});

export const DUDAS_TEMA_4: TestDoubts = {
  "qca4-densidad": [en(2, "qca4-den-duda", "¿Cómo llego a esa fórmula?", [["Cambiamos n por la masa entre la masa molar.", r`PV = \dfrac{m}{M}RT`], ["Juntamos masa y volumen.", r`d = \dfrac{m}{V}`]], "La densidad es masa entre volumen.")],
  "qca4-real": [en(2, "qca4-rea-duda", "¿Por qué importa la temperatura?", [["Miramos la rapidez de las moléculas.", ""], ["Si van deprisa, las atracciones las frenan poco.", ""]], "Caliente y poco apretado es lo más parecido al modelo.")],
  "qca4-estados": [en(2, "qca4-est-duda", "¿Y si fueran grados Celsius?", [["Dividimos temperaturas absolutas.", ""], ["Con Celsius obtendríamos otro cociente.", ""]], "Siempre en kelvin.")],
  "qca4-he-n2-agua": [en(2, "qca4-heh-duda", "¿Cómo sé que condensa?", [["Calculamos la presión como si todo fuera gas.", r`\dfrac{5 \cdot 0{,}082 \cdot 300}{5} = 24{,}6`], ["La comparamos con la de vapor.", r`24{,}6 > 0{,}035`]], "No cabe: hay líquido.")],
  "qca4-volumen-masa": [en(2, "qca4-vol-duda", "¿Qué es el porcentaje en volumen?", [["Miramos la parte de los moles de cada gas.", r`x = \dfrac{n}{n_T}`], ["La multiplicamos por cien.", r`0{,}5 \cdot 100 = 50`]], "Volumen y moles van a la par.")],
  "qca4-anadir-inerte": [en(2, "qca4-ine-duda", "¿Pero la total no sube?", [["Sumamos la presión del helio.", r`P_T = P_{\text{N}_2} + P_{\text{He}}`], ["Dejamos intacta la del nitrógeno.", ""]], "Sube la total, no la del nitrógeno.")],
  "qca4-sobre-agua": [en(2, "qca4-sob-duda", "¿Qué presión debo usar?", [["Restamos el vapor a la total.", r`P = P_T - P_v`], ["Contamos los moles con ella.", ""]], "Con la del gas seco.")],
  "qca4-masa-molar": [en(2, "qca4-mm-duda", "¿En qué unidades van los datos?", [["Pasamos el volumen a litros.", r`34{,}8\,\text{mL} = 0{,}0348\,\text{L}`], ["Pasamos la masa a gramos.", r`114{,}6\,\text{mg} = 0{,}1146\,\text{g}`]], "Litros, gramos, atm y kelvin.")],
  "qca4-pv-depende": [en(2, "qca4-pv-duda", "¿Y si meto más líquido?", [["Mantenemos la temperatura.", ""], ["Vemos que la presión en equilibrio es la misma.", ""]], "La cantidad no influye.")],
  "qca4-expandir-seco": [en(2, "qca4-exs-duda", "¿Por qué puedo usar Boyle?", [["Tenemos una cantidad fija de vapor.", ""], ["Aplicamos presión por volumen constante.", r`P_1V_1 = P_2V_2`]], "Vale mientras no haya líquido ni condense.")],
  "qca4-expandir-liquido": [en(2, "qca4-exl-duda", "¿De dónde sale más vapor?", [["Tomamos moléculas del líquido.", ""], ["Volvemos a llegar al tope.", r`P = P_v`]], "El líquido repone el vapor.")],
  "qca4-cabe": [en(2, "qca4-cab-duda", "¿Cuánta agua queda como vapor?", [["Comparamos las dos presiones.", r`\dfrac{24}{40} = 0{,}6`], ["Vemos que cabe esa fracción del total.", ""]], "El 60 % es vapor y el 40 %, líquido.")],
  "qca4-comprimir": [en(2, "qca4-com-duda", "¿Cuánto vale la nueva total?", [["Duplicamos solo el gas seco.", r`P_2 = 2P_{gas} + P_v`], ["Comparamos con el doble de la total.", r`2P_{gas} + P_v < 2(P_{gas} + P_v)`]], "Sube menos del doble.")],
  "qca4-enlace": [en(2, "qca4-enl-duda", "¿Por qué no la total?", [["Miramos qué parte conserva sus moles.", ""], ["Restamos el vapor a cada total.", r`P_{gas} = P_T - P_{vapor}`]], "Solo el gas seco cumple la relación.")],
};
