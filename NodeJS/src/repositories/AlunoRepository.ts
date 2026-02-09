import { iAluno } from "../models/Aluno";

export default class AlunoRepository{
    constructor(){

    }

    getAll() : iAluno[] {
        //solicitar ao BD que busque todos os Alunos
        return [{name: "cebola", email: "cave@email.com", phone: '01881111', pass: '15321ass', cpf: '151636113215'}]
    }

    getById(id: string) : iAluno {
        //solicitar ao BD que busque um aluno pelo id
        return {name: "cebola", email: "cave@email.com", phone: '01881111', pass: '15321ass', cpf: '151636113215'}
    }

    add(data: iAluno) : iAluno {
         //solicitar ao BD que adicione um usuário
         return data;
         
    }

    update(id:string, data: iAluno) : iAluno {
        //solicitar ao BD a atualização de um usuario pelo ID
        return data;
    }

    delete(id: string) {
        //solicitar deleção do usuario ao BD
        return id;
    }

}