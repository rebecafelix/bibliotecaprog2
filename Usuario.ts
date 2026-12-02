export class Usuario {
    private matricula: string;
    private nome: string;
    private bloqueado: boolean;

    constructor(matricula:string, nome:string, bloqueado:boolean){
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado
    }

    public getMatricula():string{
        return this.matricula
    }

    public setMatricula(matricula:string):void {
        this.matricula = matricula
    }

    public getNome():string{
        return this.nome
    }

    public setNome(nome:string):void {
        this.nome = nome
    }

    public getBloqueado():boolean{
        return this.bloqueado
    }

    public setBloqueado(bloqueado:boolean):void {
        this.bloqueado = bloqueado
    }

}