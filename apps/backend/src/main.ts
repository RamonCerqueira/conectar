import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as cookieParser from 'cookie-parser';
import * as compression from 'compression';
import helmet from 'helmet';
import { join } from 'path';
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const dotenv = require('dotenv');
  dotenv.config();
  dotenv.config({ path: join(__dirname, '../.env') });
  dotenv.config({ path: join(process.cwd(), '.env') });
  dotenv.config({ path: join(process.cwd(), 'apps/backend/.env') });
} catch {
  // dotenv já embutido no Nest
}

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log'],
  });
  // Nginx acessa o backend por localhost; outros proxies não são confiáveis.
  app.set('trust proxy', 'loopback');

  // ─── Segurança ───────────────────────────────────────────────
  app.use(helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: false,
  }));
  app.use(compression());
  app.use(cookieParser(process.env.COOKIE_SECRET));

  // ─── CORS ────────────────────────────────────────────────────
  const allowedOrigins = [
    'https://app.institutoconectar.net.br',
    'https://institutoconectar.net.br',
    'https://app.institutoconectar.genioplay.com.br',
    'https://institutoconectar.genioplay.com.br',
    'https://api.institutoconectar.genioplay.com.br',
    process.env.FRONTEND_URL,
    'http://localhost:5202',
    'http://localhost:5303',
    'http://localhost:8000',
  ].filter(Boolean);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origem não autorizada"), false);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'Cookie', 'X-CSRF-Token'],
  });

  // ─── Prefixo Global ──────────────────────────────────────────
  app.setGlobalPrefix('api');

  // ─── Validação Global ─────────────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // ─── Swagger ─────────────────────────────────────────────────
  if (process.env.NODE_ENV !== 'production' || process.env.SWAGGER_ENABLED === 'true') {
    const config = new DocumentBuilder()
      .setTitle('Instituto Conectar — API')
      .setDescription('API do sistema de gestão clínica')
      .setVersion('1.0')
      .addBearerAuth()
      .addCookieAuth('refreshToken')
      .addTag('auth', 'Autenticação e autorização')
      .addTag('pacientes', 'Gestão de pacientes')
      .addTag('profissionais', 'Gestão de profissionais')
      .addTag('agenda', 'Agendamentos e consultas')
      .addTag('prontuarios', 'Prontuário eletrônico')
      .addTag('financeiro', 'Controle financeiro')
      .addTag('relatorios', 'Relatórios e exportações')
      .addTag('ia', 'IA com Google Gemini')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: { persistAuthorization: true },
    });
  }

  // ─── Start ───────────────────────────────────────────────────
  const port = process.env.BACKEND_PORT || 5101;
  await app.listen(port, process.env.HOST || '127.0.0.1');
  console.log(`\n🏥 Instituto Conectar API rodando em: http://localhost:${port}/api`);
  console.log(`📖 Swagger disponível em: http://localhost:${port}/api/docs\n`);
}

bootstrap();
