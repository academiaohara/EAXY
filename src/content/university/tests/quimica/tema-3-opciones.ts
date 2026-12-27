import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "qca3-enlace-h": ["Sus H están unidos a N: sí hay puentes.", null, "Aquí el H está unido a F: sí hay puentes.", "Tiene un H unido a O: sí hay puentes."],
  "qca3-fuerzas-cf4": [null, "La molécula es apolar: los dipolos se anulan.", "No tiene ningún hidrógeno.", "Los enlaces covalentes están dentro de la molécula, no entre moléculas."],
  "qca3-yodo": ["Las dos moléculas son apolares.", "No hay hidrógeno en ninguna de las dos.", "Al fundir no se rompe el enlace de la molécula, y además I-I es más débil.", null],
  "qca3-orden-grupo16": ["El H₂ es el de menor punto de ebullición, con solo 2 electrones.", "Está invertida la tendencia de los tres que solo cambian en tamaño.", null, "Olvida los puentes de hidrógeno del agua."],
  "qca3-parejas": ["HF hierve más alto que HCl por los puentes de hidrógeno.", null, "Pone la red iónica por debajo de la molécula.", "El metano tiene menos electrones que el silano."],
  "qca3-duro": [null, "Un sólido iónico conduce cuando está fundido.", "Un metal conduce en estado sólido.", "Un sólido molecular es blando y funde a baja temperatura."],
  "qca3-caras": ["Son las posiciones con átomos, sin descontar lo compartido.", "Es el número de caras del cubo.", "Es el resultado de la celda centrada en el cuerpo.", null],
  "qca3-vertice": ["Es lo que ocurre con un átomo de una cara.", "Es el número de caras del cubo.", null, "Solo se han contado los cubos de una capa."],
  "qca3-hervir": ["El vapor ejerce presión, igual a la exterior.", null, "La presión de vapor no depende de la cantidad de líquido.", "A igual temperatura, el etanol es más volátil que el agua: su presión de vapor es mayor."],
  "qca3-eter": [null, "Las moléculas de éter pesan más que las de agua.", "El éter no forma puentes de hidrógeno entre sus moléculas.", "Al evaporarse no se rompe ningún enlace covalente."],
  "qca3-viscosidad": ["Es la resistencia a aumentar la superficie.", "Es la presión del vapor en equilibrio con el líquido.", "Es la atracción entre el líquido y otra superficie.", null],
  "qca3-menisco": ["La densidad no decide la curvatura.", "La presión de vapor no interviene en la forma de la superficie.", null, "La forma no sale de la electronegatividad, sino de las atracciones entre líquido y pared."],
  "qca3-sublimar": ["Así se llegaría a presiones muy altas, lejos del vapor.", null, "La curva sólido-líquido separa sólido de líquido, no de vapor.", "Al subir la presión se va hacia las fases condensadas."],
  "qca3-pendiente": [null, "Si fuera así, la pendiente sería positiva.", "Eso decide dónde cae la línea de 1 atm, no la inclinación.", "La masa molar no decide la pendiente."],
};
