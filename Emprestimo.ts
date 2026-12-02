import { Usuario } from "./Usuario";
import { Itens } from "./Itens";

export class Emprestimo {
    private dataemp: Date;
    private datadevoluc: Date;
    private usuario: Usuario;
    private item: Itens;

    constructor(dataemp: Date, datadevoluc:Date, usuario:Usuario, item:Itens){
        this.dataemp = dataemp;
        this.datadevoluc = datadevoluc;
        this.usuario = usuario
        this.item = item;
    }

    public getDataemp(): Date {
        return this.dataemp;
    }

    public setDataemp(dataemp: Date): void {
        this.dataemp = dataemp;
    }

    public getDatadevoluc(): Date {
        return this.datadevoluc;
    }

    public setDatadevoluc(datadevoluc: Date): void {
        this.datadevoluc = datadevoluc;
    }

    public getUsuario(): Usuario {
        return this.usuario;
    }

    public setUsuario(usuario: Usuario): void {
        this.usuario = usuario;
    }

    public getItem(): Itens {
        return this.item;
    }

    public setItem(item: Itens): void {
        this.item = item;
    }

}