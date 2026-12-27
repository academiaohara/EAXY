"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { OYE } from "../../uni-oye/capas";
import { Condensador, Corriente, Hilo, Interruptor, Nodo, Pila, Resistencia } from "../../uni-oye/circuito";
import { Curvas, Malla } from "../../uni-oye/transitorio";

function CargaQ({ beat }: { beat: number }) {
  return (
    <Lienzo label="Circuito con un condensador entre A y B">
      <Hilo puntos={[[80, 156], [80, 70], [130, 70]]} />
      <Hilo puntos={[[211, 40], [130, 40], [130, 100], [171, 100]]} />
      <Hilo puntos={[[219, 100], [261, 100]]} />
      <Hilo puntos={[[259, 40], [340, 40], [340, 100], [309, 100]]} />
      <Hilo puntos={[[340, 70], [420, 70], [420, 156]]} />
      <Resistencia x={235} y={40} texto="10 Ω" />
      <Resistencia x={195} y={100} texto="4 Ω" />
      <Resistencia x={285} y={100} texto="6 Ω" />
      <Hilo puntos={[[420, 204], [420, 270], [274, 270]]} />
      <Hilo puntos={[[226, 270], [80, 270], [80, 204]]} />
      <Pila x={420} y={180} vertical /><T x={455} y={186} size={16} bold>25 V</T>
      <Pila x={80} y={180} vertical /><T x={36} y={186} size={16} bold>15 V</T>
      <Resistencia x={250} y={270} texto="15 Ω" />
      <Hilo puntos={[[110, 70], [110, 180], [216, 180]]} />
      <Hilo puntos={[[264, 180], [360, 180], [360, 270]]} />
      <Condensador x={240} y={180} texto="1 µF" />
      <Nodo x={110} y={70} nombre="A" /><Nodo x={360} y={270} nombre="B" dy={28} />
      {beat >= 2 && <Corriente x={150} y={270} texto="0,5 A" />}
      {beat >= 3 && <T x={240} y={306} size={18} color={OYE.E} bold>V_A − V_B = 22,5 V</T>}
      {beat >= 4 && <T x={240} y={214} size={17} color={OYE.mas} bold>+ 22,5 µC −</T>}
    </Lienzo>
  );
}

function TresRamas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tres ramas entre los nudos L y M">
      <Hilo puntos={[[70, 150], [70, 60], [100, 60]]} />
      <Hilo puntos={[[131, 35], [100, 35], [100, 85], [131, 85]]} />
      <Hilo puntos={[[179, 35], [210, 35], [210, 85], [179, 85]]} />
      <Resistencia x={155} y={35} /><Resistencia x={155} y={85} />
      <T x={196} y={24} size={16} bold>R</T><T x={196} y={108} size={16} bold>R</T>
      <Hilo puntos={[[210, 60], [266, 60]]} />
      <Pila x={290} y={60} invertida texto="ε" />
      <Hilo puntos={[[314, 60], [410, 60], [410, 81]]} />
      <Pila x={410} y={105} vertical invertida texto="ε" />
      <Hilo puntos={[[410, 129], [410, 176]]} />
      <Pila x={410} y={200} vertical invertida texto="ε" />
      <Hilo puntos={[[70, 150], [216, 150]]} />
      <Resistencia x={240} y={150} texto="R" />
      <Hilo puntos={[[264, 150], [410, 150]]} />
      <Hilo puntos={[[410, 224], [410, 260], [314, 260]]} />
      <Condensador x={290} y={260} texto="C" />
      <Hilo puntos={[[266, 260], [210, 260]]} />
      <Hilo puntos={[[179, 235], [210, 235], [210, 285], [179, 285]]} />
      <Hilo puntos={[[131, 235], [100, 235], [100, 285], [131, 285]]} />
      <Resistencia x={155} y={235} /><Resistencia x={155} y={285} />
      <T x={196} y={224} size={16} bold>R</T><T x={196} y={308} size={16} bold>R</T>
      <Hilo puntos={[[100, 260], [70, 260], [70, 150]]} />
      <Nodo x={70} y={150} nombre="L" dx={-20} dy={6} /><Nodo x={410} y={150} nombre="M" dx={22} dy={6} />
      {beat >= 2 && <Corriente x={340} y={150} ang={180} texto="I" />}
      {beat >= 3 && <T x={240} y={188} size={17} color={OYE.E} bold>V_M − V_L = 4ε/3</T>}
      {beat >= 4 && <T x={290} y={303} size={17} color={OYE.E} bold>V_C = 7ε/3</T>}
    </Lienzo>
  );
}

