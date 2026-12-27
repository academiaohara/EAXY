import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "qca4-densidad": ["Es la densidad a 1 atm: falta el factor de la presión.", null, "Se ha usado la temperatura en grados Celsius.", "Es la masa molar entre la presión: faltan R y T."],
  "qca4-real": ["La presión alta junta las moléculas y su tamaño ya cuenta.", "Es el peor caso: moléculas juntas y lentas.", null, "Al bajar la temperatura, las atracciones pesan más."],
  "qca4-estados": ["Los dos efectos no se compensan: ambos suben la presión.", "Falta uno de los dos factores.", "Se han invertido los dos factores.", null],
  "qca4-he-n2-agua": ["Se ha tratado toda el agua como gas.", null, "Es solo la presión parcial del nitrógeno.", "Es solo la presión parcial del helio, casi."],
  "qca4-volumen-masa": [null, "Con los mismos moles, el oxígeno pesa 16 veces más.", "A igual número de moles, las presiones parciales son iguales.", "Los dos gases ocupan todo el recipiente."],
  "qca4-anadir-inerte": ["El helio no quita sitio: el volumen del nitrógeno es todo el recipiente.", "Lo que sube es la presión total.", null, "Hay más moles en total, así que su fracción baja."],
  "qca4-sobre-agua": [null, "Es al revés: sobran moles en el denominador.", "El vapor de agua aporta parte de la presión medida.", "El sentido del error es siempre el mismo, sea cual sea el volumen."],
  "qca4-masa-molar": ["Se ha sumado la presión de vapor en vez de restarla.", "Es lo que sale sin restar la presión de vapor.", null, "Se ha usado la temperatura en grados Celsius."],
  "qca4-pv-depende": ["Al cambiar el volumen se evapora o condensa hasta recuperar la misma presión.", "Basta con que quede una gota.", "Los otros gases suman su presión, pero no cambian la del vapor.", null],
  "qca4-expandir-seco": ["Solo seguiría saturado si quedara líquido.", null, "El volumen se multiplica por cuatro, no por dos.", "Es lo que ha bajado, no lo que queda."],
  "qca4-expandir-liquido": ["Eso pasaría sin líquido que se evapore.", null, "Al aumentar el volumen la presión no puede subir.", "Sigue habiendo equilibrio con el líquido."],
  "qca4-cabe": ["Supera el tope: no es posible en equilibrio.", "Un líquido siempre tiene vapor encima.", "Con líquido, el vapor está justo en su presión de vapor.", null],
  "qca4-comprimir": ["Solo se duplica la parte del gas seco.", "El vapor no puede superar su tope.", null, "El gas seco aumenta su presión."],
  "qca4-enlace": [null, "La total incluye un vapor que cambia de moles.", "Los moles de vapor no se conservan en el gas.", "Solo dependen de la temperatura: no dicen nada del volumen."],
};
