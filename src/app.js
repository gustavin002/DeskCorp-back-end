// app.js: monta a aplicação Express (middlewares e rotas).
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import categoriasRoutes from './routes/categoriasRoutes.js';
import chamadosRoutes from './routes/chamadosRoutes.js';
import { ErroApi } from './erros.js';

const app = express();

// Libera o front-end (outro endereço) para chamar a API
const FRONTEND_URL = (
  process.env.FRONTEND_URL || 'https://desk-corp-front-end.vercel.app'
).replace(/\/$/, '');

app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
// Permite receber JSON no corpo das requisições (req.body)
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', horario: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({
    nome: 'API Help Desk Corporativo',
    versao: '1.0.0',
    rotas: [
      'POST /api/auth/cadastro',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'GET /api/categorias',
      'GET /api/categorias/:id',
      'POST /api/categorias',
      'PUT /api/categorias/:id',
      'DELETE /api/categorias/:id',
      'GET /api/chamados',
      'GET /api/chamados/:id',
      'POST /api/chamados',
      'PUT /api/chamados/:id',
      'DELETE /api/chamados/:id',
    ],
  });
});

// Todas as rotas de autenticação começam com /api/auth
app.use('/api/auth', authRoutes);

// Todas as rotas de categorias começam com /api/categorias
app.use('/api/categorias', categoriasRoutes);

// Todas as rotas de chamados começam com /api/chamados
app.use('/api/chamados', chamadosRoutes);

// Rota que não existe: 404 no mesmo formato dos outros erros
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.path} não existe` });
});

// Tratamento de erros: sempre o último app.use. Todo erro sai no mesmo formato.
app.use((erro, req, res, next) => {
  // erros que nós mesmos lançamos com throw new ErroApi(...)
  if (erro instanceof ErroApi) {
    return res.status(erro.status).json({ erro: erro.message, detalhes: erro.detalhes });
  }
  // JSON mal escrito no corpo da requisição
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
  }
  // Prisma: valor repetido num campo único (@unique)
  if (erro.code === 'P2002') {
    return res.status(409).json({ erro: 'Já existe um registro com esse valor' });
  }
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno no servidor' });
});

export default app;