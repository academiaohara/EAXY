/**
 * Fundamentos de Informática; Tema 6 (Sistemas operativos): corrección de los retos de las 9 lecciones. Los turnos de la
 * 3, las rutas de la 6 y las órdenes de la 8 se comprueban simulándolos, no comparando con una respuesta escrita.
 */
import { py, type Check } from "./tema1";
import { renglones } from "./tema4";
import { NADA, siguiente } from "./tema5";

export const LEVEL_6 = "Fundamentos de Informática; Tema 6";

/** Reto de clasificar: cada encargo, con la clase que le toca y una pista para cuando se falla. */
export type Encargo = { t: string; c: string; pista: string };
function checkClases(encargos: readonly Encargo[], c: readonly string[], bien: string): Check {
  if (c.includes("?")) return { ok: false, message: "Queda alguna fila sin decidir: pulsa su ficha hasta que salga la que toca." };
  const mal = encargos.findIndex((e, k) => e.c !== c[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${encargos[mal]!.t}»: ${encargos[mal]!.pista}` };
  return { ok: true, message: bien };
}

// ── 1. Quién se ocupa de cada cosa ───────────────────────────────────────
export const CLASES_1 = ["?", "procesos", "memoria", "ficheros", "dispositivos", "no es del S.O."] as const;
export const ENCARGOS_1: readonly Encargo[] = [
  { t: "Repartir el tiempo de la CPU", c: "procesos", pista: "la CPU se reparte entre los programas en marcha." },
  { t: "Crear una carpeta", c: "ficheros", pista: "las carpetas organizan lo que se guarda en el disco." },
  { t: "Mandar una hoja a la impresora", c: "dispositivos", pista: "la impresora es un periférico." },
  { t: "Reservar RAM para un programa", c: "memoria", pista: "la RAM es la memoria principal." },
  { t: "Calcular la nota media de una clase", c: "no es del S.O.", pista: "es una tarea del usuario, y la hace una aplicación." },
  { t: "Activar un USB recién conectado", c: "dispositivos", pista: "una memoria USB es un periférico." },
];
export const checkR1 = (c: readonly string[]) => checkClases(ENCARGOS_1, c, "Eso es: procesos, memoria, ficheros y dispositivos. Son las cuatro funciones que pide el examen.");

// ── 2. El arranque, en orden ─────────────────────────────────────────────
export const PASOS_2 = ["Se pulsa el botón de encendido", "El firmware comprueba el hardware", "Se carga el gestor de arranque", "Se carga el núcleo", "El S.O. toma el control"] as const;
export const INICIAL_2 = [2, 4, 0, 3, 1];
export function checkR2(orden: readonly number[]): Check {
  const mal = orden.findIndex((p, k) => k > 0 && p < orden[k - 1]!);
  if (mal < 0) return { ok: true, message: "Eso es: firmware, gestor de arranque y núcleo. Cada uno carga al siguiente y le pasa el control." };
  return { ok: false, message: `Revisa el orden: «${PASOS_2[orden[mal]!]}» va antes que «${PASOS_2[orden[mal - 1]!]}».` };
}

// ── 3. Turnos de CPU ─────────────────────────────────────────────────────
export const PROCESOS_3 = [{ n: "A", q: 2 }, { n: "B", q: 3 }, { n: "C", q: 1 }] as const;
/** Reparto por turnos: índice del proceso que ocupa la CPU en cada quantum. */
export function reparto(quantums: readonly number[]): number[] {
  const quedan = [...quantums];
  const out: number[] = [];
  while (quedan.some((q) => q > 0))
    quedan.forEach((q, k) => {
      if (q <= 0) return;
      out.push(k);
      quedan[k] = q - 1;
    });
  return out;
}
/** Turnos que gasta un proceso: el último puede quedar a medias. */
export const turnos = (tiempo: number, quantum: number) => Math.ceil(tiempo / quantum);
export const SOLUCION_3 = reparto(PROCESOS_3.map((p) => p.q));
/** `t[k]`: proceso que ocupa la CPU en el turno k, o −1 si está libre. */
export function checkR3(t: readonly number[]): Check {
  if (t.includes(-1)) return { ok: false, message: "Hay turnos sin proceso: la CPU no debe quedarse parada si alguien la necesita." };
  const cuenta = PROCESOS_3.map((_, p) => t.filter((v) => v === p).length);
  const mal = PROCESOS_3.findIndex((p, k) => cuenta[k] !== p.q);
  if (mal >= 0) return { ok: false, message: `${PROCESOS_3[mal]!.n} tiene ${cuenta[mal]} ${cuenta[mal] === 1 ? "turno" : "turnos"} y necesita ${PROCESOS_3[mal]!.q}.` };
  const fallo = t.findIndex((v, k) => v !== SOLUCION_3[k]);
  if (fallo < 0) return { ok: true, message: "Eso es: C acaba en el turno 3 y A en el 4. Desde ahí, B tiene la CPU para él solo." };
  return { ok: false, message: `Cada uno tiene sus turnos, pero no van por orden. En el turno ${fallo + 1} le toca a ${PROCESOS_3[SOLUCION_3[fallo]!]!.n}: A, B, C y vuelta a empezar, saltando al que ya ha acabado.` };
}

// ── 4. Qué deja hacer un sistema multiusuario ────────────────────────────
export const CLASES_4 = ["?", "permitido", "error"] as const;
export const ENCARGOS_4: readonly Encargo[] = [
  { t: "Ana abre un fichero suyo", c: "permitido", pista: "cada usuario puede usar sus propios ficheros." },
  { t: "Ana borra un fichero de Luis", c: "error", pista: "un proceso de usuario no puede borrar los datos de otro." },
  { t: "Luis desinstala un programa", c: "error", pista: "desinstalar afecta a todos: solo lo hace un administrador." },
  { t: "Un proceso de Luis cambia uno de Ana", c: "error", pista: "ningún proceso puede interferir en otro." },
  { t: "Ana y Luis trabajan a la vez", c: "permitido", pista: "para eso es multiusuario." },
  { t: "El administrador crea un usuario", c: "permitido", pista: "es una de sus tareas." },
];
export const checkR4 = (c: readonly string[]) => checkClases(ENCARGOS_4, c, "Eso es: cada uno con lo suyo, y lo que afecta a todos, solo el administrador.");

// ── 5. Páginas en la RAM y en el disco ───────────────────────────────────
export const MARCOS_5 = 4;
export const PAGINAS_5 = ["A0", "A1", "A2", "A3", "B0", "B1", "B2", "C0", "C1", "C2"] as const;
/** Páginas que se van a usar ahora mismo. */
export const USADAS_5 = ["A1", "A2", "B0", "C2"] as const;
export const INICIAL_5 = ["A0", "A1", "B2", "C0"];
export const paginas = (tamano: number, pagina: number) => Math.ceil(tamano / pagina);
/** Pulsar una página: si está en la RAM, vuelve al disco; si no, entra, siempre que quede sitio. */
export const mueve5 = (ram: readonly string[], p: string): string[] => (ram.includes(p) ? ram.filter((v) => v !== p) : ram.length < MARCOS_5 ? [...ram, p] : [...ram]);
export function checkR5(ram: readonly string[]): Check {
  const falta = USADAS_5.find((p) => !ram.includes(p));
  if (!falta) return { ok: true, message: "Eso es: con 4 de sus 10 páginas en la RAM, los tres programas siguen en marcha." };
  if (ram.length < MARCOS_5) return { ok: false, message: `La página ${falta} se va a usar y está en el disco. En la RAM queda sitio: tráela.` };
  const sobra = ram.find((p) => !(USADAS_5 as readonly string[]).includes(p))!;
  return { ok: false, message: `La página ${falta} se va a usar y está en el disco. La ${sobra} ocupa sitio sin usarse: devuélvela al disco.` };
}

// ── 6. Rutas ─────────────────────────────────────────────────────────────
/** Árbol del disco: cada carpeta o fichero, con la carpeta que lo contiene. */
export const ARBOL_6: Readonly<Record<string, string | null>> = {
  "C:": null, Datos: "C:", Fotos: "Datos", "playa.jpg": "Fotos", Trabajo: "Datos", "notas.txt": "Trabajo", Python: "Trabajo", "media.py": "Python",
};
export const ORIGEN_6 = "Python";
export const META_6 = "playa.jpg";
export const TROZOS_6 = [NADA, "..", "Datos", "Fotos", "Trabajo", "playa.jpg"] as const;
/** Sigue una ruta relativa trozo a trozo. Devuelve por dónde pasa y, si se rompe, en qué trozo. */
export function sigue(origen: string, trozos: readonly string[]): { camino: string[]; roto: number } {
  const camino = [origen];
  for (let k = 0; k < trozos.length; k += 1) {
    const aqui = camino[camino.length - 1]!;
    const v = trozos[k]!;
    const destino = v === ".." ? ARBOL_6[aqui] : ARBOL_6[v] === aqui ? v : undefined;
    if (!destino) return { camino, roto: k };
    camino.push(destino);
  }
  return { camino, roto: -1 };
}
/** Ruta absoluta de una carpeta o nombre completo de un fichero. */
export function absoluta(n: string): string {
  const padre = ARBOL_6[n];
  if (!padre) return "C:\\";
  return padre === "C:" ? `C:\\${n}` : `${absoluta(padre)}\\${n}`;
}
export function checkR6(trozos: readonly string[]): Check {
  if (trozos.includes(NADA)) return { ok: false, message: "Quedan huecos en la ruta: hacen falta los cuatro trozos." };
  const { camino, roto } = sigue(ORIGEN_6, trozos);
  const fin = camino[camino.length - 1]!;
  if (roto >= 0) return { ok: false, message: `La ruta llega a ${fin} y ahí se rompe: ${fin} no contiene «${trozos[roto]}». Para subir una carpeta se escribe «..».` };
  if (fin !== META_6) return { ok: false, message: `La ruta existe, pero acaba en ${fin}, y se busca playa.jpg.` };
  return { ok: true, message: "Eso es: dos veces «..» para subir hasta Datos, y desde ahí se baja a Fotos." };
}

// ── 7. De la aplicación al aparato ───────────────────────────────────────
export const PIEZAS_7 = [NADA, "controlador", "driver", "aplicación", "sistema operativo"] as const;
export const DRIVERS_7 = [NADA, "impresora; Linux", "ratón; Windows", "impresora; Windows"] as const;
export const SOLUCION_7 = ["sistema operativo", "driver", "controlador", "impresora; Windows"] as const;
/** Los tres huecos de la cadena y el driver que se instala. */
export function checkR7(h: readonly string[]): Check {
  if (h.includes(NADA)) return { ok: false, message: "Quedan huecos vacíos: tres en la cadena y uno en el driver que se instala." };
  if (h[0] !== SOLUCION_7[0]) return { ok: false, message: "La aplicación no habla con el aparato: le pide el trabajo al sistema operativo." };
  if (h[1] === "controlador" && h[2] === "driver") return { ok: false, message: "Esas dos van al revés: el driver es un programa y el controlador es una pieza, la que está unida al aparato." };
  if (h[1] !== SOLUCION_7[1]) return { ok: false, message: "Debajo del sistema operativo va el programa que sabe manejar ese aparato: el driver." };
  if (h[2] !== SOLUCION_7[2]) return { ok: false, message: "Al cable del aparato lo une una pieza del ordenador: el controlador." };
  if (h[3] === "impresora; Linux") return { ok: false, message: "La cadena está bien, pero ese driver es para Linux y el ordenador tiene Windows." };
  if (h[3] === "ratón; Windows") return { ok: false, message: "La cadena está bien, pero ese driver es de un ratón: con él no se maneja una impresora." };
  return { ok: true, message: "Eso es: aplicación, sistema operativo, driver, controlador e impresora. Y el driver, de ese aparato y para ese sistema." };
}

// ── 8. Un intérprete de comandos de juguete ──────────────────────────────
export const COMANDOS_8 = ["dir", "cd Trabajo", "del *.txt", "copy *.jpg ..\\Copia", "copy *.txt ..\\Copia", "cd ..\\Copia"] as const;
export const INICIAL_8 = ["dir", "dir", "dir", "dir"];
export type Disco8 = Record<"Trabajo" | "Copia", string[]>;
export const DISCO_8: Readonly<Disco8> = { Trabajo: ["foto.jpg", "lista.txt", "notas.txt"], Copia: [] };
/** Ejecuta las órdenes desde C:\Datos. `sale[k]` es lo que se ve en la pantalla tras la orden k. */
export function ejecuta8(ordenes: readonly string[]): { disco: Disco8; aqui: string; sale: string[] } {
  const disco: Disco8 = { Trabajo: [...DISCO_8.Trabajo], Copia: [] };
  let aqui: "Datos" | "Trabajo" | "Copia" = "Datos";
  const sale = ordenes.map((o) => {
    const enDatos = aqui === "Datos";
    const lista = aqui === "Datos" ? [] : disco[aqui];
    if (o === "dir") return enDatos ? "Copia; Trabajo" : lista.join("; ") || "carpeta vacía";
    if (o === "cd Trabajo" || o === "cd ..\\Copia") {
      if ((o === "cd Trabajo") !== enDatos) return "no se encuentra la ruta";
      aqui = o === "cd Trabajo" ? "Trabajo" : "Copia";
      return "";
    }
    const ext = o.includes(".jpg") ? ".jpg" : ".txt";
    const hallados = lista.filter((f) => f.endsWith(ext));
    if (hallados.length === 0) return "no hay ficheros así";
    if (o.startsWith("del")) disco[aqui as "Trabajo" | "Copia"] = lista.filter((f) => !f.endsWith(ext));
    else if (aqui === "Copia") return "ya están ahí";
    else disco.Copia = [...new Set([...disco.Copia, ...hallados])].sort();
    return o.startsWith("del") ? "" : `${hallados.length} ${hallados.length === 1 ? "copiado" : "copiados"}`;
  });
  return { disco, aqui, sale };
}
export function checkR8(ordenes: readonly string[]): Check {
  const { disco, aqui, sale } = ejecuta8(ordenes);
  const fallo = sale.findIndex((v) => v.startsWith("no "));
  if (disco.Trabajo.length < 3) return { ok: false, message: "La orden del borra los originales de Trabajo, y solo se pedía copiarlos." };
  if (fallo >= 0) return { ok: false, message: `La orden ${fallo + 1} no funciona: ${sale[fallo]}. Fíjate en qué carpeta estás en ese momento.` };
  if (disco.Copia.includes("foto.jpg")) return { ok: false, message: "También se ha copiado la foto. Con *.txt se eligen solo los ficheros de texto." };
  if (disco.Copia.length < 2) return { ok: false, message: "En Copia todavía no están los dos ficheros de texto. Primero hay que entrar en Trabajo." };
  if (aqui !== "Copia" || ordenes[3] !== "dir") return { ok: false, message: "La copia está hecha. Falta comprobarla: entra en Copia y pide la lista de lo que hay dentro." };
  return { ok: true, message: "Eso es: una sola orden copia dos ficheros, y habría copiado dos mil igual." };
}

// ── 9. Qué herramienta hace falta ────────────────────────────────────────
export const CLASES_9 = ["?", "cortafuegos", "copia de seguridad", "antivirus", "anti-spyware", "actualizar"] as const;
export const ENCARGOS_9: readonly Encargo[] = [
  { t: "Un fichero infecta a otros ficheros", c: "antivirus", pista: "un programa que se copia en otros es un virus." },
  { t: "Otro equipo intenta conectarse", c: "cortafuegos", pista: "es una conexión entrante, y de las conexiones se ocupa otro programa." },
  { t: "Un programa envía lo que haces", c: "anti-spyware", pista: "recopilar información del usuario es lo que hace un programa espía." },
  { t: "Se rompe el disco con tus trabajos", c: "copia de seguridad", pista: "ningún programa los recupera si no están también en otro sitio." },
  { t: "Se descubre un fallo del S.O.", c: "actualizar", pista: "los fallos los corrige el fabricante en una versión nueva." },
];
export const checkR9 = (c: readonly string[]) => checkClases(ENCARGOS_9, c, "Eso es: cada herramienta cubre un riesgo. Por eso tener una no quita la necesidad de las otras.");

export { NADA, py, renglones, siguiente };