function DosMallasC({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos condensadores en serie entre A y B y un tercero a la derecha">
      <Hilo puntos={[[60, 150], [60, 50], [106, 50]]} />
      <Pila x={130} y={50} texto="ε" />
      <Hilo puntos={[[154, 50], [216, 50]]} />
      <Resistencia x={240} y={50} texto="R" />
      <Hilo puntos={[[264, 50], [440, 50], [440, 126]]} />
      <Hilo puntos={[[340, 50], [340, 76]]} />
      <Resistencia x={340} y={100} vertical texto="R" />
      <Hilo puntos={[[340, 124], [340, 176]]} />
      <Resistencia x={340} y={200} vertical texto="R" />
      <Hilo puntos={[[340, 224], [340, 250]]} />
      <Hilo puntos={[[60, 150], [126, 150]]} />
      <Condensador x={150} y={150} texto="C" />
      <Hilo puntos={[[174, 150], [226, 150]]} />
      <Condensador x={250} y={150} texto="2C" />
      <Hilo puntos={[[274, 150], [340, 150]]} />
      <Hilo puntos={[[60, 150], [60, 250], [86, 250]]} />
      <Pila x={110} y={250} texto="2ε" />
      <Hilo puntos={[[134, 250], [206, 250]]} />
      <Resistencia x={230} y={250} texto="R" />
      <Hilo puntos={[[254, 250], [366, 250]]} />
      <Pila x={390} y={250} invertida texto="ε" />
      <Hilo puntos={[[414, 250], [440, 250], [440, 174]]} />
      <Condensador x={440} y={150} vertical /><T x={408} y={156} size={17} bold>C_3</T>
      <Nodo x={60} y={150} nombre="A" dx={-18} dy={6} /><Nodo x={340} y={150} nombre="B" dx={18} dy={6} />
      <Nodo x={340} y={250} nombre="M" dy={28} />
      {beat >= 2 && <Corriente x={300} y={50} texto="I" />}
      {beat >= 3 && <T x={200} y={90} size={18} color={OYE.E} bold>V_A − V_B = 3ε/2</T>}
      {beat >= 4 && <T x={150} y={196} size={17} color={OYE.E} bold>ε</T>}
      {beat >= 4 && <T x={250} y={196} size={17} color={OYE.E} bold>ε/2</T>}
    </Lienzo>
  );
}

function Dielectrico({ beat }: { beat: number }) {
  const fuera = beat >= 4;
  return (
    <Lienzo label="Rama de dos condensadores entre los nudos L y M">
      <Hilo puntos={[[60, 150], [60, 50], [106, 50]]} />
      <Pila x={130} y={50} texto="ε" />
      <Hilo puntos={[[154, 50], [226, 50]]} />
      <Resistencia x={250} y={50} texto="R" />
      <Hilo puntos={[[274, 50], [420, 50], [420, 76]]} />
      <Resistencia x={420} y={100} vertical texto="R" />
      <Hilo puntos={[[420, 124], [420, 176]]} />
      <Resistencia x={420} y={200} vertical texto="R" />
      <Hilo puntos={[[420, 224], [420, 250], [334, 250]]} />
      <Pila x={310} y={250} texto="ε" />
      <Hilo puntos={[[286, 250], [224, 250]]} />
      <Resistencia x={200} y={250} texto="R" />
      <Hilo puntos={[[176, 250], [134, 250]]} />
      <Pila x={110} y={250} texto="2ε" />
      <Hilo puntos={[[86, 250], [60, 250], [60, 150]]} />
      {!fuera && <Hilo puntos={[[60, 150], [100, 150]]} />}
      {!fuera && <Hilo puntos={[[380, 150], [420, 150]]} />}
      <Hilo puntos={[[100, 150], [156, 150]]} />
      <Condensador x={180} y={150} texto="C_1" dielectrico={beat >= 5} />
      <Hilo puntos={[[204, 150], [276, 150]]} />
      <Condensador x={300} y={150} texto="C_2" />
      <Hilo puntos={[[324, 150], [380, 150]]} />
      <Nodo x={60} y={150} nombre="L" dx={-18} dy={6} /><Nodo x={420} y={150} nombre="M" dx={22} dy={6} />
      <T x={240} y={306} size={17} bold>C_1 = C ; C_2 = 2C</T>
      {beat >= 2 && beat < 4 && <Corriente x={350} y={50} texto="I" />}
      {beat >= 3 && beat < 5 && <T x={180} y={196} size={17} color={OYE.E} bold>4ε/3</T>}
      {beat >= 3 && <T x={300} y={196} size={17} color={OYE.E} bold>2ε/3</T>}
      {beat >= 5 && <T x={180} y={196} size={17} color={OYE.E} bold>{beat >= 6 ? "4ε/9" : "ε_r = 3"}</T>}
      {fuera && <T x={240} y={96} size={17} color={CAL.muted} bold>rama desconectada</T>}
    </Lienzo>
  );
}

