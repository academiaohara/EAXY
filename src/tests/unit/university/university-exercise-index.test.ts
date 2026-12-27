import { describe, expect, it } from "vitest";
import { EXERCISES as T1 } from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import { EXERCISES as T2 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import { EXERCISES as T3 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import { EXERCISES as T4 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import { EXERCISES as T5 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import { EXERCISES as PCP7 } from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import { EXERCISES as PCP8 } from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import { EXERCISES as PCP1 } from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import { EXERCISES as PCP2 } from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import { EXERCISES as PCP3 } from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import { EXERCISES as PCP4 } from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import { EXERCISES as PCP5 } from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import { EXERCISES as PCP6 } from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import { EXERCISES as ALG1 } from "@/components/lesson/notebook/ejercicios/uni-alg/ComplejosEjercicios";
import { EXERCISES as ALG2 } from "@/components/lesson/notebook/ejercicios/uni-alg/SistemasEjercicios";
import { EXERCISES as ALG3 } from "@/components/lesson/notebook/ejercicios/uni-alg/EspaciosEjercicios";
import { EXERCISES as ALG4 } from "@/components/lesson/notebook/ejercicios/uni-alg/AplicacionesEjercicios";
import { EXERCISES as ALG5 } from "@/components/lesson/notebook/ejercicios/uni-alg/DiagonalizacionEjercicios";
import { EXERCISES as ALG6 } from "@/components/lesson/notebook/ejercicios/uni-alg/EuclideoEjercicios";
import { EXERCISES as INF1 } from "@/components/lesson/notebook/ejercicios/uni-inf/LogicaEjercicios";
import { EXERCISES as INF2 } from "@/components/lesson/notebook/ejercicios/uni-inf/PythonEjercicios";
import { EXERCISES as INF3 } from "@/components/lesson/notebook/ejercicios/uni-inf/FuncionesEjercicios";
import { EXERCISES as INF4 } from "@/components/lesson/notebook/ejercicios/uni-inf/BasesDatosEjercicios";
import { EXERCISES as INF5 } from "@/components/lesson/notebook/ejercicios/uni-inf/HardwareEjercicios";
import { EXERCISES as INF6 } from "@/components/lesson/notebook/ejercicios/uni-inf/SistemasEjercicios";
import { EXERCISES as INF7 } from "@/components/lesson/notebook/ejercicios/uni-inf/HojaCalculoEjercicios";
import { EXERCISES as EMP1 } from "@/components/lesson/notebook/ejercicios/uni-emp/EconomiaEjercicios";
import { EXERCISES as EMP2 } from "@/components/lesson/notebook/ejercicios/uni-emp/TiposEmpresaEjercicios";
import { EXERCISES as EMP3 } from "@/components/lesson/notebook/ejercicios/uni-emp/EstrategiaEjercicios";
import { EXERCISES as EMP4 } from "@/components/lesson/notebook/ejercicios/uni-emp/FinanzasEjercicios";
import { EXERCISES as EMP5 } from "@/components/lesson/notebook/ejercicios/uni-emp/ProduccionEjercicios";
import { EXERCISES as EMP6 } from "@/components/lesson/notebook/ejercicios/uni-emp/MarketingEjercicios";
import { EXERCISES as EMP7 } from "@/components/lesson/notebook/ejercicios/uni-emp/DireccionEjercicios";
import { EXERCISES as MYT1 } from "@/components/lesson/notebook/ejercicios/uni-myt/CinematicaEjercicios";
import { EXERCISES as MYT2 } from "@/components/lesson/notebook/ejercicios/uni-myt/DinamicaEjercicios";
import { EXERCISES as MYT3 } from "@/components/lesson/notebook/ejercicios/uni-myt/EnergiaEjercicios";
import { EXERCISES as MYT4 } from "@/components/lesson/notebook/ejercicios/uni-myt/SolidoEjercicios";
import { EXERCISES as MYT5 } from "@/components/lesson/notebook/ejercicios/uni-myt/CalorEjercicios";
import { EXERCISES as MYT6 } from "@/components/lesson/notebook/ejercicios/uni-myt/GasEjercicios";
import { EXERCISES as MYT7 } from "@/components/lesson/notebook/ejercicios/uni-myt/MaquinaEjercicios";
import { EXERCISES as CAL1 } from "@/components/lesson/notebook/ejercicios/uni-calc/FuncionesEjercicios";
import { EXERCISES as CAL2 } from "@/components/lesson/notebook/ejercicios/uni-calc/IntegralEjercicios";
import { EXERCISES as CAL3 } from "@/components/lesson/notebook/ejercicios/uni-calc/SeriesEjercicios";
import { EXERCISES as CAL4 } from "@/components/lesson/notebook/ejercicios/uni-calc/VariasVariablesEjercicios";
import { EXERCISES as UNI_EST1 } from "@/components/lesson/notebook/ejercicios/uni-est/DescriptivaEjercicios";
import { EXERCISES as UNI_EST2 } from "@/components/lesson/notebook/ejercicios/uni-est/ProbabilidadEjercicios";
import { EXERCISES as UNI_EST3 } from "@/components/lesson/notebook/ejercicios/uni-est/VariablesEjercicios";
import { EXERCISES as UNI_EST4 } from "@/components/lesson/notebook/ejercicios/uni-est/EstimacionEjercicios";
import { EXERCISES as UNI_EST5 } from "@/components/lesson/notebook/ejercicios/uni-est/ContrastesEjercicios";
import { EXERCISES as UNI_EST6 } from "@/components/lesson/notebook/ejercicios/uni-est/RelacionEjercicios";
import { EXERCISES as UNI_EST7 } from "@/components/lesson/notebook/ejercicios/uni-est/FiabilidadEjercicios";
import { EXERCISES as UNI_QUI1 } from "@/components/lesson/notebook/ejercicios/uni-qui/EstequiometriaEjercicios";
import { EXERCISES as UNI_QUI2 } from "@/components/lesson/notebook/ejercicios/uni-qui/AtomoEnlaceEjercicios";
import { EXERCISES as UNI_QUI3 } from "@/components/lesson/notebook/ejercicios/uni-qui/FuerzasFasesEjercicios";
import { EXERCISES as UNI_QUI4 } from "@/components/lesson/notebook/ejercicios/uni-qui/GasesEjercicios";
import { EXERCISES as UNI_QUI5 } from "@/components/lesson/notebook/ejercicios/uni-qui/TermoEjercicios";
import { EXERCISES as UNI_QUI6 } from "@/components/lesson/notebook/ejercicios/uni-qui/CineticaEjercicios";
import { EXERCISES as UNI_QUI7 } from "@/components/lesson/notebook/ejercicios/uni-qui/EquilibrioEjercicios";
import { EXERCISES as UNI_QUI8 } from "@/components/lesson/notebook/ejercicios/uni-qui/AcidosBasesEjercicios";
import { EXERCISES as UNI_QUI9 } from "@/components/lesson/notebook/ejercicios/uni-qui/RedoxEjercicios";
import { EXERCISES as UNI_NUM1 } from "@/components/lesson/notebook/ejercicios/uni-num/ErroresEjercicios";
import { EXERCISES as UNI_NUM2 } from "@/components/lesson/notebook/ejercicios/uni-num/EcuacionesEjercicios";
import { EXERCISES as UNI_NUM3 } from "@/components/lesson/notebook/ejercicios/uni-num/SistemasEjercicios";
import { EXERCISES as UNI_NUM4 } from "@/components/lesson/notebook/ejercicios/uni-num/AjusteEjercicios";
import { EXERCISES as UNI_NUM5 } from "@/components/lesson/notebook/ejercicios/uni-num/DerivacionIntegracionEjercicios";
import { EXERCISES as UNI_NUM6 } from "@/components/lesson/notebook/ejercicios/uni-num/EdoEjercicios";
import { EXERCISES as UNI_OYE1 } from "@/components/lesson/notebook/ejercicios/uni-oye/CampoEjercicios";
import { EXERCISES as UNI_OYE2 } from "@/components/lesson/notebook/ejercicios/uni-oye/ConductoresEjercicios";
import { EXERCISES as UNI_OYE3 } from "@/components/lesson/notebook/ejercicios/uni-oye/CircuitosEjercicios";
import { EXERCISES as UNI_OYE4 } from "@/components/lesson/notebook/ejercicios/uni-oye/FuerzaMagneticaEjercicios";
import { EXERCISES as UNI_OYE5 } from "@/components/lesson/notebook/ejercicios/uni-oye/FuentesEjercicios";
import { EXERCISES as UNI_OYE6 } from "@/components/lesson/notebook/ejercicios/uni-oye/InduccionEjercicios";
import { EXERCISES as UNI_OYE7 } from "@/components/lesson/notebook/ejercicios/uni-oye/OndasEjercicios";
import { EXERCISES as UNI_EGR1 } from "@/components/lesson/notebook/ejercicios/uni-egr/InterseccionesEjercicios";
import { EXERCISES as UNI_EGR2 } from "@/components/lesson/notebook/ejercicios/uni-egr/DiedricoEjercicios";
import { EXERCISES as UNI_EGR3 } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotadoEjercicios";
import { EXERCISES as UNI_EGR4 } from "@/components/lesson/notebook/ejercicios/uni-egr/PerspectivaEjercicios";
import { EXERCISES as UNI_EGR5 } from "@/components/lesson/notebook/ejercicios/uni-egr/CortesEjercicios";
import { EXERCISES as UNI_EGR6 } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotacionEjercicios";
import { EXERCISES as UNI_EGR7 } from "@/components/lesson/notebook/ejercicios/uni-egr/ConjuntosEjercicios";
import { EXERCISES as UNI_EGR8 } from "@/components/lesson/notebook/ejercicios/uni-egr/CadEjercicios";
import { universitySubject } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";

const BOOKS = {
  "algebra-lineal/tema-1": ALG1,
  "algebra-lineal/tema-2": ALG2,
  "algebra-lineal/tema-3": ALG3,
  "algebra-lineal/tema-4": ALG4,
  "algebra-lineal/tema-5": ALG5,
  "algebra-lineal/tema-6": ALG6,
  "fundamentos-informatica/tema-1": INF1,
  "fundamentos-informatica/tema-2": INF2,
  "fundamentos-informatica/tema-3": INF3,
  "fundamentos-informatica/tema-4": INF4,
  "fundamentos-informatica/tema-5": INF5,
  "fundamentos-informatica/tema-6": INF6,
  "fundamentos-informatica/tema-7": INF7,
  "empresa/tema-1": EMP1,
  "empresa/tema-2": EMP2,
  "empresa/tema-3": EMP3,
  "empresa/tema-4": EMP4,
  "empresa/tema-5": EMP5,
  "empresa/tema-6": EMP6,
  "empresa/tema-7": EMP7,
  "mecanica-termodinamica/tema-1": MYT1,
  "mecanica-termodinamica/tema-2": MYT2,
  "mecanica-termodinamica/tema-3": MYT3,
  "mecanica-termodinamica/tema-4": MYT4,
  "mecanica-termodinamica/tema-5": MYT5,
  "mecanica-termodinamica/tema-6": MYT6,
  "mecanica-termodinamica/tema-7": MYT7,
  "calculo/tema-1": CAL1,
  "calculo/tema-2": CAL2,
  "calculo/tema-3": CAL3,
  "calculo/tema-4": CAL4,
  "maquinas-electricas/tema-1": T1,
  "maquinas-electricas/tema-2": T2,
  "maquinas-electricas/tema-3": T3,
  "maquinas-electricas/tema-4": T4,
  "maquinas-electricas/tema-5": T5,
  "planificacion-produccion/tema-2": PCP1,
  "planificacion-produccion/tema-3": PCP2,
  "planificacion-produccion/tema-4": PCP3,
  "planificacion-produccion/tema-6": PCP4,
  "planificacion-produccion/tema-5": PCP5,
  "planificacion-produccion/tema-7": PCP6,
  "planificacion-produccion/tema-1": PCP7,
  "planificacion-produccion/tema-8": PCP8,
  "estadistica/tema-1": UNI_EST1,
  "estadistica/tema-2": UNI_EST2,
  "estadistica/tema-3": UNI_EST3,
  "estadistica/tema-4": UNI_EST4,
  "estadistica/tema-5": UNI_EST5,
  "estadistica/tema-6": UNI_EST6,
  "estadistica/tema-7": UNI_EST7,
  "quimica/tema-1": UNI_QUI1,
  "quimica/tema-2": UNI_QUI2,
  "quimica/tema-3": UNI_QUI3,
  "quimica/tema-4": UNI_QUI4,
  "quimica/tema-5": UNI_QUI5,
  "quimica/tema-6": UNI_QUI6,
  "quimica/tema-7": UNI_QUI7,
  "quimica/tema-8": UNI_QUI8,
  "quimica/tema-9": UNI_QUI9,
  "metodos-numericos/tema-1": UNI_NUM1,
  "metodos-numericos/tema-2": UNI_NUM2,
  "metodos-numericos/tema-3": UNI_NUM3,
  "metodos-numericos/tema-4": UNI_NUM4,
  "metodos-numericos/tema-5": UNI_NUM5,
  "metodos-numericos/tema-6": UNI_NUM6,
  "ondas-electromagnetismo/tema-1": UNI_OYE1,
  "ondas-electromagnetismo/tema-2": UNI_OYE2,
  "ondas-electromagnetismo/tema-3": UNI_OYE3,
  "ondas-electromagnetismo/tema-4": UNI_OYE4,
  "ondas-electromagnetismo/tema-5": UNI_OYE5,
  "ondas-electromagnetismo/tema-6": UNI_OYE6,
  "ondas-electromagnetismo/tema-7": UNI_OYE7,
  "expresion-grafica/tema-1": UNI_EGR1,
  "expresion-grafica/tema-2": UNI_EGR2,
  "expresion-grafica/tema-3": UNI_EGR3,
  "expresion-grafica/tema-4": UNI_EGR4,
  "expresion-grafica/tema-5": UNI_EGR5,
  "expresion-grafica/tema-6": UNI_EGR6,
  "expresion-grafica/tema-7": UNI_EGR7,
  "expresion-grafica/tema-8": UNI_EGR8,
};

describe("índice de ejercicios de illi university", () => {
  it.each(Object.entries(BOOKS))("%s coincide con su cuaderno y con el catálogo", (key, book) => {
    const [asignatura, tema] = key.split("/") as [string, string];
    const index = UNIVERSITY_EXERCISE_INDEX[key]!;
    expect(index).toEqual(book.map((e) => ({ title: e.title, level: e.level, ...(e.lesson ? { lesson: e.lesson } : {}), ...(e.source ? { source: e.source } : {}), ...(e.kind ? { kind: e.kind } : {}) })));
    const topic = universitySubject(asignatura)!.topics.find((t) => t.slug === tema)!;
    expect(topic.exercises).toBe(index.length);
    for (const entry of index) {
      if (entry.lesson) expect(entry.lesson).toBeLessThanOrEqual(topic.lessons.length);
    }
  });
});
