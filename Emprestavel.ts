import type {Itens} from "./Itens"

export interface Emprestavel {

    verificardispo():boolean;

    marcaremprestado():void;

    marcardevol():void;

    prazo():string;

}