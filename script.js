function createPokemonCard(numero, foto, nome) {
    const li = document.createElement("li")

    const ctnImagem = document.createElement("div")
    ctnImagem.setAttribute("class", "ctn-imagem")

    li.appendChild(ctnImagem)

    const card = document.createElement("div")
    card.setAttribute("class", "card")

    const ctnNumero = document.createElement("div")
    ctnNumero.setAttribute("class", "ctn-numero")

    ctnNumero.textContent = numero

    const ctnNome = document.createElement("div")
    ctnNome.setAttribute("class", "ctn-nome")

    ctnNome.textContent = nome

    card.appendChild(ctnNumero)
    card.appendChild(ctnNome)

    li.appendChild(card)
    return li
}

async function getPokemon(nome) {
    return await fetch("https://pokeapi.co/api/v2/pokemon/" + nome)
        .then(async dta => await dta.json())
        .catch(err => {
            console.error(err)
            return null
        })
}

function renderizarLista() {
    const lista = document.querySelector("#lista-pokemon")

    const pokedex = JSON.parse(localStorage.getItem("pokedex")) || []

    if(!Array.isArray(pokedex)) return;

    lista.replaceChildren();

    for (const pokemon of pokedex) {
        const li = createPokemonCard(pokemon.numero, pokemon.foto, pokemon.nome)
        lista.appendChild(li)
    }
}

const form = document.querySelector("#form-pesquisa")

form.addEventListener("submit", async e => {
    e.preventDefault()

    const pesquisa = document.querySelector("#pesquisa")

    if (!pesquisa || !pesquisa.value.trim().length < 0) {
        return;
    }

    const pokemon = await getPokemon(pesquisa.value)

    if (!pokemon) return;

    const numero = pokemon.id
    const foto = pokemon.sprites.front_default
    const nome = pokemon.name

    const pokedex = JSON.parse(localStorage.getItem("pokedex")) || [];

    if (!Array.isArray(pokedex)) {
        return;
    }

    if (pokedex.findIndex(vl => vl.numero === numero) > -1) {
        return;
    }

    pokedex.push({
        numero,
        foto,
        nome
    })

    localStorage.setItem("pokedex", JSON.stringify(pokedex.sort((a, b) => a.nome.localeCompare(b.nome))))
    renderizarLista()
})

renderizarLista()