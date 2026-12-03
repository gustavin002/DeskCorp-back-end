// Controller: as regras de cada operação de chamados. Os dados vêm do banco (Prisma).
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';
import { validarChamado, lerId } from '../validacao/chamadoValidacao.js';

// traz os dados da categoria e de quem abriu junto com cada item
const incluir = {
  categoria: true,
  usuario: { select: { id: true, nome: true } },
};

async function buscarOuFalhar(id) {
  const chamado = await prisma.chamado.findUnique({ where: { id }, include: incluir });
  if (!chamado) {
    throw new ErroApi(404, 'Chamado não encontrado');
  }
  return chamado;
}

async function conferirCategoria(categoriaId) {
  if (categoriaId === undefined) return;
  const categoria = await prisma.categoria.findUnique({ where: { id: categoriaId } });
  if (!categoria) {
    throw new ErroApi(400, 'Dados inválidos', ['categoriaId não existe']);
  }
}

// GET /api/chamados
export async function listarChamados(req, res) {
  const chamados = await prisma.chamado.findMany({ include: incluir, orderBy: { id: 'asc' } });
  res.json(chamados);
}

// GET /api/chamados/:id
export async function buscarChamadoPorId(req, res) {
  const chamado = await buscarOuFalhar(lerId(req.params.id));
  res.json(chamado);
}

// POST /api/chamados
export async function criarChamado(req, res) {
  const dados = req.body ?? {};
  validarChamado(dados);
  await conferirCategoria(dados.categoriaId);
  const novo = await prisma.chamado.create({
    data: {
      titulo: dados.titulo,
      descricao: dados.descricao,
      prioridade: dados.prioridade,
      status: dados.status,
      categoriaId: dados.categoriaId,
      usuarioId: req.usuario.id,
    },
    include: incluir,
  });
  res.status(201).json(novo);
}

// PUT /api/chamados/:id
export async function atualizarChamado(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);
  const dados = req.body ?? {};
  validarChamado(dados, true);
  await conferirCategoria(dados.categoriaId);
  const atualizado = await prisma.chamado.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      descricao: dados.descricao,
      prioridade: dados.prioridade,
      status: dados.status,
      categoriaId: dados.categoriaId,
    },
    include: incluir,
  });
  res.json(atualizado);
}

// DELETE /api/chamados/:id
export async function deletarChamado(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);
  await prisma.chamado.delete({ where: { id } });
  res.status(204).send();
}