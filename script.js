document.addEventListener('DOMContentLoaded', () => {
    carregarConteudo();
    configurarMenuHamburguer();
});

// Carrega e exibe todo o conteúdo inicial da página a partir de dados.json
async function carregarConteudo() {
    try {
        const response = await fetch('dados.json');
        const dados = await response.json();
        exibirBandas(dados.bandas);
        exibirNoticias(dados.noticias);
    } catch (error) {
        console.error('Erro ao carregar o conteúdo da página:', error);
    }
}

// Exibe os cards das bandas na página
function exibirBandas(bandas) {
    const container = document.getElementById('card-container');
    container.innerHTML = ''; // Limpa o container antes de adicionar novos cards
    if (bandas.length == 0) {
        container.innerHTML = '<p>Nenhuma banda encontrada.</p>';
        return;
    }

    bandas.forEach(banda => {
        const card = `
            <div class="card">
                <img src="${banda.imagem_url}" alt="Foto de ${banda.nome}">
                <div class="card-content">
                    <h3>${banda.nome}</h3>
                    <p>${banda.descricao}</p>
                    <a href="${banda.link_oficial}" target="_blank" class="card-link">Saiba Mais</a>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Inicia a busca por bandas conforme o texto digitado
async function iniciarBusca() {
    const termoBusca = document.getElementById('search-input').value.toLowerCase();
    try {
        const response = await fetch('dados.json');
        const dados = await response.json();
        const bandasFiltradas = dados.bandas.filter(banda => 
            banda.nome.toLowerCase().includes(termoBusca)
        );
        exibirBandas(bandasFiltradas);
    } catch (error) {
        console.error('Erro ao buscar ou filtrar dados das bandas:', error);
    }
}

// Exibe as notícias na seção correspondente
function exibirNoticias(noticias) {
    const container = document.querySelector('.news-container');
    container.innerHTML = ''; // Limpa o container
    noticias.forEach(noticia => {
        const item = `
            <article class="news-item">
                <h3>${noticia.titulo}</h3>
                <p>${noticia.conteudo}</p>
            </article>
        `;
        container.innerHTML += item;
    });
}

// Configura o menu hamburguer para abrir/fechar em telas menores
function configurarMenuHamburguer() {
    const menuHamburger = document.querySelector('.menu-hamburger');
    const navLinks = document.getElementById('nav-links');
    menuHamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um item
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}
