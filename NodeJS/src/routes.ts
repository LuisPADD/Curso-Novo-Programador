import { Router, Request, Response } from "express";

const router = Router();


router.post('/painel/pijama', (req: Request, res:Response)=>{
    const {nome, tamanho, cor, preco, estoque} = req.body;

    res.status(201);
    
    return res.json({nome, tamanho, cor, preco, estoque});


});

router.put('/painel/pijama/:id', (req: Request, res:Response)=>{
    const { id } = req.params;
    const {nome, tamanho, cor, preco, estoque} = req.body;
    const { authorization } =  req.headers;

    if(!authorization){
        res.status(400);
        return res.json({error: "Auth is required!"})
    };
    
    return res.json({id, metodo:'PUT', nome, tamanho, cor, preco, estoque, authorization});


});

router.delete('/painel/pijama', (req: Request, res:Response)=>{
    const { id } = req.body;
    
    return res.json({metodo:'Delete', id});
});

export default router;