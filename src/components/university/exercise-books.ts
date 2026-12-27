import type { ComponentType } from "react";
import TransformadoresEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import GeneradoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import MotoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import GeneradoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import MotoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import PrevisionEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import AgregadoEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import MpsEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import MrpEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import CapacidadEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import SecuenciacionEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import ModelosLinealesEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import HojaEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import ComplejosEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/ComplejosEjercicios";
import SistemasEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/SistemasEjercicios";
import EspaciosEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/EspaciosEjercicios";
import AplicacionesEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/AplicacionesEjercicios";
import DiagonalizacionEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/DiagonalizacionEjercicios";
import EuclideoEjercicios from "@/components/lesson/notebook/ejercicios/uni-alg/EuclideoEjercicios";
import LogicaEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/LogicaEjercicios";
import PythonEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/PythonEjercicios";
import FuncionesListasEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/FuncionesEjercicios";
import BasesDatosEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/BasesDatosEjercicios";
import HardwareEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/HardwareEjercicios";
import SistemasOperativosEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/SistemasEjercicios";
import HojaCalculoEjercicios from "@/components/lesson/notebook/ejercicios/uni-inf/HojaCalculoEjercicios";
import FuncionesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/FuncionesEjercicios";
import IntegralEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/IntegralEjercicios";
import SeriesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/SeriesEjercicios";
import VariasVariablesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/VariasVariablesEjercicios";
import EmpresaEconomiaEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/EconomiaEjercicios";
import EmpresaTiposEmpresaEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/TiposEmpresaEjercicios";
import EmpresaEstrategiaEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/EstrategiaEjercicios";
import EmpresaFinanzasEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/FinanzasEjercicios";
import EmpresaProduccionEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/ProduccionEjercicios";
import EmpresaMarketingEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/MarketingEjercicios";
import EmpresaDireccionEjercicios from "@/components/lesson/notebook/ejercicios/uni-emp/DireccionEjercicios";
import MecanicaCinematicaEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/CinematicaEjercicios";
import MecanicaDinamicaEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/DinamicaEjercicios";
import MecanicaEnergiaEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/EnergiaEjercicios";
import MecanicaSolidoEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/SolidoEjercicios";
import MecanicaCalorEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/CalorEjercicios";
import MecanicaGasEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/GasEjercicios";
import MecanicaMaquinaEjercicios from "@/components/lesson/notebook/ejercicios/uni-myt/MaquinaEjercicios";
import Estadistica1Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/DescriptivaEjercicios";
import Estadistica2Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/ProbabilidadEjercicios";
import Estadistica3Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/VariablesEjercicios";
import Estadistica4Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/EstimacionEjercicios";
import Estadistica5Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/ContrastesEjercicios";
import Estadistica6Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/RelacionEjercicios";
import Estadistica7Ejercicios from "@/components/lesson/notebook/ejercicios/uni-est/FiabilidadEjercicios";
import Quimica1Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/EstequiometriaEjercicios";
import Quimica2Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/AtomoEnlaceEjercicios";
import Quimica3Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/FuerzasFasesEjercicios";
import Quimica4Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/GasesEjercicios";
import Quimica5Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/TermoEjercicios";
import Quimica6Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/CineticaEjercicios";
import Quimica7Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/EquilibrioEjercicios";
import Quimica8Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/AcidosBasesEjercicios";
import Quimica9Ejercicios from "@/components/lesson/notebook/ejercicios/uni-qui/RedoxEjercicios";
import MetodosNumericos1Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/ErroresEjercicios";
import MetodosNumericos2Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/EcuacionesEjercicios";
import MetodosNumericos3Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/SistemasEjercicios";
import MetodosNumericos4Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/AjusteEjercicios";
import MetodosNumericos5Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/DerivacionIntegracionEjercicios";
import MetodosNumericos6Ejercicios from "@/components/lesson/notebook/ejercicios/uni-num/EdoEjercicios";
import OndasElectromagnetismo1Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/CampoEjercicios";
import OndasElectromagnetismo2Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/ConductoresEjercicios";
import OndasElectromagnetismo3Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/CircuitosEjercicios";
import OndasElectromagnetismo4Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/FuerzaMagneticaEjercicios";
import OndasElectromagnetismo5Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/FuentesEjercicios";
import OndasElectromagnetismo6Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/InduccionEjercicios";
import OndasElectromagnetismo7Ejercicios from "@/components/lesson/notebook/ejercicios/uni-oye/OndasEjercicios";
import ExpresionGrafica1Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/InterseccionesEjercicios";
import ExpresionGrafica2Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/DiedricoEjercicios";
import ExpresionGrafica3Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/AcotadoEjercicios";
import ExpresionGrafica4Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/PerspectivaEjercicios";
import ExpresionGrafica5Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/CortesEjercicios";
import ExpresionGrafica6Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/AcotacionEjercicios";
import ExpresionGrafica7Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/ConjuntosEjercicios";
import ExpresionGrafica8Ejercicios from "@/components/lesson/notebook/ejercicios/uni-egr/CadEjercicios";
import { universitySubject } from "@/content/university/catalog";

