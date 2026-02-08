import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response)=>{
    return res.json({nome: 'teste'})
})

router.get("/criancas/:id", (req: Request, res: Response)=>{
    const id_pijama = req.params.id;
    return res.json({id: id_pijama, nome: 'Pijama Azul'})
})

export default router;