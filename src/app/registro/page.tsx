import { redirect } from "next/navigation";
import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import { AdultRegisterForm } from "@/components/auth/adult-register-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function RegistroPage() {
  if (!ACCOUNT_ACCESS_ENABLED) redirect("/");

  return (
    <AuthShell
      title="Crear cuenta"
      description="Guarda lo que aprendes, sigue tu dominio y retoma cada lección donde la dejaste."
    >
      <AdultRegisterForm />
    </AuthShell>
  );
}
