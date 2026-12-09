"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiErrorMessage } from "@/lib/api-errors";
import { toast } from "sonner";
import { CheckCircle2, XCircle, Clock, RefreshCw } from "lucide-react";
import { ProntuariosPage } from "./prontuarios-page";

interface FrequenciaRow {
  id: string;
  status: string;
  justificativa?: string | null;
  criadoEm?: string;
  paciente?: { id: string; nome: string };
  agendamento?: { id: string; data: string };
}

function RecepcaoFrequenciaView() {
  const [items, setItems] = useState<FrequenciaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/frequencia");
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Não foi possível carregar a lista de frequência."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const atualizarStatus = async (id: string, status: string) => {
    if (updatingId) return;
    setUpdatingId(id);
    try {
      await api.put(`/frequencia/${id}`, { status });
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
      toast.success("Frequência atualizada.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao atualizar frequência."));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Frequência &amp; Chamada</h1>
          <p className="text-sm text-muted-foreground">
            Controle operacional de presenças e faltas sem exposição de prontuário clínico.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium bg-card hover:bg-muted cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" /> Atualizar
        </button>
      </div>

      <div className="rounded-2xl border bg-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Carregando registros de frequência…</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Nenhum registro de frequência encontrado.</div>
        ) : (
          <div className="divide-y">
            {items.map((row) => (
              <div key={row.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-sm">{row.paciente?.nome || "Paciente"}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.agendamento?.data
                      ? new Date(row.agendamento.data).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })
                      : "Sem data"}
                    {row.justificativa ? ` • ${row.justificativa}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted">{row.status}</span>
                  <button
                    type="button"
                    disabled={updatingId === row.id}
                    onClick={() => atualizarStatus(row.id, "PRESENTE")}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Presente
                  </button>
                  <button
                    type="button"
                    disabled={updatingId === row.id}
                    onClick={() => atualizarStatus(row.id, "FALTOU")}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Faltou
                  </button>
                  <button
                    type="button"
                    disabled={updatingId === row.id}
                    onClick={() => atualizarStatus(row.id, "FALTA_JUSTIFICADA")}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 cursor-pointer"
                  >
                    <Clock className="h-3.5 w-3.5" /> Justificada
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function FrequenciaPage() {
  const [perfil, setPerfil] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    api.get("/auth/me")
      .then(({ data }) => {
        if (active) setPerfil(data?.perfil || null);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setChecked(true);
      });
    return () => { active = false; };
  }, []);

  if (!checked) {
    return <div className="p-8 text-center text-sm text-muted-foreground">Carregando frequência…</div>;
  }

  if (perfil === "RECEPCAO") {
    return <RecepcaoFrequenciaView />;
  }

  return <ProntuariosPage defaultTab="frequencia" />;
}
