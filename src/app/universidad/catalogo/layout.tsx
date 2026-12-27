import { UniversityShell } from "@/components/university/university-shell";

export default function UniversityCatalogLayout({ children }: { children: React.ReactNode }) {
  return <UniversityShell>{children}</UniversityShell>;
}
