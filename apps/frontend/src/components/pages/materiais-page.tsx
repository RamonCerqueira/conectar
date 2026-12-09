"use client";

import { useEffect, useState } from "react";
import { Brain, Plus, Trash2, Search, Package } from "lucide-react";
import { api } from "@/lib/api";
import { getApiErrorMessage } from "@/lib/api-errors";
import { toast } from "sonner";

export function MateriaisPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [canManage, setCanManage] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("Fonoaudiologia");
  const [descricao, setDescricao] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [resMat, resMe] = await Promise.all([
        api.get("/materiais"),
        api.get("/auth/me").catch(() => ({ data: null })),
      ]);
      setItems(Array.isArray(resMat.data) ? resMat.data : []);
      setCanManage(["ADMINISTRADOR", "DIRETOR", "COORDENADOR"].includes(resMe.data?.perfil));
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao carregar materiais terapêuticos."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/materiais", { nome: nome.trim(), categoria, descricao: descricao.trim() });
      toast.success("Material adicionado à biblioteca!");
      setNome("");
      setDescricao("");
      setShowForm(false);
      load();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Não foi possível cadastrar material."));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remover este material da biblioteca?")) return;
    try {
      await api.delete(`/materiais/${id}`);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Material removido.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao remover material."));
    }
  };

  const filtered = items.filter((i) =>
    `${i.nome || ""} ${i.categoria || ""} ${i.descricao || ""}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Biblioteca de Materiais Terapêuticos</h1>
          <p className="text-sm text-muted-foreground">
            Jogos, protocolos, pranchas de comunicação e recursos de apoio para as sessões clínicas.
          </p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-primary cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Adicionar Material
          </button>
        )}
      </div>

      {showForm && canManage && (
        <form onSubmit={handleCreate} className="p-5 rounded-2xl border bg-card space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Nome do material / protocolo *"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="p-2.5 rounded-xl border bg-background text-sm"
            />
            <input
              placeholder="Categoria (ex.: Fonoaudiologia, TEA, TDAH)"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="p-2.5 rounded-xl border bg-background text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Descrição, faixa etária e objetivo terapêutico…"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className="w-full p-2.5 rounded-xl border bg-background text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl text-xs font-semibold text-white gradient-primary cursor-pointer">
              Salvar
            </button>
          </div>
        </form>
      )}

      <div className="relative">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome, especialidade ou descrição…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-card text-sm outline-none"
        />
      </div>

      {loading ? (
        <div className="p-10 text-center text-sm text-muted-foreground rounded-2xl border bg-card">Carregando biblioteca…</div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border bg-card space-y-2">
          <Package className="h-10 w-10 mx-auto text-purple-500/60" />
          <p className="font-semibold">Nenhum material encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="p-5 rounded-2xl border bg-card space-y-2 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
                    <Brain className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{item.nome}</h3>
                    {item.categoria && <span className="text-[10px] font-semibold text-purple-600">{item.categoria}</span>}
                  </div>
                </div>
                {canManage && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              {item.descricao && <p className="text-xs text-muted-foreground">{item.descricao}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
