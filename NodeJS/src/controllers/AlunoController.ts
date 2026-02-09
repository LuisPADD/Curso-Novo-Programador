import { Request, Response } from "express";
import AlunoService from "../services/AlunoServices";

const alunoService = new AlunoService();

export default class AlunoController {

    constructor (){


    }

    getAll(req: Request, res: Response){
        //validar os dados
        const result = alunoService.getAll()
        res.json(result)
        //enviar dados para service
        
    }

    getById(req: Request, res: Response){
        
        const result = alunoService.getById(req.params.id as string);
        res.json(result)
        
    }

    add(req: Request, res: Response){
        //validar dados

        //sanitizar dados
        const result = alunoService.add(req.body);
        res.json(result);
    }
    
    update(req: Request, res: Response){
        const result = alunoService.update(req.params.id as string, req.body);

        res.json(result);
    }
    
    delete(req: Request, res: Response){
        const result = alunoService.delete(req.params.id as string);

        res.json(result);
    }

}