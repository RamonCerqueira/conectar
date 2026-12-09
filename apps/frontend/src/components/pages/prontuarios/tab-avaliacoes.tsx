"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, X, Calculator } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { getApiErrorMessage } from "@/lib/api-errors";

interface TabAvaliacoesProps {
  paciente: any;
  avaliacoes: any[];
  isNewAvaliacaoModalOpen: boolean;
  setIsNewAvaliacaoModalOpen: (open: boolean) => void;
  onAddAvaliacao: (av: any) => void;
}

const MCHAT_ITEMS = [
  { id: "m1", text: "Se você aponta para algo na sala, a criança olha para o que você apontou?", riskAnswer: "NAO" },
  { id: "m2", text: "A criança brinca de faz-de-conta (ex.: falar ao telefone, cuidar de boneca)?", riskAnswer: "NAO" },
  { id: "m3", text: "A criança usa o dedo indicador para apontar quando quer mostrar algo interessante?", riskAnswer: "NAO" },
  { id: "m4", text: "A criança demonstra interesse por outras crianças?", riskAnswer: "NAO" },
  { id: "m5", text: "A criança responde quando é chamada pelo nome?", riskAnswer: "NAO" },
  { id: "m6", text: "A criança faz contato visual quando você fala com ela?", riskAnswer: "NAO" },
  { id: "m7", text: "A criança parece excessivamente sensível a ruídos comuns do dia a dia?", riskAnswer: "SIM" },
  { id: "m8", text: "A criança sorri de volta quando você sorri para ela?", riskAnswer: "NAO" },
];

const SNAP_ITEMS = [
  { id: "s1", domain: "Desatenção", text: "Não presta atenção a detalhes ou comete erros por descuido" },
  { id: "s2", domain: "Desatenção", text: "Tem dificuldade para manter a atenção em tarefas ou atividades lúdicas" },
  { id: "s3", domain: "Desatenção", text: "Parece não ouvir quando lhe falam diretamente" },
  { id: "s4", domain: "Desatenção", text: "Tem dificuldade para organizar tarefas e atividades" },
  { id: "s5", domain: "Hiperatividade", text: "Agita mãos ou pés ou se remexe na cadeira" },
  { id: "s6", domain: "Hiperatividade", text: "Levanta-se da cadeira em situações em que se espera que permaneça sentada" },
  { id: "s7", domain: "Hiperatividade", text: "Fala em excesso" },
  { id: "s8", domain: "Impulsividade", text: "Interrompe ou se intromete em conversas/brincadeiras de outros" },
];

const FONO_ITEMS = [
  { id: "f1", text: "Linguagem receptiva (compreensão de comandos simples e complexos)" },
  { id: "f2", text: "Linguagem expressiva (vocabulário, formação de frases e narrativa)" },
  { id: "f3", text: "Fala e articulação (trocas fonêmicas, inteligibilidade e fluência)" },
  { id: "f4", text: "Motricidade orofacial (respiração, mastigação, deglutição e tônus)" },
];

