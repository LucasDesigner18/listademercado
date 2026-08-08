const produtos = {

"Frutas":[

{
nome:"Mamão papaya",
unidade:"unidade"
},

{
nome:"Limão",
unidade:"unidade"
},

{
nome:"Laranja Bahia",
unidade:"unidade"
},

{
nome:"Manga",
unidade:"unidade"
},

{
nome:"Abacaxi",
unidade:"unidade"
},

{
nome:"Mexerica",
unidade:"unidade"
},

{
nome:"Kiwi gold amarelo",
unidade:"unidade"
},

{
nome:"Gengibre",
unidade:"unidade"
},

{
nome:"Coco verde",
unidade:"unidade"
},

{
nome:"Maçã da Mônica",
unidade:"unidade"
},

{
nome:"Banana prata",
unidade:"unidade"
},

],

"Ovos":[

{
nome:"Ovos orgânicos",
unidade:"unidade"
},

],

"Legumes":[

{
nome:"Batata inglesa",
unidade:"unidade"
},

{
nome:"Mandioquinha",
unidade:"unidade"
},

{
nome:"Chuchu",
unidade:"unidade"
},

{
nome:"Abobrinha",
unidade:"unidade"
},

{
nome:"Berinjela",
unidade:"unidade"
},

{
nome:"Tomate",
unidade:"unidade"
},

{
nome:"Pimentão vermelho",
unidade:"unidade"
},

{
nome:"Pimentão amarelo",
unidade:"unidade"
},

{
nome:"Cebola",
unidade:"unidade"
},

{
nome:"Alho roxo",
unidade:"unidade"
},

{
nome:"Beterraba",
unidade:"unidade"
},

{
nome:"Pepino japonês",
unidade:"unidade"
},

{
nome:"Abóbora japonesa",
unidade:"unidade"
},

{
nome:"Milho verde",
unidade:"unidade"
},

{
nome:"Cenoura",
unidade:"unidade"
},

],



"Verduras e folhas":[

{
nome:"Salsa",
unidade:"unidade"
},

{
nome:"Alho-poró grosso",
unidade:"unidade"
},

{
nome:"Alface baby roxa e verde",
unidade:"unidade"
},

{
nome:"Rúcula",
unidade:"unidade"
},

{
nome:"Alface americana",
unidade:"unidade"
},

{
nome:"Tomarinhos pequeno",
unidade:"unidade"
},

],



"Cereais":[

{
nome:"Arroz integral Broto Legal",
unidade:"pacote"
},

{
nome:"Arroz Tio João",
unidade:"pacote"
},

{
nome:"Mel",
unidade:"pacote"
},

{
nome:"Óleo de canola Lisa",
unidade:"pacote"
},

{
nome:"Azeite extra virgem",
unidade:"pacote"
},

{
nome:"Açucar",
unidade:"pacote"
},

{
nome:"Nescau",
unidade:"pacote"
},

{
nome:"Folhas de louro",
unidade:"pacote"
},

],



"Carnes":[

{
nome:"Filé mignon a vácuo",
unidade:"unidade"
},

{
nome:"Peito de frango Korin",
unidade:"unidade"
},

],



"Geladeira / Laticínios":[

{
nome:"Queijo minas frescal",
unidade:"unidade"
},

{
nome:"Manteiga sem sal",
unidade:"unidade"
},

{
nome:"Manteiga com sal",
unidade:"unidade"
},

{
nome:"Creme de leite fresco",
unidade:"unidade"
},

{
nome:"Cottage",
unidade:"unidade"
},

{
nome:"Iogurte whey natural",
unidade:"unidade"
},

{
nome:"Iogurte whey morango",
unidade:"unidade"
},

],

"Bebidas":[

{
nome:"Coca-Cola Zero lata (pacote 12 unidades)",
unidade:"unidade"
},

{
nome:"Água com gás 500 ml (São Lourenço ou Prata)",
unidade:"unidade"
},

],

"Materiais de limpeza":[

{
nome:"Sapólio cremoso",
unidade:"unidade"
},

{
nome:"Desinfetante Coala Eucalipto",
unidade:"unidade"
},

{
nome:"Detergente",
unidade:"unidade"
},

{
nome:"Papel-toalha",
unidade:"unidade"
},

{
nome:"Sapólio cremoso limpa inox",
unidade:"unidade"
},

{
nome:"Esponja Scotch-Brite",
unidade:"unidade"
},

{
nome:"Sif Cozinha Desengordurante",
unidade:"unidade"
},

{
nome:"Sabão em pó Omo",
unidade:"unidade"
},

{
nome:"Sacos de lixo 100 litros",
unidade:"unidade"
},

{
nome:"Sacos para freezer",
unidade:"unidade"
},

{
nome:"Bicarbonato de sódio",
unidade:"unidade"
},

],



"Cafeteria / Bebidas / Complementos":[

{
nome:"Filtro de café Melitta",
unidade:"unidade"
},

{
nome:"Café para funcionários",
unidade:"unidade"
},

{
nome:"Mostarda Dijon",
unidade:"unidade"
},

],

"Embutidos e frios":[

{
nome:"Presunto Perdigão",
unidade:"unidade"
},

{
nome:"Bacon",
unidade:"unidade"
},

{
nome:"Linguiça calabresa Sadia",
unidade:"unidade"
},

{
nome:"Queijo parmesão",
unidade:"unidade"
},

{
nome:"Linguiça toscana Sadia",
unidade:"unidade"
},

],

};