function Transitorio({ beat }: { beat: number }) {
  const inicio = beat >= 1 && beat <= 2;
  const fin = beat >= 3;
  return (
    <Lienzo label="Circuito con tres condensadores, interruptor y amperímetro">
      <Hilo puntos={[[50, 106], [50, 70], [75, 70]]} />
      <Hilo puntos={[[50, 154], [50, 196]]} />
      <Hilo puntos={[[50, 244], [50, 275], [94, 275]]} />
      <Pila x={50} y={130} vertical /><T x={62} y={166} size={16} anchor="start" bold>100 V</T>
      <Interruptor x={50} y={220} vertical abierto={beat === 0} /><T x={76} y={226} size={16} bold>S</T>
      <circle cx={110} cy={275} r={16} fill="#fff" stroke={CAL.ink} strokeWidth={2} />
      <T x={110} y={281} size={17} bold>A</T>
      <Hilo puntos={[[126, 275], [166, 275]]} />
      <Resistencia x={190} y={275} texto="15 Ω" />
      <Hilo puntos={[[214, 275], [410, 275], [410, 234]]} />
      <Hilo puntos={[[87, 40], [75, 40], [75, 100], [87, 100]]} />
      <Hilo puntos={[[135, 40], [147, 40], [147, 100], [135, 100]]} />
      <Resistencia x={111} y={40} texto="25 Ω" />
      <Condensador x={111} y={100} /><T x={111} y={132} size={16} bold>15 µF</T>
      <Hilo puntos={[[147, 70], [176, 70]]} />
      <Resistencia x={200} y={70} texto="75 Ω" />
      <Hilo puntos={[[224, 70], [410, 70], [410, 90]]} />
      <Hilo puntos={[[250, 70], [250, 106]]} />
      <Condensador x={250} y={130} vertical /><T x={228} y={136} size={16} anchor="end" bold>20 µF</T>
      <Hilo puntos={[[250, 154], [250, 188]]} />
      <Resistencia x={250} y={212} vertical texto="50 Ω" />
      <Hilo puntos={[[250, 236], [250, 275]]} />
      <Hilo puntos={[[380, 106], [380, 90], [435, 90], [435, 106]]} />
      <Hilo puntos={[[380, 154], [380, 170], [435, 170], [435, 154]]} />
      <Condensador x={380} y={130} vertical /><T x={362} y={136} size={16} anchor="end" bold>10 µF</T>
      <Resistencia x={435} y={130} vertical /><T x={474} y={84} size={16} anchor="end" bold>25 Ω</T>
      <Hilo puntos={[[410, 170], [410, 186]]} />
      <Resistencia x={410} y={210} vertical texto="25 Ω" />
      <Nodo x={250} y={70} nombre="N" />
      {inicio && <T x={345} y={32} size={17} color={CAL.p} bold>condensadores = cables</T>}
      {fin && <T x={345} y={32} size={17} color={CAL.p} bold>condensadores = cortes</T>}
      {(beat === 2 || beat >= 4) && <T x={330} y={306} size={17} color={OYE.I} bold>{beat >= 4 ? "I = 20/33 A" : "I = 0,9375 A"}</T>}
    </Lienzo>
  );
}

