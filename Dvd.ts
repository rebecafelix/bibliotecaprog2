import {Itens} from "./Itens.js"

export class Dvd extends Itens {
    constructor(codigo:string, titulo:string, disponivel:boolean){
        super(codigo,titulo, disponivel)
    }

    prazo():string{
        return ("DVD Tem prazo de 7 dias")
    }
    
}