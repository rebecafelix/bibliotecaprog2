import { Emprestavel } from "./Emprestavel";

export abstract class Itens implements Emprestavel{
    private codigo:string;
    private titulo: string;
    private disponivel: boolean;

    constructor(codigo:string, titulo:string, disponivel:boolean){
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true
    }

    public getCodigo():string{
        return this.codigo
    }

    public setCodigo(codigo:string):void {
        this.codigo = codigo
    }

    public getTitulo():string{
        return this.titulo
    }

    public setTitulo(titulo:string):void {
        this.titulo = titulo
    }

    public getDisponivel():boolean{
        return this.disponivel
    }

    public setDisponivel(disponivel:boolean):void {
        this.disponivel = disponivel
    }

    public marcaremprestado():void {
        this.disponivel = false
    }

    public verificardispo(): boolean {
        return this.disponivel
    }

    public marcardevol(): void {
        this.disponivel = true
    }

    abstract prazo():string;

}