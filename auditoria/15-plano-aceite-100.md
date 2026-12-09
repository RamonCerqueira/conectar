# Plano de aceite para 100% — atualizado em 08/12/2026

## Situação comprovada

Não há percentual funcional confiável neste momento. O valor de 84% no roadmap era
histórico e não está sustentado por aceite integral. O checklist contém quatro
marcações de conclusão em 24 tarefas; isso também não mede a proporção real do produto.

Há 43 achados no snapshot inicial, um adendo A44 e 13 grupos reproduzidos nos testes
de dezembro. **Não somar esses números como bugs únicos:** há sobreposição entre
os achados. Nem todos os achados antigos foram retestados na produção em dezembro.

- [Achados e evidências originais](09-problemas-e-inconsistencias.md).
- [Correções locais e testes isolados](13-implementacao-iniciada.md).
- [128 critérios na produção: 94 passaram, 34 falharam](14-validacao-fluxo-atendimento-2026-12-08.md).

## Registro consolidado dos achados originais

O status abaixo descreve a evidência disponível. Código corrigido localmente não
é correção publicada. Pendente de revalidação não significa exploração comprovada.

| ID | Achado | Estado / próxima comprovação |
|---|---|---|
| A01 | Escrita relacional permite caminho de elevação de privilégio | Publicado em 08/12; campos relacionais recusados e mutação indevida bloqueada no reteste HTTPS (evidência 27). |
| A02 | Permissões clínicas e financeiras incompletas no servidor | Proteções de vínculo/autoria publicadas; reteste HTTPS de 69 critérios passou. Matriz integral ainda precisa dos demais fluxos. |
| A03 | Conteúdo persistido interpolado em HTML de impressão | Escape publicado; regressão adversarial em memória aprovada; não houve execução de conteúdo malicioso no navegador. |
| A04 | Credenciais de exemplo com valores plausíveis versionadas | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A05 | Diretório de autenticação WhatsApp rastreado no Git | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A06 | Login sem limitador de tentativas aplicado | Limitador publicado; 429 testado em sandbox. Política distribuída para múltiplas instâncias continua pendente. |
| A07 | Bodies any e tipos literais não constituem DTO validado | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A08 | Uploads de contratos/fotos/ponto ignoram STORAGE_PATH | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A09 | Upload genérico sem validação de tipo e compensação | Limpeza de multipart recusado parcialmente corrigida no sandbox; tipos/retenção ainda pendentes. |
| A10 | Recorrência não verifica cada ocorrência nem é atômica | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A11 | Remarcação pode dispensar checagem de conflitos | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A12 | Status, frequência, cobrança e sala sem transação | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A13 | Assinatura e parcelas vulneráveis a repetição e falha parcial | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A14 | Histórico e progresso de meta não são atômicos | DTO/transação publicados; rollback real aprovado no sandbox. Não foi injetada falha no banco de produção. |
| A15 | Rascunhos clínicos locais sem separação por usuário | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A16 | Sincronização pode duplicar envios e perder rascunhos novos | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A17 | Listagens e seletores limitados à primeira página | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A18 | Atualização descarta responsáveis e diagnósticos recebidos | Publicado; PUT+GET na VPS confirmou responsável/diagnóstico persistidos com ID preservado. Coleções mescladas, remoção explícita ainda pendente. |
| A19 | Senha padrão compartilhada e perfil fixado em PSICOLOGO | Senha individual e seis perfis corretos publicados/retestados. MEDICO próprio no próximo lote em teste; outros pontos de onboarding pendentes. |
| A20 | Apuração de caixa soma pagamentos sem separar natureza/operador | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A21 | Repasse e vale-transporte sem idempotência e cálculo autoritativo | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A22 | Ponto sem unicidade usuário/dia e com corrida findFirst/create | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A23 | Dia clínico/financeiro depende do fuso UTC da VPS | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A24 | Laudos têm CRUD mas não fluxo de emissão completo na interface | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A25 | M-CHAT/SNAP-IV sem questionários/escores configuráveis | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A26 | Exportação disponível é CSV agregado, não XLSX/PDF timbrado | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A27 | Referências lógicas sem FK e índices insuficientes | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A28 | N+1 e leituras sem paginação em módulos grandes | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A29 | Histórico retorna primeiras 100 mensagens sem cursor | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A30 | Advisories em versões do lockfile, inclusive Next/Multer | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A31 | Lint não executa automaticamente na configuração atual | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A32 | Rotação de refresh não é transacional e não revoga sessões na senha | Rotação/revogação de refresh publicadas e testadas isoladamente; revogação integral de access tokens/WebSockets pendente. |
| A33 | Carregamento do portal falha como bloco único | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A34 | UI de mídia anuncia campos não persistidos e consumo estimado | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A35 | Trilha de auditoria pode ser forjada por usuário interno | Leitura restrita, POST removido e trilha automática publicados. Reteste de login/consultas passou; retenção/fila durável ainda pendentes. |
| A36 | Scheduler e Bull configurados sem jobs de lembretes detectados | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A37 | Portal bloqueia zoom e faltam garantias de foco em vários modais | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A38 | Backup de deploy não inclui storage e não é restauração comprovada | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A39 | Contrato pode apontar a um PDF que nunca foi gerado | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A40 | Modelos de contrato e selfies não têm caminho privado completo | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A41 | Não foi encontrado onboarding administrativo de conta do responsável | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A42 | Aplicativo Vite independente usa dados e confirmações locais | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A43 | Integrações externas sem credenciais/pareamento operacional | Pendente de correção ou revalidação específica na VPS; consultar reprodução e aceite no relatório 09. |
| A44 | Dashboard com séries e aniversariantes fixos | Dados reais publicados e painel observado. Correção de legenda que usava porcentagem para contagem em andamento. |

