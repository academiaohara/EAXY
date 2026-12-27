import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca8-${slug}`, setId: "qca8-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca8-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI8: ExerciseDoubts[] = [
  ejercicio(0, "conceptos", [
    ["¿Cómo sé que capta y no cede?", [["Comparamos OH⁻ con lo que hay al otro lado: tiene un H más."]], "Ha ganado un H⁺, así que es la base."],
    ["¿Qué significa anfótero?", [["Pedimos que la especie pueda hacer los dos papeles.", r`\text{H}_2\text{CO}_3 \leftarrow \text{HCO}_3^- \rightarrow \text{CO}_3^{2-}`]], "Aquí miramos primero el papel de base."],
    ["¿Puede ceder un ion con carga negativa?", [["Si le queda un H, podemos quitárselo y la carga baja otra unidad."]], "Sí: pasa de −1 a −2."],
    ["¿Y el Na⁺ no influye?", [["El Na⁺ viene de una base fuerte y lo vemos sin reaccionar con el agua."]], "Quien fabrica el OH⁻ es el carbonato."],
  ]),
  ejercicio(1, "diluido", [
    ["¿Por qué se multiplica por 2?", [["Cada unidad de Ca(OH)₂ nos da dos iones.", r`\text{Ca(OH)}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{OH}^-`]], "Hay el doble de OH⁻ que de base."],
    ["¿Por qué 14 más el logaritmo?", [["Cambiamos el signo del pOH al restarlo de 14.", r`14 - (-\log 0{,}002) = 14 + \log 0{,}002`]], "Como el logaritmo es negativo, sale menor que 14."],
    ["¿De dónde sale esa ecuación?", [["Igualamos cargas positivas y negativas.", r`[\text{H}^+] = [\text{Cl}^-] + [\text{OH}^-]`]], "El cloruro aporta c y el agua el resto."],
    ["¿No vale sumar 10⁻⁷ y 10⁻⁸?", [["Si lo sumamos, olvidamos que el ácido frena al agua y sale 6,96.", r`10^{-7} + 10^{-8} = 1{,}1 \cdot 10^{-7}`]], "El agua aporta algo menos de 10⁻⁷: por eso resolvemos la ecuación."],
    ["¿Por qué no es pH 8?", [["Añadimos ácido al agua: el pH no puede pasar de 7."]], "Sería una disolución básica, y eso no puede ser."],
  ]),
  ejercicio(2, "vinagre", [
    ["¿Por qué aquí no hay tabla?", [["La sosa se disocia entera: no tenemos equilibrio."]], "La concentración de OH⁻ es la de la base."],
    ["¿Dónde ha ido el c − x?", [["Suponemos que x es muy pequeña frente a c.", r`0{,}1 - x \approx 0{,}1`]], "Así evitamos la ecuación de segundo grado."],
    ["¿Qué pasa si sale más del 5 %?", [["Volvemos atrás y resolvemos sin aproximar."]], "Aquí sale 1,3 %, así que la damos por buena."],
    ["¿Y si resuelvo la ecuación completa?", [["Sin aproximar obtenemos un valor casi igual.", r`\text{pH} \approx 2{,}88`]], "La diferencia es de una centésima: las dos formas valen."],
  ]),
  ejercicio(3, "aspirina", [
    ["¿Por qué 0,100 y no 100?", [["La molaridad la medimos en moles por litro.", r`100\ \text{mL} = 0{,}100\ \text{L}`]], "El volumen va en litros."],
    ["¿Qué es x?", [["Llamamos x a lo que se ioniza.", r`[\text{H}^+] = [\text{A}^-] = x`]], "Del ácido quedan c − x."],
    ["¿Por qué no aproximo?", [["Podemos aproximar: sale 3,1 % y queda dentro del margen.", r`\sqrt{K_a\, c} \approx 8{,}56 \cdot 10^{-4}`]], "La ecuación completa nos da la cifra más fina."],
    ["¿Cuál de las dos raíces tomo?", [["La otra raíz la descartamos porque es negativa."]], "Una concentración no puede ser menor que cero."],
    ["¿α es un porcentaje?", [["Es una fracción; la multiplicamos por 100.", r`0{,}030 \cdot 100 = 3{,}0`]], "Se ioniza el 3,0 %."],
  ]),
  ejercicio(4, "nh3", [
    ["¿Puedo dejar los volúmenes en mL?", [["Sí, porque dividimos mL entre mL."]], "Las unidades de volumen se van."],
    ["¿Por qué x es OH⁻ y no H⁺?", [["La base capta un H del agua y nos deja OH⁻.", r`\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-`]], "Con Kb siempre calculamos OH⁻."],
    ["¿4,2 % no está muy justo?", [["Lo comparamos con el 5 % y queda por debajo.", r`\dfrac{4{,}2 \cdot 10^{-4}}{0{,}010} = 0{,}042`]], "Sin aproximar saldría pH 10,62: el mismo 10,6."],
    ["¿Por qué no es 3,4 el pH?", [["Ese número es el pOH, y lo restamos de 14."]], "Una base tiene pH mayor que 7."],
  ]),
  ejercicio(5, "comercial", [
    ["¿Para qué sirve la densidad?", [["Con ella pasamos de volumen a masa de disolución.", r`10 \cdot 0{,}98 = 9{,}8\ \text{g}`]], "El 10 % se aplica a la masa, no al volumen."],
    ["¿De dónde sale el 17?", [["Sumamos un N y tres H.", r`14 + 3 \cdot 1 = 17`]], "Es la masa molar del amoniaco."],
    ["¿Hace falta la tabla?", [["Es la misma de siempre: c − x, x, x. La resumimos en la raíz."]], "Con Kb pequeña usamos la aproximación."],
    ["¿Por qué 14 más el logaritmo?", [["Calculamos primero el pOH y lo restamos.", r`14 - 2{,}99 = 11{,}01`]], "Redondeamos a 11,0."],
    ["¿Por qué α es menor que en el problema anterior?", [["Tenemos una disolución más concentrada."]], "Cuanto más concentrada, menor fracción se ioniza."],
  ]),
  ejercicio(6, "sal", [
    ["¿Cómo descarto las otras dos?", [["Vemos que KCl viene de dos fuertes y que en NH₄Cl reacciona el NH₄⁺, que da H₃O⁺."]], "Buscamos pH mayor que 7."],
    ["¿Qué hace el K⁺?", [["El K⁺ lo dejamos fuera: viene de una base fuerte."]], "Solo se hidroliza el acetato."],
    ["¿Por qué 14 − 9,23?", [["Ese número es el pOH que queremos.", r`14 - 9{,}23 = 4{,}77`]], "x es la concentración de OH⁻."],
    ["¿Por qué no uso Ka directamente?", [["Quien reacciona es la base conjugada, y necesitamos su constante."]], "Kb se saca de Kw entre Ka."],
    ["¿Puedo olvidar el + x?", [["Lo sumamos, pero es diminuto frente a 0,52."]], "No cambia el resultado."],
  ]),
  ejercicio(7, "matraz", [
    ["¿Qué es un mmol?", [["Si multiplicamos M por mL obtenemos milimoles."]], "Es la milésima parte de un mol."],
    ["¿Sirve esta cuenta con cualquier ácido?", [["Solo si contamos los H que cede. Con H₂SO₄ habría que dividir entre 2."]], "HCl tiene un H: va uno a uno."],
    ["¿Por qué cambia de color justo ahí?", [["En la equivalencia el pH salta y atravesamos su viraje, de 8,2 a 10."]], "Una gota de más ya la vuelve rosa."],
  ]),
  ejercicio(8, "hcn", [
    ["¿Por qué no es pH 1?", [["El HCN es débil: casi no lo vemos ionizado."]], "Con Ka tan pequeña hay muy pocos H⁺."],
    ["¿De dónde sale 56,1?", [["Sumamos las masas del KOH.", r`39{,}1 + 16 + 1 = 56{,}1`]], "Es su masa molar."],
    ["¿Por qué se forman 0,040 mol?", [["Cada HCN que neutralizamos deja un KCN."]], "La relación es uno a uno."],
    ["¿Por qué la concentración sigue siendo 0,10?", [["Añadimos sólido: el volumen no cambia."]], "Mismos moles en el mismo volumen."],
    ["¿Puedo aproximar con esta Kb?", [["Comprobamos la fracción y sale 1,5 %."]], "Está por debajo del 5 %."],
    ["¿No debería dar 7 al neutralizar?", [["Nos queda CN⁻, que es una base."]], "Solo da 7 con ácido y base fuertes."],
  ]),
  ejercicio(9, "acetico", [
    ["¿Por qué sumo x al final?", [["La tabla nos da c − x en el equilibrio.", r`K_a = \dfrac{x^2}{c - x}`]], "Al despejar c aparece el + x. Si lo despreciamos sale 0,056 M, también admisible."],
    ["¿Uso c o c − x para la masa?", [["Pesamos todo lo que echamos, ionizado o no."]], "La masa sale de la concentración inicial."],
    ["¿Por qué x es 10⁻³?", [["Lo leemos del pH.", r`x = 10^{-3{,}0}`]], "x es la concentración de H⁺."],
    ["¿No bastaría neutralizar los H⁺ que hay?", [["Al quitarlos, el equilibrio nos da más."]], "Se acaba neutralizando todo el ácido."],
    ["¿Por qué sumo 400 y 22,6?", [["Ahora añadimos la base disuelta, con su volumen."]], "El acetato queda más diluido."],
    ["¿De dónde sale 5,56 · 10⁻¹⁰?", [["Dividimos Kw entre Ka.", r`\dfrac{10^{-14}}{1{,}8 \cdot 10^{-5}}`]], "Es la Kb del acetato."],
    ["¿Qué indicador serviría aquí?", [["Buscamos uno que vire cerca de 8,7."]], "La fenolftaleína."],
  ]),
  ejercicio(10, "indicadores", [
    ["¿Tiene que estar el pH en el centro?", [["Nos basta con que el cambio de color ocurra en ese tramo."]], "El bromocresol sirve aunque el 5 quede cerca de su borde."],
    ["¿Pueden servir dos indicadores?", [["Sí: comprobamos que los dos intervalos contienen el 5."]], "La afirmación niega uno que sí sirve."],
  ]),
  ejercicio(11, "curva", [
    ["¿Cómo sé quién sobra?", [["Comparamos los milimoles.", r`2{,}5 > 2{,}0`]], "Hay más ácido que base."],
    ["¿Por qué entre 45?", [["Sumamos los dos líquidos.", r`25 + 20 = 45`]], "El H⁺ sobrante está en todo el volumen."],
    ["¿Ya pasamos la equivalencia?", [["La alcanzamos con 25 mL y hemos añadido 30."]], "Sí: manda el OH⁻."],
    ["¿Cuento el NaCl?", [["No lo contamos: viene de dos fuertes."]], "No cambia el pH."],
    ["¿Por qué salta tanto de 1,95 a 11,96?", [["Entre medias atravesamos el salto de la curva."]], "Cerca de la equivalencia pocos mL cambian mucho el pH."],
  ]),
  ejercicio(12, "regula", [
    ["¿Por qué uso moles y no molaridades?", [["Dividimos las dos por el mismo volumen.", r`\dfrac{0{,}30 / 1}{0{,}20 / 1} = 1{,}5`]], "El cociente sale igual."],
    ["¿Cuánto es log 1,5?", [["Lo calculamos y lo sumamos.", r`\log 1{,}5 = 0{,}18`]], "De 4,74 pasamos a 4,92."],
    ["¿Cuál de las dos especies baja?", [["Restamos la sosa al ácido.", r`0{,}20 - 0{,}05 = 0{,}15`]], "La base gasta el ácido."],
    ["¿Y en agua pura?", [["Con 0,05 mol en un litro tendríamos pOH bajo.", r`\text{pH} = 14 + \log 0{,}05 = 12{,}70`]], "La reguladora evita ese salto."],
  ]),
  ejercicio(13, "preparar", [
    ["¿Por qué 9,26?", [["Restamos a 14 el pKb.", r`14 - 4{,}74 = 9{,}26`]], "El par ácido es el ion amonio."],
    ["¿Quién va arriba?", [["Ponemos siempre la base en el numerador.", r`\log \dfrac{n(\text{NH}_3)}{n(\text{NH}_4^+)}`]], "Es la forma de Henderson y Hasselbalch."],
    ["¿Cómo quito el logaritmo?", [["Elevamos 10 a los dos lados.", r`10^{-0{,}26} \approx 0{,}556`]], "Queda el cociente."],
    ["¿Cuántos moles de NH₃ hay?", [["Multiplicamos volumen por concentración.", r`0{,}500 \cdot 0{,}10 = 0{,}050`]], "Con ellos despejamos el amonio."],
    ["¿Es razonable la masa?", [["Comprobamos el cociente.", r`\dfrac{0{,}050}{0{,}090} \approx 0{,}556`]], "Coincide con el que hace falta."],
  ]),
];
