import { renglones } from "@/components/lesson/notebook/uni-inf/tema6";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 6. Sistemas operativos: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_6: TestDoubts = {
  "i6-funcion": [en(2, "i6-fu-participa", "¿El S.O. no participa en ese cálculo?", [["Le pedimos CPU y memoria para la hoja de cálculo.", renglones("S.O.: turnos y RAM")], ["La cuenta la hacemos con la aplicación.", renglones("aplicación: media")]], "Ayuda a que se ejecute, pero no la hace él.")],
  "i6-tiempo-real": [en(2, "i6-ti-rapido", "¿No basta con un ordenador rápido?", [["Con uno rápido contestamos a tiempo casi siempre.", renglones("9999 veces de 10000")], ["Aquí no podemos fallar ni una.", renglones("airbag: siempre")]], "No: hace falta la garantía, no solo la velocidad.")],
  "i6-cadena": [en(2, "i6-ca-varios", "¿Y si hay dos sistemas instalados?", [["En ese caso, el gestor nos pregunta cuál queremos.", renglones("1) Windows", "2) Linux")], ["Con la respuesta cargamos el núcleo elegido.", renglones("núcleo de Linux")]], "El orden es el mismo, con una pregunta en medio.")],
  "i6-uefi": [en(1, "i6-ue-firmware", "¿Qué es el firmware?", [["Lo encontramos guardado en la placa base.", renglones("ROM de la placa")], ["Es lo primero que ejecutamos al encender.", renglones("comprueba y arranca")]], "El programa que comprueba el hardware y busca el sistema.")],
  "i6-proceso": [en(2, "i6-pr-varios", "¿Un programa puede ser varios procesos?", [["Lo abrimos dos veces.", renglones("navegador (1)", "navegador (2)")], ["Cada uno lo tenemos en marcha por su lado.", renglones("un programa; dos procesos")]], "Sí, los que se abran.")],
  "i6-turnos": [en(2, "i6-tu-ultimo", "¿El último turno dura los 10 ms?", [["Restamos lo que ya ha hecho en tres turnos.", r`35 - 30 = 5\ \text{ms}`], ["Al terminar, le damos la CPU al siguiente.", renglones("turno 4: 5 ms")]], "No: solo los 5 ms que le faltaban.")],
  "i6-cuando-acaba": [en(2, "i6-cu-b", "¿Y cuándo acaba B?", [["Buscamos su último turno: es el cuarto.", r`\text{A},\ \text{B},\ \text{A},\ \text{B}`], ["Contamos los cuatro.", r`4 \cdot 20 = 80\ \text{ms}`]], "A los 80 ms.")],
  "i6-nucleos": [en(2, "i6-nu-limite", "¿Qué limita entonces el número?", [["Cada proceso que abrimos necesita memoria.", renglones("proceso: sus páginas")], ["Al llenar la RAM, vamos al disco y todo se frena.", renglones("más lento")]], "En la práctica, la memoria y la paciencia.")],
  "i6-monousuario": [en(2, "i6-mo-cpu", "¿Hace falta más de una CPU?", [["Con una sola también repartimos turnos.", renglones("música, editor, música")], ["Como los hacemos muy cortos, no se notan.", renglones("unos 10 ms")]], "No.")],
  "i6-ajeno": [en(2, "i6-aj-admin", "¿Y si el programa lo lanza el administrador?", [["Entonces le damos los permisos del administrador.", renglones("administrador: puede")], ["Por eso evitamos usar esa cuenta a diario.", renglones("menos errores graves")]], "Podría borrarlo, y por eso conviene tener cuidado.")],
  "i6-virtual": [en(2, "i6-vi-guardar", "¿Es lo mismo que guardar en el disco?", [["Un documento lo guardamos nosotros, para siempre.", renglones("notas.txt: permanente")], ["Las páginas las lleva el S.O. No las vemos como ficheros nuestros.", renglones("A0: mientras dura el proceso")]], "No: es sitio prestado mientras el programa está abierto.")],
  "i6-llena": [en(1, "i6-ll-cual", "¿Qué página se lleva al disco?", [["Buscamos una que lleve tiempo sin usarse.", renglones("B0: la más antigua")], ["Así evitamos tener que traerla enseguida.", renglones("menos cambios")]], "Normalmente, la que hace más que no se usa.")],
  "i6-paginas": [en(2, "i6-pa-sobra", "¿Cuánto queda vacío?", [["Calculamos lo que ocupan 8 páginas.", r`8 \cdot 4 = 32\ \text{KB}`], ["Restamos el programa.", r`32 - 30 = 2\ \text{KB}`]], "2 KB en la última página.")],
  "i6-relativa": [en(1, "i6-re-dos", "¿Por qué no se sube dos veces?", [["Con el primer «..» llegamos a Datos.", renglones("C:\\Datos")], ["Con otro acabaríamos en la raíz, donde no hay ninguna carpeta Fotos.", renglones("C:\\")]], "Porque Fotos está dentro de Datos.")],
  "i6-driver": [en(2, "i6-dr-quien", "¿Quién hace el driver?", [["Necesitamos conocer el aparato por dentro.", renglones("fabricante del aparato")], ["Y hacemos uno para cada sistema.", renglones("Windows; Linux; macOS")]], "El fabricante, y por eso no es parte del S.O.")],
  "i6-quien-ficheros": [en(1, "i6-qu-bloque", "¿Qué es un bloque?", [["Dividimos el disco en trozos iguales y los numeramos.", renglones("0; 1; 2; …; 520")], ["Un fichero lo repartimos en varios.", renglones("notas.txt: 520, 521 y 87")]], "Un trozo del disco, con su número.")],
  "i6-comandos": [en(1, "i6-co-ventanas", "¿Con ventanas no se puede?", [["Podemos seleccionar varios ficheros y arrastrarlos.", renglones("20 ficheros: cómodo")], ["Para repetirlo cada día tendríamos que estar delante.", renglones("cada noche: no")]], "A veces sí, pero siempre con alguien delante.")],
  "i6-asterisco": [en(2, "i6-as-texto", "¿texto.pdf no es un texto?", [["Miramos la extensión, no el nombre.", renglones("texto.pdf: acaba en .pdf")], ["Solo elegimos los que acaban en .txt.", renglones("a.txt; b.txt")]], "Para la orden, no: su extensión es otra.")],
  "i6-cortafuegos": [en(2, "i6-cf-entrantes", "¿Cuáles son más peligrosas?", [["Las salientes las pedimos nosotros.", renglones("abrir una página")], ["Las entrantes nos llegan sin haberlas pedido.", renglones("otro equipo quiere entrar")]], "Las entrantes, y por eso suelen estar cerradas.")],
  "i6-ssd": [en(1, "i6-ss-trozos", "¿Por qué se parten los ficheros?", [["Al borrar, vamos dejando huecos.", renglones("a1 __ b1 __ c1")], ["Un fichero nuevo lo guardamos en los huecos que haya.", renglones("a1 d1 b1 d2 c1")]], "Porque se aprovechan los huecos libres.")],
};
