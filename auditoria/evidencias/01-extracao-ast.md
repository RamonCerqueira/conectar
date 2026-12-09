# Extração estrutural TypeScript AST

Inventário automatizado, não substitui validação funcional. Corpos são código do projeto, sem conteúdo de banco.

```json
{
  "backend": [
    {
      "file": "apps/backend/src/health.controller.ts",
      "class": "HealthController",
      "method": "status",
      "line": 9,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/"
        }
      ],
      "parameters": [],
      "public": true,
      "calls": [],
      "body": "{\n    await this.prisma.$queryRaw`SELECT 1`;\n    return { status: 'ok', service: 'conectar-api' };\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "create",
      "line": 18,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/agenda"
        }
      ],
      "parameters": [
        {
          "name": "dto",
          "type": "CreateAgendamentoDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.create"
      ],
      "body": "{\n    return this.agendaService.create(dto);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "findAll",
      "line": 24,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/agenda"
        }
      ],
      "parameters": [
        {
          "name": "query",
          "type": "AgendaQueryDto",
          "decorators": [
            {
              "name": "Query",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.findAll"
      ],
      "body": "{\n    return this.agendaService.findAll(query);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "verificarDisponibilidade",
      "line": 30,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/agenda/disponibilidade"
        }
      ],
      "parameters": [
        {
          "name": "query",
          "type": "any",
          "decorators": [
            {
              "name": "Query",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.verificarDisponibilidade"
      ],
      "body": "{\n    return this.agendaService.verificarDisponibilidade(query);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "update",
      "line": 36,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/agenda/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "dto",
          "type": "UpdateAgendamentoDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.update"
      ],
      "body": "{\n    return this.agendaService.update(id, dto);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "updateStatus",
      "line": 45,
      "routes": [
        {
          "verb": "PATCH",
          "path": "/api/agenda/:id/status"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ status: string; justificativa?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.updateStatus"
      ],
      "body": "{\n    return this.agendaService.updateStatus(id, body.status, body.justificativa);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "checkinQrCode",
      "line": 54,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/agenda/checkin-qrcode"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ pacienteId: string; token: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.checkinQrCode"
      ],
      "body": "{\n    return this.agendaService.checkinQrCode(body.pacienteId, body.token);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "remove",
      "line": 62,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/agenda/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.cancelar"
      ],
      "body": "{\n    return this.agendaService.cancelar(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "getListaEspera",
      "line": 70,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/agenda/lista-espera"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.agendaService.getListaEspera"
      ],
      "body": "{\n    return this.agendaService.getListaEspera();\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "addListaEspera",
      "line": 76,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/agenda/lista-espera"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "CreateListaEsperaDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.addListaEspera"
      ],
      "body": "{\n    return this.agendaService.addListaEspera(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "findOne",
      "line": 82,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/agenda/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.findOne"
      ],
      "body": "{\n    return this.agendaService.findOne(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "concluirListaEspera",
      "line": 88,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/agenda/lista-espera/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.concluirListaEspera"
      ],
      "body": "{ return this.agendaService.concluirListaEspera(id); }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "getBloqueios",
      "line": 92,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/agenda/bloqueios/:profissionalId"
        }
      ],
      "parameters": [
        {
          "name": "profissionalId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "profissionalId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.getBloqueios"
      ],
      "body": "{\n    return this.agendaService.getBloqueios(profissionalId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "createBloqueio",
      "line": 98,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/agenda/bloqueios"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.createBloqueio"
      ],
      "body": "{\n    return this.agendaService.createBloqueio(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.controller.ts",
      "class": "AgendaController",
      "method": "removeBloqueio",
      "line": 104,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/agenda/bloqueios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.agendaService.removeBloqueio"
      ],
      "body": "{\n    return this.agendaService.removeBloqueio(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "create",
      "line": 17,
      "routes": [],
      "parameters": [
        {
          "name": "dto",
          "type": "CreateAgendamentoDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findFirst",
        "agendamentoFuturo.data.toLocaleDateString",
        "this.verificarConflito",
        "this.verificarConflitoProfissional",
        "this.criarRecorrente",
        "this.prisma.agendamento.create",
        "this.includeRelacoes",
        "this.gateway.emitNovoAgendamento"
      ],
      "body": "{\n    const { repetirSemanal, semanas, ...dados } = dto;\n\n    // Se já tiver uma marcação futura, não deixar marcar outra data anterior a ela\n    const agendamentoFuturo = await this.prisma.agendamento.findFirst({\n      where: {\n        pacienteId: dados.pacienteId,\n        data: { gt: new Date() },\n        status: { in: ['AGENDADO', 'CONFIRMADO'] },\n      },\n      orderBy: { data: 'asc' },\n    });\n\n    if (agendamentoFuturo) {\n      const novaData = new Date(dados.data);\n      if (novaData < agendamentoFuturo.data) {\n        throw new BadRequestException(\n          `Não é permitido agendar uma consulta em data anterior a uma marcação futura ativa (${agendamentoFuturo.data.toLocaleDateString('pt-BR')}). Solicite a desmarcação da consulta futura ao corpo administrativo.`\n        );\n      }\n    }\n\n    // Verificar conflito de sala\n    if (dados.salaId) {\n      await this.verificarConflito(dados.salaId, dados.data, dados.dataFim);\n    }\n\n    // Verificar conflito de profissional\n    await this.verificarConflitoProfissional(dados.profissionalId, dados.data, dados.dataFim);\n\n    // Criar agendamento único ou recorrente\n    if (repetirSemanal && semanas && semanas > 1) {\n      return this.criarRecorrente(dados, semanas);\n    }\n\n    const agendamento = await this.prisma.agendamento.create({\n      data: {\n        ...dados,\n        data: new Date(dados.data),\n        dataFim: new Date(dados.dataFim),\n      },\n      include: this.includeRelacoes(),\n    });\n\n    // Emitir via WebSocket\n    this.gateway.emitNovoAgendamento(agendamento);\n    return agendamento;\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "findAll",
      "line": 66,
      "routes": [],
      "parameters": [
        {
          "name": "query",
          "type": "AgendaQueryDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany",
        "this.includeRelacoes"
      ],
      "body": "{\n    const { inicio, fim, profissionalId, pacienteId, salaId, status } = query;\n\n    return this.prisma.agendamento.findMany({\n      where: {\n        ...(inicio && fim && {\n          data: {\n            gte: new Date(inicio),\n            lte: new Date(fim),\n          },\n        }),\n        ...(profissionalId && { profissionalId }),\n        ...(pacienteId && { pacienteId }),\n        ...(salaId && { salaId }),\n        ...(status && { status: status as StatusAgendamento }),\n      },\n      include: this.includeRelacoes(),\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "findOne",
      "line": 87,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findUnique",
        "this.includeRelacoes"
      ],
      "body": "{\n    const ag = await this.prisma.agendamento.findUnique({\n      where: { id },\n      include: this.includeRelacoes(),\n    });\n    if (!ag) throw new NotFoundException('Agendamento não encontrado');\n    return ag;\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "update",
      "line": 96,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dto",
          "type": "UpdateAgendamentoDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.verificarConflito",
        "this.verificarConflitoProfissional",
        "this.prisma.agendamento.update",
        "this.includeRelacoes",
        "this.gateway.emitAgendamentoAtualizado"
      ],
      "body": "{\n    await this.findOne(id);\n\n    // Verificar conflitos se mudou horário\n    if (dto.data && dto.dataFim) {\n      if (dto.salaId) await this.verificarConflito(dto.salaId, dto.data, dto.dataFim, id);\n      if (dto.profissionalId) {\n        await this.verificarConflitoProfissional(dto.profissionalId, dto.data, dto.dataFim, id);\n      }\n    }\n\n    const agendamento = await this.prisma.agendamento.update({\n      where: { id },\n      data: {\n        ...dto,\n        ...(dto.data && { data: new Date(dto.data) }),\n        ...(dto.dataFim && { dataFim: new Date(dto.dataFim) }),\n      },\n      include: this.includeRelacoes(),\n    });\n\n    this.gateway.emitAgendamentoAtualizado(agendamento);\n    return agendamento;\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "updateStatus",
      "line": 121,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "status",
          "type": "string",
          "decorators": []
        },
        {
          "name": "justificativa",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.agendamento.update",
        "this.includeRelacoes",
        "['PRESENTE', 'FALTOU', 'FALTA_JUSTIFICADA', 'CANCELADO', 'REPOSICAO'].includes",
        "this.prisma.frequencia.upsert",
        "this.prisma.paciente.findUnique",
        "Number",
        "this.prisma.lancamento.findFirst",
        "new Date(agendamento.data).toLocaleDateString",
        "this.prisma.lancamento.create",
        "this.prisma.sala.update",
        "this.gateway.emitSalaAtualizada",
        "['PRESENTE', 'CANCELADO', 'FALTOU'].includes",
        "this.prisma.sala.update",
        "this.gateway.emitSalaAtualizada",
        "this.gateway.emitAgendamentoAtualizado"
      ],
      "body": "{\n    await this.findOne(id);\n\n    const agendamento = await this.prisma.agendamento.update({\n      where: { id },\n      data: { status: status as StatusAgendamento },\n      include: this.includeRelacoes(),\n    });\n\n    // Registrar frequência automaticamente\n    if (['PRESENTE', 'FALTOU', 'FALTA_JUSTIFICADA', 'CANCELADO', 'REPOSICAO'].includes(status)) {\n      await this.prisma.frequencia.upsert({\n        where: { agendamentoId: id },\n        update: { status: status as StatusAgendamento, justificativa },\n        create: {\n          agendamentoId: id,\n          pacienteId: agendamento.pacienteId,\n          status: status as StatusAgendamento,\n          justificativa,\n        },\n      });\n    }\n\n    // Faturamento por Consulta Integrado\n    if (status === 'PRESENTE') {\n      const paciente = await this.prisma.paciente.findUnique({\n        where: { id: agendamento.pacienteId }\n      });\n\n      if (paciente && paciente.modeloCobranca === 'POR_CONSULTA') {\n        const valor = paciente.valorConsulta ? Number(paciente.valorConsulta) : 150;\n        \n        // Verifica duplicidade usando o ID do agendamento nas observações\n        const exists = await this.prisma.lancamento.findFirst({\n          where: {\n            pacienteId: agendamento.pacienteId,\n            observacoes: { contains: `Agendamento Ref: ${id}` }\n          }\n        });\n\n        if (!exists) {\n          const dateStr = new Date(agendamento.data).toLocaleDateString('pt-BR');\n          await this.prisma.lancamento.create({\n            data: {\n              tipo: 'RECEITA',\n              descricao: `[Consulta] Atendimento - ${paciente.nome}`,\n              valor,\n              status: 'PENDENTE',\n              vencimento: new Date(),\n              pacienteId: agendamento.pacienteId,\n              observacoes: `Consulta particular realizada em ${dateStr}. Agendamento Ref: ${id}`,\n              contaCaixa: 'Caixa Geral'\n            }\n          });\n        }\n      }\n    }\n\n    // Atualizar status da sala\n    if (status === 'EM_ATENDIMENTO' && agendamento.salaId) {\n      await this.prisma.sala.update({\n        where: { id: agendamento.salaId },\n        data: { status: 'OCUPADA' },\n      });\n      this.gateway.emitSalaAtualizada({ id: agendamento.salaId, status: 'OCUPADA' });\n    } else if (['PRESENTE', 'CANCELADO', 'FALTOU'].includes(status) && agendamento.salaId) {\n      await this.prisma.sala.update({\n        where: { id: agendamento.salaId },\n        data: { status: 'DISPONIVEL' },\n      });\n      this.gateway.emitSalaAtualizada({ id: agendamento.salaId, status: 'DISPONIVEL' });\n    }\n\n    this.gateway.emitAgendamentoAtualizado(agendamento);\n    return agendamento;\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "cancelar",
      "line": 198,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.updateStatus"
      ],
      "body": "{\n    return this.updateStatus(id, 'CANCELADO');\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "verificarDisponibilidade",
      "line": 202,
      "routes": [],
      "parameters": [
        {
          "name": "query",
          "type": "{ profissionalId: string; data: string; dataFim: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany"
      ],
      "body": "{\n    const conflitos = await this.prisma.agendamento.findMany({\n      where: {\n        profissionalId: query.profissionalId,\n        status: { notIn: ['CANCELADO', 'FALTOU'] },\n        data: { lt: new Date(query.dataFim) },\n        dataFim: { gt: new Date(query.data) },\n      },\n    });\n    return { disponivel: conflitos.length === 0, conflitos };\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "getListaEspera",
      "line": 215,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.listaEspera.findMany"
      ],
      "body": "{\n    return this.prisma.listaEspera.findMany({\n      where: { notificado: false },\n      orderBy: { criadoEm: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "concluirListaEspera",
      "line": 222,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.listaEspera.update"
      ],
      "body": "{\n    return this.prisma.listaEspera.update({ where: { id }, data: { notificado: true } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "addListaEspera",
      "line": 226,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.listaEspera.create"
      ],
      "body": "{\n    return this.prisma.listaEspera.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "getBloqueios",
      "line": 231,
      "routes": [],
      "parameters": [
        {
          "name": "profissionalId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.bloqueioAgenda.findMany"
      ],
      "body": "{\n    return this.prisma.bloqueioAgenda.findMany({\n      where: { profissionalId },\n      orderBy: { inicio: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "createBloqueio",
      "line": 238,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.bloqueioAgenda.create"
      ],
      "body": "{\n    return this.prisma.bloqueioAgenda.create({\n      data: {\n        ...data,\n        inicio: new Date(data.inicio),\n        fim: new Date(data.fim),\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "removeBloqueio",
      "line": 248,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.bloqueioAgenda.delete"
      ],
      "body": "{\n    await this.prisma.bloqueioAgenda.delete({ where: { id } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "verificarConflito",
      "line": 253,
      "routes": [],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dataFim",
          "type": "string",
          "decorators": []
        },
        {
          "name": "excludeId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findFirst"
      ],
      "body": "{\n    const conflito = await this.prisma.agendamento.findFirst({\n      where: {\n        salaId,\n        status: { notIn: ['CANCELADO', 'FALTOU'] },\n        data: { lt: new Date(dataFim) },\n        dataFim: { gt: new Date(data) },\n        ...(excludeId && { id: { not: excludeId } }),\n      },\n    });\n    if (conflito) throw new BadRequestException('Sala já ocupada neste horário');\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "verificarConflitoProfissional",
      "line": 266,
      "routes": [],
      "parameters": [
        {
          "name": "profissionalId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dataFim",
          "type": "string",
          "decorators": []
        },
        {
          "name": "excludeId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findFirst"
      ],
      "body": "{\n    const conflito = await this.prisma.agendamento.findFirst({\n      where: {\n        profissionalId,\n        status: { notIn: ['CANCELADO', 'FALTOU'] },\n        data: { lt: new Date(dataFim) },\n        dataFim: { gt: new Date(data) },\n        ...(excludeId && { id: { not: excludeId } }),\n      },\n    });\n    if (conflito) throw new BadRequestException('Profissional já possui atendimento neste horário');\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "criarRecorrente",
      "line": 281,
      "routes": [],
      "parameters": [
        {
          "name": "dados",
          "type": "any",
          "decorators": []
        },
        {
          "name": "semanas",
          "type": "number",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "crypto.randomUUID",
        "agendamentos.push",
        "this.prisma.agendamento.create",
        "addWeeks",
        "addWeeks",
        "this.gateway.emitNovoAgendamento"
      ],
      "body": "{\n    const grupoRepeticao = crypto.randomUUID();\n    const agendamentos: any[] = [];\n\n    for (let i = 0; i < semanas; i++) {\n      const dataBase = new Date(dados.data);\n      const dataFimBase = new Date(dados.dataFim);\n\n      agendamentos.push(\n        await this.prisma.agendamento.create({\n          data: {\n            ...dados,\n            data: addWeeks(dataBase, i),\n            dataFim: addWeeks(dataFimBase, i),\n            repetirSemanal: true,\n            grupoRepeticao,\n          },\n        }),\n      );\n    }\n\n    this.gateway.emitNovoAgendamento({ grupo: grupoRepeticao, quantidade: semanas });\n    return agendamentos;\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "checkinQrCode",
      "line": 306,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "token",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "todayStart.setHours",
        "todayEnd.setHours",
        "this.prisma.agendamento.findFirst",
        "this.updateStatus"
      ],
      "body": "{\n    if (token !== 'totem-checkin-hoje') {\n      throw new BadRequestException('Token de check-in inválido ou expirado.');\n    }\n\n    const todayStart = new Date();\n    todayStart.setHours(0, 0, 0, 0);\n\n    const todayEnd = new Date();\n    todayEnd.setHours(23, 59, 59, 999);\n\n    const agendamento = await this.prisma.agendamento.findFirst({\n      where: {\n        pacienteId,\n        data: {\n          gte: todayStart,\n          lte: todayEnd,\n        },\n        status: { in: ['AGENDADO', 'CONFIRMADO'] },\n      },\n      orderBy: { data: 'asc' },\n    });\n\n    if (!agendamento) {\n      throw new BadRequestException('Nenhum agendamento ativo encontrado para hoje. Fale com a recepção.');\n    }\n\n    return this.updateStatus(agendamento.id, 'PRESENTE');\n  }"
    },
    {
      "file": "apps/backend/src/modules/agenda/agenda.service.ts",
      "class": "AgendaService",
      "method": "includeRelacoes",
      "line": 336,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [],
      "body": "{\n    return {\n      paciente: { select: { id: true, nome: true, foto: true } },\n      profissional: {\n        include: {\n          usuario: { select: { id: true, nome: true, foto: true } },\n        },\n      },\n      sala: { select: { id: true, nome: true, cor: true } },\n      frequencia: true,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.controller.ts",
      "class": "ArquivosController",
      "method": "findAll",
      "line": 30,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/arquivos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.arquivosService.findAll"
      ],
      "body": "{\n    return this.arquivosService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.controller.ts",
      "class": "ArquivosController",
      "method": "findByPaciente",
      "line": 35,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/arquivos/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.arquivosService.findByPaciente"
      ],
      "body": "{\n    return this.arquivosService.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.controller.ts",
      "class": "ArquivosController",
      "method": "uploadFile",
      "line": 40,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/arquivos/upload"
        }
      ],
      "parameters": [
        {
          "name": "file",
          "type": "Express.Multer.File",
          "decorators": []
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.arquivosService.create"
      ],
      "body": "{\n    if (!file) {\n      throw new BadRequestException('Nenhum arquivo enviado.');\n    }\n\n    return this.arquivosService.create({\n      pacienteId: body.pacienteId || null,\n      nome: body.nome || file.originalname,\n      nomeOriginal: file.originalname,\n      caminho: `/storage/uploads/${file.filename}`,\n      tipo: body.tipo || 'DOCUMENTO',\n      mimeType: file.mimetype,\n      tamanho: file.size,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.controller.ts",
      "class": "ArquivosController",
      "method": "delete",
      "line": 75,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/arquivos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.arquivosService.delete"
      ],
      "body": "{\n    return this.arquivosService.delete(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.service.ts",
      "class": "ArquivosService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.arquivo.findMany"
      ],
      "body": "{\n    return this.prisma.arquivo.findMany({\n      include: {\n        paciente: { select: { id: true, nome: true, cpf: true } },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.service.ts",
      "class": "ArquivosService",
      "method": "findByPaciente",
      "line": 17,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.arquivo.findMany"
      ],
      "body": "{\n    return this.prisma.arquivo.findMany({\n      where: { pacienteId },\n      include: {\n        paciente: { select: { id: true, nome: true } },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.service.ts",
      "class": "ArquivosService",
      "method": "create",
      "line": 27,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.arquivo.create"
      ],
      "body": "{\n    return this.prisma.arquivo.create({\n      data,\n      include: {\n        paciente: { select: { id: true, nome: true } },\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/arquivos.service.ts",
      "class": "ArquivosService",
      "method": "delete",
      "line": 36,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.arquivo.delete"
      ],
      "body": "{\n    return this.prisma.arquivo.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/arquivos/private-storage.controller.ts",
      "class": "PrivateStorageController",
      "method": "download",
      "line": 10,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/arquivos/download"
        }
      ],
      "parameters": [
        {
          "name": "path",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "path"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "path.startsWith",
        "path.includes",
        "path.includes",
        "realpath",
        "resolve",
        "process.cwd",
        "realpath",
        "resolve",
        "path.slice",
        "file.startsWith",
        "(await stat(file)).isFile",
        "stat",
        "Promise.all",
        "this.prisma.arquivo.findFirst",
        "this.prisma.contrato.findFirst",
        "this.prisma.laudo.findFirst",
        "this.prisma.exercicioCasa.findFirst",
        "this.prisma.lancamento.findFirst",
        "this.prisma.responsavel.findUnique",
        "financial.includes",
        "clinical.includes",
        "res.setHeader",
        "res.setHeader",
        "res.download",
        "file.split(sep).pop",
        "file.split"
      ],
      "body": "{\n  if (!path || !path.startsWith('/storage/') || path.includes('\\\\') || path.includes('\\0')) throw new NotFoundException();\n  let root: string, file: string;\n  try { root = await realpath(resolve(process.cwd(), process.env.STORAGE_PATH || './storage')); file = await realpath(resolve(root, path.slice('/storage/'.length))); } catch { throw new NotFoundException('Arquivo não encontrado.'); }\n  if (!file.startsWith(root+sep) || !(await stat(file)).isFile()) throw new NotFoundException();\n  const [arquivo,contrato,laudo,exercicio,lancamento] = await Promise.all([\n   this.prisma.arquivo.findFirst({where:{caminho:path}}), this.prisma.contrato.findFirst({where:{caminho:path}}),\n   this.prisma.laudo.findFirst({where:{caminhoPdf:path}}), this.prisma.exercicioCasa.findFirst({where:{url:{endsWith:path}}}),\n   this.prisma.lancamento.findFirst({where:{comprovante:path}}),\n  ]);\n  if (!arquivo && !contrato && !laudo && !exercicio && !lancamento) throw new NotFoundException();\n  if (user.perfil === 'PAIS') {\n   const parent=await this.prisma.responsavel.findUnique({where:{id:user.id},select:{pacienteId:true,ativoPortal:true}});\n   const allowed = parent?.ativoPortal && ((arquivo?.pacienteId===parent.pacienteId) || (contrato?.pacienteId===parent.pacienteId) || (laudo?.publicado && laudo.pacienteId===parent.pacienteId) || (exercicio?.pacienteId===parent.pacienteId) || (lancamento?.tipo==='RECEITA' && lancamento.pacienteId===parent.pacienteId));\n   if (!allowed) throw new ForbiddenException('Este documento não pertence à sua família.');\n  } else {\n   const clinical=['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO','PSICOLOGO','PSICOPEDAGOGO','NEUROPSICÓLOGO','FONOAUDIOLOGO','TERAPEUTA_OCUPACIONAL','PEDAGOGO','SUPERVISOR'];\n   const financial=['ADMINISTRADOR','DIRETOR','FINANCEIRO'];\n   if (!(lancamento ? financial.includes(user.perfil) || lancamento.colaboradorId===user.id : clinical.includes(user.perfil))) throw new ForbiddenException();\n  }\n  res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Content-Type-Options','nosniff');\n  return res.download(file, arquivo?.nomeOriginal || file.split(sep).pop() || 'documento');\n }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.controller.ts",
      "class": "AuditController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/audit"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.auditService.findAll"
      ],
      "body": "{\n    return this.auditService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.controller.ts",
      "class": "AuditController",
      "method": "findByUsuario",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/audit/usuario/:usuarioId"
        }
      ],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "usuarioId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.auditService.findByUsuario"
      ],
      "body": "{\n    return this.auditService.findByUsuario(usuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.controller.ts",
      "class": "AuditController",
      "method": "create",
      "line": 21,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/audit"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.auditService.create"
      ],
      "body": "{\n    return this.auditService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.service.ts",
      "class": "AuditService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.auditLog.findMany"
      ],
      "body": "{\n    return this.prisma.auditLog.findMany({\n      orderBy: { criadoEm: 'desc' },\n      include: { usuario: { select: { id: true, nome: true, email: true, foto: true } } },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.service.ts",
      "class": "AuditService",
      "method": "findByUsuario",
      "line": 15,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.auditLog.findMany"
      ],
      "body": "{\n    return this.prisma.auditLog.findMany({\n      where: { usuarioId },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/audit/audit.service.ts",
      "class": "AuditService",
      "method": "create",
      "line": 22,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.auditLog.create"
      ],
      "body": "{\n    return this.prisma.auditLog.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.controller.ts",
      "class": "AuthController",
      "method": "login",
      "line": 25,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/auth/login"
        }
      ],
      "parameters": [
        {
          "name": "dto",
          "type": "LoginDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": true,
      "calls": [
        "this.authService.login",
        "res.cookie"
      ],
      "body": "{\n    const { accessToken, refreshToken, usuario } =\n      await this.authService.login(dto);\n\n    // Refresh Token em cookie HttpOnly (não acessível via JS)\n    const isProd = process.env.NODE_ENV === 'production';\n    res.cookie('refreshToken', refreshToken, {\n      httpOnly: true,\n      secure: isProd,\n      sameSite: isProd ? 'none' : 'lax',\n      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias\n      path: '/api/auth',\n    });\n\n    return { accessToken, usuario };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.controller.ts",
      "class": "AuthController",
      "method": "loginResponsavel",
      "line": 49,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/auth/login-responsavel"
        }
      ],
      "parameters": [
        {
          "name": "dto",
          "type": "LoginDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": true,
      "calls": [
        "this.authService.loginResponsavel",
        "res.cookie"
      ],
      "body": "{\n    const { accessToken, refreshToken, responsavel } =\n      await this.authService.loginResponsavel(dto);\n\n    const isProd = process.env.NODE_ENV === 'production';\n    res.cookie('refreshToken', refreshToken, {\n      httpOnly: true,\n      secure: isProd,\n      sameSite: isProd ? 'none' : 'lax',\n      maxAge: 7 * 24 * 60 * 60 * 1000,\n      path: '/api/auth',\n    });\n\n    return { accessToken, responsavel };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.controller.ts",
      "class": "AuthController",
      "method": "refresh",
      "line": 72,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/auth/refresh"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "Request",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": true,
      "calls": [
        "this.authService.refreshTokens",
        "res.cookie"
      ],
      "body": "{\n    const token = req.cookies?.refreshToken;\n    const { accessToken, refreshToken } =\n      await this.authService.refreshTokens(token);\n\n    const isProd = process.env.NODE_ENV === 'production';\n    res.cookie('refreshToken', refreshToken, {\n      httpOnly: true,\n      secure: isProd,\n      sameSite: isProd ? 'none' : 'lax',\n      maxAge: 7 * 24 * 60 * 60 * 1000,\n      path: '/api/auth',\n    });\n\n    return { accessToken };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.controller.ts",
      "class": "AuthController",
      "method": "logout",
      "line": 96,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/auth/logout"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "Request",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.authService.logout",
        "res.clearCookie"
      ],
      "body": "{\n    const token = req.cookies?.refreshToken;\n    await this.authService.logout(token, user.id);\n\n    const isProd = process.env.NODE_ENV === 'production';\n    res.clearCookie('refreshToken', {\n      path: '/api/auth',\n      secure: isProd,\n      sameSite: isProd ? 'none' : 'lax',\n      httpOnly: true,\n    });\n    return { message: 'Logout realizado com sucesso' };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.controller.ts",
      "class": "AuthController",
      "method": "me",
      "line": 118,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/auth/me"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.authService.getProfile"
      ],
      "body": "{\n    return this.authService.getProfile(user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "login",
      "line": 21,
      "routes": [],
      "parameters": [
        {
          "name": "dto",
          "type": "LoginDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique",
        "bcrypt.compare",
        "this.prisma.usuario.update",
        "this.generateTokens"
      ],
      "body": "{\n    const usuario = await this.prisma.usuario.findUnique({\n      where: { email: dto.email },\n      include: { profissional: true },\n    });\n\n    if (!usuario || !usuario.ativo) {\n      throw new UnauthorizedException('Credenciais inválidas');\n    }\n\n    const senhaValida = await bcrypt.compare(dto.password, usuario.senha);\n    if (!senhaValida) {\n      throw new UnauthorizedException('Credenciais inválidas');\n    }\n\n    // Atualiza último login\n    await this.prisma.usuario.update({\n      where: { id: usuario.id },\n      data: { ultimoLogin: new Date() },\n    });\n\n    const tokens = await this.generateTokens(usuario.id, usuario.email, usuario.perfil);\n\n    return {\n      ...tokens,\n      usuario: {\n        id: usuario.id,\n        nome: usuario.nome,\n        email: usuario.email,\n        perfil: usuario.perfil,\n        foto: usuario.foto,\n        profissionalId: usuario.profissional?.id,\n      },\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "loginResponsavel",
      "line": 57,
      "routes": [],
      "parameters": [
        {
          "name": "dto",
          "type": "LoginDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.responsavel.findFirst",
        "bcrypt.compare",
        "this.generateTokens"
      ],
      "body": "{\n    const responsavel = await this.prisma.responsavel.findFirst({\n      where: { email: dto.email, ativoPortal: true },\n      include: { paciente: true },\n    });\n\n    if (!responsavel || !responsavel.senhaPortal) {\n      throw new UnauthorizedException('Credenciais de portal inválidas');\n    }\n\n    const senhaValida = await bcrypt.compare(dto.password, responsavel.senhaPortal);\n    if (!senhaValida) {\n      throw new UnauthorizedException('Credenciais de portal inválidas');\n    }\n\n    const tokens = await this.generateTokens(responsavel.id, responsavel.email!, 'PAIS');\n\n    return {\n      ...tokens,\n      responsavel: {\n        id: responsavel.id,\n        nome: responsavel.nome,\n        email: responsavel.email,\n        perfil: 'PAIS',\n        pacienteId: responsavel.pacienteId,\n        pacienteNome: responsavel.paciente.nome,\n      },\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "refreshTokens",
      "line": 87,
      "routes": [],
      "parameters": [
        {
          "name": "token",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.refreshToken.findUnique",
        "this.prisma.refreshToken.delete",
        "this.generateTokens",
        "this.generateTokens"
      ],
      "body": "{\n    if (!token) {\n      throw new UnauthorizedException('Refresh token não encontrado');\n    }\n\n    const storedToken = await this.prisma.refreshToken.findUnique({\n      where: { token },\n      include: { usuario: true, responsavel: true },\n    });\n\n    if (!storedToken || storedToken.expiresAt < new Date()) {\n      throw new UnauthorizedException('Token expirado ou inválido');\n    }\n\n    // Rotação de refresh token (invalida o antigo)\n    await this.prisma.refreshToken.delete({ where: { token } });\n\n    if (storedToken.usuario) {\n      return this.generateTokens(\n        storedToken.usuario.id,\n        storedToken.usuario.email,\n        storedToken.usuario.perfil as any,\n      );\n    } else if (storedToken.responsavel) {\n      return this.generateTokens(\n        storedToken.responsavel.id,\n        storedToken.responsavel.email!,\n        'PAIS',\n      );\n    } else {\n      throw new UnauthorizedException('Token inválido');\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "logout",
      "line": 121,
      "routes": [],
      "parameters": [
        {
          "name": "token",
          "type": "string",
          "decorators": []
        },
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.refreshToken\n        .delete({ where: { token } })\n        .catch",
        "this.prisma.refreshToken\n        .delete",
        "this.prisma.usuario.findUnique",
        "this.prisma.auditLog.create"
      ],
      "body": "{\n    if (token) {\n      await this.prisma.refreshToken\n        .delete({ where: { token } })\n        .catch(() => {}); // Ignora se já foi deletado\n    }\n\n    // Log de auditoria - evita quebrar se for responsável\n    const usuarioExists = await this.prisma.usuario.findUnique({\n      where: { id: usuarioId },\n      select: { id: true },\n    });\n\n    await this.prisma.auditLog.create({\n      data: {\n        usuarioId: usuarioExists ? usuarioId : null,\n        acao: 'LOGOUT',\n        recurso: 'auth',\n        dados: !usuarioExists ? { responsavelId: usuarioId } : undefined,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "getProfile",
      "line": 144,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique"
      ],
      "body": "{\n    const usuario = await this.prisma.usuario.findUnique({\n      where: { id: usuarioId },\n      include: {\n        profissional: {\n          include: { salas: { include: { sala: true } } },\n        },\n      },\n    });\n\n    if (!usuario) throw new NotFoundException('Usuário não encontrado');\n\n    const { senha, ...result } = usuario;\n    return result;\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/auth.service.ts",
      "class": "AuthService",
      "method": "generateTokens",
      "line": 160,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "email",
          "type": "string",
          "decorators": []
        },
        {
          "name": "perfil",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "Promise.all",
        "this.jwtService.signAsync",
        "this.config.get",
        "this.config.get",
        "uuidv4",
        "expiresAt.setDate",
        "expiresAt.getDate",
        "this.prisma.refreshToken.create"
      ],
      "body": "{\n    const payload = { sub: usuarioId, email, perfil };\n\n    const [accessToken, refreshTokenRaw] = await Promise.all([\n      this.jwtService.signAsync(payload, {\n        secret: this.config.get('JWT_SECRET'),\n        expiresIn: this.config.get('JWT_EXPIRES_IN', '15m'),\n      }),\n      uuidv4(),\n    ]);\n\n    // Salva refresh token no banco\n    const expiresAt = new Date();\n    expiresAt.setDate(expiresAt.getDate() + 7);\n\n    const isResponsavel = perfil === 'PAIS';\n\n    await this.prisma.refreshToken.create({\n      data: {\n        token: refreshTokenRaw,\n        usuarioId: isResponsavel ? null : usuarioId,\n        responsavelId: isResponsavel ? usuarioId : null,\n        expiresAt,\n      },\n    });\n\n    return { accessToken, refreshToken: refreshTokenRaw };\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/guards/jwt-auth.guard.ts",
      "class": "JwtAuthGuard",
      "method": "canActivate",
      "line": 13,
      "routes": [],
      "parameters": [
        {
          "name": "context",
          "type": "ExecutionContext",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.reflector.getAllAndOverride",
        "context.getHandler",
        "context.getClass",
        "super.canActivate",
        "context.switchToHttp().getRequest",
        "context.switchToHttp",
        "(req.path as string).replace(/^\\/api/, '').replace",
        "(req.path as string).replace",
        "path.startsWith",
        "['ADMINISTRADOR','DIRETOR','FINANCEIRO'].includes",
        "/^\\/financeiro\\/[^/]+\\/holerite$/.test",
        "path.startsWith",
        "['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO'].includes",
        "path.startsWith",
        "['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO','PSICOLOGO','PSICOPEDAGOGO','NEUROPSICÓLOGO','FONOAUDIOLOGO','TERAPEUTA_OCUPACIONAL','PEDAGOGO','SUPERVISOR'].includes",
        "path.startsWith",
        "['ADMINISTRADOR', 'DIRETOR'].includes",
        "Object.keys(req.body || {}).every",
        "Object.keys",
        "['nome', 'foto'].includes",
        "Boolean",
        "this.prisma.responsavel.findUnique",
        "(req.path as string).replace(/^\\/api/, '').replace",
        "(req.path as string).replace",
        "/^\\/financeiro\\/[^/]+\\/(pix|recibo)$/.test",
        "path.match",
        "path.match",
        "path.match",
        "Object.keys",
        "this.prisma.agendamento.findUnique",
        "['AGENDADO', 'CONFIRMADO'].includes",
        "path.match",
        "this.prisma.exercicioCasa.findUnique",
        "Object.keys(req.body || {}).every",
        "Object.keys",
        "['realizado', 'observacaoResponsavel'].includes"
      ],
      "body": "{\n    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [\n      context.getHandler(),\n      context.getClass(),\n    ]);\n\n    if (isPublic) return true;\n    const allowed = await super.canActivate(context);\n    const req = context.switchToHttp().getRequest();\n    if (req.user?.perfil !== 'PAIS') {\n      const path = (req.path as string).replace(/^\\/api/, '').replace(/\\/$/, '');\n      if (path.startsWith('/financeiro') && !['ADMINISTRADOR','DIRETOR','FINANCEIRO'].includes(req.user.perfil)) {\n        if (req.method === 'GET' && (path === '/financeiro/meus-contracheques' || /^\\/financeiro\\/[^/]+\\/holerite$/.test(path))) return true;\n        throw new ForbiddenException('Acesso financeiro restrito.');\n      }\n      if (path.startsWith('/comunicacao') && !['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO'].includes(req.user.perfil)) throw new ForbiddenException();\n      if (path.startsWith('/arquivos') && path !== '/arquivos/download' && !['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO','PSICOLOGO','PSICOPEDAGOGO','NEUROPSICÓLOGO','FONOAUDIOLOGO','TERAPEUTA_OCUPACIONAL','PEDAGOGO','SUPERVISOR'].includes(req.user.perfil)) throw new ForbiddenException();\n      if (path === '/usuarios' && req.method === 'GET' && req.user.perfil === 'FINANCEIRO') return true;\n      if (path.startsWith('/usuarios') && !['ADMINISTRADOR', 'DIRETOR'].includes(req.user.perfil)) {\n        const own = path === `/usuarios/${req.user.id}`;\n        const ownPassword = path === `/usuarios/${req.user.id}/senha`;\n        if (own && req.method === 'GET') return true;\n        if (own && req.method === 'PUT' && Object.keys(req.body || {}).every(key => ['nome', 'foto'].includes(key))) return true;\n        if (ownPassword && req.method === 'PUT') return true;\n        throw new ForbiddenException('Somente a administração pode gerenciar outras contas.');\n      }\n      return Boolean(allowed);\n    }\n    const parent = await this.prisma.responsavel.findUnique({ where: { id: req.user.id }, select: { pacienteId: true, ativoPortal: true } });\n    if (!parent?.ativoPortal) throw new ForbiddenException('Acesso ao portal desativado.');\n    const path = (req.path as string).replace(/^\\/api/, '').replace(/\\/$/, '');\n    if (path === '/auth/logout') return true;\n    if (req.method === 'GET') {\n      if (path === '/profissionais' || path === '/arquivos/download') return true;\n      if (/^\\/financeiro\\/[^/]+\\/(pix|recibo)$/.test(path)) return true;\n      const patientRoute = path.match(/^\\/pacientes\\/([^/]+)(?:\\/(agendamentos|financeiro|evolucao))?$/);\n      const clinicalRoute = path.match(/^\\/(prontuarios|exercicios|arquivos|plano-terapeutico)\\/paciente\\/([^/]+)$/);\n      const requested = patientRoute?.[1] || clinicalRoute?.[2];\n      if (requested === parent.pacienteId) return true;\n    }\n    if (req.method === 'POST' && path === '/agenda' && req.body?.pacienteId === parent.pacienteId) return true;\n    const confirmation = path.match(/^\\/agenda\\/([^/]+)\\/status$/);\n    if (req.method === 'PATCH' && confirmation && req.body?.status === 'CONFIRMADO' && Object.keys(req.body).length === 1) {\n      const item = await this.prisma.agendamento.findUnique({ where: { id: confirmation[1] }, select: { pacienteId: true, status: true } });\n      if (item?.pacienteId === parent.pacienteId && ['AGENDADO', 'CONFIRMADO'].includes(item.status)) return true;\n    }\n    const exercise = path.match(/^\\/exercicios\\/([^/]+)$/);\n    if (req.method === 'PUT' && exercise) {\n      const item = await this.prisma.exercicioCasa.findUnique({ where: { id: exercise[1] }, select: { pacienteId: true } });\n      if (item?.pacienteId === parent.pacienteId && Object.keys(req.body || {}).every(key => ['realizado', 'observacaoResponsavel'].includes(key)) && typeof req.body.realizado === 'boolean' && (req.body.observacaoResponsavel === undefined || typeof req.body.observacaoResponsavel === 'string')) return true;\n    }\n    throw new ForbiddenException('Este acesso é restrito aos dados da sua criança.');\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/guards/jwt-auth.guard.ts",
      "class": "JwtAuthGuard",
      "method": "handleRequest",
      "line": 67,
      "routes": [],
      "parameters": [
        {
          "name": "err",
          "type": "any",
          "decorators": []
        },
        {
          "name": "user",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [],
      "body": "{\n    if (err || !user) {\n      throw err || new UnauthorizedException('Acesso não autorizado');\n    }\n    return user;\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/guards/perfis.guard.ts",
      "class": "PerfisGuard",
      "method": "canActivate",
      "line": 10,
      "routes": [],
      "parameters": [
        {
          "name": "context",
          "type": "ExecutionContext",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.reflector.getAllAndOverride",
        "context.getHandler",
        "context.getClass",
        "context.switchToHttp().getRequest",
        "context.switchToHttp",
        "perfisRequeridos.includes"
      ],
      "body": "{\n    const perfisRequeridos = this.reflector.getAllAndOverride<PerfilUsuario[]>(PERFIS_KEY, [\n      context.getHandler(),\n      context.getClass(),\n    ]);\n\n    if (!perfisRequeridos || perfisRequeridos.length === 0) {\n      return true;\n    }\n\n    const { user } = context.switchToHttp().getRequest();\n    if (!user) {\n      throw new ForbiddenException('Acesso negado: Usuário não autenticado');\n    }\n\n    const temPerfil = perfisRequeridos.includes(user.perfil);\n    if (!temPerfil) {\n      throw new ForbiddenException('Acesso negado: Perfil insuficiente para esta operação');\n    }\n\n    return true;\n  }"
    },
    {
      "file": "apps/backend/src/modules/auth/strategies/jwt.strategy.ts",
      "class": "JwtStrategy",
      "method": "validate",
      "line": 17,
      "routes": [],
      "parameters": [
        {
          "name": "payload",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.responsavel.findUnique",
        "this.prisma.usuario.findUnique"
      ],
      "body": "{\n    if (payload.perfil === 'PAIS') {\n      const parent = await this.prisma.responsavel.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, nome: true, ativoPortal: true } });\n      if (!parent?.ativoPortal) throw new UnauthorizedException('Acesso ao portal desativado.');\n      return { id: parent.id, email: parent.email, nome: parent.nome, perfil: 'PAIS' };\n    }\n    const user = await this.prisma.usuario.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, nome: true, perfil: true, ativo: true } });\n    if (!user?.ativo) throw new UnauthorizedException('Conta desativada.');\n    return { id: user.id, email: user.email, nome: user.nome, perfil: user.perfil };\n  }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts",
      "class": "AvaliacoesController",
      "method": "findTipos",
      "line": 7,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/avaliacoes/tipos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.service.findTipos"
      ],
      "body": "{ return this.service.findTipos(); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts",
      "class": "AvaliacoesController",
      "method": "createTipo",
      "line": 8,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/avaliacoes/tipos"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.createTipo"
      ],
      "body": "{ return this.service.createTipo(body); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts",
      "class": "AvaliacoesController",
      "method": "findByPaciente",
      "line": 9,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/avaliacoes/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findByPaciente"
      ],
      "body": "{ return this.service.findByPaciente(id); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts",
      "class": "AvaliacoesController",
      "method": "create",
      "line": 10,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/avaliacoes"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{ return this.service.create(body, req.user.id); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.service.ts",
      "class": "AvaliacoesService",
      "method": "findByPaciente",
      "line": 6,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.avaliacao.findMany"
      ],
      "body": "{ return this.prisma.avaliacao.findMany({ where: { pacienteId: id }, include: { tipo: true, profissional: { include: { usuario: { select: { nome: true, foto: true } } } } }, orderBy: { data: 'desc' } }); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.service.ts",
      "class": "AvaliacoesService",
      "method": "create",
      "line": 7,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        },
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.profissional.findUnique",
        "data.tipo?.trim",
        "this.prisma.$transaction",
        "data.tipo.trim",
        "tx.tipoAvaliacao.findFirst",
        "tx.tipoAvaliacao.create",
        "tx.avaliacao.create"
      ],
      "body": "{\n    const profissional = await this.prisma.profissional.findUnique({where:{usuarioId},select:{id:true}});\n    if (!profissional) throw new BadRequestException('Vincule o usuário a um profissional para registrar uma avaliação.');\n    if (!data.pacienteId || (!data.tipoId && !data.tipo?.trim())) throw new BadRequestException('Selecione o paciente e o tipo de avaliação.');\n    return this.prisma.$transaction(async tx => {\n      let tipoId = data.tipoId;\n      if (!tipoId) {\n        const nome = data.tipo.trim();\n        const existing = await tx.tipoAvaliacao.findFirst({where:{nome,ativo:true}});\n        const tipo = existing || await tx.tipoAvaliacao.create({data:{nome,campos:[]}});\n        tipoId = tipo.id;\n      }\n      return tx.avaliacao.create({data:{pacienteId:data.pacienteId,profissionalId:profissional.id,tipoId,conclusao:data.conclusao,respostas:data.respostas || [],...(data.data ? {data:new Date(data.data)} : {})}, include:{tipo:true}});\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.service.ts",
      "class": "AvaliacoesService",
      "method": "findTipos",
      "line": 22,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.tipoAvaliacao.findMany"
      ],
      "body": "{ return this.prisma.tipoAvaliacao.findMany({ where: { ativo: true } }); }"
    },
    {
      "file": "apps/backend/src/modules/avaliacoes/avaliacoes.service.ts",
      "class": "AvaliacoesService",
      "method": "createTipo",
      "line": 23,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.tipoAvaliacao.create"
      ],
      "body": "{ return this.prisma.tipoAvaliacao.create({ data }); }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.controller.ts",
      "class": "ChatController",
      "method": "getContatos",
      "line": 24,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/chat/contatos"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.getContatosChat"
      ],
      "body": "{\n    const usuarioId = req.user?.id || req.user?.sub;\n    return this.chatService.getContatosChat(usuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.controller.ts",
      "class": "ChatController",
      "method": "getHistorico",
      "line": 30,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/chat/mensagens/:outroUsuarioId"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        },
        {
          "name": "outroUsuarioId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "outroUsuarioId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.getHistoricoMensagens"
      ],
      "body": "{\n    const usuarioId = req.user?.id || req.user?.sub;\n    return this.chatService.getHistoricoMensagens(usuarioId, outroUsuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.controller.ts",
      "class": "ChatController",
      "method": "enviarMensagem",
      "line": 39,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/chat/mensagens"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ destinatarioId: string; conteudo: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.enviarMensagem",
        "this.gateway.publicarMensagem"
      ],
      "body": "{\n    const remetenteId = req.user?.id || req.user?.sub;\n    const mensagem = await this.chatService.enviarMensagem(\n      remetenteId,\n      body.destinatarioId,\n      body.conteudo,\n    );\n    this.gateway.publicarMensagem(mensagem);\n    return mensagem;\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.controller.ts",
      "class": "ChatController",
      "method": "marcarComoLidas",
      "line": 54,
      "routes": [
        {
          "verb": "PATCH",
          "path": "/api/chat/ler/:outroUsuarioId"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        },
        {
          "name": "outroUsuarioId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "outroUsuarioId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.marcarComoLidas"
      ],
      "body": "{\n    const usuarioLogadoId = req.user?.id || req.user?.sub;\n    return this.chatService.marcarComoLidas(usuarioLogadoId, outroUsuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.controller.ts",
      "class": "ChatController",
      "method": "getTotalNaoLidas",
      "line": 63,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/chat/nao-lidas"
        }
      ],
      "parameters": [
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.getTotalNaoLidas"
      ],
      "body": "{\n    const usuarioId = req.user?.id || req.user?.sub;\n    return this.chatService.getTotalNaoLidas(usuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "afterInit",
      "line": 35,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.server.use",
        "this.jwt.verifyAsync",
        "next",
        "next",
        "this.logger.log"
      ],
      "body": "{\n    this.server.use(async (client, next) => {\n      try {\n        const token = client.handshake.auth?.accessToken;\n        const user = await this.jwt.verifyAsync(token);\n        if (!user.sub || user.perfil === \"PAIS\")\n          throw new Error(\"Unauthorized\");\n        client.data.usuarioId = user.sub;\n        next();\n      } catch {\n        next(new Error(\"Não autenticado\"));\n      }\n    });\n    this.logger.log(\"💬 WebSocket Chat Gateway iniciado\");\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleConnection",
      "line": 51,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosConectados.set",
        "client.join",
        "this.logger.log",
        "this.server.emit"
      ],
      "body": "{\n    const usuarioId = client.data.usuarioId as string;\n    if (usuarioId) {\n      this.usuariosConectados.set(client.id, usuarioId);\n      client.join(`usuario:${usuarioId}`);\n      this.logger.log(\n        `Usuário ${usuarioId} entrou no chat via socket ${client.id}`,\n      );\n      this.server.emit(\"chat:presenca\", { usuarioId, online: true });\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleDisconnect",
      "line": 63,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosConectados.get",
        "this.usuariosConectados.delete",
        "this.logger.log",
        "this.server.emit"
      ],
      "body": "{\n    const usuarioId = this.usuariosConectados.get(client.id);\n    if (usuarioId) {\n      this.usuariosConectados.delete(client.id);\n      this.logger.log(\n        `Usuário ${usuarioId} desconectou do chat via socket ${client.id}`,\n      );\n      this.server.emit(\"chat:presenca\", { usuarioId, online: false });\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleJoinChat",
      "line": 74,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        },
        {
          "name": "payload",
          "type": "{ usuarioId: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosConectados.set",
        "client.join",
        "this.logger.log"
      ],
      "body": "{\n    if (payload?.usuarioId && payload.usuarioId === client.data.usuarioId) {\n      this.usuariosConectados.set(client.id, payload.usuarioId);\n      client.join(`usuario:${payload.usuarioId}`);\n      this.logger.log(\n        `Socket ${client.id} registrou usuario:${payload.usuarioId}`,\n      );\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleSendMessage",
      "line": 88,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        },
        {
          "name": "payload",
          "type": "{ remetenteId: string; destinatarioId: string; conteudo: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.enviarMensagem",
        "this.publicarMensagem",
        "this.logger.error"
      ],
      "body": "{\n    try {\n      const mensagem = await this.chatService.enviarMensagem(\n        client.data.usuarioId,\n        payload.destinatarioId,\n        payload.conteudo,\n      );\n\n      this.publicarMensagem(mensagem);\n\n      return { success: true, mensagem };\n    } catch (error) {\n      this.logger.error(\n        `Erro ao processar mensagem via socket: ${error.message}`,\n      );\n      return { success: false, error: error.message };\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "publicarMensagem",
      "line": 112,
      "routes": [],
      "parameters": [
        {
          "name": "mensagem",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server\n      .to(`usuario:${mensagem.destinatarioId}`)\n      .emit",
        "this.server\n      .to",
        "this.server\n      .to(`usuario:${mensagem.remetenteId}`)\n      .emit",
        "this.server\n      .to"
      ],
      "body": "{\n    this.server\n      .to(`usuario:${mensagem.destinatarioId}`)\n      .emit(\"chat:recebida\", mensagem);\n    this.server\n      .to(`usuario:${mensagem.remetenteId}`)\n      .emit(\"chat:enviada\", mensagem);\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleTyping",
      "line": 121,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        },
        {
          "name": "payload",
          "type": "{\n      remetenteId: string;\n      destinatarioId: string;\n      digitando: boolean;\n    }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.to(`usuario:${payload.destinatarioId}`).emit",
        "this.server.to"
      ],
      "body": "{\n    this.server.to(`usuario:${payload.destinatarioId}`).emit(\"chat:digitando\", {\n      remetenteId: client.data.usuarioId,\n      digitando: payload.digitando,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "class": "ChatGateway",
      "method": "handleMarkRead",
      "line": 137,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        },
        {
          "name": "payload",
          "type": "{ usuarioLogadoId: string; remetenteId: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.chatService.marcarComoLidas",
        "this.server\n      .to(`usuario:${payload.remetenteId}`)\n      .emit",
        "this.server\n      .to"
      ],
      "body": "{\n    await this.chatService.marcarComoLidas(\n      client.data.usuarioId,\n      payload.remetenteId,\n    );\n\n    // Notificar o remetente de que suas mensagens foram lidas pelo destinatário\n    this.server\n      .to(`usuario:${payload.remetenteId}`)\n      .emit(\"chat:lidas_confirmadas\", {\n        lidasPor: client.data.usuarioId,\n      });\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.service.ts",
      "class": "ChatService",
      "method": "getContatosChat",
      "line": 14,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findMany",
        "this.prisma.mensagemChatInterno.groupBy",
        "mensagensNaoLidas.forEach",
        "mapNaoLidas.set",
        "usuarios.map",
        "user.profissional?.salas?.map",
        "salasProfissional.join",
        "mapNaoLidas.get",
        "new Date().getTime",
        "new Date(user.ultimoLogin).getTime"
      ],
      "body": "{\n    const usuarios = await this.prisma.usuario.findMany({\n      where: {\n        ativo: true,\n        id: { not: usuarioId },\n      },\n      select: {\n        id: true,\n        nome: true,\n        email: true,\n        foto: true,\n        perfil: true,\n        ultimoLogin: true,\n        profissional: {\n          select: {\n            id: true,\n            especialidade: true,\n            registro: true,\n            cor: true,\n            salas: {\n              select: {\n                sala: {\n                  select: {\n                    id: true,\n                    nome: true,\n                    cor: true,\n                  },\n                },\n              },\n            },\n          },\n        },\n      },\n      orderBy: [\n        { perfil: 'asc' },\n        { nome: 'asc' },\n      ],\n    });\n\n    // Buscar mensagens não lidas agrupadas por remetente para o usuário logado\n    const mensagensNaoLidas = await this.prisma.mensagemChatInterno.groupBy({\n      by: ['remetenteId'],\n      where: {\n        destinatarioId: usuarioId,\n        lida: false,\n      },\n      _count: {\n        id: true,\n      },\n    });\n\n    const mapNaoLidas = new Map<string, number>();\n    mensagensNaoLidas.forEach((item) => {\n      mapNaoLidas.set(item.remetenteId, item._count.id);\n    });\n\n    // Mapear resultado formatado com status da sala e etiquetas\n    return usuarios.map((user) => {\n      const salasProfissional = user.profissional?.salas?.map((s) => s.sala.nome) || [];\n      const salaNome = salasProfissional.length > 0 ? salasProfissional.join(', ') : null;\n\n      return {\n        id: user.id,\n        nome: user.nome,\n        email: user.email,\n        foto: user.foto,\n        perfil: user.perfil,\n        isRecepcao: user.perfil === 'RECEPCAO',\n        isProfissional: !!user.profissional,\n        especialidade: user.profissional?.especialidade || null,\n        salaNome: salaNome,\n        corAgenda: user.profissional?.cor || '#6b7280',\n        naoLidas: mapNaoLidas.get(user.id) || 0,\n        online: user.ultimoLogin\n          ? new Date().getTime() - new Date(user.ultimoLogin).getTime() < 15 * 60 * 1000\n          : false,\n      };\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.service.ts",
      "class": "ChatService",
      "method": "getHistoricoMensagens",
      "line": 97,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "outroUsuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.mensagemChatInterno.findMany",
        "this.prisma.mensagemChatInterno.updateMany"
      ],
      "body": "{\n    // Buscar histórico de mensagens trocadas no chat 1:1\n    const mensagens = await this.prisma.mensagemChatInterno.findMany({\n      where: {\n        OR: [\n          { remetenteId: usuarioId, destinatarioId: outroUsuarioId },\n          { remetenteId: outroUsuarioId, destinatarioId: usuarioId },\n        ],\n      },\n      orderBy: { criadoEm: 'asc' },\n      take: 100,\n    });\n\n    // Marcar como lidas todas as mensagens que o outro usuário enviou para este usuário\n    await this.prisma.mensagemChatInterno.updateMany({\n      where: {\n        remetenteId: outroUsuarioId,\n        destinatarioId: usuarioId,\n        lida: false,\n      },\n      data: {\n        lida: true,\n        lidaEm: new Date(),\n      },\n    });\n\n    return mensagens;\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.service.ts",
      "class": "ChatService",
      "method": "enviarMensagem",
      "line": 129,
      "routes": [],
      "parameters": [
        {
          "name": "remetenteId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "destinatarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "conteudo",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "conteudo.trim",
        "this.prisma.mensagemChatInterno.create",
        "conteudo.trim",
        "this.logger.log"
      ],
      "body": "{\n    if (!conteudo || conteudo.trim().length === 0) {\n      throw new Error('Conteúdo da mensagem não pode ser vazio');\n    }\n\n    const mensagem = await this.prisma.mensagemChatInterno.create({\n      data: {\n        remetenteId,\n        destinatarioId,\n        conteudo: conteudo.trim(),\n      },\n      include: {\n        remetente: {\n          select: {\n            id: true,\n            nome: true,\n            perfil: true,\n            foto: true,\n          },\n        },\n      },\n    });\n\n    this.logger.log(`Mensagem Chat 1:1 enviada de ${remetenteId} para ${destinatarioId}`);\n    return mensagem;\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.service.ts",
      "class": "ChatService",
      "method": "marcarComoLidas",
      "line": 159,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioLogadoId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "remetenteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.mensagemChatInterno.updateMany"
      ],
      "body": "{\n    await this.prisma.mensagemChatInterno.updateMany({\n      where: {\n        remetenteId,\n        destinatarioId: usuarioLogadoId,\n        lida: false,\n      },\n      data: {\n        lida: true,\n        lidaEm: new Date(),\n      },\n    });\n    return { success: true };\n  }"
    },
    {
      "file": "apps/backend/src/modules/chat/chat.service.ts",
      "class": "ChatService",
      "method": "getTotalNaoLidas",
      "line": 177,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.mensagemChatInterno.count"
      ],
      "body": "{\n    const total = await this.prisma.mensagemChatInterno.count({\n      where: {\n        destinatarioId: usuarioId,\n        lida: false,\n      },\n    });\n    return { total };\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "receberTriagem",
      "line": 16,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/triagem"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "TriagemPublicaDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": true,
      "calls": [
        "this.comunicacaoService.createOrUpdateLead",
        "body.nomeCrianca.trim",
        "body.idade.trim",
        "body.queixa.trim"
      ],
      "body": "{\n    await this.comunicacaoService.createOrUpdateLead({\n      nomeCrianca: body.nomeCrianca.trim(), idade: body.idade.trim(),\n      telefone: body.telefone, queixa: body.queixa.trim(), periodo: body.periodo,\n    });\n    return { success: true };\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "getIntegrations",
      "line": 28,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/comunicacao/integracoes/status"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.integrationStatus",
        "['ADMINISTRADOR','DIRETOR'].includes"
      ],
      "body": "{return this.comunicacaoService.integrationStatus(['ADMINISTRADOR','DIRETOR'].includes(user.perfil));}"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "whatsappQr",
      "line": 30,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/comunicacao/integracoes/qr"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "['ADMINISTRADOR','DIRETOR'].includes",
        "this.comunicacaoService.integrationStatus",
        "QRCode.toDataURL"
      ],
      "body": "{if(!['ADMINISTRADOR','DIRETOR'].includes(user.perfil))throw new ForbiddenException();const status=await this.comunicacaoService.integrationStatus(true);return {qrCode:status.whatsapp.qrCode ? await QRCode.toDataURL(status.whatsapp.qrCode) : null};}"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "verifyEmail",
      "line": 32,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/integracoes/verificar-email"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "['ADMINISTRADOR','DIRETOR'].includes",
        "this.comunicacaoService.verifyEmail"
      ],
      "body": "{if(!['ADMINISTRADOR','DIRETOR'].includes(user.perfil))throw new ForbiddenException();return this.comunicacaoService.verifyEmail();}"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "getWhatsAppQueue",
      "line": 34,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/comunicacao/whatsapp/fila"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.comunicacaoService.getWhatsAppQueue"
      ],
      "body": "{\n    return this.comunicacaoService.getWhatsAppQueue();\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "sendEmail",
      "line": 40,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/email"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ to: string; subject: string; content: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.sendEmail"
      ],
      "body": "{\n    return this.comunicacaoService.sendEmail(body.to, body.subject, body.content);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "sendWhatsApp",
      "line": 45,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/whatsapp"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ phone: string; text: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.sendWhatsApp"
      ],
      "body": "{\n    return this.comunicacaoService.sendWhatsApp(body.phone, body.text);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "sendConfirmacao",
      "line": 50,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/whatsapp/confirmacao"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ pacienteNome: string; responsavelPhone: string; dataHora: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.sendAgendamentoConfirmacao"
      ],
      "body": "{\n    return this.comunicacaoService.sendAgendamentoConfirmacao(body.pacienteNome, body.responsavelPhone, body.dataHora);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "sendCobranca",
      "line": 55,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/whatsapp/cobranca"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ responsavelNome: string; responsavelPhone: string; valor: string; vencimento: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.sendLembreteCobranca"
      ],
      "body": "{\n    return this.comunicacaoService.sendLembreteCobranca(body.responsavelNome, body.responsavelPhone, body.valor, body.vencimento);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "getChatbotSteps",
      "line": 62,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/comunicacao/chatbot/passos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.comunicacaoService.getChatbotSteps"
      ],
      "body": "{\n    return this.comunicacaoService.getChatbotSteps();\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "createOrUpdateStep",
      "line": 68,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/chatbot/passos"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.createOrUpdateChatbotStep"
      ],
      "body": "{\n    return this.comunicacaoService.createOrUpdateChatbotStep(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "deleteStep",
      "line": 74,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/comunicacao/chatbot/passos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.deleteChatbotStep"
      ],
      "body": "{\n    return this.comunicacaoService.deleteChatbotStep(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "getLeads",
      "line": 80,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/comunicacao/chatbot/leads"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.comunicacaoService.getLeads"
      ],
      "body": "{\n    return this.comunicacaoService.getLeads();\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "createOrUpdateLead",
      "line": 86,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/chatbot/leads"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.createOrUpdateLead"
      ],
      "body": "{\n    return this.comunicacaoService.createOrUpdateLead(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "deleteLead",
      "line": 92,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/comunicacao/chatbot/leads/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.deleteLead"
      ],
      "body": "{\n    return this.comunicacaoService.deleteLead(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.controller.ts",
      "class": "ComunicacaoController",
      "method": "interagirChatbot",
      "line": 98,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/comunicacao/chatbot/interagir"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ phone: string; text: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.comunicacaoService.interagirChatbot"
      ],
      "body": "{\n    return this.comunicacaoService.interagirChatbot(body.phone, body.text);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "smtp",
      "line": 16,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.config.get",
        "this.config.get",
        "this.config.get",
        "this.config.get",
        "Number",
        "this.config.get",
        "nodemailer.createTransport"
      ],
      "body": "{\n    const host=this.config.get<string>('SMTP_HOST'),from=this.config.get<string>('SMTP_FROM'),user=this.config.get<string>('SMTP_USER'),pass=this.config.get<string>('SMTP_PASS');\n    if(!host || !from || !user || !pass)throw new ServiceUnavailableException('E-mail não configurado. Configure SMTP_HOST, SMTP_USER, SMTP_PASS e SMTP_FROM no servidor.');\n    const port=Number(this.config.get('SMTP_PORT') || 587);\n    return {from,transport:nodemailer.createTransport({host,port,secure:port===465,requireTLS:port!==465,auth:{user,pass},connectionTimeout:10000,socketTimeout:15000})};\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "integrationStatus",
      "line": 22,
      "routes": [],
      "parameters": [
        {
          "name": "includeQr",
          "type": "unknown",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "fetch",
        "AbortSignal.timeout",
        "r.json",
        "this.config.get",
        "this.config.get",
        "this.config.get",
        "this.config.get"
      ],
      "body": "{\n    let whatsapp:any={status:'INDISPONIVEL'};\n    try { const r=await fetch(`${this.whatsappServiceUrl}/status`,{signal:AbortSignal.timeout(5000)});if(r.ok){const d=await r.json();whatsapp={status:d.status,...(includeQr && d.qrCode?{qrCode:d.qrCode}: {})};} }catch{}\n    return {email:{configurado:!!(this.config.get('SMTP_HOST') && this.config.get('SMTP_FROM') && this.config.get('SMTP_USER') && this.config.get('SMTP_PASS'))},whatsapp};\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "verifyEmail",
      "line": 27,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.smtp",
        "transport.verify",
        "transport.close"
      ],
      "body": "{const {transport}=this.smtp();try {await transport.verify();return {success:true};}catch{throw new ServiceUnavailableException('Não foi possível autenticar no servidor SMTP.');}finally{transport.close();}}"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "sendEmail",
      "line": 28,
      "routes": [],
      "parameters": [
        {
          "name": "to",
          "type": "string",
          "decorators": []
        },
        {
          "name": "subject",
          "type": "string",
          "decorators": []
        },
        {
          "name": "body",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test",
        "subject.trim",
        "body.trim",
        "this.smtp",
        "this.prisma.mensagemFila.create",
        "transport.sendMail",
        "Error",
        "this.prisma.mensagemFila.update",
        "this.prisma.mensagemFila.update",
        "transport.close"
      ],
      "body": "{\n    if(typeof to!=='string' || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(to) || typeof subject!=='string' || !subject.trim() || subject.length>200 || typeof body!=='string' || !body.trim() || body.length>10000)throw new BadRequestException('Destinatário, assunto e mensagem inválidos.');\n    const {from,transport}=this.smtp();const item=await this.prisma.mensagemFila.create({data:{destinatario:to,mensagem:body,status:'PENDENTE',canal:'EMAIL'}});\n    try {const result=await transport.sendMail({from,to,subject,text:body});if(!result.accepted.length)throw Error();await this.prisma.mensagemFila.update({where:{id:item.id},data:{status:'ENVIADO'}});return {success:true,messageId:result.messageId};}\n    catch {await this.prisma.mensagemFila.update({where:{id:item.id},data:{status:'FALHA'}});throw new ServiceUnavailableException('E-mail não aceito pelo provedor. Tente novamente após verificar a integração.');}finally{transport.close();}\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "sendWhatsApp",
      "line": 34,
      "routes": [],
      "parameters": [
        {
          "name": "phone",
          "type": "string",
          "decorators": []
        },
        {
          "name": "text",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "/^\\+?\\d{10,15}$/.test",
        "phone.replace",
        "text.trim",
        "this.prisma.mensagemFila.create",
        "fetch",
        "JSON.stringify",
        "AbortSignal.timeout",
        "Error",
        "response.json",
        "Error",
        "this.prisma.mensagemFila.update",
        "this.prisma.mensagemFila.update"
      ],
      "body": "{\n    if(typeof phone!=='string' || !/^\\+?\\d{10,15}$/.test(phone.replace(/[ ()-]/g,'')) || typeof text!=='string' || !text.trim() || text.length>10000)throw new BadRequestException('Telefone com DDI e mensagem são obrigatórios.');\n    const item=await this.prisma.mensagemFila.create({data:{destinatario:phone,mensagem:text,status:'PENDENTE',canal:'WHATSAPP'}});\n    try {\n      const response=await fetch(`${this.whatsappServiceUrl}/send`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone,message:text}),signal:AbortSignal.timeout(20000)});\n      if(!response.ok)throw Error();const data=await response.json();if(!data.success || data.simulado || !data.messageId)throw Error();\n      await this.prisma.mensagemFila.update({where:{id:item.id},data:{status:'ENVIADO'}});return data;\n    }catch {await this.prisma.mensagemFila.update({where:{id:item.id},data:{status:'FALHA'}});throw new ServiceUnavailableException('WhatsApp não enviado. Confira a conexão do número oficial.');}\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "sendAgendamentoConfirmacao",
      "line": 43,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteNome",
          "type": "string",
          "decorators": []
        },
        {
          "name": "responsavelPhone",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dataHora",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.sendWhatsApp"
      ],
      "body": "{\n    return this.sendWhatsApp(responsavelPhone,`Olá! Confirmamos o agendamento de ${pacienteNome} para ${dataHora}. Caso precise desmarcar, avise com 24h de antecedência.`);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "sendLembreteCobranca",
      "line": 46,
      "routes": [],
      "parameters": [
        {
          "name": "responsavelNome",
          "type": "string",
          "decorators": []
        },
        {
          "name": "responsavelPhone",
          "type": "string",
          "decorators": []
        },
        {
          "name": "valor",
          "type": "string",
          "decorators": []
        },
        {
          "name": "vencimento",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.sendWhatsApp"
      ],
      "body": "{\n    return this.sendWhatsApp(responsavelPhone,`Olá ${responsavelNome}! Lembramos que a mensalidade de R$ ${valor} vence em ${vencimento}. Confira os dados de pagamento no Portal dos Pais ou com a recepção.`);\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "getWhatsAppQueue",
      "line": 49,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.mensagemFila.findMany"
      ],
      "body": "{return this.prisma.mensagemFila.findMany({orderBy:{criadoEm:'desc'},take:50});}"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "getChatbotSteps",
      "line": 53,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.chatbotPasso.findMany",
        "this.prisma.chatbotPasso.create",
        "this.prisma.chatbotPasso.findMany"
      ],
      "body": "{\n    const list = await this.prisma.chatbotPasso.findMany({\n      orderBy: { ordem: 'asc' },\n    });\n\n    if (list.length === 0) {\n      const defaultSteps = [\n        { ordem: 1, pergunta: \"Olá! Seja muito bem-vindo(a) ao Instituto Conectar. 🌟 Para iniciarmos a triagem, qual o nome completo da criança ou adolescente?\", campoChave: \"nomeCrianca\" },\n        { ordem: 2, pergunta: \"Qual a idade dele(a)?\", campoChave: \"idade\" },\n        { ordem: 3, pergunta: \"Quais as principais queixas, dificuldades ou especialidade que você busca? (Ex: Fala, aprendizagem, socialização, suspeita de TEA/TDAH)\", campoChave: \"queixa\" },\n        { ordem: 4, pergunta: \"Qual seria o melhor período para os atendimentos (Manhã, Tarde ou Ambos)?\", campoChave: \"periodo\" },\n      ];\n      for (const step of defaultSteps) {\n        await this.prisma.chatbotPasso.create({ data: step });\n      }\n      return this.prisma.chatbotPasso.findMany({\n        orderBy: { ordem: 'asc' },\n      });\n    }\n\n    return list;\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "createOrUpdateChatbotStep",
      "line": 76,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.chatbotPasso.update",
        "Number",
        "this.prisma.chatbotPasso.create",
        "Number"
      ],
      "body": "{\n    if (data.id) {\n      return this.prisma.chatbotPasso.update({\n        where: { id: data.id },\n        data: {\n          ordem: Number(data.ordem),\n          pergunta: data.pergunta,\n          campoChave: data.campoChave,\n        },\n      });\n    }\n    return this.prisma.chatbotPasso.create({\n      data: {\n        ordem: Number(data.ordem),\n        pergunta: data.pergunta,\n        campoChave: data.campoChave,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "deleteChatbotStep",
      "line": 96,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.chatbotPasso.delete"
      ],
      "body": "{\n    return this.prisma.chatbotPasso.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "getLeads",
      "line": 102,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.triagemLead.findMany"
      ],
      "body": "{\n    return this.prisma.triagemLead.findMany({\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "createOrUpdateLead",
      "line": 108,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.triagemLead.update",
        "this.prisma.triagemLead.create"
      ],
      "body": "{\n    if (data.id) {\n      return this.prisma.triagemLead.update({\n        where: { id: data.id },\n        data: {\n          status: data.status,\n          nomeCrianca: data.nomeCrianca,\n          idade: data.idade,\n          queixa: data.queixa,\n          periodo: data.periodo,\n        },\n      });\n    }\n    return this.prisma.triagemLead.create({\n      data: {\n        telefone: data.telefone,\n        nomeCrianca: data.nomeCrianca,\n        idade: data.idade,\n        queixa: data.queixa,\n        periodo: data.periodo,\n        status: data.status || \"PENDENTE\",\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "deleteLead",
      "line": 133,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.triagemLead.delete"
      ],
      "body": "{\n    return this.prisma.triagemLead.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/comunicacao/comunicacao.service.ts",
      "class": "ComunicacaoService",
      "method": "interagirChatbot",
      "line": 139,
      "routes": [],
      "parameters": [
        {
          "name": "phone",
          "type": "string",
          "decorators": []
        },
        {
          "name": "text",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.getChatbotSteps",
        "this.prisma.triagemLead.findFirst",
        "this.prisma.triagemLead.create",
        "this.prisma.triagemLead.update"
      ],
      "body": "{\n    const steps = await this.getChatbotSteps();\n    \n    let lead = await this.prisma.triagemLead.findFirst({\n      where: {\n        telefone: phone,\n        status: { in: [\"PENDENTE\", \"EM_ATENDIMENTO\"] },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n\n    if (!lead) {\n      lead = await this.prisma.triagemLead.create({\n        data: {\n          telefone: phone,\n          status: \"PENDENTE\",\n        },\n      });\n      \n      const firstStep = steps[0];\n      return {\n        lead,\n        respostaBot: firstStep ? firstStep.pergunta : \"Olá! Obrigado por entrar em contato. Nossos profissionais falarão com você em breve.\",\n        finalizado: false,\n        proximoPasso: firstStep ? firstStep.ordem : null,\n      };\n    }\n\n    let currentStepIndex = 0;\n    for (let i = 0; i < steps.length; i++) {\n      const field = steps[i].campoChave;\n      if (!lead[field as keyof typeof lead]) {\n        currentStepIndex = i;\n        break;\n      }\n      if (i === steps.length - 1) {\n        currentStepIndex = steps.length;\n      }\n    }\n\n    if (currentStepIndex < steps.length) {\n      const currentStep = steps[currentStepIndex];\n      const updateData: any = {};\n      updateData[currentStep.campoChave] = text;\n      \n      if (currentStepIndex === steps.length - 1) {\n        updateData.status = \"EM_ATENDIMENTO\";\n      }\n\n      lead = await this.prisma.triagemLead.update({\n        where: { id: lead.id },\n        data: updateData,\n      });\n\n      const nextStepIndex = currentStepIndex + 1;\n      if (nextStepIndex < steps.length) {\n        const nextStep = steps[nextStepIndex];\n        return {\n          lead,\n          respostaBot: nextStep.pergunta,\n          finalizado: false,\n          proximoPasso: nextStep.ordem,\n        };\n      } else {\n        return {\n          lead,\n          respostaBot: \"✨ Perfeito! Coletamos todos os dados para a triagem. Um profissional do Instituto Conectar entrará em contato em breve para agendar a consulta presencial. Obrigado!\",\n          finalizado: true,\n          proximoPasso: null,\n        };\n      }\n    }\n\n    return {\n      lead,\n      respostaBot: \"Olá! Recebemos sua mensagem. Nossa equipe de acolhimento entrará em contato em breve para lhe dar atenção direta.\",\n      finalizado: true,\n      proximoPasso: null,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "uploadPDF",
      "line": 14,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/contratos/:id/upload"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "file",
          "type": "Express.Multer.File",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.updateCaminho"
      ],
      "body": "{\n    const caminho = `/storage/contratos/${file.filename}`;\n    return this.contratosService.updateCaminho(id, caminho);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "findAll",
      "line": 43,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/contratos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.contratosService.findAll"
      ],
      "body": "{\n    return this.contratosService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "findByPaciente",
      "line": 48,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/contratos/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.findByPaciente"
      ],
      "body": "{\n    return this.contratosService.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "findAllTemplates",
      "line": 54,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/contratos/modelos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.contratosService.findAllTemplates"
      ],
      "body": "{\n    return this.contratosService.findAllTemplates();\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "createTemplate",
      "line": 59,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/contratos/modelos"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.createTemplate"
      ],
      "body": "{\n    return this.contratosService.createTemplate(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "uploadModeloPDF",
      "line": 64,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/contratos/modelos/:id/upload"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "file",
          "type": "Express.Multer.File",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.updateModeloArquivoUrl"
      ],
      "body": "{\n    const arquivoUrl = `/storage/contratos/${file.filename}`;\n    return this.contratosService.updateModeloArquivoUrl(id, arquivoUrl);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "updateTemplate",
      "line": 93,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/contratos/modelos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.updateTemplate"
      ],
      "body": "{\n    return this.contratosService.updateTemplate(id, data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "deleteTemplate",
      "line": 98,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/contratos/modelos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.deleteTemplate"
      ],
      "body": "{\n    return this.contratosService.deleteTemplate(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "create",
      "line": 103,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/contratos"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.create"
      ],
      "body": "{\n    return this.contratosService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "sign",
      "line": 108,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/contratos/:id/assinar"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ assinaturaBase64?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.sign"
      ],
      "body": "{\n    return this.contratosService.sign(id, body.assinaturaBase64);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.controller.ts",
      "class": "ContratosController",
      "method": "delete",
      "line": 116,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/contratos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.contratosService.delete"
      ],
      "body": "{\n    return this.contratosService.delete(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "findAll",
      "line": 10,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.contrato.findMany"
      ],
      "body": "{\n    return this.prisma.contrato.findMany({\n      include: { paciente: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "findByPaciente",
      "line": 16,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contrato.findMany"
      ],
      "body": "{\n    return this.prisma.contrato.findMany({\n      where: { pacienteId },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "create",
      "line": 22,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contrato.create",
        "Number",
        "Number",
        "Number",
        "this.gerarFinanceiroContrato"
      ],
      "body": "{\n    const contrato = await this.prisma.contrato.create({\n      data: {\n        ...data,\n        valorMensal: data.valorMensal !== undefined ? Number(data.valorMensal) : null,\n        qtdParcelas: data.qtdParcelas !== undefined ? Number(data.qtdParcelas) : 1,\n        diaVencimento: data.diaVencimento !== undefined ? Number(data.diaVencimento) : 10,\n      }\n    });\n\n    if (contrato.assinado) {\n      await this.gerarFinanceiroContrato(contrato.id);\n    }\n    return contrato;\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "saveBase64Signature",
      "line": 38,
      "routes": [],
      "parameters": [
        {
          "name": "base64Data",
          "type": "string",
          "decorators": []
        },
        {
          "name": "contratoId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "join",
        "process.cwd",
        "fs.existsSync",
        "fs.mkdirSync",
        "base64Data.replace",
        "Buffer.from",
        "Date.now",
        "join",
        "fs.writeFileSync",
        "console.error"
      ],
      "body": "{\n    try {\n      const dir = join(process.cwd(), 'storage/contratos');\n      if (!fs.existsSync(dir)) {\n        fs.mkdirSync(dir, { recursive: true });\n      }\n      const base64Image = base64Data.replace(/^data:image\\/\\w+;base64,/, '');\n      const buffer = Buffer.from(base64Image, 'base64');\n      const filename = `signature-${contratoId}-${Date.now()}.png`;\n      const filepath = join(dir, filename);\n      fs.writeFileSync(filepath, buffer);\n      return `/storage/contratos/${filename}`;\n    } catch (e) {\n      console.error('Erro ao salvar assinatura em imagem:', e);\n      return '';\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "sign",
      "line": 56,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "assinaturaBase64",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.saveBase64Signature",
        "this.prisma.contrato.update",
        "this.gerarFinanceiroContrato"
      ],
      "body": "{\n    let assinaturaUrl: string | null = null;\n    if (assinaturaBase64) {\n      assinaturaUrl = this.saveBase64Signature(assinaturaBase64, id);\n    }\n\n    const contrato = await this.prisma.contrato.update({\n      where: { id },\n      data: {\n        assinado: true,\n        assinadoEm: new Date(),\n        assinaturaUrl,\n      },\n    });\n\n    await this.gerarFinanceiroContrato(id);\n    return contrato;\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "gerarFinanceiroContrato",
      "line": 75,
      "routes": [],
      "parameters": [
        {
          "name": "contratoId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contrato.findUnique",
        "Number",
        "today.getFullYear",
        "today.getMonth",
        "vencimento.getFullYear",
        "String(vencimento.getMonth() + 1).padStart",
        "String",
        "vencimento.getMonth",
        "this.prisma.lancamento.create",
        "this.prisma.contrato.update"
      ],
      "body": "{\n    const contrato = await this.prisma.contrato.findUnique({\n      where: { id: contratoId },\n      include: { paciente: true }\n    });\n\n    if (contrato && contrato.valorMensal && !contrato.gerouFinanceiro) {\n      const valor = Number(contrato.valorMensal);\n      const parcelas = contrato.qtdParcelas || 1;\n      const diaVenc = contrato.diaVencimento || 10;\n      \n      const today = new Date();\n      \n      for (let i = 0; i < parcelas; i++) {\n        const vencimento = new Date(today.getFullYear(), today.getMonth() + i, diaVenc);\n        const refMes = `${vencimento.getFullYear()}-${String(vencimento.getMonth() + 1).padStart(2, '0')}`;\n        \n        await this.prisma.lancamento.create({\n          data: {\n            tipo: 'RECEITA',\n            descricao: `[Contrato Mensalidade] Parc. ${i + 1}/${parcelas} - ${contrato.paciente.nome}`,\n            valor,\n            status: 'PENDENTE',\n            vencimento,\n            pacienteId: contrato.pacienteId,\n            referencia: refMes,\n            contratoId: contrato.id,\n            observacoes: `Parcela gerada automaticamente a partir do contrato \"${contrato.titulo}\".`,\n            contaCaixa: 'Caixa Geral'\n          }\n        });\n      }\n      \n      await this.prisma.contrato.update({\n        where: { id: contratoId },\n        data: { gerouFinanceiro: true }\n      });\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "delete",
      "line": 115,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contrato.delete"
      ],
      "body": "{\n    return this.prisma.contrato.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "updateCaminho",
      "line": 121,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "caminho",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contrato.update"
      ],
      "body": "{\n    return this.prisma.contrato.update({\n      where: { id },\n      data: { caminho },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "findAllTemplates",
      "line": 130,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.modeloContrato.findMany",
        "this.prisma.modeloContrato.create",
        "this.prisma.modeloContrato.findMany"
      ],
      "body": "{\n    const list = await this.prisma.modeloContrato.findMany();\n    if (list.length === 0) {\n      // Seed default templates if database is empty\n      const seeds = [\n        {\n          titulo: \"Contrato de Prestação de Serviços Clínicos\",\n          tipo: \"contrato\",\n          descricao: \"Contrato padrão de prestação de serviços de apoio à aprendizagem e terapias multidisciplinares.\",\n          conteudo: `CONTRATO DE PRESTAÇÃO DE SERVIÇOS CLÍNICOS E TERAPÊUTICOS\n\nPelo presente instrumento particular de contrato, de um lado INSTITUTO CONECTAR LTDA, CNPJ 12.345.678/0001-99, e de outro o RESPONSÁVEL LEGAL do Paciente abaixo qualificado, ajustam a prestação de serviços de terapias multidisciplinares.\n\nCLÁUSULA PRIMEIRA - DO OBJETO: O objeto do presente contrato é o atendimento clínico multidisciplinar focado no desenvolvimento do paciente.\nCLÁUSULA SEGUNDA - DOS VALORES: O valor e periodicidade dos pagamentos serão acertados individualmente em conformidade com o plano de atendimento terapêutico definido pela equipe clínica.\n\nSão Paulo, _____ de _________________ de 2026.\n___________________________________________________\nAssinatura do Responsável Legal`\n        },\n        {\n          titulo: \"Termo de Consentimento Livre (LGPD)\",\n          tipo: \"lgpd\",\n          descricao: \"Termo de coleta e tratamento de dados sensíveis e clínicos conforme a Lei Geral de Proteção de Dados.\",\n          conteudo: `TERMO DE CONSENTIMENTO E ESCLARECIMENTO - LGPD\n\nEm conformidade com a Lei nº 13.709/18 - Lei Geral de Proteção de Dados (LGPD), eu autorizo o INSTITUTO CONECTAR LTDA a coletar, tratar e armazenar os dados pessoais e dados pessoais sensíveis do paciente sob minha responsabilidade.\n\nO tratamento dos dados tem como finalidade exclusiva o acompanhamento terapêutico e elaboração do plano de tratamento multidisciplinar. Os dados não serão compartilhados com terceiros sem autorização prévia por escrito.\n\nSão Paulo, _____ de _________________ de 2026.\n___________________________________________________\nAssinatura do Responsável Legal`\n        },\n        {\n          titulo: \"Termo de Autorização de Uso de Imagem e Voz\",\n          tipo: \"autorizacao_imagem\",\n          descricao: \"Termo autorizando o uso de gravações e fotos de atividades terapêuticas para fins pedagógicos ou redes sociais.\",\n          conteudo: `TERMO DE AUTORIZAÇÃO DE USO DE IMAGEM E VOZ\n\nEu, na qualidade de responsável legal do paciente, autorizo o INSTITUTO CONECTAR LTDA a utilizar fotos e/ou gravações de áudio e vídeo contendo a imagem e voz do paciente em atividades terapêuticas.\n\nEsta autorização é concedida a título gratuito, abrangendo a veiculação em redes sociais oficiais da clínica e materiais pedagógicos internos.\n\nSão Paulo, _____ de _________________ de 2026.\n___________________________________________________\nAssinatura do Responsável Legal`\n        },\n        {\n          titulo: \"Ficha de Evolução Clínica - Contingência (Offline)\",\n          tipo: \"outro\",\n          descricao: \"Ficha em branco para preenchimento de evolução terapêutica em caso de queda do sistema ou funcionamento offline.\",\n          conteudo: `FICHA DE EVOLUÇÃO CLÍNICA MULTIDISCIPLINAR (CONTINGÊNCIA OFFLINE)\n----------------------------------------------------------------------\nIDENTIFICAÇÃO DO ATENDIMENTO:\nPaciente: ___________________________________________________________\nTerapeuta: __________________________________________________________\nData da Sessão: ___/___/2026   Horário: ____:____ às ____:____\nEspecialidade: [ ] Psicopedagogia  [ ] Psicologia  [ ] Fonoaudiologia\n               [ ] T. Ocupacional  [ ] Neuropsicologia  [ ] Outro\n\n----------------------------------------------------------------------\n1. OBJETIVOS E ATIVIDADES DA SESSÃO:\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n\n2. EVOLUÇÃO CLÍNICA / COMPORTAMENTO DO PACIENTE:\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n\n3. ORIENTAÇÕES AOS PAIS / TAREFA DOMICILIAR:\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n______________________________________________________________________\n\n4. PRÓXIMA META DO ATENDIMENTO:\n______________________________________________________________________\n______________________________________________________________________\n\n----------------------------------------------------------------------\nSão Paulo, _____ de _________________ de 2026.\n\n___________________________________________________\nAssinatura do Profissional Responsável`\n        }\n      ];\n\n      for (const s of seeds) {\n        await this.prisma.modeloContrato.create({ data: s });\n      }\n      return this.prisma.modeloContrato.findMany();\n    }\n    return list;\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "createTemplate",
      "line": 230,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.modeloContrato.create"
      ],
      "body": "{\n    return this.prisma.modeloContrato.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "updateTemplate",
      "line": 234,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.modeloContrato.update"
      ],
      "body": "{\n    return this.prisma.modeloContrato.update({\n      where: { id },\n      data,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "deleteTemplate",
      "line": 241,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.modeloContrato.delete"
      ],
      "body": "{\n    return this.prisma.modeloContrato.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/contratos/contratos.service.ts",
      "class": "ContratosService",
      "method": "updateModeloArquivoUrl",
      "line": 247,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "arquivoUrl",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.modeloContrato.update"
      ],
      "body": "{\n    return this.prisma.modeloContrato.update({\n      where: { id },\n      data: { arquivoUrl },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.controller.ts",
      "class": "DashboardController",
      "method": "getDashboard",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/dashboard"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.dashboardService.getDashboard"
      ],
      "body": "{\n    return this.dashboardService.getDashboard();\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.controller.ts",
      "class": "DashboardController",
      "method": "getHoje",
      "line": 17,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/dashboard/hoje"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.dashboardService.getAgendamentosHoje"
      ],
      "body": "{\n    return this.dashboardService.getAgendamentosHoje();\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.controller.ts",
      "class": "DashboardController",
      "method": "getAlertas",
      "line": 23,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/dashboard/alertas"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.dashboardService.getAlertas"
      ],
      "body": "{\n    return this.dashboardService.getAlertas();\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.controller.ts",
      "class": "DashboardController",
      "method": "getAniversariantes",
      "line": 29,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/dashboard/aniversariantes"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.dashboardService.getAniversariantes"
      ],
      "body": "{\n    return this.dashboardService.getAniversariantes();\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.controller.ts",
      "class": "DashboardController",
      "method": "getFinanceiro",
      "line": 35,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/dashboard/financeiro"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.dashboardService.getResumoFinanceiro"
      ],
      "body": "{\n    return this.dashboardService.getResumoFinanceiro();\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getDashboard",
      "line": 9,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "startOfDay",
        "endOfDay",
        "startOfMonth",
        "endOfMonth",
        "Promise.all",
        "this.prisma.agendamento.count",
        "this.prisma.agendamento.count",
        "this.prisma.agendamento.count",
        "this.prisma.paciente.count",
        "this.prisma.paciente.count",
        "this.prisma.paciente.count",
        "this.prisma.lancamento.aggregate",
        "this.getEvolucaoFinanceira",
        "this.getOcupacaoProfissionais",
        "pagamentosPendentes._sum.valor.toNumber"
      ],
      "body": "{\n    const hoje = new Date();\n    const inicioHoje = startOfDay(hoje);\n    const fimHoje = endOfDay(hoje);\n    const inicioMes = startOfMonth(hoje);\n    const fimMes = endOfMonth(hoje);\n\n    const [\n      atendimentosHoje,\n      faltasHoje,\n      cancelamentosHoje,\n      novoPacientesMes,\n      totalPacientesAtivos,\n      aguardandoAvaliacao,\n      pagamentosPendentes,\n      evolucaoFinanceira,\n      ocupacaoProfissionais,\n    ] = await Promise.all([\n      // Atendimentos de hoje\n      this.prisma.agendamento.count({\n        where: {\n          data: { gte: inicioHoje, lte: fimHoje },\n          status: { in: ['CONFIRMADO', 'PRESENTE', 'EM_ATENDIMENTO', 'AGENDADO'] },\n        },\n      }),\n\n      // Faltas hoje\n      this.prisma.agendamento.count({\n        where: {\n          data: { gte: inicioHoje, lte: fimHoje },\n          status: 'FALTOU',\n        },\n      }),\n\n      // Cancelamentos hoje\n      this.prisma.agendamento.count({\n        where: {\n          data: { gte: inicioHoje, lte: fimHoje },\n          status: 'CANCELADO',\n        },\n      }),\n\n      // Novos pacientes no mês\n      this.prisma.paciente.count({\n        where: {\n          criadoEm: { gte: inicioMes, lte: fimMes },\n        },\n      }),\n\n      // Total de pacientes ativos\n      this.prisma.paciente.count({\n        where: { status: 'ATIVO' },\n      }),\n\n      // Aguardando avaliação\n      this.prisma.paciente.count({\n        where: { status: 'LISTA_ESPERA' },\n      }),\n\n      // Pagamentos pendentes\n      this.prisma.lancamento.aggregate({\n        where: {\n          tipo: 'RECEITA',\n          status: { in: ['PENDENTE', 'ATRASADO'] },\n        },\n        _sum: { valor: true },\n        _count: true,\n      }),\n\n      // Evolução financeira (6 meses)\n      this.getEvolucaoFinanceira(),\n\n      // Ocupação dos profissionais hoje\n      this.getOcupacaoProfissionais(inicioHoje, fimHoje),\n    ]);\n\n    return {\n      atendimentosHoje,\n      faltasHoje,\n      cancelamentosHoje,\n      novoPacientesMes,\n      totalPacientesAtivos,\n      aguardandoAvaliacao,\n      pagamentosPendentes: {\n        total: pagamentosPendentes._sum.valor ? pagamentosPendentes._sum.valor.toNumber() : 0,\n        quantidade: pagamentosPendentes._count,\n      },\n      evolucaoFinanceira,\n      ocupacaoProfissionais,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getAgendamentosHoje",
      "line": 101,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany",
        "startOfDay",
        "endOfDay"
      ],
      "body": "{\n    const hoje = new Date();\n    return this.prisma.agendamento.findMany({\n      where: {\n        data: { gte: startOfDay(hoje), lte: endOfDay(hoje) },\n      },\n      include: {\n        paciente: { select: { id: true, nome: true, foto: true } },\n        profissional: {\n          include: { usuario: { select: { nome: true, foto: true } } },\n        },\n        sala: { select: { id: true, nome: true } },\n        frequencia: true,\n      },\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getAlertas",
      "line": 119,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.lancamento.count",
        "alertas.push",
        "alertas.push"
      ],
      "body": "{\n    const hoje = new Date();\n    const alertas: any[] = [];\n\n    // Pagamentos atrasados\n    const atrasados = await this.prisma.lancamento.count({\n      where: { tipo: 'RECEITA', status: 'ATRASADO' },\n    });\n    if (atrasados > 0) {\n      alertas.push({\n        tipo: 'warning',\n        mensagem: `${atrasados} pagamento(s) atrasado(s)`,\n        url: '/financeiro?status=ATRASADO',\n      });\n    }\n\n    // Pacientes com muitas faltas (3+)\n    // Verificação simplificada — pode ser aprimorada com CTE SQL\n    alertas.push({\n      tipo: 'info',\n      mensagem: 'Verificar pacientes com faltas consecutivas',\n      url: '/frequencia',\n    });\n\n    return alertas;\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getAniversariantes",
      "line": 146,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "hoje.getMonth",
        "hoje.getDate"
      ],
      "body": "{\n    const hoje = new Date();\n    const mes = hoje.getMonth() + 1;\n    const dia = hoje.getDate();\n\n    // Aniversariantes do dia (comparação de mês e dia sem ano)\n    return this.prisma.$queryRaw`\n      SELECT id, nome, foto, \"dataNascimento\"\n      FROM pacientes\n      WHERE EXTRACT(MONTH FROM \"dataNascimento\") = ${mes}\n        AND EXTRACT(DAY FROM \"dataNascimento\") = ${dia}\n        AND ativo = true\n      LIMIT 10\n    `;\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getResumoFinanceiro",
      "line": 162,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "startOfMonth",
        "endOfMonth",
        "Promise.all",
        "this.prisma.lancamento.aggregate",
        "this.prisma.lancamento.aggregate",
        "receitas._sum.valor.toNumber",
        "despesas._sum.valor.toNumber"
      ],
      "body": "{\n    const hoje = new Date();\n    const inicioMes = startOfMonth(hoje);\n    const fimMes = endOfMonth(hoje);\n\n    const [receitas, despesas] = await Promise.all([\n      this.prisma.lancamento.aggregate({\n        where: {\n          tipo: 'RECEITA',\n          status: 'PAGO',\n          pagamento: { gte: inicioMes, lte: fimMes },\n        },\n        _sum: { valor: true },\n      }),\n      this.prisma.lancamento.aggregate({\n        where: {\n          tipo: 'DESPESA',\n          pagamento: { gte: inicioMes, lte: fimMes },\n        },\n        _sum: { valor: true },\n      }),\n    ]);\n\n    const receitaTotal = receitas._sum.valor ? receitas._sum.valor.toNumber() : 0;\n    const despesaTotal = despesas._sum.valor ? despesas._sum.valor.toNumber() : 0;\n\n    return {\n      receita: receitaTotal,\n      despesa: despesaTotal,\n      lucro: receitaTotal - despesaTotal,\n      margem: receitaTotal > 0 ? ((receitaTotal - despesaTotal) / receitaTotal) * 100 : 0,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getEvolucaoFinanceira",
      "line": 196,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "subMonths",
        "startOfMonth",
        "endOfMonth",
        "Promise.all",
        "this.prisma.lancamento.aggregate",
        "this.prisma.lancamento.aggregate",
        "meses.push",
        "data.toLocaleString",
        "receitas._sum.valor.toNumber",
        "despesas._sum.valor.toNumber"
      ],
      "body": "{\n    const meses: Array<{ mes: string; receita: number; despesa: number }> = [];\n    for (let i = 5; i >= 0; i--) {\n      const data = subMonths(new Date(), i);\n      const inicio = startOfMonth(data);\n      const fim = endOfMonth(data);\n\n      const [receitas, despesas] = await Promise.all([\n        this.prisma.lancamento.aggregate({\n          where: { tipo: 'RECEITA', status: 'PAGO', pagamento: { gte: inicio, lte: fim } },\n          _sum: { valor: true },\n        }),\n        this.prisma.lancamento.aggregate({\n          where: { tipo: 'DESPESA', pagamento: { gte: inicio, lte: fim } },\n          _sum: { valor: true },\n        }),\n      ]);\n\n      meses.push({\n        mes: data.toLocaleString('pt-BR', { month: 'short' }),\n        receita: receitas._sum.valor ? receitas._sum.valor.toNumber() : 0,\n        despesa: despesas._sum.valor ? despesas._sum.valor.toNumber() : 0,\n      });\n    }\n    return meses;\n  }"
    },
    {
      "file": "apps/backend/src/modules/dashboard/dashboard.service.ts",
      "class": "DashboardService",
      "method": "getOcupacaoProfissionais",
      "line": 223,
      "routes": [],
      "parameters": [
        {
          "name": "inicio",
          "type": "Date",
          "decorators": []
        },
        {
          "name": "fim",
          "type": "Date",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.profissional.findMany",
        "profissionais.map",
        "prof.agendamentos.filter"
      ],
      "body": "{\n    const profissionais = await this.prisma.profissional.findMany({\n      where: { ativo: true },\n      include: {\n        usuario: { select: { nome: true } },\n        agendamentos: {\n          where: { data: { gte: inicio, lte: fim } },\n          select: { id: true, status: true },\n        },\n      },\n    });\n\n    return profissionais.map((prof) => ({\n      id: prof.id,\n      nome: prof.usuario.nome,\n      especialidade: prof.tipo,\n      totalHoje: prof.agendamentos.length,\n      presentes: prof.agendamentos.filter((a) => a.status === 'PRESENTE').length,\n    }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/escolar"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.escolarService.findAll"
      ],
      "body": "{\n    return this.escolarService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "findContatosByPaciente",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/escolar/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.findContatosByPaciente"
      ],
      "body": "{\n    return this.escolarService.findContatosByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "createContato",
      "line": 21,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/escolar/contatos"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.createContato"
      ],
      "body": "{\n    return this.escolarService.createContato(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "deleteContato",
      "line": 26,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/escolar/contatos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.deleteContato"
      ],
      "body": "{\n    return this.escolarService.deleteContato(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "createReuniao",
      "line": 31,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/escolar/reunioes"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.createReuniao"
      ],
      "body": "{\n    return this.escolarService.createReuniao(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "deleteReuniao",
      "line": 36,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/escolar/reunioes/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.deleteReuniao"
      ],
      "body": "{\n    return this.escolarService.deleteReuniao(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "createRelatorio",
      "line": 41,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/escolar/relatorios"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.createRelatorio"
      ],
      "body": "{\n    return this.escolarService.createRelatorio(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.controller.ts",
      "class": "EscolarController",
      "method": "sendRelatorio",
      "line": 46,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/escolar/relatorios/:id/enviar"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.escolarService.sendRelatorio"
      ],
      "body": "{\n    return this.escolarService.sendRelatorio(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.contatoEscolar.findMany"
      ],
      "body": "{\n    return this.prisma.contatoEscolar.findMany({\n      include: {\n        paciente: {\n          select: { id: true, nome: true, cpf: true, dataNascimento: true },\n        },\n        reunioes: {\n          orderBy: { data: 'desc' },\n        },\n        relatorios: {\n          orderBy: { criadoEm: 'desc' },\n        },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "findContatosByPaciente",
      "line": 25,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contatoEscolar.findMany"
      ],
      "body": "{\n    return this.prisma.contatoEscolar.findMany({\n      where: { pacienteId },\n      include: {\n        paciente: {\n          select: { id: true, nome: true },\n        },\n        reunioes: {\n          orderBy: { data: 'desc' },\n        },\n        relatorios: {\n          orderBy: { criadoEm: 'desc' },\n        },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "createContato",
      "line": 43,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.contatoEscolar.create"
      ],
      "body": "{\n    return this.prisma.contatoEscolar.create({\n      data,\n      include: {\n        paciente: { select: { id: true, nome: true } },\n        reunioes: true,\n        relatorios: true,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "deleteContato",
      "line": 54,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.reuniaoEscolar.deleteMany",
        "this.prisma.relatorioEscolar.deleteMany",
        "this.prisma.contatoEscolar.delete"
      ],
      "body": "{\n    // Excluir reuniões e relatórios vinculados antes\n    await this.prisma.reuniaoEscolar.deleteMany({ where: { contatoId: id } });\n    await this.prisma.relatorioEscolar.deleteMany({ where: { contatoId: id } });\n    return this.prisma.contatoEscolar.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "createReuniao",
      "line": 63,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.reuniaoEscolar.create"
      ],
      "body": "{\n    return this.prisma.reuniaoEscolar.create({\n      data: {\n        ...data,\n        data: data.data ? new Date(data.data) : new Date(),\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "deleteReuniao",
      "line": 72,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.reuniaoEscolar.delete"
      ],
      "body": "{\n    return this.prisma.reuniaoEscolar.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "createRelatorio",
      "line": 78,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.relatorioEscolar.create"
      ],
      "body": "{\n    return this.prisma.relatorioEscolar.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/escolar/escolar.service.ts",
      "class": "EscolarService",
      "method": "sendRelatorio",
      "line": 82,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.relatorioEscolar.update"
      ],
      "body": "{\n    return this.prisma.relatorioEscolar.update({\n      where: { id },\n      data: {\n        enviado: true,\n        enviadoEm: new Date(),\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.controller.ts",
      "class": "ExerciciosController",
      "method": "findByPaciente",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/exercicios/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.exerciciosService.findByPaciente"
      ],
      "body": "{\n    return this.exerciciosService.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.controller.ts",
      "class": "ExerciciosController",
      "method": "create",
      "line": 16,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/exercicios"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.exerciciosService.create"
      ],
      "body": "{\n    return this.exerciciosService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.controller.ts",
      "class": "ExerciciosController",
      "method": "update",
      "line": 21,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/exercicios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.exerciciosService.update"
      ],
      "body": "{\n    return this.exerciciosService.update(id, data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.controller.ts",
      "class": "ExerciciosController",
      "method": "delete",
      "line": 26,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/exercicios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.exerciciosService.delete"
      ],
      "body": "{\n    return this.exerciciosService.delete(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.service.ts",
      "class": "ExerciciosService",
      "method": "findByPaciente",
      "line": 8,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.exercicioCasa.findMany"
      ],
      "body": "{\n    return this.prisma.exercicioCasa.findMany({\n      where: { pacienteId },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.service.ts",
      "class": "ExerciciosService",
      "method": "create",
      "line": 14,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.exercicioCasa.create"
      ],
      "body": "{\n    return this.prisma.exercicioCasa.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.service.ts",
      "class": "ExerciciosService",
      "method": "update",
      "line": 18,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.exercicioCasa.update"
      ],
      "body": "{\n    return this.prisma.exercicioCasa.update({\n      where: { id },\n      data,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/exercicios/exercicios.service.ts",
      "class": "ExerciciosService",
      "method": "delete",
      "line": 25,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.exercicioCasa.delete"
      ],
      "body": "{\n    return this.prisma.exercicioCasa.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "findMyContracheques",
      "line": 14,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/meus-contracheques"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findMyContracheques"
      ],
      "body": "{\n    return this.service.findMyContracheques(user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getCaixaStatus",
      "line": 21,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/caixa/status"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getCaixaStatus"
      ],
      "body": "{\n    return this.service.getCaixaStatus(user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "abrirCaixa",
      "line": 26,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro/caixa/abrir"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ saldoInicial: number }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.abrirCaixa"
      ],
      "body": "{\n    return this.service.abrirCaixa(user.id, body.saldoInicial);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "fecharCaixa",
      "line": 31,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro/caixa/fechar"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ conferidoDinh: number; justificativa?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.fecharCaixa"
      ],
      "body": "{\n    return this.service.fecharCaixa(user.id, body.conferidoDinh, body.justificativa);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getHistoricoCaixas",
      "line": 36,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/caixa/historico"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.service.getHistoricoCaixas"
      ],
      "body": "{\n    return this.service.getHistoricoCaixas();\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "aprovarCaixa",
      "line": 41,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro/caixa/aprovar/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.aprovarCaixa"
      ],
      "body": "{\n    return this.service.aprovarCaixa(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getAdiantamentos",
      "line": 47,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/adiantamentos"
        }
      ],
      "parameters": [
        {
          "name": "q",
          "type": "any",
          "decorators": [
            {
              "name": "Query",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getAdiantamentos"
      ],
      "body": "{\n    return this.service.getAdiantamentos(q);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "createAdiantamento",
      "line": 52,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro/adiantamentos"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.createAdiantamento"
      ],
      "body": "{\n    return this.service.createAdiantamento(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "deleteAdiantamento",
      "line": 57,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/financeiro/adiantamentos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.deleteAdiantamento"
      ],
      "body": "{\n    return this.service.deleteAdiantamento(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getRepassesTerapeutas",
      "line": 63,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/repasses/:mes"
        }
      ],
      "parameters": [
        {
          "name": "mes",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "mes"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getRepassesTerapeutas"
      ],
      "body": "{\n    return this.service.getRepassesTerapeutas(mes);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "lancarRepasse",
      "line": 68,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro/repasses/lancar"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.lancarRepasse"
      ],
      "body": "{\n    return this.service.lancarRepasse(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getPrevisaoDRE",
      "line": 73,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/previsao-dre"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.service.getPrevisaoDRE"
      ],
      "body": "{\n    return this.service.getPrevisaoDRE();\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "findAll",
      "line": 78,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro"
        }
      ],
      "parameters": [
        {
          "name": "q",
          "type": "any",
          "decorators": [
            {
              "name": "Query",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findAll"
      ],
      "body": "{ return this.service.findAll(q); }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "create",
      "line": 79,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/financeiro"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{ return this.service.create(body); }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "update",
      "line": 80,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/financeiro/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.update"
      ],
      "body": "{ return this.service.update(id, body); }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getResumo",
      "line": 81,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/resumo/:mes"
        }
      ],
      "parameters": [
        {
          "name": "mes",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "mes"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getResumoMes"
      ],
      "body": "{ return this.service.getResumoMes(mes); }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.controller.ts",
      "class": "FinanceiroController",
      "method": "getInadimplentes",
      "line": 82,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/inadimplentes"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.service.getInadimplentes"
      ],
      "body": "{ return this.service.getInadimplentes(); }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [
        {
          "name": "query",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findMany"
      ],
      "body": "{\n    const { tipo, status, inicio, fim, pacienteId } = query;\n    return this.prisma.lancamento.findMany({\n      where: {\n        ...(tipo && { tipo }),\n        ...(status && { status }),\n        ...(pacienteId && { pacienteId }),\n        ...(inicio && fim && { vencimento: { gte: new Date(inicio), lte: new Date(fim) } }),\n      },\n      include: { paciente: { select: { id: true, nome: true } } },\n      orderBy: { vencimento: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "create",
      "line": 22,
      "routes": [],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "Number.isFinite",
        "Number",
        "Number",
        "/^\\d{4}-\\d{2}$/.test",
        "Array.isArray",
        "adiantamentoIds.some",
        "this.prisma.$transaction",
        "tx.adiantamento.findMany",
        "tx.adiantamento.updateMany",
        "tx.lancamento.create"
      ],
      "body": "{\n    const {adiantamentoIds=[],...data}=body;\n    if(!Number.isFinite(Number(data.valor)) || Number(data.valor)<=0)throw new BadRequestException('O valor deve ser positivo.');\n    if(data.colaboradorId && (data.tipo!=='DESPESA' || !/^\\d{4}-\\d{2}$/.test(data.referencia || '')))throw new BadRequestException('Holerite exige despesa e mês de referência.');\n    if(!Array.isArray(adiantamentoIds) || adiantamentoIds.some(id=>typeof id!=='string') || new Set(adiantamentoIds).size!==adiantamentoIds.length)throw new BadRequestException('Adiantamentos inválidos.');\n    if(data.status==='PAGO' && !data.pagamento)data.pagamento=new Date();\n    return this.prisma.$transaction(async tx=>{\n      if(adiantamentoIds.length){\n        const entries=await tx.adiantamento.findMany({where:{id:{in:adiantamentoIds},usuarioId:data.colaboradorId,mesReferencia:data.referencia,status:'PENDENTE'}});\n        if(!data.colaboradorId || entries.length!==adiantamentoIds.length)throw new BadRequestException('Adiantamento já descontado ou pertencente a outro colaborador.');\n        const updated=await tx.adiantamento.updateMany({where:{id:{in:adiantamentoIds},status:'PENDENTE'},data:{status:'DESCONTADO'}});\n        if(updated.count!==adiantamentoIds.length)throw new BadRequestException('Adiantamentos já processados. Atualize a folha.');\n      }\n      return tx.lancamento.create({data});\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "update",
      "line": 39,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findUnique",
        "this.prisma.lancamento.update"
      ],
      "body": "{\n    if(data.colaboradorId){const entry=await this.prisma.lancamento.findUnique({where:{id},select:{tipo:true,referencia:true}});if(entry?.tipo!=='DESPESA' || !(data.referencia || entry.referencia))throw new BadRequestException('Vincule apenas uma despesa com mês de referência.');}\n    if(data.status==='PAGO' && !data.pagamento)data.pagamento=new Date();\n    return this.prisma.lancamento.update({ where: { id }, data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getResumoMes",
      "line": 45,
      "routes": [],
      "parameters": [
        {
          "name": "mes",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "mes.split('-').map",
        "mes.split",
        "Promise.all",
        "this.prisma.lancamento.aggregate",
        "this.prisma.lancamento.aggregate",
        "receitas._sum.valor.toNumber",
        "despesas._sum.valor.toNumber",
        "receitas._sum.valor.toNumber",
        "despesas._sum.valor.toNumber"
      ],
      "body": "{\n    const [ano, m] = mes.split('-').map(Number);\n    const inicio = new Date(ano, m - 1, 1);\n    const fim = new Date(ano, m, 0, 23, 59, 59);\n    const [receitas, despesas] = await Promise.all([\n      this.prisma.lancamento.aggregate({ where: { tipo: 'RECEITA', status: 'PAGO', pagamento: { gte: inicio, lte: fim } }, _sum: { valor: true }, _count: true }),\n      this.prisma.lancamento.aggregate({ where: { tipo: 'DESPESA', pagamento: { gte: inicio, lte: fim } }, _sum: { valor: true }, _count: true }),\n    ]);\n    return {\n      receita: { total: receitas._sum.valor ? receitas._sum.valor.toNumber() : 0, quantidade: receitas._count },\n      despesa: { total: despesas._sum.valor ? despesas._sum.valor.toNumber() : 0, quantidade: despesas._count },\n      lucro: (receitas._sum.valor ? receitas._sum.valor.toNumber() : 0) - (despesas._sum.valor ? despesas._sum.valor.toNumber() : 0),\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getInadimplentes",
      "line": 60,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findMany"
      ],
      "body": "{\n    return this.prisma.lancamento.findMany({\n      where: { tipo: 'RECEITA', status: { in: ['PENDENTE', 'ATRASADO'] }, vencimento: { lt: new Date() } },\n      include: { paciente: { select: { id: true, nome: true } } },\n      orderBy: { vencimento: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "findMyContracheques",
      "line": 68,
      "routes": [],
      "parameters": [
        {
          "name": "userId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findMany"
      ],
      "body": "{\n    return this.prisma.lancamento.findMany({where:{colaboradorId:userId,tipo:'DESPESA'},orderBy:{criadoEm:'desc'}});\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getCaixaStatus",
      "line": 74,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.fechamentoCaixa.findFirst",
        "this.prisma.lancamento.findMany",
        "lancamentos.forEach",
        "Number",
        "['CARTAO_CREDITO', 'CARTAO_DEBITO'].includes"
      ],
      "body": "{\n    const caixa = await this.prisma.fechamentoCaixa.findFirst({\n      where: { usuarioId, status: 'ABERTO' },\n    });\n\n    if (!caixa) return { status: 'FECHADO' };\n\n    // Calcular valores registrados no sistema desde a abertura do caixa\n    const lancamentos = await this.prisma.lancamento.findMany({\n      where: {\n        status: 'PAGO',\n        pagamento: { gte: caixa.abertoEm },\n      },\n    });\n\n    let totalDinheiro = 0;\n    let totalPix = 0;\n    let totalCartao = 0;\n\n    lancamentos.forEach((l) => {\n      const val = Number(l.valor);\n      if (l.formaPagamento === 'DINHEIRO') {\n        totalDinheiro += val;\n      } else if (l.formaPagamento === 'PIX') {\n        totalPix += val;\n      } else if (['CARTAO_CREDITO', 'CARTAO_DEBITO'].includes(l.formaPagamento || '')) {\n        totalCartao += val;\n      }\n    });\n\n    return {\n      status: 'ABERTO',\n      caixa,\n      totalDinheiro,\n      totalPix,\n      totalCartao,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "abrirCaixa",
      "line": 113,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "saldoInicial",
          "type": "number",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.fechamentoCaixa.findFirst",
        "this.prisma.fechamentoCaixa.create"
      ],
      "body": "{\n    const open = await this.prisma.fechamentoCaixa.findFirst({\n      where: { usuarioId, status: 'ABERTO' },\n    });\n    if (open) return open;\n\n    return this.prisma.fechamentoCaixa.create({\n      data: {\n        usuarioId,\n        saldoInicial,\n        status: 'ABERTO',\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "fecharCaixa",
      "line": 128,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "conferidoDinh",
          "type": "number",
          "decorators": []
        },
        {
          "name": "justificativa",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.getCaixaStatus",
        "this.prisma.fechamentoCaixa.update"
      ],
      "body": "{\n    const status = await this.getCaixaStatus(usuarioId);\n    if (status.status !== 'ABERTO' || !status.caixa) {\n      throw new Error('Não há caixa aberto para este operador.');\n    }\n\n    const expectedDinh = status.totalDinheiro;\n    const diff = conferidoDinh - expectedDinh;\n\n    return this.prisma.fechamentoCaixa.update({\n      where: { id: status.caixa.id },\n      data: {\n        totalDinheiro: expectedDinh,\n        totalPix: status.totalPix,\n        totalCartao: status.totalCartao,\n        conferidoDinh,\n        diferenca: diff,\n        justificativa,\n        status: 'FECHADO',\n        fechadoEm: new Date(),\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getHistoricoCaixas",
      "line": 152,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.fechamentoCaixa.findMany"
      ],
      "body": "{\n    return this.prisma.fechamentoCaixa.findMany({\n      include: {\n        usuario: { select: { id: true, nome: true, email: true } },\n      },\n      orderBy: { abertoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "aprovarCaixa",
      "line": 161,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.fechamentoCaixa.update"
      ],
      "body": "{\n    return this.prisma.fechamentoCaixa.update({\n      where: { id },\n      data: { status: 'APROVADO' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getAdiantamentos",
      "line": 170,
      "routes": [],
      "parameters": [
        {
          "name": "query",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.adiantamento.findMany"
      ],
      "body": "{\n    const { refMes } = query;\n    return this.prisma.adiantamento.findMany({\n      where: {\n        ...(refMes && { mesReferencia: refMes }),\n      },\n      include: {\n        usuario: { select: { id: true, nome: true, email: true } },\n      },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "createAdiantamento",
      "line": 183,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "{ usuarioId: string; valor: number; referenciaMes: string; observacoes?: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.adiantamento.create"
      ],
      "body": "{\n    return this.prisma.adiantamento.create({\n      data: {\n        usuarioId: data.usuarioId,\n        valor: data.valor,\n        mesReferencia: data.referenciaMes,\n        status: 'PENDENTE',\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "deleteAdiantamento",
      "line": 194,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.adiantamento.delete"
      ],
      "body": "{\n    return this.prisma.adiantamento.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getRepassesTerapeutas",
      "line": 202,
      "routes": [],
      "parameters": [
        {
          "name": "mes",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "mes.split('-').map",
        "mes.split",
        "this.prisma.agendamento.findMany",
        "Number",
        "Number",
        "this.prisma.lancamento.findFirst",
        "Object.values"
      ],
      "body": "{\n    // Pegar o início e fim do mês informado (Ex: \"2026-06\")\n    const [year, month] = mes.split('-').map(Number);\n    const start = new Date(year, month - 1, 1);\n    const end = new Date(year, month, 0, 23, 59, 59);\n\n    // Buscar agendamentos concluídos (PRESENTE) no mês\n    const agendamentos = await this.prisma.agendamento.findMany({\n      where: {\n        status: 'PRESENTE',\n        data: { gte: start, lte: end },\n      },\n      include: {\n        profissional: {\n          include: {\n            usuario: { select: { nome: true } },\n          },\n        },\n        paciente: {\n          select: { id: true, nome: true, valorConsulta: true },\n        },\n      },\n    });\n\n    // Agrupar e calcular repasses\n    const repasses: Record<string, {\n      profId: string;\n      nome: string;\n      sessoesAtendidas: number;\n      valorFaturado: number;\n      comissaoTotal: number;\n      chavePix?: string | null;\n      jaLancado: boolean;\n    }> = {};\n\n    for (const ag of agendamentos) {\n      if (!ag.profissional) continue;\n\n      const profId = ag.profissionalId;\n      const pct = ag.profissional.comissaoPorcentagem ? Number(ag.profissional.comissaoPorcentagem) : 0;\n      const valorSessao = ag.paciente?.valorConsulta ? Number(ag.paciente.valorConsulta) : 150;\n\n      const comissaoSessao = (valorSessao * pct) / 100;\n\n      if (!repasses[profId]) {\n        // Verificar se já existe despesa registrada para o repasse deste profissional no mês\n        const exists = await this.prisma.lancamento.findFirst({\n          where: {\n            tipo: 'DESPESA',\n            descricao: { contains: `[Repasse PJ] ${ag.profissional.usuario.nome}` },\n            referencia: mes,\n          },\n        });\n\n        repasses[profId] = {\n          profId,\n          nome: ag.profissional.usuario.nome,\n          sessoesAtendidas: 0,\n          valorFaturado: 0,\n          comissaoTotal: 0,\n          chavePix: ag.profissional.chavePix,\n          jaLancado: !!exists,\n        };\n      }\n\n      repasses[profId].sessoesAtendidas += 1;\n      repasses[profId].valorFaturado += valorSessao;\n      repasses[profId].comissaoTotal += comissaoSessao;\n    }\n\n    return Object.values(repasses);\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "lancarRepasse",
      "line": 275,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "{ profId: string; nome: string; comissaoTotal: number; mesReferencia: string }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.create"
      ],
      "body": "{\n    const { profId, nome, comissaoTotal, mesReferencia } = data;\n\n    // Criar despesa de repasse no caixa\n    return this.prisma.lancamento.create({\n      data: {\n        tipo: 'DESPESA',\n        descricao: `[Repasse PJ] ${nome} Ref: ${mesReferencia}`,\n        valor: comissaoTotal,\n        formaPagamento: 'TRANSFERENCIA',\n        status: 'PENDENTE',\n        vencimento: new Date(),\n        referencia: mesReferencia,\n        observacoes: `Comissão mensal de repasses gerada automaticamente baseada nas consultas concluídas no mês ${mesReferencia}.`,\n        contaCaixa: 'Caixa Geral',\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/financeiro.service.ts",
      "class": "FinanceiroService",
      "method": "getPrevisaoDRE",
      "line": 294,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.contrato.findMany",
        "activeContracts.reduce",
        "Number",
        "this.prisma.usuario.findMany",
        "activeStaff.reduce",
        "Number",
        "today.getFullYear",
        "today.getMonth",
        "date.getFullYear",
        "String(date.getMonth() + 1).padStart",
        "String",
        "date.getMonth",
        "this.prisma.lancamento.findMany",
        "lancamentos\n        .filter((l) => l.tipo === 'RECEITA')\n        .reduce",
        "lancamentos\n        .filter",
        "Number",
        "lancamentos\n        .filter((l) => l.tipo === 'DESPESA')\n        .reduce",
        "lancamentos\n        .filter",
        "Number",
        "result.push",
        "date.toLocaleDateString"
      ],
      "body": "{\n    const today = new Date();\n    const result: any[] = [];\n\n    // Calculate baseline from active contracts\n    const activeContracts = await this.prisma.contrato.findMany({\n      where: { assinado: true },\n    });\n    const monthlyContractRevenue = activeContracts.reduce((acc, c) => acc + (c.valorMensal ? Number(c.valorMensal) : 0), 0);\n\n    // Calculate baseline from staff salaries\n    const activeStaff = await this.prisma.usuario.findMany({\n      where: { ativo: true },\n    });\n    const monthlyStaffCost = activeStaff.reduce((acc, u) => acc + (u.salarioBase ? Number(u.salarioBase) : 0), 0);\n\n    for (let i = 0; i < 12; i++) {\n      const date = new Date(today.getFullYear(), today.getMonth() + i, 1);\n      const year = date.getFullYear();\n      const month = String(date.getMonth() + 1).padStart(2, '0');\n      const refMes = `${year}-${month}`;\n\n      // Get lancamentos for this month\n      const lancamentos = await this.prisma.lancamento.findMany({\n        where: { referencia: refMes },\n      });\n\n      let receitas = lancamentos\n        .filter((l) => l.tipo === 'RECEITA')\n        .reduce((sum, l) => sum + Number(l.valor), 0);\n\n      let despesas = lancamentos\n        .filter((l) => l.tipo === 'DESPESA')\n        .reduce((sum, l) => sum + Number(l.valor), 0);\n\n      // Fallback to baseline if no lancamentos exist for this month\n      if (receitas === 0) {\n        receitas = monthlyContractRevenue; // sensible mock fallback\n      }\n      if (despesas === 0) {\n        despesas = monthlyStaffCost; // sensible mock fallback\n      }\n\n      result.push({\n        mes: refMes,\n        mesFormatado: date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }),\n        receitas,\n        despesas,\n        saldo: receitas - despesas,\n      });\n    }\n\n    return result;\n  }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "config",
      "line": 13,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.configuracao.findUnique"
      ],
      "body": "{const item=await this.prisma.configuracao.findUnique({where:{chave:'pagamentos_instituto'}});return item?.valor || {};}"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "getConfig",
      "line": 14,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/configuracao-pagamentos"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "financial.includes",
        "this.config"
      ],
      "body": "{if(!financial.includes(user.perfil))throw new ForbiddenException();return this.config();}"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "saveConfig",
      "line": 16,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/financeiro/configuracao-pagamentos"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "admins.includes",
        "Object.keys(body).some",
        "Object.keys",
        "keys.includes",
        "keys.some",
        "Object.fromEntries",
        "keys.map",
        "body[k].trim",
        "buildPix",
        "this.prisma.configuracao.upsert"
      ],
      "body": "{\n  if(!admins.includes(user.perfil))throw new ForbiddenException();\n  const keys=['pixKey','nome','cidade','documento','endereco'];if(Object.keys(body).some(k=>!keys.includes(k)) || keys.some(k=>typeof body[k]!=='string' || body[k].length>250))throw new BadRequestException('Preencha os dados institucionais.');\n  const data=Object.fromEntries(keys.map(k=>[k,body[k].trim()]));\n  if(data.pixKey)buildPix(data.pixKey,data.nome,data.cidade,1,'VALIDACAO');\n  return this.prisma.configuracao.upsert({where:{chave:'pagamentos_instituto'},create:{chave:'pagamentos_instituto',grupo:'financeiro',valor:data},update:{valor:data}});\n }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "entry",
      "line": 24,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "user",
          "type": "any",
          "decorators": []
        },
        {
          "name": "kind",
          "type": "'pix'|'recibo'|'holerite'",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findUnique",
        "financial.includes",
        "this.prisma.responsavel.findUnique",
        "financial.includes"
      ],
      "body": "{\n  const entry=await this.prisma.lancamento.findUnique({where:{id},include:{paciente:{select:{nome:true}},colaborador:{select:{nome:true,cpfCnpj:true}}}});if(!entry)throw new NotFoundException();\n  if(kind==='holerite'){\n   if(!entry.colaboradorId || entry.tipo!=='DESPESA')throw new BadRequestException('Lançamento sem colaborador vinculado.');\n   if(!financial.includes(user.perfil) && entry.colaboradorId!==user.id)throw new ForbiddenException();\n  } else {\n   if(entry.tipo!=='RECEITA')throw new BadRequestException('Este documento exige uma receita.');\n   if(user.perfil==='PAIS'){const parent=await this.prisma.responsavel.findUnique({where:{id:user.id},select:{pacienteId:true,ativoPortal:true}});if(!parent?.ativoPortal || !entry.pacienteId || entry.pacienteId!==parent.pacienteId)throw new ForbiddenException();}\n   else if(!financial.includes(user.perfil))throw new ForbiddenException();\n  }\n  return entry;\n }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "pix",
      "line": 36,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/:id/pix"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.entry",
        "['PAGO','CANCELADO'].includes",
        "this.config",
        "buildPix",
        "Number",
        "QRCode.toDataURL",
        "Number"
      ],
      "body": "{\n  const entry=await this.entry(id,user,'pix');if(['PAGO','CANCELADO'].includes(entry.status))throw new BadRequestException('Cobrança já encerrada.');\n  const config=await this.config();if(!config.pixKey || !config.nome || !config.cidade)throw new ServiceUnavailableException('PIX ainda não configurado pela administração.');\n  const payload=buildPix(config.pixKey,config.nome,config.cidade,Number(entry.valor),entry.id);\n  return {payload,qrCode:await QRCode.toDataURL(payload,{errorCorrectionLevel:'M',margin:2,width:300}),beneficiario:config.nome,chave:config.pixKey,valor:Number(entry.valor),confirmacao:'O pagamento será conferido pela equipe financeira.'};\n }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "receipt",
      "line": 43,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/:id/recibo"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.entry",
        "this.config",
        "Number(e.valor).toFixed(2).replace",
        "Number(e.valor).toFixed",
        "Number",
        "e.pagamento.toLocaleDateString",
        "this.pdf"
      ],
      "body": "{\n  const e=await this.entry(id,user,'recibo');if(e.status!=='PAGO' || !e.pagamento)throw new BadRequestException('O recibo só pode ser emitido após a baixa do pagamento.');\n  const c=await this.config();if(!c.nome || !c.documento || !c.endereco)throw new ServiceUnavailableException('Configure nome, CPF/CNPJ e endereço do emissor.');\n  const lines=[`Emissor: ${c.nome}`,`CPF/CNPJ: ${c.documento}`,`Endereço: ${c.endereco}`,`Identificador: ${e.id}`,`Paciente: ${e.paciente?.nome || 'Não vinculado'}`,`Descrição: ${e.descricao}`,`Valor recebido: R$ ${Number(e.valor).toFixed(2).replace('.',',')}`,`Pagamento: ${e.pagamento.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})}`,`Forma: ${e.formaPagamento || 'Não informada'}`,'Recibo de pagamento registrado pelo Instituto. Não substitui nota fiscal.'];\n  return this.pdf(res,'Recibo de pagamento',lines,`recibo-${e.id}.pdf`);\n }"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "payslip",
      "line": 50,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/financeiro/:id/holerite"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "res",
          "type": "Response",
          "decorators": [
            {
              "name": "Res",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.entry",
        "this.config",
        "this.pdf",
        "Number(e.valor).toFixed(2).replace",
        "Number(e.valor).toFixed",
        "Number",
        "e.pagamento?.toLocaleDateString"
      ],
      "body": "{const e=await this.entry(id,user,'holerite');const c=await this.config();return this.pdf(res,'Demonstrativo de pagamento',[`Instituto: ${c.nome || 'Instituto Conectar'}`,`CPF/CNPJ do emissor: ${c.documento || 'Não informado'}`,`Colaborador: ${e.colaborador!.nome}`,`CPF/CNPJ: ${e.colaborador!.cpfCnpj || 'Não informado'}`,`Referência: ${e.referencia || 'Não informada'}`,`Descrição: ${e.descricao}`,`Valor líquido: R$ ${Number(e.valor).toFixed(2).replace('.',',')}`,`Situação: ${e.status}`,`Pagamento: ${e.pagamento?.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}) || 'Ainda não pago'}`,`Detalhamento: ${e.observacoes || 'Não informado'}`],`holerite-${e.id}.pdf`);}"
    },
    {
      "file": "apps/backend/src/modules/financeiro/payment-documents.controller.ts",
      "class": "PaymentDocumentsController",
      "method": "pdf",
      "line": 52,
      "routes": [],
      "parameters": [
        {
          "name": "res",
          "type": "Response",
          "decorators": []
        },
        {
          "name": "title",
          "type": "string",
          "decorators": []
        },
        {
          "name": "lines",
          "type": "string[]",
          "decorators": []
        },
        {
          "name": "filename",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "PDFDocument.create",
        "pdf.embedFont",
        "pdf.addPage",
        "v.replace",
        "page.drawText",
        "rgb",
        "safe(line).split",
        "safe",
        "font.widthOfTextAtSize",
        "page.drawText",
        "pdf.addPage",
        "page.drawText",
        "res.setHeader",
        "res.setHeader",
        "res.setHeader",
        "res.send",
        "Buffer.from",
        "pdf.save"
      ],
      "body": "{\n  const pdf=await PDFDocument.create();const font=await pdf.embedFont(StandardFonts.Helvetica);let page=pdf.addPage([595,842]),y=790;\n  const safe=(v:string)=>v.replace(/[^\\x20-\\x7e\\xa0-\\xff]/g,' ');\n  page.drawText(title,{x:40,y,size:20,font,color:rgb(.35,.2,.6)});y-=45;\n  for(const line of lines){let part='';for(const word of safe(line).split(' ')){const next=part?part+' '+word:word;if(font.widthOfTextAtSize(next,11)>510 && part){page.drawText(part,{x:40,y,size:11,font});y-=19;part=word;}else part=next;if(y<60){page=pdf.addPage([595,842]);y=790;}}if(part){page.drawText(part,{x:40,y,size:11,font});y-=26;}}\n  res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Disposition',`attachment; filename=\"${filename}\"`);res.setHeader('Cache-Control','private, no-store');return res.send(Buffer.from(await pdf.save()));\n }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.controller.ts",
      "class": "FrequenciaController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/frequencia"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.frequenciaService.findAll"
      ],
      "body": "{\n    return this.frequenciaService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.controller.ts",
      "class": "FrequenciaController",
      "method": "findByPaciente",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/frequencia/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.frequenciaService.findByPaciente"
      ],
      "body": "{\n    return this.frequenciaService.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.controller.ts",
      "class": "FrequenciaController",
      "method": "create",
      "line": 21,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/frequencia"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.frequenciaService.create"
      ],
      "body": "{\n    return this.frequenciaService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.controller.ts",
      "class": "FrequenciaController",
      "method": "update",
      "line": 26,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/frequencia/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.frequenciaService.update"
      ],
      "body": "{\n    return this.frequenciaService.update(id, data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.service.ts",
      "class": "FrequenciaService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.frequencia.findMany"
      ],
      "body": "{\n    return this.prisma.frequencia.findMany({\n      include: {\n        paciente: true,\n        agendamento: {\n          include: {\n            profissional: {\n              include: {\n                usuario: {\n                  select: { nome: true }\n                }\n              }\n            }\n          }\n        },\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.service.ts",
      "class": "FrequenciaService",
      "method": "findByPaciente",
      "line": 27,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.frequencia.findMany"
      ],
      "body": "{\n    return this.prisma.frequencia.findMany({\n      where: { pacienteId },\n      include: {\n        agendamento: {\n          include: {\n            profissional: {\n              include: {\n                usuario: {\n                  select: { nome: true }\n                }\n              }\n            }\n          }\n        }\n      },\n      orderBy: { criadoEm: 'desc' }\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.service.ts",
      "class": "FrequenciaService",
      "method": "create",
      "line": 47,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.frequencia.create"
      ],
      "body": "{\n    return this.prisma.frequencia.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/frequencia/frequencia.service.ts",
      "class": "FrequenciaService",
      "method": "update",
      "line": 51,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.frequencia.update"
      ],
      "body": "{\n    return this.prisma.frequencia.update({\n      where: { id },\n      data,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "resumirSessao",
      "line": 11,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/resumir-sessao/:prontuarioId"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "prontuarioId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.resumirSessao(id).then",
        "this.iaService.resumirSessao"
      ],
      "body": "{\n    return this.iaService.resumirSessao(id).then(r => ({ resumo: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "resumirNotas",
      "line": 17,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/resumir-notas"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ notas: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.resumirNotas(body.notas).then",
        "this.iaService.resumirNotas"
      ],
      "body": "{\n    return this.iaService.resumirNotas(body.notas).then(r => ({ resumo: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "sugerirPlano",
      "line": 23,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/plano-terapeutico/:pacienteId"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "pacienteId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.sugerirPlanoTerapeutico(id).then",
        "this.iaService.sugerirPlanoTerapeutico"
      ],
      "body": "{\n    return this.iaService.sugerirPlanoTerapeutico(id).then(r => ({ sugestao: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "gerarLaudo",
      "line": 29,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/gerar-laudo/:pacienteId"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "pacienteId"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ tipoLaudo: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.gerarLaudo(id, body.tipoLaudo).then",
        "this.iaService.gerarLaudo"
      ],
      "body": "{\n    return this.iaService.gerarLaudo(id, body.tipoLaudo).then(r => ({ laudo: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "analisarEvolucao",
      "line": 35,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/analisar-evolucao/:pacienteId"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "pacienteId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.analisarEvolucao"
      ],
      "body": "{\n    return this.iaService.analisarEvolucao(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "sugerirAtividades",
      "line": 41,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/sugerir-atividades"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "{ objetivo: string; idade: number }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.sugerirAtividades(body.objetivo, body.idade).then",
        "this.iaService.sugerirAtividades"
      ],
      "body": "{\n    return this.iaService.sugerirAtividades(body.objetivo, body.idade).then(r => ({ atividades: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.controller.ts",
      "class": "IaController",
      "method": "chat",
      "line": 47,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ia/chat/:pacienteId"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "pacienteId"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ pergunta: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.iaService.chatContexto(id, body.pergunta).then",
        "this.iaService.chatContexto"
      ],
      "body": "{\n    return this.iaService.chatContexto(id, body.pergunta).then(r => ({ resposta: r }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "resumirSessao",
      "line": 19,
      "routes": [],
      "parameters": [
        {
          "name": "prontuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.prontuario.findUnique",
        "fetch",
        "JSON.stringify",
        "new Date(prontuario.data).toLocaleDateString",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    const prontuario = await this.prisma.prontuario.findUnique({\n      where: { id: prontuarioId },\n      include: {\n        paciente: { select: { nome: true } },\n        profissional: { include: { usuario: { select: { nome: true } } } },\n      },\n    });\n\n    if (!prontuario) throw new Error('Prontuário não encontrado');\n\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/resumir-sessao`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({\n          prontuario: {\n            pacienteNome: prontuario.paciente.nome,\n            profissionalNome: prontuario.profissional.usuario.nome,\n            data: new Date(prontuario.data).toLocaleDateString('pt-BR'),\n            observacoes: prontuario.observacoes,\n            objetivosSessao: prontuario.objetivosSessao,\n            atividadesRealizadas: prontuario.atividadesRealizadas,\n            resultados: prontuario.resultados,\n            comportamento: prontuario.comportamento,\n            orientacoesPais: prontuario.orientacoesPais,\n            proximaMeta: prontuario.proximaMeta,\n          },\n        }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.resumo;\n    } catch (error) {\n      this.logger.error('Erro ao resumir sessão via microserviço de IA:', error);\n      throw error;\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "resumirNotas",
      "line": 63,
      "routes": [],
      "parameters": [
        {
          "name": "notas",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "fetch",
        "JSON.stringify",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/resumir-sessao`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({\n          prontuario: {\n            observacoes: notas,\n          },\n        }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.resumo;\n    } catch (error) {\n      this.logger.error('Erro ao resumir notas via microserviço:', error);\n      throw error;\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "sugerirPlanoTerapeutico",
      "line": 88,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.findUnique",
        "paciente.diagnosticos.map(d => `${d.cid || ''} - ${d.descricao}`).join",
        "paciente.diagnosticos.map",
        "paciente.evolucoes\n      .slice(0, 5)\n      .map(e => `${e.area}: ${e.valor}%`)\n      .join",
        "paciente.evolucoes\n      .slice(0, 5)\n      .map",
        "paciente.evolucoes\n      .slice",
        "new Date().getFullYear",
        "new Date(paciente.dataNascimento).getFullYear",
        "fetch",
        "JSON.stringify",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    const paciente = await this.prisma.paciente.findUnique({\n      where: { id: pacienteId },\n      include: {\n        diagnosticos: true,\n        prontuarios: { orderBy: { data: 'desc' }, take: 5 },\n        planosTerapeuticos: { include: { metas: true } },\n        evolucoes: { orderBy: { data: 'desc' }, take: 10 },\n      },\n    });\n\n    if (!paciente) throw new Error('Paciente não encontrado');\n\n    const diagnosticos = paciente.diagnosticos.map(d => `${d.cid || ''} - ${d.descricao}`).join(', ');\n    const evolucaoResumida = paciente.evolucoes\n      .slice(0, 5)\n      .map(e => `${e.area}: ${e.valor}%`)\n      .join(', ');\n\n    const idade = paciente.dataNascimento\n      ? new Date().getFullYear() - new Date(paciente.dataNascimento).getFullYear()\n      : '?';\n\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/sugerir-plano`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({\n          paciente: {\n            nome: paciente.nome,\n            idade: idade,\n          },\n          diagnosticos,\n          evolucaoResumida,\n        }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.sugestao;\n    } catch (error) {\n      this.logger.error('Erro ao sugerir plano terapêutico via microserviço:', error);\n      throw error;\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "gerarLaudo",
      "line": 138,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "tipoLaudo",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.findUnique",
        "paciente.diagnosticos.map(d => d.descricao).join",
        "paciente.diagnosticos.map",
        "paciente.prontuarios\n      .slice(0, 3)\n      .map(p => `- ${new Date(p.data).toLocaleDateString('pt-BR')}: ${p.observacoes || p.resultados || 'Sessão realizada'}`)\n      .join",
        "paciente.prontuarios\n      .slice(0, 3)\n      .map",
        "paciente.prontuarios\n      .slice",
        "new Date(p.data).toLocaleDateString",
        "fetch",
        "JSON.stringify",
        "new Date(paciente.dataNascimento).toLocaleDateString",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    const paciente = await this.prisma.paciente.findUnique({\n      where: { id: pacienteId },\n      include: {\n        diagnosticos: true,\n        responsaveis: { where: { isPrincipal: true }, take: 1 },\n        prontuarios: { orderBy: { data: 'desc' }, take: 10, include: { profissional: { include: { usuario: { select: { id: true, nome: true, email: true, foto: true } } } } } },\n        planosTerapeuticos: { include: { metas: true } },\n        avaliacoes: { orderBy: { data: 'desc' }, take: 3, include: { tipo: true } },\n      },\n    });\n\n    if (!paciente) throw new Error('Paciente não encontrado');\n\n    const responsavel = paciente.responsaveis[0];\n    const diagnosticos = paciente.diagnosticos.map(d => d.descricao).join('; ');\n    const sessoesRecentes = paciente.prontuarios\n      .slice(0, 3)\n      .map(p => `- ${new Date(p.data).toLocaleDateString('pt-BR')}: ${p.observacoes || p.resultados || 'Sessão realizada'}`)\n      .join('\\n');\n\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/gerar-laudo`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({\n          paciente: {\n            nome: paciente.nome,\n            dataNascimento: paciente.dataNascimento ? new Date(paciente.dataNascimento).toLocaleDateString('pt-BR') : 'N/I',\n            escola: paciente.escola,\n            serie: paciente.serie,\n          },\n          responsavel: responsavel?.nome,\n          diagnosticos,\n          sessoesRecentes,\n          tipoLaudo,\n        }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.laudo;\n    } catch (error) {\n      this.logger.error('Erro ao gerar laudo via microserviço:', error);\n      throw error;\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "analisarEvolucao",
      "line": 190,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.evolucao.findMany",
        "this.prisma.frequencia.findMany",
        "frequencias.filter",
        "alertas.push",
        "evolucoes.map",
        "evolucoes.filter(e => e.area === area).map",
        "evolucoes.filter",
        "pontos.slice",
        "alertas.push",
        "areas.map(area => {\n      const pontos = evolucoes.filter(e => e.area === area);\n      return `${area}: ${pontos.map(p => `${p.valor}%`).join(' → ')}`;\n    }).join",
        "areas.map",
        "evolucoes.filter",
        "pontos.map(p => `${p.valor}%`).join",
        "pontos.map",
        "fetch",
        "JSON.stringify",
        "alertas.join",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    const evolucoes = await this.prisma.evolucao.findMany({\n      where: { pacienteId },\n      orderBy: { data: 'asc' },\n    });\n\n    const frequencias = await this.prisma.frequencia.findMany({\n      where: { pacienteId },\n      orderBy: { criadoEm: 'desc' },\n      take: 10,\n    });\n\n    const faltas = frequencias.filter(f => f.status === 'FALTOU' || f.status === 'CANCELADO').length;\n    const alertas: string[] = [];\n\n    // Regras de alerta automático (sem IA)\n    if (faltas >= 3) {\n      alertas.push(`Alta taxa de faltas: ${faltas} nas últimas 10 sessões`);\n    }\n\n    // Detectar regressões por área\n    const areas = [...new Set(evolucoes.map(e => e.area))];\n    for (const area of areas) {\n      const pontos = evolucoes.filter(e => e.area === area).map(e => e.valor);\n      if (pontos.length >= 3) {\n        const ultimos3 = pontos.slice(-3);\n        if (ultimos3[2] < ultimos3[0]) {\n          alertas.push(`Possível regressão em \"${area}\": ${ultimos3[0]}% → ${ultimos3[2]}%`);\n        }\n      }\n    }\n\n    const evolucaoPorArea = areas.map(area => {\n      const pontos = evolucoes.filter(e => e.area === area);\n      return `${area}: ${pontos.map(p => `${p.valor}%`).join(' → ')}`;\n    }).join('\\n');\n\n    let resumo = 'Análise indisponível no momento. Verifique manualmente a evolução do paciente.';\n\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/analisar-evolucao`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({\n          evolucaoPorArea,\n          faltas,\n          alertas: alertas.join(', ') || 'Nenhum',\n        }),\n      });\n\n      if (response.ok) {\n        const data = await response.json();\n        resumo = data.resumo;\n      }\n    } catch (error) {\n      this.logger.error('Erro ao analisar evolução no microserviço:', error);\n    }\n\n    return { alertas, resumo };\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "sugerirAtividades",
      "line": 252,
      "routes": [],
      "parameters": [
        {
          "name": "objetivo",
          "type": "string",
          "decorators": []
        },
        {
          "name": "idade",
          "type": "number",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "fetch",
        "JSON.stringify",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/sugerir-atividades`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ objetivo, idade }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.atividades;\n    } catch (error) {\n      this.logger.error('Erro ao sugerir atividades via microserviço:', error);\n      return ['Não foi possível gerar sugestões no momento.'];\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ia/ia.service.ts",
      "class": "IaService",
      "method": "chatContexto",
      "line": 273,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "pergunta",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.findUnique",
        "paciente.diagnosticos.map(d => d.descricao).join",
        "paciente.diagnosticos.map",
        "fetch",
        "JSON.stringify",
        "response.json",
        "this.logger.error"
      ],
      "body": "{\n    const paciente = await this.prisma.paciente.findUnique({\n      where: { id: pacienteId },\n      include: {\n        diagnosticos: true,\n        prontuarios: { orderBy: { data: 'desc' }, take: 3 },\n      },\n    });\n\n    const contexto = paciente\n      ? `Contexto do paciente ${paciente.nome}: Diagnósticos: ${paciente.diagnosticos.map(d => d.descricao).join(', ')}`\n      : '';\n\n    try {\n      const response = await fetch(`${this.aiServiceUrl}/chat`, {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ contexto, pergunta }),\n      });\n\n      if (!response.ok) {\n        throw new Error(`Erro na chamada ao microserviço de IA: ${response.statusText}`);\n      }\n\n      const data = await response.json();\n      return data.resposta;\n    } catch (error) {\n      this.logger.error('Erro no chat clínico via microserviço:', error);\n      throw error;\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/laudos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.laudosService.findAll"
      ],
      "body": "{\n    return this.laudosService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "findByPaciente",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/laudos/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.laudosService.findByPaciente"
      ],
      "body": "{\n    return this.laudosService.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "create",
      "line": 21,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/laudos"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.laudosService.create"
      ],
      "body": "{\n    return this.laudosService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "update",
      "line": 26,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/laudos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.laudosService.update"
      ],
      "body": "{\n    return this.laudosService.update(id, data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "delete",
      "line": 31,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/laudos/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.laudosService.delete"
      ],
      "body": "{\n    return this.laudosService.delete(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "findAllModelos",
      "line": 36,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/laudos/modelos"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.laudosService.findAllModelos"
      ],
      "body": "{\n    return this.laudosService.findAllModelos();\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.controller.ts",
      "class": "LaudosController",
      "method": "createModelo",
      "line": 41,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/laudos/modelos"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.laudosService.createModelo"
      ],
      "body": "{\n    return this.laudosService.createModelo(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.laudo.findMany"
      ],
      "body": "{\n    return this.prisma.laudo.findMany({\n      include: {\n        paciente: true,\n        modelo: true,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "findByPaciente",
      "line": 17,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.laudo.findMany"
      ],
      "body": "{\n    return this.prisma.laudo.findMany({\n      where: { pacienteId },\n      include: { modelo: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "create",
      "line": 24,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.laudo.create"
      ],
      "body": "{\n    return this.prisma.laudo.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "update",
      "line": 28,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.laudo.update"
      ],
      "body": "{\n    return this.prisma.laudo.update({\n      where: { id },\n      data,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "delete",
      "line": 35,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.laudo.delete"
      ],
      "body": "{\n    return this.prisma.laudo.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "findAllModelos",
      "line": 42,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.modeloLaudo.findMany"
      ],
      "body": "{\n    return this.prisma.modeloLaudo.findMany({\n      where: { ativo: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/laudos/laudos.service.ts",
      "class": "LaudosService",
      "method": "createModelo",
      "line": 48,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.modeloLaudo.create"
      ],
      "body": "{\n    return this.prisma.modeloLaudo.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.controller.ts",
      "class": "MateriaisController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/materiais"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.materiaisService.findAll"
      ],
      "body": "{\n    return this.materiaisService.findAll();\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.controller.ts",
      "class": "MateriaisController",
      "method": "create",
      "line": 16,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/materiais"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.materiaisService.create"
      ],
      "body": "{\n    return this.materiaisService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.controller.ts",
      "class": "MateriaisController",
      "method": "update",
      "line": 21,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/materiais/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.materiaisService.update"
      ],
      "body": "{\n    return this.materiaisService.update(id, data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.controller.ts",
      "class": "MateriaisController",
      "method": "delete",
      "line": 26,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/materiais/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.materiaisService.delete"
      ],
      "body": "{\n    return this.materiaisService.delete(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.service.ts",
      "class": "MateriaisService",
      "method": "findAll",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.material.findMany"
      ],
      "body": "{\n    return this.prisma.material.findMany({\n      where: { ativo: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.service.ts",
      "class": "MateriaisService",
      "method": "create",
      "line": 14,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.material.create"
      ],
      "body": "{\n    return this.prisma.material.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.service.ts",
      "class": "MateriaisService",
      "method": "update",
      "line": 18,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.material.update"
      ],
      "body": "{\n    return this.prisma.material.update({\n      where: { id },\n      data,\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/materiais/materiais.service.ts",
      "class": "MateriaisService",
      "method": "delete",
      "line": 25,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.material.update"
      ],
      "body": "{\n    return this.prisma.material.update({\n      where: { id },\n      data: { ativo: false },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.controller.ts",
      "class": "NotificacoesController",
      "method": "findByUsuario",
      "line": 12,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/notificacoes/usuario/:usuarioId"
        }
      ],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "usuarioId"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.notificacoesService.findByUsuario"
      ],
      "body": "{\n    if(usuarioId!==user.id)throw new ForbiddenException();\n    return this.notificacoesService.findByUsuario(usuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.controller.ts",
      "class": "NotificacoesController",
      "method": "create",
      "line": 18,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/notificacoes"
        }
      ],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO'].includes",
        "this.notificacoesService.create"
      ],
      "body": "{\n    if(!['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO'].includes(user.perfil))throw new ForbiddenException();\n    return this.notificacoesService.create(data);\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.controller.ts",
      "class": "NotificacoesController",
      "method": "markAsRead",
      "line": 24,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/notificacoes/:id/lida"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.notificacoesService.markAsRead"
      ],
      "body": "{\n    return this.notificacoesService.markAsRead(id,user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.controller.ts",
      "class": "NotificacoesController",
      "method": "markAllAsRead",
      "line": 29,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/notificacoes/usuario/:usuarioId/ler-tudo"
        }
      ],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "usuarioId"
            }
          ]
        },
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.notificacoesService.markAllAsRead"
      ],
      "body": "{\n    if(usuarioId!==user.id)throw new ForbiddenException();\n    return this.notificacoesService.markAllAsRead(usuarioId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.service.ts",
      "class": "NotificacoesService",
      "method": "findByUsuario",
      "line": 8,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.notificacao.findMany"
      ],
      "body": "{\n    return this.prisma.notificacao.findMany({\n      where: { usuarioId },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.service.ts",
      "class": "NotificacoesService",
      "method": "create",
      "line": 15,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.notificacao.create"
      ],
      "body": "{\n    return this.prisma.notificacao.create({ data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.service.ts",
      "class": "NotificacoesService",
      "method": "markAsRead",
      "line": 19,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.notificacao.updateMany"
      ],
      "body": "{\n    return this.prisma.notificacao.updateMany({\n      where: { id, usuarioId },\n      data: { lida: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/notificacoes/notificacoes.service.ts",
      "class": "NotificacoesService",
      "method": "markAllAsRead",
      "line": 26,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.notificacao.updateMany"
      ],
      "body": "{\n    return this.prisma.notificacao.updateMany({\n      where: { usuarioId, lida: false },\n      data: { lida: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "create",
      "line": 30,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/pacientes"
        }
      ],
      "parameters": [
        {
          "name": "dto",
          "type": "CreatePacienteDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.create"
      ],
      "body": "{\n    return this.pacientesService.create(dto);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "findAll",
      "line": 36,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes"
        }
      ],
      "parameters": [
        {
          "name": "query",
          "type": "ListarPacientesQueryDto",
          "decorators": [
            {
              "name": "Query",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.findAll"
      ],
      "body": "{\n    return this.pacientesService.findAll(query);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "findOne",
      "line": 42,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.findOne"
      ],
      "body": "{\n    return this.pacientesService.findOne(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "update",
      "line": 48,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/pacientes/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "dto",
          "type": "UpdatePacienteDto",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.update"
      ],
      "body": "{\n    return this.pacientesService.update(id, dto);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "remove",
      "line": 57,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/pacientes/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.remove"
      ],
      "body": "{\n    return this.pacientesService.remove(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "uploadFoto",
      "line": 64,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/pacientes/:id/foto"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "file",
          "type": "Express.Multer.File",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.updateFoto"
      ],
      "body": "{\n    return this.pacientesService.updateFoto(id, file.path);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "getProntuarios",
      "line": 93,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id/prontuarios"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.getProntuarios"
      ],
      "body": "{\n    return this.pacientesService.getProntuarios(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "getAgendamentos",
      "line": 99,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id/agendamentos"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.getAgendamentos"
      ],
      "body": "{\n    return this.pacientesService.getAgendamentos(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "getEvolucao",
      "line": 105,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id/evolucao"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.getEvolucao"
      ],
      "body": "{\n    return this.pacientesService.getEvolucao(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "getFinanceiro",
      "line": 111,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id/financeiro"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.getFinanceiro"
      ],
      "body": "{\n    return this.pacientesService.getFinanceiro(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.controller.ts",
      "class": "PacientesController",
      "method": "getTimeline",
      "line": 117,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/pacientes/:id/timeline"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.pacientesService.getTimeline"
      ],
      "body": "{\n    return this.pacientesService.getTimeline(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "create",
      "line": 12,
      "routes": [],
      "parameters": [
        {
          "name": "dto",
          "type": "CreatePacienteDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.create"
      ],
      "body": "{\n    const { responsaveis, diagnosticos, ...dados } = dto;\n\n    return this.prisma.paciente.create({\n      data: {\n        ...dados,\n        dataNascimento: new Date(dados.dataNascimento),\n        responsaveis: responsaveis\n          ? { create: responsaveis }\n          : undefined,\n        diagnosticos: diagnosticos\n          ? { create: diagnosticos }\n          : undefined,\n      },\n      include: {\n        responsaveis: { omit: { senhaPortal: true } },\n        diagnosticos: true,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "findAll",
      "line": 33,
      "routes": [],
      "parameters": [
        {
          "name": "query",
          "type": "ListarPacientesQueryDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "Promise.all",
        "this.prisma.paciente.findMany",
        "this.prisma.paciente.count",
        "Math.ceil"
      ],
      "body": "{\n    const {\n      busca,\n      status,\n      page = 1,\n      limit = 20,\n      orderBy = 'nome',\n    } = query;\n\n    const skip = (page - 1) * limit;\n\n    const where: Prisma.PacienteWhereInput = {\n      ativo: true,\n      ...(status && { status }),\n      ...(busca && {\n        OR: [\n          { nome: { contains: busca, mode: 'insensitive' } },\n          { cpf: { contains: busca } },\n          { escola: { contains: busca, mode: 'insensitive' } },\n          {\n            responsaveis: {\n              some: {\n                OR: [\n                  { nome: { contains: busca, mode: 'insensitive' } },\n                  { telefone: { contains: busca } },\n                ],\n              },\n            },\n          },\n        ],\n      }),\n    };\n\n    const [pacientes, total] = await Promise.all([\n      this.prisma.paciente.findMany({\n        where,\n        skip,\n        take: limit,\n        orderBy: { [orderBy]: 'asc' },\n        include: {\n          responsaveis: {\n            omit: { senhaPortal: true },\n            where: { isPrincipal: true },\n            take: 1,\n          },\n          diagnosticos: true,\n          _count: {\n            select: { agendamentos: true, prontuarios: true },\n          },\n        },\n      }),\n      this.prisma.paciente.count({ where }),\n    ]);\n\n    return {\n      data: pacientes,\n      meta: {\n        total,\n        page,\n        limit,\n        totalPages: Math.ceil(total / limit),\n      },\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "findOne",
      "line": 98,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.findUnique"
      ],
      "body": "{\n    const paciente = await this.prisma.paciente.findUnique({\n      where: { id },\n      include: {\n        responsaveis: { omit: { senhaPortal: true } },\n        diagnosticos: true,\n        planosTerapeuticos: {\n          include: {\n            metas: {\n              include: { historicoProgresso: { orderBy: { data: 'desc' }, take: 5 } },\n            },\n          },\n        },\n        _count: {\n          select: {\n            agendamentos: true,\n            prontuarios: true,\n            arquivos: true,\n            laudos: true,\n          },\n        },\n      },\n    });\n\n    if (!paciente) {\n      throw new NotFoundException(`Paciente ${id} não encontrado`);\n    }\n\n    return paciente;\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "update",
      "line": 129,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dto",
          "type": "UpdatePacienteDto",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.paciente.update"
      ],
      "body": "{\n    await this.findOne(id);\n    const { responsaveis, diagnosticos, ...dados } = dto;\n\n    return this.prisma.paciente.update({\n      where: { id },\n      data: {\n        ...dados,\n        ...(dados.dataNascimento && {\n          dataNascimento: new Date(dados.dataNascimento),\n        }),\n      },\n      include: { responsaveis: { omit: { senhaPortal: true } }, diagnosticos: true },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "remove",
      "line": 145,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.paciente.update"
      ],
      "body": "{\n    await this.findOne(id);\n    await this.prisma.paciente.update({\n      where: { id },\n      data: { ativo: false, status: 'INATIVO' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "updateFoto",
      "line": 153,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "caminho",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.paciente.update"
      ],
      "body": "{\n    return this.prisma.paciente.update({\n      where: { id },\n      data: { foto: caminho },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "getProntuarios",
      "line": 160,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.prontuario.findMany"
      ],
      "body": "{\n    return this.prisma.prontuario.findMany({\n      where: { pacienteId: id },\n      include: { profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } } },\n      orderBy: { data: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "getAgendamentos",
      "line": 168,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany"
      ],
      "body": "{\n    return this.prisma.agendamento.findMany({\n      where: { pacienteId: id },\n      include: {\n        profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } },\n        sala: true,\n        frequencia: true,\n      },\n      orderBy: { data: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "getEvolucao",
      "line": 180,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.evolucao.findMany"
      ],
      "body": "{\n    return this.prisma.evolucao.findMany({\n      where: { pacienteId: id },\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "getFinanceiro",
      "line": 187,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findMany"
      ],
      "body": "{\n    return this.prisma.lancamento.findMany({\n      where: { pacienteId: id },\n      orderBy: { criadoEm: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/pacientes/pacientes.service.ts",
      "class": "PacientesService",
      "method": "getTimeline",
      "line": 194,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "Promise.all",
        "this.prisma.prontuario.findMany",
        "this.prisma.avaliacao.findMany",
        "this.prisma.arquivo.findMany",
        "this.prisma.laudo.findMany",
        "[\n      ...prontuarios.map(p => ({ tipo: 'prontuario', data: p.data, dados: p })),\n      ...avaliacoes.map(a => ({ tipo: 'avaliacao', data: a.data, dados: a })),\n      ...arquivos.map(a => ({ tipo: 'arquivo', data: a.criadoEm, dados: a })),\n      ...laudos.map(l => ({ tipo: 'laudo', data: l.criadoEm, dados: l })),\n    ].sort",
        "prontuarios.map",
        "avaliacoes.map",
        "arquivos.map",
        "laudos.map",
        "new Date(b.data).getTime",
        "new Date(a.data).getTime"
      ],
      "body": "{\n    const [prontuarios, avaliacoes, arquivos, laudos] = await Promise.all([\n      this.prisma.prontuario.findMany({\n        where: { pacienteId: id },\n        orderBy: { data: 'desc' },\n        take: 10,\n        select: { id: true, data: true, observacoes: true, profissionalId: true },\n      }),\n      this.prisma.avaliacao.findMany({\n        where: { pacienteId: id },\n        orderBy: { data: 'desc' },\n        take: 5,\n        include: { tipo: true },\n      }),\n      this.prisma.arquivo.findMany({\n        where: { pacienteId: id },\n        orderBy: { criadoEm: 'desc' },\n        take: 5,\n      }),\n      this.prisma.laudo.findMany({\n        where: { pacienteId: id },\n        orderBy: { criadoEm: 'desc' },\n        take: 5,\n        include: { modelo: true },\n      }),\n    ]);\n\n    // Combinar e ordenar por data\n    const timeline = [\n      ...prontuarios.map(p => ({ tipo: 'prontuario', data: p.data, dados: p })),\n      ...avaliacoes.map(a => ({ tipo: 'avaliacao', data: a.data, dados: a })),\n      ...arquivos.map(a => ({ tipo: 'arquivo', data: a.criadoEm, dados: a })),\n      ...laudos.map(l => ({ tipo: 'laudo', data: l.criadoEm, dados: l })),\n    ].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());\n\n    return timeline;\n  }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts",
      "class": "PlanoTerapeuticoController",
      "method": "findByPaciente",
      "line": 7,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/plano-terapeutico/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findByPaciente"
      ],
      "body": "{ return this.service.findByPaciente(id); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts",
      "class": "PlanoTerapeuticoController",
      "method": "create",
      "line": 8,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/plano-terapeutico"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{ return this.service.create(body); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts",
      "class": "PlanoTerapeuticoController",
      "method": "addMeta",
      "line": 9,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/plano-terapeutico/:planoId/metas"
        }
      ],
      "parameters": [
        {
          "name": "planoId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "planoId"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.addMeta"
      ],
      "body": "{ return this.service.addMeta({ ...body, planoId }); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts",
      "class": "PlanoTerapeuticoController",
      "method": "updateMeta",
      "line": 10,
      "routes": [
        {
          "verb": "PATCH",
          "path": "/api/plano-terapeutico/metas/:id/progresso"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ progresso: number; nota?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.updateMeta"
      ],
      "body": "{ return this.service.updateMeta(id, body.progresso, body.nota); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts",
      "class": "PlanoTerapeuticoService",
      "method": "findByPaciente",
      "line": 6,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.planoTerapeutico.findMany"
      ],
      "body": "{ return this.prisma.planoTerapeutico.findMany({ where: { pacienteId: id, ativo: true }, include: { metas: { include: { historicoProgresso: { orderBy: { data: 'desc' }, take: 5 } } } } }); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts",
      "class": "PlanoTerapeuticoService",
      "method": "create",
      "line": 7,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.planoTerapeutico.create"
      ],
      "body": "{ return this.prisma.planoTerapeutico.create({ data }); }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts",
      "class": "PlanoTerapeuticoService",
      "method": "updateMeta",
      "line": 8,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "progresso",
          "type": "number",
          "decorators": []
        },
        {
          "name": "nota",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.historicoProgresso.create",
        "this.prisma.metaTerapeutica.update"
      ],
      "body": "{\n    await this.prisma.historicoProgresso.create({ data: { metaId: id, progresso, nota } });\n    return this.prisma.metaTerapeutica.update({ where: { id }, data: { progresso, status: progresso >= 100 ? 'CONCLUIDO' : 'EM_ANDAMENTO' }, include: { historicoProgresso: { orderBy: { data: 'desc' } } } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts",
      "class": "PlanoTerapeuticoService",
      "method": "addMeta",
      "line": 12,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.metaTerapeutica.create"
      ],
      "body": "{ return this.prisma.metaTerapeutica.create({ data }); }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "baterPonto",
      "line": 14,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ponto/bater"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ latitude?: number; longitude?: number; fotoAuditoriaBase64?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.baterPonto"
      ],
      "body": "{\n    return this.service.baterPonto(user.id, body.latitude, body.longitude, body.fotoAuditoriaBase64);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "getMe",
      "line": 23,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/ponto/me"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getMe"
      ],
      "body": "{\n    return this.service.getMe(user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "solicitarAjuste",
      "line": 29,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ponto/solicitar-ajuste"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ dia: string; entradaSol?: string; saidaSol?: string; justificativa?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.solicitarAjuste"
      ],
      "body": "{\n    return this.service.solicitarAjuste(\n      user.id,\n      body.dia,\n      body.entradaSol,\n      body.saidaSol,\n      body.justificativa,\n    );\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminGetTodos",
      "line": 46,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/ponto/admin/todos"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "inicio",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "inicio"
            }
          ]
        },
        {
          "name": "fim",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "fim"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.adminGetTodos"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.adminGetTodos(inicio, fim);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminGetSolicitacoes",
      "line": 57,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/ponto/admin/solicitacoes"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.adminGetSolicitacoes"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.adminGetSolicitacoes();\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminAvaliarAjuste",
      "line": 64,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ponto/admin/avaliar-ajuste/:id"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ aprovado: boolean }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.adminAvaliarAjuste"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.adminAvaliarAjuste(id, body.aprovado);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminUpdateHorarios",
      "line": 75,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/ponto/admin/usuario/:userId/horarios"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "userId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "userId"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ horariosTrabalho: any; custoValeTransporte?: number }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.adminUpdateHorarios"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.adminUpdateHorarios(userId, body.horariosTrabalho, body.custoValeTransporte);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminGetFeriados",
      "line": 86,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/ponto/admin/feriados"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.getFeriados"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.getFeriados();\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminCreateFeriado",
      "line": 93,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ponto/admin/feriados"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ data: string; descricao: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.createFeriado"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.createFeriado(body.data, body.descricao);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminDeleteFeriado",
      "line": 103,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/ponto/admin/feriados/:id"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.deleteFeriado"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.deleteFeriado(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "adminLancarTransporte",
      "line": 110,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/ponto/admin/lancar-transporte"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        },
        {
          "name": "body",
          "type": "{ mesReferencia: string; diasUteis: number; colaboradorIds: string[] }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.checkAdmin",
        "this.service.adminLancarTransporte"
      ],
      "body": "{\n    this.checkAdmin(user);\n    return this.service.adminLancarTransporte(body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.controller.ts",
      "class": "PontoController",
      "method": "checkAdmin",
      "line": 120,
      "routes": [],
      "parameters": [
        {
          "name": "user",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "adminRoles.includes"
      ],
      "body": "{\n    const adminRoles = ['ADMINISTRADOR', 'DIRETOR'];\n    if (!adminRoles.includes(user.perfil)) {\n      throw new ForbiddenException('Acesso restrito para administradores.');\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "getStartOfDay",
      "line": 10,
      "routes": [],
      "parameters": [
        {
          "name": "date",
          "type": "Date",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "start.setHours"
      ],
      "body": "{\n    const start = new Date(date);\n    start.setHours(0, 0, 0, 0);\n    return start;\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "saveBase64Selfie",
      "line": 16,
      "routes": [],
      "parameters": [
        {
          "name": "base64Data",
          "type": "string",
          "decorators": []
        },
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "join",
        "process.cwd",
        "fs.existsSync",
        "fs.mkdirSync",
        "base64Data.replace",
        "Buffer.from",
        "Date.now",
        "join",
        "fs.writeFileSync",
        "console.error"
      ],
      "body": "{\n    try {\n      const dir = join(process.cwd(), 'storage/pontos');\n      if (!fs.existsSync(dir)) {\n        fs.mkdirSync(dir, { recursive: true });\n      }\n      const base64Image = base64Data.replace(/^data:image\\/\\w+;base64,/, '');\n      const buffer = Buffer.from(base64Image, 'base64');\n      const filename = `selfie-${usuarioId}-${Date.now()}.png`;\n      const filepath = join(dir, filename);\n      fs.writeFileSync(filepath, buffer);\n      return `/storage/pontos/${filename}`;\n    } catch (e) {\n      console.error('Erro ao salvar selfie do ponto:', e);\n      return '';\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "baterPonto",
      "line": 34,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "latitude",
          "type": "number",
          "decorators": []
        },
        {
          "name": "longitude",
          "type": "number",
          "decorators": []
        },
        {
          "name": "fotoAuditoriaBase64",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.getStartOfDay",
        "this.saveBase64Selfie",
        "this.prisma.registroPonto.findFirst",
        "this.prisma.registroPonto.create",
        "this.prisma.registroPonto.update"
      ],
      "body": "{\n    const now = new Date();\n    const startOfToday = this.getStartOfDay(now);\n    let fotoUrl: string | null = null;\n    if (fotoAuditoriaBase64) {\n      fotoUrl = this.saveBase64Selfie(fotoAuditoriaBase64, usuarioId);\n    }\n\n    // Encontra ou cria o registro para o dia de hoje\n    let registro = await this.prisma.registroPonto.findFirst({\n      where: {\n        usuarioId,\n        data: startOfToday,\n      },\n    });\n\n    if (!registro) {\n      // Primeiro ponto do dia (Entrada)\n      registro = await this.prisma.registroPonto.create({\n        data: {\n          usuarioId,\n          data: startOfToday,\n          entrada: now,\n          status: 'NORMAL',\n          latitude,\n          longitude,\n          fotoAuditoria: fotoUrl,\n        },\n      });\n      return { message: 'Entrada registrada com sucesso!', registro };\n    } else if (registro.entrada && !registro.saida) {\n      // Segundo ponto do dia (Saída)\n      registro = await this.prisma.registroPonto.update({\n        where: { id: registro.id },\n        data: {\n          saida: now,\n          latitude,\n          longitude,\n          fotoAuditoria: fotoUrl || registro.fotoAuditoria,\n        },\n      });\n      return { message: 'Saída registrada com sucesso!', registro };\n    } else {\n      throw new ConflictException('Você já registrou a entrada e a saída hoje. Solicite um ajuste de ponto se necessário.');\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "getMe",
      "line": 86,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "startOfMonth.setDate",
        "startOfMonth.setHours",
        "this.prisma.registroPonto.findMany"
      ],
      "body": "{\n    const startOfMonth = new Date();\n    startOfMonth.setDate(1);\n    startOfMonth.setHours(0, 0, 0, 0);\n\n    return this.prisma.registroPonto.findMany({\n      where: {\n        usuarioId,\n        data: { gte: startOfMonth },\n      },\n      orderBy: { data: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "solicitarAjuste",
      "line": 100,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "dia",
          "type": "string",
          "decorators": []
        },
        {
          "name": "entradaSol",
          "type": "string",
          "decorators": []
        },
        {
          "name": "saidaSol",
          "type": "string",
          "decorators": []
        },
        {
          "name": "justificativa",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.registroPonto.findFirst",
        "this.prisma.registroPonto.create",
        "this.prisma.registroPonto.update"
      ],
      "body": "{\n    const targetDay = new Date(dia + 'T00:00:00');\n    \n    // Verifica se já existe um registro para o dia\n    let registro = await this.prisma.registroPonto.findFirst({\n      where: {\n        usuarioId,\n        data: targetDay,\n      },\n    });\n\n    const dataUpdate: any = {\n      status: 'SOLICITADO',\n      justificativa,\n      entradaSol: entradaSol ? new Date(entradaSol) : null,\n      saidaSol: saidaSol ? new Date(saidaSol) : null,\n    };\n\n    if (!registro) {\n      // Cria um registro com status de solicitação\n      registro = await this.prisma.registroPonto.create({\n        data: {\n          usuarioId,\n          data: targetDay,\n          ...dataUpdate,\n        },\n      });\n    } else {\n      // Atualiza o registro existente para pendente de aprovação\n      registro = await this.prisma.registroPonto.update({\n        where: { id: registro.id },\n        data: dataUpdate,\n      });\n    }\n\n    return { message: 'Solicitação de ajuste enviada para análise do administrador.', registro };\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "adminGetTodos",
      "line": 146,
      "routes": [],
      "parameters": [
        {
          "name": "inicio",
          "type": "string",
          "decorators": []
        },
        {
          "name": "fim",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.registroPonto.findMany"
      ],
      "body": "{\n    const whereClause: any = {};\n    if (inicio && fim) {\n      whereClause.data = {\n        gte: new Date(inicio + 'T00:00:00'),\n        lte: new Date(fim + 'T23:59:59'),\n      };\n    }\n\n    return this.prisma.registroPonto.findMany({\n      where: whereClause,\n      include: {\n        usuario: {\n          select: {\n            id: true,\n            nome: true,\n            email: true,\n            perfil: true,\n            tipoContrato: true,\n            salarioBase: true,\n            cargaHoraria: true,\n            horariosTrabalho: true,\n          },\n        },\n      },\n      orderBy: [{ data: 'desc' }, { usuario: { nome: 'asc' } }],\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "adminGetSolicitacoes",
      "line": 175,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.registroPonto.findMany"
      ],
      "body": "{\n    return this.prisma.registroPonto.findMany({\n      where: { status: 'SOLICITADO' },\n      include: {\n        usuario: {\n          select: {\n            id: true,\n            nome: true,\n            email: true,\n            perfil: true,\n          },\n        },\n      },\n      orderBy: { data: 'desc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "adminAvaliarAjuste",
      "line": 192,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "aprovado",
          "type": "boolean",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.registroPonto.findUnique",
        "this.prisma.registroPonto.update",
        "this.prisma.registroPonto.update"
      ],
      "body": "{\n    const registro = await this.prisma.registroPonto.findUnique({\n      where: { id },\n    });\n\n    if (!registro) throw new NotFoundException('Registro de ponto não encontrado');\n\n    if (aprovado) {\n      return this.prisma.registroPonto.update({\n        where: { id },\n        data: {\n          status: 'APROVADO',\n          entrada: registro.entradaSol || registro.entrada,\n          saida: registro.saidaSol || registro.saida,\n        },\n      });\n    } else {\n      return this.prisma.registroPonto.update({\n        where: { id },\n        data: {\n          status: 'REJEITADO',\n        },\n      });\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "adminUpdateHorarios",
      "line": 218,
      "routes": [],
      "parameters": [
        {
          "name": "userId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "horariosTrabalho",
          "type": "any",
          "decorators": []
        },
        {
          "name": "custoValeTransporte",
          "type": "number",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.update"
      ],
      "body": "{\n    return this.prisma.usuario.update({\n      where: { id: userId },\n      data: {\n        horariosTrabalho,\n        ...(custoValeTransporte !== undefined && { custoValeTransporte }),\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "getFeriados",
      "line": 233,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.feriado.findMany"
      ],
      "body": "{\n    return this.prisma.feriado.findMany({\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "createFeriado",
      "line": 239,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "string",
          "decorators": []
        },
        {
          "name": "descricao",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.feriado.findUnique",
        "this.prisma.feriado.create"
      ],
      "body": "{\n    const holidayDate = new Date(data + 'T00:00:00');\n    \n    const exists = await this.prisma.feriado.findUnique({\n      where: { data: holidayDate },\n    });\n    if (exists) throw new ConflictException('Feriado já cadastrado nesta data');\n\n    return this.prisma.feriado.create({\n      data: {\n        data: holidayDate,\n        descricao,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "deleteFeriado",
      "line": 255,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.feriado.delete"
      ],
      "body": "{\n    return this.prisma.feriado.delete({\n      where: { id },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/ponto/ponto.service.ts",
      "class": "PontoService",
      "method": "adminLancarTransporte",
      "line": 262,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "{\n    mesReferencia: string; // Ex: \"06/2026\"\n    diasUteis: number;\n    colaboradorIds: string[];\n  }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique",
        "Number",
        "this.prisma.lancamento.create",
        "custoVTDiario.toFixed",
        "launchedExpenses.push"
      ],
      "body": "{\n    const { mesReferencia, diasUteis, colaboradorIds } = data;\n    const launchedExpenses: any[] = [];\n\n    for (const colabId of colaboradorIds) {\n      const colab = await this.prisma.usuario.findUnique({\n        where: { id: colabId },\n      });\n\n      if (colab && colab.tipoContrato === 'CLT') {\n        const custoVTDiario = colab.custoValeTransporte ? Number(colab.custoValeTransporte) : 10;\n        const totalPagar = custoVTDiario * diasUteis;\n\n        if (totalPagar > 0) {\n          const despesa = await this.prisma.lancamento.create({\n            data: {\n              tipo: 'DESPESA',\n              descricao: `[Vale Transporte] Liberação Ref: ${mesReferencia} - ${colab.nome}`,\n              valor: totalPagar,\n              formaPagamento: 'TRANSFERENCIA',\n              status: 'PENDENTE',\n              vencimento: new Date(),\n              observacoes: `Liberação de VT: ${diasUteis} dias úteis calculados a R$ ${custoVTDiario.toFixed(2)}/dia.`,\n            },\n          });\n          launchedExpenses.push(despesa);\n        }\n      }\n    }\n\n    return {\n      message: `${launchedExpenses.length} lançamentos de Vale-Transporte gerados com sucesso no financeiro.`,\n      lançamentos: launchedExpenses,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.controller.ts",
      "class": "ProfissionaisController",
      "method": "findAll",
      "line": 12,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/profissionais"
        }
      ],
      "parameters": [
        {
          "name": "user",
          "type": "{ perfil: string }",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findAll",
        "items.map"
      ],
      "body": "{\n    const items = await this.service.findAll();\n    return user.perfil === 'PAIS' ? items.map(p => ({ id: p.id, nome: p.nome, especialidade: p.especialidade, foto: p.foto, usuario: { nome: p.nome } })) : items;\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.controller.ts",
      "class": "ProfissionaisController",
      "method": "findOne",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/profissionais/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findOne"
      ],
      "body": "{ return this.service.findOne(id); }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.controller.ts",
      "class": "ProfissionaisController",
      "method": "create",
      "line": 17,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/profissionais"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{ return this.service.create(body); }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.controller.ts",
      "class": "ProfissionaisController",
      "method": "update",
      "line": 18,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/profissionais/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.update"
      ],
      "body": "{ return this.service.update(id, body); }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.controller.ts",
      "class": "ProfissionaisController",
      "method": "getAgenda",
      "line": 20,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/profissionais/:id/agenda"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "inicio",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "inicio"
            }
          ]
        },
        {
          "name": "fim",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "fim"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getAgenda"
      ],
      "body": "{ return this.service.getAgenda(id, inicio, fim); }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.service.ts",
      "class": "ProfissionaisService",
      "method": "findAll",
      "line": 9,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.profissional.findMany",
        "profissionais.map",
        "Number",
        "Number",
        "p.salas.map"
      ],
      "body": "{\n    const profissionais = await this.prisma.profissional.findMany({\n      where: { ativo: true },\n      include: {\n        usuario: { select: { id: true, nome: true, email: true, foto: true } },\n        salas: { include: { sala: { select: { id: true, nome: true } } } },\n      },\n      orderBy: { usuario: { nome: 'asc' } },\n    });\n\n    // Map to a clean shape for the frontend\n    return profissionais.map((p) => ({\n      id: p.id,\n      usuarioId: p.usuarioId,\n      nome: p.usuario.nome,\n      email: p.usuario.email,\n      foto: p.usuario.foto,\n      tipo: p.tipo,\n      especialidade: p.especialidade,\n      especialidades: p.especialidades,\n      registro: p.registro,\n      orgaoRegistro: p.orgaoRegistro,\n      bio: p.bio,\n      formacao: p.formacao,\n      cor: p.cor,\n      ativo: p.ativo,\n      telefone: p.telefone,\n      cep: p.cep,\n      logradouro: p.logradouro,\n      numero: p.numero,\n      complemento: p.complemento,\n      bairro: p.bairro,\n      cidade: p.cidade,\n      uf: p.uf,\n      cpfCnpj: p.cpfCnpj,\n      tipoContrato: p.tipoContrato,\n      cargaHoraria: p.cargaHoraria,\n      salarioBase: p.salarioBase ? Number(p.salarioBase) : null,\n      comissaoPorcentagem: p.comissaoPorcentagem ? Number(p.comissaoPorcentagem) : null,\n      chavePix: p.chavePix,\n      horariosTrabalho: p.horariosTrabalho,\n      salas: p.salas.map((s) => s.sala.nome),\n    }));\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.service.ts",
      "class": "ProfissionaisService",
      "method": "findOne",
      "line": 54,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.profissional.findUnique"
      ],
      "body": "{\n    const prof = await this.prisma.profissional.findUnique({\n      where: { id },\n      include: {\n        usuario: { select: { id: true, nome: true, email: true, foto: true } },\n        salas: { include: { sala: true } },\n        bloqueios: { where: { fim: { gte: new Date() } }, orderBy: { inicio: 'asc' } },\n      },\n    });\n    if (!prof) throw new NotFoundException('Profissional não encontrado');\n    return prof;\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.service.ts",
      "class": "ProfissionaisService",
      "method": "create",
      "line": 68,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "{\n    nome: string;\n    email: string;\n    senha?: string;\n    tipo: string;\n    especialidade?: string;\n    especialidades?: string[];\n    registro?: string;\n    orgaoRegistro?: string;\n    bio?: string;\n    formacao?: string;\n    cor?: string;\n    telefone?: string;\n    cep?: string;\n    logradouro?: string;\n    numero?: string;\n    complemento?: string;\n    bairro?: string;\n    cidade?: string;\n    uf?: string;\n    cpfCnpj?: string;\n    tipoContrato?: string;\n    cargaHoraria?: string;\n    salarioBase?: number;\n    comissaoPorcentagem?: number;\n    chavePix?: string;\n    horariosTrabalho?: any;\n  }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique",
        "this.prisma.$transaction",
        "bcrypt.hash",
        "tx.usuario.create",
        "tx.profissional.create"
      ],
      "body": "{\n    // Check if email already exists\n    const existing = await this.prisma.usuario.findUnique({ where: { email: data.email } });\n    if (existing) throw new ConflictException('Email já cadastrado no sistema.');\n\n    const { nome, email, senha = 'Conectar@2026', tipo, especialidade, especialidades,\n      registro, orgaoRegistro, bio, formacao, cor, telefone, cep, logradouro, numero,\n      complemento, bairro, cidade, uf, cpfCnpj, tipoContrato, cargaHoraria,\n      salarioBase, comissaoPorcentagem, chavePix, horariosTrabalho } = data;\n\n    // Create usuario + profissional in a transaction\n    const result = await this.prisma.$transaction(async (tx) => {\n      const hash = await bcrypt.hash(senha, 10);\n\n      const usuario = await tx.usuario.create({\n        data: {\n          nome,\n          email,\n          senha: hash,\n          perfil: 'PSICOLOGO', // Default, can be updated\n        },\n      });\n\n      const profissional = await tx.profissional.create({\n        data: {\n          usuarioId: usuario.id,\n          tipo: tipo as any,\n          especialidade: especialidade || null,\n          especialidades: especialidades || [],\n          registro: registro || null,\n          orgaoRegistro: orgaoRegistro || null,\n          bio: bio || null,\n          formacao: formacao || null,\n          cor: cor || '#7c3aed',\n          telefone: telefone || null,\n          cep: cep || null,\n          logradouro: logradouro || null,\n          numero: numero || null,\n          complemento: complemento || null,\n          bairro: bairro || null,\n          cidade: cidade || null,\n          uf: uf || null,\n          cpfCnpj: cpfCnpj || null,\n          tipoContrato: tipoContrato || 'CLT',\n          cargaHoraria: cargaHoraria || null,\n          salarioBase: salarioBase ? salarioBase : null,\n          comissaoPorcentagem: comissaoPorcentagem ? comissaoPorcentagem : null,\n          chavePix: chavePix || null,\n          horariosTrabalho: horariosTrabalho || null,\n        },\n        include: {\n          usuario: { select: { id: true, nome: true, email: true } },\n        },\n      });\n\n      return profissional;\n    });\n\n    return result;\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.service.ts",
      "class": "ProfissionaisService",
      "method": "update",
      "line": 156,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.profissional.findUnique",
        "this.prisma.usuario.update",
        "this.prisma.profissional.update"
      ],
      "body": "{\n    await this.findOne(id);\n    const { nome, email, foto, ...profData } = data;\n\n    // Update usuario name/email if provided\n    if (nome || email || foto) {\n      const prof = await this.prisma.profissional.findUnique({ where: { id } });\n      if (!prof) throw new NotFoundException('Profissional não encontrado');\n      await this.prisma.usuario.update({\n        where: { id: prof.usuarioId },\n        data: { ...(nome ? { nome } : {}), ...(email ? { email } : {}), ...(foto ? { foto } : {}) },\n      });\n    }\n\n    return this.prisma.profissional.update({ where: { id }, data: profData });\n  }"
    },
    {
      "file": "apps/backend/src/modules/profissionais/profissionais.service.ts",
      "class": "ProfissionaisService",
      "method": "getAgenda",
      "line": 173,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "inicio",
          "type": "string",
          "decorators": []
        },
        {
          "name": "fim",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany"
      ],
      "body": "{\n    return this.prisma.agendamento.findMany({\n      where: {\n        profissionalId: id,\n        data: { gte: new Date(inicio), lte: new Date(fim) },\n      },\n      include: {\n        paciente: { select: { id: true, nome: true, foto: true } },\n        sala: true,\n        frequencia: true,\n      },\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.controller.ts",
      "class": "ProntuariosController",
      "method": "findByPaciente",
      "line": 18,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/prontuarios/paciente/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findByPaciente"
      ],
      "body": "{\n    return this.service.findByPaciente(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.controller.ts",
      "class": "ProntuariosController",
      "method": "findOne",
      "line": 21,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/prontuarios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findOne"
      ],
      "body": "{\n    return this.service.findOne(id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.controller.ts",
      "class": "ProntuariosController",
      "method": "create",
      "line": 24,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/prontuarios"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "req",
          "type": "any",
          "decorators": [
            {
              "name": "Req",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{\n    return this.service.create(body, req.user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.controller.ts",
      "class": "ProntuariosController",
      "method": "update",
      "line": 27,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/prontuarios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.update"
      ],
      "body": "{\n    return this.service.update(id, body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.service.ts",
      "class": "ProntuariosService",
      "method": "findByPaciente",
      "line": 8,
      "routes": [],
      "parameters": [
        {
          "name": "pacienteId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.prontuario.findMany"
      ],
      "body": "{\n    return this.prisma.prontuario.findMany({\n      where: { pacienteId },\n      include: {\n        profissional: {\n          include: { usuario: { select: { nome: true, foto: true } } },\n        },\n      },\n      orderBy: { data: \"desc\" },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.service.ts",
      "class": "ProntuariosService",
      "method": "create",
      "line": 20,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        },
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.profissional.findUnique",
        "this.prisma.paciente.findUnique",
        "Number.isFinite",
        "new Date(dataSessao).getTime",
        "this.prisma.prontuario.create"
      ],
      "body": "{\n    const profissional = await this.prisma.profissional.findUnique({\n      where: { usuarioId },\n      select: { id: true },\n    });\n    if (!profissional)\n      throw new BadRequestException(\n        \"O usuário precisa estar vinculado a um profissional para registrar uma evolução.\",\n      );\n    const {\n      pacienteId,\n      agendamentoId,\n      data: dataSessao,\n      queixaPrincipal,\n      objetivosSessao,\n      atividadesRealizadas,\n      resultados,\n      comportamento,\n      orientacoesPais,\n      proximaMeta,\n      observacoes,\n      dadosExtra,\n    } = data;\n    if (!pacienteId) throw new BadRequestException(\"Selecione um paciente.\");\n    const paciente = await this.prisma.paciente.findUnique({\n      where: { id: pacienteId },\n      select: { id: true },\n    });\n    if (!paciente) throw new BadRequestException(\"Paciente não encontrado.\");\n    if (dataSessao && !Number.isFinite(new Date(dataSessao).getTime())) throw new BadRequestException(\"Data da sessão inválida.\");\n    const values = {\n      pacienteId,\n      profissionalId: profissional.id,\n      agendamentoId,\n      queixaPrincipal,\n      objetivosSessao,\n      atividadesRealizadas,\n      resultados,\n      comportamento,\n      orientacoesPais,\n      proximaMeta,\n      observacoes,\n      dadosExtra,\n      ...(dataSessao ? { data: new Date(dataSessao) } : {}),\n    };\n    return this.prisma.prontuario.create({\n      data: values,\n      include: { profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } } },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.service.ts",
      "class": "ProntuariosService",
      "method": "update",
      "line": 71,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.prontuario.update"
      ],
      "body": "{\n    return this.prisma.prontuario.update({ where: { id }, data });\n  }"
    },
    {
      "file": "apps/backend/src/modules/prontuarios/prontuarios.service.ts",
      "class": "ProntuariosService",
      "method": "findOne",
      "line": 75,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.prontuario.findUnique"
      ],
      "body": "{\n    return this.prisma.prontuario.findUnique({\n      where: { id },\n      include: {\n        paciente: true,\n        profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } },\n        agendamento: true,\n      },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.controller.ts",
      "class": "RelatoriosController",
      "method": "getPacientesReport",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/relatorios/pacientes"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.relatoriosService.getPacientesReport"
      ],
      "body": "{\n    return this.relatoriosService.getPacientesReport();\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.controller.ts",
      "class": "RelatoriosController",
      "method": "getFinanceiroReport",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/relatorios/financeiro"
        }
      ],
      "parameters": [
        {
          "name": "de",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "de"
            }
          ]
        },
        {
          "name": "ate",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "ate"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.relatoriosService.getFinanceiroReport"
      ],
      "body": "{\n    const dataDe = de ? new Date(de) : undefined;\n    const dataAte = ate ? new Date(ate) : undefined;\n    return this.relatoriosService.getFinanceiroReport(dataDe, dataAte);\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.controller.ts",
      "class": "RelatoriosController",
      "method": "getAtendimentosReport",
      "line": 26,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/relatorios/atendimentos"
        }
      ],
      "parameters": [
        {
          "name": "de",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "de"
            }
          ]
        },
        {
          "name": "ate",
          "type": "string",
          "decorators": [
            {
              "name": "Query",
              "arg": "ate"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.relatoriosService.getAtendimentosReport"
      ],
      "body": "{\n    const dataDe = de ? new Date(de) : undefined;\n    const dataAte = ate ? new Date(ate) : undefined;\n    return this.relatoriosService.getAtendimentosReport(dataDe, dataAte);\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.service.ts",
      "class": "RelatoriosService",
      "method": "getPacientesReport",
      "line": 8,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.paciente.count",
        "this.prisma.paciente.groupBy",
        "this.prisma.paciente.groupBy"
      ],
      "body": "{\n    const total = await this.prisma.paciente.count();\n    const porStatus = await this.prisma.paciente.groupBy({\n      by: ['status'],\n      _count: { id: true },\n    });\n    const porSexo = await this.prisma.paciente.groupBy({\n      by: ['sexo'],\n      _count: { id: true },\n    });\n\n    return { total, porStatus, porSexo };\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.service.ts",
      "class": "RelatoriosService",
      "method": "getFinanceiroReport",
      "line": 22,
      "routes": [],
      "parameters": [
        {
          "name": "de",
          "type": "Date",
          "decorators": []
        },
        {
          "name": "ate",
          "type": "Date",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.lancamento.findMany",
        "lancamentos\n      .filter((l) => l.tipo === 'RECEITA' && l.status === 'PAGO')\n      .reduce",
        "lancamentos\n      .filter",
        "Number",
        "lancamentos\n      .filter((l) => l.tipo === 'DESPESA' && l.status === 'PAGO')\n      .reduce",
        "lancamentos\n      .filter",
        "Number",
        "lancamentos\n      .filter((l) => l.tipo === 'RECEITA' && l.status === 'PENDENTE')\n      .reduce",
        "lancamentos\n      .filter",
        "Number"
      ],
      "body": "{\n    const whereClause: any = {};\n    if (de || ate) {\n      whereClause.vencimento = {};\n      if (de) whereClause.vencimento.gte = de;\n      if (ate) whereClause.vencimento.lte = ate;\n    }\n\n    const lancamentos = await this.prisma.lancamento.findMany({\n      where: whereClause,\n    });\n\n    const totalReceitas = lancamentos\n      .filter((l) => l.tipo === 'RECEITA' && l.status === 'PAGO')\n      .reduce((sum, l) => sum + Number(l.valor), 0);\n\n    const totalDespesas = lancamentos\n      .filter((l) => l.tipo === 'DESPESA' && l.status === 'PAGO')\n      .reduce((sum, l) => sum + Number(l.valor), 0);\n\n    const pendenteReceitas = lancamentos\n      .filter((l) => l.tipo === 'RECEITA' && l.status === 'PENDENTE')\n      .reduce((sum, l) => sum + Number(l.valor), 0);\n\n    return {\n      totalReceitas,\n      totalDespesas,\n      saldo: totalReceitas - totalDespesas,\n      pendenteReceitas,\n    };\n  }"
    },
    {
      "file": "apps/backend/src/modules/relatorios/relatorios.service.ts",
      "class": "RelatoriosService",
      "method": "getAtendimentosReport",
      "line": 54,
      "routes": [],
      "parameters": [
        {
          "name": "de",
          "type": "Date",
          "decorators": []
        },
        {
          "name": "ate",
          "type": "Date",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany",
        "agendamentos.reduce"
      ],
      "body": "{\n    const whereClause: any = {};\n    if (de || ate) {\n      whereClause.data = {};\n      if (de) whereClause.data.gte = de;\n      if (ate) whereClause.data.lte = ate;\n    }\n\n    const agendamentos = await this.prisma.agendamento.findMany({\n      where: whereClause,\n    });\n\n    const total = agendamentos.length;\n    const porStatus = agendamentos.reduce((acc: any, curr) => {\n      acc[curr.status] = (acc[curr.status] || 0) + 1;\n      return acc;\n    }, {});\n\n    return { total, porStatus };\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "findAll",
      "line": 11,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/salas"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.service.findAll"
      ],
      "body": "{ return this.service.findAll(); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "findOne",
      "line": 12,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/salas/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.findOne"
      ],
      "body": "{ return this.service.findOne(id); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "create",
      "line": 13,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/salas"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.create"
      ],
      "body": "{ return this.service.create(body); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "update",
      "line": 14,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/salas/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.update"
      ],
      "body": "{ return this.service.update(id, body); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "remove",
      "line": 15,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/salas/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.deleteSala"
      ],
      "body": "{ return this.service.deleteSala(id); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "updateStatus",
      "line": 16,
      "routes": [
        {
          "verb": "PATCH",
          "path": "/api/salas/:id/status"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.updateStatus"
      ],
      "body": "{ return this.service.updateStatus(id, body.status); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "getOcupacao",
      "line": 17,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/salas/:id/ocupacao-hoje"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.getOcupacaoHoje"
      ],
      "body": "{ return this.service.getOcupacaoHoje(id); }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "addAlocacao",
      "line": 20,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/salas/:id/alocacoes"
        }
      ],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.addAlocacao"
      ],
      "body": "{\n    return this.service.addAlocacao(salaId, body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "updateAlocacao",
      "line": 25,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/salas/:id/alocacoes/:alocId"
        }
      ],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "alocId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "alocId"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.updateAlocacao"
      ],
      "body": "{\n    return this.service.updateAlocacao(salaId, alocId, body);\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.controller.ts",
      "class": "SalasController",
      "method": "deleteAlocacao",
      "line": 34,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/salas/:id/alocacoes/:alocId"
        }
      ],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "alocId",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "alocId"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.service.deleteAlocacao"
      ],
      "body": "{\n    return this.service.deleteAlocacao(salaId, alocId);\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "findAll",
      "line": 10,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.sala.findMany",
        "Promise.all",
        "salas.map",
        "this.prisma.agendamento.findMany",
        "new Date(hoje).setHours",
        "new Date(hoje).setHours",
        "agendaHoje.map",
        "new Date(ag.data).toLocaleTimeString",
        "new Date(ag.dataFim).toLocaleTimeString",
        "sala.alocacoes.map"
      ],
      "body": "{\n    const salas = await this.prisma.sala.findMany({\n      where: { ativa: true },\n      include: {\n        profissionais: {\n          include: {\n            profissional: { include: { usuario: { select: { nome: true } } } }\n          }\n        },\n        alocacoes: {\n          where: { ativo: true },\n          include: {\n            profissional: { include: { usuario: { select: { nome: true } } } }\n          }\n        },\n      },\n      orderBy: { nome: 'asc' },\n    });\n\n    // For each sala, also fetch today's appointments\n    const hoje = new Date();\n    const result = await Promise.all(\n      salas.map(async (sala) => {\n        const agendaHoje = await this.prisma.agendamento.findMany({\n          where: {\n            salaId: sala.id,\n            data: {\n              gte: new Date(new Date(hoje).setHours(0, 0, 0, 0)),\n              lte: new Date(new Date(hoje).setHours(23, 59, 59, 999)),\n            },\n          },\n          include: {\n            paciente: { select: { nome: true } },\n            profissional: { include: { usuario: { select: { nome: true } } } },\n          },\n          orderBy: { data: 'asc' },\n        });\n\n        return {\n          ...sala,\n          agendaHoje: agendaHoje.map((ag) => ({\n            id: ag.id,\n            horario: new Date(ag.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) +\n              ' - ' + new Date(ag.dataFim).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),\n            paciente: ag.paciente.nome,\n            profissional: ag.profissional.usuario.nome,\n          })),\n          // Map alocacoes to a clean shape for the frontend\n          alocacoes: sala.alocacoes.map((a) => ({\n            id: a.id,\n            profissional: a.profissional.usuario.nome,\n            profissionalId: a.profissionalId,\n            diasSemana: a.diasSemana,\n            horarioInicio: a.horarioInicio,\n            horarioFim: a.horarioFim,\n          })),\n        };\n      })\n    );\n\n    return result;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "findOne",
      "line": 73,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.sala.findUnique"
      ],
      "body": "{\n    const sala = await this.prisma.sala.findUnique({\n      where: { id },\n      include: {\n        profissionais: { include: { profissional: { include: { usuario: { select: { id: true, nome: true, email: true, foto: true } } } } } },\n        alocacoes: {\n          where: { ativo: true },\n          include: { profissional: { include: { usuario: { select: { nome: true } } } } }\n        },\n      }\n    });\n    if (!sala) throw new NotFoundException('Sala não encontrada');\n    return sala;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "create",
      "line": 88,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.sala.create"
      ],
      "body": "{\n    const { alocacoes, agendaHoje, ...salaData } = data;\n    return this.prisma.sala.create({ data: salaData });\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "update",
      "line": 93,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.sala.update",
        "this.gateway.emitSalaAtualizada"
      ],
      "body": "{\n    await this.findOne(id);\n    const { alocacoes, agendaHoje, ...salaData } = data;\n    const sala = await this.prisma.sala.update({ where: { id }, data: salaData });\n    this.gateway.emitSalaAtualizada(sala);\n    return sala;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "updateStatus",
      "line": 101,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "status",
          "type": "StatusSala",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.sala.update",
        "this.gateway.emitSalaAtualizada"
      ],
      "body": "{\n    const sala = await this.prisma.sala.update({ where: { id }, data: { status } });\n    this.gateway.emitSalaAtualizada(sala);\n    return sala;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "deleteSala",
      "line": 107,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.sala.update"
      ],
      "body": "{\n    await this.findOne(id);\n    return this.prisma.sala.update({ where: { id }, data: { ativa: false } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "addAlocacao",
      "line": 113,
      "routes": [],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "{\n    profissionalId: string;\n    diasSemana: string[];\n    horarioInicio: string;\n    horarioFim: string;\n  }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.salaAlocacao.create",
        "this.gateway.emitSalaAtualizada"
      ],
      "body": "{\n    await this.findOne(salaId);\n    const alocacao = await this.prisma.salaAlocacao.create({\n      data: { salaId, ...data },\n      include: { profissional: { include: { usuario: { select: { nome: true } } } } }\n    });\n    this.gateway.emitSalaAtualizada({ salaId });\n    return alocacao;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "updateAlocacao",
      "line": 128,
      "routes": [],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "alocacaoId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "{\n    profissionalId?: string;\n    diasSemana?: string[];\n    horarioInicio?: string;\n    horarioFim?: string;\n  }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.salaAlocacao.update",
        "this.gateway.emitSalaAtualizada"
      ],
      "body": "{\n    const alocacao = await this.prisma.salaAlocacao.update({\n      where: { id: alocacaoId },\n      data,\n      include: { profissional: { include: { usuario: { select: { nome: true } } } } }\n    });\n    this.gateway.emitSalaAtualizada({ salaId });\n    return alocacao;\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "deleteAlocacao",
      "line": 143,
      "routes": [],
      "parameters": [
        {
          "name": "salaId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "alocacaoId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.salaAlocacao.update"
      ],
      "body": "{\n    return this.prisma.salaAlocacao.update({\n      where: { id: alocacaoId },\n      data: { ativo: false },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/salas/salas.service.ts",
      "class": "SalasService",
      "method": "getOcupacaoHoje",
      "line": 150,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.agendamento.findMany",
        "new Date(hoje).setHours",
        "new Date(hoje).setHours"
      ],
      "body": "{\n    const hoje = new Date();\n    return this.prisma.agendamento.findMany({\n      where: {\n        salaId: id,\n        data: {\n          gte: new Date(new Date(hoje).setHours(0, 0, 0, 0)),\n          lte: new Date(new Date(hoje).setHours(23, 59, 59, 999))\n        }\n      },\n      include: {\n        paciente: { select: { nome: true } },\n        profissional: { include: { usuario: { select: { nome: true } } } }\n      },\n      orderBy: { data: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "findAll",
      "line": 12,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/usuarios"
        }
      ],
      "parameters": [],
      "public": false,
      "calls": [
        "this.usuariosService.findAll"
      ],
      "body": "{ return this.usuariosService.findAll(); }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "findOne",
      "line": 16,
      "routes": [
        {
          "verb": "GET",
          "path": "/api/usuarios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosService.findOne"
      ],
      "body": "{ return this.usuariosService.findOne(id); }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "create",
      "line": 20,
      "routes": [
        {
          "verb": "POST",
          "path": "/api/usuarios"
        }
      ],
      "parameters": [
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosService.create"
      ],
      "body": "{ return this.usuariosService.create(body); }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "update",
      "line": 24,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/usuarios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "any",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosService.update"
      ],
      "body": "{ return this.usuariosService.update(id, body); }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "changePassword",
      "line": 28,
      "routes": [
        {
          "verb": "PUT",
          "path": "/api/usuarios/:id/senha"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        },
        {
          "name": "body",
          "type": "{ novaSenha: string; senhaAtual?: string }",
          "decorators": [
            {
              "name": "Body",
              "arg": ""
            }
          ]
        },
        {
          "name": "user",
          "type": "{ id: string }",
          "decorators": [
            {
              "name": "CurrentUser",
              "arg": ""
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosService.changePassword"
      ],
      "body": "{\n    return this.usuariosService.changePassword(id, body.novaSenha, body.senhaAtual, id === user.id);\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.controller.ts",
      "class": "UsuariosController",
      "method": "remove",
      "line": 34,
      "routes": [
        {
          "verb": "DELETE",
          "path": "/api/usuarios/:id"
        }
      ],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": [
            {
              "name": "Param",
              "arg": "id"
            }
          ]
        }
      ],
      "public": false,
      "calls": [
        "this.usuariosService.remove"
      ],
      "body": "{ return this.usuariosService.remove(id); }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "findAll",
      "line": 10,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.prisma.usuario.findMany"
      ],
      "body": "{\n    return this.prisma.usuario.findMany({\n      where: { ativo: true },\n      select: {\n        id: true, nome: true, email: true, perfil: true,\n        foto: true, ultimoLogin: true, criadoEm: true,\n        telefone: true, cpfCnpj: true, tipoContrato: true,\n        salarioBase: true, cargaHoraria: true, chavePix: true,\n        profissional: { select: { id: true, tipo: true, especialidade: true } },\n      },\n      orderBy: { nome: 'asc' },\n    });\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "findOne",
      "line": 24,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique"
      ],
      "body": "{\n    const usuario = await this.prisma.usuario.findUnique({\n      where: { id },\n      include: { profissional: true },\n    });\n    if (!usuario) throw new NotFoundException('Usuário não encontrado');\n    const { senha, ...rest } = usuario;\n    return rest;\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "create",
      "line": 34,
      "routes": [],
      "parameters": [
        {
          "name": "data",
          "type": "{\n    nome: string; email: string; senha: string;\n    perfil: PerfilUsuario; foto?: string;\n    telefone?: string; cpfCnpj?: string; tipoContrato?: string;\n    salarioBase?: number; cargaHoraria?: string; chavePix?: string;\n  }",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique",
        "bcrypt.hash",
        "parseInt",
        "this.prisma.usuario.create"
      ],
      "body": "{\n    const exists = await this.prisma.usuario.findUnique({ where: { email: data.email } });\n    if (exists) throw new ConflictException('E-mail já cadastrado');\n\n    const hash = await bcrypt.hash(data.senha, parseInt(process.env.BCRYPT_ROUNDS || '12'));\n    const { senha, ...result } = await this.prisma.usuario.create({\n      data: { ...data, senha: hash },\n    });\n    return result;\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "update",
      "line": 50,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "data",
          "type": "Partial<{ \n    nome: string; foto: string; ativo: boolean;\n    telefone: string; cpfCnpj: string; tipoContrato: string;\n    salarioBase: number; cargaHoraria: string; chavePix: string;\n  }>",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.usuario.update"
      ],
      "body": "{\n    await this.findOne(id);\n    return this.prisma.usuario.update({ where: { id }, data, omit: { senha: true } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "changePassword",
      "line": 59,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        },
        {
          "name": "novaSenha",
          "type": "string",
          "decorators": []
        },
        {
          "name": "senhaAtual",
          "type": "string",
          "decorators": []
        },
        {
          "name": "requireCurrent",
          "type": "unknown",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.prisma.usuario.findUnique",
        "bcrypt.compare",
        "bcrypt.hash",
        "parseInt",
        "this.prisma.usuario.update"
      ],
      "body": "{\n    if (typeof novaSenha !== 'string' || novaSenha.length < 6 || novaSenha.length > 72) throw new BadRequestException('A senha precisa ter entre 6 e 72 caracteres.');\n    if (requireCurrent) {\n      const user = await this.prisma.usuario.findUnique({where:{id},select:{senha:true}});\n      if (!user || !senhaAtual || !await bcrypt.compare(senhaAtual,user.senha)) throw new UnauthorizedException('Senha atual incorreta.');\n    }\n    const hash = await bcrypt.hash(novaSenha, parseInt(process.env.BCRYPT_ROUNDS || '12'));\n    await this.prisma.usuario.update({ where: { id }, data: { senha: hash } });\n    return { message: 'Senha alterada com sucesso' };\n  }"
    },
    {
      "file": "apps/backend/src/modules/usuarios/usuarios.service.ts",
      "class": "UsuariosService",
      "method": "remove",
      "line": 70,
      "routes": [],
      "parameters": [
        {
          "name": "id",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.findOne",
        "this.prisma.usuario.update"
      ],
      "body": "{\n    await this.findOne(id);\n    await this.prisma.usuario.update({ where: { id }, data: { ativo: false } });\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "afterInit",
      "line": 22,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.logger.log"
      ],
      "body": "{\n    this.logger.log('🔌 WebSocket Gateway iniciado');\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "handleConnection",
      "line": 26,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.logger.log"
      ],
      "body": "{\n    this.logger.log(`Cliente conectado: ${client.id}`);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "handleDisconnect",
      "line": 30,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.logger.log"
      ],
      "body": "{\n    this.logger.log(`Cliente desconectado: ${client.id}`);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "handleJoinProfissional",
      "line": 35,
      "routes": [],
      "parameters": [
        {
          "name": "client",
          "type": "Socket",
          "decorators": []
        },
        {
          "name": "profissionalId",
          "type": "string",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "client.join"
      ],
      "body": "{\n    client.join(`profissional:${profissionalId}`);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "emitAgendamentoAtualizado",
      "line": 41,
      "routes": [],
      "parameters": [
        {
          "name": "agendamento",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.emit",
        "this.server.to(`profissional:${agendamento.profissionalId}`)\n        .emit",
        "this.server.to"
      ],
      "body": "{\n    this.server.emit('agendamento:atualizado', agendamento);\n    if (agendamento.profissionalId) {\n      this.server.to(`profissional:${agendamento.profissionalId}`)\n        .emit('agenda:refresh');\n    }\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "emitNovoAgendamento",
      "line": 49,
      "routes": [],
      "parameters": [
        {
          "name": "agendamento",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.emit"
      ],
      "body": "{\n    this.server.emit('agendamento:novo', agendamento);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "emitNotificacao",
      "line": 53,
      "routes": [],
      "parameters": [
        {
          "name": "usuarioId",
          "type": "string",
          "decorators": []
        },
        {
          "name": "notificacao",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.to(`usuario:${usuarioId}`).emit",
        "this.server.to"
      ],
      "body": "{\n    this.server.to(`usuario:${usuarioId}`).emit('notificacao', notificacao);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "emitSalaAtualizada",
      "line": 57,
      "routes": [],
      "parameters": [
        {
          "name": "sala",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.emit"
      ],
      "body": "{\n    this.server.emit('sala:atualizada', sala);\n  }"
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "class": "AgendaGateway",
      "method": "emitPagamentoRecebido",
      "line": 61,
      "routes": [],
      "parameters": [
        {
          "name": "lancamento",
          "type": "any",
          "decorators": []
        }
      ],
      "public": false,
      "calls": [
        "this.server.emit"
      ],
      "body": "{\n    this.server.emit('pagamento:recebido', lancamento);\n  }"
    },
    {
      "file": "apps/backend/src/prisma/prisma.service.ts",
      "class": "PrismaService",
      "method": "onModuleInit",
      "line": 14,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.$connect"
      ],
      "body": "{\n    await this.$connect();\n  }"
    },
    {
      "file": "apps/backend/src/prisma/prisma.service.ts",
      "class": "PrismaService",
      "method": "onModuleDestroy",
      "line": 18,
      "routes": [],
      "parameters": [],
      "public": false,
      "calls": [
        "this.$disconnect"
      ],
      "body": "{\n    await this.$disconnect();\n  }"
    }
  ],
  "frontend": [
    {
      "file": "apps/frontend/src/app/(app)/agenda/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/agenda-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/arquivos/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/arquivos-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/avaliacoes/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/avaliacoes-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/colaboradores/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/colaboradores-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/comunicacao/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/comunicacao-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/configuracoes/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/configuracoes-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/contratos/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/contratos-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/dashboard/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/escolar/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/escolar-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/financeiro/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/financeiro-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/frequencia/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/frequencia-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/ia/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/ia-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/layout.tsx",
      "lines": 31,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/layout/app-sidebar",
        "@/components/layout/app-header",
        "@/components/chat/chat-floating-dock"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/lista-espera/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/lista-espera-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/pacientes/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/pacientes-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/perfil/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/perfil-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/plano-terapeutico/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/plano-terapeutico-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/ponto/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/ponto-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/profissionais/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/profissionais-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/prontuarios/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/prontuarios-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/relatorios/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/relatorios-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/(app)/salas/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/salas-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/layout.tsx",
      "lines": 67,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "next/font/google",
        "@/components/providers/theme-provider",
        "@/components/providers/query-provider",
        "sonner",
        "./globals.css"
      ]
    },
    {
      "file": "apps/frontend/src/app/login/page.tsx",
      "lines": 12,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/login-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/agenda/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/conteudos/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/dashboard/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/familia/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/financeiro/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/layout.tsx",
      "lines": 36,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/login/page.tsx",
      "lines": 12,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-login-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/app/portal/perfil/page.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "@/components/pages/portal-dashboard-page"
      ]
    },
    {
      "file": "apps/frontend/src/components/chat/chat-floating-dock.tsx",
      "lines": 791,
      "calls": [
        {
          "line": 129,
          "expression": "api.get",
          "endpoint": "\"/auth/me\"",
          "owner": "ChatFloatingDock",
          "code": "api.get(\"/auth/me\")"
        },
        {
          "line": 198,
          "expression": "api.get",
          "endpoint": "\"/chat/contatos\"",
          "owner": "res",
          "code": "api.get(\"/chat/contatos\")"
        },
        {
          "line": 214,
          "expression": "api.get",
          "endpoint": "`/chat/mensagens/${contatoSelecionado.id}`",
          "owner": "res",
          "code": "api.get(`/chat/mensagens/${contatoSelecionado.id}`)"
        },
        {
          "line": 299,
          "expression": "api.post",
          "endpoint": "\"/chat/mensagens\"",
          "owner": "res",
          "code": "api.post(\"/chat/mensagens\", {\n        destinatarioId: contatoSelecionado.id,\n        conteudo: conteudoFinal.trim(),\n      })"
        }
      ],
      "events": [
        {
          "line": 344,
          "event": "onClick",
          "handler": "{() => {\n                setIsOpen(true);\n                setIsMinimized(false);\n              }}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 395,
          "event": "onClick",
          "handler": "{() => setIsMinimized(!isMinimized)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 417,
          "event": "onClick",
          "handler": "{() => setIsMinimized(!isMinimized)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 428,
          "event": "onClick",
          "handler": "{() => setIsOpen(false)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 456,
          "event": "onChange",
          "handler": "{(e) => setBusca(e.target.value)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 466,
          "event": "onClick",
          "handler": "{() => setFiltro(f)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 500,
          "event": "onClick",
          "handler": "{() => setContatoSelecionado(contato)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 695,
          "event": "onChange",
          "handler": "{(e) =>\n                                setPacienteEncaminhamento(e.target.value)\n                              }",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 711,
          "event": "onClick",
          "handler": "{() => {\n                                const p = pacientesEncaminhamento.find(\n                                  (p) => p.id === pacienteEncaminhamento,\n                                );\n                                if (p)\n                     ",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 728,
          "event": "onClick",
          "handler": "{() => handleEnviarMensagem(frase)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 745,
          "event": "onChange",
          "handler": "{(e) => setNovaMensagem(e.target.value)}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 746,
          "event": "onKeyDown",
          "handler": "{(e) => {\n                            if (e.key === \"Enter\" && !e.shiftKey) {\n                              e.preventDefault();\n                              handleEnviarMensagem();\n                            }\n                          }}",
          "owner": "ChatFloatingDock"
        },
        {
          "line": 758,
          "event": "onClick",
          "handler": "{() => handleEnviarMensagem()}",
          "owner": "ChatFloatingDock"
        }
      ],
      "links": [
        {
          "line": 641,
          "target": "{`/prontuarios?pacienteId=${encodeURIComponent(id)}`}"
        }
      ],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "next/link",
        "@/lib/api",
        "sonner",
        "socket.io-client"
      ]
    },
    {
      "file": "apps/frontend/src/components/layout/app-header.tsx",
      "lines": 473,
      "calls": [
        {
          "line": 78,
          "expression": "api.get",
          "endpoint": "\"/auth/me\"",
          "owner": "AppHeader",
          "code": "api.get(\"/auth/me\")"
        },
        {
          "line": 104,
          "expression": "api.post",
          "endpoint": "\"/auth/logout\"",
          "owner": "handleLogout",
          "code": "api.post(\"/auth/logout\")"
        }
      ],
      "events": [
        {
          "line": 181,
          "event": "onClick",
          "handler": "{async () => {\n              await syncOfflineProntuarios();\n              setPendingSyncCount(getOfflineProntuarios().length);\n            }}",
          "owner": "AppHeader"
        },
        {
          "line": 197,
          "event": "onClick",
          "handler": "{() => router.push(\"/agenda\")}",
          "owner": "AppHeader"
        },
        {
          "line": 209,
          "event": "onClick",
          "handler": "{() => setTotemModalOpen(true)}",
          "owner": "AppHeader"
        },
        {
          "line": 225,
          "event": "onClick",
          "handler": "{() => {\n            const btn = document.getElementById(\"btn-chat-flutuante\");\n            if (btn) btn.click();\n          }}",
          "owner": "AppHeader"
        },
        {
          "line": 246,
          "event": "onClick",
          "handler": "{() => setNotifOpen(!notifOpen)}",
          "owner": "AppHeader"
        },
        {
          "line": 261,
          "event": "onClick",
          "handler": "{() => setNotifOpen(false)}",
          "owner": "AppHeader"
        },
        {
          "line": 275,
          "event": "onClick",
          "handler": "{() => setNotifOpen(false)}",
          "owner": "AppHeader"
        },
        {
          "line": 303,
          "event": "onClick",
          "handler": "{() => setTheme(theme === \"dark\" ? \"light\" : \"dark\")}",
          "owner": "AppHeader"
        },
        {
          "line": 322,
          "event": "onClick",
          "handler": "{() => setMenuOpen(!menuOpen)}",
          "owner": "AppHeader"
        },
        {
          "line": 338,
          "event": "onClick",
          "handler": "{() => setMenuOpen(false)}",
          "owner": "AppHeader"
        },
        {
          "line": 357,
          "event": "onClick",
          "handler": "{() => {\n                      setMenuOpen(false);\n                      router.push(\"/perfil\");\n                    }}",
          "owner": "AppHeader"
        },
        {
          "line": 369,
          "event": "onClick",
          "handler": "{() => {\n                      setMenuOpen(false);\n                      handleLogout();\n                    }}",
          "owner": "AppHeader"
        },
        {
          "line": 395,
          "event": "onClick",
          "handler": "{() => setTotemModalOpen(false)}",
          "owner": "AppHeader"
        },
        {
          "line": 405,
          "event": "onClick",
          "handler": "{() => setTotemModalOpen(false)}",
          "owner": "AppHeader"
        }
      ],
      "links": [],
      "imports": [
        "next-themes",
        "framer-motion",
        "next/navigation",
        "lucide-react",
        "date-fns",
        "date-fns/locale",
        "react",
        "@/lib/api",
        "sonner",
        "@/lib/offline-sync"
      ]
    },
    {
      "file": "apps/frontend/src/components/layout/app-sidebar.tsx",
      "lines": 457,
      "calls": [],
      "events": [
        {
          "line": 251,
          "event": "onClick",
          "handler": "{() => setOpen(!open)}",
          "owner": "NavItemComponent"
        },
        {
          "line": 352,
          "event": "onClick",
          "handler": "{toggleCollapse}",
          "owner": "AppSidebar"
        }
      ],
      "links": [
        {
          "line": 225,
          "target": "{item.href || \"#\"}"
        },
        {
          "line": 285,
          "target": "{item.href!}"
        }
      ],
      "imports": [
        "next/link",
        "next/navigation",
        "framer-motion",
        "@/lib/utils",
        "@radix-ui/react-tooltip",
        "lucide-react",
        "react",
        "next/image"
      ]
    },
    {
      "file": "apps/frontend/src/components/legacy-payroll-links.tsx",
      "lines": 12,
      "calls": [
        {
          "line": 7,
          "expression": "api.get",
          "endpoint": "'/financeiro'",
          "owner": "load",
          "code": "api.get('/financeiro',{params:{tipo:'DESPESA'}})"
        },
        {
          "line": 8,
          "expression": "api.get",
          "endpoint": "'/usuarios'",
          "owner": "LegacyPayrollLinks",
          "code": "api.get('/usuarios')"
        },
        {
          "line": 10,
          "expression": "api.put",
          "endpoint": "`/financeiro/${row.id}`",
          "owner": "LegacyPayrollLinks",
          "code": "api.put(`/financeiro/${row.id}`,{colaboradorId:chosen[row.id],referencia:month[row.id] || row.referencia})"
        }
      ],
      "events": [
        {
          "line": 10,
          "event": "onChange",
          "handler": "{e=>setChosen({...chosen,[row.id]:e.target.value})}",
          "owner": "LegacyPayrollLinks"
        },
        {
          "line": 10,
          "event": "onChange",
          "handler": "{e=>setMonth({...month,[row.id]:e.target.value})}",
          "owner": "LegacyPayrollLinks"
        },
        {
          "line": 10,
          "event": "onClick",
          "handler": "{async()=>{setBusy(row.id);try{await api.put(`/financeiro/${row.id}`,{colaboradorId:chosen[row.id],referencia:month[row.id] || row.referencia});await load();toast.success('Holerite vinculado à conta do colaborador.');}catch{toast.error('Não foi possí",
          "owner": "LegacyPayrollLinks"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda/agenda-grid.tsx",
      "lines": 392,
      "calls": [],
      "events": [
        {
          "line": 112,
          "event": "onClick",
          "handler": "{() => setView(\"dia\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 121,
          "event": "onClick",
          "handler": "{() => setView(\"semana\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 130,
          "event": "onClick",
          "handler": "{() => setView(\"mes\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 139,
          "event": "onClick",
          "handler": "{onOpenCreateModal}",
          "owner": "AgendaGrid"
        },
        {
          "line": 172,
          "event": "onDragOver",
          "handler": "{(e) => handleDragOver(e, slot, \"2026-06-26\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 173,
          "event": "onDragLeave",
          "handler": "{handleDragLeave}",
          "owner": "AgendaGrid"
        },
        {
          "line": 174,
          "event": "onDrop",
          "handler": "{(e) => handleDrop(e, slot, \"2026-06-26\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 179,
          "event": "onClick",
          "handler": "{() => onSelectSlot(ag)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 215,
          "event": "onClick",
          "handler": "{() => onOpenCreateModalWithSlot?.(slot, \"2026-06-26\")}",
          "owner": "AgendaGrid"
        },
        {
          "line": 273,
          "event": "onDragOver",
          "handler": "{(e) => handleDragOver(e, slot, dia.dataStr)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 274,
          "event": "onDragLeave",
          "handler": "{handleDragLeave}",
          "owner": "AgendaGrid"
        },
        {
          "line": 275,
          "event": "onDrop",
          "handler": "{(e) => handleDrop(e, slot, dia.dataStr)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 279,
          "event": "onClick",
          "handler": "{() => onSelectSlot(ag)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 296,
          "event": "onClick",
          "handler": "{() => onOpenCreateModalWithSlot?.(slot, dia.dataStr)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 337,
          "event": "onDragOver",
          "handler": "{(e) => handleDragOver(e, \"09:00\", day.dataStr)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 338,
          "event": "onDragLeave",
          "handler": "{handleDragLeave}",
          "owner": "AgendaGrid"
        },
        {
          "line": 339,
          "event": "onDrop",
          "handler": "{(e) => handleDrop(e, \"09:00\", day.dataStr)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 362,
          "event": "onClick",
          "handler": "{() => onSelectSlot(ag)}",
          "owner": "AgendaGrid"
        },
        {
          "line": 378,
          "event": "onClick",
          "handler": "{() => onOpenCreateModalWithSlot?.(\"09:00\", day.dataStr)}",
          "owner": "AgendaGrid"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda/agendamento-modal.tsx",
      "lines": 326,
      "calls": [
        {
          "line": 83,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "AgendamentoModal",
          "code": "api.get(\"/pacientes\", { params: { limit: 100 } })"
        },
        {
          "line": 84,
          "expression": "api.get",
          "endpoint": "\"/salas\"",
          "owner": "AgendamentoModal",
          "code": "api.get(\"/salas\")"
        }
      ],
      "events": [
        {
          "line": 137,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 157,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 165,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 174,
          "event": "onChange",
          "handler": "{(e) => {\n                    setPacienteId(e.target.value);\n                    setPacienteNome(\n                      pacientes.find((p) => p.id === e.target.value)?.nome ||\n                        \"\",\n                    );\n                  }}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 199,
          "event": "onChange",
          "handler": "{(e) => setProfId(e.target.value)}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 216,
          "event": "onChange",
          "handler": "{(e) => setSalaId(e.target.value)}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 238,
          "event": "onChange",
          "handler": "{(e) => setDataHora(e.target.value)}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 249,
          "event": "onChange",
          "handler": "{(e) => setTipoAtend(e.target.value)}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 267,
          "event": "onChange",
          "handler": "{(e) => setDuracao(Number(e.target.value))}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 277,
          "event": "onChange",
          "handler": "{(e) => setRecorrente(e.target.checked)}",
          "owner": "AgendamentoModal"
        },
        {
          "line": 290,
          "event": "onChange",
          "handler": "{(e) =>\n                        setNumSemanas(parseInt(e.target.value) || 2)\n                      }",
          "owner": "AgendamentoModal"
        },
        {
          "line": 306,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "AgendamentoModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "@/lib/api",
        "sonner",
        "lucide-react",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda/profissionais-filter.tsx",
      "lines": 81,
      "calls": [],
      "events": [
        {
          "line": 30,
          "event": "onClick",
          "handler": "{() => onSelectProf(\"TODOS\")}",
          "owner": "ProfissionaisFilter"
        },
        {
          "line": 48,
          "event": "onDragStart",
          "handler": "{(e) => {\n              e.dataTransfer.setData(\"text/plain\", JSON.stringify({ type: \"professional\", item: prof }));\n            }}",
          "owner": "ProfissionaisFilter"
        },
        {
          "line": 51,
          "event": "onClick",
          "handler": "{() => onSelectProf(prof.id)}",
          "owner": "ProfissionaisFilter"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda/slot-details-modal.tsx",
      "lines": 81,
      "calls": [],
      "events": [
        {
          "line": 22,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SlotDetailsModal"
        },
        {
          "line": 39,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SlotDetailsModal"
        },
        {
          "line": 50,
          "event": "onClick",
          "handler": "{() => onStatusChange(selectedSlot.id, \"PRESENTE\")}",
          "owner": "SlotDetailsModal"
        },
        {
          "line": 56,
          "event": "onClick",
          "handler": "{() => onStatusChange(selectedSlot.id, \"FALTOU\")}",
          "owner": "SlotDetailsModal"
        },
        {
          "line": 62,
          "event": "onClick",
          "handler": "{() => onStatusChange(selectedSlot.id, \"CONFIRMADO\")}",
          "owner": "SlotDetailsModal"
        },
        {
          "line": 68,
          "event": "onClick",
          "handler": "{() => onStatusChange(selectedSlot.id, \"CANCELADO\")}",
          "owner": "SlotDetailsModal"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda/wait-list.tsx",
      "lines": 54,
      "calls": [],
      "events": [
        {
          "line": 31,
          "event": "onDragStart",
          "handler": "{(e) => {\n              e.dataTransfer.setData(\"text/plain\", JSON.stringify({ type: \"patient\", item: wait }));\n            }}",
          "owner": "WaitList"
        },
        {
          "line": 43,
          "event": "onClick",
          "handler": "{() => onAllocate?.(wait)}",
          "owner": "WaitList"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/agenda-page.tsx",
      "lines": 496,
      "calls": [
        {
          "line": 62,
          "expression": "api.get",
          "endpoint": "\"/profissionais\"",
          "owner": "[profsRes, waitRes]",
          "code": "api.get(\"/profissionais\")"
        },
        {
          "line": 63,
          "expression": "api.get",
          "endpoint": "\"/agenda/lista-espera\"",
          "owner": "[profsRes, waitRes]",
          "code": "api.get(\"/agenda/lista-espera\")"
        },
        {
          "line": 83,
          "expression": "api.get",
          "endpoint": "\"/agenda\"",
          "owner": "res",
          "code": "api.get(\"/agenda\")"
        },
        {
          "line": 143,
          "expression": "api.post",
          "endpoint": "\"/agenda\"",
          "owner": "handleCreateAgendamento",
          "code": "api.post(\"/agenda\", payload)"
        },
        {
          "line": 171,
          "expression": "api.patch",
          "endpoint": "`/agenda/${id}/status`",
          "owner": "handleStatusChange",
          "code": "api.patch(`/agenda/${id}/status`, { status: newStatus })"
        },
        {
          "line": 184,
          "expression": "api.patch",
          "endpoint": "`/agenda/${checkoutSlot.id}/status`",
          "owner": "handleConfirmPendente",
          "code": "api.patch(`/agenda/${checkoutSlot.id}/status`, {\n        status: \"PRESENTE\",\n      })"
        },
        {
          "line": 215,
          "expression": "api.post",
          "endpoint": "\"/financeiro\"",
          "owner": "handleConfirmPago",
          "code": "api.post(\"/financeiro\", payload)"
        },
        {
          "line": 218,
          "expression": "api.patch",
          "endpoint": "`/agenda/${checkoutSlot.id}/status`",
          "owner": "handleConfirmPago",
          "code": "api.patch(`/agenda/${checkoutSlot.id}/status`, {\n        status: \"PRESENTE\",\n      })"
        }
      ],
      "events": [
        {
          "line": 325,
          "event": "onSelectProf",
          "handler": "{(p) => setSelectedProf(p)}",
          "owner": "AgendaPage"
        },
        {
          "line": 330,
          "event": "onAllocate",
          "handler": "{(item) => {\n            setInitialPacienteNome(item.nome);\n            setInitialProfId(\n              selectedProf !== \"TODOS\"\n                ? selectedProf\n                : profissionais[0]?.id || \"\",\n            );\n            setInitialDataHor",
          "owner": "AgendaPage"
        },
        {
          "line": 348,
          "event": "onSelectSlot",
          "handler": "{(ag) => setSelectedSlot(ag)}",
          "owner": "AgendaPage"
        },
        {
          "line": 349,
          "event": "onOpenCreateModal",
          "handler": "{handleOpenCreateModal}",
          "owner": "AgendaPage"
        },
        {
          "line": 350,
          "event": "onDropItem",
          "handler": "{handleDropItem}",
          "owner": "AgendaPage"
        },
        {
          "line": 351,
          "event": "onOpenCreateModalWithSlot",
          "handler": "{handleOpenCreateModalWithSlot}",
          "owner": "AgendaPage"
        },
        {
          "line": 357,
          "event": "onClose",
          "handler": "{() => setSelectedSlot(null)}",
          "owner": "AgendaPage"
        },
        {
          "line": 358,
          "event": "onStatusChange",
          "handler": "{handleStatusChange}",
          "owner": "AgendaPage"
        },
        {
          "line": 364,
          "event": "onClose",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "AgendaPage"
        },
        {
          "line": 369,
          "event": "onSubmit",
          "handler": "{handleCreateAgendamento}",
          "owner": "AgendaPage"
        },
        {
          "line": 378,
          "event": "onClick",
          "handler": "{() => setIsCheckoutOpen(false)}",
          "owner": "AgendaPage"
        },
        {
          "line": 399,
          "event": "onClick",
          "handler": "{() => setIsCheckoutOpen(false)}",
          "owner": "AgendaPage"
        },
        {
          "line": 416,
          "event": "onChange",
          "handler": "{(e) => setCheckoutValor(e.target.value)}",
          "owner": "AgendaPage"
        },
        {
          "line": 428,
          "event": "onChange",
          "handler": "{(e) => setCheckoutForma(e.target.value)}",
          "owner": "AgendaPage"
        },
        {
          "line": 447,
          "event": "onChange",
          "handler": "{(e) => setCheckoutConta(e.target.value)}",
          "owner": "AgendaPage"
        },
        {
          "line": 475,
          "event": "onClick",
          "handler": "{handleConfirmPendente}",
          "owner": "AgendaPage"
        },
        {
          "line": 482,
          "event": "onClick",
          "handler": "{handleConfirmPago}",
          "owner": "AgendaPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/api-errors",
        "@/lib/api",
        "sonner",
        "./agenda/profissionais-filter",
        "./agenda/wait-list",
        "./agenda/agenda-grid",
        "./agenda/agendamento-modal",
        "./agenda/slot-details-modal",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/arquivos-page.tsx",
      "lines": 465,
      "calls": [
        {
          "line": 47,
          "expression": "api.get",
          "endpoint": "\"/arquivos\"",
          "owner": "[resArquivos, resPacientes]",
          "code": "api.get(\"/arquivos\")"
        },
        {
          "line": 48,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "[resArquivos, resPacientes]",
          "code": "api.get(\"/pacientes\")"
        },
        {
          "line": 101,
          "expression": "api.post",
          "endpoint": "\"/arquivos/upload\"",
          "owner": "handleUploadSubmit",
          "code": "api.post(\"/arquivos/upload\", formData, {\n        headers: {\n          \"Content-Type\": \"multipart/form-data\",\n        },\n      })"
        },
        {
          "line": 129,
          "expression": "api.delete",
          "endpoint": "`/arquivos/${id}`",
          "owner": "handleDelete",
          "code": "api.delete(`/arquivos/${id}`)"
        }
      ],
      "events": [
        {
          "line": 194,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 213,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 222,
          "event": "onClick",
          "handler": "{() => setActiveCategory(cat)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 287,
          "event": "onClick",
          "handler": "{() => handleDownload(arq)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 296,
          "event": "onClick",
          "handler": "{() => handleDelete(arq.id, arq.nome)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 318,
          "event": "onClick",
          "handler": "{() => !uploading && setIsModalOpen(false)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 336,
          "event": "onClick",
          "handler": "{() => !uploading && setIsModalOpen(false)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 345,
          "event": "onSubmit",
          "handler": "{handleUploadSubmit}",
          "owner": "ArquivosPage"
        },
        {
          "line": 350,
          "event": "onChange",
          "handler": "{(e) => setPacienteId(e.target.value)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 370,
          "event": "onChange",
          "handler": "{(e) => setNomeArq(e.target.value)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 379,
          "event": "onChange",
          "handler": "{(e) => setTipo(e.target.value)}",
          "owner": "ArquivosPage"
        },
        {
          "line": 398,
          "event": "onChange",
          "handler": "{handleFileChange}",
          "owner": "ArquivosPage"
        },
        {
          "line": 402,
          "event": "onClick",
          "handler": "{() => fileInputRef.current?.click()}",
          "owner": "ArquivosPage"
        },
        {
          "line": 437,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ArquivosPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "@/lib/private-download",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/avaliacoes-page.tsx",
      "lines": 8,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "./prontuarios-page"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/colaboradores-page.tsx",
      "lines": 812,
      "calls": [
        {
          "line": 68,
          "expression": "api.get",
          "endpoint": "\"/usuarios\"",
          "owner": "res",
          "code": "api.get(\"/usuarios\")"
        },
        {
          "line": 108,
          "expression": "api.post",
          "endpoint": "\"/usuarios\"",
          "owner": "handleCreate",
          "code": "api.post(\"/usuarios\", payload)"
        },
        {
          "line": 152,
          "expression": "api.put",
          "endpoint": "`/usuarios/${selectedColab.id}`",
          "owner": "handleEdit",
          "code": "api.put(`/usuarios/${selectedColab.id}`, payload)"
        },
        {
          "line": 156,
          "expression": "api.put",
          "endpoint": "`/usuarios/${selectedColab.id}/senha`",
          "owner": "handleEdit",
          "code": "api.put(`/usuarios/${selectedColab.id}/senha`, { novaSenha: editSenha })"
        },
        {
          "line": 173,
          "expression": "api.delete",
          "endpoint": "`/usuarios/${colab.id}`",
          "owner": "toggleStatus",
          "code": "api.delete(`/usuarios/${colab.id}`)"
        },
        {
          "line": 176,
          "expression": "api.put",
          "endpoint": "`/usuarios/${colab.id}`",
          "owner": "toggleStatus",
          "code": "api.put(`/usuarios/${colab.id}`, { ativo: true })"
        }
      ],
      "events": [
        {
          "line": 253,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(true)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 272,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 281,
          "event": "onClick",
          "handler": "{() => setActiveRoleFilter(role)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 394,
          "event": "onClick",
          "handler": "{() => openEditModal(colab)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 401,
          "event": "onClick",
          "handler": "{() => toggleStatus(colab)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 428,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 448,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 455,
          "event": "onSubmit",
          "handler": "{handleCreate}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 466,
          "event": "onChange",
          "handler": "{(e) => setNome(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 478,
          "event": "onChange",
          "handler": "{(e) => setEmail(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 491,
          "event": "onChange",
          "handler": "{(e) => setSenha(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 497,
          "event": "onClick",
          "handler": "{() => setShowSenha(!showSenha)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 509,
          "event": "onChange",
          "handler": "{(e) => setPerfil(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 532,
          "event": "onChange",
          "handler": "{(e) => setTelefone(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 543,
          "event": "onChange",
          "handler": "{(e) => setCpfCnpj(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 553,
          "event": "onChange",
          "handler": "{(e) => setTipoContrato(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 567,
          "event": "onChange",
          "handler": "{(e) => setSalarioBase(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 578,
          "event": "onChange",
          "handler": "{(e) => setCargaHoraria(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 589,
          "event": "onChange",
          "handler": "{(e) => setChavePix(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 600,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 626,
          "event": "onClick",
          "handler": "{() => setIsEditModalOpen(false)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 646,
          "event": "onClick",
          "handler": "{() => setIsEditModalOpen(false)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 653,
          "event": "onSubmit",
          "handler": "{handleEdit}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 664,
          "event": "onChange",
          "handler": "{(e) => setEditNome(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 673,
          "event": "onChange",
          "handler": "{(e) => setEditPerfil(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 706,
          "event": "onChange",
          "handler": "{(e) => setEditTelefone(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 717,
          "event": "onChange",
          "handler": "{(e) => setEditCpfCnpj(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 727,
          "event": "onChange",
          "handler": "{(e) => setEditTipoContrato(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 741,
          "event": "onChange",
          "handler": "{(e) => setEditSalarioBase(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 751,
          "event": "onChange",
          "handler": "{(e) => setEditCargaHoraria(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 761,
          "event": "onChange",
          "handler": "{(e) => setEditChavePix(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 775,
          "event": "onChange",
          "handler": "{(e) => setEditSenha(e.target.value)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 781,
          "event": "onClick",
          "handler": "{() => setShowEditSenha(!showEditSenha)}",
          "owner": "ColaboradoresPage"
        },
        {
          "line": 792,
          "event": "onClick",
          "handler": "{() => setIsEditModalOpen(false)}",
          "owner": "ColaboradoresPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/api",
        "sonner",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/comunicacao-page.tsx",
      "lines": 836,
      "calls": [
        {
          "line": 85,
          "expression": "api.get",
          "endpoint": "\"/comunicacao/whatsapp/fila\"",
          "owner": "res",
          "code": "api.get(\"/comunicacao/whatsapp/fila\")"
        },
        {
          "line": 105,
          "expression": "api.get",
          "endpoint": "\"/comunicacao/chatbot/leads\"",
          "owner": "res",
          "code": "api.get(\"/comunicacao/chatbot/leads\")"
        },
        {
          "line": 118,
          "expression": "api.get",
          "endpoint": "\"/comunicacao/chatbot/passos\"",
          "owner": "res",
          "code": "api.get(\"/comunicacao/chatbot/passos\")"
        },
        {
          "line": 144,
          "expression": "api.post",
          "endpoint": "\"/comunicacao/whatsapp\"",
          "owner": "handleSendMessage",
          "code": "api.post(\"/comunicacao/whatsapp\", { phone: destino, text: texto })"
        },
        {
          "line": 146,
          "expression": "api.post",
          "endpoint": "\"/comunicacao/email\"",
          "owner": "handleSendMessage",
          "code": "api.post(\"/comunicacao/email\", { to: destino, subject: \"Aviso Clínico Conectar\", content: texto })"
        },
        {
          "line": 164,
          "expression": "api.post",
          "endpoint": "\"/comunicacao/chatbot/passos\"",
          "owner": "handleCreateOrUpdateStep",
          "code": "api.post(\"/comunicacao/chatbot/passos\", {\n        id: editingStep?.id || undefined,\n        ordem: parseInt(stepOrdem) || 1,\n        pergunta: stepPergunta,\n        campoChave: stepCampoChave\n      })"
        },
        {
          "line": 185,
          "expression": "api.delete",
          "endpoint": "`/comunicacao/chatbot/passos/${id}`",
          "owner": "handleDeleteStep",
          "code": "api.delete(`/comunicacao/chatbot/passos/${id}`)"
        },
        {
          "line": 196,
          "expression": "api.post",
          "endpoint": "\"/comunicacao/chatbot/leads\"",
          "owner": "handleUpdateLeadStatus",
          "code": "api.post(\"/comunicacao/chatbot/leads\", {\n        id,\n        status: newStatus\n      })"
        },
        {
          "line": 211,
          "expression": "api.delete",
          "endpoint": "`/comunicacao/chatbot/leads/${id}`",
          "owner": "handleDeleteLead",
          "code": "api.delete(`/comunicacao/chatbot/leads/${id}`)"
        },
        {
          "line": 238,
          "expression": "api.post",
          "endpoint": "\"/comunicacao/chatbot/interagir\"",
          "owner": "res",
          "code": "api.post(\"/comunicacao/chatbot/interagir\", {\n        phone: simulatingLead.telefone,\n        text: userMsg\n      })"
        }
      ],
      "events": [
        {
          "line": 277,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 297,
          "event": "onClick",
          "handler": "{() => setActiveMainTab(tab.id as any)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 360,
          "event": "onClick",
          "handler": "{() => setActiveCanal(can)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 472,
          "event": "onChange",
          "handler": "{(e) => handleUpdateLeadStatus(l.id, e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 489,
          "event": "onClick",
          "handler": "{() => startSimulator(l)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 496,
          "event": "onClick",
          "handler": "{() => handleDeleteLead(l.id)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 524,
          "event": "onClick",
          "handler": "{() => setSimulatingLead(null)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 547,
          "event": "onSubmit",
          "handler": "{handleSimSendMessage}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 552,
          "event": "onChange",
          "handler": "{(e) => setSimText(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 590,
          "event": "onClick",
          "handler": "{() => {\n                setEditingStep(null);\n                setStepOrdem(String(steps.length + 1));\n                setStepPergunta(\"\");\n                setStepCampoChave(\"nomeCrianca\");\n                setIsStepModalOpen(true);\n              }}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 631,
          "event": "onClick",
          "handler": "{() => {\n                        setEditingStep(st);\n                        setStepOrdem(String(st.ordem));\n                        setStepPergunta(st.pergunta);\n                        setStepCampoChave(st.campoChave);\n                        setIs",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 643,
          "event": "onClick",
          "handler": "{() => handleDeleteStep(st.id)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 660,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 675,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 682,
          "event": "onSubmit",
          "handler": "{handleSendMessage}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 688,
          "event": "onChange",
          "handler": "{(e) => setCanal(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 703,
          "event": "onChange",
          "handler": "{(e) => setDestino(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 715,
          "event": "onChange",
          "handler": "{(e) => setTexto(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 724,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 747,
          "event": "onClick",
          "handler": "{() => setIsStepModalOpen(false)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 764,
          "event": "onClick",
          "handler": "{() => setIsStepModalOpen(false)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 771,
          "event": "onSubmit",
          "handler": "{handleCreateOrUpdateStep}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 780,
          "event": "onChange",
          "handler": "{(e) => setStepOrdem(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 789,
          "event": "onChange",
          "handler": "{(e) => setStepCampoChave(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 806,
          "event": "onChange",
          "handler": "{(e) => setStepPergunta(e.target.value)}",
          "owner": "ComunicacaoPage"
        },
        {
          "line": 815,
          "event": "onClick",
          "handler": "{() => setIsStepModalOpen(false)}",
          "owner": "ComunicacaoPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/configuracoes-page.tsx",
      "lines": 13,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "@/components/payment-settings",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/contratos-page.tsx",
      "lines": 627,
      "calls": [
        {
          "line": 62,
          "expression": "api.get",
          "endpoint": "\"/contratos/modelos\"",
          "owner": "res",
          "code": "api.get(\"/contratos/modelos\")"
        },
        {
          "line": 74,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "res",
          "code": "api.get(\"/pacientes\")"
        },
        {
          "line": 133,
          "expression": "api.post",
          "endpoint": "\"/contratos\"",
          "owner": "handleSendToPaciente",
          "code": "api.post(\"/contratos\", {\n        pacienteId: selectedPacienteId,\n        tipo: selectedTemplate.tipo,\n        titulo: selectedTemplate.titulo,\n        caminho: selectedTemplate.arquivoUrl || `/storage/contratos/${chosenPaciente.nome.toLowerCase().replace(/ /g, \"_\")}_${Date.now()}.pdf`,\n        valorMensal: selectedTemplate.tipo === \"contrato\" ? parseFloat(cValor) : null,\n        qtdParcelas: selec"
        },
        {
          "line": 169,
          "expression": "api.put",
          "endpoint": "`/contratos/modelos/${editingTemplate.id}`",
          "owner": "res",
          "code": "api.put(`/contratos/modelos/${editingTemplate.id}`, payload)"
        },
        {
          "line": 173,
          "expression": "api.post",
          "endpoint": "\"/contratos/modelos\"",
          "owner": "res",
          "code": "api.post(\"/contratos/modelos\", payload)"
        },
        {
          "line": 181,
          "expression": "api.post",
          "endpoint": "`/contratos/modelos/${savedModel.id}/upload`",
          "owner": "handleSaveTemplate",
          "code": "api.post(`/contratos/modelos/${savedModel.id}/upload`, formData, {\n          headers: { \"Content-Type\": \"multipart/form-data\" }\n        })"
        },
        {
          "line": 201,
          "expression": "api.delete",
          "endpoint": "`/contratos/modelos/${id}`",
          "owner": "handleDeleteTemplate",
          "code": "api.delete(`/contratos/modelos/${id}`)"
        }
      ],
      "events": [
        {
          "line": 253,
          "event": "onClick",
          "handler": "{openCreateTemplate}",
          "owner": "ContratosPage"
        },
        {
          "line": 283,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 322,
          "event": "onClick",
          "handler": "{() => openEditTemplate(temp)}",
          "owner": "ContratosPage"
        },
        {
          "line": 329,
          "event": "onClick",
          "handler": "{() => handleDeleteTemplate(temp.id)}",
          "owner": "ContratosPage"
        },
        {
          "line": 357,
          "event": "onClick",
          "handler": "{() => handlePrintBlank(temp)}",
          "owner": "ContratosPage"
        },
        {
          "line": 366,
          "event": "onClick",
          "handler": "{() => {\n                      setSelectedTemplate(temp);\n                      setIsSendModalOpen(true);\n                    }}",
          "owner": "ContratosPage"
        },
        {
          "line": 385,
          "event": "onClick",
          "handler": "{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}",
          "owner": "ContratosPage"
        },
        {
          "line": 401,
          "event": "onClick",
          "handler": "{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}",
          "owner": "ContratosPage"
        },
        {
          "line": 409,
          "event": "onSubmit",
          "handler": "{handleSendToPaciente}",
          "owner": "ContratosPage"
        },
        {
          "line": 418,
          "event": "onChange",
          "handler": "{(e) => setSelectedPacienteId(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 440,
          "event": "onChange",
          "handler": "{(e) => setCValor(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 449,
          "event": "onChange",
          "handler": "{(e) => setCParcelas(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 462,
          "event": "onChange",
          "handler": "{(e) => setCDiaVenc(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 472,
          "event": "onClick",
          "handler": "{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}",
          "owner": "ContratosPage"
        },
        {
          "line": 495,
          "event": "onClick",
          "handler": "{() => setIsTemplateModalOpen(false)}",
          "owner": "ContratosPage"
        },
        {
          "line": 512,
          "event": "onClick",
          "handler": "{() => setIsTemplateModalOpen(false)}",
          "owner": "ContratosPage"
        },
        {
          "line": 519,
          "event": "onSubmit",
          "handler": "{handleSaveTemplate}",
          "owner": "ContratosPage"
        },
        {
          "line": 528,
          "event": "onChange",
          "handler": "{(e) => setTTitulo(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 536,
          "event": "onChange",
          "handler": "{(e) => setTTipo(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 554,
          "event": "onChange",
          "handler": "{(e) => setTDescricao(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 566,
          "event": "onChange",
          "handler": "{(e) => setTConteudo(e.target.value)}",
          "owner": "ContratosPage"
        },
        {
          "line": 577,
          "event": "onChange",
          "handler": "{(e) => setVincularPdfModelo(e.target.checked)}",
          "owner": "ContratosPage"
        },
        {
          "line": 591,
          "event": "onChange",
          "handler": "{(e) => setTUploadFile(e.target.files?.[0] || null)}",
          "owner": "ContratosPage"
        },
        {
          "line": 606,
          "event": "onClick",
          "handler": "{() => setIsTemplateModalOpen(false)}",
          "owner": "ContratosPage"
        }
      ],
      "links": [
        {
          "line": 347,
          "target": "{`${api.defaults.baseURL?.replace(\"/api\", \"\")}${temp.arquivoUrl}`}"
        }
      ],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/api",
        "sonner",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard/alertas-list.tsx",
      "lines": 66,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard/aniversariantes-list.tsx",
      "lines": 67,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard/charts.tsx",
      "lines": 196,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion",
        "recharts",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard/consultas-list.tsx",
      "lines": 102,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard/stat-card.tsx",
      "lines": 210,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types",
        "react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/dashboard-page.tsx",
      "lines": 408,
      "calls": [
        {
          "line": 265,
          "expression": "api.get",
          "endpoint": "\"/dashboard\"",
          "owner": "[dashRes, hojeRes, alertasRes, finRes]",
          "code": "api.get(\"/dashboard\")"
        },
        {
          "line": 266,
          "expression": "api.get",
          "endpoint": "\"/dashboard/hoje\"",
          "owner": "[dashRes, hojeRes, alertasRes, finRes]",
          "code": "api.get(\"/dashboard/hoje\")"
        },
        {
          "line": 267,
          "expression": "api.get",
          "endpoint": "\"/dashboard/alertas\"",
          "owner": "[dashRes, hojeRes, alertasRes, finRes]",
          "code": "api.get(\"/dashboard/alertas\")"
        },
        {
          "line": 268,
          "expression": "api.get",
          "endpoint": "\"/dashboard/financeiro\"",
          "owner": "[dashRes, hojeRes, alertasRes, finRes]",
          "code": "api.get(\"/dashboard/financeiro\")"
        }
      ],
      "events": [
        {
          "line": 372,
          "event": "onClick",
          "handler": "{() => router.push(\"/agenda\")}",
          "owner": "DashboardPage"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "react",
        "next/navigation",
        "@/lib/api",
        "date-fns",
        "date-fns/locale",
        "@/lib/utils",
        "./dashboard/stat-card",
        "./dashboard/consultas-list",
        "./dashboard/alertas-list",
        "./dashboard/aniversariantes-list",
        "./dashboard/charts",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/escolar-page.tsx",
      "lines": 634,
      "calls": [
        {
          "line": 56,
          "expression": "api.get",
          "endpoint": "\"/escolar\"",
          "owner": "[resEscolar, resPacientes]",
          "code": "api.get(\"/escolar\")"
        },
        {
          "line": 57,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "[resEscolar, resPacientes]",
          "code": "api.get(\"/pacientes\")"
        },
        {
          "line": 91,
          "expression": "api.post",
          "endpoint": "\"/escolar/contatos\"",
          "owner": "res",
          "code": "api.post(\"/escolar/contatos\", {\n        pacienteId,\n        escola: escolaNome,\n        professor: professor || null,\n        coordenador: coordenador || null,\n        telefone: telefone || null,\n        email: email || null,\n        observacoes: observacoes || null,\n      })"
        },
        {
          "line": 125,
          "expression": "api.delete",
          "endpoint": "`/escolar/contatos/${id}`",
          "owner": "handleDeleteContato",
          "code": "api.delete(`/escolar/contatos/${id}`)"
        },
        {
          "line": 141,
          "expression": "api.post",
          "endpoint": "\"/escolar/reunioes\"",
          "owner": "res",
          "code": "api.post(\"/escolar/reunioes\", {\n        contatoId: selectedEscola.id,\n        data: reuniaoData,\n        objetivo: reuniaoObjetivo,\n        resumo: reuniaoResumo || null,\n      })"
        },
        {
          "line": 174,
          "expression": "api.delete",
          "endpoint": "`/escolar/reunioes/${reuniaoId}`",
          "owner": "handleDeleteReuniao",
          "code": "api.delete(`/escolar/reunioes/${reuniaoId}`)"
        }
      ],
      "events": [
        {
          "line": 216,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "EscolarPage"
        },
        {
          "line": 235,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 272,
          "event": "onClick",
          "handler": "{() => handleDeleteContato(esc.id)}",
          "owner": "EscolarPage"
        },
        {
          "line": 308,
          "event": "onClick",
          "handler": "{() => setSelectedEscola(esc)}",
          "owner": "EscolarPage"
        },
        {
          "line": 330,
          "event": "onClick",
          "handler": "{() => setSelectedEscola(null)}",
          "owner": "EscolarPage"
        },
        {
          "line": 351,
          "event": "onClick",
          "handler": "{() => setSelectedEscola(null)}",
          "owner": "EscolarPage"
        },
        {
          "line": 365,
          "event": "onClick",
          "handler": "{() => setIsNewReuniaoModalOpen(true)}",
          "owner": "EscolarPage"
        },
        {
          "line": 382,
          "event": "onClick",
          "handler": "{() => handleDeleteReuniao(re.id)}",
          "owner": "EscolarPage"
        },
        {
          "line": 413,
          "event": "onClick",
          "handler": "{() => setIsNewReuniaoModalOpen(false)}",
          "owner": "EscolarPage"
        },
        {
          "line": 428,
          "event": "onClick",
          "handler": "{() => setIsNewReuniaoModalOpen(false)}",
          "owner": "EscolarPage"
        },
        {
          "line": 435,
          "event": "onSubmit",
          "handler": "{handleCreateReuniao}",
          "owner": "EscolarPage"
        },
        {
          "line": 442,
          "event": "onChange",
          "handler": "{(e) => setReuniaoData(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 454,
          "event": "onChange",
          "handler": "{(e) => setReuniaoObjetivo(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 465,
          "event": "onChange",
          "handler": "{(e) => setReuniaoResumo(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 473,
          "event": "onClick",
          "handler": "{() => setIsNewReuniaoModalOpen(false)}",
          "owner": "EscolarPage"
        },
        {
          "line": 496,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "EscolarPage"
        },
        {
          "line": 514,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "EscolarPage"
        },
        {
          "line": 522,
          "event": "onSubmit",
          "handler": "{handleCreateContato}",
          "owner": "EscolarPage"
        },
        {
          "line": 528,
          "event": "onChange",
          "handler": "{(e) => setPacienteId(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 546,
          "event": "onChange",
          "handler": "{(e) => setEscolaNome(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 558,
          "event": "onChange",
          "handler": "{(e) => setProfessor(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 569,
          "event": "onChange",
          "handler": "{(e) => setCoordenador(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 582,
          "event": "onChange",
          "handler": "{(e) => setTelefone(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 593,
          "event": "onChange",
          "handler": "{(e) => setEmail(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 605,
          "event": "onChange",
          "handler": "{(e) => setObservacoes(e.target.value)}",
          "owner": "EscolarPage"
        },
        {
          "line": 613,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "EscolarPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/financeiro-page.tsx",
      "lines": 1984,
      "calls": [
        {
          "line": 126,
          "expression": "api.get",
          "endpoint": "\"/financeiro\"",
          "owner": "res",
          "code": "api.get(\"/financeiro\")"
        },
        {
          "line": 153,
          "expression": "api.get",
          "endpoint": "\"/usuarios\"",
          "owner": "[resUsers, resProfs]",
          "code": "api.get(\"/usuarios\")"
        },
        {
          "line": 154,
          "expression": "api.get",
          "endpoint": "\"/profissionais\"",
          "owner": "[resUsers, resProfs]",
          "code": "api.get(\"/profissionais\")"
        },
        {
          "line": 190,
          "expression": "api.get",
          "endpoint": "\"/financeiro/caixa/status\"",
          "owner": "res",
          "code": "api.get(\"/financeiro/caixa/status\")"
        },
        {
          "line": 199,
          "expression": "api.get",
          "endpoint": "\"/financeiro/caixa/historico\"",
          "owner": "res",
          "code": "api.get(\"/financeiro/caixa/historico\")"
        },
        {
          "line": 209,
          "expression": "api.get",
          "endpoint": "`/financeiro/repasses/${mesReferencia.replace(\"/\", \"-\")}`",
          "owner": "res",
          "code": "api.get(`/financeiro/repasses/${mesReferencia.replace(\"/\", \"-\")}`)"
        },
        {
          "line": 220,
          "expression": "api.get",
          "endpoint": "`/financeiro/adiantamentos?refMes=${mesReferencia}`",
          "owner": "res",
          "code": "api.get(`/financeiro/adiantamentos?refMes=${mesReferencia}`)"
        },
        {
          "line": 242,
          "expression": "api.get",
          "endpoint": "\"/financeiro/previsao-dre\"",
          "owner": "res",
          "code": "api.get(\"/financeiro/previsao-dre\")"
        },
        {
          "line": 279,
          "expression": "api.post",
          "endpoint": "\"/financeiro\"",
          "owner": "handleCreateLancamento",
          "code": "api.post(\"/financeiro\", {\n            tipo: \"DESPESA\",\n            descricao: `${fullDescription} (Parc. ${i + 1}/${totalMeses})`,\n            valor: baseValue,\n            formaPagamento: forma,\n            status: \"PENDENTE\",\n            vencimento: venc.toISOString(),\n            contaCaixa,\n            observacoes: `Lançamento fixo recorrente gerado automaticamente.`,\n          })"
        },
        {
          "line": 293,
          "expression": "api.post",
          "endpoint": "\"/financeiro\"",
          "owner": "handleCreateLancamento",
          "code": "api.post(\"/financeiro\", {\n          tipo,\n          descricao: fullDescription,\n          valor: baseValue,\n          formaPagamento: forma,\n          status: \"PENDENTE\",\n          vencimento: new Date(vencimento).toISOString(),\n          contaCaixa,\n        })"
        },
        {
          "line": 318,
          "expression": "api.put",
          "endpoint": "`/financeiro/${id}`",
          "owner": "handlePagar",
          "code": "api.put(`/financeiro/${id}`, {\n        status: \"PAGO\",\n        pagamento: new Date().toISOString(),\n      })"
        },
        {
          "line": 334,
          "expression": "api.post",
          "endpoint": "\"/financeiro/caixa/abrir\"",
          "owner": "handleAbrirCaixa",
          "code": "api.post(\"/financeiro/caixa/abrir\", { saldoInicial: parseFloat(aberturaSaldo) || 0 })"
        },
        {
          "line": 350,
          "expression": "api.post",
          "endpoint": "\"/financeiro/caixa/fechar\"",
          "owner": "handleFecharCaixa",
          "code": "api.post(\"/financeiro/caixa/fechar\", {\n        conferidoDinh: parseFloat(fechamentoFisico) || 0,\n        justificativa: fechamentoJustificativa\n      })"
        },
        {
          "line": 367,
          "expression": "api.post",
          "endpoint": "`/financeiro/caixa/aprovar/${id}`",
          "owner": "handleAprovarCaixa",
          "code": "api.post(`/financeiro/caixa/aprovar/${id}`)"
        },
        {
          "line": 380,
          "expression": "api.post",
          "endpoint": "\"/financeiro/repasses/lancar\"",
          "owner": "handleLancarRepasse",
          "code": "api.post(\"/financeiro/repasses/lancar\", {\n        profId: rep.profId,\n        nome: rep.nome,\n        comissaoTotal: rep.comissaoTotal,\n        mesReferencia,\n      })"
        },
        {
          "line": 400,
          "expression": "api.post",
          "endpoint": "\"/financeiro/adiantamentos\"",
          "owner": "handleAddAdvance",
          "code": "api.post(\"/financeiro/adiantamentos\", {\n        usuarioId: selectedEmp.id,\n        valor: parseFloat(advVal),\n        referenciaMes: mesReferencia,\n        observacoes: advObs,\n      })"
        },
        {
          "line": 417,
          "expression": "api.delete",
          "endpoint": "`/financeiro/adiantamentos/${id}`",
          "owner": "handleDeleteAdvance",
          "code": "api.delete(`/financeiro/adiantamentos/${id}`)"
        },
        {
          "line": 580,
          "expression": "api.post",
          "endpoint": "\"/financeiro\"",
          "owner": "handleLaunchPayroll",
          "code": "api.post(\"/financeiro\", payload)"
        },
        {
          "line": 1085,
          "expression": "api.get",
          "endpoint": "`/financeiro/adiantamentos?refMes=${mesReferencia}`",
          "owner": "res",
          "code": "api.get(`/financeiro/adiantamentos?refMes=${mesReferencia}`)"
        }
      ],
      "events": [
        {
          "line": 658,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 682,
          "event": "onClick",
          "handler": "{() => setActiveTab(tab.id as any)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 857,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 869,
          "event": "onClick",
          "handler": "{() => setTipoFilter(t)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 885,
          "event": "onChange",
          "handler": "{(e) => setContaFilter(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 972,
          "event": "onClick",
          "handler": "{() => openPixCheckout(l)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 980,
          "event": "onClick",
          "handler": "{() => handlePagar(l.id)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 991,
          "event": "onClick",
          "handler": "{() => handlePrintContracheque(l)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1000,
          "event": "onClick",
          "handler": "{() => handlePrintComprovante(l)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1039,
          "event": "onChange",
          "handler": "{(e) => setMesReferencia(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1074,
          "event": "onClick",
          "handler": "{() => openAdvancesModal(emp)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1082,
          "event": "onClick",
          "handler": "{async () => {\n                            setSelectedEmp(emp);\n                            // Load employee advances for the payroll calculation\n                            const res = await api.get(`/financeiro/adiantamentos?refMes=${mesReferencia}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1123,
          "event": "onChange",
          "handler": "{(e) => setMesReferencia(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1163,
          "event": "onClick",
          "handler": "{() => handleLancarRepasse(rep)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1221,
          "event": "onClick",
          "handler": "{() => {\n                                const text = `Olá! Gostaríamos de lembrar que a cobrança de \"${l.descricao}\" no valor de ${formatCurrency(l.valor)} venceu em ${formatDate(l.vencimento)} e consta pendente no Instituto Conectar. Confira os dad",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1347,
          "event": "onChange",
          "handler": "{(e) => setAberturaSaldo(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1353,
          "event": "onClick",
          "handler": "{handleAbrirCaixa}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1395,
          "event": "onChange",
          "handler": "{(e) => setFechamentoFisico(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1417,
          "event": "onChange",
          "handler": "{(e) => setFechamentoJustificativa(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1423,
          "event": "onClick",
          "handler": "{handleFecharCaixa}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1468,
          "event": "onClick",
          "handler": "{() => handleAprovarCaixa(c.id)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1501,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1515,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1520,
          "event": "onSubmit",
          "handler": "{handleCreateLancamento}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1526,
          "event": "onChange",
          "handler": "{(e) => {\n                        setTipo(e.target.value);\n                        setCategoria(e.target.value === \"RECEITA\" ? \"Mensalidades Pacientes\" : \"Salários (CLT)\");\n                      }}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1541,
          "event": "onChange",
          "handler": "{(e) => setCategoria(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1574,
          "event": "onChange",
          "handler": "{(e) => setDescricao(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1588,
          "event": "onChange",
          "handler": "{(e) => setValor(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1597,
          "event": "onChange",
          "handler": "{(e) => setForma(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1617,
          "event": "onChange",
          "handler": "{(e) => setVencimento(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1626,
          "event": "onChange",
          "handler": "{(e) => setContaCaixa(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1644,
          "event": "onChange",
          "handler": "{(e) => setRepetirDespesa(e.target.checked)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1655,
          "event": "onChange",
          "handler": "{(e) => setRepetirMeses(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1667,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1689,
          "event": "onClick",
          "handler": "{() => { setIsPayrollModalOpen(false); setSelectedEmp(null); }}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1712,
          "event": "onChange",
          "handler": "{(e) => setHorasExtras(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1721,
          "event": "onChange",
          "handler": "{(e) => setDescontosExtras(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1734,
          "event": "onChange",
          "handler": "{(e) => setIncluirVT(e.target.checked)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1747,
          "event": "onChange",
          "handler": "{(e) => setIncluirFerias(e.target.checked)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1836,
          "event": "onClick",
          "handler": "{() => { setIsPayrollModalOpen(false); setSelectedEmp(null); }}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1842,
          "event": "onClick",
          "handler": "{() => handleLaunchPayroll(payrollCalc.liquido, payrollCalc.proventos, payrollCalc.descontos, payrollCalc.advancesVal)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1859,
          "event": "onClick",
          "handler": "{() => { setIsAdvancesModalOpen(false); setSelectedEmp(null); }}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1873,
          "event": "onClick",
          "handler": "{() => { setIsAdvancesModalOpen(false); setSelectedEmp(null); }}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1888,
          "event": "onChange",
          "handler": "{(e) => setAdvVal(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1898,
          "event": "onChange",
          "handler": "{(e) => setAdvObs(e.target.value)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1905,
          "event": "onClick",
          "handler": "{handleAddAdvance}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1922,
          "event": "onClick",
          "handler": "{() => handleDeleteAdvance(adv.id)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1944,
          "event": "onClick",
          "handler": "{() => setIsPixModalOpen(false)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1958,
          "event": "onClick",
          "handler": "{() => setIsPixModalOpen(false)}",
          "owner": "FinanceiroPage"
        },
        {
          "line": 1968,
          "event": "onClick",
          "handler": "{() => {\n                    handlePagar(pixPayload.id);\n                    setIsPixModalOpen(false);\n                  }}",
          "owner": "FinanceiroPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "recharts",
        "@/components/payment-code",
        "@/lib/private-download",
        "@/lib/api",
        "sonner",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/frequencia-page.tsx",
      "lines": 8,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "./prontuarios-page"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/ia-page.tsx",
      "lines": 260,
      "calls": [
        {
          "line": 58,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "IaPage",
          "code": "api.get(\"/pacientes\")"
        },
        {
          "line": 80,
          "expression": "api.post",
          "endpoint": "\"/ia/resumir-notas\"",
          "owner": "res",
          "code": "api.post(\"/ia/resumir-notas\", { notas: prompt })"
        },
        {
          "line": 88,
          "expression": "api.post",
          "endpoint": "`/ia/plano-terapeutico/${pacienteId}`",
          "owner": "res",
          "code": "api.post(`/ia/plano-terapeutico/${pacienteId}`)"
        },
        {
          "line": 96,
          "expression": "api.post",
          "endpoint": "`/ia/gerar-laudo/${pacienteId}`",
          "owner": "res",
          "code": "api.post(`/ia/gerar-laudo/${pacienteId}`, { tipoLaudo: prompt })"
        }
      ],
      "events": [
        {
          "line": 132,
          "event": "onClick",
          "handler": "{() => {\n                  setSelectedFeature(feat);\n                  setResponse(\"\");\n                  setPrompt(\"\");\n                }}",
          "owner": "IaPage"
        },
        {
          "line": 179,
          "event": "onChange",
          "handler": "{(e) => setPacienteId(e.target.value)}",
          "owner": "IaPage"
        },
        {
          "line": 191,
          "event": "onSubmit",
          "handler": "{handleGenerate}",
          "owner": "IaPage"
        },
        {
          "line": 196,
          "event": "onChange",
          "handler": "{(e) => setPrompt(e.target.value)}",
          "owner": "IaPage"
        },
        {
          "line": 234,
          "event": "onClick",
          "handler": "{() => setResponse(\"\")}",
          "owner": "IaPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/lista-espera-page.tsx",
      "lines": 261,
      "calls": [
        {
          "line": 30,
          "expression": "api.get",
          "endpoint": "\"/agenda/lista-espera\"",
          "owner": "{data}",
          "code": "api.get(\"/agenda/lista-espera\")"
        },
        {
          "line": 40,
          "expression": "api.post",
          "endpoint": "\"/agenda/lista-espera\"",
          "owner": "{data}",
          "code": "api.post(\"/agenda/lista-espera\", { nome, telefone, especialidade, observacoes: obs })"
        },
        {
          "line": 45,
          "expression": "api.delete",
          "endpoint": "`/agenda/lista-espera/${id}`",
          "owner": "handleRemove",
          "code": "api.delete(`/agenda/lista-espera/${id}`)"
        }
      ],
      "events": [
        {
          "line": 57,
          "event": "onClick",
          "handler": "{loadList}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 72,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 91,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 140,
          "event": "onClick",
          "handler": "{() => handleRemove(wait.id)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 162,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 178,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 186,
          "event": "onSubmit",
          "handler": "{handleCreateWait}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 194,
          "event": "onChange",
          "handler": "{(e) => setNome(e.target.value)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 207,
          "event": "onChange",
          "handler": "{(e) => setTelefone(e.target.value)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 216,
          "event": "onChange",
          "handler": "{(e) => setEspecialidade(e.target.value)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 232,
          "event": "onChange",
          "handler": "{(e) => setObs(e.target.value)}",
          "owner": "ListaEsperaPage"
        },
        {
          "line": 241,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "ListaEsperaPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/api",
        "sonner",
        "@/lib/api-errors",
        "@/lib/utils",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/login-page.tsx",
      "lines": 343,
      "calls": [
        {
          "line": 37,
          "expression": "api.post",
          "endpoint": "\"/auth/login\"",
          "owner": "res",
          "code": "api.post(\"/auth/login\", data)"
        }
      ],
      "events": [
        {
          "line": 201,
          "event": "onSubmit",
          "handler": "{handleSubmit(onSubmit)}",
          "owner": "LoginPage"
        },
        {
          "line": 255,
          "event": "onClick",
          "handler": "{() => setShowPassword(!showPassword)}",
          "owner": "LoginPage"
        },
        {
          "line": 314,
          "event": "onClick",
          "handler": "{() => router.push(\"/portal/login\")}",
          "owner": "LoginPage"
        },
        {
          "line": 322,
          "event": "onClick",
          "handler": "{() => {\n                toast.info(\"Você já está na página de login do profissional.\");\n              }}",
          "owner": "LoginPage"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "react-hook-form",
        "@hookform/resolvers/zod",
        "zod",
        "lucide-react",
        "react",
        "next/navigation",
        "@/lib/utils",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/pacientes/paciente-card.tsx",
      "lines": 121,
      "calls": [],
      "events": [
        {
          "line": 98,
          "event": "onClick",
          "handler": "{() => onViewDetails(paciente)}",
          "owner": "PacienteCard"
        }
      ],
      "links": [
        {
          "line": 108,
          "target": "{`https://wa.me/${principalResp.whatsapp}`}"
        }
      ],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx",
      "lines": 796,
      "calls": [
        {
          "line": 164,
          "expression": "fetch",
          "endpoint": "`https://viacep.com.br/ws/${cleanedCep}/json/`",
          "owner": "response",
          "code": "fetch(\n        `https://viacep.com.br/ws/${cleanedCep}/json/`,\n      )"
        }
      ],
      "events": [
        {
          "line": 183,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 204,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 223,
          "event": "onClick",
          "handler": "{() => setActiveTab(tab.id)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 240,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 260,
          "event": "onChange",
          "handler": "{(e) => setNome(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 273,
          "event": "onChange",
          "handler": "{(e) => setDataNascimento(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 284,
          "event": "onChange",
          "handler": "{(e) => setSexo(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 301,
          "event": "onChange",
          "handler": "{(e) => setCpf(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 312,
          "event": "onChange",
          "handler": "{(e) => setStatus(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 335,
          "event": "onChange",
          "handler": "{(e) => setModeloCobranca(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 356,
          "event": "onChange",
          "handler": "{(e) => setValorConsulta(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 376,
          "event": "onChange",
          "handler": "{(e) => setCep(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 377,
          "event": "onBlur",
          "handler": "{handleCepBlur}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 390,
          "event": "onChange",
          "handler": "{(e) => setLogradouro(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 403,
          "event": "onChange",
          "handler": "{(e) => setNumero(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 416,
          "event": "onChange",
          "handler": "{(e) => setComplemento(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 429,
          "event": "onChange",
          "handler": "{(e) => setBairro(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 442,
          "event": "onChange",
          "handler": "{(e) => setCidade(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 456,
          "event": "onChange",
          "handler": "{(e) =>\n                            setEstado(e.target.value.toUpperCase())\n                          }",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 483,
          "event": "onChange",
          "handler": "{(e) => setResponsavelNome(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 494,
          "event": "onChange",
          "handler": "{(e) =>\n                          setResponsavelParentesco(e.target.value)\n                        }",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 518,
          "event": "onChange",
          "handler": "{(e) =>\n                          setResponsavelProfissao(e.target.value)\n                        }",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 534,
          "event": "onChange",
          "handler": "{(e) => setResponsavelTel(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 547,
          "event": "onChange",
          "handler": "{(e) => setResponsavelEmail(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 570,
          "event": "onChange",
          "handler": "{(e) => setEscola(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 583,
          "event": "onChange",
          "handler": "{(e) => setSerie(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 594,
          "event": "onChange",
          "handler": "{(e) => setTurnoEscolar(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 612,
          "event": "onChange",
          "handler": "{(e) => setNomeProf(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 625,
          "event": "onChange",
          "handler": "{(e) => setCoordenador(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 648,
          "event": "onChange",
          "handler": "{(e) => setDiagnosticoDesc(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 661,
          "event": "onChange",
          "handler": "{(e) => setDiagnosticoCid(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 674,
          "event": "onChange",
          "handler": "{(e) => setMedicamentos(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 687,
          "event": "onChange",
          "handler": "{(e) => setAlergias(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 700,
          "event": "onChange",
          "handler": "{(e) =>\n                          setSensibilidadeSensorial(e.target.value)\n                        }",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 715,
          "event": "onChange",
          "handler": "{(e) => setHiperfoco(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 728,
          "event": "onChange",
          "handler": "{(e) => setObservacoes(e.target.value)}",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 743,
          "event": "onClick",
          "handler": "{() => {\n                        if (activeTab === \"contato\") setActiveTab(\"dados\");\n                        else if (activeTab === \"escola\")\n                          setActiveTab(\"contato\");\n                        else if (activeTab === \"clinico\")",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 758,
          "event": "onClick",
          "handler": "{() => {\n                        if (activeTab === \"dados\") setActiveTab(\"contato\");\n                        else if (activeTab === \"contato\")\n                          setActiveTab(\"escola\");\n                        else if (activeTab === \"escola\")\n",
          "owner": "PacienteCreateModal"
        },
        {
          "line": 775,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PacienteCreateModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/paciente-payload",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx",
      "lines": 791,
      "calls": [
        {
          "line": 61,
          "expression": "api.get",
          "endpoint": "`/contratos/paciente/${selectedPaciente.id}`",
          "owner": "res",
          "code": "api.get(`/contratos/paciente/${selectedPaciente.id}`)"
        },
        {
          "line": 80,
          "expression": "api.post",
          "endpoint": "\"/contratos\"",
          "owner": "res",
          "code": "api.post(\"/contratos\", {\n        pacienteId: selectedPaciente.id,\n        tipo: cTipo,\n        titulo: cTitulo,\n        caminho: `/storage/contratos/${selectedPaciente.nome.toLowerCase().replace(/ /g, \"_\")}_${Date.now()}.pdf`,\n        valorMensal: cTipo === \"contrato\" ? parseFloat(cValor) || 0 : null,\n        qtdParcelas: cTipo === \"contrato\" ? parseInt(cParcelas) || 1 : null,\n        diaVenciment"
        },
        {
          "line": 96,
          "expression": "api.post",
          "endpoint": "`/contratos/${createdContrato.id}/upload`",
          "owner": "handleCreateContrato",
          "code": "api.post(`/contratos/${createdContrato.id}/upload`, formData, {\n          headers: { \"Content-Type\": \"multipart/form-data\" }\n        })"
        },
        {
          "line": 122,
          "expression": "api.put",
          "endpoint": "`/contratos/${signingContratoId}/assinar`",
          "owner": "submitSignature",
          "code": "api.put(`/contratos/${signingContratoId}/assinar`, {\n        assinaturaBase64: base64\n      })"
        },
        {
          "line": 137,
          "expression": "api.delete",
          "endpoint": "`/contratos/${id}`",
          "owner": "handleDeleteContrato",
          "code": "api.delete(`/contratos/${id}`)"
        }
      ],
      "events": [
        {
          "line": 151,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 178,
          "event": "onClick",
          "handler": "{() => {\n                    router.push(`/prontuarios?pacienteId=${selectedPaciente.id}`);\n                    onClose();\n                  }}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 188,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 208,
          "event": "onClick",
          "handler": "{() => setActiveProfileTab(tab.id)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 546,
          "event": "onClick",
          "handler": "{() => setIsNewContratoOpen(true)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 614,
          "event": "onClick",
          "handler": "{() => handleDeleteContrato(cont.id)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 623,
          "event": "onClick",
          "handler": "{() => handleSignContrato(cont.id)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 639,
          "event": "onClick",
          "handler": "{() => setIsNewContratoOpen(false)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 653,
          "event": "onClick",
          "handler": "{() => setIsNewContratoOpen(false)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 658,
          "event": "onSubmit",
          "handler": "{handleCreateContrato}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 665,
          "event": "onChange",
          "handler": "{(e) => setCTitulo(e.target.value)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 674,
          "event": "onChange",
          "handler": "{(e) => setCTipo(e.target.value)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 693,
          "event": "onChange",
          "handler": "{(e) => setCValor(e.target.value)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 702,
          "event": "onChange",
          "handler": "{(e) => setCParcelas(e.target.value)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 715,
          "event": "onChange",
          "handler": "{(e) => setCDiaVenc(e.target.value)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 728,
          "event": "onChange",
          "handler": "{(e) => setVincularPDF(e.target.checked)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 742,
          "event": "onChange",
          "handler": "{(e) => setCUploadFile(e.target.files?.[0] || null)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 752,
          "event": "onClick",
          "handler": "{() => setIsNewContratoOpen(false)}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 774,
          "event": "onClose",
          "handler": "{() => {\n                          setIsSignatureModalOpen(false);\n                          setSigningContratoId(null);\n                        }}",
          "owner": "PacienteDetailsDrawer"
        },
        {
          "line": 778,
          "event": "onSave",
          "handler": "{submitSignature}",
          "owner": "PacienteDetailsDrawer"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "next/navigation",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "sonner",
        "@/types",
        "./signature-pad-modal"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx",
      "lines": 131,
      "calls": [],
      "events": [
        {
          "line": 82,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 89,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 100,
          "event": "onMouseDown",
          "handler": "{startDrawing}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 101,
          "event": "onMouseMove",
          "handler": "{draw}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 102,
          "event": "onMouseUp",
          "handler": "{stopDrawing}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 103,
          "event": "onMouseLeave",
          "handler": "{stopDrawing}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 104,
          "event": "onTouchStart",
          "handler": "{startDrawing}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 105,
          "event": "onTouchMove",
          "handler": "{draw}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 106,
          "event": "onTouchEnd",
          "handler": "{stopDrawing}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 113,
          "event": "onClick",
          "handler": "{clearCanvas}",
          "owner": "SignaturePadModal"
        },
        {
          "line": 121,
          "event": "onClick",
          "handler": "{saveSignature}",
          "owner": "SignaturePadModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/pacientes-page.tsx",
      "lines": 214,
      "calls": [
        {
          "line": 32,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "res",
          "code": "api.get(\"/pacientes\")"
        },
        {
          "line": 63,
          "expression": "api.post",
          "endpoint": "\"/pacientes\"",
          "owner": "handleCreatePaciente",
          "code": "api.post(\"/pacientes\", buildPacientePayload(data))"
        }
      ],
      "events": [
        {
          "line": 116,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(true)}",
          "owner": "PacientesPage"
        },
        {
          "line": 138,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "PacientesPage"
        },
        {
          "line": 152,
          "event": "onClick",
          "handler": "{() => setStatusFilter(status)}",
          "owner": "PacientesPage"
        },
        {
          "line": 180,
          "event": "onViewDetails",
          "handler": "{(p) => setSelectedPaciente(p)}",
          "owner": "PacientesPage"
        },
        {
          "line": 202,
          "event": "onClose",
          "handler": "{() => setSelectedPaciente(null)}",
          "owner": "PacientesPage"
        },
        {
          "line": 208,
          "event": "onClose",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "PacientesPage"
        },
        {
          "line": 209,
          "event": "onSubmit",
          "handler": "{handleCreatePaciente}",
          "owner": "PacientesPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/paciente-payload",
        "@/lib/api-errors",
        "@/lib/api",
        "sonner",
        "./pacientes/paciente-card",
        "./pacientes/paciente-details-drawer",
        "./pacientes/paciente-create-modal",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/perfil-page.tsx",
      "lines": 441,
      "calls": [
        {
          "line": 37,
          "expression": "api.get",
          "endpoint": "\"/auth/me\"",
          "owner": "res",
          "code": "api.get(\"/auth/me\")"
        },
        {
          "line": 52,
          "expression": "api.get",
          "endpoint": "\"/financeiro/meus-contracheques\"",
          "owner": "res",
          "code": "api.get(\"/financeiro/meus-contracheques\")"
        },
        {
          "line": 80,
          "expression": "api.put",
          "endpoint": "`/usuarios/${user.id}`",
          "owner": "handleUpdateProfile",
          "code": "api.put(`/usuarios/${user.id}`, { nome, foto })"
        },
        {
          "line": 120,
          "expression": "api.put",
          "endpoint": "`/usuarios/${user.id}/senha`",
          "owner": "handleChangePassword",
          "code": "api.put(`/usuarios/${user.id}/senha`, { novaSenha, senhaAtual })"
        }
      ],
      "events": [
        {
          "line": 212,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"dados\")}",
          "owner": "PerfilPage"
        },
        {
          "line": 225,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"senha\")}",
          "owner": "PerfilPage"
        },
        {
          "line": 238,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"holerites\")}",
          "owner": "PerfilPage"
        },
        {
          "line": 259,
          "event": "onSubmit",
          "handler": "{handleUpdateProfile}",
          "owner": "PerfilPage"
        },
        {
          "line": 271,
          "event": "onChange",
          "handler": "{(e) => setNome(e.target.value)}",
          "owner": "PerfilPage"
        },
        {
          "line": 296,
          "event": "onChange",
          "handler": "{(e) => setFoto(e.target.value)}",
          "owner": "PerfilPage"
        },
        {
          "line": 316,
          "event": "onSubmit",
          "handler": "{handleChangePassword}",
          "owner": "PerfilPage"
        },
        {
          "line": 330,
          "event": "onChange",
          "handler": "{(e) => setNovaSenha(e.target.value)}",
          "owner": "PerfilPage"
        },
        {
          "line": 336,
          "event": "onClick",
          "handler": "{() => setShowNovaSenha(!showNovaSenha)}",
          "owner": "PerfilPage"
        },
        {
          "line": 350,
          "event": "onChange",
          "handler": "{(e) => setConfirmarSenha(e.target.value)}",
          "owner": "PerfilPage"
        },
        {
          "line": 356,
          "event": "onClick",
          "handler": "{() => setShowConfirmarSenha(!showConfirmarSenha)}",
          "owner": "PerfilPage"
        },
        {
          "line": 420,
          "event": "onClick",
          "handler": "{() => handlePrintContracheque(l)}",
          "owner": "PerfilPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "framer-motion",
        "@/lib/private-download",
        "@/lib/api",
        "sonner",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/plano-terapeutico/plano-card.tsx",
      "lines": 75,
      "calls": [],
      "events": [
        {
          "line": 56,
          "event": "onClick",
          "handler": "{() => onUpdateProgresso(meta.id, meta.progresso)}",
          "owner": "PlanoCard"
        },
        {
          "line": 65,
          "event": "onClick",
          "handler": "{() => onSelectMeta(meta)}",
          "owner": "PlanoCard"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx",
      "lines": 218,
      "calls": [],
      "events": [
        {
          "line": 33,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 49,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 57,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 65,
          "event": "onChange",
          "handler": "{(e) => setObjetivo(e.target.value)}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 75,
          "event": "onChange",
          "handler": "{(e) => setDescricao(e.target.value)}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 87,
          "event": "onChange",
          "handler": "{(e) => setPrazo(e.target.value)}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 95,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoMetaModal"
        },
        {
          "line": 147,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoProgressoModal"
        },
        {
          "line": 160,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoProgressoModal"
        },
        {
          "line": 168,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "PlanoProgressoModal"
        },
        {
          "line": 179,
          "event": "onChange",
          "handler": "{(e) => setProgressoVal(parseInt(e.target.value))}",
          "owner": "PlanoProgressoModal"
        },
        {
          "line": 190,
          "event": "onChange",
          "handler": "{(e) => setProgressoNota(e.target.value)}",
          "owner": "PlanoProgressoModal"
        },
        {
          "line": 199,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PlanoProgressoModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/plano-terapeutico-page.tsx",
      "lines": 8,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "./prontuarios-page"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/ponto-page.tsx",
      "lines": 1448,
      "calls": [
        {
          "line": 136,
          "expression": "api.get",
          "endpoint": "\"/ponto/me\"",
          "owner": "res",
          "code": "api.get(\"/ponto/me\")"
        },
        {
          "line": 147,
          "expression": "api.get",
          "endpoint": "\"/ponto/admin/solicitacoes\"",
          "owner": "[resRequests, resHolidays, resUsers]",
          "code": "api.get(\"/ponto/admin/solicitacoes\")"
        },
        {
          "line": 148,
          "expression": "api.get",
          "endpoint": "\"/ponto/admin/feriados\"",
          "owner": "[resRequests, resHolidays, resUsers]",
          "code": "api.get(\"/ponto/admin/feriados\")"
        },
        {
          "line": 149,
          "expression": "api.get",
          "endpoint": "\"/usuarios\"",
          "owner": "[resRequests, resHolidays, resUsers]",
          "code": "api.get(\"/usuarios\")"
        },
        {
          "line": 169,
          "expression": "api.get",
          "endpoint": "`/ponto/admin/todos?inicio=${historyStart}&fim=${historyEnd}`",
          "owner": "res",
          "code": "api.get(`/ponto/admin/todos?inicio=${historyStart}&fim=${historyEnd}`)"
        },
        {
          "line": 237,
          "expression": "api.post",
          "endpoint": "\"/ponto/bater\"",
          "owner": "res",
          "code": "api.post(\"/ponto/bater\", {\n        latitude: gpsCoords.latitude,\n        longitude: gpsCoords.longitude,\n        fotoAuditoriaBase64: photoBase64,\n      })"
        },
        {
          "line": 268,
          "expression": "api.post",
          "endpoint": "\"/ponto/solicitar-ajuste\"",
          "owner": "handleSolicitarAjuste",
          "code": "api.post(\"/ponto/solicitar-ajuste\", payload)"
        },
        {
          "line": 283,
          "expression": "api.post",
          "endpoint": "`/ponto/admin/avaliar-ajuste/${id}`",
          "owner": "handleAvaliarSolicitacao",
          "code": "api.post(`/ponto/admin/avaliar-ajuste/${id}`, { aprovado })"
        },
        {
          "line": 299,
          "expression": "api.put",
          "endpoint": "`/ponto/admin/usuario/${selectedEmp.id}/horarios`",
          "owner": "handleSaveSchedule",
          "code": "api.put(`/ponto/admin/usuario/${selectedEmp.id}/horarios`, {\n        horariosTrabalho: schedule,\n        custoValeTransporte: Number(custoVT)\n      })"
        },
        {
          "line": 319,
          "expression": "api.post",
          "endpoint": "\"/ponto/admin/feriados\"",
          "owner": "handleCreateHoliday",
          "code": "api.post(\"/ponto/admin/feriados\", {\n        data: newHolidayDate,\n        descricao: newHolidayDesc\n      })"
        },
        {
          "line": 335,
          "expression": "api.delete",
          "endpoint": "`/ponto/admin/feriados/${id}`",
          "owner": "handleDeleteHoliday",
          "code": "api.delete(`/ponto/admin/feriados/${id}`)"
        },
        {
          "line": 381,
          "expression": "api.post",
          "endpoint": "\"/ponto/admin/lancar-transporte\"",
          "owner": "res",
          "code": "api.post(\"/ponto/admin/lancar-transporte\", {\n        mesReferencia: vtMonth,\n        diasUteis,\n        colaboradorIds: selectedVTEmployees\n      })"
        }
      ],
      "events": [
        {
          "line": 466,
          "event": "onClick",
          "handler": "{handleBaterPonto}",
          "owner": "PontoPage"
        },
        {
          "line": 491,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"meu\")}",
          "owner": "PontoPage"
        },
        {
          "line": 506,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"admin-todos\")}",
          "owner": "PontoPage"
        },
        {
          "line": 519,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"admin-solicitacoes\")}",
          "owner": "PontoPage"
        },
        {
          "line": 535,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"admin-horarios\")}",
          "owner": "PontoPage"
        },
        {
          "line": 548,
          "event": "onClick",
          "handler": "{() => setActiveTab(\"admin-transporte\")}",
          "owner": "PontoPage"
        },
        {
          "line": 601,
          "event": "onClick",
          "handler": "{() => setIsAjusteModalOpen(true)}",
          "owner": "PontoPage"
        },
        {
          "line": 637,
          "event": "onClick",
          "handler": "{() => {\n                                  setLightboxUrl(r.fotoAuditoria!);\n                                  setIsLightboxOpen(true);\n                                }}",
          "owner": "PontoPage"
        },
        {
          "line": 702,
          "event": "onChange",
          "handler": "{(e) => setHistoryStart(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 712,
          "event": "onChange",
          "handler": "{(e) => setHistoryEnd(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 724,
          "event": "onChange",
          "handler": "{(e) => setHistorySearch(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 761,
          "event": "onClick",
          "handler": "{() => {\n                                setLightboxUrl(r.fotoAuditoria!);\n                                setIsLightboxOpen(true);\n                              }}",
          "owner": "PontoPage"
        },
        {
          "line": 862,
          "event": "onClick",
          "handler": "{() => {\n                                setLightboxUrl(r.fotoAuditoria!);\n                                setIsLightboxOpen(true);\n                              }}",
          "owner": "PontoPage"
        },
        {
          "line": 888,
          "event": "onClick",
          "handler": "{() => handleAvaliarSolicitacao(r.id, false)}",
          "owner": "PontoPage"
        },
        {
          "line": 894,
          "event": "onClick",
          "handler": "{() => handleAvaliarSolicitacao(r.id, true)}",
          "owner": "PontoPage"
        },
        {
          "line": 950,
          "event": "onClick",
          "handler": "{() => openHorarioModal(emp)}",
          "owner": "PontoPage"
        },
        {
          "line": 982,
          "event": "onChange",
          "handler": "{(e) => setVtMonth(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1001,
          "event": "onSubmit",
          "handler": "{handleCreateHoliday}",
          "owner": "PontoPage"
        },
        {
          "line": 1009,
          "event": "onChange",
          "handler": "{(e) => setNewHolidayDate(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1020,
          "event": "onChange",
          "handler": "{(e) => setNewHolidayDesc(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1044,
          "event": "onClick",
          "handler": "{() => handleDeleteHoliday(h.id)}",
          "owner": "PontoPage"
        },
        {
          "line": 1071,
          "event": "onClick",
          "handler": "{handleLaunchVT}",
          "owner": "PontoPage"
        },
        {
          "line": 1098,
          "event": "onChange",
          "handler": "{(e) => {\n                            if (e.target.checked) {\n                              setSelectedVTEmployees([...selectedVTEmployees, emp.id]);\n                            } else {\n                              setSelectedVTEmployees(selectedVT",
          "owner": "PontoPage"
        },
        {
          "line": 1134,
          "event": "onClick",
          "handler": "{() => setIsAjusteModalOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1148,
          "event": "onClick",
          "handler": "{() => setIsAjusteModalOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1153,
          "event": "onSubmit",
          "handler": "{handleSolicitarAjuste}",
          "owner": "PontoPage"
        },
        {
          "line": 1160,
          "event": "onChange",
          "handler": "{(e) => setAjusteDia(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1171,
          "event": "onChange",
          "handler": "{(e) => setAjusteEntrada(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1181,
          "event": "onChange",
          "handler": "{(e) => setAjusteSaida(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1194,
          "event": "onChange",
          "handler": "{(e) => setAjusteJustificativa(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1202,
          "event": "onClick",
          "handler": "{() => setIsAjusteModalOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1224,
          "event": "onClick",
          "handler": "{() => setIsHorarioModalOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1238,
          "event": "onClick",
          "handler": "{() => { setIsHorarioModalOpen(false); setSelectedEmp(null); }}",
          "owner": "PontoPage"
        },
        {
          "line": 1243,
          "event": "onSubmit",
          "handler": "{handleSaveSchedule}",
          "owner": "PontoPage"
        },
        {
          "line": 1251,
          "event": "onChange",
          "handler": "{(e) => setHorarioEntrada(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1262,
          "event": "onChange",
          "handler": "{(e) => setHorarioSaida(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1275,
          "event": "onChange",
          "handler": "{(e) => setCustoVT(e.target.value)}",
          "owner": "PontoPage"
        },
        {
          "line": 1285,
          "event": "onClick",
          "handler": "{() => { setIsHorarioModalOpen(false); setSelectedEmp(null); }}",
          "owner": "PontoPage"
        },
        {
          "line": 1310,
          "event": "onClose",
          "handler": "{() => {\n                if (webcamStream) {\n                  webcamStream.getTracks().forEach((track) => track.stop());\n                }\n                setWebcamStream(null);\n                setIsWebcamModalOpen(false);\n              }}",
          "owner": "PontoPage"
        },
        {
          "line": 1317,
          "event": "onCapture",
          "handler": "{async () => {\n                setCapturing(true);\n                const video = videoRef.current;\n                let photoBase64 = \"\";\n                if (video) {\n                  try {\n                    const canvas = document.createElement(\"c",
          "owner": "PontoPage"
        },
        {
          "line": 1351,
          "event": "onClick",
          "handler": "{() => setIsLightboxOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1362,
          "event": "onClick",
          "handler": "{() => setIsLightboxOpen(false)}",
          "owner": "PontoPage"
        },
        {
          "line": 1403,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "WebcamModal"
        },
        {
          "line": 1428,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "WebcamModal"
        },
        {
          "line": 1437,
          "event": "onClick",
          "handler": "{onCapture}",
          "owner": "WebcamModal"
        }
      ],
      "links": [
        {
          "line": 651,
          "target": "{`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}"
        },
        {
          "line": 775,
          "target": "{`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}"
        },
        {
          "line": 873,
          "target": "{`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}"
        }
      ],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/api",
        "sonner",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/portal-dashboard-page.tsx",
      "lines": 421,
      "calls": [
        {
          "line": 102,
          "expression": "api.get",
          "endpoint": "`/pacientes/${pId}`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/pacientes/${pId}`)"
        },
        {
          "line": 103,
          "expression": "api.get",
          "endpoint": "`/pacientes/${pId}/agendamentos`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/pacientes/${pId}/agendamentos`)"
        },
        {
          "line": 104,
          "expression": "api.get",
          "endpoint": "`/prontuarios/paciente/${pId}`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/prontuarios/paciente/${pId}`)"
        },
        {
          "line": 105,
          "expression": "api.get",
          "endpoint": "`/pacientes/${pId}/financeiro`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/pacientes/${pId}/financeiro`)"
        },
        {
          "line": 106,
          "expression": "api.get",
          "endpoint": "`/exercicios/paciente/${pId}`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/exercicios/paciente/${pId}`)"
        },
        {
          "line": 107,
          "expression": "api.get",
          "endpoint": "`/arquivos/paciente/${pId}`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/arquivos/paciente/${pId}`)"
        },
        {
          "line": 108,
          "expression": "api.get",
          "endpoint": "`/plano-terapeutico/paciente/${pId}`",
          "owner": "[pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]",
          "code": "api.get(`/plano-terapeutico/paciente/${pId}`)"
        },
        {
          "line": 127,
          "expression": "api.post",
          "endpoint": "\"/auth/logout\"",
          "owner": "handleLogout",
          "code": "api.post(\"/auth/logout\")"
        },
        {
          "line": 147,
          "expression": "api.get",
          "endpoint": "\"/profissionais\"",
          "owner": "res",
          "code": "api.get(\"/profissionais\")"
        },
        {
          "line": 171,
          "expression": "api.post",
          "endpoint": "\"/agenda\"",
          "owner": "handleScheduleSubmit",
          "code": "api.post(\"/agenda\", {\n      pacienteId: pacienteData?.id || pacienteId,\n      profissionalId: profId,\n      data: start.toISOString(),\n      dataFim: end.toISOString(),\n      tipo,\n      observacoes: obs || \"Agendado via Portal dos Pais\",\n    })"
        },
        {
          "line": 186,
          "expression": "api.put",
          "endpoint": "`/exercicios/${ex.id}`",
          "owner": "handleCompleteExercise",
          "code": "api.put(`/exercicios/${ex.id}`, {\n        realizado: true,\n        observacaoResponsavel: \"Atividade realizada com sucesso em casa.\",\n      })"
        }
      ],
      "events": [
        {
          "line": 207,
          "event": "onClick",
          "handler": "{() => pacienteId && loadData(pacienteId)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 207,
          "event": "onClick",
          "handler": "{handleLogout}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 216,
          "event": "onFinish",
          "handler": "{() => setShowSplash(false)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 262,
          "event": "onOpenProfile",
          "handler": "{() => setActiveNavTab(\"perfil\")}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 263,
          "event": "onContactSupport",
          "handler": "{() => openWhatsApp()}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 279,
          "event": "onOpenFamilyProfile",
          "handler": "{() => setActiveNavTab(\"familia\")}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 280,
          "event": "onSelectAction",
          "handler": "{(actionKey) => {\n                switch (actionKey) {\n                  case \"agenda\":\n                    setActiveNavTab(\"agenda\");\n                    break;\n                  case \"evolucao\":\n                    setActiveModal(\"jornada\");\n      ",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 302,
          "event": "onSeeAllAppointments",
          "handler": "{() => setActiveNavTab(\"agenda\")}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 303,
          "event": "onOpenAppointmentDetails",
          "handler": "{(app) => {\n                setSelectedAppointment(app);\n                setActiveModal(\"detalhes\");\n              }}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 307,
          "event": "onOpenScheduling",
          "handler": "{handleOpenScheduling}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 318,
          "event": "onOpenWhatsApp",
          "handler": "{openWhatsApp}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 327,
          "event": "onOpenScheduling",
          "handler": "{handleOpenScheduling}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 328,
          "event": "onRefresh",
          "handler": "{() => pacienteId && loadData(pacienteId)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 329,
          "event": "onOpenWhatsApp",
          "handler": "{openWhatsApp}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 338,
          "event": "onCompleteExercise",
          "handler": "{handleCompleteExercise}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 347,
          "event": "onOpenFinance",
          "handler": "{() => setActiveNavTab(\"financeiro\")}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 348,
          "event": "onLogout",
          "handler": "{handleLogout}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 349,
          "event": "onOpenWhatsApp",
          "handler": "{openWhatsApp}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 359,
          "event": "onOpenPix",
          "handler": "{openPixPayment}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 371,
          "event": "onChangeTab",
          "handler": "{(tabId) => setActiveNavTab(tabId)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 378,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 380,
          "event": "onCompleteExercise",
          "handler": "{handleCompleteExercise}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 385,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 391,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 393,
          "event": "onOpenPix",
          "handler": "{openPixPayment}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 398,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 404,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 406,
          "event": "onSubmit",
          "handler": "{handleScheduleSubmit}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 411,
          "event": "onClose",
          "handler": "{() => setActiveModal(null)}",
          "owner": "PortalDashboardPage"
        },
        {
          "line": 414,
          "event": "onWhatsApp",
          "handler": "{openWhatsApp}",
          "owner": "PortalDashboardPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "next/navigation",
        "next/font/google",
        "framer-motion",
        "@/lib/api",
        "sonner",
        "@/components/portal"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/portal-login-page.tsx",
      "lines": 161,
      "calls": [
        {
          "line": 29,
          "expression": "api.post",
          "endpoint": "\"/auth/login-responsavel\"",
          "owner": "res",
          "code": "api.post(\"/auth/login-responsavel\", { email, password })"
        }
      ],
      "events": [
        {
          "line": 82,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "PortalLoginPage"
        },
        {
          "line": 103,
          "event": "onChange",
          "handler": "{(e) => setEmail(e.target.value)}",
          "owner": "PortalLoginPage"
        },
        {
          "line": 128,
          "event": "onChange",
          "handler": "{(e) => setPassword(e.target.value)}",
          "owner": "PortalLoginPage"
        }
      ],
      "links": [
        {
          "line": 113,
          "target": "\"https://wa.me/5571999550803?text=Olá,%20esqueci%20minha%20senha%20do%20Portal%20dos%20Pais.\""
        }
      ],
      "imports": [
        "react",
        "next/navigation",
        "framer-motion",
        "next/font/google",
        "lucide-react",
        "@/lib/api"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/profissionais/profissional-card.tsx",
      "lines": 134,
      "calls": [],
      "events": [
        {
          "line": 115,
          "event": "onClick",
          "handler": "{() => onSelectProf(prof)}",
          "owner": "ProfissionalCard"
        }
      ],
      "links": [
        {
          "line": 124,
          "target": "{`mailto:${prof.email}`}"
        }
      ],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/profissionais/profissional-modal.tsx",
      "lines": 653,
      "calls": [
        {
          "line": 89,
          "expression": "fetch",
          "endpoint": "`https://viacep.com.br/ws/${cleanCep}/json/`",
          "owner": "response",
          "code": "fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)"
        }
      ],
      "events": [
        {
          "line": 188,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 206,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 222,
          "event": "onClick",
          "handler": "{() => setActiveTab(tab.id)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 238,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 252,
          "event": "onChange",
          "handler": "{(e) => setNome(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 264,
          "event": "onChange",
          "handler": "{(e) => setCpfCnpj(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 276,
          "event": "onChange",
          "handler": "{(e) => setTelefone(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 289,
          "event": "onChange",
          "handler": "{(e) => setEmail(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 305,
          "event": "onChange",
          "handler": "{(e) => handleCepChange(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 315,
          "event": "onChange",
          "handler": "{(e) => setLogradouro(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 328,
          "event": "onChange",
          "handler": "{(e) => setNumero(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 338,
          "event": "onChange",
          "handler": "{(e) => setComplemento(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 351,
          "event": "onChange",
          "handler": "{(e) => setBairro(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 361,
          "event": "onChange",
          "handler": "{(e) => setCidade(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 372,
          "event": "onChange",
          "handler": "{(e) => setUf(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 388,
          "event": "onChange",
          "handler": "{(e) => setTipo(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 408,
          "event": "onChange",
          "handler": "{(e) => setNewEspecialidade(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 409,
          "event": "onKeyDown",
          "handler": "{(e) => {\n                            if (e.key === \"Enter\") {\n                              e.preventDefault();\n                              addEspecialidade(newEspecialidade);\n                            }\n                          }}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 419,
          "event": "onClick",
          "handler": "{() => addEspecialidade(newEspecialidade)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 433,
          "event": "onClick",
          "handler": "{() => addEspecialidade(esp)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 452,
          "event": "onClick",
          "handler": "{() => removeEspecialidade(idx)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 471,
          "event": "onChange",
          "handler": "{(e) => setFormacao(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 483,
          "event": "onChange",
          "handler": "{(e) => setRegistro(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 494,
          "event": "onChange",
          "handler": "{(e) => setOrgaoRegistro(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 510,
          "event": "onChange",
          "handler": "{(e) => setTipoContrato(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 526,
          "event": "onChange",
          "handler": "{(e) => setCargaHoraria(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 537,
          "event": "onChange",
          "handler": "{(e) => setSalarioBase(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 548,
          "event": "onChange",
          "handler": "{(e) => setComissaoPorcentagem(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 559,
          "event": "onChange",
          "handler": "{(e) => setChavePix(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 575,
          "event": "onChange",
          "handler": "{(e) => setBio(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 587,
          "event": "onChange",
          "handler": "{(e) => setCor(e.target.value)}",
          "owner": "ProfissionalModal"
        },
        {
          "line": 605,
          "event": "onClick",
          "handler": "{() => {\n                        if (activeTab === \"registro\") setActiveTab(\"dados\");\n                        else if (activeTab === \"contrato\") setActiveTab(\"registro\");\n                        else if (activeTab === \"perfil\") setActiveTab(\"contrato",
          "owner": "ProfissionalModal"
        },
        {
          "line": 618,
          "event": "onClick",
          "handler": "{() => {\n                        if (activeTab === \"dados\") setActiveTab(\"registro\");\n                        else if (activeTab === \"registro\") setActiveTab(\"contrato\");\n                        else if (activeTab === \"contrato\") setActiveTab(\"perfil",
          "owner": "ProfissionalModal"
        },
        {
          "line": 633,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "ProfissionalModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/profissionais-page.tsx",
      "lines": 449,
      "calls": [
        {
          "line": 48,
          "expression": "api.get",
          "endpoint": "\"/profissionais\"",
          "owner": "res",
          "code": "api.get(\"/profissionais\")"
        },
        {
          "line": 151,
          "expression": "api.post",
          "endpoint": "\"/profissionais\"",
          "owner": "handleCreateProf",
          "code": "api.post(\"/profissionais\", payload)"
        }
      ],
      "events": [
        {
          "line": 188,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(true)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 206,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 215,
          "event": "onClick",
          "handler": "{() => setActiveSpecialty(tipo)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 241,
          "event": "onSelectProf",
          "handler": "{(p) => setSelectedProf(p)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 257,
          "event": "onClick",
          "handler": "{() => setSelectedProf(null)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 284,
          "event": "onClick",
          "handler": "{() => setSelectedProf(null)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 443,
          "event": "onClose",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "ProfissionaisPage"
        },
        {
          "line": 444,
          "event": "onSubmit",
          "handler": "{handleCreateProf}",
          "owner": "ProfissionaisPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/utils",
        "@/lib/api-errors",
        "@/lib/api",
        "sonner",
        "./profissionais/profissional-card",
        "./profissionais/profissional-modal",
        "@/types"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/paciente-profile-banner.tsx",
      "lines": 146,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "@/lib/profissional-label",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx",
      "lines": 646,
      "calls": [
        {
          "line": 92,
          "expression": "api.post",
          "endpoint": "\"/exercicios\"",
          "owner": "response",
          "code": "api.post(\"/exercicios\", { pacienteId: paciente.id, titulo: recTitulo, tipo: recTipo, descricao: recDescricao, url: recUrl || undefined })"
        },
        {
          "line": 109,
          "expression": "api.delete",
          "endpoint": "`/exercicios/${id}`",
          "owner": "handleDeleteRecurso",
          "code": "api.delete(`/exercicios/${id}`)"
        },
        {
          "line": 129,
          "expression": "api.post",
          "endpoint": "\"/arquivos/upload\"",
          "owner": "response",
          "code": "api.post(\"/arquivos/upload\", form, {headers:{\"Content-Type\":\"multipart/form-data\"}, onUploadProgress: event => setUploadProgress(event.total ? Math.round(event.loaded / event.total * 100) : 0)})"
        }
      ],
      "events": [
        {
          "line": 225,
          "event": "onChange",
          "handler": "{(e) => setSearchQuery(e.target.value)}",
          "owner": "TabAtividades"
        },
        {
          "line": 234,
          "event": "onClick",
          "handler": "{() => setSelectedCategory(tab.id)}",
          "owner": "TabAtividades"
        },
        {
          "line": 318,
          "event": "onClick",
          "handler": "{() => setPreviewMedia(rec)}",
          "owner": "TabAtividades"
        },
        {
          "line": 329,
          "event": "onClick",
          "handler": "{() => handleDeleteRecurso(rec.id, rec.titulo)}",
          "owner": "TabAtividades"
        },
        {
          "line": 351,
          "event": "onClick",
          "handler": "{() => setPreviewMedia(null)}",
          "owner": "TabAtividades"
        },
        {
          "line": 374,
          "event": "onClick",
          "handler": "{() => setPreviewMedia(null)}",
          "owner": "TabAtividades"
        },
        {
          "line": 395,
          "event": "onClick",
          "handler": "{()=>openMaterial(previewMedia.url,previewMedia.titulo).catch(()=>toast.error(\"Não foi possível abrir o vídeo.\"))}",
          "owner": "TabAtividades"
        },
        {
          "line": 410,
          "event": "onClick",
          "handler": "{() => openMaterial(previewMedia.url, previewMedia.titulo).catch(()=>toast.error(\"Não foi possível baixar o documento.\"))}",
          "owner": "TabAtividades"
        },
        {
          "line": 486,
          "event": "onClick",
          "handler": "{() => setPreviewMedia(null)}",
          "owner": "TabAtividades"
        },
        {
          "line": 501,
          "event": "onClick",
          "handler": "{() => setIsNewRecursoModalOpen(false)}",
          "owner": "TabAtividades"
        },
        {
          "line": 516,
          "event": "onClick",
          "handler": "{() => setIsNewRecursoModalOpen(false)}",
          "owner": "TabAtividades"
        },
        {
          "line": 523,
          "event": "onSubmit",
          "handler": "{handleCreateRecurso}",
          "owner": "TabAtividades"
        },
        {
          "line": 529,
          "event": "onDragOver",
          "handler": "{handleDragOver}",
          "owner": "TabAtividades"
        },
        {
          "line": 530,
          "event": "onDrop",
          "handler": "{handleDropFile}",
          "owner": "TabAtividades"
        },
        {
          "line": 559,
          "event": "onClick",
          "handler": "{() => setUploadedFileName(\"\")}",
          "owner": "TabAtividades"
        },
        {
          "line": 576,
          "event": "onChange",
          "handler": "{(e) => setRecTitulo(e.target.value)}",
          "owner": "TabAtividades"
        },
        {
          "line": 586,
          "event": "onChange",
          "handler": "{(e) => setRecTipo(e.target.value)}",
          "owner": "TabAtividades"
        },
        {
          "line": 602,
          "event": "onChange",
          "handler": "{(e) => setRecUrl(e.target.value)}",
          "owner": "TabAtividades"
        },
        {
          "line": 614,
          "event": "onChange",
          "handler": "{(e) => setRecDescricao(e.target.value)}",
          "owner": "TabAtividades"
        },
        {
          "line": 625,
          "event": "onClick",
          "handler": "{() => setIsNewRecursoModalOpen(false)}",
          "owner": "TabAtividades"
        }
      ],
      "links": [
        {
          "line": 431,
          "target": "{previewMedia.url}"
        }
      ],
      "imports": [
        "@/lib/private-download",
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "sonner",
        "@/lib/api",
        "@/lib/api-errors"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx",
      "lines": 238,
      "calls": [
        {
          "line": 51,
          "expression": "api.post",
          "endpoint": "\"/avaliacoes\"",
          "owner": "response",
          "code": "api.post(\"/avaliacoes\", { pacienteId: paciente.id, tipo: newTipo, conclusao: newConclusao, respostas: newAv.respostas })"
        }
      ],
      "events": [
        {
          "line": 83,
          "event": "onClick",
          "handler": "{() => setActiveAvaliacao(av)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 143,
          "event": "onClick",
          "handler": "{() => setIsNewAvaliacaoModalOpen(false)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 157,
          "event": "onClick",
          "handler": "{() => setIsNewAvaliacaoModalOpen(false)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 164,
          "event": "onSubmit",
          "handler": "{handleCreateAvaliacao}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 169,
          "event": "onChange",
          "handler": "{(e) => setNewTipo(e.target.value)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 186,
          "event": "onChange",
          "handler": "{(e) => setNewQ1(e.target.value)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 198,
          "event": "onChange",
          "handler": "{(e) => setNewQ2(e.target.value)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 209,
          "event": "onChange",
          "handler": "{(e) => setNewConclusao(e.target.value)}",
          "owner": "TabAvaliacoes"
        },
        {
          "line": 218,
          "event": "onClick",
          "handler": "{() => setIsNewAvaliacaoModalOpen(false)}",
          "owner": "TabAvaliacoes"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "sonner",
        "@/lib/api",
        "@/lib/api-errors"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx",
      "lines": 612,
      "calls": [
        {
          "line": 136,
          "expression": "api.post",
          "endpoint": "\"/prontuarios\"",
          "owner": "response",
          "code": "api.post(\"/prontuarios\", {\n        pacienteId: paciente.id,\n        queixaPrincipal: queixa,\n        objetivosSessao: objetivos,\n        atividadesRealizadas: atividades,\n        resultados: resultados,\n        comportamento: comportamento,\n        orientacoesPais: orientacoes,\n        proximaMeta: proximaMeta,\n        data: newPr.data,\n      })"
        },
        {
          "line": 199,
          "expression": "api.post",
          "endpoint": "`/ia/resumir-sessao/${prId}`",
          "owner": "res",
          "code": "api.post(`/ia/resumir-sessao/${prId}`)"
        }
      ],
      "events": [
        {
          "line": 227,
          "event": "onChange",
          "handler": "{(e) => setSearchHistoryTerm(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 241,
          "event": "onClick",
          "handler": "{() => setSelectedSpecialty(spec)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 314,
          "event": "onClick",
          "handler": "{() => handleCopyOrientations(pr.orientacoesPais)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 322,
          "event": "onClick",
          "handler": "{() => handleGenerateAiSummary(pr.id, pr)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 346,
          "event": "onClick",
          "handler": "{() =>\n                          setExpandedAiSummaries({\n                            ...expandedAiSummaries,\n                            [pr.id]: \"\",\n                          })\n                        }",
          "owner": "TabEvolucoes"
        },
        {
          "line": 461,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 480,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 488,
          "event": "onSubmit",
          "handler": "{handleCreateProntuario}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 499,
          "event": "onChange",
          "handler": "{(e) => setQueixa(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 513,
          "event": "onChange",
          "handler": "{(e) => setObjetivos(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 527,
          "event": "onChange",
          "handler": "{(e) => setAtividades(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 541,
          "event": "onChange",
          "handler": "{(e) => setResultados(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 555,
          "event": "onChange",
          "handler": "{(e) => setComportamento(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 569,
          "event": "onChange",
          "handler": "{(e) => setOrientacoes(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 583,
          "event": "onChange",
          "handler": "{(e) => setProximaMeta(e.target.value)}",
          "owner": "TabEvolucoes"
        },
        {
          "line": 592,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(false)}",
          "owner": "TabEvolucoes"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/profissional-label",
        "@/lib/utils",
        "@/lib/api-errors",
        "@/lib/api",
        "sonner",
        "@/lib/offline-sync"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-ficha-paciente.tsx",
      "lines": 195,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx",
      "lines": 171,
      "calls": [
        {
          "line": 33,
          "expression": "api.put",
          "endpoint": "`/frequencia/${selectedFreq.id}`",
          "owner": "handleUpdateFrequencia",
          "code": "api.put(`/frequencia/${selectedFreq.id}`, { status: newFreqStatus, justificativa: newFreqJustificativa })"
        }
      ],
      "events": [
        {
          "line": 75,
          "event": "onClick",
          "handler": "{() => {\n                      setSelectedFreq(f);\n                      setNewFreqStatus(f.status);\n                      setNewFreqJustificativa(f.justificativa);\n                    }}",
          "owner": "TabFrequencia"
        },
        {
          "line": 100,
          "event": "onClick",
          "handler": "{() => setSelectedFreq(null)}",
          "owner": "TabFrequencia"
        },
        {
          "line": 115,
          "event": "onClick",
          "handler": "{() => setSelectedFreq(null)}",
          "owner": "TabFrequencia"
        },
        {
          "line": 122,
          "event": "onSubmit",
          "handler": "{handleUpdateFrequencia}",
          "owner": "TabFrequencia"
        },
        {
          "line": 127,
          "event": "onChange",
          "handler": "{(e) => setNewFreqStatus(e.target.value)}",
          "owner": "TabFrequencia"
        },
        {
          "line": 142,
          "event": "onChange",
          "handler": "{(e) => setNewFreqJustificativa(e.target.value)}",
          "owner": "TabFrequencia"
        },
        {
          "line": 151,
          "event": "onClick",
          "handler": "{() => setSelectedFreq(null)}",
          "owner": "TabFrequencia"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "@/lib/api-errors",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx",
      "lines": 356,
      "calls": [],
      "events": [
        {
          "line": 136,
          "event": "onClick",
          "handler": "{() => {\n                        setEditingMetaId(meta.id);\n                        setNewProgressoVal(meta.progresso);\n                        setIsEditProgressoOpen(true);\n                      }}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 147,
          "event": "onClick",
          "handler": "{() => setSelectedMetaHistory(meta)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 208,
          "event": "onClick",
          "handler": "{() => setIsEditProgressoOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 219,
          "event": "onClick",
          "handler": "{() => setIsEditProgressoOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 226,
          "event": "onSubmit",
          "handler": "{handleUpdateProgresso}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 237,
          "event": "onChange",
          "handler": "{(e) => setNewProgressoVal(Number(e.target.value))}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 248,
          "event": "onChange",
          "handler": "{(e) => setNewProgressoNota(e.target.value)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 257,
          "event": "onClick",
          "handler": "{() => setIsEditProgressoOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 279,
          "event": "onClick",
          "handler": "{() => setIsNewMetaModalOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 290,
          "event": "onClick",
          "handler": "{() => setIsNewMetaModalOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 297,
          "event": "onSubmit",
          "handler": "{handleCreateMeta}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 305,
          "event": "onChange",
          "handler": "{(e) => setMetaObjetivo(e.target.value)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 316,
          "event": "onChange",
          "handler": "{(e) => setMetaDescricao(e.target.value)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 328,
          "event": "onChange",
          "handler": "{(e) => setMetaPrazo(e.target.value)}",
          "owner": "TabPlanoTerapeutico"
        },
        {
          "line": 336,
          "event": "onClick",
          "handler": "{() => setIsNewMetaModalOpen(false)}",
          "owner": "TabPlanoTerapeutico"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/prontuarios-page.tsx",
      "lines": 453,
      "calls": [
        {
          "line": 82,
          "expression": "api.get",
          "endpoint": "\"/pacientes\"",
          "owner": "res",
          "code": "api.get(\"/pacientes\", { params: { limit: 100 } })"
        },
        {
          "line": 86,
          "expression": "api.get",
          "endpoint": "`/pacientes/${encodeURIComponent(linkedId)}`",
          "owner": "linked",
          "code": "api.get(`/pacientes/${encodeURIComponent(linkedId)}`)"
        },
        {
          "line": 120,
          "expression": "api.get",
          "endpoint": "`/prontuarios/paciente/${pacId}`",
          "owner": "res",
          "code": "api.get(`/prontuarios/paciente/${pacId}`)"
        },
        {
          "line": 135,
          "expression": "api.get",
          "endpoint": "`/plano-terapeutico/paciente/${pacId}`",
          "owner": "res",
          "code": "api.get(`/plano-terapeutico/paciente/${pacId}`)"
        },
        {
          "line": 143,
          "expression": "api.get",
          "endpoint": "`/avaliacoes/paciente/${pacId}`",
          "owner": "res",
          "code": "api.get(`/avaliacoes/paciente/${pacId}`)"
        },
        {
          "line": 151,
          "expression": "api.get",
          "endpoint": "`/frequencia/paciente/${pacId}`",
          "owner": "res",
          "code": "api.get(`/frequencia/paciente/${pacId}`)"
        },
        {
          "line": 159,
          "expression": "api.get",
          "endpoint": "`/exercicios/paciente/${pacId}`",
          "owner": "res",
          "code": "api.get(`/exercicios/paciente/${pacId}`)"
        },
        {
          "line": 180,
          "expression": "api.post",
          "endpoint": "\"/plano-terapeutico\"",
          "owner": "created",
          "code": "api.post(\"/plano-terapeutico\", {pacienteId: selectedPacienteId, titulo: \"Plano terapêutico\", descricao: \"Plano individual de desenvolvimento\"})"
        },
        {
          "line": 185,
          "expression": "api.post",
          "endpoint": "`/plano-terapeutico/${planoId}/metas`",
          "owner": "response",
          "code": "api.post(`/plano-terapeutico/${planoId}/metas`, { objetivo, descricao, prazo: prazo ? new Date(prazo).toISOString() : undefined })"
        },
        {
          "line": 194,
          "expression": "api.patch",
          "endpoint": "`/plano-terapeutico/metas/${metaId}/progresso`",
          "owner": "response",
          "code": "api.patch(`/plano-terapeutico/metas/${metaId}/progresso`, { progresso: val, nota })"
        }
      ],
      "events": [
        {
          "line": 229,
          "event": "onChange",
          "handler": "{(e) => {\n                setSearchPatientTerm(e.target.value);\n                setSearchFocused(true);\n              }}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 233,
          "event": "onFocus",
          "handler": "{() => setSearchFocused(true)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 239,
          "event": "onClick",
          "handler": "{() => {\n                  setSearchPatientTerm(\"\");\n                  setSearchFocused(false);\n                }}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 256,
          "event": "onClick",
          "handler": "{() => setSearchFocused(false)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 268,
          "event": "onClick",
          "handler": "{() => {\n                        handleSelectPatient(p.id);\n                        setSearchPatientTerm(\"\");\n                        setSearchFocused(false);\n                      }}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 304,
          "event": "onClick",
          "handler": "{() => setIsModalOpen(true)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 313,
          "event": "onClick",
          "handler": "{() => setIsNewMetaModalOpen(true)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 322,
          "event": "onClick",
          "handler": "{() => setIsNewAvaliacaoModalOpen(true)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 331,
          "event": "onClick",
          "handler": "{() => setIsNewRecursoModalOpen(true)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 367,
          "event": "onClick",
          "handler": "{() => setActiveTab(tab.id)}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 399,
          "event": "onAddEvolution",
          "handler": "{handleAddEvolution}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 409,
          "event": "onAddMeta",
          "handler": "{handleAddMeta}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 410,
          "event": "onUpdateMetaProgress",
          "handler": "{handleUpdateMetaProgress}",
          "owner": "ProntuariosPage"
        },
        {
          "line": 420,
          "event": "onAddAvaliacao",
          "handler": "{handleAddAvaliacao}",
          "owner": "ProntuariosPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/types/prontuario",
        "@/lib/api",
        "sonner",
        "@/lib/api-errors",
        "@/lib/offline-sync",
        "./prontuarios/paciente-profile-banner",
        "./prontuarios/tab-evolucoes",
        "./prontuarios/tab-plano-terapeutico",
        "./prontuarios/tab-avaliacoes",
        "./prontuarios/tab-atividades",
        "./prontuarios/tab-frequencia",
        "./prontuarios/tab-ficha-paciente"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/relatorios-page.tsx",
      "lines": 187,
      "calls": [
        {
          "line": 69,
          "expression": "api.get",
          "endpoint": "`/relatorios/${endpoint}`",
          "owner": "{ data }",
          "code": "api.get(`/relatorios/${endpoint}`)"
        }
      ],
      "events": [
        {
          "line": 108,
          "event": "onChange",
          "handler": "{(e) => setSearchTerm(e.target.value)}",
          "owner": "RelatoriosPage"
        },
        {
          "line": 117,
          "event": "onClick",
          "handler": "{() => setActiveTab(tab)}",
          "owner": "RelatoriosPage"
        },
        {
          "line": 174,
          "event": "onClick",
          "handler": "{() => exportReport(rep.id, rep.titulo)}",
          "owner": "RelatoriosPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/utils",
        "@/lib/api",
        "@/lib/api-errors",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx",
      "lines": 209,
      "calls": [],
      "events": [
        {
          "line": 90,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 112,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 119,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 126,
          "event": "onChange",
          "handler": "{(e) => setProfissionalId(e.target.value)}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 148,
          "event": "onClick",
          "handler": "{() => handleToggleDay(day.id)}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 171,
          "event": "onChange",
          "handler": "{(e) => setHorarioInicio(e.target.value)}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 182,
          "event": "onChange",
          "handler": "{(e) => setHorarioFim(e.target.value)}",
          "owner": "SalaAssignmentModal"
        },
        {
          "line": 192,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaAssignmentModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/salas/sala-card.tsx",
      "lines": 128,
      "calls": [],
      "events": [
        {
          "line": 110,
          "event": "onClick",
          "handler": "{() => onViewDetails(sala)}",
          "owner": "SalaCard"
        },
        {
          "line": 118,
          "event": "onClick",
          "handler": "{() => onDelete(sala.id)}",
          "owner": "SalaCard"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/salas/sala-details-modal.tsx",
      "lines": 227,
      "calls": [],
      "events": [
        {
          "line": 49,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 72,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 125,
          "event": "onClick",
          "handler": "{onAddAssignment}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 173,
          "event": "onClick",
          "handler": "{() => onReplaceDoctor(aloc)}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 182,
          "event": "onClick",
          "handler": "{() => onEditAssignment(aloc)}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 191,
          "event": "onClick",
          "handler": "{() => onDeleteAssignment(aloc.id)}",
          "owner": "SalaDetailsModal"
        },
        {
          "line": 217,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaDetailsModal"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "@/lib/utils",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx",
      "lines": 117,
      "calls": [],
      "events": [
        {
          "line": 37,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaReplaceDoctorModal"
        },
        {
          "line": 57,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaReplaceDoctorModal"
        },
        {
          "line": 64,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "SalaReplaceDoctorModal"
        },
        {
          "line": 80,
          "event": "onChange",
          "handler": "{(e) => setSelectedDoctorId(e.target.value)}",
          "owner": "SalaReplaceDoctorModal"
        },
        {
          "line": 99,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "SalaReplaceDoctorModal"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/pages/salas-page.tsx",
      "lines": 402,
      "calls": [
        {
          "line": 38,
          "expression": "api.get",
          "endpoint": "\"/salas\"",
          "owner": "[salasRes, profsRes]",
          "code": "api.get(\"/salas\")"
        },
        {
          "line": 39,
          "expression": "api.get",
          "endpoint": "\"/profissionais\"",
          "owner": "[salasRes, profsRes]",
          "code": "api.get(\"/profissionais\")"
        },
        {
          "line": 60,
          "expression": "api.post",
          "endpoint": "\"/salas\"",
          "owner": "handleCreateSala",
          "code": "api.post(\"/salas\", {\n        nome: newNome,\n        descricao: newDesc,\n        capacidade: newCapac,\n        status: newStatus,\n        cor: newCor,\n      })"
        },
        {
          "line": 83,
          "expression": "api.delete",
          "endpoint": "`/salas/${id}`",
          "owner": "handleDeleteSala",
          "code": "api.delete(`/salas/${id}`)"
        },
        {
          "line": 109,
          "expression": "api.put",
          "endpoint": "`/salas/${selectedSala.id}/alocacoes/${data.id}`",
          "owner": "handleSaveAssignment",
          "code": "api.put(`/salas/${selectedSala.id}/alocacoes/${data.id}`, {\n          profissionalId: data.profissionalId,\n          diasSemana: data.diasSemana,\n          horarioInicio: data.horarioInicio,\n          horarioFim: data.horarioFim,\n        })"
        },
        {
          "line": 118,
          "expression": "api.post",
          "endpoint": "`/salas/${selectedSala.id}/alocacoes`",
          "owner": "handleSaveAssignment",
          "code": "api.post(`/salas/${selectedSala.id}/alocacoes`, {\n          profissionalId: data.profissionalId,\n          diasSemana: data.diasSemana,\n          horarioInicio: data.horarioInicio,\n          horarioFim: data.horarioFim,\n        })"
        },
        {
          "line": 131,
          "expression": "api.get",
          "endpoint": "\"/salas\"",
          "owner": "res",
          "code": "api.get(\"/salas\")"
        },
        {
          "line": 148,
          "expression": "api.delete",
          "endpoint": "`/salas/${selectedSala.id}/alocacoes/${assignmentId}`",
          "owner": "handleDeleteAssignment",
          "code": "api.delete(`/salas/${selectedSala.id}/alocacoes/${assignmentId}`)"
        },
        {
          "line": 152,
          "expression": "api.get",
          "endpoint": "\"/salas\"",
          "owner": "res",
          "code": "api.get(\"/salas\")"
        },
        {
          "line": 169,
          "expression": "api.put",
          "endpoint": "`/salas/${selectedSala.id}/alocacoes/${replacingAssignment.id}`",
          "owner": "handleReplaceDoctor",
          "code": "api.put(`/salas/${selectedSala.id}/alocacoes/${replacingAssignment.id}`, {\n        profissionalId: newDoctorId,\n      })"
        },
        {
          "line": 176,
          "expression": "api.get",
          "endpoint": "\"/salas\"",
          "owner": "res",
          "code": "api.get(\"/salas\")"
        }
      ],
      "events": [
        {
          "line": 205,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(true)}",
          "owner": "SalasPage"
        },
        {
          "line": 226,
          "event": "onViewDetails",
          "handler": "{(s) => setSelectedSala(s)}",
          "owner": "SalasPage"
        },
        {
          "line": 227,
          "event": "onDelete",
          "handler": "{handleDeleteSala}",
          "owner": "SalasPage"
        },
        {
          "line": 245,
          "event": "onClose",
          "handler": "{() => setSelectedSala(null)}",
          "owner": "SalasPage"
        },
        {
          "line": 246,
          "event": "onAddAssignment",
          "handler": "{() => {\n              setEditingAssignment(null);\n              setIsAssignModalOpen(true);\n            }}",
          "owner": "SalasPage"
        },
        {
          "line": 250,
          "event": "onEditAssignment",
          "handler": "{(as) => {\n              setEditingAssignment(as);\n              setIsAssignModalOpen(true);\n            }}",
          "owner": "SalasPage"
        },
        {
          "line": 254,
          "event": "onDeleteAssignment",
          "handler": "{handleDeleteAssignment}",
          "owner": "SalasPage"
        },
        {
          "line": 255,
          "event": "onReplaceDoctor",
          "handler": "{(as) => {\n              setReplacingAssignment(as);\n            }}",
          "owner": "SalasPage"
        },
        {
          "line": 268,
          "event": "onClose",
          "handler": "{() => {\n              setIsAssignModalOpen(false);\n              setEditingAssignment(null);\n            }}",
          "owner": "SalasPage"
        },
        {
          "line": 272,
          "event": "onSave",
          "handler": "{handleSaveAssignment}",
          "owner": "SalasPage"
        },
        {
          "line": 283,
          "event": "onClose",
          "handler": "{() => setReplacingAssignment(null)}",
          "owner": "SalasPage"
        },
        {
          "line": 284,
          "event": "onReplace",
          "handler": "{handleReplaceDoctor}",
          "owner": "SalasPage"
        },
        {
          "line": 293,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "SalasPage"
        },
        {
          "line": 308,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "SalasPage"
        },
        {
          "line": 315,
          "event": "onSubmit",
          "handler": "{handleCreateSala}",
          "owner": "SalasPage"
        },
        {
          "line": 323,
          "event": "onChange",
          "handler": "{(e) => setNewNome(e.target.value)}",
          "owner": "SalasPage"
        },
        {
          "line": 333,
          "event": "onChange",
          "handler": "{(e) => setNewDesc(e.target.value)}",
          "owner": "SalasPage"
        },
        {
          "line": 346,
          "event": "onChange",
          "handler": "{(e) => setNewCapac(parseInt(e.target.value) || 1)}",
          "owner": "SalasPage"
        },
        {
          "line": 355,
          "event": "onChange",
          "handler": "{(e) => setNewStatus(e.target.value)}",
          "owner": "SalasPage"
        },
        {
          "line": 372,
          "event": "onChange",
          "handler": "{(e) => setNewCor(e.target.value)}",
          "owner": "SalasPage"
        },
        {
          "line": 382,
          "event": "onClick",
          "handler": "{() => setIsNewModalOpen(false)}",
          "owner": "SalasPage"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "sonner",
        "@/lib/api",
        "./salas/sala-card",
        "./salas/sala-details-modal",
        "./salas/sala-assignment-modal",
        "./salas/sala-replace-doctor-modal"
      ]
    },
    {
      "file": "apps/frontend/src/components/payment-code.tsx",
      "lines": 12,
      "calls": [
        {
          "line": 7,
          "expression": "api.get",
          "endpoint": "`/financeiro/${id}/pix`",
          "owner": "PaymentCode",
          "code": "api.get(`/financeiro/${id}/pix`)"
        }
      ],
      "events": [
        {
          "line": 10,
          "event": "onClick",
          "handler": "{()=>navigator.clipboard.writeText(data.payload).then(()=>toast.success('Código copiado.')).catch(()=>toast.error('Selecione e copie o código acima.'))}",
          "owner": "PaymentCode"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "@/lib/api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/payment-settings.tsx",
      "lines": 15,
      "calls": [
        {
          "line": 9,
          "expression": "api.get",
          "endpoint": "'/comunicacao/integracoes/status'",
          "owner": "loadStatus",
          "code": "api.get('/comunicacao/integracoes/status')"
        },
        {
          "line": 10,
          "expression": "api.get",
          "endpoint": "'/auth/me'",
          "owner": "PaymentSettings",
          "code": "api.get('/auth/me')"
        },
        {
          "line": 10,
          "expression": "api.get",
          "endpoint": "'/financeiro/configuracao-pagamentos'",
          "owner": "PaymentSettings",
          "code": "api.get('/financeiro/configuracao-pagamentos')"
        },
        {
          "line": 11,
          "expression": "api.get",
          "endpoint": "'/comunicacao/integracoes/qr'",
          "owner": "PaymentSettings",
          "code": "api.get('/comunicacao/integracoes/qr')"
        },
        {
          "line": 13,
          "expression": "api.put",
          "endpoint": "'/financeiro/configuracao-pagamentos'",
          "owner": "PaymentSettings",
          "code": "api.put('/financeiro/configuracao-pagamentos',values)"
        },
        {
          "line": 13,
          "expression": "api.post",
          "endpoint": "'/comunicacao/integracoes/verificar-email'",
          "owner": "PaymentSettings",
          "code": "api.post('/comunicacao/integracoes/verificar-email')"
        }
      ],
      "events": [
        {
          "line": 13,
          "event": "onSubmit",
          "handler": "{async e=>{e.preventDefault();setSaving(true);try{await api.put('/financeiro/configuracao-pagamentos',values);toast.success('Dados institucionais salvos.');}catch(e:any){toast.error(e.response?.data?.message || 'Apenas a administração pode alterar es",
          "owner": "PaymentSettings"
        },
        {
          "line": 13,
          "event": "onChange",
          "handler": "{e=>setValues({...values,[key]:e.target.value})}",
          "owner": "PaymentSettings"
        },
        {
          "line": 13,
          "event": "onClick",
          "handler": "{loadStatus}",
          "owner": "PaymentSettings"
        },
        {
          "line": 13,
          "event": "onClick",
          "handler": "{()=>api.post('/comunicacao/integracoes/verificar-email').then(()=>toast.success('Conexão SMTP validada.')).catch(e=>toast.error(e.response?.data?.message || 'Não foi possível verificar o SMTP.'))}",
          "owner": "PaymentSettings"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "@/lib/api",
        "./legacy-payroll-links",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/index.ts",
      "lines": 18,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/components/portal/portal-bottom-nav.tsx",
      "lines": 103,
      "calls": [],
      "events": [
        {
          "line": 59,
          "event": "onClick",
          "handler": "{() => handleTabClick(item.id)}",
          "owner": "PortalBottomNav"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-confetti.tsx",
      "lines": 64,
      "calls": [],
      "events": [
        {
          "line": 38,
          "event": "onExitComplete",
          "handler": "{onComplete}",
          "owner": "PortalConfetti"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-family-card.tsx",
      "lines": 71,
      "calls": [],
      "events": [
        {
          "line": 24,
          "event": "onClick",
          "handler": "{onOpenFamilyProfile}",
          "owner": "PortalFamilyCard"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-header.tsx",
      "lines": 130,
      "calls": [],
      "events": [
        {
          "line": 89,
          "event": "onClick",
          "handler": "{handleToggleSound}",
          "owner": "PortalHeader"
        },
        {
          "line": 105,
          "event": "onClick",
          "handler": "{handleNotifications}",
          "owner": "PortalHeader"
        },
        {
          "line": 119,
          "event": "onClick",
          "handler": "{onOpenProfile}",
          "owner": "PortalHeader"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "sonner",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-mascot-companion.tsx",
      "lines": 164,
      "calls": [],
      "events": [
        {
          "line": 85,
          "event": "onClick",
          "handler": "{handleClick}",
          "owner": "PortalMascotCompanion"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-modals.tsx",
      "lines": 486,
      "calls": [],
      "events": [
        {
          "line": 55,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalExercisesModal"
        },
        {
          "line": 78,
          "event": "onClick",
          "handler": "{() => onCompleteExercise(ex)}",
          "owner": "PortalExercisesModal"
        },
        {
          "line": 134,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalJourneyModal"
        },
        {
          "line": 196,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalFinanceModal"
        },
        {
          "line": 220,
          "event": "onClick",
          "handler": "{() => onOpenPix(f)}",
          "owner": "PortalFinanceModal"
        },
        {
          "line": 253,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalPixModal"
        },
        {
          "line": 306,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 311,
          "event": "onSubmit",
          "handler": "{handleSubmit}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 316,
          "event": "onChange",
          "handler": "{(e) => setSchedProf(e.target.value)}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 334,
          "event": "onChange",
          "handler": "{(e) => setSchedDate(e.target.value)}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 343,
          "event": "onChange",
          "handler": "{(e) => setSchedTime(e.target.value)}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 354,
          "event": "onClick",
          "handler": "{() => setSchedTipo(\"PRESENCIAL\")}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 366,
          "event": "onClick",
          "handler": "{() => setSchedTipo(\"ONLINE\")}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 384,
          "event": "onChange",
          "handler": "{(e) => setSchedObs(e.target.value)}",
          "owner": "PortalSchedulingModal"
        },
        {
          "line": 438,
          "event": "onClick",
          "handler": "{onClose}",
          "owner": "PortalDetailsModal"
        },
        {
          "line": 468,
          "event": "onClick",
          "handler": "{() =>\n                onWhatsApp(\n                  `Olá, gostaria de verificar o agendamento de ${childName} do dia ${formatDate(\n                    selectedAppointment.data\n                  )}.`\n                )\n              }",
          "owner": "PortalDetailsModal"
        }
      ],
      "links": [],
      "imports": [
        "@/components/payment-code",
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-mood-checkin.tsx",
      "lines": 207,
      "calls": [],
      "events": [
        {
          "line": 109,
          "event": "onClick",
          "handler": "{() => setCollapsed(!collapsed)}",
          "owner": "PortalMoodCheckin"
        },
        {
          "line": 151,
          "event": "onClick",
          "handler": "{() => handleSelect(m)}",
          "owner": "PortalMoodCheckin"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/sound-effects",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-primary-action.tsx",
      "lines": 31,
      "calls": [],
      "events": [
        {
          "line": 20,
          "event": "onClick",
          "handler": "{onClick}",
          "owner": "PortalPrimaryAction"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-quick-actions.tsx",
      "lines": 184,
      "calls": [],
      "events": [
        {
          "line": 129,
          "event": "onClick",
          "handler": "{() => handleCardClick(item.actionKey)}",
          "owner": "PortalQuickActions"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-splash-screen.tsx",
      "lines": 906,
      "calls": [],
      "events": [
        {
          "line": 252,
          "event": "onClick",
          "handler": "{handleHeartTap}",
          "owner": "PortalSplashScreen"
        },
        {
          "line": 587,
          "event": "onClick",
          "handler": "{handleHeartTap}",
          "owner": "PortalSplashScreen"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-upcoming-section.tsx",
      "lines": 124,
      "calls": [],
      "events": [
        {
          "line": 66,
          "event": "onClick",
          "handler": "{onSeeAll}",
          "owner": "PortalUpcomingSection"
        },
        {
          "line": 80,
          "event": "onClick",
          "handler": "{() => onOpenDetails(appointment)}",
          "owner": "PortalUpcomingSection"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/portal-welcome-hero.tsx",
      "lines": 202,
      "calls": [],
      "events": [
        {
          "line": 84,
          "event": "onClick",
          "handler": "{handleMascotClick}",
          "owner": "PortalWelcomeHero"
        },
        {
          "line": 99,
          "event": "onClick",
          "handler": "{handleMascotClick}",
          "owner": "PortalWelcomeHero"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/sound-effects"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx",
      "lines": 242,
      "calls": [
        {
          "line": 57,
          "expression": "api.patch",
          "endpoint": "`/agenda/${agId}/status`",
          "owner": "handleConfirmAttendance",
          "code": "api.patch(`/agenda/${agId}/status`, {\n        status: \"CONFIRMADO\",\n      })"
        }
      ],
      "events": [
        {
          "line": 84,
          "event": "onClick",
          "handler": "{onOpenScheduling}",
          "owner": "PortalAgendaScreen"
        },
        {
          "line": 95,
          "event": "onClick",
          "handler": "{() => setFilter(\"proximas\")}",
          "owner": "PortalAgendaScreen"
        },
        {
          "line": 106,
          "event": "onClick",
          "handler": "{() => setFilter(\"historico\")}",
          "owner": "PortalAgendaScreen"
        },
        {
          "line": 196,
          "event": "onClick",
          "handler": "{() => handleConfirmAttendance(ag.id)}",
          "owner": "PortalAgendaScreen"
        },
        {
          "line": 204,
          "event": "onClick",
          "handler": "{() =>\n                        onOpenWhatsApp(\n                          `Olá, preciso solicitar remarcação da consulta de ${formatDate(\n                            ag.data\n                          )} às ${agDate.toLocaleTimeString(\"pt-BR\", { hour: ",
          "owner": "PortalAgendaScreen"
        },
        {
          "line": 238,
          "event": "onComplete",
          "handler": "{() => setShowConfetti(false)}",
          "owner": "PortalAgendaScreen"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/lib/utils",
        "@/lib/api",
        "sonner",
        "@/lib/sound-effects",
        "@/components/portal/portal-confetti"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-content-screen.tsx",
      "lines": 16,
      "calls": [],
      "events": [
        {
          "line": 13,
          "event": "onClick",
          "handler": "{()=>openMaterial(ex.url || ex.caminho,ex.titulo).catch(()=>toast.error(\"Não foi possível abrir o material.\"))}",
          "owner": "PortalContentScreen"
        },
        {
          "line": 13,
          "event": "onClick",
          "handler": "{()=>onCompleteExercise(ex)}",
          "owner": "PortalContentScreen"
        },
        {
          "line": 14,
          "event": "onClick",
          "handler": "{()=>openMaterial(file.caminho,file.nomeOriginal || file.nome).catch(()=>toast.error(\"Não foi possível abrir o documento.\"))}",
          "owner": "PortalContentScreen"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "@/lib/private-download",
        "sonner",
        "@/lib/api"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-family-screen.tsx",
      "lines": 13,
      "calls": [],
      "events": [
        {
          "line": 11,
          "event": "onClick",
          "handler": "{()=>onOpenWhatsApp()}",
          "owner": "PortalFamilyScreen"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-finance-screen.tsx",
      "lines": 12,
      "calls": [],
      "events": [
        {
          "line": 10,
          "event": "onClick",
          "handler": "{()=>downloadDocument(`/financeiro/${item.id}/recibo`,`recibo-${item.id}.pdf`).catch(()=>toast.error(\"Recibo indisponível. Consulte a recepção.\"))}",
          "owner": "PortalFinanceScreen"
        },
        {
          "line": 10,
          "event": "onClick",
          "handler": "{()=>onOpenPix(item)}",
          "owner": "PortalFinanceScreen"
        }
      ],
      "links": [],
      "imports": [
        "@/lib/private-download",
        "sonner",
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-home-screen.tsx",
      "lines": 92,
      "calls": [],
      "events": [
        {
          "line": 57,
          "event": "onOpenFamilyProfile",
          "handler": "{onOpenFamilyProfile}",
          "owner": "PortalHomeScreen"
        },
        {
          "line": 67,
          "event": "onSelectAction",
          "handler": "{onSelectAction}",
          "owner": "PortalHomeScreen"
        },
        {
          "line": 73,
          "event": "onSeeAll",
          "handler": "{onSeeAllAppointments}",
          "owner": "PortalHomeScreen"
        },
        {
          "line": 74,
          "event": "onOpenDetails",
          "handler": "{onOpenAppointmentDetails}",
          "owner": "PortalHomeScreen"
        },
        {
          "line": 79,
          "event": "onClick",
          "handler": "{onOpenScheduling}",
          "owner": "PortalHomeScreen"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "@/components/portal"
      ]
    },
    {
      "file": "apps/frontend/src/components/portal/screens/portal-profile-screen.tsx",
      "lines": 7,
      "calls": [],
      "events": [
        {
          "line": 5,
          "event": "onClick",
          "handler": "{onOpenFinance}",
          "owner": "PortalProfileScreen"
        },
        {
          "line": 5,
          "event": "onClick",
          "handler": "{()=>onOpenWhatsApp()}",
          "owner": "PortalProfileScreen"
        },
        {
          "line": 5,
          "event": "onClick",
          "handler": "{onLogout}",
          "owner": "PortalProfileScreen"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react"
      ]
    },
    {
      "file": "apps/frontend/src/components/providers/query-provider.tsx",
      "lines": 33,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "@tanstack/react-query",
        "@tanstack/react-query-devtools",
        "react"
      ]
    },
    {
      "file": "apps/frontend/src/components/providers/theme-provider.tsx",
      "lines": 11,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next-themes"
      ]
    },
    {
      "file": "apps/frontend/src/lib/api-errors.ts",
      "lines": 12,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/lib/api.ts",
      "lines": 98,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "axios"
      ]
    },
    {
      "file": "apps/frontend/src/lib/offline-sync.ts",
      "lines": 69,
      "calls": [
        {
          "line": 48,
          "expression": "api.post",
          "endpoint": "\"/prontuarios\"",
          "owner": "syncOfflineProntuarios",
          "code": "api.post(\"/prontuarios\", payload)"
        }
      ],
      "events": [],
      "links": [],
      "imports": [
        "./api",
        "sonner"
      ]
    },
    {
      "file": "apps/frontend/src/lib/paciente-payload.ts",
      "lines": 96,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/lib/private-download.ts",
      "lines": 13,
      "calls": [
        {
          "line": 3,
          "expression": "api.get",
          "endpoint": "endpoint",
          "owner": "response",
          "code": "api.get(endpoint,{responseType:'blob'})"
        }
      ],
      "events": [],
      "links": [],
      "imports": [
        "./api"
      ]
    },
    {
      "file": "apps/frontend/src/lib/profissional-label.ts",
      "lines": 17,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/lib/sound-effects.ts",
      "lines": 271,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/lib/utils.ts",
      "lines": 57,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "clsx",
        "tailwind-merge"
      ]
    },
    {
      "file": "apps/frontend/src/types/agenda.ts",
      "lines": 22,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/agendamento.ts",
      "lines": 14,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/dashboard.ts",
      "lines": 54,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/index.ts",
      "lines": 8,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/paciente.ts",
      "lines": 95,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "./plano-terapeutico"
      ]
    },
    {
      "file": "apps/frontend/src/types/plano-terapeutico.ts",
      "lines": 25,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/profissional.ts",
      "lines": 39,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/frontend/src/types/prontuario.ts",
      "lines": 15,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    },
    {
      "file": "apps/landingpage/src/app/layout.tsx",
      "lines": 22,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "next",
        "./globals.css"
      ]
    },
    {
      "file": "apps/landingpage/src/app/page.tsx",
      "lines": 272,
      "calls": [
        {
          "line": 79,
          "expression": "fetch",
          "endpoint": "`${apiBase}/comunicacao/triagem`",
          "owner": "response",
          "code": "fetch(`${apiBase}/comunicacao/triagem`, {\n        method: \"POST\",\n        headers: { \"Content-Type\": \"application/json\" },\n        body: JSON.stringify(leadForm),\n      })"
        }
      ],
      "events": [
        {
          "line": 111,
          "event": "onChat",
          "handler": "{handleOpenLeadModal}",
          "owner": "Home"
        },
        {
          "line": 119,
          "event": "onClick",
          "handler": "{() => setLeadModalOpen(false)}",
          "owner": "Home"
        },
        {
          "line": 140,
          "event": "onClick",
          "handler": "{() => setLeadModalOpen(false)}",
          "owner": "Home"
        },
        {
          "line": 150,
          "event": "onSubmit",
          "handler": "{handleSubmitLeadForm}",
          "owner": "Home"
        },
        {
          "line": 160,
          "event": "onChange",
          "handler": "{(e) =>\n                      setLeadForm({ ...leadForm, nomeCrianca: e.target.value })\n                    }",
          "owner": "Home"
        },
        {
          "line": 180,
          "event": "onChange",
          "handler": "{(e) =>\n                        setLeadForm({ ...leadForm, idade: e.target.value })\n                      }",
          "owner": "Home"
        },
        {
          "line": 199,
          "event": "onChange",
          "handler": "{(e) =>\n                        setLeadForm({ ...leadForm, telefone: e.target.value })\n                      }",
          "owner": "Home"
        },
        {
          "line": 219,
          "event": "onChange",
          "handler": "{(e) =>\n                      setLeadForm({ ...leadForm, queixa: e.target.value })\n                    }",
          "owner": "Home"
        },
        {
          "line": 236,
          "event": "onChange",
          "handler": "{(e) =>\n                      setLeadForm({ ...leadForm, periodo: e.target.value })\n                    }",
          "owner": "Home"
        },
        {
          "line": 250,
          "event": "onClick",
          "handler": "{() => setLeadModalOpen(false)}",
          "owner": "Home"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "@/components/ReferenceLanding"
      ]
    },
    {
      "file": "apps/landingpage/src/components/About.tsx",
      "lines": 90,
      "calls": [],
      "events": [
        {
          "line": 32,
          "event": "onError",
          "handler": "{(e) => {\n                e.currentTarget.src = \"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=650\";\n              }}",
          "owner": "About"
        },
        {
          "line": 80,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "About"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "./GradientButton"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Blog.tsx",
      "lines": 258,
      "calls": [],
      "events": [
        {
          "line": 66,
          "event": "onClick",
          "handler": "{() => setSelectedPost(posts[0])}",
          "owner": "Blog"
        },
        {
          "line": 104,
          "event": "onClick",
          "handler": "{() => setSelectedPost(post)}",
          "owner": "Blog"
        },
        {
          "line": 149,
          "event": "onClick",
          "handler": "{() => setSelectedPost(null)}",
          "owner": "Blog"
        },
        {
          "line": 161,
          "event": "onClick",
          "handler": "{() => setSelectedPost(null)}",
          "owner": "Blog"
        },
        {
          "line": 236,
          "event": "onClick",
          "handler": "{() => {\n                      setSelectedPost(null);\n                      // Scroll to contact area\n                      const el = document.getElementById(\"faq\");\n                      if (el) el.scrollIntoView({ behavior: \"smooth\" });\n          ",
          "owner": "Blog"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion",
        "lucide-react",
        "./SectionTitle"
      ]
    },
    {
      "file": "apps/landingpage/src/components/CTA.tsx",
      "lines": 60,
      "calls": [],
      "events": [
        {
          "line": 41,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "CTA"
        },
        {
          "line": 48,
          "event": "onClick",
          "handler": "{onChat}",
          "owner": "CTA"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "./GradientButton"
      ]
    },
    {
      "file": "apps/landingpage/src/components/ChatbotWidget.tsx",
      "lines": 250,
      "calls": [
        {
          "line": 49,
          "expression": "fetch",
          "endpoint": "`${apiBase}/comunicacao/chatbot/interagir`",
          "owner": "response",
          "code": "fetch(`${apiBase}/comunicacao/chatbot/interagir`, {\n        method: \"POST\",\n        headers: { \"Content-Type\": \"application/json\" },\n        body: JSON.stringify({ phone, text: \"Oi\" })\n      })"
        },
        {
          "line": 79,
          "expression": "fetch",
          "endpoint": "`${apiBase}/comunicacao/chatbot/interagir`",
          "owner": "response",
          "code": "fetch(`${apiBase}/comunicacao/chatbot/interagir`, {\n        method: \"POST\",\n        headers: { \"Content-Type\": \"application/json\" },\n        body: JSON.stringify({ phone, text: userText })\n      })"
        }
      ],
      "events": [
        {
          "line": 122,
          "event": "onClick",
          "handler": "{() => setChatOpen(true)}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 147,
          "event": "onClick",
          "handler": "{() => setChatOpen(false)}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 156,
          "event": "onSubmit",
          "handler": "{handleStartChat}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 167,
          "event": "onChange",
          "handler": "{(e) => setPhone(e.target.value)}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 197,
          "event": "onClick",
          "handler": "{() => speakText(msg.text, idx)}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 227,
          "event": "onSubmit",
          "handler": "{handleSendChatMsg}",
          "owner": "ChatbotWidget"
        },
        {
          "line": 233,
          "event": "onChange",
          "handler": "{(e) => setChatText(e.target.value)}",
          "owner": "ChatbotWidget"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "framer-motion",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/landingpage/src/components/CtaBanner.tsx",
      "lines": 71,
      "calls": [],
      "events": [
        {
          "line": 36,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "CtaBanner"
        },
        {
          "line": 44,
          "event": "onClick",
          "handler": "{onChat}",
          "owner": "CtaBanner"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/DoctorCard.tsx",
      "lines": 50,
      "calls": [],
      "events": [],
      "links": [
        {
          "line": 33,
          "target": "\"https://instagram.com\""
        },
        {
          "line": 41,
          "target": "\"mailto:contato@institutoconectar.com.br\""
        }
      ],
      "imports": [
        "lucide-react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Faq.tsx",
      "lines": 100,
      "calls": [],
      "events": [
        {
          "line": 80,
          "event": "onClick",
          "handler": "{() => setActiveFaq(activeFaq === idx ? null : idx)}",
          "owner": "Faq"
        }
      ],
      "links": [
        {
          "line": 73,
          "target": "\"#\""
        }
      ],
      "imports": [
        "react",
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Features.tsx",
      "lines": 67,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "lucide-react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/FloatingIcons.tsx",
      "lines": 63,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Footer.tsx",
      "lines": 142,
      "calls": [],
      "events": [],
      "links": [
        {
          "line": 12,
          "target": "\"#\""
        },
        {
          "line": 25,
          "target": "\"https://instagram.com\""
        },
        {
          "line": 33,
          "target": "\"https://facebook.com\""
        },
        {
          "line": 41,
          "target": "\"https://wa.me/5511999999999\""
        },
        {
          "line": 55,
          "target": "\"#\""
        },
        {
          "line": 56,
          "target": "\"#sobre\""
        },
        {
          "line": 57,
          "target": "\"#especialidades\""
        },
        {
          "line": 58,
          "target": "\"#equipe\""
        },
        {
          "line": 59,
          "target": "\"#estrutura\""
        },
        {
          "line": 60,
          "target": "\"#blog\""
        },
        {
          "line": 61,
          "target": "\"#faq\""
        },
        {
          "line": 69,
          "target": "\"#especialidades\""
        },
        {
          "line": 70,
          "target": "\"#especialidades\""
        },
        {
          "line": 71,
          "target": "\"#especialidades\""
        },
        {
          "line": 72,
          "target": "\"#especialidades\""
        },
        {
          "line": 73,
          "target": "\"#especialidades\""
        },
        {
          "line": 74,
          "target": "\"#especialidades\""
        },
        {
          "line": 117,
          "target": "\"https://maps.google.com\""
        },
        {
          "line": 134,
          "target": "\"#\""
        },
        {
          "line": 135,
          "target": "\"#\""
        },
        {
          "line": 136,
          "target": "\"#\""
        }
      ],
      "imports": [
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/FounderPortrait.tsx",
      "lines": 12,
      "calls": [],
      "events": [
        {
          "line": 9,
          "event": "onClick",
          "handler": "{()=>setIndex(position)}",
          "owner": "FounderPortrait"
        }
      ],
      "links": [],
      "imports": [
        "next/image",
        "react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/GradientButton.tsx",
      "lines": 51,
      "calls": [],
      "events": [
        {
          "line": 44,
          "event": "onClick",
          "handler": "{onClick}",
          "owner": "GradientButton"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Header.tsx",
      "lines": 99,
      "calls": [],
      "events": [
        {
          "line": 25,
          "event": "onError",
          "handler": "{(e) => {\n                e.currentTarget.style.display = 'none';\n              }}",
          "owner": "Header"
        },
        {
          "line": 46,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "Header"
        },
        {
          "line": 62,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(true)}",
          "owner": "Header"
        },
        {
          "line": 79,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Header"
        },
        {
          "line": 87,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Header"
        },
        {
          "line": 88,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Header"
        },
        {
          "line": 89,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Header"
        },
        {
          "line": 90,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Header"
        }
      ],
      "links": [
        {
          "line": 20,
          "target": "\"#\""
        },
        {
          "line": 36,
          "target": "\"#sobre\""
        },
        {
          "line": 37,
          "target": "\"#especialidades\""
        },
        {
          "line": 38,
          "target": "\"#equipe\""
        },
        {
          "line": 39,
          "target": "\"#estrutura\""
        },
        {
          "line": 40,
          "target": "{`${appUrl}/portal/login`}"
        },
        {
          "line": 41,
          "target": "{`${appUrl}/login`}"
        },
        {
          "line": 52,
          "target": "\"https://wa.me/5511999999999\""
        },
        {
          "line": 74,
          "target": "\"#\""
        },
        {
          "line": 87,
          "target": "\"#sobre\""
        },
        {
          "line": 88,
          "target": "\"#especialidades\""
        },
        {
          "line": 89,
          "target": "\"#equipe\""
        },
        {
          "line": 90,
          "target": "\"#estrutura\""
        },
        {
          "line": 91,
          "target": "{`${appUrl}/portal/login`}"
        },
        {
          "line": 92,
          "target": "{`${appUrl}/login`}"
        }
      ],
      "imports": [
        "react",
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Hero.tsx",
      "lines": 116,
      "calls": [],
      "events": [
        {
          "line": 49,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "Hero"
        },
        {
          "line": 52,
          "event": "onClick",
          "handler": "{onChat}",
          "owner": "Hero"
        },
        {
          "line": 101,
          "event": "onError",
          "handler": "{(e) => {\n                  e.currentTarget.src = \"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600\";\n                }}",
          "owner": "Hero"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "./GradientButton",
        "./FloatingIcons"
      ]
    },
    {
      "file": "apps/landingpage/src/components/HeroVisual.tsx",
      "lines": 30,
      "calls": [],
      "events": [
        {
          "line": 22,
          "event": "onPointerMove",
          "handler": "{move}",
          "owner": "HeroVisual"
        },
        {
          "line": 22,
          "event": "onPointerLeave",
          "handler": "{reset}",
          "owner": "HeroVisual"
        },
        {
          "line": 22,
          "event": "onPointerDown",
          "handler": "{event=>{ if (!(event.target as HTMLElement).closest(\"button\")) greet(); }}",
          "owner": "HeroVisual"
        },
        {
          "line": 25,
          "event": "onClick",
          "handler": "{greet}",
          "owner": "HeroVisual"
        }
      ],
      "links": [],
      "imports": [
        "next/image",
        "react",
        "react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Infrastructure.tsx",
      "lines": 79,
      "calls": [],
      "events": [],
      "links": [
        {
          "line": 35,
          "target": "\"#\""
        },
        {
          "line": 57,
          "target": "\"https://instagram.com\""
        },
        {
          "line": 65,
          "target": "\"mailto:contato@institutoconectar.com.br\""
        }
      ],
      "imports": [
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/InteractiveBrandLogo.tsx",
      "lines": 15,
      "calls": [],
      "events": [
        {
          "line": 9,
          "event": "onPointerEnter",
          "handler": "{greet}",
          "owner": "InteractiveBrandLogo"
        },
        {
          "line": 9,
          "event": "onFocus",
          "handler": "{greet}",
          "owner": "InteractiveBrandLogo"
        },
        {
          "line": 9,
          "event": "onClick",
          "handler": "{greet}",
          "owner": "InteractiveBrandLogo"
        }
      ],
      "links": [
        {
          "line": 9,
          "target": "\"#inicio\""
        }
      ],
      "imports": [
        "next/image",
        "react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/LandingMascot.tsx",
      "lines": 100,
      "calls": [],
      "events": [
        {
          "line": 21,
          "event": "onClick",
          "handler": "{greet}",
          "owner": "LandingMascot"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Navbar.tsx",
      "lines": 176,
      "calls": [],
      "events": [
        {
          "line": 54,
          "event": "onError",
          "handler": "{(e) => {\n                e.currentTarget.style.display = 'none';\n              }}",
          "owner": "Navbar"
        },
        {
          "line": 95,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "Navbar"
        },
        {
          "line": 110,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(true)}",
          "owner": "Navbar"
        },
        {
          "line": 135,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 143,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 144,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 145,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 146,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 147,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 148,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 149,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 156,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        },
        {
          "line": 165,
          "event": "onClick",
          "handler": "{() => setMobileMenuOpen(false)}",
          "owner": "Navbar"
        }
      ],
      "links": [
        {
          "line": 49,
          "target": "\"#\""
        },
        {
          "line": 66,
          "target": "\"#\""
        },
        {
          "line": 67,
          "target": "\"#sobre\""
        },
        {
          "line": 68,
          "target": "\"#especialidades\""
        },
        {
          "line": 69,
          "target": "\"#equipe\""
        },
        {
          "line": 70,
          "target": "\"#estrutura\""
        },
        {
          "line": 71,
          "target": "\"#blog\""
        },
        {
          "line": 72,
          "target": "\"#faq\""
        },
        {
          "line": 78,
          "target": "{`${appUrl}/portal/login`}"
        },
        {
          "line": 86,
          "target": "{`${appUrl}/login`}"
        },
        {
          "line": 99,
          "target": "\"https://wa.me/5511999999999\""
        },
        {
          "line": 130,
          "target": "\"#\""
        },
        {
          "line": 143,
          "target": "\"#\""
        },
        {
          "line": 144,
          "target": "\"#sobre\""
        },
        {
          "line": 145,
          "target": "\"#especialidades\""
        },
        {
          "line": 146,
          "target": "\"#equipe\""
        },
        {
          "line": 147,
          "target": "\"#estrutura\""
        },
        {
          "line": 148,
          "target": "\"#blog\""
        },
        {
          "line": 149,
          "target": "\"#faq\""
        },
        {
          "line": 153,
          "target": "{`${appUrl}/portal/login`}"
        },
        {
          "line": 162,
          "target": "{`${appUrl}/login`}"
        }
      ],
      "imports": [
        "react",
        "lucide-react",
        "./GradientButton"
      ]
    },
    {
      "file": "apps/landingpage/src/components/ParallaxSection.tsx",
      "lines": 52,
      "calls": [],
      "events": [
        {
          "line": 43,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "ParallaxSection"
        }
      ],
      "links": [],
      "imports": [
        "framer-motion",
        "./GradientButton"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Preloader.tsx",
      "lines": 91,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/ReferenceLanding.tsx",
      "lines": 419,
      "calls": [],
      "events": [
        {
          "line": 116,
          "event": "onClick",
          "handler": "{onChat}",
          "owner": "contact"
        },
        {
          "line": 315,
          "event": "onClick",
          "handler": "{onChat}",
          "owner": "ReferenceLanding"
        }
      ],
      "links": [
        {
          "line": 108,
          "target": "{`https://wa.me/${number}`}"
        },
        {
          "line": 124,
          "target": "\"#conteudo\""
        },
        {
          "line": 130,
          "target": "\"#inicio\""
        },
        {
          "line": 131,
          "target": "\"#sobre\""
        },
        {
          "line": 132,
          "target": "\"#ajuda\""
        },
        {
          "line": 133,
          "target": "\"#espaco\""
        },
        {
          "line": 134,
          "target": "\"#equipe\""
        },
        {
          "line": 135,
          "target": "\"#conteudos\""
        },
        {
          "line": 136,
          "target": "\"#contato\""
        },
        {
          "line": 139,
          "target": "{portalUrl}"
        },
        {
          "line": 158,
          "target": "\"#sobre\""
        },
        {
          "line": 174,
          "target": "\"#contato\""
        },
        {
          "line": 199,
          "target": "\"#equipe\""
        },
        {
          "line": 242,
          "target": "\"#visita\""
        },
        {
          "line": 307,
          "target": "{`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}"
        },
        {
          "line": 336,
          "target": "\"/media/instituto-conectar.mp4\""
        },
        {
          "line": 374,
          "target": "\"#sobre\""
        },
        {
          "line": 375,
          "target": "\"#ajuda\""
        },
        {
          "line": 376,
          "target": "\"#espaco\""
        },
        {
          "line": 377,
          "target": "\"#equipe\""
        },
        {
          "line": 378,
          "target": "\"#conteudos\""
        },
        {
          "line": 379,
          "target": "\"#contato\""
        },
        {
          "line": 385,
          "target": "\"mailto:atendimento@institutoconectar.net.br\""
        },
        {
          "line": 387,
          "target": "{`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}"
        },
        {
          "line": 390,
          "target": "{process.env.NEXT_PUBLIC_APP_URL || \"https://app.institutoconectar.net.br\"}"
        },
        {
          "line": 397,
          "target": "{portalUrl}"
        },
        {
          "line": 413,
          "target": "\"#inicio\""
        }
      ],
      "imports": [
        "react",
        "next/image",
        "./LandingMascot",
        "./InteractiveBrandLogo",
        "./HeroVisual",
        "./FounderPortrait",
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Results.tsx",
      "lines": 93,
      "calls": [],
      "events": [
        {
          "line": 82,
          "event": "onNext",
          "handler": "{nextTestimonial}",
          "owner": "Results"
        },
        {
          "line": 83,
          "event": "onPrev",
          "handler": "{prevTestimonial}",
          "owner": "Results"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "./StatisticCard",
        "./TestimonialCard"
      ]
    },
    {
      "file": "apps/landingpage/src/components/SectionTitle.tsx",
      "lines": 56,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/ServiceCard.tsx",
      "lines": 40,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "lucide-react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Services.tsx",
      "lines": 63,
      "calls": [],
      "events": [
        {
          "line": 38,
          "event": "onClick",
          "handler": "{onAgendar}",
          "owner": "Services"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "./SectionTitle",
        "./ServiceCard",
        "./GradientButton"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Specialties.tsx",
      "lines": 138,
      "calls": [],
      "events": [
        {
          "line": 78,
          "event": "onClick",
          "handler": "{() => setSelectedSpec(spec)}",
          "owner": "Specialties"
        },
        {
          "line": 100,
          "event": "onClick",
          "handler": "{() => setSelectedSpec(null)}",
          "owner": "Specialties"
        },
        {
          "line": 111,
          "event": "onClick",
          "handler": "{() => setSelectedSpec(null)}",
          "owner": "Specialties"
        },
        {
          "line": 122,
          "event": "onClick",
          "handler": "{() => {\n                    setSelectedSpec(null);\n                    onAgendar();\n                  }}",
          "owner": "Specialties"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/StatisticCard.tsx",
      "lines": 61,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "framer-motion"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Stats.tsx",
      "lines": 181,
      "calls": [],
      "events": [
        {
          "line": 160,
          "event": "onClick",
          "handler": "{prevTestimonial}",
          "owner": "Stats"
        },
        {
          "line": 166,
          "event": "onClick",
          "handler": "{nextTestimonial}",
          "owner": "Stats"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/landingpage/src/components/Team.tsx",
      "lines": 51,
      "calls": [],
      "events": [],
      "links": [
        {
          "line": 28,
          "target": "\"#\""
        }
      ],
      "imports": [
        "lucide-react",
        "./DoctorCard"
      ]
    },
    {
      "file": "apps/landingpage/src/components/TestimonialCard.tsx",
      "lines": 102,
      "calls": [],
      "events": [
        {
          "line": 85,
          "event": "onClick",
          "handler": "{onPrev}",
          "owner": "TestimonialCard"
        },
        {
          "line": 91,
          "event": "onClick",
          "handler": "{onNext}",
          "owner": "TestimonialCard"
        }
      ],
      "links": [],
      "imports": [
        "lucide-react",
        "@/lib/utils"
      ]
    },
    {
      "file": "apps/landingpage/src/components/TrustBar.tsx",
      "lines": 23,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "lucide-react"
      ]
    },
    {
      "file": "apps/landingpage/src/lib/utils.ts",
      "lines": 7,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "clsx",
        "tailwind-merge"
      ]
    },
    {
      "file": "apps/portal-app/src/App.tsx",
      "lines": 364,
      "calls": [],
      "events": [
        {
          "line": 45,
          "event": "onClick",
          "handler": "{() => navigate(\"/agenda\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 51,
          "event": "onClick",
          "handler": "{() => navigate(\"/familia\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 62,
          "event": "onClick",
          "handler": "{() => navigate(\"/agenda\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 73,
          "event": "onClick",
          "handler": "{() => navigate(\"/conteudos\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 84,
          "event": "onClick",
          "handler": "{() => navigate(\"/financeiro\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 95,
          "event": "onClick",
          "handler": "{() => navigate(\"/familia\")}",
          "owner": "HomeScreen"
        },
        {
          "line": 149,
          "event": "onClick",
          "handler": "{() => setConfirmed(true)}",
          "owner": "AgendaScreen"
        },
        {
          "line": 348,
          "event": "onClick",
          "handler": "{() => navigate(item.path)}",
          "owner": "App"
        }
      ],
      "links": [],
      "imports": [
        "react",
        "react-router-dom",
        "lucide-react"
      ]
    },
    {
      "file": "apps/portal-app/src/lib/utils.ts",
      "lines": 13,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "clsx",
        "tailwind-merge"
      ]
    },
    {
      "file": "apps/portal-app/src/main.tsx",
      "lines": 14,
      "calls": [],
      "events": [],
      "links": [],
      "imports": [
        "react",
        "react-dom/client",
        "react-router-dom",
        "./App",
        "./index.css"
      ]
    },
    {
      "file": "apps/portal-app/src/vite-env.d.ts",
      "lines": 2,
      "calls": [],
      "events": [],
      "links": [],
      "imports": []
    }
  ],
  "sockets": [
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "afterInit",
      "line": 35,
      "events": [],
      "calls": [
        "this.server.use",
        "this.jwt.verifyAsync",
        "next",
        "next",
        "this.logger.log"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleConnection",
      "line": 51,
      "events": [],
      "calls": [
        "this.usuariosConectados.set",
        "client.join",
        "this.logger.log",
        "this.server.emit"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleDisconnect",
      "line": 63,
      "events": [],
      "calls": [
        "this.usuariosConectados.get",
        "this.usuariosConectados.delete",
        "this.logger.log",
        "this.server.emit"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleJoinChat",
      "line": 74,
      "events": [
        {
          "name": "SubscribeMessage",
          "arg": "chat:join"
        }
      ],
      "calls": [
        "this.usuariosConectados.set",
        "client.join",
        "this.logger.log"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleSendMessage",
      "line": 88,
      "events": [
        {
          "name": "SubscribeMessage",
          "arg": "chat:send"
        }
      ],
      "calls": [
        "this.chatService.enviarMensagem",
        "this.publicarMensagem",
        "this.logger.error"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "publicarMensagem",
      "line": 112,
      "events": [],
      "calls": [
        "this.server\n      .to(`usuario:${mensagem.destinatarioId}`)\n      .emit",
        "this.server\n      .to",
        "this.server\n      .to(`usuario:${mensagem.remetenteId}`)\n      .emit",
        "this.server\n      .to"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleTyping",
      "line": 121,
      "events": [
        {
          "name": "SubscribeMessage",
          "arg": "chat:typing"
        }
      ],
      "calls": [
        "this.server.to(`usuario:${payload.destinatarioId}`).emit",
        "this.server.to"
      ]
    },
    {
      "file": "apps/backend/src/modules/chat/chat.gateway.ts",
      "method": "handleMarkRead",
      "line": 137,
      "events": [
        {
          "name": "SubscribeMessage",
          "arg": "chat:marcar_lida"
        }
      ],
      "calls": [
        "this.chatService.marcarComoLidas",
        "this.server\n      .to(`usuario:${payload.remetenteId}`)\n      .emit",
        "this.server\n      .to"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "afterInit",
      "line": 22,
      "events": [],
      "calls": [
        "this.logger.log"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "handleConnection",
      "line": 26,
      "events": [],
      "calls": [
        "this.logger.log"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "handleDisconnect",
      "line": 30,
      "events": [],
      "calls": [
        "this.logger.log"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "handleJoinProfissional",
      "line": 35,
      "events": [
        {
          "name": "SubscribeMessage",
          "arg": "join:profissional"
        }
      ],
      "calls": [
        "client.join"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "emitAgendamentoAtualizado",
      "line": 41,
      "events": [],
      "calls": [
        "this.server.emit",
        "this.server.to(`profissional:${agendamento.profissionalId}`)\n        .emit",
        "this.server.to"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "emitNovoAgendamento",
      "line": 49,
      "events": [],
      "calls": [
        "this.server.emit"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "emitNotificacao",
      "line": 53,
      "events": [],
      "calls": [
        "this.server.to(`usuario:${usuarioId}`).emit",
        "this.server.to"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "emitSalaAtualizada",
      "line": 57,
      "events": [],
      "calls": [
        "this.server.emit"
      ]
    },
    {
      "file": "apps/backend/src/modules/websocket/agenda.gateway.ts",
      "method": "emitPagamentoRecebido",
      "line": 61,
      "events": [],
      "calls": [
        "this.server.emit"
      ]
    }
  ]
}
```
