import { Sala } from "./Basicas.js";
import { Tocha, Pederneira, PeDeCabra, TalismaDeProtecao, ChaveDaBiblioteca, Vitoria, SimboloDoSol, CaliceDaClareza, TomoDosHinos } from "./ferramentas.js";
import { Afresco, MuralOco, SarcofagoDePedra, SarcofagoDeEbano, PortaDaBiblioteca } from "./objetos.js";

// definicao da sala 1: atrio de entrada
export class AtrioDeEntrada extends Sala {
    constructor(engine) {
        super("AtrioDeEntrada", engine); 
        this.ferramentas.set('tocha', new Tocha());
    }
}

// definicao da sala 2: o hub do jogo
export class SalaoDosMurais extends Sala {
    constructor(engine) {
        super("SalaoDosMurais", engine);
        this.ferramentas.set('pederneira', new Pederneira());
        this.objetos.set('afresco', new Afresco());
        this.objetos.set('muraloco', new MuralOco());
        this.objetos.set('portadabiblioteca', new PortaDaBiblioteca());
    }
    usa(nomeFerramenta, nomeAlvo) {
        // logica para usar a pederneira na tocha
        if (nomeFerramenta === 'pederneira' && nomeAlvo === 'tocha') {
            let pederneira = this.engine.mochila.pega('pederneira');
            let tocha = this.engine.mochila.pega('tocha');
            if (pederneira && tocha) {
                if (tocha.isAcesa()) {
                    console.log("a tocha ja esta acesa.");
                } else {
                    tocha.acender();
                    console.log("voce usou a pederneira e acendeu a tocha! agora da pra ver no escuro.");
                }
                return true;
            } else {
                console.log("e preciso ter a pederneira e a tocha na mochila.");
                return false;
            }
        }
        // logica para usar outras ferramentas em objetos
        let alvo = this.objetos.get(nomeAlvo);
        if (alvo != null) {
            let ferramenta = this.engine.mochila.pega(nomeFerramenta);
            if (ferramenta != null) {
                let resultado = alvo.usar(ferramenta);
                // se quebrou o mural, adiciona os itens na sala
                if (resultado === true && alvo instanceof MuralOco) {
                    console.log("voce achou itens escondidos!");
                    this.ferramentas.set('simbolodosol', new SimboloDoSol());
                    this.ferramentas.set('talisma', new TalismaDeProtecao());
                }
                return resultado;
            }
        }
        return false;
    }
    // logica para a porta trancada da biblioteca
    sai(nomePorta) {
        // verifica se o destino e a biblioteca para checar a tranca
        if (nomePorta === 'BibliotecaProibida') {
            let porta = this.objetos.get('portadabiblioteca');
            if (porta.acaoOk) {
                return super.sai(nomePorta);
            } else {
                console.log("a porta para a biblioteca proibida esta trancada.");
                return null;
            }
        }
        // para outras portas, usa o comportamento padrao
        return super.sai(nomePorta);
    }
}

// definicao da sala 3: a sala escura
export class ClaustroInundado extends Sala {
    constructor(engine) {
        super("ClaustroInundado", engine);
        this.ferramentas.set('pedecabra', new PeDeCabra());
    }
    // logica para descricao dinamica (claro/escuro)
    textoDescricao() {
        let tocha = this.engine.mochila.pega("tocha");
        if (tocha && tocha.isAcesa()) {
            return "voce esta no ClaustroInundado\na luz da tocha revela um claustro com o chao coberto por agua escura e parada.\n" +
                   "objetos: " + this.objetosDisponiveis() + "\n" +
                   "ferramentas: " + this.ferramentasDisponiveis() + "\n" +
                   "portas: " + this.portasDisponiveis() + "\n";
        } else {
            return "voce esta no ClaustroInundado\nesta escuro demais pra ver qualquer coisa.\nportas: " + this.portasDisponiveis() + "\n";
        }
    }
}

