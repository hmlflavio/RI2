//Dance_Or_Die

function Telefone(ddd, numero) {
    this._ddd = ddd;
    this._numero = numero;

    this.getDdd = function() { return this._ddd; };
    this.setDdd = function(ddd) { this._ddd = ddd; };
    
    this.getNumero = function() { return this._numero; };
    this.setNumero = function(numero) { this._numero = numero; };

    this.getDddUpper = function() { return this._ddd.toUpperCase(); };
    this.getDddLower = function() { return this._ddd.toLowerCase(); };
}

function Endereco(estado, cidade, rua, numero) {
    this._estado = estado;
    this._cidade = cidade;
    this._rua = rua;
    this._numero = numero;

    this.getEstado = function() { return this._estado; };
    this.getCidade = function() { return this._cidade; };
    this.getRua = function() { return this._rua; };
    this.getNumero = function() { return this._numero; };
    
    this.getEstadoUpper = function() { return this._estado.toUpperCase(); };
    this.getEstadoLower = function() { return this._estado.toLowerCase(); };
}

function Cliente(nome, telefone, email, endereco) {
    this._nome = nome;
    this._telefone = telefone;
    this._email = email;
    this._endereco = endereco;

    this.getNome = function() { return this._nome; };
    this.setNome = function(nome) { this._nome = nome; };
    
    this.getNomeUpper = function() { return this._nome.toUpperCase(); };
    this.getNomeLower = function() { return this._nome.toLowerCase(); };

    //Método get pra descrição
    Object.defineProperty(this, "descricao", {
        get: function() {
            return `Informações do Cliente:\n${this._nome}\nTelefone:\nDDD: ${this._telefone.getDdd()}\nNúmero: ${this._telefone.getNumero()}\nEndereço:\nRua: ${this._endereco.getRua()}\nNúmero: ${this._endereco.getNumero()}\nCidade: ${this._endereco.getCidade()}\nEstado: ${this._endereco.getEstado()}`;
        }
    });
}

function ordenarClientesPorNome(arrayDeClientes) {
    return arrayDeClientes.sort((a, b) => a.getNome().localeCompare(b.getNome()));
}

let tel1 = new Telefone('11', '999999999');
let end1 = new Endereco('SP', 'São Paulo', 'Av. Paulista', '987');
let cliente1 = new Cliente('Carlos Conrado Heinz', tel1, 'carlos.conrado@app.com', end1);

let tel2 = new Telefone('12', '888888888');
let end2 = new Endereco('SP', 'São José dos Campos', 'Av. Andrômeda', '100');
let cliente2 = new Cliente('Ana Paula', tel2, 'ana@app.com', end2);

let tel3 = new Telefone('12', '777777777');
let end3 = new Endereco('SP', 'São José dos Campos', 'Av. Cassiano Ricardo', '200');
let cliente3 = new Cliente('Flávio Lins', tel3, 'flavio@app.com', end3);

console.log(cliente1.descricao);
console.log("-------------------------------------------------");

let listaClientes = [cliente1, cliente2, cliente3];
let listaOrdenada = ordenarClientesPorNome(listaClientes);

console.log("\n=== LISTA DE CLIENTES ORDENADOS ALFABETICAMENTE ===");
listaOrdenada.forEach(c => console.log(`- ${c.getNomeUpper()}`));