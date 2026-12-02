import {BibliotecaException} from "./BibliotecaException";

export class ItemIndispException extends BibliotecaException {
    constructor(codigo:string) {
        super("O item ${codigo} nao esta disponivel");
        this.name = "ItemIndispException";
    }
}