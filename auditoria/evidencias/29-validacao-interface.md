# Interface publicada — 08/12/2026

Validação pelo navegador integrado, após a primeira release:

- Login de Ramon pela tela pública concluiu e abriu o dashboard.
- Cabeçalho apresentou o nome Ramon após carregar a identidade.
- Página de profissionais abriu e exibiu a ação Cadastrar Profissional.
- Modal apresentou o campo Senha inicial de acesso, senha mascarada, orientação
  mínima de 12 caracteres e controles de salvar/cancelar.
- Captura visual confirmou o campo no formulário. O modal foi cancelado sem criar
  outro usuário nem alterar um profissional real.

Achados adicionais: rodapé do menu ainda apresentava identidade fixa de administrador;
legenda do gráfico tratava contagem como porcentagem; lista de profissionais incluía
contas inativadas. Correções desses três pontos foram iniciadas no checkout, ainda
não publicadas nesta observação. Também foi removida a indicação fixa de 3 na espera.

Isto não aprova todos os formulários nem o ciclo assistencial visual completo.
Nenhuma senha/token ou imagem de paciente foi exportada para o relatório.
