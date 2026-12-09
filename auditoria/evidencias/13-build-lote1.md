# Build e regressões lote 1

Executados em cópia isolada /root/conectar-audit-work/20261117; sem ambiente/credenciais do servidor publicado. O build não é aprovação E2E.

```text
Portal: isolamento por criança, campos de resposta e acesso administrativo validados.
PASS: 8 parentescos, DTO estrito, listas clínicas, CPF opcional, nome de profissional e data inválida
PASS provider acceptance, SMTP failure, rejected simulation, offline failure and one log per attempt (mock providers; no external messages).
   ▲ Next.js 15.5.19
   - Experiments (use with caution):
     · optimizePackageImports

   Creating an optimized production build ...
 ✓ Compiled successfully in 46s
   Linting and checking validity of types ...
   Collecting page data ...
   Generating static pages (0/33) ...
   Generating static pages (8/33) 
   Generating static pages (16/33) 
   Generating static pages (24/33) 
 ✓ Generating static pages (33/33)
   Finalizing page optimization ...
   Collecting build traces ...

Route (app)                                 Size  First Load JS
┌ ○ /_not-found                             1 kB         103 kB
├ ○ /agenda                              11.3 kB         189 kB
├ ○ /arquivos                             7.5 kB         185 kB
├ ○ /avaliacoes                            290 B         200 kB
├ ○ /colaboradores                       8.48 kB         186 kB
├ ○ /comunicacao                         9.45 kB         187 kB
├ ○ /configuracoes                       4.07 kB         140 kB
├ ○ /contratos                           8.23 kB         179 kB
├ ○ /dashboard                            7.4 kB         286 kB
├ ○ /escolar                             6.92 kB         185 kB
├ ○ /financeiro                          17.7 kB         306 kB
├ ○ /frequencia                            292 B         200 kB
├ ○ /ia                                  5.35 kB         148 kB
├ ○ /lista-espera                        5.35 kB         183 kB
├ ○ /login                               28.5 kB         206 kB
├ ○ /pacientes                           16.1 kB         194 kB
├ ○ /perfil                              5.41 kB         148 kB
├ ○ /plano-terapeutico                     294 B         200 kB
├ ○ /ponto                               12.2 kB         190 kB
├ ○ /portal                                145 B         204 kB
├ ○ /portal/agenda                         145 B         204 kB
├ ○ /portal/conteudos                      145 B         204 kB
├ ○ /portal/dashboard                      145 B         204 kB
├ ○ /portal/familia                        144 B         204 kB
├ ○ /portal/financeiro                     145 B         204 kB
├ ○ /portal/login                        3.51 kB         165 kB
├ ○ /portal/perfil                         145 B         204 kB
├ ○ /profissionais                       10.7 kB         189 kB
├ ○ /prontuarios                           181 B         200 kB
├ ○ /relatorios                          3.78 kB         182 kB
└ ○ /salas                               9.44 kB         187 kB
+ First Load JS shared by all             102 kB
  ├ chunks/37c12429-c449f99931d405ef.js  54.2 kB
  ├ chunks/7065-f02e4eef6b4541bb.js      46.1 kB
  └ other shared chunks (total)             2 kB


○  (Static)  prerendered as static content


```
