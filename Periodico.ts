import {Itens} from "./Itens.js"

export class Periodicos extends Itens {
    constructor(codigo:string, titulo:string, disponivel:boolean){
        super(codigo,titulo, disponivel)
    }

    prazo():string{
        return ("Periodicos possuem prazo de 3 dias")
    }
}