function Lineas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos líneas con resistencia y pila">
      {[90, 230].map((y) => (
        <g key={y}>
          <Hilo puntos={[[70, y], [146, y]]} />
          <Resistencia x={170} y={y} texto="R" />
          <Hilo puntos={[[194, y], [286, y]]} />
          <Pila x={310} y={y} invertida texto="ε" />
          <Hilo puntos={[[334, y], [410, y]]} />
        </g>
      ))}
      <Nodo x={70} y={90} nombre="A" /><Nodo x={410} y={90} nombre="C" />
      <Nodo x={70} y={230} nombre="B" dy={28} /><Nodo x={410} y={230} nombre="D" dy={28} />
      <Corriente x={240} y={90} texto="I_1" />
      <Corriente x={240} y={230} ang={180} texto="I_2 = 2I_1" dy={28} />
      <path d="M 70 112 V 208" stroke={CAL.muted} strokeWidth={1.5} strokeDasharray="6 5" />
      <T x={84} y={166} size={17} anchor="start" bold>V_A − V_B = V</T>
      {beat >= 1 && <T x={320} y={126} size={17} color={OYE.E} bold>V_C = V_A − I_1 R + ε</T>}
      {beat >= 2 && <T x={320} y={164} size={17} color={OYE.E} bold>V_D = V_B + I_2 R + ε</T>}
    </Lienzo>
  );
}

function PuentePilas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Circuito con nudo central B">
      <Hilo puntos={[[60, 50], [106, 50]]} />
      <Pila x={130} y={50} invertida texto="ε" />
      <Hilo puntos={[[154, 50], [440, 50], [440, 136]]} />
      <Resistencia x={440} y={160} vertical /><T x={420} y={166} size={17} bold>R</T>
      <Hilo puntos={[[440, 184], [440, 280], [374, 280]]} />
      <Pila x={350} y={280} invertida texto="ε" />
      <Hilo puntos={[[326, 280], [204, 280]]} />
      <Resistencia x={180} y={280} texto="R" />
      <Hilo puntos={[[156, 280], [124, 280]]} />
      <Pila x={100} y={280} texto="ε" />
      <Hilo puntos={[[76, 280], [60, 280], [60, 50]]} />
      <Hilo puntos={[[260, 50], [260, 76]]} />
      <Condensador x={260} y={100} vertical texto="C" />
      <Hilo puntos={[[260, 124], [260, 201]]} />
      <Pila x={260} y={225} vertical invertida texto="ε" />
      <Hilo puntos={[[260, 249], [260, 280]]} />
      <Hilo puntos={[[60, 170], [96, 170]]} />
      <Condensador x={120} y={170} texto="C" />
      <Hilo puntos={[[144, 170], [176, 170]]} />
      <Resistencia x={200} y={170} texto="R" />
      <Hilo puntos={[[224, 170], [260, 170]]} />
      <Nodo x={60} y={170} nombre="A" dx={-18} dy={6} /><Nodo x={260} y={170} nombre="B" dx={20} dy={6} />
      <Nodo x={260} y={50} nombre="T" /><Nodo x={260} y={280} nombre="M" dy={28} />
      {beat >= 2 && <Corriente x={360} y={50} texto="I" />}
      {beat >= 3 && <T x={360} y={198} size={17} color={OYE.E} bold>V_M = V_A − ε/2</T>}
      {beat >= 4 && <T x={360} y={130} size={17} color={OYE.E} bold>V_B = V_A − 3ε/2</T>}
    </Lienzo>
  );
}

