import { Router } from "express";
import AlunoController from "./src/controllers/AlunoController";

const router = Router();
const alunoController = new AlunoController();

router.get('/', (req, res) => res.json({ teste: true }));
router.get('/aluno', alunoController.getAll);
router.get('/aluno/:id', alunoController.getById);
router.post('/aluno', alunoController.add);
router.put('/aluno/:id', alunoController.update);
router.delete('/aluno/:id', alunoController.delete);

export default router;