"use client";

import { useEffect, useState } from "react";
import { FileText, Plus, Download, Trash2, Sparkles, X } from "lucide-react";
import { api } from "@/lib/api";
import { getApiErrorMessage } from "@/lib/api-errors";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

export function LaudosPage() {
  const [laudos, setLaudos] = useState<any[]>([]);
  const [modelos, setModelos] = useState<any[]>([]);
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const [pacienteId, setPacienteId] = useState("");
  const [modeloId, setModeloId] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [publicado, setPublicado] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [resLaudos, resModelos, resPac] = await Promise.all([
        api.get("/laudos"),
        api.get("/laudos/modelos"),
        api.get("/pacientes", { params: { limit: 200 } }),
      ]);
      setLaudos(Array.isArray(resLaudos.data) ? resLaudos.data : []);
      setModelos(Array.isArray(resModelos.data) ? resModelos.data : []);
      const listaPac = Array.isArray(resPac.data) ? resPac.data : resPac.data?.data || [];
      setPacientes(listaPac);
      if (listaPac.length > 0 && !pacienteId) setPacienteId(listaPac[0].id);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao carregar laudos."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSelectModelo = (id: string) => {
    setModeloId(id);
    const mod = modelos.find((m) => m.id === id);
    if (mod?.conteudo && !conteudo.trim()) {
      setConteudo(mod.conteudo);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pacienteId || !conteudo.trim()) {
      toast.error("Selecione o paciente e preencha o conteúdo do laudo.");
      return;
    }
    setSaving(true);
    try {
      await api.post("/laudos", {
        pacienteId,
        modeloId: modeloId || null,
        conteudo: conteudo.trim(),
        publicado,
      });
      toast.success("Laudo registrado com sucesso!");
      setIsModalOpen(false);
      setConteudo("");
      setModeloId("");
      setPublicado(false);
      loadData();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao salvar laudo."));
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPdf = async (laudo: any) => {
    if (downloadingId) return;
    setDownloadingId(laudo.id);
    try {
      const res = await api.get(`/laudos/${laudo.id}/pdf`, { responseType: "blob" });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `laudo-${(laudo.paciente?.nome || laudo.id).toLowerCase().replace(/\s+/g, "-")}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("PDF timbrado do laudo gerado!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao gerar PDF do laudo."));
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Deseja realmente excluir este laudo?")) return;
    try {
      await api.delete(`/laudos/${id}`);
      setLaudos((prev) => prev.filter((l) => l.id !== id));
      toast.success("Laudo excluído.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao excluir laudo."));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Central de Laudos &amp; Pareceres</h1>
          <p className="text-sm text-muted-foreground">
            Redija laudos, pareceres clínicos e declarações com emissão em PDF timbrado e carimbo profissional.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-primary shadow-md cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Novo Laudo / Parecer
        </button>
      </div>

      {loading ? (
        <div className="p-10 text-center text-sm text-muted-foreground rounded-2xl border bg-card">
          Carregando laudos…
        </div>
      ) : laudos.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border bg-card space-y-2">
          <FileText className="h-10 w-10 mx-auto text-purple-500/60" />
          <p className="font-semibold">Nenhum laudo emitido ainda</p>
          <p className="text-xs text-muted-foreground">
            Clique em &ldquo;Novo Laudo / Parecer&rdquo; para redigir e exportar em PDF.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {laudos.map((l) => (
            <div key={l.id} className="p-5 rounded-2xl border bg-card space-y-3 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600">
                    {l.modelo?.nome || "Laudo Clínico"}
                  </span>
                  <h3 className="font-bold text-base mt-1">{l.paciente?.nome || "Paciente"}</h3>
                  <p className="text-xs text-muted-foreground">
                    Emitido em {formatDate(l.criadoEm)} • {l.publicado ? "Visível no Portal dos Pais" : "Uso interno"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(l)}
                    disabled={downloadingId === l.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600 text-white hover:bg-purple-700 cursor-pointer disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {downloadingId === l.id ? "Gerando…" : "PDF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(l.id)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                    title="Excluir laudo"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-4 whitespace-pre-line">
                {l.conteudo}
              </p>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border bg-card shadow-2xl overflow-hidden">
            <div className="p-5 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                <h2 className="font-bold text-lg">Emitir Novo Laudo / Parecer</h2>
              </div>
              <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 rounded-xl hover:bg-muted cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1">Paciente *</label>
                  <select
                    required
                    value={pacienteId}
                    onChange={(e) => setPacienteId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-background text-sm"
                  >
                    <option value="">Selecione…</option>
                    {pacientes.map((p) => (
                      <option key={p.id} value={p.id}>{p.nome}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1">Modelo (opcional)</label>
                  <select
                    value={modeloId}
                    onChange={(e) => handleSelectModelo(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-background text-sm"
                  >
                    <option value="">Texto livre</option>
                    {modelos.map((m) => (
                      <option key={m.id} value={m.id}>{m.nome}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1">Conteúdo Clínico do Laudo *</label>
                <textarea
                  rows={10}
                  required
                  value={conteudo}
                  onChange={(e) => setConteudo(e.target.value)}
                  placeholder="Descreva histórico, avaliação realizada, resultados e conduta terapêutica…"
                  className="w-full p-3 rounded-xl border bg-background text-sm outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={publicado}
                  onChange={(e) => setPublicado(e.target.checked)}
                />
                Publicar cópia para visualização da família no Portal dos Pais
              </label>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold hover:bg-muted cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white gradient-primary cursor-pointer disabled:opacity-60"
                >
                  {saving ? "Salvando…" : "Salvar Laudo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
