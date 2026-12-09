import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../prisma/prisma.service';

interface AuditActor { id: string; perfil: string; }

/** Metadados do servidor; nunca registra body, query, token ou conteúdo clínico. */
@Injectable()
export class AuditMiddleware implements NestMiddleware {
  private readonly logger = new Logger(AuditMiddleware.name);
  constructor(private readonly prisma: PrismaService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const started = Date.now();
    res.once('finish', () => {
      const path = req.path.replace(/^\/api\/?/i, '/');
      const login = /^\/auth\/login(?:-responsavel)?\/?$/.test(path);
      const actor: AuditActor | undefined = res.locals.auditActor ||
        (req as Request & { user?: AuditActor }).user;
      if ((!actor && !login) || req.method === 'OPTIONS' || path === '/auth/logout') return;
      const recurso = path.split('/').filter(Boolean)[0] || 'api';
      const id = req.params.id || req.params.usuarioId || req.params.planoId;
      const recursoId = typeof id === 'string' && /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(id) ? id : undefined;
      const route = typeof req.route?.path === 'string' ? req.route.path : '/' + recurso;
      const acao = res.statusCode === 401 || res.statusCode === 403 ? 'DENIED' : login ? 'LOGIN' :
        ({ GET: 'VIEW', POST: 'CREATE', PUT: 'UPDATE', PATCH: 'UPDATE', DELETE: 'DELETE' }[req.method] || req.method);
      void this.prisma.auditLog.create({ data: {
        usuarioId: actor && actor.perfil !== 'PAIS' ? actor.id : null,
        acao, recurso, recursoId,
        ip: req.ip?.slice(0, 80), userAgent: req.get('user-agent')?.slice(0, 256),
        dados: { metodo: req.method, rota: route, httpStatus: res.statusCode,
          sucesso: res.statusCode < 400, duracaoMs: Date.now() - started,
          perfil: actor?.perfil || 'ANONIMO',
          ...(actor?.perfil === 'PAIS' ? { responsavelId: actor.id } : {}),
        },
      } }).catch(() => this.logger.error('Falha ao persistir evento de auditoria.'));
    });
    next();
  }
}
