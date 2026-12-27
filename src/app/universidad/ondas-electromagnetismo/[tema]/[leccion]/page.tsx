import Vista from "@/components/lesson/notebook/vistas/uni-oye";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("ondas-electromagnetismo", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
