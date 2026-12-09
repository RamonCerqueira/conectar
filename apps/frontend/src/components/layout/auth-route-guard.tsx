"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { api } from "@/lib/api";

const CLINICAL_ROLES = [
  "ADMINISTRADOR",
  "DIRETOR",
  "COORDENADOR",
  "PSICOLOGO",
  "PSICOPEDAGOGO",
  "NEUROPSICÓLOGO",
  "FONOAUDIOLOGO",
  "TERAPEUTA_OCUPACIONAL",
  "PEDAGOGO",
  "MEDICO",
  "SUPERVISOR",
];

const ROUTE_ROLES: Array<{ prefix: string; roles: string[] }> = [
  { prefix: "/colaboradores", roles: ["ADMINISTRADOR", "DIRETOR"] },
  { prefix: "/configuracoes", roles: ["ADMINISTRADOR", "DIRETOR"] },
  { prefix: "/financeiro", roles: ["ADMINISTRADOR", "DIRETOR", "FINANCEIRO"] },
  { prefix: "/prontuarios", roles: CLINICAL_ROLES },
  { prefix: "/avaliacoes", roles: CLINICAL_ROLES },
  { prefix: "/plano-terapeutico", roles: CLINICAL_ROLES },
  { prefix: "/laudos", roles: CLINICAL_ROLES },
  { prefix: "/materiais", roles: CLINICAL_ROLES },
  { prefix: "/ia", roles: CLINICAL_ROLES },
  { prefix: "/escolar", roles: CLINICAL_ROLES },
  { prefix: "/frequencia", roles: [...CLINICAL_ROLES, "RECEPCAO"] },
  { prefix: "/agenda", roles: [...CLINICAL_ROLES, "RECEPCAO"] },
  { prefix: "/salas", roles: [...CLINICAL_ROLES, "RECEPCAO"] },
  { prefix: "/lista-espera", roles: ["ADMINISTRADOR", "DIRETOR", "COORDENADOR", "RECEPCAO"] },
  { prefix: "/comunicacao", roles: ["ADMINISTRADOR", "DIRETOR", "COORDENADOR", "RECEPCAO"] },
  { prefix: "/arquivos", roles: [...CLINICAL_ROLES, "RECEPCAO"] },
  { prefix: "/relatorios", roles: ["ADMINISTRADOR", "DIRETOR", "COORDENADOR", "FINANCEIRO"] },
];

export function AuthRouteGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "allowed" | "forbidden">("loading");

  useEffect(() => {
    let active = true;
    api.get("/auth/me")
      .then(({ data }) => {
        if (!active) return;
        const perfil = data?.perfil as string | undefined;
        if (!perfil) {
          router.replace("/login");
          return;
        }
        if (perfil === "PAIS") {
          router.replace("/portal/dashboard");
          return;
        }
        if (data?.precisaTrocarSenha && !pathname.startsWith("/perfil")) {
          router.replace("/perfil?trocarSenha=1");
          return;
        }
        const matched = ROUTE_ROLES.find(
          (rule) => pathname === rule.prefix || pathname.startsWith(`${rule.prefix}/`),
        );
        if (matched && !matched.roles.includes(perfil)) {
          setStatus("forbidden");
          return;
        }
        setStatus("allowed");
      })
      .catch(() => {
        if (active) router.replace("/login");
      });
    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-full min-h-[240px] text-sm text-muted-foreground">
        Validando acesso…
      </div>
    );
  }

  if (status === "forbidden") {
    return (
      <div className="max-w-md mx-auto mt-16 p-6 rounded-2xl border bg-card text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 mx-auto flex items-center justify-center">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-bold">Acesso restrito ao seu perfil</h2>
        <p className="text-sm text-muted-foreground">
          Esta área não está disponível para o seu nível de permissão.
        </p>
        <button
          type="button"
          onClick={() => router.replace("/dashboard")}
          className="px-4 py-2 rounded-xl text-sm font-semibold text-white gradient-primary cursor-pointer"
        >
          Voltar ao Dashboard
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
