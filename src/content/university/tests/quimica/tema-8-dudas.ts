import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (id: string, question: string, pasos: [string, string][], result: string): DoubtSection[] => [
  { at: 1, doubts: [duda(`qca8-d-${id}`, question, pasos.map(([say, tex]) => ({ say, tex })), result)] },
];

export const DUDAS_TEMA_8: TestDoubts = {
  "qca8-papeles": en("papeles", "¿Cómo veo quién gana el H?", [["Comparamos cada especie con su pareja.", r`\text{OH}^- \rightarrow \text{H}_2\text{O}`], ["Vemos que hay un H más.", r`+\,\text{H}^+`]], "Quien lo gana es la base."),
  "qca8-anfotero": en("anfotero", "¿El NH₄⁺ no puede ser anfótero?", [["Le quitamos un H sin problema.", r`\text{NH}_4^+ \rightarrow \text{NH}_3 + \text{H}^+`], ["No le podemos añadir otro.", r`\text{NH}_4^+`]], "Solo actúa de ácido."),
  "qca8-calcio": en("calcio", "¿Cómo saco el logaritmo?", [["Separamos la potencia de diez.", r`\log 0{,}002 = \log 2 - 3`], ["Calculamos el valor.", r`\log 2 - 3 = -2{,}70`]], "El pOH es 2,70."),
  "qca8-muydiluido": en("diluido", "¿Cuánto aporta el agua aquí?", [["Restamos al total lo del ácido.", r`1{,}05 \cdot 10^{-7} - 0{,}10 \cdot 10^{-7}`], ["Obtenemos algo menos que en agua pura.", r`9{,}5 \cdot 10^{-8}`]], "El ácido frena un poco al agua."),
  "qca8-nh3": en("nh3", "¿Por qué se divide entre 500?", [["Conservamos los moles.", r`0{,}20 \cdot 25 = c \cdot 500`], ["Despejamos la concentración.", r`c = 0{,}010`]], "El volumen final es el total."),
  "qca8-comercial": en("comercial", "¿Cuántos gramos de NH₃ hay?", [["Pasamos a masa de disolución.", r`10 \cdot 0{,}98 = 9{,}8\ \text{g}`], ["Tomamos el 10 %.", r`0{,}98\ \text{g}`]], "Con 17 g/mol salen 0,058 mol."),
  "qca8-alfa": en("alfa", "¿Sube α y hay menos H⁺?", [["Probamos a dividir c entre 100.", r`\alpha \approx \sqrt{K_a/c}`], ["Vemos que α se multiplica por 10 y el H⁺ se divide entre 10.", r`[\text{H}^+] = \alpha c`]], "La fracción crece, pero de mucha menos cantidad."),
  "qca8-nitrato": en("nitrato", "¿Cómo sé que son fuertes?", [["Buscamos de qué base viene el catión.", r`\text{NaOH}`], ["Buscamos de qué ácido viene el anión.", r`\text{HNO}_3`]], "Los dos están en la lista de fuertes."),
  "qca8-carbonato": en("carbonato", "¿Capta uno o dos H⁺?", [["Contamos sobre todo la primera captación.", r`\text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`], ["Dejamos la segunda, que es mucho menor.", r`\text{HCO}_3^- \rightarrow \text{H}_2\text{CO}_3`]], "Basta la primera para justificar el pH."),
  "qca8-cianuro": en("cianuro", "¿Cómo sé quién gana?", [["Calculamos la constante del anión.", r`K_b(\text{CN}^-) \approx 2 \cdot 10^{-5}`], ["La comparamos con la del catión.", r`K_a(\text{NH}_4^+) \approx 6 \cdot 10^{-10}`]], "Gana el cianuro: sigue básica, pero menos."),
  "qca8-equivalencia": en("equivalencia", "¿No se gasta todo?", [["Gastamos el ácido y la base.", r`\text{HCN} + \text{KOH}`], ["Nos queda la sal disuelta.", r`\text{KCN} + \text{H}_2\text{O}`]], "Y esa sal reacciona con el agua."),
  "qca8-treinta": en("treinta", "¿Qué volumen uso?", [["Sumamos ácido y base.", r`25 + 30 = 55\ \text{mL}`], ["Dividimos lo que sobra.", r`0{,}5 / 55 \approx 9{,}1 \cdot 10^{-3}`]], "Siempre el volumen total."),
  "qca8-viraje5": en("viraje", "¿Y si el pH fuera 6?", [["Miramos el primer intervalo y queda fuera.", r`6 > 5{,}4`], ["Miramos el segundo y queda dentro.", r`4{,}2 < 6 < 6{,}3`]], "Entonces solo serviría el rojo de metilo."),
  "qca8-regula": en("regula", "¿Por qué no vale un ácido fuerte?", [["Miramos su base conjugada.", r`\text{Cl}^-`], ["Vemos que no capta protones.", r`\text{Cl}^- + \text{H}^+ \rightarrow \text{no}`]], "Sin base que capte H⁺ no hay regulación."),
  "qca8-iguales": en("iguales", "¿Y si hubiera diez veces más base?", [["Cambiamos el cociente a 10.", r`\log 10 = 1`], ["Sumamos al pKa.", r`4{,}74 + 1 = 5{,}74`]], "El pH sube una unidad."),
  "qca8-acetico": en("acetico", "¿Por qué no vale el que incluye el 7?", [["Calculamos el pH en la equivalencia.", r`\text{pH} \approx 8{,}7`], ["Vemos que el 7 queda antes del salto.", r`7 < 8{,}7`]], "Manda el pH del punto de equivalencia."),
};
