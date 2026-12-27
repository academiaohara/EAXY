import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "qca5-signos": ["Se ha contado el calor como si entrara.", "Se han puesto los signos al revés.", null, "Los dos se han tomado como salida de energía."],
  "qca5-agua": ["Se ha sumado el trabajo que el agua hace.", null, "Falta restar el trabajo.", "Eso es solo el trabajo."],
  "qca5-plomo": ["Con mayor c sube menos.", "Solo pasaría con el mismo c.", "Las masas son iguales: basta comparar c.", null],
  "qca5-molar": [null, "Es el calor de la muestra, sin pasarlo a un mol.", "Se ha dividido entre los gramos.", "Es la subida de temperatura."],
  "qca5-niso4": ["Parte de compuestos, no de elementos.", "Parte de iones disueltos.", null, "Parte de átomos gaseosos, que no son la forma estable."],
  "qca5-hcl": ["Parte de iones en disolución.", null, "Forma dos moles.", "Parte de átomos sueltos."],
  "qca5-propano": ["Las unidades son de calor molar y el número no sale.", "Se ha dividido el calor molar entre 2,5, sin pasar a moles.", "Se ha multiplicado 2,5 como si fueran moles.", null],
  "qca5-o2": [null, "S° no es cero a 298 K.", "Los valores están cambiados.", "Su formación es cero."],
  "qca5-naftalina": ["De sólido a gas la entropía sube.", "Al fundir sube.", null, "Al evaporar sube."],
  "qca5-gas": ["Los moles de gas bajan de 4 a 2.", "Bajan de 3 a 2.", "El gas desaparece y S baja.", null],
  "qca5-depende": ["No: ΔH positivo se opone.", null, "A T alta gana TΔS.", "A T baja domina ΔH, que es positivo."],
  "qca5-siempre": [null, "También lo es a T baja.", "También lo es a T alta.", "Equilibrio exige ΔG = 0."],
  "qca5-corte": ["No se han igualado J y kJ.", "Se ha dividido al revés.", null, "Es la temperatura estándar, no la de cambio."],
  "qca5-k": ["Una constante nunca es negativa.", "Eso pasaría con ΔG° negativa.", "K es pequeña, pero no nula.", null],
};
