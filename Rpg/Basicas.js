import {validate} from "bycontract";
import promptsync from 'prompt-sync';
const prompt = promptsync({sigint: true});

// classe base para todas as ferramentas
export class Ferramenta {
    #nome;
    constructor(nome) {
        validate(nome,"String");
        this.#nome = nome;
    }
    get nome() { return this.#nome; }
    usar() { return true; }
}

// a mochila do jogador, com capacidade limitada
export class Mochila{
    #ferramentas;
    #capacidade;
    constructor(){
        this.#ferramentas = [];
        this.#capacidade = 4; // define o limite da mochila
    }
    // metodo guarda com verificacao de capacidade
    guarda(ferramenta){
        if (this.#ferramentas.length < this.#capacidade) {
            validate(ferramenta,Ferramenta);
            this.#ferramentas.push(ferramenta);
            return true;
        } else {
            console.log("mochila esta cheia! e preciso largar um item para pegar outro.");
            return false;
        }
    }
    pega(nomeFerramenta){
        validate(arguments,["String"]);
        return this.#ferramentas.find(f => f.nome === nomeFerramenta);
    }
    tem(nomeFerramenta){
        validate(arguments,["String"]);
        return this.#ferramentas.some(f => f.nome === nomeFerramenta);
    }
    inventario(){
        return this.#ferramentas.map(obj => obj.nome).join(", ") + ` (${this.#ferramentas.length}/${this.#capacidade})`;
    }
    remove(nomeFerramenta) {
        validate(arguments, ["String"]);
        const index = this.#ferramentas.findIndex(f => f.nome === nomeFerramenta);
        if (index > -1) {
            this.#ferramentas.splice(index, 1);
            return true;
        }
        return false;
    }
}

// classe base para todos os objetos do cenario
export class Objeto {
    #nome;
    #descricaoAntesAcao;
    #descricaoDepoisAcao;
    #acaoOk;
    constructor(nome,descricaoAntesAcao, descricaoDepoisAcao) {
        validate(arguments,["String","String","String"]);
        this.#nome = nome;
        this.#descricaoAntesAcao = descricaoAntesAcao;
        this.#descricaoDepoisAcao = descricaoDepoisAcao;
        this.#acaoOk = false;
    }
    get nome(){ return this.#nome; }
    get acaoOk() { return this.#acaoOk; }
    set acaoOk(acaoOk) {
        validate(acaoOk,"Boolean");
        this.#acaoOk = acaoOk;
    }
    get descricao() {
        if (!this.acaoOk) {
            return this.#descricaoAntesAcao;
        }else {
            return this.#descricaoDepoisAcao;
        }
    }
    usa(ferramenta,objeto){}
}

// classe base para todas as salas
export class Sala {
    #nome;
    #objetos;
    #ferramentas;
    #portas;
    #engine;
    constructor(nome,engine) {
        validate(arguments,["String",Engine]);
        this.#nome = nome;
        this.#objetos = new Map();
        this.#ferramentas = new Map();
        this.#portas = new Map();
        this.#engine = engine;
    }
    get nome() { return this.#nome; }
    get objetos() { return this.#objetos; }
    get ferramentas() { return this.#ferramentas; }
    get portas(){ return this.#portas; }
    get engine(){ return this.#engine; }
    objetosDisponiveis(){
        let arrObjs = [...this.#objetos.values()];
        return arrObjs.map(obj=>obj.nome+":"+obj.descricao).join(', ');
    }
    ferramentasDisponiveis(){
        let arrFer = [...this.#ferramentas.values()];
        return arrFer.map(f=>f.nome).join(', ');       
    }
    portasDisponiveis(){
        let arrPortas = [...this.#portas.values()];
        return arrPortas.map(sala=>sala.nome).join(', ');
    }
    pega(nomeFerramenta) {
        validate(nomeFerramenta,"String");
        let ferramenta = this.#ferramentas.get(nomeFerramenta);
        if (ferramenta != null) {
            if (this.#engine.mochila.guarda(ferramenta)) {
                this.#ferramentas.delete(nomeFerramenta);
                return true;
            } else {
                return false;
            }
        }
        return false;
    }
    sai(porta) {
        validate(porta,"String");
        return this.#portas.get(porta);
    }
    // metodo que gera a descricao textual da sala
    textoDescricao() {
        let descricao = "voce esta no " + this.nome + "\n";
        if (this.objetos.size > 0) {
            descricao += "objetos: " + this.objetosDisponiveis() + "\n";
        }
        if (this.ferramentas.size > 0) {
            descricao += "ferramentas: " + this.ferramentasDisponiveis() + "\n";
        } else {
            descricao += "nao ha ferramentas na sala\n";
        }
        descricao += "portas: " + this.portasDisponiveis() + "\n";
        return descricao;
    }
    usa(ferramenta,objeto){
        return false;
    }
}

// classe principal que controla o jogo
export class Engine{
    #mochila;
    #salaCorrente;
    #fim;
    constructor(){
        this.#mochila = new Mochila();
        this.#salaCorrente = null;
        this.#fim = false;
        this.criaCenario();
    }
    get mochila(){ return this.#mochila; }
    get salaCorrente(){ return this.#salaCorrente; }
    get fim(){ return this.#fim; }
    set salaCorrente(sala){
        validate(sala,Sala);
        this.#salaCorrente = sala;
    }
    indicaFimDeJogo(){
        this.#fim = true;
    }
    criaCenario(){}
    // metodo base, sobrescrito pela classe do jogo
    joga() {}
}