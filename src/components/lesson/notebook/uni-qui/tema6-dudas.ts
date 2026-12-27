import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("signo", "¿Por qué lleva un menos?", "Para que la velocidad salga positiva.", "La concentración de un reactivo baja, así que su variación es negativa; el menos la compensa.")],
  [d("coef", "¿No son los coeficientes?", "No: los órdenes salen de medir.", "Solo coinciden con los coeficientes si la reacción es una etapa elemental.")],
  [d("unidades", "¿Hay que memorizar las unidades?", "No hace falta.", "Se despeja k de la ecuación de velocidad y se operan las unidades.")],
  [d("total", "¿Qué es el orden total?", "La suma de los exponentes.", "Con k[A]²[B] es 2 más 1, es decir, 3.")],
  [d("pista", "Dame una pista", "El factor de [A] actúa dos veces.", "Piensa en dos números cuyo producto, con el primero al cuadrado, dé 12.")],
];
export const F02_DOUBTS: Pages = [
  [d("pareja", "¿Qué dos filas cojo?", "Las que solo difieren en un reactivo.", "El otro debe tener la misma concentración en las dos, para que se cancele al dividir.")],
  [d("raro", "¿Y si el factor no es 2 ni 4?", "Se toman logaritmos.", "El orden es el logaritmo del factor de velocidad entre el logaritmo del factor de concentración.")],
  [d("fila", "¿Qué fila uso para k?", "Cualquiera.", "Todas deben dar casi la misma k; si no, algún orden está mal.")],
  [d("sin", "¿Y si ninguna pareja deja B fijo?", "Se calcula antes el otro orden.", "Con un orden ya conocido, se descuenta su factor al comparar.")],
  [d("pista", "Dame una pista", "Busca la columna que no debe moverse.", "Para el orden de A, las dos filas marcadas tienen que repetir [B].")],
];
export const F03_DOUBTS: Pages = [
  [d("ea", "¿Desde dónde se mide la Ea?", "Desde los reactivos hasta la cima.", "La de la reacción inversa se mide desde los productos hasta la misma cima.")],
  [d("dh", "¿El catalizador cambia ΔH?", "No.", "Reactivos y productos son los mismos; solo cambia el camino entre ellos.")],
  [d("kelvin", "¿Puedo usar grados Celsius?", "No: siempre kelvin.", "Y la Ea en J/mol, para que case con R = 8,314 J/(mol·K).")],
  [d("orden", "¿Cuál es T₁ y cuál T₂?", "La que tú elijas, sin mezclar.", "Comprueba al final: a más temperatura, k tiene que salir mayor.")],
  [d("pista", "Dame una pista", "Los reactivos están fijos.", "Mide la Ea y ΔH partiendo de su altura.")],
];
export const F04_DOUBTS: Pages = [
  [d("molec", "¿Molecularidad u orden?", "La molecularidad es de una etapa.", "Cuenta las partículas que reaccionan en ella. El orden es de la ecuación de velocidad medida.")],
  [d("inter", "¿Cómo reconozco un intermedio?", "Se forma en una etapa y se gasta después.", "Un catalizador es al revés: primero se gasta y luego se regenera.")],
  [d("lenta", "¿Por qué no cuentan las otras?", "Porque van mucho más rápidas.", "La etapa lenta es el cuello de botella: marca el ritmo de todo.")],
  [d("valido", "¿Cuándo vale un mecanismo?", "Si cumple dos cosas.", "Las etapas suman la reacción global y la ecuación de velocidad que predice es la medida.")],
  [d("pista", "Dame una pista", "Fíjate solo en la etapa lenta.", "Sus reactivos, con sus coeficientes, dan los exponentes.")],
];
export const F05_DOUBTS: Pages = [
  [d("porque", "¿Por qué no puede quedarse?", "Porque no se puede medir.", "La ecuación de velocidad se escribe con especies que se ponen o se ven en el recipiente.")],
  [d("k", "¿De dónde sale K?", "De igualar las dos velocidades.", "La de ida y la de vuelta son iguales en el equilibrio: K es k₁ entre k₋₁.")],
  [d("medio", "¿Puede haber orden 1/2?", "Sí.", "Aparece cuando una molécula se parte en dos iguales antes de la etapa lenta.")],
  [d("nombre", "¿Cuál es la k final?", "El producto de las constantes.", "Se agrupa k₂ con K en una sola constante, que es la que se mide.")],
  [d("pista", "Dame una pista", "Primero despeja el intermedio.", "En el equilibrio se juntan dos moléculas iguales: eso fija el exponente.")],
];
