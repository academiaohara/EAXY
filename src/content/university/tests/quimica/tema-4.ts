import type { TestQuestion } from "../types";

const r = String.raw;
const q = (id: string, lesson: string, text: string, options: [string, string, string, string], answer: TestQuestion["answer"], steps: [string, string?][]): TestQuestion => ({
  id: `qca4-${id}`, lesson, q: text, options, answer, steps: steps.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })),
});

export const TEMA_4: TestQuestion[] = [
  q("densidad", "gas-ideal-densidad", "Un gas ideal de masa molar 29 g/mol está a 30 °C y 2 atm. ¿Cuál es su densidad?",
    [r`$1{,}17$ g/L`, r`$2{,}33$ g/L`, r`$23{,}6$ g/L`, r`$14{,}5$ g/L`], 1, [
      ["La densidad sale de la ecuación del gas:", r`d = \dfrac{PM}{RT}`],
      ["Con la temperatura en kelvin:", r`d = \dfrac{2 \cdot 29}{0{,}082 \cdot 303} \approx 2{,}33`],
    ]),
  q("real", "gas-ideal-densidad", "¿En qué condiciones se parece más un gas real a un gas ideal?",
    ["Temperatura alta y presión alta", "Temperatura baja y presión alta", "Temperatura alta y presión baja", "Temperatura baja y presión baja"], 2, [
      ["El modelo supone moléculas sin atracciones ni tamaño."],
      ["A presión baja están separadas y a temperatura alta las atracciones apenas pesan."],
    ]),
  q("estados", "gas-ideal-densidad", "Una cantidad fija de gas duplica su temperatura en kelvin y se reduce a la mitad de volumen. ¿Qué hace la presión?",
    ["No cambia", "Se duplica", "Se reduce a la cuarta parte", "Se multiplica por 4"], 3, [
      ["Con los mismos moles se comparan los dos estados:", r`P_2 = P_1 \dfrac{V_1 T_2}{V_2 T_1}`],
      ["Cada cambio aporta un factor dos:", r`P_2 = P_1 \cdot 2 \cdot 2 = 4P_1`],
    ]),
  q("he-n2-agua", "mezclas-dalton", r`En 5 L a 27 °C se meten 2 mol de He, 3 mol de $\text{N}_2$ y 5 mol de agua. La presión de vapor del agua es 0,035 atm. ¿Cuál es la presión total?`,
    [r`Unas $49{,}2$ atm`, r`Unas $24{,}6$ atm`, r`Unas $14{,}8$ atm`, r`Unas $9{,}9$ atm`], 1, [
      ["El agua como gas daría 24,6 atm, muy por encima de su tope: condensa."],
      ["Quedan el helio y el nitrógeno, más el poco vapor:", r`P_T = 9{,}84 + 14{,}76 + 0{,}035 \approx 24{,}6`],
    ]),
  q("volumen-masa", "mezclas-dalton", r`Una mezcla tiene el mismo número de moles de $\text{H}_2$ y de $\text{O}_2$. ¿Qué afirmación es correcta?`,
    ["Cada gas es el 50 % en volumen", "Cada gas es el 50 % en masa", "El oxígeno ejerce más presión", "El hidrógeno ocupa menos volumen"], 0, [
      ["El porcentaje en volumen va con la fracción molar:", r`x = 0{,}5`],
      ["La presión parcial también depende solo de los moles, no de la masa molar."],
    ]),
  q("anadir-inerte", "mezclas-dalton", "A volumen y temperatura fijos se añade helio a un recipiente con nitrógeno. ¿Qué le pasa al nitrógeno?",
    ["Su presión parcial baja", "Su presión parcial sube", "Su presión parcial no cambia", "Su fracción molar no cambia"], 2, [
      ["La presión parcial depende de sus moles, el volumen y la temperatura:", r`P_{\text{N}_2} = \dfrac{n_{\text{N}_2}RT}{V}`],
      ["Al añadir helio no cambia ninguna de esas tres cosas."],
    ]),
  q("sobre-agua", "gas-recogido-sobre-agua", "Se recoge un gas sobre agua y se calculan sus moles con la presión total medida. ¿Qué ocurre con la masa molar deducida de la masa del gas seco?",
    ["Sale demasiado baja", "Sale demasiado alta", "Sale correcta", "Depende del volumen"], 0, [
      ["La presión total incluye el vapor, así que salen moles de más:", r`n = \dfrac{P V}{RT}`],
      ["Al dividir la masa entre más moles, la masa molar queda por debajo:", r`M = \dfrac{m}{n}`],
    ]),
  q("masa-molar", "gas-recogido-sobre-agua", "Sobre agua se recogen 34,8 mL de gas a 22,6 °C y 0,895 atm; el gas seco pesa 114,6 mg. La presión de vapor es 20 mmHg. ¿Cuál es su masa molar?",
    [r`$86{,}6$ g/mol`, r`$89{,}2$ g/mol`, r`$91{,}9$ g/mol`, r`$7{,}03$ g/mol`], 2, [
      ["Se quita el vapor de la presión medida:", r`P = 0{,}895 - \dfrac{20}{760} \approx 0{,}869`],
      ["Con esa presión se cuentan los moles y se divide:", r`M = \dfrac{mRT}{PV} \approx 91{,}9`],
    ]),
  q("pv-depende", "gas-recogido-sobre-agua", "¿De qué depende la presión de vapor de un líquido puro?",
    ["Del volumen del recipiente", "De la cantidad de líquido", "De los otros gases presentes", "De la temperatura"], 3, [
      ["Es la presión del vapor en equilibrio con su líquido, y ese equilibrio cambia al calentar."],
      ["Mientras quede líquido, ni el volumen ni la cantidad la alteran."],
    ]),
  q("expandir-seco", "grado-saturacion", "Un gas saturado de vapor, ya sin líquido, se expande a cuatro veces su volumen a temperatura constante. ¿Qué grado de saturación queda?",
    ["100 %", "25 %", "50 %", "75 %"], 1, [
      ["Sin líquido, la presión del vapor cae con el volumen:", r`P = \dfrac{P_v}{4}`],
      ["Se compara con el tope:", r`\dfrac{P}{P_v} \cdot 100 = 25`],
    ]),
  q("expandir-liquido", "grado-saturacion", "Un recipiente con agua líquida y vapor duplica su volumen a temperatura constante y sigue quedando líquido. ¿Cuál es la presión del vapor?",
    ["La mitad que antes", "La misma que antes", "El doble que antes", "Nula"], 1, [
      ["Parte del líquido se evapora y el vapor vuelve a saturar."],
      ["Con líquido presente:", r`P_{vapor} = P_v`],
    ]),
  q("cabe", "grado-saturacion", "Si toda el agua fuera gas ejercería 40 mmHg, y su presión de vapor es 24 mmHg. ¿Qué hay en equilibrio?",
    ["Solo vapor, a 40 mmHg", "Solo líquido, sin vapor", "Líquido y vapor a 40 mmHg", "Líquido y vapor a 24 mmHg"], 3, [
      ["El vapor no puede pasar de su presión de vapor:", r`40 > 24`],
      ["El exceso condensa y el resto queda en el tope."],
    ]),
  q("comprimir", "comprimir-con-vapor", "Un gas saturado de agua se comprime a la mitad de volumen a temperatura constante. ¿Qué afirmación es correcta?",
    ["La presión total se duplica", "La presión del vapor se duplica", "La del gas seco se duplica", "La total no cambia"], 2, [
      ["El gas seco conserva sus moles:", r`P_2V_2 = P_1V_1`],
      ["El vapor ya estaba en el tope: su presión sigue igual y condensa la mitad."],
    ]),
  q("enlace", "comprimir-con-vapor", "Una mezcla de nitrógeno y vapor se comprime y parte del vapor condensa. ¿Con qué se relacionan los volúmenes inicial y final?",
    ["Con las presiones del nitrógeno", "Con las presiones totales", "Con las presiones del vapor", "Con las presiones de vapor"], 0, [
      ["Para comparar dos estados hace falta un gas con los mismos moles."],
      ["El nitrógeno no condensa:", r`\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`],
    ]),
];