function Rombo({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos ramas entre L y D alimentadas por una pila">
      <Hilo puntos={[[60, 130], [60, 70], [100, 70]]} />
      <Hilo puntos={[[131, 35], [100, 35], [100, 95], [131, 95]]} />
      <Hilo puntos={[[179, 35], [210, 35], [210, 95], [179, 95]]} />
      <Condensador x={155} y={35} /><T x={300} y={20} size={16} bold>C = 10 µF; 1 mC</T>
      <Resistencia x={155} y={95} /><T x={155} y={124} size={16} bold>10 Ω</T>
      <Hilo puntos={[[210, 70], [306, 70]]} />
      <Resistencia x={330} y={70} texto="R_2" />
      <Hilo puntos={[[354, 70], [420, 70], [420, 130]]} />
      <Hilo puntos={[[60, 130], [60, 190], [131, 190]]} />
      <Resistencia x={155} y={190} texto="30 Ω" />
      <Hilo puntos={[[179, 190], [306, 190]]} />
      <Resistencia x={330} y={190} texto="5 Ω" />
      <Hilo puntos={[[354, 190], [420, 190], [420, 130]]} />
      <Hilo puntos={[[60, 130], [30, 130], [30, 270], [131, 270]]} />
      <Resistencia x={155} y={270} texto="R_1" />
      <Hilo puntos={[[179, 270], [296, 270]]} />
      <Pila x={320} y={270} texto="295 V" />
      <Hilo puntos={[[344, 270], [450, 270], [450, 130], [420, 130]]} />
      <Nodo x={60} y={130} nombre="L" dx={20} dy={6} /><Nodo x={420} y={130} nombre="D" dx={-20} dy={6} />
      <Nodo x={255} y={70} nombre="T" /><Nodo x={255} y={190} nombre="B" dy={28} />
      <Corriente x={90} y={190} texto="5 A" />
      {beat >= 2 && <Corriente x={80} y={70} texto="10 A" dx={-16} />}
      {beat >= 3 && <T x={240} y={150} size={17} color={OYE.E} bold>V_L − V_D = 175 V</T>}
      {beat >= 5 && <Corriente x={240} y={270} ang={180} texto="15 A" />}
    </Lienzo>
  );
}

function DosPilas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Circuito de dos pilas iguales con un condensador">
      <Hilo puntos={[[70, 106], [70, 50], [276, 50]]} />
      <Pila x={70} y={130} vertical /><T x={42} y={136} size={18} bold>ε</T>
      <Hilo puntos={[[70, 154], [70, 260], [126, 260]]} />
      <Resistencia x={150} y={260} texto="2R" />
      <Hilo puntos={[[174, 260], [291, 260]]} />
      <Hilo puntos={[[170, 50], [170, 131]]} />
      <Condensador x={170} y={155} vertical /><T x={140} y={161} size={18} bold>C</T>
      <Hilo puntos={[[170, 179], [170, 220], [240, 220]]} />
      <Hilo puntos={[[240, 50], [240, 131]]} />
      <Resistencia x={240} y={155} vertical texto="R" />
      <Hilo puntos={[[240, 179], [240, 260]]} />
      <Resistencia x={300} y={50} texto="R" />
      <Hilo puntos={[[324, 50], [390, 50], [390, 100]]} />
      <Hilo puntos={[[360, 126], [360, 100], [420, 100], [420, 126]]} />
      <Hilo puntos={[[360, 174], [360, 205], [420, 205], [420, 174]]} />
      <Resistencia x={360} y={150} vertical /><T x={340} y={156} size={17} anchor="end" bold>2R</T>
      <Resistencia x={420} y={150} vertical texto="2R" />
      <Hilo puntos={[[390, 205], [390, 260], [339, 260]]} />
      <Pila x={315} y={260} invertida texto="ε" />
      <Nodo x={240} y={50} nombre="N_1" /><Nodo x={240} y={260} nombre="N_2" dx={24} dy={-10} />
      {beat >= 2 && <Corriente x={70} y={80} ang={90} texto="I_1" dx={24} dy={6} />}
      {beat >= 2 && <Corriente x={360} y={260} ang={0} texto="I_2" dy={28} />}
      {beat >= 3 && <T x={240} y={302} size={17} color={OYE.E} bold>{beat >= 4 ? "I_1 = I_2 = ε/(4R)" : "V(N_1) − V(N_2) = ε/2"}</T>}
    </Lienzo>
  );
}

