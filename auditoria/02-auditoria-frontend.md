# 02 — Auditoria de frontend

Inventário AST percorreu 168 fontes TS/TSX de frontend, landing page e portal-app, incluindo 783 atributos de eventos e 164 chamadas API diretas. Cada ocorrência está no [anexo de eventos](evidencias/02-eventos-ui.md); páginas e arquivos estão no inventário 01. Esse rastreamento é estático: responsividade, clique real, foco e leitor de tela não foram aprovados sem navegador.

## Painel clínico

- Pacientes, agenda, escolar, arquivos, financeiro, salas, profissionais, colaboradores e ponto possuem chamadas reais de API; os caminhos candidatos estão no 06.
- A17: buscas/seletores que usam apenas a primeira página de `/pacientes` produzem cobertura incompleta dos dados.
- A11–A13/A20/A21: fluxo de agenda/checkout/financeiro depende de etapas separadas; sucesso visual não garante atomicidade.
- A25: o formulário de avaliação salva texto livre mesmo com M-CHAT selecionado; escore e SNAP-IV não foram encontrados.
- A34: recursos têm upload real, porém há campos de compartilhamento/quiz não persistidos e estatísticas estimadas.
- A26: relatórios geram CSV real de agregados; não há XLSX/PDF timbrado no fluxo inspecionado.
- A03/A39/A40: impressão por HTML sem escape; geração documental pode ser apenas um caminho; modelos privados e selfies não têm acesso completo na UI.
- Configurações está majoritariamente informativa; PaymentSettings tem PIX e integrações reais. O controle de navegação por localStorage é apenas apresentação; servidor precisa impor permissões.

## Portal Next.js

Há autenticação por responsável, confirmação de presença, tarefas e recibos ligados ao backend. Leituras clínicas são limitadas pelo guard ao paciente do responsável; testes de escopo existentes passaram, sem provar todas as telas. Campos retornados ainda precisam de política de publicação e minimização por dado clínico.

A33: `Promise.all` agrupa sete recursos; uma falha afeta a página inteira. A41: não foi encontrado fluxo administrativo para criar/ativar credencial nova de responsável. A37: viewport bloqueia zoom. Humor é local ao navegador. Testes de calendário, recibo e arquivos não foram repetidos com famílias reais.

## Aplicativo separado e landing

`apps/portal-app` é uma aplicação Vite/Capacitor distinta: usa dados fixos e estado local, sem cliente de API/login. Não confundir com o Portal Next publicado. Aplicativos das lojas aparecem explicitamente como futuros na landing; não foram considerados entregues.

A landing ativa usa `ReferenceLanding` e formulário público de triagem com validação de nome/telefone/queixa, bloqueio de duplo envio, mensagens de resultado e foco/escape no modal. O backend oferece endpoint público próprio. Componentes anteriores coexistem; importação/uso deve ser confirmado antes de removê-los. O ChatbotWidget antigo usa endpoint protegido, mas não é importado pela home ativa.

## UX, estados e acessibilidade

Existem estados de loading/toasts em vários fluxos, mas diversos catches só fazem console.error. Não há aprovação global de erro/feedback. Formulários de impressão/upload precisam indicar falha parcial sem sucesso excessivo. Tabelas/modais/sidebar exigem ensaio em telas estreitas e teclado. A classe responsiva existir não comprova experiência mobile.

## Limitações

O navegador integrado já estava indisponível na sessão de implantação; não há evidência de inspeção visual autenticada nesta auditoria. Testes E2E, screen reader, contraste e dispositivos foram classificados NAO_VALIDADO. Nenhum campo de paciente foi modificado para testar interface.
