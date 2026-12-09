# Evidência 04-schema-vps

Comando somente leitura; execução em 17/11/2026.

```sh
sudo -u postgres pg_dump --schema-only --no-owner --no-privileges conectar
```

Exit code: 0

```text
--
-- PostgreSQL database dump
--

\restrict HAfibFhQ0TmcIbk82j8sb7Do7KWF9k5HTi0YSFbajXXBepkZefOmT2exQ81hJNQ

-- Dumped from database version 18.6 (Ubuntu 18.6-0ubuntu0.26.04.1)
-- Dumped by pg_dump version 18.6 (Ubuntu 18.6-0ubuntu0.26.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

-- *not* creating schema, since initdb creates it


--
-- Name: FormaPagamento; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."FormaPagamento" AS ENUM (
    'PIX',
    'CARTAO_CREDITO',
    'CARTAO_DEBITO',
    'DINHEIRO',
    'CONVENIO',
    'BOLETO',
    'TRANSFERENCIA'
);


--
-- Name: PerfilUsuario; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."PerfilUsuario" AS ENUM (
    'ADMINISTRADOR',
    'DIRETOR',
    'COORDENADOR',
    'RECEPCAO',
    'FINANCEIRO',
    'PSICOLOGO',
    'PSICOPEDAGOGO',
    'NEUROPSICÓLOGO',
    'FONOAUDIOLOGO',
    'TERAPEUTA_OCUPACIONAL',
    'PEDAGOGO',
    'SUPERVISOR',
    'PAIS'
);


--
-- Name: Sexo; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."Sexo" AS ENUM (
    'MASCULINO',
    'FEMININO',
    'OUTRO',
    'NAO_INFORMADO'
);


--
-- Name: StatusAgendamento; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."StatusAgendamento" AS ENUM (
    'AGENDADO',
    'CONFIRMADO',
    'PRESENTE',
    'FALTOU',
    'FALTA_JUSTIFICADA',
    'CANCELADO',
    'REPOSICAO',
    'EM_ATENDIMENTO'
);


--
-- Name: StatusMeta; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."StatusMeta" AS ENUM (
    'NAO_INICIADO',
    'EM_ANDAMENTO',
    'CONCLUIDO',
    'PAUSADO'
);


--
-- Name: StatusPaciente; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."StatusPaciente" AS ENUM (
    'ATIVO',
    'INATIVO',
    'LISTA_ESPERA',
    'ALTA',
    'TRANSFERIDO'
);


--
-- Name: StatusPagamento; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."StatusPagamento" AS ENUM (
    'PENDENTE',
    'PAGO',
    'ATRASADO',
    'CANCELADO',
    'ESTORNADO'
);


--
-- Name: StatusSala; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."StatusSala" AS ENUM (
    'DISPONIVEL',
    'OCUPADA',
    'MANUTENCAO',
    'BLOQUEADA'
);


--
-- Name: TipoArquivo; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoArquivo" AS ENUM (
    'EXAME',
    'LAUDO',
    'RECEITA',
    'CONTRATO',
    'FOTO',
    'VIDEO',
    'AUDIO',
    'DOCUMENTO',
    'OUTRO'
);


--
-- Name: TipoAtendimento; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoAtendimento" AS ENUM (
    'PRESENCIAL',
    'ONLINE'
);


--
-- Name: TipoLancamento; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoLancamento" AS ENUM (
    'RECEITA',
    'DESPESA'
);


--
-- Name: TipoNotificacao; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoNotificacao" AS ENUM (
    'SISTEMA',
    'AGENDAMENTO',
    'FINANCEIRO',
    'MENSAGEM',
    'ALERTA'
);


--
-- Name: TipoProfissional; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoProfissional" AS ENUM (
    'PSICOLOGO',
    'PSICOPEDAGOGO',
    'NEUROPSICÓLOGO',
    'FONOAUDIOLOGO',
    'TERAPEUTA_OCUPACIONAL',
    'PEDAGOGO',
    'MEDICO',
    'OUTRO'
);


--
-- Name: TipoResponsavel; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."TipoResponsavel" AS ENUM (
    'PAI',
    'MAE',
    'AVO_PATERNO',
    'AVO_MATERNA',
    'TUTOR',
    'OUTRO'
);


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Name: adiantamentos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.adiantamentos (
    id text NOT NULL,
    "usuarioId" text NOT NULL,
    valor numeric(10,2) NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "mesReferencia" text NOT NULL,
    status text DEFAULT 'PENDENTE'::text NOT NULL
);


--
-- Name: agendamentos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.agendamentos (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    "profissionalId" text NOT NULL,
    "salaId" text,
    data timestamp(3) without time zone NOT NULL,
    "dataFim" timestamp(3) without time zone NOT NULL,
    tipo public."TipoAtendimento" DEFAULT 'PRESENCIAL'::public."TipoAtendimento" NOT NULL,
    status public."StatusAgendamento" DEFAULT 'AGENDADO'::public."StatusAgendamento" NOT NULL,
    observacoes text,
    "linkOnline" text,
    "repetirSemanal" boolean DEFAULT false NOT NULL,
    "grupoRepeticao" text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: arquivos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.arquivos (
    id text NOT NULL,
    "pacienteId" text,
    nome text NOT NULL,
    "nomeOriginal" text NOT NULL,
    caminho text NOT NULL,
    tipo public."TipoArquivo" DEFAULT 'DOCUMENTO'::public."TipoArquivo" NOT NULL,
    "mimeType" text NOT NULL,
    tamanho integer NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: audit_logs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.audit_logs (
    id text NOT NULL,
    "usuarioId" text,
    acao text NOT NULL,
    recurso text NOT NULL,
    "recursoId" text,
    dados jsonb,
    ip text,
    "userAgent" text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: avaliacoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.avaliacoes (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    "profissionalId" text NOT NULL,
    "tipoId" text NOT NULL,
    data timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    respostas jsonb NOT NULL,
    conclusao text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: bloqueios_agenda; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.bloqueios_agenda (
    id text NOT NULL,
    "profissionalId" text NOT NULL,
    inicio timestamp(3) without time zone NOT NULL,
    fim timestamp(3) without time zone NOT NULL,
    motivo text,
    "tipoMotivo" text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: chatbot_passos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.chatbot_passos (
    id text NOT NULL,
    ordem integer NOT NULL,
    pergunta text NOT NULL,
    "campoChave" text NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: configuracoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.configuracoes (
    id text NOT NULL,
    chave text NOT NULL,
    valor jsonb NOT NULL,
    grupo text DEFAULT 'geral'::text NOT NULL
);


--
-- Name: consentimentos_lgpd; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.consentimentos_lgpd (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    tipo text NOT NULL,
    aceito boolean NOT NULL,
    ip text,
    versao text DEFAULT '1.0'::text NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: contatos_escolares; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contatos_escolares (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    escola text NOT NULL,
    professor text,
    coordenador text,
    telefone text,
    email text,
    observacoes text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: contratos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contratos (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    tipo text NOT NULL,
    titulo text NOT NULL,
    caminho text NOT NULL,
    assinado boolean DEFAULT false NOT NULL,
    "assinadoEm" timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "diaVencimento" integer DEFAULT 10,
    "gerouFinanceiro" boolean DEFAULT false NOT NULL,
    "qtdParcelas" integer DEFAULT 1,
    "valorMensal" numeric(10,2),
    "assinaturaUrl" text
);


--
-- Name: diagnosticos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.diagnosticos (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    cid text,
    descricao text NOT NULL,
    data timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    observacoes text
);


--
-- Name: evolucoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.evolucoes (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    area text NOT NULL,
    valor double precision NOT NULL,
    observacao text,
    data timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: exercicios_casa; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.exercicios_casa (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    titulo text NOT NULL,
    descricao text,
    tipo text NOT NULL,
    caminho text,
    url text,
    realizado boolean,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "observacaoResponsavel" text
);


--
-- Name: fechamentos_caixa; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.fechamentos_caixa (
    id text NOT NULL,
    "usuarioId" text NOT NULL,
    "abertoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "fechadoEm" timestamp(3) without time zone,
    "saldoInicial" numeric(10,2) DEFAULT 0.00 NOT NULL,
    "totalDinheiro" numeric(10,2) DEFAULT 0.00 NOT NULL,
    "totalPix" numeric(10,2) DEFAULT 0.00 NOT NULL,
    "totalCartao" numeric(10,2) DEFAULT 0.00 NOT NULL,
    "conferidoDinh" numeric(10,2) DEFAULT 0.00 NOT NULL,
    diferenca numeric(10,2) DEFAULT 0.00 NOT NULL,
    justificativa text,
    status text DEFAULT 'ABERTO'::text NOT NULL
);


--
-- Name: feriados; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.feriados (
    id text NOT NULL,
    data timestamp(3) without time zone NOT NULL,
    descricao text NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: frequencias; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.frequencias (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    "agendamentoId" text NOT NULL,
    status public."StatusAgendamento" NOT NULL,
    justificativa text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: historico_progresso; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.historico_progresso (
    id text NOT NULL,
    "metaId" text NOT NULL,
    progresso integer NOT NULL,
    nota text,
    data timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: lancamentos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lancamentos (
    id text NOT NULL,
    tipo public."TipoLancamento" NOT NULL,
    descricao text NOT NULL,
    valor numeric(10,2) NOT NULL,
    "formaPagamento" public."FormaPagamento",
    status public."StatusPagamento" DEFAULT 'PENDENTE'::public."StatusPagamento" NOT NULL,
    vencimento timestamp(3) without time zone,
    pagamento timestamp(3) without time zone,
    "pacienteId" text,
    referencia text,
    comprovante text,
    observacoes text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL,
    "contaCaixa" text DEFAULT 'Caixa Geral'::text NOT NULL,
    "contratoId" text,
    "colaboradorId" text
);


--
-- Name: laudos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.laudos (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    "modeloId" text NOT NULL,
    conteudo text NOT NULL,
    "caminhoPdf" text,
    revisado boolean DEFAULT false NOT NULL,
    publicado boolean DEFAULT false NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: lista_espera; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lista_espera (
    id text NOT NULL,
    nome text NOT NULL,
    telefone text NOT NULL,
    email text,
    especialidade text,
    observacoes text,
    notificado boolean DEFAULT false NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: materiais; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.materiais (
    id text NOT NULL,
    nome text NOT NULL,
    categoria text NOT NULL,
    quantidade integer DEFAULT 1 NOT NULL,
    descricao text,
    localizacao text,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: mensagem_fila; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.mensagem_fila (
    id text NOT NULL,
    destinatario text NOT NULL,
    mensagem text NOT NULL,
    status text NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    canal text DEFAULT 'WHATSAPP'::text NOT NULL
);


--
-- Name: mensagens_chat_interno; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.mensagens_chat_interno (
    id text NOT NULL,
    "remetenteId" text NOT NULL,
    "destinatarioId" text NOT NULL,
    conteudo text NOT NULL,
    lida boolean DEFAULT false NOT NULL,
    "lidaEm" timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: metas_terapeuticas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.metas_terapeuticas (
    id text NOT NULL,
    "planoId" text NOT NULL,
    objetivo text NOT NULL,
    descricao text,
    progresso integer DEFAULT 0 NOT NULL,
    status public."StatusMeta" DEFAULT 'NAO_INICIADO'::public."StatusMeta" NOT NULL,
    prazo timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: modelos_contrato; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.modelos_contrato (
    id text NOT NULL,
    titulo text NOT NULL,
    tipo text NOT NULL,
    descricao text NOT NULL,
    conteudo text NOT NULL,
    "arquivoUrl" text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: modelos_laudo; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.modelos_laudo (
    id text NOT NULL,
    nome text NOT NULL,
    tipo text NOT NULL,
    conteudo text NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: notificacoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.notificacoes (
    id text NOT NULL,
    "usuarioId" text NOT NULL,
    tipo public."TipoNotificacao" DEFAULT 'SISTEMA'::public."TipoNotificacao" NOT NULL,
    titulo text NOT NULL,
    mensagem text NOT NULL,
    lida boolean DEFAULT false NOT NULL,
    url text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: pacientes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pacientes (
    id text NOT NULL,
    nome text NOT NULL,
    foto text,
    sexo public."Sexo" DEFAULT 'NAO_INFORMADO'::public."Sexo" NOT NULL,
    "dataNascimento" timestamp(3) without time zone NOT NULL,
    cpf text,
    rg text,
    status public."StatusPaciente" DEFAULT 'ATIVO'::public."StatusPaciente" NOT NULL,
    cep text,
    logradouro text,
    numero text,
    complemento text,
    bairro text,
    cidade text,
    estado text,
    escola text,
    serie text,
    "turnoEscolar" text,
    "nomeProf" text,
    coordenador text,
    alergias text[],
    medicamentos text[],
    "observacoesMed" text,
    convenio text,
    "numeroConvenio" text,
    validade timestamp(3) without time zone,
    "medicosRef" jsonb,
    "primeiraConsulta" timestamp(3) without time zone,
    ativo boolean DEFAULT true NOT NULL,
    observacoes text,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL,
    "buscaVetor" tsvector,
    "modeloCobranca" text DEFAULT 'POR_CONSULTA'::text NOT NULL,
    "valorConsulta" numeric(10,2) DEFAULT 150.00
);


--
-- Name: planos_terapeuticos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.planos_terapeuticos (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    titulo text NOT NULL,
    descricao text,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: profissionais; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.profissionais (
    id text NOT NULL,
    "usuarioId" text NOT NULL,
    tipo public."TipoProfissional" NOT NULL,
    especialidade text,
    especialidades text[],
    registro text,
    "orgaoRegistro" text,
    bio text,
    formacao text,
    cor text DEFAULT '#7c3aed'::text NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL,
    telefone text,
    cep text,
    logradouro text,
    numero text,
    complemento text,
    bairro text,
    cidade text,
    uf text,
    "cpfCnpj" text,
    "tipoContrato" text DEFAULT 'CLT'::text,
    "cargaHoraria" text,
    "salarioBase" numeric(10,2),
    "comissaoPorcentagem" numeric(5,2),
    "chavePix" text,
    "horariosTrabalho" jsonb
);


--
-- Name: profissionais_salas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.profissionais_salas (
    "profissionalId" text NOT NULL,
    "salaId" text NOT NULL
);


--
-- Name: prontuarios; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.prontuarios (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    "profissionalId" text NOT NULL,
    "agendamentoId" text,
    data timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "queixaPrincipal" text,
    observacoes text,
    "objetivosSessao" text,
    "atividadesRealizadas" text,
    resultados text,
    comportamento text,
    "orientacoesPais" text,
    "proximaMeta" text,
    "dadosExtra" jsonb,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: refresh_tokens; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.refresh_tokens (
    id text NOT NULL,
    token text NOT NULL,
    "usuarioId" text,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "responsavelId" text
);


--
-- Name: registros_ponto; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.registros_ponto (
    id text NOT NULL,
    "usuarioId" text NOT NULL,
    data timestamp(3) without time zone NOT NULL,
    entrada timestamp(3) without time zone,
    saida timestamp(3) without time zone,
    status text DEFAULT 'NORMAL'::text NOT NULL,
    justificativa text,
    "entradaSol" timestamp(3) without time zone,
    "saidaSol" timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL,
    "fotoAuditoria" text,
    latitude double precision,
    longitude double precision
);


--
-- Name: relatorios_escolares; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.relatorios_escolares (
    id text NOT NULL,
    "contatoId" text NOT NULL,
    titulo text NOT NULL,
    caminho text NOT NULL,
    enviado boolean DEFAULT false NOT NULL,
    "enviadoEm" timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: responsaveis; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.responsaveis (
    id text NOT NULL,
    "pacienteId" text NOT NULL,
    nome text NOT NULL,
    cpf text,
    rg text,
    telefone text,
    whatsapp text,
    email text,
    "grauParent" public."TipoResponsavel" NOT NULL,
    profissao text,
    "isPrincipal" boolean DEFAULT false NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "senhaPortal" text,
    "ativoPortal" boolean DEFAULT false NOT NULL
);


--
-- Name: reunioes_escolares; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.reunioes_escolares (
    id text NOT NULL,
    "contatoId" text NOT NULL,
    data timestamp(3) without time zone NOT NULL,
    objetivo text,
    resumo text,
    participantes text[],
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: salas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.salas (
    id text NOT NULL,
    nome text NOT NULL,
    descricao text,
    capacidade integer DEFAULT 1 NOT NULL,
    status public."StatusSala" DEFAULT 'DISPONIVEL'::public."StatusSala" NOT NULL,
    cor text DEFAULT '#14b8a6'::text NOT NULL,
    ativa boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: salas_alocacoes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.salas_alocacoes (
    id text NOT NULL,
    "salaId" text NOT NULL,
    "profissionalId" text NOT NULL,
    "diasSemana" text[],
    "horarioInicio" text NOT NULL,
    "horarioFim" text NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: tipos_avaliacao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tipos_avaliacao (
    id text NOT NULL,
    nome text NOT NULL,
    descricao text,
    campos jsonb NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: triagem_leads; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.triagem_leads (
    id text NOT NULL,
    telefone text NOT NULL,
    "nomeCrianca" text,
    idade text,
    queixa text,
    periodo text,
    status text DEFAULT 'PENDENTE'::text NOT NULL,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL
);


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuarios (
    id text NOT NULL,
    email text NOT NULL,
    senha text NOT NULL,
    nome text NOT NULL,
    foto text,
    perfil public."PerfilUsuario" NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    "ultimoLogin" timestamp(3) without time zone,
    "criadoEm" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "atualizadoEm" timestamp(3) without time zone NOT NULL,
    "cargaHoraria" text,
    "chavePix" text,
    "cpfCnpj" text,
    "salarioBase" numeric(10,2),
    telefone text,
    "tipoContrato" text DEFAULT 'CLT'::text,
    "custoValeTransporte" numeric(10,2) DEFAULT 10.00,
    "horariosTrabalho" jsonb
);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: adiantamentos adiantamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.adiantamentos
    ADD CONSTRAINT adiantamentos_pkey PRIMARY KEY (id);


--
-- Name: agendamentos agendamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.agendamentos
    ADD CONSTRAINT agendamentos_pkey PRIMARY KEY (id);


--
-- Name: arquivos arquivos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.arquivos
    ADD CONSTRAINT arquivos_pkey PRIMARY KEY (id);


--
-- Name: audit_logs audit_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.audit_logs
    ADD CONSTRAINT audit_logs_pkey PRIMARY KEY (id);


--
-- Name: avaliacoes avaliacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.avaliacoes
    ADD CONSTRAINT avaliacoes_pkey PRIMARY KEY (id);


--
-- Name: bloqueios_agenda bloqueios_agenda_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bloqueios_agenda
    ADD CONSTRAINT bloqueios_agenda_pkey PRIMARY KEY (id);


--
-- Name: chatbot_passos chatbot_passos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chatbot_passos
    ADD CONSTRAINT chatbot_passos_pkey PRIMARY KEY (id);


--
-- Name: configuracoes configuracoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.configuracoes
    ADD CONSTRAINT configuracoes_pkey PRIMARY KEY (id);


--
-- Name: consentimentos_lgpd consentimentos_lgpd_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.consentimentos_lgpd
    ADD CONSTRAINT consentimentos_lgpd_pkey PRIMARY KEY (id);


--
-- Name: contatos_escolares contatos_escolares_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contatos_escolares
    ADD CONSTRAINT contatos_escolares_pkey PRIMARY KEY (id);


--
-- Name: contratos contratos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contratos
    ADD CONSTRAINT contratos_pkey PRIMARY KEY (id);


--
-- Name: diagnosticos diagnosticos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.diagnosticos
    ADD CONSTRAINT diagnosticos_pkey PRIMARY KEY (id);


--
-- Name: evolucoes evolucoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.evolucoes
    ADD CONSTRAINT evolucoes_pkey PRIMARY KEY (id);


--
-- Name: exercicios_casa exercicios_casa_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exercicios_casa
    ADD CONSTRAINT exercicios_casa_pkey PRIMARY KEY (id);


--
-- Name: fechamentos_caixa fechamentos_caixa_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.fechamentos_caixa
    ADD CONSTRAINT fechamentos_caixa_pkey PRIMARY KEY (id);


--
-- Name: feriados feriados_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.feriados
    ADD CONSTRAINT feriados_pkey PRIMARY KEY (id);


--
-- Name: frequencias frequencias_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.frequencias
    ADD CONSTRAINT frequencias_pkey PRIMARY KEY (id);


--
-- Name: historico_progresso historico_progresso_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.historico_progresso
    ADD CONSTRAINT historico_progresso_pkey PRIMARY KEY (id);


--
-- Name: lancamentos lancamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lancamentos
    ADD CONSTRAINT lancamentos_pkey PRIMARY KEY (id);


--
-- Name: laudos laudos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.laudos
    ADD CONSTRAINT laudos_pkey PRIMARY KEY (id);


--
-- Name: lista_espera lista_espera_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lista_espera
    ADD CONSTRAINT lista_espera_pkey PRIMARY KEY (id);


--
-- Name: materiais materiais_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.materiais
    ADD CONSTRAINT materiais_pkey PRIMARY KEY (id);


--
-- Name: mensagem_fila mensagem_fila_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mensagem_fila
    ADD CONSTRAINT mensagem_fila_pkey PRIMARY KEY (id);


--
-- Name: mensagens_chat_interno mensagens_chat_interno_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mensagens_chat_interno
    ADD CONSTRAINT mensagens_chat_interno_pkey PRIMARY KEY (id);


--
-- Name: metas_terapeuticas metas_terapeuticas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.metas_terapeuticas
    ADD CONSTRAINT metas_terapeuticas_pkey PRIMARY KEY (id);


--
-- Name: modelos_contrato modelos_contrato_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.modelos_contrato
    ADD CONSTRAINT modelos_contrato_pkey PRIMARY KEY (id);


--
-- Name: modelos_laudo modelos_laudo_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.modelos_laudo
    ADD CONSTRAINT modelos_laudo_pkey PRIMARY KEY (id);


--
-- Name: notificacoes notificacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notificacoes
    ADD CONSTRAINT notificacoes_pkey PRIMARY KEY (id);


--
-- Name: pacientes pacientes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pacientes
    ADD CONSTRAINT pacientes_pkey PRIMARY KEY (id);


--
-- Name: planos_terapeuticos planos_terapeuticos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.planos_terapeuticos
    ADD CONSTRAINT planos_terapeuticos_pkey PRIMARY KEY (id);


--
-- Name: profissionais profissionais_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profissionais
    ADD CONSTRAINT profissionais_pkey PRIMARY KEY (id);


--
-- Name: profissionais_salas profissionais_salas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profissionais_salas
    ADD CONSTRAINT profissionais_salas_pkey PRIMARY KEY ("profissionalId", "salaId");


--
-- Name: prontuarios prontuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prontuarios
    ADD CONSTRAINT prontuarios_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: registros_ponto registros_ponto_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.registros_ponto
    ADD CONSTRAINT registros_ponto_pkey PRIMARY KEY (id);


--
-- Name: relatorios_escolares relatorios_escolares_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.relatorios_escolares
    ADD CONSTRAINT relatorios_escolares_pkey PRIMARY KEY (id);


--
-- Name: responsaveis responsaveis_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.responsaveis
    ADD CONSTRAINT responsaveis_pkey PRIMARY KEY (id);


--
-- Name: reunioes_escolares reunioes_escolares_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reunioes_escolares
    ADD CONSTRAINT reunioes_escolares_pkey PRIMARY KEY (id);


--
-- Name: salas_alocacoes salas_alocacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas_alocacoes
    ADD CONSTRAINT salas_alocacoes_pkey PRIMARY KEY (id);


--
-- Name: salas salas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas
    ADD CONSTRAINT salas_pkey PRIMARY KEY (id);


--
-- Name: tipos_avaliacao tipos_avaliacao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tipos_avaliacao
    ADD CONSTRAINT tipos_avaliacao_pkey PRIMARY KEY (id);


--
-- Name: triagem_leads triagem_leads_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.triagem_leads
    ADD CONSTRAINT triagem_leads_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: agendamentos_data_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX agendamentos_data_idx ON public.agendamentos USING btree (data);


--
-- Name: agendamentos_pacienteId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "agendamentos_pacienteId_idx" ON public.agendamentos USING btree ("pacienteId");


--
-- Name: agendamentos_profissionalId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "agendamentos_profissionalId_idx" ON public.agendamentos USING btree ("profissionalId");


--
-- Name: audit_logs_criadoEm_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "audit_logs_criadoEm_idx" ON public.audit_logs USING btree ("criadoEm");


--
-- Name: audit_logs_recurso_recursoId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "audit_logs_recurso_recursoId_idx" ON public.audit_logs USING btree (recurso, "recursoId");


--
-- Name: audit_logs_usuarioId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "audit_logs_usuarioId_idx" ON public.audit_logs USING btree ("usuarioId");


--
-- Name: chatbot_passos_ordem_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX chatbot_passos_ordem_key ON public.chatbot_passos USING btree (ordem);


--
-- Name: configuracoes_chave_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX configuracoes_chave_key ON public.configuracoes USING btree (chave);


--
-- Name: consentimentos_lgpd_pacienteId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "consentimentos_lgpd_pacienteId_idx" ON public.consentimentos_lgpd USING btree ("pacienteId");


--
-- Name: evolucoes_pacienteId_area_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "evolucoes_pacienteId_area_idx" ON public.evolucoes USING btree ("pacienteId", area);


--
-- Name: feriados_data_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX feriados_data_key ON public.feriados USING btree (data);


--
-- Name: frequencias_agendamentoId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "frequencias_agendamentoId_key" ON public.frequencias USING btree ("agendamentoId");


--
-- Name: lancamentos_colaboradorId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "lancamentos_colaboradorId_idx" ON public.lancamentos USING btree ("colaboradorId");


--
-- Name: lancamentos_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lancamentos_status_idx ON public.lancamentos USING btree (status);


--
-- Name: lancamentos_tipo_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lancamentos_tipo_idx ON public.lancamentos USING btree (tipo);


--
-- Name: lancamentos_vencimento_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lancamentos_vencimento_idx ON public.lancamentos USING btree (vencimento);


--
-- Name: mensagens_chat_interno_destinatarioId_lida_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "mensagens_chat_interno_destinatarioId_lida_idx" ON public.mensagens_chat_interno USING btree ("destinatarioId", lida);


--
-- Name: mensagens_chat_interno_remetenteId_destinatarioId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "mensagens_chat_interno_remetenteId_destinatarioId_idx" ON public.mensagens_chat_interno USING btree ("remetenteId", "destinatarioId");


--
-- Name: notificacoes_usuarioId_lida_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "notificacoes_usuarioId_lida_idx" ON public.notificacoes USING btree ("usuarioId", lida);


--
-- Name: pacientes_cpf_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pacientes_cpf_idx ON public.pacientes USING btree (cpf);


--
-- Name: pacientes_cpf_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pacientes_cpf_key ON public.pacientes USING btree (cpf);


--
-- Name: pacientes_nome_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pacientes_nome_idx ON public.pacientes USING btree (nome);


--
-- Name: profissionais_usuarioId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "profissionais_usuarioId_key" ON public.profissionais USING btree ("usuarioId");


--
-- Name: prontuarios_agendamentoId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "prontuarios_agendamentoId_key" ON public.prontuarios USING btree ("agendamentoId");


--
-- Name: prontuarios_pacienteId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "prontuarios_pacienteId_idx" ON public.prontuarios USING btree ("pacienteId");


--
-- Name: prontuarios_profissionalId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "prontuarios_profissionalId_idx" ON public.prontuarios USING btree ("profissionalId");


--
-- Name: refresh_tokens_token_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX refresh_tokens_token_idx ON public.refresh_tokens USING btree (token);


--
-- Name: refresh_tokens_token_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX refresh_tokens_token_key ON public.refresh_tokens USING btree (token);


--
-- Name: registros_ponto_data_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX registros_ponto_data_idx ON public.registros_ponto USING btree (data);


--
-- Name: registros_ponto_usuarioId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "registros_ponto_usuarioId_idx" ON public.registros_ponto USING btree ("usuarioId");


--
-- Name: salas_alocacoes_profissionalId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "salas_alocacoes_profissionalId_idx" ON public.salas_alocacoes USING btree ("profissionalId");


--
-- Name: salas_alocacoes_salaId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "salas_alocacoes_salaId_idx" ON public.salas_alocacoes USING btree ("salaId");


--
-- Name: usuarios_email_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX usuarios_email_idx ON public.usuarios USING btree (email);


--
-- Name: usuarios_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX usuarios_email_key ON public.usuarios USING btree (email);


--
-- Name: adiantamentos adiantamentos_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.adiantamentos
    ADD CONSTRAINT "adiantamentos_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: agendamentos agendamentos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.agendamentos
    ADD CONSTRAINT "agendamentos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: agendamentos agendamentos_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.agendamentos
    ADD CONSTRAINT "agendamentos_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: agendamentos agendamentos_salaId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.agendamentos
    ADD CONSTRAINT "agendamentos_salaId_fkey" FOREIGN KEY ("salaId") REFERENCES public.salas(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: arquivos arquivos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.arquivos
    ADD CONSTRAINT "arquivos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: audit_logs audit_logs_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.audit_logs
    ADD CONSTRAINT "audit_logs_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: avaliacoes avaliacoes_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.avaliacoes
    ADD CONSTRAINT "avaliacoes_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: avaliacoes avaliacoes_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.avaliacoes
    ADD CONSTRAINT "avaliacoes_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: avaliacoes avaliacoes_tipoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.avaliacoes
    ADD CONSTRAINT "avaliacoes_tipoId_fkey" FOREIGN KEY ("tipoId") REFERENCES public.tipos_avaliacao(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: bloqueios_agenda bloqueios_agenda_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bloqueios_agenda
    ADD CONSTRAINT "bloqueios_agenda_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: contatos_escolares contatos_escolares_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contatos_escolares
    ADD CONSTRAINT "contatos_escolares_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: contratos contratos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contratos
    ADD CONSTRAINT "contratos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: diagnosticos diagnosticos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.diagnosticos
    ADD CONSTRAINT "diagnosticos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: evolucoes evolucoes_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.evolucoes
    ADD CONSTRAINT "evolucoes_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exercicios_casa exercicios_casa_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exercicios_casa
    ADD CONSTRAINT "exercicios_casa_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: fechamentos_caixa fechamentos_caixa_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.fechamentos_caixa
    ADD CONSTRAINT "fechamentos_caixa_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: frequencias frequencias_agendamentoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.frequencias
    ADD CONSTRAINT "frequencias_agendamentoId_fkey" FOREIGN KEY ("agendamentoId") REFERENCES public.agendamentos(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: frequencias frequencias_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.frequencias
    ADD CONSTRAINT "frequencias_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: historico_progresso historico_progresso_metaId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.historico_progresso
    ADD CONSTRAINT "historico_progresso_metaId_fkey" FOREIGN KEY ("metaId") REFERENCES public.metas_terapeuticas(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: lancamentos lancamentos_colaboradorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lancamentos
    ADD CONSTRAINT "lancamentos_colaboradorId_fkey" FOREIGN KEY ("colaboradorId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lancamentos lancamentos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lancamentos
    ADD CONSTRAINT "lancamentos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: laudos laudos_modeloId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.laudos
    ADD CONSTRAINT "laudos_modeloId_fkey" FOREIGN KEY ("modeloId") REFERENCES public.modelos_laudo(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: laudos laudos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.laudos
    ADD CONSTRAINT "laudos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: mensagens_chat_interno mensagens_chat_interno_destinatarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mensagens_chat_interno
    ADD CONSTRAINT "mensagens_chat_interno_destinatarioId_fkey" FOREIGN KEY ("destinatarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: mensagens_chat_interno mensagens_chat_interno_remetenteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mensagens_chat_interno
    ADD CONSTRAINT "mensagens_chat_interno_remetenteId_fkey" FOREIGN KEY ("remetenteId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: metas_terapeuticas metas_terapeuticas_planoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.metas_terapeuticas
    ADD CONSTRAINT "metas_terapeuticas_planoId_fkey" FOREIGN KEY ("planoId") REFERENCES public.planos_terapeuticos(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: notificacoes notificacoes_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notificacoes
    ADD CONSTRAINT "notificacoes_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: planos_terapeuticos planos_terapeuticos_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.planos_terapeuticos
    ADD CONSTRAINT "planos_terapeuticos_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: profissionais_salas profissionais_salas_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profissionais_salas
    ADD CONSTRAINT "profissionais_salas_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: profissionais_salas profissionais_salas_salaId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profissionais_salas
    ADD CONSTRAINT "profissionais_salas_salaId_fkey" FOREIGN KEY ("salaId") REFERENCES public.salas(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: profissionais profissionais_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profissionais
    ADD CONSTRAINT "profissionais_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prontuarios prontuarios_agendamentoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prontuarios
    ADD CONSTRAINT "prontuarios_agendamentoId_fkey" FOREIGN KEY ("agendamentoId") REFERENCES public.agendamentos(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: prontuarios prontuarios_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prontuarios
    ADD CONSTRAINT "prontuarios_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prontuarios prontuarios_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prontuarios
    ADD CONSTRAINT "prontuarios_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: refresh_tokens refresh_tokens_responsavelId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT "refresh_tokens_responsavelId_fkey" FOREIGN KEY ("responsavelId") REFERENCES public.responsaveis(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: refresh_tokens refresh_tokens_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT "refresh_tokens_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: registros_ponto registros_ponto_usuarioId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.registros_ponto
    ADD CONSTRAINT "registros_ponto_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES public.usuarios(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: relatorios_escolares relatorios_escolares_contatoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.relatorios_escolares
    ADD CONSTRAINT "relatorios_escolares_contatoId_fkey" FOREIGN KEY ("contatoId") REFERENCES public.contatos_escolares(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: responsaveis responsaveis_pacienteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.responsaveis
    ADD CONSTRAINT "responsaveis_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES public.pacientes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reunioes_escolares reunioes_escolares_contatoId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reunioes_escolares
    ADD CONSTRAINT "reunioes_escolares_contatoId_fkey" FOREIGN KEY ("contatoId") REFERENCES public.contatos_escolares(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: salas_alocacoes salas_alocacoes_profissionalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas_alocacoes
    ADD CONSTRAINT "salas_alocacoes_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES public.profissionais(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: salas_alocacoes salas_alocacoes_salaId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas_alocacoes
    ADD CONSTRAINT "salas_alocacoes_salaId_fkey" FOREIGN KEY ("salaId") REFERENCES public.salas(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict HAfibFhQ0TmcIbk82j8sb7Do7KWF9k5HTi0YSFbajXXBepkZefOmT2exQ81hJNQ



```
