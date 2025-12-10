import { Router } from "express";
import { LivroController } from "../controller/LivroController";

const router = Router();
const controller = new LivroController();

router.post("/livros", (req, res) => controller.criar(req, res));
router.get("/livros", (req, res) => controller.listar(req, res));
router.get("/livros/:id", (req, res) => controller.buscarPorId(req, res));
router.put("/livros/:id", (req, res) => controller.atualizar(req, res));
router.delete("/livros/:id", (req, res) => controller.excluir(req, res));

export default router;