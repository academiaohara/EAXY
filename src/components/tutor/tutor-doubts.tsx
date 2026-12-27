"use client";

import { useState } from "react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { ALGEBRA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/AlgebraEjercicios";
import { NUMEROS1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/NumerosEjercicios";
import { TRIGONOMETRIA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/TrigonometriaEjercicios";
import { GEOMETRIA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/GeometriaEjercicios";
import { FUNCIONES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/FuncionesEjercicios";
import { LIMITES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/LimitesEjercicios";
import { DERIVADAS1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/DerivadasEjercicios";
import { SUCESIONES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/SucesionesEjercicios";
import { ESTADISTICA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/EstadisticaEjercicios";
import { PROBABILIDAD1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/ProbabilidadEjercicios";
import { MATRICES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/MatricesEjercicios";
import { DETERMINANTES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DeterminantesEjercicios";
import { SISTEMAS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/SistemasEjercicios";
import { VECTORES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/VectoresEjercicios";
import { RECTASPLANOS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/RectasPlanosEjercicios";
import { METRICA2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/MetricaEjercicios";
import { LIMITES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/LimitesEjercicios";
import { DERIVADAS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DerivadasEjercicios";
import { REPRESENTACION2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/RepresentacionEjercicios";
import { INTEGRALES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/IntegralesEjercicios";
import { PROBABILIDAD2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/ProbabilidadEjercicios";
import { DISTRIBUCIONES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DistribucionesEjercicios";
import { PROGRAMACION2C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss2/ProgramacionEjercicios";
import { ESTIMACION2C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss2/EstimacionEjercicios";
import { NUMEROS1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/NumerosEjercicios";
import { FINANCIERA1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/FinancieraEjercicios";
import { DERIVADAS1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/DerivadasEjercicios";
import { COMBINATORIA1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/CombinatoriaEjercicios";
import { SISTEMAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/SistemasEjercicios";
import { PROGRESIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/ProgresionesEjercicios";
import { POTENCIAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/PotenciasEjercicios";
import { METRICOS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/MetricosEjercicios";
import { LINEALES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/LinealesEjercicios";
import { GRAFICAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/GraficasEjercicios";
import { FRACCIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/FraccionesEjercicios";
import { ECUACIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/EcuacionesEjercicios";
import { CUERPOS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/CuerposEjercicios";
import { ALGEBRA3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/AlgebraEjercicios";
import { ALGEBRA2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/AlgebraEjercicios";
import { CUERPOS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/CuerposEjercicios";
import { ECUACIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EcuacionesEjercicios";
import { ENTEROS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EnterosEjercicios";
import { ESTADISTICA2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EstadisticaEjercicios";
import { FRACCIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/FraccionesEjercicios";
import { FUNCIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/FuncionesEjercicios";
import { PITAGORAS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/PitagorasEjercicios";
import { PROPORCIONALIDAD2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/ProporcionalidadEjercicios";
import { SEXAGESIMAL_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/SexagesimalEjercicios";
import { SISTEMAS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/SistemasEjercicios";
import { VOLUMEN2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/VolumenEjercicios";
import { ALGEBRA_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/AlgebraEjercicios";
import { AREAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/AreasEjercicios";
import { DECIMALES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/DecimalesEjercicios";
import { DIVISIBILIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/DivisibilidadEjercicios";
import { ENTEROS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/EnterosEjercicios";
import { FIGURAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/FigurasEjercicios";
import { FRACCIONES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios";
import { GRAFICAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/GraficasEjercicios";
import { METRICO_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/MetricoEjercicios";
import { NATURALES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/NaturalesEjercicios";
import { OPFRACCIONES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/OpFraccionesEjercicios";
import { POTENCIAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/PotenciasEjercicios";
import { PROBABILIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/ProbabilidadEjercicios";
import { PROPORCIONALIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/ProporcionalidadEjercicios";
import { RECTAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/RectasAngulosEjercicios";
import { ANALITICA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/AnaliticaEjercicios";
import { ARITMETICOS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/AritmeticosEjercicios";
import { DECIMALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/DecimalesEjercicios";
import { ECUACIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EcuacionesEjercicios";
import { ELEMENTALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ElementalesEjercicios";
import { ENTEROS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EnterosEjercicios";
import { ESTADISTICA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EstadisticaEjercicios";
import { EXPRESIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ExpresionesEjercicios";
import { FUNCIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/FuncionesEjercicios";
import { LINEALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/LinealesEjercicios";
import { PROBABILIDAD4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ProbabilidadEjercicios";
import { REALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/RealesEjercicios";
import { SEMEJANZA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/SemejanzaEjercicios";
import { SISTEMAS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/SistemasEjercicios";
import { EXERCISES as TRANSFORMADORES_ME_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import { EXERCISES as GENERADORESI_ME_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import { EXERCISES as MOTORESI_ME_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import { EXERCISES as GENERADORESII_ME_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import { EXERCISES as MOTORESII_ME_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import { EXERCISES as PCP1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import { EXERCISES as PCP2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import { EXERCISES as PCP3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import { EXERCISES as PCP4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import { EXERCISES as PCP5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import { EXERCISES as PCP6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import { EXERCISES as PCP7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import { EXERCISES as PCP8_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import { EXERCISES as ALG1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/ComplejosEjercicios";
import { EXERCISES as ALG2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/SistemasEjercicios";
import { EXERCISES as ALG3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/EspaciosEjercicios";
import { EXERCISES as ALG4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/AplicacionesEjercicios";
import { EXERCISES as ALG5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/DiagonalizacionEjercicios";
import { EXERCISES as ALG6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-alg/EuclideoEjercicios";
import { EXERCISES as INF1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/LogicaEjercicios";
import { EXERCISES as INF2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/PythonEjercicios";
import { EXERCISES as INF3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/FuncionesEjercicios";
import { EXERCISES as INF4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/BasesDatosEjercicios";
import { EXERCISES as INF5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/HardwareEjercicios";
import { EXERCISES as INF6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/SistemasEjercicios";
import { EXERCISES as INF7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-inf/HojaCalculoEjercicios";
import { EXERCISES as EMP1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/EconomiaEjercicios";
import { EXERCISES as EMP2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/TiposEmpresaEjercicios";
import { EXERCISES as EMP3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/EstrategiaEjercicios";
import { EXERCISES as EMP4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/FinanzasEjercicios";
import { EXERCISES as EMP5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/ProduccionEjercicios";
import { EXERCISES as EMP6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/MarketingEjercicios";
import { EXERCISES as EMP7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-emp/DireccionEjercicios";
import { EXERCISES as MYT1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/CinematicaEjercicios";
import { EXERCISES as MYT2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/DinamicaEjercicios";
import { EXERCISES as MYT3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/EnergiaEjercicios";
import { EXERCISES as MYT4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/SolidoEjercicios";
import { EXERCISES as MYT5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/CalorEjercicios";
import { EXERCISES as MYT6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/GasEjercicios";
import { EXERCISES as MYT7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-myt/MaquinaEjercicios";
import { EXERCISES as CAL1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-calc/FuncionesEjercicios";
import { EXERCISES as CAL2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-calc/IntegralEjercicios";
import { EXERCISES as CAL3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-calc/SeriesEjercicios";
import { EXERCISES as CAL4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-calc/VariasVariablesEjercicios";
import { EXERCISES as UNI_EST1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/DescriptivaEjercicios";
import { EXERCISES as UNI_EST2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/ProbabilidadEjercicios";
import { EXERCISES as UNI_EST3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/VariablesEjercicios";
import { EXERCISES as UNI_EST4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/EstimacionEjercicios";
import { EXERCISES as UNI_EST5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/ContrastesEjercicios";
import { EXERCISES as UNI_EST6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/RelacionEjercicios";
import { EXERCISES as UNI_EST7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-est/FiabilidadEjercicios";
import { EXERCISES as UNI_QUI1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/EstequiometriaEjercicios";
import { EXERCISES as UNI_QUI2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/AtomoEnlaceEjercicios";
import { EXERCISES as UNI_QUI3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/FuerzasFasesEjercicios";
import { EXERCISES as UNI_QUI4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/GasesEjercicios";
import { EXERCISES as UNI_QUI5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/TermoEjercicios";
import { EXERCISES as UNI_QUI6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/CineticaEjercicios";
import { EXERCISES as UNI_QUI7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/EquilibrioEjercicios";
import { EXERCISES as UNI_QUI8_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/AcidosBasesEjercicios";
import { EXERCISES as UNI_QUI9_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-qui/RedoxEjercicios";
import { EXERCISES as UNI_NUM1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/ErroresEjercicios";
import { EXERCISES as UNI_NUM2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/EcuacionesEjercicios";
import { EXERCISES as UNI_NUM3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/SistemasEjercicios";
import { EXERCISES as UNI_NUM4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/AjusteEjercicios";
import { EXERCISES as UNI_NUM5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/DerivacionIntegracionEjercicios";
import { EXERCISES as UNI_NUM6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-num/EdoEjercicios";
import { EXERCISES as UNI_OYE1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/CampoEjercicios";
import { EXERCISES as UNI_OYE2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/ConductoresEjercicios";
import { EXERCISES as UNI_OYE3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/CircuitosEjercicios";
import { EXERCISES as UNI_OYE4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/FuerzaMagneticaEjercicios";
import { EXERCISES as UNI_OYE5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/FuentesEjercicios";
import { EXERCISES as UNI_OYE6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/InduccionEjercicios";
import { EXERCISES as UNI_OYE7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-oye/OndasEjercicios";
import { EXERCISES as UNI_EGR1_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/InterseccionesEjercicios";
import { EXERCISES as UNI_EGR2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/DiedricoEjercicios";
import { EXERCISES as UNI_EGR3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotadoEjercicios";
import { EXERCISES as UNI_EGR4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/PerspectivaEjercicios";
import { EXERCISES as UNI_EGR5_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/CortesEjercicios";
import { EXERCISES as UNI_EGR6_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotacionEjercicios";
import { EXERCISES as UNI_EGR7_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/ConjuntosEjercicios";
import { EXERCISES as UNI_EGR8_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/uni-egr/CadEjercicios";
import { COMBINATORIA4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/CombinatoriaEjercicios";
import { ECUACIONES4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/EcuacionesEjercicios";
import { POLINOMIOS4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/PolinomiosEjercicios";
import { REALES4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/RealesEjercicios";
import { TRIGONOMETRIA4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/TrigonometriaEjercicios";
import { DoubtBoard } from "@/components/tutor/doubt-board";
import { anchorLabel } from "@/components/tutor/doubt-explanation";
import { TutorMascot } from "@/components/tutor/tutor-mascot";
import { TUTOR_NICKNAME } from "@/lib/tutor/identity";
import type { DoubtAnchor, ExerciseDoubts } from "@/lib/tutor/doubts";
import { EXERCISE_DOUBTS } from "@/lib/tutor/dudas";
import { cn } from "@/lib/utils";

/** Ejercicios de cada cuaderno que pueden llevar dudas (clave: `setId` de `ExerciseDoubts`). */
export const EXERCISE_SETS: Record<string, ExerciseSpec[]> = {
  "e1b-algebra": ALGEBRA1B_EJERCICIOS,
  "e1b-numeros": NUMEROS1B_EJERCICIOS,
  "e1b-trigonometria": TRIGONOMETRIA1B_EJERCICIOS,
  "e1b-geometria": GEOMETRIA1B_EJERCICIOS,
  "e1b-funciones": FUNCIONES1B_EJERCICIOS,
  "e1b-limites": LIMITES1B_EJERCICIOS,
  "e1b-derivadas": DERIVADAS1B_EJERCICIOS,
  "e1b-sucesiones": SUCESIONES1B_EJERCICIOS,
  "e1b-estadistica": ESTADISTICA1B_EJERCICIOS,
  "e1b-probabilidad": PROBABILIDAD1B_EJERCICIOS,
  "e2b-matrices": MATRICES2B_EJERCICIOS,
  "e2b-determinantes": DETERMINANTES2B_EJERCICIOS,
  "e2b-sistemas": SISTEMAS2B_EJERCICIOS,
  "e2b-vectores": VECTORES2B_EJERCICIOS,
  "e2b-rectasplanos": RECTASPLANOS2B_EJERCICIOS,
  "e2b-metrica": METRICA2B_EJERCICIOS,
  "e2b-limites": LIMITES2B_EJERCICIOS,
  "e2b-derivadas": DERIVADAS2B_EJERCICIOS,
  "e2b-representacion": REPRESENTACION2B_EJERCICIOS,
  "e2b-integrales": INTEGRALES2B_EJERCICIOS,
  "e2b-probabilidad": PROBABILIDAD2B_EJERCICIOS,
  "e2b-distribuciones": DISTRIBUCIONES2B_EJERCICIOS,
  "e4e-analitica": ANALITICA4_EJERCICIOS,
  "e4e-aritmeticos": ARITMETICOS4_EJERCICIOS,
  "e4e-decimales": DECIMALES4_EJERCICIOS,
  "e4e-ecuaciones": ECUACIONES4_EJERCICIOS,
  "e4e-elementales": ELEMENTALES4_EJERCICIOS,
  "e4e-enteros": ENTEROS4_EJERCICIOS,
  "e4e-estadistica": ESTADISTICA4_EJERCICIOS,
  "e4e-expresiones": EXPRESIONES4_EJERCICIOS,
  "e4e-funciones": FUNCIONES4_EJERCICIOS,
  "e4e-lineales": LINEALES4_EJERCICIOS,
  "e4e-probabilidad": PROBABILIDAD4_EJERCICIOS,
  "e4e-reales": REALES4_EJERCICIOS,
  "e4e-semejanza": SEMEJANZA4_EJERCICIOS,
  "e4e-sistemas": SISTEMAS4_EJERCICIOS,
  "me1-ejercicios": TRANSFORMADORES_ME_EJERCICIOS,
  "me2-ejercicios": GENERADORESI_ME_EJERCICIOS,
  "me3-ejercicios": MOTORESI_ME_EJERCICIOS,
  "me4-ejercicios": GENERADORESII_ME_EJERCICIOS,
  "me5-ejercicios": MOTORESII_ME_EJERCICIOS,
  "pcp1-ejercicios": PCP1_EJERCICIOS,
  "pcp2-ejercicios": PCP2_EJERCICIOS,
  "pcp3-ejercicios": PCP3_EJERCICIOS,
  "pcp4-ejercicios": PCP4_EJERCICIOS,
  "pcp5-ejercicios": PCP5_EJERCICIOS,
  "pcp6-ejercicios": PCP6_EJERCICIOS,
  "pcp7-ejercicios": PCP7_EJERCICIOS,
  "pcp8-ejercicios": PCP8_EJERCICIOS,
  "alg1-ejercicios": ALG1_EJERCICIOS,
  "alg2-ejercicios": ALG2_EJERCICIOS,
  "alg3-ejercicios": ALG3_EJERCICIOS,
  "alg4-ejercicios": ALG4_EJERCICIOS,
  "alg5-ejercicios": ALG5_EJERCICIOS,
  "alg6-ejercicios": ALG6_EJERCICIOS,
  "inf1-ejercicios": INF1_EJERCICIOS,
  "inf2-ejercicios": INF2_EJERCICIOS,
  "inf3-ejercicios": INF3_EJERCICIOS,
  "inf4-ejercicios": INF4_EJERCICIOS,
  "inf5-ejercicios": INF5_EJERCICIOS,
  "inf6-ejercicios": INF6_EJERCICIOS,
  "inf7-ejercicios": INF7_EJERCICIOS,
  "emp1-ejercicios": EMP1_EJERCICIOS,
  "emp2-ejercicios": EMP2_EJERCICIOS,
  "emp3-ejercicios": EMP3_EJERCICIOS,
  "emp4-ejercicios": EMP4_EJERCICIOS,
  "emp5-ejercicios": EMP5_EJERCICIOS,
  "emp6-ejercicios": EMP6_EJERCICIOS,
  "emp7-ejercicios": EMP7_EJERCICIOS,
  "myt1-ejercicios": MYT1_EJERCICIOS,
  "myt2-ejercicios": MYT2_EJERCICIOS,
  "myt3-ejercicios": MYT3_EJERCICIOS,
  "myt4-ejercicios": MYT4_EJERCICIOS,
  "myt5-ejercicios": MYT5_EJERCICIOS,
  "myt6-ejercicios": MYT6_EJERCICIOS,
  "myt7-ejercicios": MYT7_EJERCICIOS,
  "cal1-ejercicios": CAL1_EJERCICIOS,
  "cal2-ejercicios": CAL2_EJERCICIOS,
  "cal3-ejercicios": CAL3_EJERCICIOS,
  "cal4-ejercicios": CAL4_EJERCICIOS,
  "e4b-combinatoria": COMBINATORIA4B_EJERCICIOS,
  "e4b-ecuaciones": ECUACIONES4B_EJERCICIOS,
  "e4b-polinomios": POLINOMIOS4B_EJERCICIOS,
  "e4b-reales": REALES4B_EJERCICIOS,
  "e4b-trigonometria": TRIGONOMETRIA4B_EJERCICIOS,
  "e3e-algebra": ALGEBRA3_EJERCICIOS,
  "e3e-cuerpos": CUERPOS3_EJERCICIOS,
  "e3e-ecuaciones": ECUACIONES3_EJERCICIOS,
  "e3e-fracciones": FRACCIONES3_EJERCICIOS,
  "e3e-graficas": GRAFICAS3_EJERCICIOS,
  "e3e-lineales": LINEALES3_EJERCICIOS,
  "e3e-metricos": METRICOS3_EJERCICIOS,
  "e3e-potencias": POTENCIAS3_EJERCICIOS,
  "e3e-progresiones": PROGRESIONES3_EJERCICIOS,
  "e3e-sistemas": SISTEMAS3_EJERCICIOS,
  "e1c-combinatoria": COMBINATORIA1C_EJERCICIOS,
  "e1c-derivadas": DERIVADAS1C_EJERCICIOS,
  "e1c-financiera": FINANCIERA1C_EJERCICIOS,
  "e1c-numeros": NUMEROS1C_EJERCICIOS,
  "e2c-estimacion": ESTIMACION2C_EJERCICIOS,
  "e2c-programacion": PROGRAMACION2C_EJERCICIOS,
  "e2e-algebra": ALGEBRA2_EJERCICIOS,
  "e2e-cuerpos": CUERPOS2_EJERCICIOS,
  "e2e-ecuaciones": ECUACIONES2_EJERCICIOS,
  "e2e-enteros": ENTEROS2_EJERCICIOS,
  "e2e-estadistica": ESTADISTICA2_EJERCICIOS,
  "e2e-fracciones": FRACCIONES2_EJERCICIOS,
  "e2e-funciones": FUNCIONES2_EJERCICIOS,
  "e2e-pitagoras": PITAGORAS2_EJERCICIOS,
  "e2e-proporcionalidad": PROPORCIONALIDAD2_EJERCICIOS,
  "e2e-sexagesimal": SEXAGESIMAL_EJERCICIOS,
  "e2e-sistemas": SISTEMAS2_EJERCICIOS,
  "e2e-volumen": VOLUMEN2_EJERCICIOS,
  "e1e-algebra": ALGEBRA_EJERCICIOS,
  "e1e-areas": AREAS_EJERCICIOS,
  "e1e-decimales": DECIMALES_EJERCICIOS,
  "e1e-divisibilidad": DIVISIBILIDAD_EJERCICIOS,
  "e1e-enteros": ENTEROS_EJERCICIOS,
  "e1e-figuras": FIGURAS_EJERCICIOS,
  "e1e-fracciones": FRACCIONES_EJERCICIOS,
  "e1e-graficas": GRAFICAS_EJERCICIOS,
  "e1e-metrico": METRICO_EJERCICIOS,
  "e1e-naturales": NATURALES_EJERCICIOS,
  "e1e-opfracciones": OPFRACCIONES_EJERCICIOS,
  "e1e-potencias": POTENCIAS_EJERCICIOS,
  "e1e-probabilidad": PROBABILIDAD_EJERCICIOS,
  "e1e-proporcionalidad": PROPORCIONALIDAD_EJERCICIOS,
  "e1e-rectas": RECTAS_EJERCICIOS,
  "est1-ejercicios": UNI_EST1_EJERCICIOS,
  "est2-ejercicios": UNI_EST2_EJERCICIOS,
  "est3-ejercicios": UNI_EST3_EJERCICIOS,
  "est4-ejercicios": UNI_EST4_EJERCICIOS,
  "est5-ejercicios": UNI_EST5_EJERCICIOS,
  "est6-ejercicios": UNI_EST6_EJERCICIOS,
  "est7-ejercicios": UNI_EST7_EJERCICIOS,
  "qca1-ejercicios": UNI_QUI1_EJERCICIOS,
  "qca2-ejercicios": UNI_QUI2_EJERCICIOS,
  "qca3-ejercicios": UNI_QUI3_EJERCICIOS,
  "qca4-ejercicios": UNI_QUI4_EJERCICIOS,
  "qca5-ejercicios": UNI_QUI5_EJERCICIOS,
  "qca6-ejercicios": UNI_QUI6_EJERCICIOS,
  "qca7-ejercicios": UNI_QUI7_EJERCICIOS,
  "qca8-ejercicios": UNI_QUI8_EJERCICIOS,
  "qca9-ejercicios": UNI_QUI9_EJERCICIOS,
  "num1-ejercicios": UNI_NUM1_EJERCICIOS,
  "num2-ejercicios": UNI_NUM2_EJERCICIOS,
  "num3-ejercicios": UNI_NUM3_EJERCICIOS,
  "num4-ejercicios": UNI_NUM4_EJERCICIOS,
  "num5-ejercicios": UNI_NUM5_EJERCICIOS,
  "num6-ejercicios": UNI_NUM6_EJERCICIOS,
  "oye1-ejercicios": UNI_OYE1_EJERCICIOS,
  "oye2-ejercicios": UNI_OYE2_EJERCICIOS,
  "oye3-ejercicios": UNI_OYE3_EJERCICIOS,
  "oye4-ejercicios": UNI_OYE4_EJERCICIOS,
  "oye5-ejercicios": UNI_OYE5_EJERCICIOS,
  "oye6-ejercicios": UNI_OYE6_EJERCICIOS,
  "oye7-ejercicios": UNI_OYE7_EJERCICIOS,
  "egr1-ejercicios": UNI_EGR1_EJERCICIOS,
  "egr2-ejercicios": UNI_EGR2_EJERCICIOS,
  "egr3-ejercicios": UNI_EGR3_EJERCICIOS,
  "egr4-ejercicios": UNI_EGR4_EJERCICIOS,
  "egr5-ejercicios": UNI_EGR5_EJERCICIOS,
  "egr6-ejercicios": UNI_EGR6_EJERCICIOS,
  "egr7-ejercicios": UNI_EGR7_EJERCICIOS,
  "egr8-ejercicios": UNI_EGR8_EJERCICIOS,
};

export function exerciseFor(doubts: ExerciseDoubts): ExerciseSpec | undefined {
  return EXERCISE_SETS[doubts.setId]?.[doubts.index];
}

/** Frase con la que se encabeza cada sección de la barra: el paso de la resolución al que se refieren las dudas. */
function sectionSubtitle(exercise: ExerciseSpec, at: DoubtAnchor): string | null {
  if (typeof at === "number") return exercise.steps[at - 1]?.say ?? null;
  return at === "enunciado" ? "Lo que nos piden" : "La solución";
}

/**
 * Dudas al tutor sobre un ejercicio resuelto. En la barra lateral, las dudas
 * que podría tener un alumno a lo largo de la resolución, en secciones
 * encabezadas por el paso al que se refieren; al elegir una, la explicación
 * sale en la pizarra de la derecha. Sin duda elegida, la pizarra muestra la
 * resolución del ejercicio.
 */
export function TutorDoubts({ doubtsId }: { doubtsId?: string }) {
  const [currentId, setCurrentId] = useState(doubtsId);
  const doubts = EXERCISE_DOUBTS.find((entry) => entry.id === currentId) ?? EXERCISE_DOUBTS[0]!;
  const exercise = exerciseFor(doubts);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!exercise) return null;

  const selected =
    doubts.sections
      .flatMap((section) => section.doubts.map((doubt) => ({ at: section.at, doubt })))
      .find((entry) => entry.doubt.id === selectedId) ?? null;

  return (
    <div className="grid h-[calc(100dvh-4.25rem)] min-h-[32rem] grid-cols-[24rem_minmax(0,1fr)]" data-testid="tutor-doubts">
      <aside
        className="flex min-h-0 flex-col gap-5 overflow-y-auto border-r border-slate-200 bg-white px-5 py-6"
        aria-label={`Dudas para ${TUTOR_NICKNAME}`}
      >
        <div className="flex items-center gap-3">
          <TutorMascot mood={selected ? "happy" : "idle"} size={52} label={null} />
          <div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-ink">Pregunta a {TUTOR_NICKNAME}</h1>
            <p className="text-sm text-ink-muted">Elige tu duda y la vemos en la pizarra.</p>
          </div>
        </div>

        {EXERCISE_DOUBTS.length > 1 && (
          <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
            Ejercicio
            <select
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm font-normal text-ink"
              value={doubts.id}
              onChange={(event) => {
                setCurrentId(event.target.value);
                setSelectedId(null);
              }}
              data-testid="tutor-exercise-select"
            >
              {EXERCISE_DOUBTS.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.course}; {entry.index + 1}. {exerciseFor(entry)?.title ?? entry.id}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
          <p className="text-xs font-medium text-ink-muted">
            {doubts.course}; Ejercicio {doubts.index + 1}
          </p>
          <p className="font-medium text-ink">{exercise.title}</p>
          {typeof exercise.statement === "string" && (
            <div className="mt-1 text-sm text-ink">
              <MathRenderer text={exercise.statement.replace(/\$\$/g, "$")} />
            </div>
          )}
          <button
            type="button"
            className={cn(
              "mt-2 text-sm font-medium text-ink underline decoration-slate-300 underline-offset-4 hover:decoration-ink",
              selected === null && "decoration-ink",
            )}
            aria-current={selected === null || undefined}
            onClick={() => setSelectedId(null)}
            data-testid="tutor-show-resolution"
          >
            Ver la resolución
          </button>
        </div>

        <nav className="flex flex-col gap-5" aria-label="Dudas por paso">
          {doubts.sections.map((section) => {
            const subtitle = sectionSubtitle(exercise, section.at);
            return (
              <section key={String(section.at)} className="flex flex-col gap-1.5" data-testid="tutor-doubt-section">
                <h2 className="text-sm font-semibold text-ink">
                  {anchorLabel(section.at)}
                  {subtitle && <span className="block text-xs font-normal leading-snug text-ink-muted">{subtitle}</span>}
                </h2>
                <ul className="flex flex-col gap-0.5">
                  {section.doubts.map((doubt) => {
                    const active = doubt.id === selectedId;
                    return (
                      <li key={doubt.id}>
                        <button
                          type="button"
                          aria-current={active || undefined}
                          className={cn(
                            "w-full rounded-lg px-2 py-1.5 text-left text-sm text-ink hover:bg-slate-100",
                            active && "bg-slate-100 font-medium",
                          )}
                          onClick={() => setSelectedId(doubt.id)}
                        >
                          {doubt.question}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </nav>
      </aside>

      <main className="tz-desk min-h-0 p-6">
        <DoubtBoard exercise={exercise} number={doubts.index + 1} selected={selected} />
      </main>
    </div>
  );
}
