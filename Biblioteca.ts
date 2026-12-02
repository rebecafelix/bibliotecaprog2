import { Itens } from "./Itens";
import type { Usuario } from "./Usuario";
import { Emprestimo } from "./Emprestimo";

export class Biblioteca {
    private usuarios: Usuario[] = [];
    private itens: Itens[] = [];
    private emprestimos: Emprestimo[] = [];

    constructor(usuarios:Usuario, itens:Itens, emprestimos:Emprestimo){
        this.usuarios = usuarios;

    }
}