// ========== LOCAL STORAGE ==========
const STORAGE_KEY = 'listaSupermercadoPersonalizados';

// Carregar itens personalizados do localStorage
function carregarItensPersonalizados() {
    try {
        const dados = localStorage.getItem(STORAGE_KEY);
        if (dados) {
            return JSON.parse(dados);
        }
    } catch (e) {
        console.error('Erro ao carregar dados:', e);
    }
    return {};
}

// Salvar itens personalizados no localStorage
function salvarItensPersonalizados() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(itensPersonalizados));
    } catch (e) {
        console.error('Erro ao salvar dados:', e);
    }
}

// Inicializar itensPersonalizados com dados do localStorage
let itensPersonalizados = carregarItensPersonalizados();

// ========== FIM LOCAL STORAGE ==========

const area = document.querySelector("#produtos");

// Preencher select de categorias
function preencherSelectCategorias() {
    const select = document.getElementById("novoItemCategoria");
    if (!select) return;
    
    // Limpar opções existentes (mantendo a primeira)
    while (select.options.length > 1) {
        select.remove(1);
    }
    
    // Adicionar categorias existentes
    for(let categoria in produtos) {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        select.appendChild(option);
    }
    
    // Adicionar categorias personalizadas
    for(let categoria in itensPersonalizados) {
        // Verificar se já existe
        let existe = false;
        for(let i = 0; i < select.options.length; i++) {
            if(select.options[i].value === categoria) {
                existe = true;
                break;
            }
        }
        if(!existe) {
            const option = document.createElement("option");
            option.value = categoria;
            option.textContent = categoria + " ⭐";
            select.appendChild(option);
        }
    }
}

