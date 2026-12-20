import "@/components/lesson/notebook/notebook.css";
import { UniversityShell } from "@/components/university/university-shell";

export default function UniversitySubjectLayout({ children }: { children: React.ReactNode }) {
  return <UniversityShell>{children}</UniversityShell>;
}
