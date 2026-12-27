import { renglones } from "@/components/lesson/notebook/uni-inf/tema5";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 5. El ordenador: hardware y redes: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_5: TestDoubts = {
  "i5-programa": [en(2, "i5-pr-ficheros", "¿Y los ficheros?", [["Los guardamos en el disco.", renglones("disco: permanente")], ["Al abrirlos, los copiamos en la memoria principal.", renglones("RAM: mientras se usan")]], "En la memoria principal solo está lo que se usa ahora.")],
  "i5-partes-cpu": [en(2, "i5-pa-cache", "¿La caché no está en la CPU?", [["Hoy la encontramos dentro del mismo chip.", renglones("chip: CPU + caché")], ["Pero en el esquema contamos tres partes.", renglones("control; ALU; registros")]], "Va en el chip, pero es una memoria, no una parte del esquema clásico.")],
  "i5-ciclo": [en(2, "i5-ci-despues", "¿Qué viene después?", [["Ejecutamos la instrucción, por ejemplo con la ALU.", renglones("A = 12 + 5")], ["Y volvemos a leer, ahora la siguiente.", renglones("GUARDA 6")]], "Se repite lectura y ejecución hasta que acaba el programa.")],
  "i5-ghz": [en(2, "i5-gh-dividir", "¿Por qué se divide y no se multiplica?", [["Con 2 ciclos hacemos una instrucción.", renglones("2 ciclos: 1", "4 ciclos: 2")], ["Nos salen menos instrucciones que ciclos.", r`2 \cdot 10^{9} < 4 \cdot 10^{9}`]], "Cada instrucción gasta varios ciclos.")],
  "i5-lineas": [en(2, "i5-li-ultima", "¿Cuál es la última dirección?", [["Empezamos en la 0.", r`0,\ 1,\ 2,\ \dots`], ["Llegamos hasta una menos que el total.", r`1024 - 1 = 1023`]], "La 1023, aunque haya 1024 posiciones.")],
  "i5-rom": [en(2, "i5-ro-porque", "¿Por qué no se arranca desde la RAM?", [["Al encender, en la RAM no tenemos nada útil.", renglones("RAM: borrada")], ["Necesitamos un programa que ya esté guardado.", renglones("ROM: BIOS")]], "Porque la RAM empieza vacía de programas.")],
  "i5-bus-direcciones": [en(1, "i5-bu-ip", "¿Tiene que ver con la dirección IP?", [["Aquí hablamos de posiciones de memoria.", renglones("posición 40")], ["La IP la usamos para señalar un equipo en una red.", renglones("192.168.1.20")]], "No: comparten la palabra «dirección» y nada más.")],
  "i5-lectura": [en(2, "i5-le-escribir", "¿Y si fuera una escritura?", [["Entonces mandaríamos las tres cosas desde la CPU.", renglones("7; 30; escribir")], ["De la memoria no nos volvería ningún dato.", renglones("posición 7: 30")]], "El dato iría de la CPU a la memoria.")],
  "i5-orden": [en(2, "i5-or-porque", "¿Por qué no usar solo la más rápida?", [["Las rápidas las pagamos muy caras y son pequeñas.", renglones("caché: unos MB")], ["Para guardarlo todo necesitamos algo barato y grande.", renglones("disco: cientos de GB")]], "Se combinan: poca memoria rápida y mucha lenta.")],
  "i5-ssd": [en(2, "i5-ss-rapido", "¿Por eso es más rápido?", [["En un disco duro esperamos a que el plato gire hasta el dato.", renglones("unos 10 ms")], ["En un SSD no movemos nada.", renglones("mucho menos de 1 ms")]], "Sí: se ahorra la espera mecánica.")],
  "i5-descarga": [en(1, "i5-de-letra", "¿Cómo distingo bit de byte?", [["Miramos si la b es mayúscula o minúscula.", renglones("B: byte", "b: bit")], ["Recordamos cuántos bits hay en un byte.", r`1\ \text{B} = 8\ \text{b}`]], "La mayúscula es la grande: el byte.")],
  "i5-periferico": [en(1, "i5-pe-interno", "¿Un disco interno es un periférico?", [["No miramos si está dentro de la caja.", renglones("interno; externo")], ["Miramos si la CPU lo usa a través de la entrada/salida.", renglones("disco: entrada/salida")]], "Sí, un periférico interno.")],
  "i5-entrada-salida": [en(1, "i5-es-teclado", "¿El teclado no tiene luces?", [["Algunos las tienen, pero nos quedamos con su función principal.", renglones("teclado: mandar teclas")], ["Así lo clasificamos en el examen.", renglones("teclado: entrada")]], "Se clasifica como de entrada.")],
  "i5-router": [en(2, "i5-ru-casa", "¿El de casa es un router?", [["En una sola caja llevamos tres aparatos.", renglones("router; switch; punto de acceso")], ["Para salir a Internet usamos la parte de router.", renglones("casa a Internet")]], "Sí, y además hace de switch y da WiFi.")],
  "i5-alcance": [en(1, "i5-al-wifi", "¿Y si fuera por WiFi?", [["Con WiFi cubrimos una casa o una oficina.", renglones("decenas de metros")], ["Por el alcance, la llamamos red local.", renglones("LAN")]], "Sería una LAN.")],
  "i5-ip-valida": [en(2, "i5-iv-ceros", "¿Los ceros no la estropean?", [["Miramos el margen de cada número.", renglones("mínimo: 0; máximo: 255")], ["Vemos que el 0 está dentro.", renglones("10.0.0.25")]], "No: el 0 es un valor permitido.")],
  "i5-mascara": [en(1, "i5-ma-cero", "¿Por qué el cuarto número no cuenta?", [["En la máscara tenemos un 0 en ese sitio.", renglones("255.255.255.0")], ["Con el and se nos hace 0 en todos.", renglones("40 and 0 = 0", "200 and 0 = 0")]], "Es el número del equipo, no el de la red.")],
  "i5-dns": [en(2, "i5-dn-sin", "¿Qué pasa si falla?", [["Escribimos el nombre y nadie nos da la IP.", renglones("www.ejemplo.es: ?")], ["Con la IP escrita sí llegaríamos.", renglones("156.35.33.105")]], "La conexión sigue, pero los nombres no funcionan.")],
};
