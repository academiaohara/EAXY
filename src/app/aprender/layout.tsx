import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: { absolute: "illi school", template: "%s — illi school" },
};

export default function AprenderLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
