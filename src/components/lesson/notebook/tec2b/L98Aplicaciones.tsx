"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { ACEITE, AIRE, Accionamiento, Distribuidora, Embolo, Fuente, Deposito } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 10. Circuitos oleohidráulicos de aplicación. */

type K = "valv" | "ret" | "reg";
export function checkPlatform({ valv, ret, reg }: Sel<K>) {
  if (valv === 0) return mal("Con la 3/2 de muelle, al soltar el mando el aceite vuelve al depósito: la plataforma baja entera, sin poder pararse.");
  if (valv === 1) return mal("La 4/2 solo tiene subir y bajar. La plataforma no puede quedarse a la altura de la puerta.");
  if (!ret) return mal("La corredera de la válvula tiene un poco de juego y el aceite se escapa: tras unos minutos la plataforma ha bajado varios centímetros.");
  if (reg === 0) return mal("Sin regular, sube a 0,4 m/s y baja más rápido aún. Con una persona encima, el máximo es 0,15 m/s.");
  if (reg === 1) return mal("Sube despacio, pero al bajar el peso empuja y nada frena el aceite de salida.");
  return bien("La 4/3 para a cualquier altura, el antirretorno pilotado sostiene la carga y las dos reguladoras la mueven a 0,15 m/s.");
}

export default crear<K>({
  id: "tec2b-98",
  title: "Circuitos oleohidráulicos de aplicación",
  hojas: [
    hoja("Simple efecto", "Un circuito mínimo", "Grupo, válvula y cilindro: nada más.", [
      ["El **grupo de accionamiento** reúne motor, bomba y limitadora. Una válvula **3/2** normalmente cerrada gobierna el cilindro. Al accionarla, el aceite entra y el vástago **avanza**."],
      ["Al soltarla, el muelle de la válvula la devuelve al reposo. El aceite **sale hacia el depósito** y el muelle del cilindro recoge el vástago."],
    ], [0, 1].map((k) => [k ? "Al soltar, el aceite vuelve al depósito" : "Al accionar, el aceite entra", (
      <>
        <Embolo x={160} y={34} w={150} h={56} pos={k ? 0.25 : 0.75} muelle tras={ACEITE} />
        <P d={`M176,90 V148 H${k ? 226.4 : 162.4} V158`} s={TPAL.copperMid} w={5} />
        <Distribuidora x={143.2} y={170} s={64} tipo="3/2" act={k} nums={0} />
        <Fuente x={k ? 226 : 162} y={262} r={17} aceite />
        <Deposito x={k ? 252 : 188} y={256} w={24} />
        <Accionamiento x={143} y={202} tipo="rodillo" lado={-1} color={k ? TPAL.ink : TPAL.accent} />
        <Accionamiento x={271} y={202} tipo="muelle" lado={1} color={k ? TPAL.accent : TPAL.ink} />
        <T x={390} y={210} size={22} bold color={TPAL.accent}>{k ? "reposo" : "accionada"}</T>
      </>
    )] as const)),
    hoja("Doble efecto", "Parar donde haga falta", "El aceite encerrado es una cuña: no deja moverse al émbolo.", [
      ["Con una **4/3**, una posición hace avanzar, la otra retroceder y la **central** detiene. El aceite atrapado a los dos lados **no se comprime** y el cilindro se queda en su sitio."],
      ["Con aire, el émbolo **oscilaría** como sobre un muelle. Por eso los ascensores y las plataformas usan aceite: paran con precisión y sostienen la carga mucho tiempo."],
    ], [
      ["Válvula 4/3 en el centro", <>
        <Embolo x={150} y={34} w={170} h={56} pos={0.5} tras={ACEITE} del={ACEITE} />
        <P d="M166,90 V132 H226.8 V146 M306,90 V132 H255.6 V146" s={TPAL.copperMid} w={5} />
        <Distribuidora x={133.2} y={158} s={72} tipo="4/3" act={1} nums={0} />
        <Fuente x={226} y={260} r={17} aceite />
        <Deposito x={256} y={254} w={26} />
        <T x={410} y={206} size={22} bold color={TPAL.accent}>centro</T>
      </>],
      ["El aceite para y el aire oscila", <>
        {[0, 1].map((k) => (
          <g key={k}>
            <Embolo x={60} y={50 + k * 130} w={170} h={64} pos={0.5} tras={k ? AIRE : ACEITE} del={k ? AIRE : ACEITE} />
            <T x={400} y={92 + k * 130} size={22} bold color={k ? TPAL.warn : TPAL.ok}>{k ? "oscila" : "quieto"}</T>
          </g>
        ))}
        <Flecha x1={250} y1={160} x2={330} y2={160} color={TPAL.warn} width={4} head={9} />
        <Flecha x1={330} y1={174} x2={250} y2={174} color={TPAL.warn} width={4} head={9} />
      </>],
    ]),
    hoja("Regular y sostener", "Mover personas", "Al bajar, el peso ayuda demasiado: hay que frenar la salida.", [
      ["Una **reguladora de caudal** en la entrada fija la velocidad de avance. Si el peso **empuja en el sentido del movimiento**, se regula la **salida**, para que la carga no se adelante."],
      ["Un **antirretorno pilotado** cierra la salida del cilindro mientras no se da la orden de bajar. Así se sostienen elevadores, rampas salvaescaleras y excavadoras.", "Con 45 bar, tubo de 3/8 de pulgada, 2 m/s y rendimiento 0,7, el motor absorbe unos **916 W**."],
    ], [
      ["Regular la salida cuando el peso empuja", <>
        <g transform="rotate(-90 150 230)"><Embolo x={150} y={230} w={140} h={80} pos={0.5} tras={ACEITE} rod={20} /></g>
        <R x={130} y={2} w={120} h={30} f={TPAL.steelMid} />
        <Flecha x1={290} y1={16} x2={290} y2={76} color={TPAL.warn} width={6} head={11} />
        <T x={312} y={52} size={21} bold color={TPAL.warn} anchor="start">baja el peso</T>
        <P d="M190,230 V286 H330" s={TPAL.copperMid} w={7} />
        <P d="M244,268 Q258,286 244,304 M276,268 Q262,286 276,304" s={TPAL.accent} w={3.6} />
        <T x={260} y={252} size={21} bold color={TPAL.accent}>freno</T>
      </>],
      ["Antirretorno pilotado", <>
        <P d="M60,150 H200 M250,150 H420" s={TPAL.copperMid} w={9} />
        <P d="M250,118 L206,150 L250,182" w={4} />
        <circle cx={246} cy={150} r={20} fill="#ffffff" stroke={TPAL.ink} strokeWidth={4} />
        <P d="M150,250 H226 V176" s={TPAL.accent} dash="8 6" w={3.4} />
        <T x={376} y={126} size={21} bold color={TPAL.copperDark}>cilindro</T>
        <T x={100} y={126} size={21} bold>válvula</T>
        <T x={326} y={256} size={21} bold color={TPAL.accent}>orden de bajar</T>
      </>],
    ]),
  ],
  eyebrow: "Monta el circuito",
  reto: "Una plataforma salvaescaleras",
  say: "Haz el viaje con la cabeza: subir, pararse en la puerta, esperar y bajar.",
  pista: "Para pararse hace falta una tercera posición. Para no bajar sola, algo que cierre la salida. Y al bajar, el peso empuja.",
  lead: "La plataforma lleva a una persona en silla de ruedas. Debe pararse a cualquier altura, no bajar sola y moverse a 0,15 m/s en los dos sentidos.",
  hint: "Elige la válvula, el antirretorno pilotado y dónde se regula el caudal.",
  action: "Hacer un viaje",
  inicial: { valv: 0, ret: 0, reg: 0 },
  filas: [["valv", "Válvula distribuidora", "válvula", ["3/2", "4/2", "4/3"]], ["ret", "Antirretorno pilotado", "antirretorno", ["No", "Sí"]], ["reg", "Reguladora de caudal", "reguladora", ["Ninguna", "Al subir", "En las dos"]]],
  caption: "Plataforma para una persona",
  panel: "El viaje",
  pruebas: ({ valv, ret, reg }) => [["Para a medias", valv === 2 ? "sí" : "no", valv === 2], ["No baja sola", ret ? "sí" : "se hunde", !!ret], ["Sube a 0,15", reg ? "sí" : "a 0,4 m/s", reg > 0], ["Baja a 0,15", reg === 2 ? "sí" : "se lanza", reg === 2]],
  parado: "Plataforma abajo",
  estado: (_, ok) => (ok ? "Viaje seguro" : "El viaje no es seguro"),
  check: checkPlatform,
  dibujo: ({ valv, ret, reg }, { tested, ok }) => {
    const up = tested && ok ? 46 : 0;
    const act = valv === 2 ? 1 : 0;
    return (
      <>
        <P d="M14,176 H150 V130 H190 V84 H234" s={TPAL.stoneStroke} w={4} />
        <R x={20} y={164 - up} w={100} h={8} f={TPAL.steelDark} />
        <circle cx={64} cy={146 - up} r={14} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} />
        <P d={`M78,${146 - up} H52 V${118 - up}`} s={TPAL.blueprint} w={3.4} />
        <circle cx={60} cy={106 - up} r={8} fill={TPAL.blueprint} />
        <R x={62} y={180} w={18} h={44} f={ACEITE} s={TPAL.ink} />
        <R x={67} y={172 - up} w={8} h={30 + up} f={TPAL.steelMid} />
        <P d="M71,224 V252 H122" s={TPAL.copperMid} w={5} />
        {ret === 1 && <g><circle cx={71} cy={238} r={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={3} /></g>}
        {reg > 0 && <P d="M92,242 Q99,252 92,262" s={TPAL.accent} w={3} />}
        {reg > 0 && <P d="M108,242 Q101,252 108,262" s={TPAL.accent} w={3} />}
        {reg === 2 && <P d="M112,242 Q119,252 112,262" s={TPAL.accent} w={3} />}
        <Distribuidora x={126} y={234} s={32} tipo={(["3/2", "4/2", "4/3"] as const)[valv]} act={act} nums={0} tubos={false} />
      </>
    );
  },
  pie: [122, 302],
});
