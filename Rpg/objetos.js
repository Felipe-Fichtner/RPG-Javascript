import { Objeto } from "./Basicas.js";
import { PeDeCabra, ChaveDaBiblioteca } from "./ferramentas.js";

export class Afresco extends Objeto {
    constructor() {
        super("afresco", "um afresco desbotado. um cavaleiro se ajoelha diante de um sarcofago de pedra, enquanto uma sombra paira sobre um de ebano.", "um afresco antigo na parede.");
    }
    usar(ferramenta) { return false; }
}

export class MuralOco extends Objeto {
    constructor() {
        super("muraloco", "uma parte do mural da parede soa oca.", "o mural esta quebrado, revelando um compartimento secreto!");
    }
    usar(ferramenta) {
        if (ferramenta instanceof PeDeCabra) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class SarcofagoDePedra extends Objeto {
    constructor() {
        super("sarcofagodepedra", "um sarcofago de pedra com inscricoes antigas.", "o sarcofago de pedra esta aberto.");
    }
    usar(ferramenta) {
        if (ferramenta instanceof PeDeCabra) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class SarcofagoDeEbano extends Objeto {
    constructor() {
        super("sarcofagodeebano", "um sarcofago de ebano, liso e sem nenhuma inscricao. uma aura estranha emana dele.", "o sarcofago de ebano esta aberto. uma energia sombria saiu dele!");
    }
    usar(ferramenta) {
        if (ferramenta instanceof PeDeCabra) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class PortaDaBiblioteca extends Objeto {
    constructor() {
        super("portadabiblioteca", "uma porta de carvalho reforcada. esta trancada.", "a porta de carvalho reforcada esta agora destrancada.");
    }
    usar(ferramenta) {
        if (ferramenta instanceof ChaveDaBiblioteca) {
            this.acaoOk = true;
            console.log("voce usou a chave e destrancou a porta!");
            return true;
        }
        console.log("essa ferramenta nao abre a porta.");
        return false;
    }
}