function Paralelas({ beat }: { beat: number }) {
  const serie = beat >= 4;
  return (
    <Lienzo label={serie ? "Las tres resistencias en serie" : "Las tres resistencias en paralelo"}>
      {serie ? (
        <g>
          <Hilo puntos={[[60, 136], [60, 80], [106, 80]]} />
          <Resistencia x={130} y={80} texto="120 kΩ" />
          <Hilo puntos={[[154, 80], [216, 80]]} />
          <Resistencia x={240} y={80} texto="60 kΩ" />
          <Hilo puntos={[[264, 80], [326, 80]]} />
          <Resistencia x={350} y={80} texto="40 kΩ" />
          <Hilo puntos={[[374, 80], [420, 80], [420, 240], [60, 240], [60, 184]]} />
          {beat >= 5 && <Corriente x={240} y={240} ang={180} texto="12/11 mA" />}
        </g>
      ) : (
        <g>
          <Hilo puntos={[[60, 136], [60, 60], [370, 60]]} />
          <Hilo puntos={[[60, 184], [60, 260], [370, 260]]} />
          {[{ x: 170, i: "2 mA", r: "120 kΩ" }, { x: 270, i: "4 mA", r: "60 kΩ" }, { x: 370, i: "6 mA", r: "40 kΩ" }].map((b) => (
            <g key={b.x}>
              <Hilo puntos={[[b.x, 60], [b.x, 136]]} />
              <Resistencia x={b.x} y={160} vertical />
              <Hilo puntos={[[b.x, 184], [b.x, 260]]} />
              <Corriente x={b.x} y={100} ang={-90} texto={b.i} dx={34} dy={6} />
              {beat >= 3 && <T x={b.x + 18} y={166} size={16} anchor="start" bold>{b.r}</T>}
            </g>
          ))}
          <T x={240} y={302} size={17} bold>equivalente: 20 kΩ</T>
        </g>
      )}
      <Pila x={60} y={160} vertical />
      <T x={serie ? 110 : 108} y={166} size={17} bold>{beat >= 2 ? "240 V" : "V"}</T>
    </Lienzo>
  );
}

function Interruptores({ beat }: { beat: number }) {
  const cerrados = beat >= 3;
  return (
    <Lienzo label="Circuito con amperímetro y dos interruptores">
      <Hilo puntos={[[70, 70], [126, 70]]} />
      <Resistencia x={150} y={70} texto="300 Ω" />
      <Hilo puntos={[[174, 70], [219, 70]]} />
      <circle cx={235} cy={70} r={16} fill="#fff" stroke={CAL.ink} strokeWidth={2} />
      <T x={235} y={76} size={17} bold>A</T>
      <Hilo puntos={[[251, 70], [400, 70], [400, 141]]} />
      <Resistencia x={400} y={165} vertical /><T x={416} y={171} size={16} anchor="start" bold>50 Ω</T>
      <Hilo puntos={[[400, 189], [400, 270], [304, 270]]} />
      <Pila x={280} y={270} texto="1,5 V" />
      <Hilo puntos={[[256, 270], [184, 270]]} />
      <Resistencia x={160} y={270} texto="100 Ω" />
      <Hilo puntos={[[136, 270], [70, 270], [70, 70]]} />
      <Hilo puntos={[[70, 170], [146, 170]]} />
      <Resistencia x={170} y={170} texto="R" />
      <Hilo puntos={[[194, 170], [300, 170], [300, 144]]} />
      <Interruptor x={300} y={120} vertical abierto={!cerrados} /><T x={272} y={126} size={17} bold>1</T>
      <Hilo puntos={[[300, 96], [300, 70]]} />
      <Hilo puntos={[[355, 70], [355, 146]]} />
      <Interruptor x={355} y={170} vertical abierto={!cerrados} /><T x={336} y={176} size={17} bold>2</T>
      <Hilo puntos={[[355, 194], [355, 270]]} />
      <Nodo x={300} y={70} nombre="N" /><Nodo x={70} y={170} nombre="L" dx={-18} dy={6} />
      {beat >= 2 && <T x={235} y={34} size={17} color={OYE.I} bold>I = 1/300 A</T>}
      {beat >= 4 && <T x={210} y={222} size={17} color={CAL.p} bold>R en paralelo con 300 Ω</T>}
    </Lienzo>
  );
}

