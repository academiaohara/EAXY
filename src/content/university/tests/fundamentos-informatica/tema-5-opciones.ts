import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 5 (El ordenador: hardware y redes), en el orden de `options`. */
export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "i5-programa": ["Los datos con los que trabaja el programa también están en ella.", "Las instrucciones también: la CPU las lee de ahí.", null, "Eso lo hace el disco; la memoria principal se borra al apagar."],
  "i5-partes-cpu": [null, "Son tipos de memoria.", "Son los tres buses, que unen la CPU con el resto.", "La memoria y los periféricos están fuera de la CPU."],
  "i5-ciclo": ["La instrucción ya está en la memoria principal.", "Eso, si toca, es parte de la ejecución.", "Eso es el ciclo de ejecución.", null],
  "i5-ghz": ["Se ha multiplicado por los ciclos en vez de dividir.", null, "Son los ciclos, no las instrucciones.", "Un GHz son mil millones, no un millón."],
  "i5-lineas": [null, "Es 2 por 10; hay que elevar 2 a 10.", "Es la dirección de la última, porque se empieza en 0.", "Es 10 al cuadrado; la base es 2."],
  "i5-rom": ["Es al revés.", "Los ficheros están en el disco, y la ROM es pequeña.", null, "La ALU solo hace operaciones."],
  "i5-bus-direcciones": ["Eso va por el bus de control.", "Eso va por el bus de datos.", "Esa identifica al ordenador en una red; no tiene que ver con los buses.", null],
  "i5-lectura": ["El 7 va de la CPU a la memoria, no al revés.", null, "Por el bus de direcciones solo va la posición.", "La orden sale de la CPU."],
  "i5-orden": ["Los registros son los más rápidos, y están detrás.", "Está justo al revés.", null, "Los registros van antes que la caché, y la RAM, antes que el SSD."],
  "i5-ssd": [null, "Así funciona el disco duro.", "Así funcionan el CD, el DVD y el Blu-ray.", "La RAM se borra sin corriente; el SSD no la necesita."],
  "i5-descarga": ["Se ha dividido 200 entre 80 sin pasar de bits a bytes.", "Es 200 entre 8: falta usar la velocidad.", "Son los 1600 Mb del fichero entre 10, y hay que dividirlos entre 80.", null],
  "i5-periferico": ["Aunque esté dentro de la caja, se usa a través de la entrada/salida.", null, "Es un periférico remoto, de salida.", "Es un periférico de entrada."],
  "i5-entrada-salida": ["Los tres son solo de entrada.", "Los tres son solo de salida.", null, "El escáner es de entrada y el proyector, de salida."],
  "i5-router": ["Une equipos de la misma red.", null, "Traduce nombres; no une redes.", "Sirve para enchufar periféricos."],
  "i5-alcance": [null, "Una LAN abarca una casa o un edificio.", "Una WAN une redes lejanas.", "No es un tipo de red, sino el servicio que traduce nombres."],
  "i5-ip-valida": ["Solo tiene tres números.", "300 no cabe en 8 bits.", "Tiene cinco números.", null],
  "i5-mascara": ["El tercer número es 9, no 8.", null, "El segundo número es 17, no 16.", "No coincide ninguno de los tres primeros."],
  "i5-dns": ["Eso lo hace un switch.", "Eso lo hace un punto de acceso.", null, "Eso lo hace un antivirus."],
};
