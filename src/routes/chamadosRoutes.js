import { Router } from "express";
import {
  listarChamados,
  buscarChamadoPorId,
  criarChamado,
  atualizarChamado,
  deletarChamado,
} from "../controllers/chamadosController.js";

import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get("/", listarChamados);
router.get("/:id", buscarChamadoPorId);
router.post("/", autenticar, criarChamado);
router.put("/:id", autenticar, atualizarChamado);
router.delete("/:id", autenticar, deletarChamado);
router.patch('/:id/status', autenticar, alterarStatus); // extensão opcional

export default router;