function Hilos({ beat }: { beat: number }) {
  const barra = (x: number, y: number, w: number, color: string, t: string) => (
    <g>
      <rect x={x} y={y - 15} width={w} height={30} rx={8} fill={color} stroke={CAL.ink} strokeWidth={2} />
      <T x={x + w / 2} y={y + 6} size={17} bold>{t}</T>
    </g>
  );
  return (
    <Lienzo label="Dos alambres en serie y en paralelo">
      <T x={240} y={26} size={18} bold>1) en serie, 10 V</T>
      <Hilo puntos={[[50, 66], [80, 66]]} />
      {barra(80, 66, 150, "#e8c9a6", "ρ_1")}
      {barra(250, 66, 150, "#cfd6de", "ρ_2 = 2ρ_1")}
      <Hilo puntos={[[230, 66], [250, 66]]} />
      <Hilo puntos={[[400, 66], [430, 66]]} />
      {beat >= 2 && <T x={240} y={114} size={17} color={OYE.I} bold>J = 3,33 · 10⁶ A/m² en los dos</T>}
      {beat >= 3 && <T x={155} y={140} size={17} color={OYE.E} bold>3,33 V</T>}
      {beat >= 3 && <T x={325} y={140} size={17} color={OYE.E} bold>6,67 V</T>}
      <T x={240} y={174} size={18} bold>2) en paralelo, 10 V</T>
      {barra(140, 208, 200, "#e8c9a6", "ρ_1")}
      {barra(140, 262, 200, "#cfd6de", "ρ_2")}
      <Hilo puntos={[[140, 208], [90, 208], [90, 262], [140, 262]]} />
      <Hilo puntos={[[340, 208], [390, 208], [390, 262], [340, 262]]} />
      <Hilo puntos={[[50, 235], [90, 235]]} />
      <Hilo puntos={[[390, 235], [430, 235]]} />
      {beat >= 4 && <T x={240} y={304} size={17} color={OYE.E} bold>E = 10 V/m en los dos</T>}
      {beat >= 5 && <T x={424} y={190} size={16} color={OYE.I} bold>J_1 = 10⁷</T>}
      {beat >= 5 && <T x={424} y={292} size={16} color={OYE.I} bold>J_2 = 5 · 10⁶</T>}
    </Lienzo>
  );
}

const Carga = ({ beat }: { beat: number }) =>
  beat >= 2 ? (
    <Curvas label="Carga del condensador, con τ = 2 s" vista={{ xMin: -0.6, xMax: 12, yMin: -10, yMax: 140 }} yLabel="q (µC)" f={(t) => (t < 0 ? 0 : 120 * (1 - Math.exp(-t / 2)))} />
  ) : (
    <Malla label="Pila de 12 V con resistencia y condensador" fuente="12 V" elementos={["200 kΩ", "10 µF"]} />
  );
const Descarga = ({ beat }: { beat: number }) =>
  beat >= 1 ? (
    <Curvas label="Tensión del condensador al descargarse" vista={{ xMin: -1.5, xMax: 26, yMin: -10, yMax: 115 }} yLabel="V" f={(t) => (t < 0 ? 100 : 100 * Math.exp(-t / 5))} />
  ) : (
    <Malla label="Condensador cargado que se descarga por una resistencia" fuente="100 V" elementos={["1 MΩ"]} />
  );

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Cargar un condensador": Carga,
  "Descarga a través de una resistencia": Descarga,
  "Carga de un condensador de 1 µF": CargaQ,
  "Tres ramas y un condensador": TresRamas,
  "Dos condensadores en serie en un circuito": DosMallasC,
  "Desconectar la rama y meter un dieléctrico": Dielectrico,
  "El amperímetro al cerrar y mucho después": Transitorio,
  "Dos líneas y un voltímetro": Lineas,
  "Potencial entre A y B con varias pilas": PuentePilas,
  "Las dos resistencias que faltan": Rombo,
  "Intensidades por dos pilas y carga": DosPilas,
  "De paralelo a serie": Paralelas,
  "La misma lectura con dos interruptores": Interruptores,
  "Dos alambres a 10 V": Hilos,
};
