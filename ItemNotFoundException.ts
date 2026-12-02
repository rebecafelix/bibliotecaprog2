import {BibliotecaException} from "./BibliotecaException";

export class ItemNotfoundException extends BibliotecaException {
    constructor(codigo:string) {
        super("O Item ${codigo} não foi encontrado");
        this.name = "ItemNotfoundException";
    }
}