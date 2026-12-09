# 05 — Auditoria de segurança

## Riscos prioritários

- **A01 (CRITICO):** combinação de autorização permissiva com nested write em profissionais pode alterar usuário relacionado. Demonstrado com guard/service reais e Prisma em memória; nenhum usuário real foi alterado.
- **A03 (CRITICO):** impressão de modelo usa título/conteúdo persistido sem escape em document.write. É um caminho de XSS armazenado identificado por código; execução em navegador não foi realizada.
- **A02/A06/A07/A19/A35:** autorização incompleta, login sem limitador aplicado, bodies sem DTO, senha padrão de profissional e auditoria fabricável.
- **A04/A05:** valores de credenciais em exemplos e 217 arquivos de sessão WhatsApp rastreados localmente. Não foi testada validade desses segredos nem acesso à conta.
- **A08/A09/A40:** armazenamento privado tem controles importantes, mas há raízes divergentes, MIME não confiável e categorias sem fluxo privado completo.
- **A15/A16/A32:** dados clínicos offline globais e rotação/revogação de sessão incompletas.

## Controles existentes comprovados no limite observado

12 leituras de API sem credenciais retornaram 401. JWT strategy consulta conta ativa no banco para REST; guard do portal limita criança e ações específicas. PrivateStorage usa realpath, contenção de diretório, checagem de vínculo e Cache-Control private/no-store. Documentos financeiros validam titularidade e pagamento; os testes de contrato de escopo existentes passaram. Isso não comprova todas as regras clínicas e todos os perfis.

Prisma e consultas raw parametrizadas foram identificados, sem raw Unsafe nas fontes examinadas. React escapa texto normal; impressão HTML contorna esse controle. Não foram executados ataques destrutivos, uploads maliciosos, brute force, exploração de CVE ou extração de dados reais.

## Dependências

`pnpm audit` falhou por erro de integrity, inclusive com pnpm 9. A alternativa OSV foi concluída para **1495 pares nome/versão do lockfile**: **56 pares com advisories e 162 IDs distintos**. O universo inclui dependências dev e versões não necessariamente carregadas em produção. Não é uma contagem de 162 explorações comprovadas.

Amostras: Next 15.5.19 está no range reportado pelo [advisory de Image Optimization/SVG](https://github.com/advisories/GHSA-2464-fhr4-w9xw), com correção indicada em 15.5.28. Condições de configuração, incluindo SVG, precisam ser confirmadas. Multer 1.4.5-lts.2 está associado ao [advisory de DoS por streams](https://github.com/advisories/GHSA-44fp-w29j-9vj5). Há outras versões de Multer e múltiplos advisories; trocar só para 2.0.0 não significa resolver toda a lista. [Nest Core](https://github.com/advisories/GHSA-36xv-jgw5-4q75) e [Axios](https://github.com/advisories/GHSA-3pq3-5fj3-cg6v) também constam na amostra.

Fontes brutas: [OSV completo](evidencias/05-osv-lockfile.md), [amostra de ranges/severidades](evidencias/05-advisories-amostra.md). Revisão de reachability por importer e scan do ambiente instalado continuam necessários antes de declarar dependências seguras.

## Sessão, CSRF, CORS e rede

Cookies de refresh têm HttpOnly/Secure em produção e SameSite none. APIs de mutação usam bearer token, reduzindo CSRF clássico, mas refresh/logout e comportamento de origens exigem teste específico. Não foi comprovado bypass CSRF. CORS permite origem oficial no preflight (204). WebSocket chat aceita origens amplas e verifica assinatura/token, mas não reconsulta atividade/perfil atual da conta; revisar compartilhamento do namespace com agenda e escopo das salas. Não afirmar isolamento por socket apenas pelo JWT REST.

Serviços estão em localhost; Nginx publica HTTP/HTTPS, UFW permite SSH/80/443. Certificado é válido e renovação simulada passou na implantação anterior; nesta auditoria houve apenas leitura de estado, sem alterar firewall ou Nginx. Processos rodam como root, ampliando impacto caso um componente seja comprometido; recomendar usuário de serviço e privilégios mínimos.

## Privacidade e conformidade

Dados de saúde, documentos e selfies exigem política de minimização, retenção, acesso e recuperação. Esta é análise técnica; nenhuma certificação clínica, trabalhista, de assinatura digital ou LGPD foi emitida. Modelos de termo e imagem de assinatura não demonstram validade jurídica por si sós.
