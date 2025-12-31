// Gandalf é um mago, portanto ataca usando magia
// Sauron é um guerreiro, portanto ataca usando espada
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar() {
        let ataque

        if (this.tipo === "mago") {
            ataque = "magia"
        } else if (this.tipo === "guerreiro") {
            ataque = "espada"
        } else if (this.tipo === "monge") {
            ataque = "artes marciais"
        } else if (this.tipo === "ninja") {
            ataque = "shuriken"
        } else {
            ataque = "um ataque desconhecido"
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`)
    }
}

// Heróis do Senhor dos Anéis
let gandalf = new Heroi("Gandalf", 2019, "mago")
let sauron = new Heroi("Sauron", 5000, "guerreiro")

gandalf.atacar()
sauron.atacar()
