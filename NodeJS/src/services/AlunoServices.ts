import { iAluno } from "../models/Aluno";
import EmailService from "./EmailService";
import AlunoRepository from "../repositories/AlunoRepository";

const alunoRepository = new AlunoRepository();
const emailService = new EmailService();


export default class AlunoService{
    constructor(){


    }

    getAll() : iAluno[] {
        //solicita ao repository para pedir ao BD todos os registros
        return alunoRepository.getAll();
    }

    getById(id: string) : iAluno {
        //pedir para o repository solicitar ao BD o registro do usuario que tenha o id que chegou na rota
         return alunoRepository.getById(id);
    }

    add(data: iAluno) : iAluno {
    //Verificar se esse aluno já existe (pedir a informação para o repository)
    //Se já existir retornar erro
    //Se não existir solicitar que o repository (que tem acesso ao banco de dados) faça a inserção deste aluno.

    //envia email para o aluno
    emailService.sendEmailWelcomeAluno(data.email);

    return alunoRepository.add(data);
    }

    update(id: string, data:iAluno) : iAluno {
        //verificar existencia de aluno(repository)? fazer alteração (repository) : retornar erro

        return alunoRepository.update(id, data);
    }

    delete(id: string) : string{
        //verificar existencia de aluno(repository)? fazer exclusao (repository) : retornar erro


        return alunoRepository.delete(id);
    }
}