import { Router } from "express";
import {
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
} from "../controllers/categoriasController.js";
import { autenticar } from "../middlewares/autenticar.js";

const router = Router();

router.get("/", listarCategorias);
router.get("/:id", buscarCategoriaPorId);
router.post("/", autenticar, criarCategoria);
router.put("/:id", autenticar, atualizarCategoria);
router.delete("/:id", autenticar, deletarCategoria);

export default router;