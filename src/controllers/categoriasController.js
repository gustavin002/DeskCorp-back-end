import { categorias } from "../data/categorias.js";
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

// GET
export async function listarCategorias(req, res) {
  const categorias = await prisma.categoria.findMany({ orderBy: { nome: 'asc' } });
  res.json(categorias);
}

export function buscarCategoriaPorId(req, res) {
  const id = Number(req.params.id);
  const categoria = categorias.find((c) => c.id === id);

  if (!categoria) {
    return res.status(404).json({ erro: "Categoria não encontrada" });
  }

  return res.json(categoria);
}

export async function criarCategoria(req, res) {
  const { nome } = req.body ?? {};
  if (typeof nome !== 'string' || nome.trim() === '') {
    throw new ErroApi(400, 'Dados inválidos', ['nome é obrigatório e precisa ser um texto']);
  }
  // nome repetido: o banco recusa (@unique) e o app.js responde 409
  const nova = await prisma.categoria.create({ data: { nome: nome.trim() } });
  res.status(201).json(nova);
}

export function atualizarCategoria(req, res) {
  const id = Number(req.params.id);
  const categoria = categorias.find((c) => c.id === id);

  if (!categoria) {
    return res.status(404).json({ erro: "Categoria não encontrada" });
  }

  const { nome } = req.body;

  if (nome) categoria.nome = nome;

  return res.json(categoria);
}

export function deletarCategoria(req, res) {
  const id = Number(req.params.id);
  const index = categorias.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Categoria não encontrada" });
  }

  categorias.splice(index, 1);
  return res.status(204).send();
}
