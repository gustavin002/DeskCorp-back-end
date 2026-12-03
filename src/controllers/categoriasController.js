import { prisma } from "../lib/prisma.js";
import { ErroApi } from "../erros.js";
import { lerId } from "../validacao/chamadoValidacao.js";

export async function listarCategorias(req, res) {
  const categorias = await prisma.categoria.findMany({
    orderBy: { nome: "asc" },
  });
  res.json(categorias);
}

export async function buscarCategoriaPorId(req, res) {
  const id = lerId(req.params.id);
  const categoria = await prisma.categoria.findUnique({ where: { id } });

  if (!categoria) {
    throw new ErroApi(404, "Categoria não encontrada");
  }

  res.json(categoria);
}

export async function criarCategoria(req, res) {
  const { nome } = req.body ?? {};
  if (typeof nome !== "string" || nome.trim() === "") {
    throw new ErroApi(400, "Dados inválidos", [
      "nome é obrigatório e precisa ser um texto",
    ]);
  }

  const nova = await prisma.categoria.create({ data: { nome: nome.trim() } });
  res.status(201).json(nova);
}

export async function atualizarCategoria(req, res) {
  const id = lerId(req.params.id);
  const { nome } = req.body ?? {};

  if (typeof nome !== "string" || nome.trim() === "") {
    throw new ErroApi(400, "Dados inválidos", [
      "nome é obrigatório e precisa ser um texto",
    ]);
  }

  const existe = await prisma.categoria.findUnique({ where: { id } });
  if (!existe) {
    throw new ErroApi(404, "Categoria não encontrada");
  }

  const atualizada = await prisma.categoria.update({
    where: { id },
    data: { nome: nome.trim() },
  });

  res.json(atualizada);
}

export async function deletarCategoria(req, res) {
  const id = lerId(req.params.id);

  const existe = await prisma.categoria.findUnique({ where: { id } });
  if (!existe) {
    throw new ErroApi(404, "Categoria não encontrada");
  }

  const totalChamados = await prisma.chamado.count({
    where: { categoriaId: id },
  });
  if (totalChamados > 0) {
    throw new ErroApi(
      400,
      "Não é possível excluir: existem chamados vinculados a esta categoria."
    );
  }

  await prisma.categoria.delete({ where: { id } });
  res.status(204).send();
}