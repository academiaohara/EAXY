import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const en = (at: number, id: string, question: string, a: string, b: string, result: string): DoubtSection => ({
  at, doubts: [duda(id, question, [{ say: a }, { say: b }], result)],
});

export const DUDAS_TEMA_5: TestDoubts = {
  "qca5-signos": [en(1, "qca5-t-signos", "¿Cómo sé el signo?", "Miramos si la energía entra o sale del gas.", "Lo que entra lo sumamos y lo que sale lo restamos.", "El gas es siempre la referencia.")],
  "qca5-agua": [en(1, "qca5-t-agua", "¿Por qué no se suman?", "El agua gasta energía al empujar.", "Por eso restamos ese trabajo al calor.", "Queda menos energía dentro.")],
  "qca5-plomo": [en(1, "qca5-t-plomo", "¿Qué es c?", "Es el calor que necesitamos para subir 1 °C cada gramo.", "Si es pequeño, con poco calor subimos mucho.", "El plomo se calienta antes.")],
  "qca5-molar": [en(2, "qca5-t-molar", "¿Por qué dividir entre moles?", "La bomba mide el calor de toda la muestra.", "Nos piden el de un solo mol.", "Si hay menos de un mol, el valor molar es mayor.")],
  "qca5-niso4": [en(1, "qca5-t-niso4", "¿Por qué S₈?", "Tomamos la forma estable de cada elemento.", "El azufre sólido está en anillos de ocho.", "Por eso usamos un octavo.")],
  "qca5-hcl": [en(1, "qca5-t-hcl", "¿Por qué medios?", "Queremos un solo mol de producto.", "Aceptamos coeficientes fraccionarios.", "Así la entalpía es por mol.")],
  "qca5-propano": [en(1, "qca5-t-propano", "¿kJ o kJ/mol?", "La entalpía molar la damos por mol.", "El calor de una muestra lo damos en kJ.", "Son cosas distintas.")],
  "qca5-o2": [en(1, "qca5-t-o2", "¿Por qué no son las dos cero?", "La formación la medimos desde los elementos: de O₂ a O₂ no hay cambio.", "La entropía la contamos desde un cristal perfecto a 0 K.", "Tienen orígenes distintos.")],
  "qca5-naftalina": [en(1, "qca5-t-nafta", "¿Qué es sublimar?", "Llamamos así a pasar de sólido a gas.", "Por eso vemos que la entropía sube.", "Al revés, condensar la baja.")],
  "qca5-gas": [en(1, "qca5-t-gas", "¿Y los sólidos?", "Su entropía la vemos pequeña frente a la de un gas.", "Solo contamos los moles de gas para el signo.", "Más gas, más entropía.")],
  "qca5-depende": [en(1, "qca5-t-depende", "¿Cómo de alta?", "Buscamos el punto en que ΔG es cero.", "Dividimos ΔH entre ΔS.", "Por encima de ese valor es espontánea.")],
  "qca5-siempre": [en(1, "qca5-t-siempre", "¿Es rápida entonces?", "La espontaneidad no nos dice la velocidad.", "Puede que necesitemos esperar mucho.", "Solo dice que puede ocurrir.")],
  "qca5-corte": [en(1, "qca5-t-corte", "¿Por qué me salía 0,386?", "Mezclábamos kJ con J.", "Pasamos ΔH a julios antes de dividir.", "Las unidades dan kelvin.")],
  "qca5-k": [en(1, "qca5-t-k", "¿Puede K ser negativa?", "Vemos que una exponencial siempre es positiva.", "Lo negativo puede ser ΔG° o ln K.", "K nunca es negativa.")],
};
