import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "qca1-formula-sal": ["Con un ion de cada sobra una carga positiva.", null, "Los subíndices están cambiados: daría +9 y −4.", "Ese es el sulfuro de aluminio, sin oxígeno."],
  "qca1-moles-atomos": ["Son los moles de ácido, no de átomos de oxígeno.", "Serían los de un mol entero de ácido.", null, "Falta multiplicar por 4: has usado solo 2."],
  "qca1-porcentaje": ["Es la proporción en número de átomos, no en masa.", "Es la proporción de átomos de H, no la masa de N.", "Es el porcentaje de hidrógeno.", null],
  "qca1-empirica": [null, "Sería para una masa molar de 90.", "Es la empírica, de masa 30.", "Se han multiplicado C y O, pero no el H."],
  "qca1-combustion": ["Falta multiplicar por 2 los moles de agua.", "La proporción 3 : 8 no es 1 : 2.", null, "Se han cambiado el carbono y el hidrógeno."],
  "qca1-propano": [null, "Los 8 hidrógenos forman 4 moléculas de agua, no 1.", "3 es el coeficiente del $\\mathrm{CO_2}$.", "Cada agua se lleva 2 hidrógenos: son 4, no 8."],
  "qca1-riqueza": ["No se ha aplicado la riqueza.", null, "Se ha usado el 20 % de impurezas.", "Se ha dividido entre 0,80 en vez de multiplicar."],
  "qca1-limitante": ["El $\\mathrm{N_2}$ no es el que se acaba: con 9 de $\\mathrm{H_2}$ solo reaccionan 3.", "El $\\mathrm{N_2}$ está en exceso.", "Falta la proporción 2 de $\\mathrm{NH_3}$ por 3 de $\\mathrm{H_2}$.", null],
  "qca1-claus": ["14,1 g es el $\\mathrm{O_2}$ gastado, no el que sobra.", "0,39 no es la masa de $\\mathrm{S_8}$.", null, "El $\\mathrm{H_2S}$ se gasta entero: lo que sobra es $\\mathrm{O_2}$."],
  "qca1-hierro": [null, "El oxígeno no limita: su cociente es mayor.", "83,3 g de $\\mathrm{O_2}$ no salen de restar el oxígeno gastado.", "El sobrante es correcto, pero el rendimiento no."],
  "qca1-saturada": ["La saturación se define a una temperatura.", null, "También depende del disolvente y de la temperatura.", "Agitar acelera, pero no cambia la solubilidad."],
  "qca1-diluir": ["La coma está corrida un lugar.", "Se ha usado 0,48 M en la cuenta.", null, "Sobra un cero: daría 3 M."],
  "qca1-comercial": ["Se ha olvidado la densidad.", "Esa es la densidad, no la molaridad.", "Se ha dividido la densidad por M sin el porcentaje.", null],
};
