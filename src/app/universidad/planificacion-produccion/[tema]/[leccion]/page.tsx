import Vista from "@/components/lesson/notebook/vistas/uni-pcp";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("planificacion-produccion", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
