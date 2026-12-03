// validacao/chamadoValidacao.js: confere os dados antes de gravar no banco.
// Junta todos os problemas numa lista e responde 400 com todos eles de uma vez.
import { ErroApi } from '../erros.js';

const PRIORIDADE_VALIDOS = ['baixa', 'media', 'alta'];
const STATUS_VALIDOS = ['aberto', 'em_andamento', 'resolvido', 'fechado'];

const MSG_TITULO = 'O título precisa ter de 5 a 100 caracteres.';
const MSG_DESCRICAO = 'A descrição precisa ter de 5 a 255 caracteres.';

// parcial = true no PUT: só confere os campos que chegaram
export function validarChamado(dados, parcial = false) {
  const erros = [];

  if (!parcial || dados.titulo !== undefined) {
    const tituloValido =
      typeof dados.titulo === 'string' &&
      dados.titulo.trim().length >= 5 &&
      dados.titulo.length <= 100;
    if (!tituloValido) erros.push(MSG_TITULO);
  }

  if (!parcial || dados.descricao !== undefined) {
    const descricaoValida =
      typeof dados.descricao === 'string' &&
      dados.descricao.trim().length >= 5 &&
      dados.descricao.length <= 255;
    if (!descricaoValida) erros.push(MSG_DESCRICAO);
  }

  if (dados.prioridade !== undefined) {
    if (!PRIORIDADE_VALIDOS.includes(dados.prioridade)) {
      erros.push(`prioridade precisa ser: ${PRIORIDADE_VALIDOS.join(', ')}`);
    }
  }

  if (dados.status !== undefined) {
    if (!STATUS_VALIDOS.includes(dados.status)) {
      erros.push(`status precisa ser: ${STATUS_VALIDOS.join(', ')}`);
    }
  }

  if (!parcial || dados.categoriaId !== undefined) {
    if (!Number.isInteger(dados.categoriaId) || dados.categoriaId <= 0) {
      erros.push('categoriaId é obrigatório e precisa ser um número inteiro');
    }
  }

  if (erros.length > 0) {
    throw new ErroApi(400, 'Dados inválidos', erros);
  }
}

export function lerId(texto) {
  const id = Number(texto);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErroApi(400, 'O id precisa ser um número inteiro positivo');
  }
  return id;
}