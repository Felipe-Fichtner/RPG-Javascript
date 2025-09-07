import promptsync from 'prompt-sync';
const prompt = promptsync({sigint: true});

import { Engine } from "./Basicas.js";
import { AtrioDeEntrada, SalaoDosMurais, ClaustroInundado, CriptaDosGuardioes, BibliotecaProibida, AltarCentral } from "./salas.js";

export class SantuarioProfanado extends Engine {
    constructor() {
        super();
    }
    // montagem do cenario do jogo
    criaCenario() {
        let atrio = new AtrioDeEntrada(this);
        let salao = new SalaoDosMurais(this);
        let claustro = new ClaustroInundado(this);
        let cripta = new CriptaDosGuardioes(this);
        let biblioteca = new BibliotecaProibida(this);
        let altar = new AltarCentral(this);

        atrio.portas.set(salao.nome, salao);
        salao.portas.set(atrio.nome, atrio);
        salao.portas.set(claustro.nome, claustro);
        salao.portas.set(cripta.nome, cripta);
        salao.portas.set(biblioteca.nome, biblioteca);
        claustro.portas.set(salao.nome, salao);
        cripta.portas.set(salao.nome, salao);
        biblioteca.portas.set(salao.nome, salao);
        biblioteca.portas.set(altar.nome, altar);
        altar.portas.set(biblioteca.nome, biblioteca);

        this.salaCorrente = atrio;
    }
    // o loop principal do jogo
    joga() {
        let novaSala = null;
        let acao = "";
        let tokens = null;

        while (!this.fim) {
            // logica de consumo de combustivel
            if (this.salaCorrente.nome === 'ClaustroInundado') {
                let tocha = this.mochila.pega('tocha');
                if (tocha && tocha.isAcesa()) {
                    tocha.gastarCombustivel();
                }
            }
            console.log("-------------------------");
            console.log(this.salaCorrente.textoDescricao());
            console.log("comandos: pega, usa, sai, inventario, largar, fim");
            
            // prompt de acao para o jogador
            acao = prompt("o que fazer agora? ");
            tokens = acao.split(" ");
            
            switch (tokens[0]) {
                case "fim":
                    this.indicaFimDeJogo();
                    console.log("\njogo encerrado!");
                    break;
                case "pega":
                    if (this.salaCorrente.pega(tokens[1])) {
                        console.log("ok! " + tokens[1] + " guardado!");
                    }
                    break;
                case "inventario":
                    console.log("itens na mochila: " + this.mochila.inventario());
                    break;
                case "usa":
                    if (!this.salaCorrente.usa(tokens[1], tokens[2])) {
                         console.log("nao da pra fazer isso aqui.");
                    }
                    break;
                case "largar":
                    let itemParaLargar = this.mochila.pega(tokens[1]);
                    if (itemParaLargar) {
                        this.mochila.remove(tokens[1]);
                        this.salaCorrente.ferramentas.set(tokens[1], itemParaLargar);
                        console.log(tokens[1] + " foi largado na sala.");
                    } else {
                        console.log("voce nao tem esse item na mochila.");
                    }
                    break;
                case "sai":
                    novaSala = this.salaCorrente.sai(tokens[1]);
                    if (novaSala != null) {
                        this.salaCorrente = novaSala;
                    }
                    break;
                default:
                    console.log("comando desconhecido: " + tokens[0]);
                    break;
            }
        }
    }
}