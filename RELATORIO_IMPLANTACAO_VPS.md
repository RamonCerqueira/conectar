# Implantação — 17/11/2026

Servidor: `162.35.124.221`. Aplicação: `/root/conectar`.

## Resultado

- Landing page, painel clínico, Portal da Família, API e Swagger publicados com HTTPS.
- `www.institutoconectar.net.br` redireciona para `institutoconectar.net.br`.
- Cinco processos PM2 online, com lista salva e inicialização systemd habilitada.
- PostgreSQL e Redis locais preservados; nove migrações aplicadas, nenhuma pendente.
- Aplicações escutam exclusivamente em `127.0.0.1`; acesso público pelo Nginx.
- Certificado válido até 28/12/2026 e timer de renovação habilitado.
- Renovação simulada do Certbot aprovada para os quatro domínios.
- Firewall UFW ativo, permitindo SSH, HTTP e HTTPS.
- Backup do banco, ambiente, Nginx e histórico Git: `/root/conectar-backups/20261117`.

## Revisão do código

A VPS tinha 17 commits de correções ausentes no GitHub/local. Seu histórico foi
importado e mesclado no checkout local, preservando o commit local `3018629`.
A base funcional da VPS era `4dd7b45`. Foram preservadas as correções de acesso
ao portal, armazenamento privado, pagamentos, recibos e holerites.
As alterações desta implantação estão no checkout local e nos arquivos da VPS;
não foi realizado push para o GitHub.

## Validações

- Builds de backend NestJS, frontend Next.js, landing page Next.js e portal-app Vite aprovados.
- Páginas públicas, logins, portal, `/api` e `/api/docs`: HTTP 200 por HTTPS.
- Rota de pacientes sem autenticação: HTTP 401.
- JavaScript e CSS das páginas de entrada acessíveis; preflight CORS do painel aprovado.
- Contratos de cadastro, escopo do portal e falhas de comunicação: testes aprovados.
- Testes de integração em cópia isolada do banco: PIX com CRC e QR, recibos somente
  para pagamentos quitados, isolamento por família, holerites por titular,
  consumo atômico de adiantamentos, notificações e armazenamento privado aprovados.
- Provedores externos desabilitados nos testes; nenhuma mensagem externa enviada.
- Banco temporário de testes removido após a validação; banco de produção preservado.
- Inspeção visual não concluída: navegador da sessão indisponível.

## Configurações pendentes

- WhatsApp: serviço iniciado, aguardando pareamento pelo QR no módulo Comunicação.
- Gemini: chave existente era um placeholder; IA informa indisponibilidade e retorna
  503 em produção sem uma chave válida. Não gera conteúdo clínico simulado.
- E-mail: SMTP_HOST, SMTP_USER, SMTP_PASS e SMTP_FROM precisam de configuração real.
- O roadmap continua com tarefas funcionais pendentes, incluindo formulários e
  escores M-CHAT/SNAP-IV. A publicação não significa conclusão de todos os 24 itens.

## Próximas atualizações

Conferir a revisão e o ambiente antes de executar `bash scripts/deploy-vps.sh`.
Não substituir a versão da VPS por `origin/main` sem incorporar as correções preservadas.
O script não executa `git pull`, seed ou reset do banco.
