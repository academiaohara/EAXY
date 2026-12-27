import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

export const DUDAS_TEMA_3: TestDoubts = {
  "qca3-enlace-h": [en(2, "qca3-eh-oh", "¿El metanol tiene también H en el carbono?", [["Sí, tres que no sirven.", r`\mathrm{CH_3}`], ["El cuarto está en el oxígeno y ese forma el puente.", r`\mathrm{O - H}`]], "Basta con un H unido a O.")],
  "qca3-fuerzas-cf4": [en(1, "qca3-cf-polar", "¿No son polares los enlaces C-F?", [["Cada enlace sí tiene su dipolo.", r`\mathrm{C^{\delta+} - F^{\delta-}}`], ["Los cuatro apuntan a los vértices de un tetraedro y se compensan.", r`\mu_{total} = 0`]], "Enlaces polares, molécula apolar.")],
  "qca3-yodo": [en(2, "qca3-yo-elec", "¿De dónde salen 106 y 70?", [["Sumamos los dos átomos de yodo.", r`2 \cdot 53 = 106`], ["Y los dos de bromo.", r`2 \cdot 35 = 70`]], "Son los electrones de cada molécula.")],
  "qca3-orden-grupo16": [en(2, "qca3-or-dip", "¿Y el dipolo de H₂S?", [["Es pequeño y baja al bajar en el grupo.", r`\mathrm{H_2S > H_2Se > H_2Te}`], ["La dispersión crece mucho más y es la que manda.", r`18 < 36 < 54`]], "Gana el número de electrones.")],
  "qca3-parejas": [en(3, "qca3-pa-be", "¿Por qué BeF₂ es distinto?", [["Une un metal con el elemento más electronegativo.", r`\mathrm{Be, F}`], ["No forma moléculas sueltas, sino una red.", r`\text{red}`]], "Hay que romper la red.")],
  "qca3-duro": [en(1, "qca3-du-ion", "¿El iónico no es duro y de fusión alta?", [["También lo es.", r`\mathrm{NaCl}`], ["Pero fundido conduce porque sus iones se mueven.", r`\mathrm{Na^+, \; Cl^-}`]], "La conducción los distingue.")],
  "qca3-caras": [en(2, "qca3-ca-14", "¿Por qué no son 14?", [["Catorce son las posiciones que tocan el cubo.", r`8 + 6 = 14`], ["De cada una solo cuenta la parte de dentro.", r`1 + 3 = 4`]], "Pertenecen 4.")],
  "qca3-vertice": [en(1, "qca3-ve-capas", "¿Cómo veo los 8 cubos?", [["Alrededor de una esquina hay cuatro cubos encima.", r`4`], ["Y otros cuatro debajo.", r`4 + 4 = 8`]], "Ocho en total.")],
  "qca3-hervir": [en(1, "qca3-he-cant", "¿No influye cuánto líquido hay?", [["Mientras quede líquido, el vapor alcanza la misma presión.", r`p_v = f(T)`], ["La cantidad solo cambia cuánto dura la ebullición.", r`T_{eb} = \text{cte}`]], "No depende de la cantidad.")],
  "qca3-eter": [en(2, "qca3-et-masa", "¿No importa la masa?", [["El éter pesa bastante más que el agua.", r`74 > 18`], ["Aun así escapa mejor porque no tiene puentes de H.", r`\mathrm{C_2H_5 - O - C_2H_5}`]], "Mandan las fuerzas, no la masa.")],
  "qca3-viscosidad": [en(2, "qca3-vi-temp", "¿Cambia con la temperatura?", [["Al calentar las moléculas se mueven más.", r`T \uparrow`], ["Se deslizan mejor unas sobre otras.", r`\eta \downarrow`]], "La viscosidad baja al calentar.")],
  "qca3-menisco": [en(2, "qca3-me-dif", "¿Qué son cohesión y adhesión?", [["Cohesión es la atracción del líquido consigo mismo.", r`\mathrm{Hg - Hg}`], ["Adhesión es la atracción con la pared.", r`\text{agua - vidrio}`]], "La forma sale de cuál gana.")],
  "qca3-sublimar": [en(2, "qca3-su-abajo", "¿Por qué el gas está abajo?", [["A poca presión las moléculas están separadas.", r`p \downarrow`], ["Por eso la zona de gas queda bajo las curvas.", r`\text{gas}`]], "Hay que bajar la presión.")],
  "qca3-pendiente": [en(1, "qca3-pe-resto", "¿Y en las demás sustancias?", [["Casi siempre el sólido es el denso.", r`\rho_s > \rho_l`], ["La curva se inclina entonces a la derecha.", r`p \uparrow \Rightarrow T_{fus} \uparrow`]], "El agua es una excepción.")],
};