// definicao da sala 4: a dos sarcofagos
export class CriptaDosGuardioes extends Sala {
    constructor(engine) {
        super("CriptaDosGuardioes", engine);
        this.objetos.set('sarcofagodepedra', new SarcofagoDePedra());
        this.objetos.set('sarcofagodeebano', new SarcofagoDeEbano());
    }
    usa(nomeFerramenta, nomeAlvo) {
        let ferramenta = this.engine.mochila.pega(nomeFerramenta);
        let alvo = this.objetos.get(nomeAlvo);
        if (!ferramenta || !alvo) return false;
        if (alvo.usar(ferramenta)) {
            // logica do sarcofago correto
            if (alvo instanceof SarcofagoDePedra) {
                console.log("voce abriu o sarcofago de pedra e achou itens valiosos!");
                this.ferramentas.set('calicedaclareza', new CaliceDaClareza());
                this.ferramentas.set('chavedabiblioteca', new ChaveDaBiblioteca());
                return true;
            }
            // logica da derrota
            if (alvo instanceof SarcofagoDeEbano) {
                console.log("\nao abrir o sarcofago de ebano, uma energia sombria te envolve e tudo fica escuro...");
                console.log("voce falhou na sua missao.");
                this.engine.indicaFimDeJogo();
                return true;
            }
        }
        return false;
    }
}

// definicao da sala 5: a biblioteca
export class BibliotecaProibida extends Sala {
    constructor(engine) {
        super("BibliotecaProibida", engine);
        this.ferramentas.set('tomodosinos', new TomoDosHinos());
    }
    textoDescricao() {
        let descricao = "voce esta na BibliotecaProibida\n" +
                        "prateleiras de madeira escura vao do chao ao teto, cheias de livros antigos e empoeirados.\n" +
                        "o ar e pesado com o cheiro de papel velho. a unica luz vem da tocha.\n";
        if (this.ferramentas.size > 0) {
            descricao += "ferramentas: " + this.ferramentasDisponiveis() + "\n";
        } else {
            descricao += "nao ha mais nada de util aqui.\n"
        }
        descricao += "portas: " + this.portasDisponiveis() + "\n";
        return descricao;
    }
    // logica do item descartavel
    pega(nomeFerramenta) {
        if (nomeFerramenta === 'tomodosinos') {
            if (this.engine.mochila.tem('talisma')) {
                console.log("voce usa o talisma para se proteger da energia do tomo e o guarda na mochila.");
                this.engine.mochila.remove('talisma');
                return super.pega(nomeFerramenta);
            } else {
                console.log("voce tenta pegar o tomo, mas uma energia sombria te repele. e preciso de alguma protecao.");
                return false;
            }
        }
        return super.pega(nomeFerramenta);
    }
}

// definicao da sala 6: a final
export class AltarCentral extends Sala {
    constructor(engine) {
        super("AltarCentral", engine);
    }
    textoDescricao() {
        let descricao = "voce esta no AltarCentral\n" +
                        "uma sala circular ampla. no centro, um altar de pedra coberto de runas apagadas que pulsam com uma leve energia.\n" +
                        "este e o coracao do santuario, o lugar onde a purificacao deve acontecer.\n";
        descricao += "portas: " + this.portasDisponiveis() + "\n";
        return descricao;
    }
    // logica da vitoria
    usa(nomeFerramenta, nomeAlvo) {
        if (nomeFerramenta === 'asreliquias' && nomeAlvo === 'altar') {
            let mochila = this.engine.mochila;
            if (mochila.tem('simbolodosol') && mochila.tem('calicedaclareza') && mochila.tem('tomodosinos')) {
                console.log("\nas reliquias brilham intensamente sobre o altar.");
                console.log("a energia sombria que impregnava o santuario comeca a se dissipar, dando lugar a uma paz que voce nao sentia desde que entrou.");
                console.log("a luz do sol entra por uma fresta no teto, iluminando o altar agora purificado.");
                console.log("sua missao esta completa. voce salvou o santuario.");
                console.log("\nparabens, peregrino. voce venceu.");
                this.engine.indicaFimDeJogo();
                return true;
            } else {
                console.log("voce se aproxima do altar, mas sente que ainda falta algo. e preciso ter as tres reliquias sagradas.");
                return false;
            }
        }
        return false;
    }
}