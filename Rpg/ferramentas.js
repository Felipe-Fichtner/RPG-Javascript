import { Ferramenta } from "./Basicas.js";

// a tocha, com logica de combustivel
export class Tocha extends Ferramenta {
    #acesa;
    #combustivel;
    constructor() {
        super("tocha");
        this.#acesa = false; 
        this.#combustivel = 10;
    }
    isAcesa() { return this.#acesa && this.#combustivel > 0; }
    acender() { this.#acesa = true; }
    gastarCombustivel() {
        if (this.isAcesa()) {
            this.#combustivel--;
            if (this.#combustivel === 0) {
                console.log("a luz da tocha se apagou! o combustivel acabou.");
            }
        }
    }
}

// a pederneira para acender a tocha
export class Pederneira extends Ferramenta {
    constructor() { super("pederneira"); }
}

// o pe de cabra para interagir com objetos
export class PeDeCabra extends Ferramenta {
    constructor() { super("pedecabra"); }
}

// o talisma de uso unico
export class TalismaDeProtecao extends Ferramenta {
    constructor() { super("talisma"); }
}

// a chave da porta da biblioteca
export class ChaveDaBiblioteca extends Ferramenta {
    constructor() { super("chavedabiblioteca"); }
}

// item flag para indicar vitoria
export class Vitoria extends Ferramenta {
    constructor() { super("vitoria"); }
}

// definicao das reliquias como ferramentas para serem coletaveis
export class SimboloDoSol extends Ferramenta {
    constructor() { super("simbolodosol"); }
}

export class CaliceDaClareza extends Ferramenta {
    constructor() { super("calicedaclareza"); }
}

export class TomoDosHinos extends Ferramenta {
    constructor() { super("tomodosinos"); }
}