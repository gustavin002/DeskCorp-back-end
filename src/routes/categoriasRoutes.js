import { Router } from "express";
import {
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
} from "../controllers/categoriasController.js";

import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get("/categorias", listarCategorias);
router.get("/categorias/:id", buscarCategoriaPorId);
router.post("/categorias", autenticar, criarCategoria);
router.put("/categorias/:id", autenticar, atualizarCategoria);
router.delete("/categorias/:id", autenticar, deletarCategoria);

export default router;
