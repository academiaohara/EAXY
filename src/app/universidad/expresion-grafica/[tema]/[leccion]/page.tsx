import Vista from "@/components/lesson/notebook/vistas/uni-egr";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("expresion-grafica", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
