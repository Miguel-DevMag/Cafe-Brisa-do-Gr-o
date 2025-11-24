let menuContainer = document.querySelector("#menu");
let dados = [];

// Remove acentos e normaliza letras
function normalizar(str) {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Carrega o JSON e executa a busca
async function iniciarBusca() {
    try {
        let resposta = await fetch("cafe.json");
        dados = await resposta.json();
        buscarItem();
    } catch (erro) {
        console.error("Erro ao carregar cafe.json:", erro);
    }
}

// Renderiza todos os produtos
function renderizarMenu(dadosFiltrados) {
    menuContainer.innerHTML = `
        <h2 class="titli">Nosso<span>Menu</span></h2>
        <div class="box-container"></div>
    `;

    let boxContainer = menuContainer.querySelector(".box-container");

    dadosFiltrados.forEach(item => {
        let box = document.createElement("div");
        box.classList.add("box");

        box.innerHTML = `
            <img src="${item.imagem}">
            <h3>${item.nome}</h3>
            <div class="preco">${item.preco} <span>${item.precoAntigo}</span></div>
            <a class="btn" href="#">${item.Adicionar}</a>
        `;

        boxContainer.appendChild(box);
    });
}

// Função de busca tolerante (fuzzy search leve)
function buscarItem() {
    let pesquisa = normalizar(document.querySelector(".pesquisa").value.trim());

    if (pesquisa === "") {
        renderizarMenu(dados);
        return;
    }

    let filtrados = dados.filter(item => {
        let nome = normalizar(item.nome);

        // 1) contém parte das letras
        if (nome.includes(pesquisa)) return true;

        // 2) todas as letras aparecem, mesmo fora de ordem
        let ok = true;
        for (let letra of pesquisa) {
            if (!nome.includes(letra)) ok = false;
        }
        return ok;
    });

    // Nenhum item encontrado
    if (filtrados.length === 0) {
        menuContainer.innerHTML = `
            <h2 class="titli">Nosso<span>Menu</span></h2>
            <p style="color:red; text-align:center; font-size:1.2rem; margin-top:20px;">
                Nenhum item encontrado para: <strong>${pesquisa}</strong>
            </p>
        `;
        return;
    }

    renderizarMenu(filtrados);
}
