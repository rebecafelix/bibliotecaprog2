import {Itens} from "./Itens.js"

export class Equipamentos extends Itens {
    constructor(codigo:string, titulo:string, disponivel:boolean){
        super(codigo,titulo, disponivel)
    }

    prazo():string{
        return ("Equipamentos possuem prazo de 1 dias")
    }
}