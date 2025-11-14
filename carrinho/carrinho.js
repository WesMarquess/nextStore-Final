document.addEventListener('DOMContentLoaded', () => {
    const loginLi = document.getElementById('login-li');
    const cadastroLi = document.getElementById('cadastro-li');
    const logoutLi = document.getElementById('logout-li');
    const manutencaoLi = document.getElementById('manutencao');
    const carrinhoLi = document.getElementById('carrinho');
    const pagamento = JSON.parse(localStorage.getItem('pagamento.html')) || [];

    const usuario = localStorage.getItem('usuarioLogado');
    const nomeUsuario = localStorage.getItem('nomeUsuario');

    if (usuario === 'true') {
        loginLi.style.display = 'none';
        cadastroLi.style.display = 'none';
        logoutLi.style.display = 'inline';
        carrinhoLi.style.display = 'none';

        const nomeLi = document.createElement('li');
        nomeLi.textContent = `Bem-vindo, ${nomeUsuario}`;
        nomeLi.style.color = '#d4af37';
        nomeLi.style.fontWeight = 'bold';
        logoutLi.parentElement.insertBefore(nomeLi, logoutLi);

        const usuariosAutorizados = ['admin', 'localiza'];
        if (usuariosAutorizados.includes(nomeUsuario)) {
            manutencaoLi.style.display = 'inline';
        }
    }

    logoutLi.addEventListener('click', e => {
        e.preventDefault();
        localStorage.removeItem('usuarioLogado');
        localStorage.removeItem('nomeUsuario');
        window.location.reload();
    });

    const carrinhoContainer = document.getElementById('carrinho-itens');
    const totalPreco = document.getElementById('total-preco');
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    function atualizarCarrinho() {
        carrinhoContainer.innerHTML = '';
        let total = 0;

        carrinho.forEach(item => {
            const qtd = item.qtd || 1;
            total += item.preco * qtd;

            const itemDiv = document.createElement('div');
            itemDiv.classList.add('item-carrinho');

            itemDiv.innerHTML = `
                <img src="../${item.img}" alt="${item.nome}" class="item-img">
                <div class="item-info">
                    <p class="item-nome">${item.nome}</p>
                    <p class="item-preco">${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.preco)}</p>
                    <button class="remover-item" data-nome="${item.nome}">Remover</button>
                </div>
            `;

            carrinhoContainer.appendChild(itemDiv);
        });

        totalPreco.textContent = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total);

        const botoesRemover = document.querySelectorAll('.remover-item');
        botoesRemover.forEach(btn => {
            btn.addEventListener('click', e => {
                const nome = e.target.dataset.nome;
                const indexRemover = carrinho.findIndex(i => i.nome === nome);
                if (indexRemover > -1) {
                    carrinho.splice(indexRemover, 1);
                    localStorage.setItem('carrinho', JSON.stringify(carrinho));
                    atualizarCarrinho();
                }
            });
        });
    }

    atualizarCarrinho();

    document.getElementById('btn-pagamento').addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }
        window.location.href = '../pagamento/pagamento.html';
        carrinho = [];
        atualizarCarrinho();
    });
});
