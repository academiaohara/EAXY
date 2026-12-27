import Vista from "@/components/lesson/notebook/vistas/uni-qui";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("quimica", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