## O que falta além do percurso testado

| Área | Pendências relevantes | Aceite obrigatório |
|---|---|---|
| Segurança e contas | Escrita relacional capaz de alterar perfil; impressão HTML insegura; credenciais/sessões no versionamento; limites de login e revogação de sessões | Contas de todos os perfis, IDs alheios, campos proibidos e sessão revogada testados; sem segredos distribuídos; impressão não executa conteúdo |
| Agenda e recepção | Recorrência verifica apenas primeira ocorrência; remarcação incompleta; fuso; frequência/caixa/sala sem atomicidade | Choque na segunda semana aborta série; remarcar não sobrepõe; falhas e retries não deixam estado parcial; calendário de São Paulo |
| Prontuário offline | Rascunhos não isolados por autor; duas sincronizações podem duplicar e sobrescrever fila | Duas contas no mesmo navegador, duas abas e perda de resposta não trocam autoria, duplicam nem perdem conteúdo |
| Financeiro e contratos | Parcelas repetidas/parciais; apuração de caixa incorreta; repasse/VT repetíveis; caminhos de PDF sem arquivo | Cálculo por caixa/operador correto; cliques repetidos e concorrência não duplicam cobranças; documento realmente existe |
| RH e ponto | Registro de ponto sujeito a duplicidade; espelho e anexos incompletos; download de selfie/modelo sem percurso privado completo | Entrada concorrente única, documentos autorizados por titular/admin, arquivo gerado/baixado e regras operacionais verificadas |
| Cadastros | Seletores só veem primeira página; diagnósticos/responsáveis ignorados; gestão de equipe não explícita | Buscar paciente após posição 20; editar e recarregar; vários profissionais ativos no mesmo paciente; revogação explícita |
| Portal e mobile | Convite/ativação do responsável ausente; carregamento conjunto frágil; app Vite com dados locais | Nova família cria acesso, vê apenas seu paciente; recurso opcional com falha não derruba agenda; app usa persistência real |
| Clínica e documentos | M-CHAT/SNAP-IV incompletos; XLSX/PDF, dossiê e laudos sem ciclo integral | Instrumentos/modelos revisados pela equipe clínica; dados salvos; arquivo exportado confere com banco e permissão |
| Comunicação e automações | Lembretes/consumidores não comprovados; espera/reposição/evasão e assinatura externa incompletas; IA/SMTP/WhatsApp sem homologação atual | Jobs processam uma vez, retries rastreados, envio somente para destinatário autorizado; indisponibilidade não finge sucesso |
| Desempenho e entrega | Consultas N+1/listas ilimitadas, mensagens antigas no chat, lint quebrado, backup sem restauração completa, zoom/foco | Testes reproduzíveis, navegação real por perfil, desempenho com volume acordado, restauração de banco e anexos, uso por teclado/mobile |

## Sequência de implementação e publicação

1. Fechar os acessos clínicos indevidos e escrita que altera perfil, com os testes
   negativos já reproduzidos. Revisar o conjunto que será publicado e o rollback.
2. Completar acesso de funcionários/profissionais/médicos e responsáveis, com senha
   individual, perfil explícito e gestão de equipe do paciente.
3. Entregar fila, encaminhamento, chamada, início, prontuário, documentos e conclusão;
   eventos e transações preservam autoria, estado da sala e próximo paciente.
4. Corrigir integridade cadastral, agenda, financeiro, contratos, ponto e offline.
5. Concluir funcionalidades restantes das 24 tarefas, sem considerar cadastro de
   avaliação genérica como implementação completa de instrumentos clínicos.
6. Homologar integrações e automações com credenciais e destinatários autorizados.
7. Publicar com backup/rollback e repetir a matriz de aceite na versão publicada.

## Critérios objetivos para declarar 100%

- [ ] Todas as 24 tarefas possuem evidência de aceite ponta a ponta, com fronteiras definidas.
- [ ] Nenhum P0/P1 aberto; demais desvios têm decisão explícita e registrada.
- [ ] Criação de acesso e login funcionam para cada perfil, incluindo médico e responsável.
- [ ] Paciente com A+B vinculados é atendido por ambos; terceiro não vinculado não acessa.
- [ ] Recepção confirma/encaminha, profissional chama/inicia/registra/encerra e atende o próximo.
- [ ] Documento real é emitido, baixado e autorizado; conteúdo confere com o atendimento.
- [ ] Alteração de cadastro persiste após recarregar; não há sucesso aparente com dado descartado.
- [ ] Concorrência/retries não duplicam prontuários, parcelas, cobranças ou ponto.
- [ ] Offline preserva autor e conteúdo; fila sincroniza sem perda ou duplicação.
- [ ] Integrações reais e jobs homologados; erros não retornam sucesso fictício.
- [ ] Interface testada por perfil em navegador, mobile e teclado; nenhum fluxo essencial só foi exercitado pela API.
- [ ] Build, verificações estáticas e regressões passam de forma não interativa.
- [ ] Backup restaurado com banco e anexos; release e rollback ensaiados.
- [ ] Versão validada corresponde à versão da VPS; nenhuma correção necessária permanece apenas no checkout.

A conclusão de documentos de auditoria, um build bem-sucedido ou 94 critérios
aprovados não fecha esses critérios. O percentual será calculado por entregas
aceitas, sem manter uma estimativa antiga como se fosse medição atual.

Execução corrente: [releases e testes](16-execucao-plano-100.md).