/** Cuaderno de ejercicios resueltos de cada tema, por `asignatura/tema`. */
export const EXERCISE_BOOKS: Record<string, ComponentType> = {
  "algebra-lineal/tema-1": ComplejosEjercicios,
  "algebra-lineal/tema-2": SistemasEjercicios,
  "algebra-lineal/tema-3": EspaciosEjercicios,
  "algebra-lineal/tema-4": AplicacionesEjercicios,
  "algebra-lineal/tema-5": DiagonalizacionEjercicios,
  "algebra-lineal/tema-6": EuclideoEjercicios,
  "fundamentos-informatica/tema-1": LogicaEjercicios,
  "fundamentos-informatica/tema-2": PythonEjercicios,
  "fundamentos-informatica/tema-3": FuncionesListasEjercicios,
  "fundamentos-informatica/tema-4": BasesDatosEjercicios,
  "fundamentos-informatica/tema-5": HardwareEjercicios,
  "fundamentos-informatica/tema-6": SistemasOperativosEjercicios,
  "fundamentos-informatica/tema-7": HojaCalculoEjercicios,
  "empresa/tema-1": EmpresaEconomiaEjercicios,
  "empresa/tema-2": EmpresaTiposEmpresaEjercicios,
  "empresa/tema-3": EmpresaEstrategiaEjercicios,
  "empresa/tema-4": EmpresaFinanzasEjercicios,
  "empresa/tema-5": EmpresaProduccionEjercicios,
  "empresa/tema-6": EmpresaMarketingEjercicios,
  "empresa/tema-7": EmpresaDireccionEjercicios,
  "mecanica-termodinamica/tema-1": MecanicaCinematicaEjercicios,
  "mecanica-termodinamica/tema-2": MecanicaDinamicaEjercicios,
  "mecanica-termodinamica/tema-3": MecanicaEnergiaEjercicios,
  "mecanica-termodinamica/tema-4": MecanicaSolidoEjercicios,
  "mecanica-termodinamica/tema-5": MecanicaCalorEjercicios,
  "mecanica-termodinamica/tema-6": MecanicaGasEjercicios,
  "mecanica-termodinamica/tema-7": MecanicaMaquinaEjercicios,
  "calculo/tema-1": FuncionesEjercicios,
  "calculo/tema-2": IntegralEjercicios,
  "calculo/tema-3": SeriesEjercicios,
  "calculo/tema-4": VariasVariablesEjercicios,
  "maquinas-electricas/tema-1": TransformadoresEjercicios,
  "maquinas-electricas/tema-2": GeneradoresIEjercicios,
  "maquinas-electricas/tema-3": MotoresIEjercicios,
  "maquinas-electricas/tema-4": GeneradoresIIEjercicios,
  "maquinas-electricas/tema-5": MotoresIIEjercicios,
  "planificacion-produccion/tema-2": PrevisionEjercicios,
  "planificacion-produccion/tema-3": AgregadoEjercicios,
  "planificacion-produccion/tema-4": MpsEjercicios,
  "planificacion-produccion/tema-6": MrpEjercicios,
  "planificacion-produccion/tema-5": CapacidadEjercicios,
  "planificacion-produccion/tema-7": SecuenciacionEjercicios,
  "planificacion-produccion/tema-1": ModelosLinealesEjercicios,
  "planificacion-produccion/tema-8": HojaEjercicios,
  "estadistica/tema-1": Estadistica1Ejercicios,
  "estadistica/tema-2": Estadistica2Ejercicios,
  "estadistica/tema-3": Estadistica3Ejercicios,
  "estadistica/tema-4": Estadistica4Ejercicios,
  "estadistica/tema-5": Estadistica5Ejercicios,
  "estadistica/tema-6": Estadistica6Ejercicios,
  "estadistica/tema-7": Estadistica7Ejercicios,
  "quimica/tema-1": Quimica1Ejercicios,
  "quimica/tema-2": Quimica2Ejercicios,
  "quimica/tema-3": Quimica3Ejercicios,
  "quimica/tema-4": Quimica4Ejercicios,
  "quimica/tema-5": Quimica5Ejercicios,
  "quimica/tema-6": Quimica6Ejercicios,
  "quimica/tema-7": Quimica7Ejercicios,
  "quimica/tema-8": Quimica8Ejercicios,
  "quimica/tema-9": Quimica9Ejercicios,
  "metodos-numericos/tema-1": MetodosNumericos1Ejercicios,
  "metodos-numericos/tema-2": MetodosNumericos2Ejercicios,
  "metodos-numericos/tema-3": MetodosNumericos3Ejercicios,
  "metodos-numericos/tema-4": MetodosNumericos4Ejercicios,
  "metodos-numericos/tema-5": MetodosNumericos5Ejercicios,
  "metodos-numericos/tema-6": MetodosNumericos6Ejercicios,
  "ondas-electromagnetismo/tema-1": OndasElectromagnetismo1Ejercicios,
  "ondas-electromagnetismo/tema-2": OndasElectromagnetismo2Ejercicios,
  "ondas-electromagnetismo/tema-3": OndasElectromagnetismo3Ejercicios,
  "ondas-electromagnetismo/tema-4": OndasElectromagnetismo4Ejercicios,
  "ondas-electromagnetismo/tema-5": OndasElectromagnetismo5Ejercicios,
  "ondas-electromagnetismo/tema-6": OndasElectromagnetismo6Ejercicios,
  "ondas-electromagnetismo/tema-7": OndasElectromagnetismo7Ejercicios,
  "expresion-grafica/tema-1": ExpresionGrafica1Ejercicios,
  "expresion-grafica/tema-2": ExpresionGrafica2Ejercicios,
  "expresion-grafica/tema-3": ExpresionGrafica3Ejercicios,
  "expresion-grafica/tema-4": ExpresionGrafica4Ejercicios,
  "expresion-grafica/tema-5": ExpresionGrafica5Ejercicios,
  "expresion-grafica/tema-6": ExpresionGrafica6Ejercicios,
  "expresion-grafica/tema-7": ExpresionGrafica7Ejercicios,
  "expresion-grafica/tema-8": ExpresionGrafica8Ejercicios,
};

export const findExerciseBook = (asignatura: string, tema: string) => {
  const subject = universitySubject(asignatura);
  const topic = subject?.topics.find((t) => t.slug === tema);
  const Book = EXERCISE_BOOKS[`${asignatura}/${tema}`];
  return subject && topic && Book ? { subject, topic, Book } : null;
};

