import {Itens} from "./Itens.js"

export class Livros extends Itens {
    constructor(codigo:string, titulo:string, disponivel:boolean){
        super(codigo,titulo, disponivel)
    }

    prazo():string{
        return ("Livros possuem prazo de 14 dias")
    }
}