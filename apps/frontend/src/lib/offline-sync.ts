import { api } from "./api";
import { toast } from "sonner";

export interface OfflineProntuario {
  id: string;
  authorId?: string;
  pacienteId: string;
  queixaPrincipal?: string;
  objetivosSessao?: string;
  atividadesRealizadas?: string;
  resultados?: string;
  comportamento?: string;
  orientacoesPais?: string;
  proximaMeta?: string;
  data: string;
  pacienteNome: string;
  profissional?: string;
}

let syncInProgress = false;

function getStorageKey(userId?: string): string {
  const effectiveUser =
    userId ||
    (typeof window !== "undefined" ? localStorage.getItem("userId") || "" : "");
  return effectiveUser ? `offline_prontuarios:${effectiveUser}` : "offline_prontuarios";
}

export function getOfflineProntuarios(userId?: string): OfflineProntuario[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(getStorageKey(userId));
  try {
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOfflineProntuario(pr: OfflineProntuario, userId?: string) {
  if (typeof window === "undefined") return;
  const effectiveUser = userId || localStorage.getItem("userId") || pr.authorId || "";
  const key = getStorageKey(effectiveUser);
  const list = getOfflineProntuarios(effectiveUser);
  if (!list.some((existing) => existing.id === pr.id)) {
    list.push({ ...pr, authorId: effectiveUser || undefined });
    localStorage.setItem(key, JSON.stringify(list));
  }
}

export async function syncOfflineProntuarios(userId?: string): Promise<number> {
  if (typeof window === "undefined" || syncInProgress) return 0;
  const effectiveUser = userId || localStorage.getItem("userId") || "";
  const key = getStorageKey(effectiveUser);
  const snapshot = getOfflineProntuarios(effectiveUser);
  if (snapshot.length === 0) return 0;

  syncInProgress = true;
  toast.info(`Conexão reestabelecida. Sincronizando ${snapshot.length} evolução(ões) salvas offline...`);

  const syncedIds = new Set<string>();
  let failedCount = 0;

  try {
    for (const item of snapshot) {
      try {
        const { id, authorId, pacienteNome, profissional, ...payload } = item;
        await api.post("/prontuarios", payload);
        syncedIds.add(id);
      } catch (err) {
        console.error(`Erro ao sincronizar evolução offline para o paciente ${item.pacienteNome}:`, err);
        failedCount++;
      }
    }

    // Re-lê a fila atual para não sobrescrever rascunhos criados durante o envio (A16)
    const latest = getOfflineProntuarios(effectiveUser);
    const remaining = latest.filter((item) => !syncedIds.has(item.id));
    localStorage.setItem(key, JSON.stringify(remaining));

    if (syncedIds.size > 0) {
      toast.success(`${syncedIds.size} evolução(ões) sincronizada(s) com o servidor com sucesso!`);
    }
    if (failedCount > 0) {
      toast.warning(`${failedCount} evolução(ões) falharam no envio e serão mantidas localmente.`);
    }

    return syncedIds.size;
  } finally {
    syncInProgress = false;
  }
}