// Renderizar produtos
function renderizarProdutos() {
    area.innerHTML = "";
    
    // Combinar produtos base com personalizados
    const todosProdutos = {...produtos};
    
    // Adicionar produtos personalizados por categoria
    for(let categoria in itensPersonalizados) {
        if(!todosProdutos[categoria]) {
            todosProdutos[categoria] = [];
        }
        // Adicionar itens personalizados (evitar duplicatas)
        itensPersonalizados[categoria].forEach(item => {
            const existe = todosProdutos[categoria].some(p => p.nome === item.nome && p.unidade === item.unidade);
            if(!existe) {
                todosProdutos[categoria].push(item);
            }
        });
    }
    
    for(let categoria in todosProdutos) {
        let bloco = document.createElement("div");
        bloco.className = "categoria";
        bloco.innerHTML = `<h2>${categoria}</h2>`;
        
        todosProdutos[categoria].forEach(produto => {
            // Verificar se é personalizado
            const isPersonalizado = itensPersonalizados[categoria] && 
                itensPersonalizados[categoria].some(p => p.nome === produto.nome);
            
            const divProduto = document.createElement("div");
            divProduto.className = "produto" + (isPersonalizado ? " personalizado" : "");
            
            divProduto.innerHTML = `
                <input 
                    type="checkbox"
                    class="item"
                    data-categoria="${categoria}"
                    data-produto="${produto.nome}"
                >
                <input 
                    class="quantidade"
                    type="number"
                    min="1"
                    value="1"
                >
                <label>
                    ${produto.nome}
                </label>
            `;
            
            // Se for personalizado, adicionar botão remover
            if(isPersonalizado) {
                const btnRemover = document.createElement("button");
                btnRemover.className = "btn-remover";
                btnRemover.textContent = "✕";
                btnRemover.title = "Remover item personalizado";
                btnRemover.onclick = function(e) {
                    e.stopPropagation();
                    removerItemPersonalizado(categoria, produto.nome);
                };
                divProduto.appendChild(btnRemover);
            }
            
            bloco.appendChild(divProduto);
        });
        
        area.appendChild(bloco);
    }
    
    // Atualizar select de categorias
    preencherSelectCategorias();
}

// Função para adicionar item personalizado
function adicionarItemPersonalizado() {
    const nomeInput = document.getElementById("novoItemNome");
    const qtdInput = document.getElementById("novoItemQuantidade");
    const categoriaSelect = document.getElementById("novoItemCategoria");
    
    const nome = nomeInput.value.trim();
    const categoria = categoriaSelect.value.trim();
    const quantidade = parseInt(qtdInput.value) || 1;
    
    if(!nome) {
        alert("Por favor, digite o nome do produto.");
        return;
    }
    
    // Determinar categoria (se vazio, criar nova)
    let categoriaFinal = categoria;
    if(!categoriaFinal) {
        categoriaFinal = prompt("Digite o nome da nova categoria:", "Outros");
        if(!categoriaFinal) return;
        categoriaFinal = categoriaFinal.trim();
        if(!categoriaFinal) return;
    }
    
    // Verificar se produto já existe na lista padrão
    if(produtos[categoriaFinal]) {
        const existePadrao = produtos[categoriaFinal].some(p => p.nome === nome);
        if(existePadrao) {
            alert(`O produto "${nome}" já existe na categoria "${categoriaFinal}".`);
            return;
        }
    }
    
    // Verificar se produto já existe nos personalizados
    if(itensPersonalizados[categoriaFinal]) {
        const existePersonalizado = itensPersonalizados[categoriaFinal].some(p => p.nome === nome);
        if(existePersonalizado) {
            alert(`O produto "${nome}" já foi adicionado na categoria "${categoriaFinal}".`);
            return;
        }
    }
    
    // Adicionar item personalizado
    if(!itensPersonalizados[categoriaFinal]) {
        itensPersonalizados[categoriaFinal] = [];
    }
    
    itensPersonalizados[categoriaFinal].push({
        nome: nome,
        unidade: quantidade > 1 ? "unidades" : "unidade"
    });
    
    // Salvar no localStorage
    salvarItensPersonalizados();
    
    // Limpar campos
    nomeInput.value = "";
    qtdInput.value = "1";
    categoriaSelect.value = "";
    
    // Re-renderizar
    renderizarProdutos();
    
    // Dar feedback
    alert(`✅ Item "${nome}" adicionado à categoria "${categoriaFinal}"!`);
}

