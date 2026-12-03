
// =================================
// MARSHALL GAME STORE
// Sistema de carrinho de compras
// =================================

let carrinho = [];

// Elementos principais
const header = document.querySelector("header");

// Criando botão do carrinho
const botaoCarrinho = document.createElement("button");

botaoCarrinho.id = "cart-toggle";
botaoCarrinho.innerHTML = "🛒 Carrinho (0)";

header.appendChild(botaoCarrinho);

// Criando painel do carrinho
const painel = document.createElement("div");

painel.id = "cart-panel";

painel.innerHTML = `
    <div class="cart-header">
        <h2>🛒 Meu Carrinho</h2>
        <button id="cart-close">Fechar ✕</button>
    </div>

    <div id="cart-items"></div>

    <div class="cart-total">
        Total: <span id="cart-total">R$ 0,00</span>
    </div>
`;

document.body.appendChild(painel);

// Mensagem de confirmação
const mensagem = document.createElement("div");

mensagem.id = "cart-message";

document.body.appendChild(mensagem);

// Abrir carrinho
botaoCarrinho.addEventListener("click", () => {
    painel.classList.add("open");
});

// Fechar carrinho
document.querySelector("#cart-close").addEventListener("click", () => {
    painel.classList.remove("open");
});

// Formatar valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Adicionar produto
document.querySelectorAll("article button").forEach(botao => {

    botao.addEventListener("click", () => {

        const produto = botao.closest("article");

        const nome = produto.querySelector("h3").textContent.trim();

        const precoTexto = produto.querySelector("p").textContent;

        const preco = Number(
            precoTexto
                .replace("R$", "")
                .replace(/\./g, "")
                .replace(",", ".")
                .trim()
        );

        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        atualizarCarrinho();

        mostrarMensagem(nome + " adicionado ao carrinho!");
    });

});

// Atualizar carrinho
function atualizarCarrinho() {

    const lista = document.querySelector("#cart-items");

    const contador = carrinho.reduce(
        (total, item) => total + item.quantidade, 0
    );

    botaoCarrinho.innerHTML = `🛒 Carrinho (${contador})`;

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((item, indice) => {

        total += item.preco * item.quantidade;

        const elemento = document.createElement("div");

        elemento.className = "cart-item";

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        const quantidade = document.createElement("p");
        quantidade.textContent = `Quantidade: ${item.quantidade}`;

        const preco = document.createElement("p");
        preco.textContent = formatarPreco(
            item.preco * item.quantidade
        );

        const remover = document.createElement("button");
        remover.textContent = "Remover";

        remover.addEventListener("click", () => {
            removerProduto(indice);
        });

        elemento.append(nome, quantidade, preco, remover);

        lista.appendChild(elemento);

    });

    if (carrinho.length === 0) {
        lista.textContent = "Seu carrinho está vazio!";
    }

    document.querySelector("#cart-total").textContent =
        formatarPreco(total);
}

// Remover produto
function removerProduto(indice) {

    carrinho[indice].quantidade--;

    if (carrinho[indice].quantidade <= 0) {
        carrinho.splice(indice, 1);
    }

    atualizarCarrinho();
}

// Mensagem temporária
let temporizadorMensagem;

function mostrarMensagem(texto) {

    mensagem.textContent = texto;

    mensagem.classList.add("show");

    clearTimeout(temporizadorMensagem);

    temporizadorMensagem = setTimeout(() => {
        mensagem.classList.remove("show");
    }, 2500);
}