export function TabAvaliacoes({
  paciente,
  avaliacoes,
  isNewAvaliacaoModalOpen,
  setIsNewAvaliacaoModalOpen,
  onAddAvaliacao,
}: TabAvaliacoesProps) {
  const filteredAvaliacoes = avaliacoes.filter((av) => av.pacienteId === paciente.id);
  const [activeAvaliacao, setActiveAvaliacao] = useState<any | null>(null);

  const [newTipo, setNewTipo] = useState("M-CHAT-R (TEA)");
  const [newConclusao, setNewConclusao] = useState("");
  const [newQ1, setNewQ1] = useState("");
  const [newQ2, setNewQ2] = useState("");
  const [mchatAnswers, setMchatAnswers] = useState<Record<string, "SIM" | "NAO">>({});
  const [snapAnswers, setSnapAnswers] = useState<Record<string, number>>({});
  const [fonoAnswers, setFonoAnswers] = useState<Record<string, string>>({});

  const scoreSummary = useMemo(() => {
    if (newTipo === "M-CHAT-R (TEA)") {
      const pontos = MCHAT_ITEMS.reduce((acc, item) => {
        return acc + (mchatAnswers[item.id] === item.riskAnswer ? 1 : 0);
      }, 0);
      const nivel = pontos >= 5 ? "Risco Alto" : pontos >= 2 ? "Risco Moderado" : "Baixo Risco";
      return `Escore M-CHAT-R: ${pontos}/${MCHAT_ITEMS.length} (${nivel})`;
    }
    if (newTipo === "SNAP-IV (TDAH)") {
      const vals = SNAP_ITEMS.map((item) => snapAnswers[item.id] ?? 0);
      const soma = vals.reduce((a, b) => a + b, 0);
      const media = (soma / SNAP_ITEMS.length).toFixed(2);
      const nivel = Number(media) >= 1.8 ? "Sinais significativos (investigar TDAH)" : Number(media) >= 1.0 ? "Sinais moderados" : "Dentro do esperado";
      return `Escore SNAP-IV: ${soma}/${SNAP_ITEMS.length * 3} | Média: ${media} (${nivel})`;
    }
    return null;
  }, [newTipo, mchatAnswers, snapAnswers]);

  const handleCreateAvaliacao = async (e: React.FormEvent) => {
    e.preventDefault();
    let respostas: Array<{ pergunta: string; resposta: string }> = [];

    if (newTipo === "M-CHAT-R (TEA)") {
      respostas = [
        ...MCHAT_ITEMS.map((item) => ({
          pergunta: item.text,
          resposta: mchatAnswers[item.id] || "NAO_RESPONDIDO",
        })),
        { pergunta: "Resultado automático", resposta: scoreSummary || "" },
      ];
    } else if (newTipo === "SNAP-IV (TDAH)") {
      const labels = ["0 - Nem um pouco", "1 - Só um pouco", "2 - Bastante", "3 - Demais"];
      respostas = [
        ...SNAP_ITEMS.map((item) => ({
          pergunta: `[${item.domain}] ${item.text}`,
          resposta: labels[snapAnswers[item.id] ?? 0],
        })),
        { pergunta: "Resultado automático", resposta: scoreSummary || "" },
      ];
    } else if (newTipo === "Triagem Fonoaudiológica") {
      respostas = FONO_ITEMS.map((item) => ({
        pergunta: item.text,
        resposta: fonoAnswers[item.id] || "Não informado",
      }));
    } else {
      respostas = [
        { pergunta: "Histórico de queixas clínicas / Anamnese:", resposta: newQ1 },
        { pergunta: "Desempenho nas atividades diagnósticas:", resposta: newQ2 },
      ];
    }

    const conclusaoFinal = scoreSummary
      ? `${scoreSummary}. ${newConclusao}`.trim()
      : newConclusao;

    try {
      const response = await api.post("/avaliacoes", {
        pacienteId: paciente.id,
        tipo: newTipo,
        conclusao: conclusaoFinal,
        respostas,
      });
      onAddAvaliacao({ ...response.data, tipo: response.data.tipo?.nome || newTipo });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Não foi possível registrar a avaliação."));
      return;
    }

    setIsNewAvaliacaoModalOpen(false);
    setNewConclusao("");
    setNewQ1("");
    setNewQ2("");
    setMchatAnswers({});
    setSnapAnswers({});
    setFonoAnswers({});
    toast.success("Avaliação registrada com sucesso!");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs animate-in fade-in duration-200">
      <div className="space-y-3 text-left">
        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Avaliações Clínicas Realizadas</h4>
        {filteredAvaliacoes.map((av) => (
          <div
            key={av.id}
            className="p-5 rounded-2xl border bg-card space-y-3 shadow-xs hover:border-purple-500/30 transition-all border-border"
          >
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-md">
                {av.tipo}
              </span>
              <span className="text-[10px] text-muted-foreground">{formatDate(av.data)}</span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-3 italic">
              &ldquo;{av.conclusao}&rdquo;
            </p>
            <button
              onClick={() => setActiveAvaliacao(av)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg border text-xs font-semibold hover:bg-muted transition-colors cursor-pointer border-border text-foreground"
            >
              <Brain className="h-3.5 w-3.5 text-purple-500" />
              Ver Detalhes do Teste
            </button>
          </div>
        ))}
        {filteredAvaliacoes.length === 0 && (
          <div className="p-12 text-center text-xs text-muted-foreground border rounded-2xl bg-card border-border">
            Nenhum teste de escala ou anamnese cadastrado.
          </div>
        )}
      </div>

      <div>
        <div className="p-6 rounded-2xl border bg-card space-y-5 shadow-sm text-left border-border">
          <h4 className="font-bold text-xs text-foreground uppercase tracking-wide flex items-center gap-1.5">
            <Brain className="h-4 w-4 text-purple-500" /> Detalhes do Parecer Técnico
          </h4>
          {activeAvaliacao ? (
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[9px] bg-purple-500/10 text-purple-600 px-2 py-0.5 rounded font-bold">
                  {activeAvaliacao.tipo}
                </span>
                <p className="text-[10px] text-muted-foreground mt-1.5 font-mono">Aplicado em: {formatDate(activeAvaliacao.data)}</p>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {Array.isArray(activeAvaliacao.respostas) && activeAvaliacao.respostas.map((item: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl border bg-muted/20 space-y-1 border-border">
                    <p className="font-bold text-foreground">
                      Q{idx + 1}: {item.pergunta}
                    </p>
                    <p className="text-muted-foreground italic">&ldquo;{item.resposta}&rdquo;</p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border">
                <p className="font-bold text-foreground mb-1">Conclusão Clínica / Conduta:</p>
                <p className="p-3 bg-purple-500/5 border border-purple-500/20 text-purple-700 dark:text-purple-300 rounded-xl leading-relaxed font-semibold">
                  {activeAvaliacao.conclusao}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground italic text-center py-12">
              Selecione uma avaliação ao lado para visualizar as respostas completas e o parecer clínico.
            </p>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isNewAvaliacaoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
            <div className="absolute inset-0" onClick={() => setIsNewAvaliacaoModalOpen(false)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden bg-card border-border"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg text-foreground">Registrar Avaliação / Escala Clínica</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Escolha a escala padronizada (M-CHAT-R, SNAP-IV, Fonoaudiologia) ou anamnese inicial.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNewAvaliacaoModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-muted text-muted-foreground cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreateAvaliacao} className="p-6 overflow-y-auto space-y-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Instrumento / Protocolo</label>
                  <select
                    value={newTipo}
                    onChange={(e) => setNewTipo(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-background text-sm outline-none"
                  >
                    <option value="M-CHAT-R (TEA)">M-CHAT-R (Triagem TEA)</option>
                    <option value="SNAP-IV (TDAH)">SNAP-IV (Triagem TDAH)</option>
                    <option value="Triagem Fonoaudiológica">Triagem Fonoaudiológica (Linguagem / Fala / MO)</option>
                    <option value="Anamnese Clínica Inicial">Anamnese Clínica Inicial</option>
                    <option value="Avaliação Psicopedagógica">Avaliação Psicopedagógica</option>
                  </select>
                </div>

                {scoreSummary && (
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-2 text-xs font-bold text-purple-700 dark:text-purple-300">
                    <Calculator className="h-4 w-4 shrink-0" />
                    <span>{scoreSummary}</span>
                  </div>
                )}

                {newTipo === "M-CHAT-R (TEA)" && (
                  <div className="space-y-2.5">
                    {MCHAT_ITEMS.map((item, idx) => (
                      <div key={item.id} className="p-3 rounded-xl border bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-xs font-medium">{idx + 1}. {item.text}</span>
                        <div className="flex gap-2 shrink-0">
                          {(["SIM", "NAO"] as const).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setMchatAnswers((prev) => ({ ...prev, [item.id]: opt }))}
                              className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                                mchatAnswers[item.id] === opt
                                  ? "bg-purple-600 text-white border-purple-600"
                                  : "bg-background hover:bg-muted"
                              }`}
                            >
                              {opt === "SIM" ? "Sim" : "Não"}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {newTipo === "SNAP-IV (TDAH)" && (
                  <div className="space-y-2.5">
                    {SNAP_ITEMS.map((item, idx) => (
                      <div key={item.id} className="p-3 rounded-xl border bg-muted/20 space-y-2">
                        <p className="text-xs font-medium">
                          {idx + 1}. <span className="text-purple-600 font-bold">[{item.domain}]</span> {item.text}
                        </p>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[0, 1, 2, 3].map((val) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setSnapAnswers((prev) => ({ ...prev, [item.id]: val }))}
                              className={`py-1 px-2 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                                (snapAnswers[item.id] ?? 0) === val
                                  ? "bg-purple-600 text-white border-purple-600"
                                  : "bg-background hover:bg-muted"
                              }`}
                            >
                              {val === 0 ? "0 - Nada" : val === 1 ? "1 - Pouco" : val === 2 ? "2 - Bastante" : "3 - Demais"}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {newTipo === "Triagem Fonoaudiológica" && (
                  <div className="space-y-3">
                    {FONO_ITEMS.map((item) => (
                      <div key={item.id}>
                        <label className="text-xs font-semibold text-muted-foreground block mb-1">{item.text}</label>
                        <textarea
                          rows={2}
                          value={fonoAnswers[item.id] || ""}
                          onChange={(e) => setFonoAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                          placeholder="Descreva achados clínicos..."
                          className="w-full p-2.5 rounded-xl border bg-background text-xs outline-none"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {!["M-CHAT-R (TEA)", "SNAP-IV (TDAH)", "Triagem Fonoaudiológica"].includes(newTipo) && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground block mb-1">Histórico de queixas / Anamnese</label>
                      <textarea
                        rows={3}
                        required
                        value={newQ1}
                        onChange={(e) => setNewQ1(e.target.value)}
                        className="w-full p-2.5 rounded-xl border bg-background text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground block mb-1">Desempenho nas atividades diagnósticas</label>
                      <textarea
                        rows={3}
                        required
                        value={newQ2}
                        onChange={(e) => setNewQ2(e.target.value)}
                        className="w-full p-2.5 rounded-xl border bg-background text-xs outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1">Conclusão Clínica / Conduta *</label>
                  <textarea
                    rows={3}
                    required
                    value={newConclusao}
                    onChange={(e) => setNewConclusao(e.target.value)}
                    placeholder="Síntese técnica e recomendações terapêuticas..."
                    className="w-full p-2.5 rounded-xl border bg-background text-xs outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t">
                  <button
                    type="button"
                    onClick={() => setIsNewAvaliacaoModalOpen(false)}
                    className="px-4 py-2 rounded-xl border text-xs font-semibold hover:bg-muted cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white gradient-primary cursor-pointer"
                  >
                    Salvar Avaliação
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
