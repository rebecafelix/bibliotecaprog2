import {BibliotecaException} from "./BibliotecaException";

export class UserNotfoundException extends BibliotecaException {
    constructor(matricula:string) {
        super("O Usuario ${matricula} não foi encontrado");
        this.name = "UserotfoundException";
    }
}