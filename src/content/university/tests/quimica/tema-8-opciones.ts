import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_8: Record<string, OptionWhy> = {
  "qca8-papeles": ["Se han invertido los papeles: el OH⁻ capta H⁺.", null, "El HCN cede el H⁺: es el ácido.", "El agua aparece como producto: es el ácido conjugado del OH⁻."],
  "qca8-anfotero": ["No tiene H que ceder y, como base, no capta H⁺ en agua.", "Solo puede ceder H⁺: es un ácido.", null, "No tiene H que ceder: solo actúa de base."],
  "qca8-calcio": [null, "Se ha usado 0,001 M de OH⁻, sin contar los dos.", "Se ha confundido 0,001 con 0,1 M.", "Ese es el pOH."],
  "qca8-muydiluido": ["Un ácido no puede dar una disolución básica.", "Se ha ignorado el ácido añadido.", "Se ha confundido la concentración con 10⁻⁶.", null],
  "qca8-nh3": ["Ese es el pOH, falta restarlo de 14.", "Se ha tratado como base fuerte.", null, "Falta la raíz: se ha tomado Kb por c como [OH⁻]."],
  "qca8-comercial": ["Ese es el pOH.", null, "Se ha olvidado la raíz: Kb por c no es [OH⁻].", "Se ha tratado como base fuerte."],
  "qca8-alfa": [null, "Al diluir, la fracción ionizada crece, no baja.", "Hay menos H⁺ por litro, así que el pH sube.", "α depende de la concentración; la que no cambia es la constante."],
  "qca8-nitrato": ["El ion sodio viene de una base fuerte: no reacciona.", "El NO₃⁻ viene de HNO₃, fuerte: no reacciona.", null, "Es una sal soluble y se disocia del todo."],
  "qca8-carbonato": ["El ion sodio no toca el pH; explica que no sea ácida, no que sea básica.", "Un catión no capta H⁺.", "El oxígeno de la fórmula no decide nada.", null],
  "qca8-cianuro": ["El NH₄⁺ es un ácido, no una base.", null, "Se hidrolizan los dos, pero en sentidos opuestos.", "El cianuro es más fuerte como base que el amonio como ácido: queda básica."],
  "qca8-equivalencia": ["Neutralizado no significa neutro: la sal reacciona.", "Ya no queda HCN sin neutralizar.", null, "El K⁺ viene de una base fuerte y no cambia el pH."],
  "qca8-treinta": [null, "7 es el pH a los 25 mL, no a los 30.", "Ese sería el pH de NaOH 0,10 M sin diluir.", "Ese es el pOH."],
  "qca8-viraje5": ["El rojo de metilo también contiene el 5.", null, "El bromocresol también contiene el 5.", "Los dos intervalos contienen el 5."],
  "qca8-regula": ["Ácido fuerte: el cloruro no capta H⁺.", null, "Base fuerte con sal neutra: no hay par débil.", "Ácido fuerte: el nitrato no capta H⁺."],
  "qca8-iguales": ["7 es el agua pura, no esta mezcla.", "Ese sería el par de pKa 9,26.", null, "No se divide el pKa entre dos."],
  "qca8-acetico": ["Cambiaría mucho antes de la equivalencia.", "Cambiaría antes de terminar de neutralizar.", "Queda por debajo del salto de este ácido débil.", null],
};
