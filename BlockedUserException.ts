import {BibliotecaException} from "./BibliotecaException";

export class BlockedUserException extends BibliotecaException {
    constructor(matricula:string) {
        super("O usuario ${matricula} esta bloqueado");
        this.name = "BlockedUserException";
    }
}