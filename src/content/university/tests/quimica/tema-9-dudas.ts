/** Química; Tema 9: dudas del test. */
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";
const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});
export const DUDAS_TEMA_9: TestDoubts = {
  "qca9-redox-cual": [en(2, "qca9-redox-cual-d", "¿Un elemento libre siempre indica redox?", [["Si pasa de libre a combinado, su número deja de ser cero.", r`0 \to +1`], ["Para que uno cambie, otro tiene que cambiar en sentido contrario.", r`\text{Cl}: 0 \to -1`]], "Sí: ha ganado o cedido electrones.")],
  "qca9-numero-cr": [en(2, "qca9-numero-cr-d", "¿Por qué no se iguala a cero?", [["El ion tiene carga, así que la suma es esa carga.", r`\sum = -2`], ["En una molécula neutra sí sumaríamos cero.", r`\text{H}_2\text{O}: 2 \cdot (+1) - 2 = 0`]], "Cero solo en moléculas neutras.")],
  "qca9-mn-hcl": [en(2, "qca9-mn-hcl-d", "¿Por qué no sale hidrógeno?", [["El hidrógeno del ácido acaba en el agua.", r`\text{H}^{+} \to \text{H}_2\text{O}`], ["Vale +1 antes y después: no gana electrones.", r`\text{H}: +1 \to +1`]], "No cambia de número de oxidación.")],
  "qca9-electrones": [en(2, "qca9-electrones-d", "¿Los electrones van siempre a la izquierda?", [["Van a la izquierda cuando la especie se reduce.", r`+7 \to +2`], ["Si se oxida, los cede y los escribimos con los productos.", r`\text{Fe}^{2+} \to \text{Fe}^{3+} + e^-`]], "En las oxidaciones van a la derecha.")],
  "qca9-anodo": [en(2, "qca9-anodo-d", "¿Cambia en la electrólisis?", [["La fuente fija los signos, pero la oxidación sigue en el ánodo.", r`\text{ánodo}: (+)`], ["En la pila, en cambio, el ánodo es el polo negativo.", r`\text{pila}: (-)`]], "Cambia el signo, no el proceso.")],
  "qca9-puente": [en(2, "qca9-puente-d", "¿Y los cationes del puente?", [["Van al cátodo, donde desaparecen cationes.", r`\text{Cu}^{2+} + 2\,e^- \to \text{Cu}`], ["Su carga positiva repone la que se ha gastado.", r`\text{cationes} \to \text{cátodo}`]], "Al revés que los aniones.")],
  "qca9-al-yodo": [en(2, "qca9-al-yodo-d", "¿Puede el yoduro oxidar al aluminio?", [["El yoduro ya no puede ganar más electrones.", r`\text{I}^{-}`], ["Solo puede cederlos, y entonces se oxida él.", r`2\,\text{I}^{-} \to \text{I}_2 + 2\,e^-`]], "No: solo puede actuar de reductor.")],
  "qca9-pb-na": [en(2, "qca9-pb-na-d", "¿Y el 2 del sodio?", [["Solo cuenta para n, al calcular la energía.", r`n = 2`], ["Ahí sí entra, multiplicando.", r`\Delta G^\circ = -2FE^\circ`]], "Nunca multiplica al potencial.")],
  "qca9-signos": [en(2, "qca9-signos-d", "¿Puede K ser negativa?", [["Es una exponencial: siempre positiva.", r`K = e^{x} > 0`], ["Con un exponente negativo sale menor que uno.", r`x < 0 \Rightarrow 0 < K < 1`]], "Lo negativo es su logaritmo.")],
  "qca9-nernst-sentido": [en(2, "qca9-nernst-sentido-d", "¿Puede llegar a cero?", [["Cuando la reacción llega al equilibrio.", r`Q = K \Rightarrow E = 0`], ["Ya no hay tendencia a reaccionar en ningún sentido.", r`\Delta G = -nFE = 0`]], "La pila está agotada.")],
  "qca9-nernst-q": [en(2, "qca9-nernst-q-d", "¿Cómo entra un gas?", [["Con su presión medida en atmósferas.", r`p_{H_2}`], ["Si está a 1 atm, su factor vale uno.", r`p_{H_2} = 1`]], "No con su concentración.")],
  "qca9-electrolisis": [en(2, "qca9-electrolisis-d", "¿Por qué se llaman aniones?", [["Porque van hacia el ánodo.", r`\text{Cl}^{-} \to \text{ánodo}`], ["Los iones positivos van al otro electrodo.", r`\text{Cu}^{2+} \to \text{cátodo}`]], "Y los cationes, al cátodo.")],
  "qca9-salmuera": [en(2, "qca9-salmuera-d", "¿Cuándo se obtiene sodio?", [["Con la sal fundida, sin agua que compita.", r`\text{Na}^{+} + e^- \to \text{Na}`], ["En el ánodo sigue saliendo cloro.", r`2\,\text{Cl}^{-} \to \text{Cl}_2 + 2\,e^-`]], "Y sale en el cátodo.")],
  "qca9-sacrificio": [en(2, "qca9-sacrificio-d", "¿Vale recubrir con un metal noble?", [["Protege solo mientras no se raye la capa.", r`\text{Fe} \to \text{Fe}^{2+}`], ["En la raya, el hierro es el de menor potencial y hace de ánodo.", r`E^\circ_{Fe} < E^\circ_{noble}`]], "Pero no es un sacrificio.")],
};
