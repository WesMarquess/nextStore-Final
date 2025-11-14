document.addEventListener('DOMContentLoaded', () => {
    const loginLi = document.getElementById('login-li');
    const cadastroLi = document.getElementById('cadastro-li');
    const logoutLi = document.getElementById('logout-li');
    const manutencaoLi = document.getElementById('manutencao');
    const carrinhoLi = document.getElementById('carrinho');

    const usuario = localStorage.getItem('usuarioLogado');
    const nomeUsuario = localStorage.getItem('nomeUsuario');

    if (usuario === 'true') {
        loginLi.style.display = 'none';
        cadastroLi.style.display = 'none';
        logoutLi.style.display = 'inline';
        carrinhoLi.style.display = 'inline';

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

    document.getElementById('logout-link').addEventListener('click', e => {
        localStorage.removeItem('usuarioLogado');
        localStorage.removeItem('nomeUsuario');
        window.location.reload();
        e.preventDefault();

    });
    const bannerImg = document.querySelector('.banner img');
    const bannerURL = localStorage.getItem('bannerURL');
    if (bannerURL) bannerImg.src = bannerURL;

    // BEATS MAIS VENDIDOS
    const beatsContainer = document.getElementById('beats-container');
    const beats = JSON.parse(localStorage.getItem('beats')) || [
        {
            nome: "Rockstar Girl",
            genero: "Trap/R&B",
            bpm: "127 BPM / C#m",
            preco: 350,
            img: "Imagens/rockstar_girl.jpg",
            arquivo: "beats/rockstar_girl.mp3"
        },
        {
            nome: "Timeless",
            genero: "R&B",
            bpm: "120 BPM / Bm",
            preco: 350,
            img: "Imagens/timeless.jpg",
            arquivo: "beats/timeless.mp3"
        },
        {
            nome: "Don't play with me",
            genero: "Trap",
            bpm: "127 BPM / Em",
            preco: 250,
            img: "Imagens/dont_play_with_me.jpg",
            arquivo: "beats/dont_play_with_me.wav"
        },
    ];

    // BEATS RECENTES
    const beatsRecentesContainer = document.getElementById('beats-recentes');
    const beatsRecentes = JSON.parse(localStorage.getItem('beatsRecentes2')) || [
        {
            nome: "Ignorante",
            genero: "Trap",
            bpm: "115 BPM / F#m",
            preco: 250,
            img: "Imagens/ignorante jpeg.jpg",
            arquivo: "beats/ignorante.mp3"
        },
        {
            nome: "Good Luck baby",
            genero: "Trap",
            bpm: "117 BPM / D#m",
            preco: 350,
            img: "Imagens/good luck jpeg.jpg",
            arquivo: "beats/good luck baby.mp3"
        },
        {
            nome: "Drink Juice",
            genero: "Trap",
            bpm: "140 / Gm",
            preco: 250,
            img: "Imagens/drink juice jpeg.jpg",
            arquivo: "beats/drink juice.mp3"
        },
    ];

    function renderBeats(listaBeats, container) {
        container.innerHTML = '';
        const audios = [];

        listaBeats.forEach(b => {
            const card = document.createElement('div');
            card.classList.add('card');

            const audio = document.createElement('audio');
            audio.src = b.arquivo;
            audio.preload = 'auto';
            audios.push(audio);

            const precoFormatado = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(b.preco);

            card.innerHTML = `
                <img src="${b.img}" alt="Capa do beat">
                <div class="card-overlay">
                    <button class="botao-play">Play</button>
                    <button class="botao-pause">Pause</button>
                </div>
                <p class="nome">${b.nome}</p>
                <p>${b.genero}</p>
                <p>${b.bpm}</p>
                <p class="preco">${precoFormatado}</p>
                <button class="botao-carrinho">Adicionar ao Carrinho</button>
            `;

            card.appendChild(audio);
            container.appendChild(card);

            const playBtn = card.querySelector('.botao-play');
            const pauseBtn = card.querySelector('.botao-pause');
            const btnCarrinho = card.querySelector('.botao-carrinho');

            playBtn.addEventListener('click', e => {
                e.stopPropagation();
                audios.forEach(a => { if (a !== audio) a.pause(); });
                audio.play();
            });

            pauseBtn.addEventListener('click', e => {
                e.stopPropagation();
                audio.pause();
            });

            btnCarrinho.addEventListener('click', e => {
                e.stopPropagation();
                addToCart(e);
            });
        });
    }

    function addToCart(e) {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const itemExiste = carrinho.some(prod => prod.nome === b.nome);

        if (!itemExiste) {
            carrinho.push(e);
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            document.getElementById('carrinho').style.display = 'inline';
            alert(`O beat "${b.nome}" foi adicionado ao carrinho!`);
        } else {
            alert(`O beat "${b.nome}" já está no carrinho!`);
        }
    }

    renderBeats(beats, beatsContainer);
    renderBeats(beatsRecentes, beatsRecentesContainer);
});