// Função para remover item personalizado
function removerItemPersonalizado(categoria, nome) {
    if(confirm(`Deseja remover o item "${nome}" da lista personalizada?`)) {
        if(itensPersonalizados[categoria]) {
            itensPersonalizados[categoria] = itensPersonalizados[categoria]
                .filter(item => item.nome !== nome);
            
            // Se categoria ficar vazia, remover
            if(itensPersonalizados[categoria].length === 0) {
                delete itensPersonalizados[categoria];
            }
            
            // Salvar no localStorage
            salvarItensPersonalizados();
            
            renderizarProdutos();
        }
    }
}

// Função para limpar todos os itens selecionados e personalizados
function limparTodos() {
    if(confirm("Deseja limpar todos os itens selecionados e personalizados?")) {
        // Limpar checkboxes
        document.querySelectorAll(".item:checked").forEach(item => {
            item.checked = false;
        });
        
        // Limpar itens personalizados
        itensPersonalizados = {};
        
        // Salvar no localStorage (limpar)
        salvarItensPersonalizados();
        
        // Re-renderizar
        renderizarProdutos();
        
        // Limpar textarea
        document.querySelector("#listaFinal").value = "";
        
        alert("✅ Tudo limpo!");
    }
}

// Função para limpar apenas a seleção (mantém personalizados)
function limparSelecao() {
    document.querySelectorAll(".item:checked").forEach(item => {
        item.checked = false;
    });
    document.querySelector("#listaFinal").value = "";
    alert("✅ Seleção limpa! Itens personalizados mantidos.");
}

function gerarLista() {
    let selecionados = document.querySelectorAll(".item:checked");
    let lista = {};
    
    selecionados.forEach(item => {
        let categoria = item.dataset.categoria;
        let produto = item.dataset.produto;
        let quantidade = item.parentElement.querySelector(".quantidade").value;
        
        if(!lista[categoria]) {
            lista[categoria] = [];
        }
        
        lista[categoria].push({
            nome: produto,
            quantidade: quantidade
        });
    });
    
    if(Object.keys(lista).length === 0) {
        document.querySelector("#listaFinal").value = "⚠️ Nenhum item selecionado.";
        return;
    }
    
    let texto = "🛒 Lista de compras:\n\n";
    
    for(let categoria in lista) {
        texto += `${categoria}:\n`;
        lista[categoria].forEach(item => {
            texto += `- ${item.quantidade}x ${item.nome}\n`;
        });
        texto += "\n";
    }
    
    document.querySelector("#listaFinal").value = texto;
}

function copiarLista() {
    let texto = document.querySelector("#listaFinal");
    texto.select();
    
    try {
        navigator.clipboard.writeText(texto.value);
        alert("✅ Lista copiada para a área de transferência!");
    } catch(err) {
        // Fallback para navegadores mais antigos
        document.execCommand("copy");
        alert("✅ Lista copiada!");
    }
}

function enviarWhatsApp() {
    let mensagem = document.querySelector("#listaFinal").value;
    
    if(!mensagem || mensagem === "⚠️ Nenhum item selecionado.") {
        alert("⚠️ Por favor, selecione alguns itens primeiro.");
        return;
    }
    
    let url = "https://wa.me/?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank");
}

// Inicializar
renderizarProdutos();

// Adicionar evento Enter nos campos de adicionar item
document.addEventListener("DOMContentLoaded", function() {
    const nomeInput = document.getElementById("novoItemNome");
    if(nomeInput) {
        nomeInput.addEventListener("keypress", function(e) {
            if(e.key === "Enter") {
                adicionarItemPersonalizado();
            }
        });
    }
    
    const qtdInput = document.getElementById("novoItemQuantidade");
    if(qtdInput) {
        qtdInput.addEventListener("keypress", function(e) {
            if(e.key === "Enter") {
                adicionarItemPersonalizado();
            }
        });
    }
});