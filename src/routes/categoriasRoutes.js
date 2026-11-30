import { Router } from "express";
import {
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
} from "../controllers/categoriasController.js";

const router = Router();

router.get("/categorias", listarCategorias);
router.get("/categorias/:id", buscarCategoriaPorId);
router.post("/categorias", criarCategoria);
router.put("/categorias/:id", atualizarCategoria);
router.delete("/categorias/:id", deletarCategoria);

export default router;
