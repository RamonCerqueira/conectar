"use client";

import { useState } from "react";
import { FileDown } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { profissionalLabel } from "@/lib/profissional-label";
import { cn, getInitials, formatDate } from "@/lib/utils";

interface PacienteProfileBannerProps {
  paciente: any;
  prontuarios: any[];
}

export function PacienteProfileBanner({
  paciente,
  prontuarios,
}: PacienteProfileBannerProps) {
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  if (!paciente) return null;

  const handleDownloadDossie = async () => {
    if (downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      const res = await api.get(`/pacientes/${paciente.id}/dossie-pdf`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `dossie-clinico-${paciente.nome.toLowerCase().replace(/\s+/g, "-")}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("Dossiê clínico emitido em PDF!");
    } catch {
      toast.error("Não foi possível emitir o dossiê clínico em PDF.");
    } finally {
      setDownloadingPdf(false);
    }
  };

  // Rich metadata builder
  const responsavel =
    paciente.responsaveis?.[0]?.nome || paciente.responsavel || "Não informado";

  // Find last prontuario date and staff
  let ultimaConsulta = paciente.ultimaConsulta || "—";
  let ultimoProfissional = paciente.ultimoProfissional || "—";
  const patientPronts = prontuarios.filter(
    (pr) => pr.pacienteId === paciente.id,
  );
  if (patientPronts.length > 0) {
    const sorted = [...patientPronts].sort(
      (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime(),
    );
    ultimaConsulta = formatDate(sorted[0].data);
    ultimoProfissional = profissionalLabel(sorted[0].profissional).split(
      " (",
    )[0]; // Clean title
  }

  const proximaConsulta = paciente.proximaConsulta || "Não informada";
  const statusFinanceiro = paciente.statusFinanceiro || "Não informado";

  return (
    <div className="p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm bg-card border-border">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-2xl shadow-inner shrink-0">
          {getInitials(paciente.nome)}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {paciente.nome}
            </h2>
            <span
              className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                paciente.status === "ATIVO"
                  ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-600 border-amber-500/20",
              )}
            >
              {paciente.status}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap font-medium">
            <span>{paciente.idade} anos</span>
            <span>•</span>
            <span className="capitalize">
              Gênero: {(paciente.sexo || "Não informado").toLowerCase()}
            </span>
            <span>•</span>
            {paciente.diagnosticos?.map((d: any) => (
              <span
                key={d.id}
                className="bg-purple-500/10 text-purple-600 dark:text-purple-300 px-1.5 py-0.5 rounded text-[10px] font-bold border border-purple-500/10"
              >
                {d.descricao}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-border">
        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
            Responsável
          </p>
          <p
            className="text-xs font-bold text-foreground mt-0.5 truncate max-w-[120px]"
            title={responsavel}
          >
            {responsavel}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
            Última Consulta
          </p>
          <p className="text-xs font-bold text-foreground mt-0.5">
            {ultimaConsulta}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
            Profissional
          </p>
          <p
            className="text-xs font-bold text-foreground mt-0.5 truncate max-w-[100px]"
            title={ultimoProfissional}
          >
            {ultimoProfissional}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
            Próxima Consulta
          </p>
          <p className="text-xs font-bold text-foreground mt-0.5">
            {proximaConsulta}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
            Dossiê Clínico
          </p>
          <div className="mt-1">
            <button
              type="button"
              onClick={handleDownloadDossie}
              disabled={downloadingPdf}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-purple-600 text-white hover:bg-purple-700 transition-colors cursor-pointer disabled:opacity-60"
            >
              <FileDown className="h-3.5 w-3.5" />
              {downloadingPdf ? "Gerando…" : "Exportar PDF"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
