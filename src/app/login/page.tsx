import { redirect } from "next/navigation";
import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import { AdultLoginForm } from "@/components/auth/adult-login-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function LoginPage() {
  if (!ACCOUNT_ACCESS_ENABLED) redirect("/");

  return (
    <AuthShell
      title="Iniciar sesión"
      description="Entra para guardar tu progreso y continuar desde cualquier dispositivo."
    >
      <AdultLoginForm />
    </AuthShell>
  );
}
