document.addEventListener("DOMContentLoaded", function () {
    const tabela = document.getElementById("tabela-beats");
    const formNovoBeat = document.getElementById("form-novo-beat");

    let beats = JSON.parse(localStorage.getItem("beats")) || [
        { nome: "Rockstar Girl", genero: "Trap/R&B", bpm: "127 BPM / C#m", preco: "350", img: "Imagens/rockstar_girl.jpg", arquivo: "beats/rockstar_girl.mp3" },
        { nome: "Timeless", genero: "R&B", bpm: "120 BPM / Bm", preco: "350", img: "Imagens/timeless.jpg", arquivo: "beats/timeless.mp3" },
        { nome: "Don't play with me", genero: "Trap", bpm: "127 BPM / Em", preco: "250", img: "Imagens/dont_play_with_me.jpg", arquivo: "beats/dont_play_with_me.wav" }
    ];

    function renderizarTabela() {
        tabela.innerHTML = "";
        beats.forEach((beat, index) => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td><input type="text" value="${beat.genero}" onchange="atualizarBeat(${index}, 'genero', this.value)"></td>
                <td><input type="text" value="${beat.nome}" onchange="atualizarBeat(${index}, 'nome', this.value)"></td>
                <td><input type="text" value="${beat.bpm}" onchange="atualizarBeat(${index}, 'bpm', this.value)"></td>
                <td><input type="text" value="${beat.preco}" onchange="atualizarBeat(${index}, 'preco', this.value)"></td>
                <td>
                    <div class="local-container">
                        <div class="botao-grupo">
                            <label class="alterar">Trocar Imagem
                                <input type="file" accept="image/*" onchange="alterarImagem(event, ${index})">
                            </label>
                            <div class="tabela-input-url">
                                <input type="text" placeholder="ou URL da imagem" onchange="alterarImagemURL(this.value, ${index})">
                                <button class="alterar-url" onclick="alterarImagemURL(this.previousElementSibling.value, ${index})">OK</button>
                            </div>
                        </div>

                        <div class="botao-grupo">
                            <label class="alterar">Trocar Beat
                                <input type="file" accept="audio/*" onchange="alterarAudio(event, ${index})">
                            </label>
                            <div class="tabela-input-url">
                                <input type="text" placeholder="ou URL do áudio" onchange="alterarAudioURL(this.value, ${index})">
                                <button class="alterar-url" onclick="alterarAudioURL(this.previousElementSibling.value, ${index})">OK</button>
                            </div>
                        </div>

                        <button class="remover" onclick="removerBeat(${index})">Remover</button>
                    </div>
                </td>
            `;
            tabela.appendChild(tr);
        });

        localStorage.setItem("beats", JSON.stringify(beats));
    }

    window.atualizarBeat = function(index, campo, valor) {
        beats[index][campo] = valor;
        localStorage.setItem("beats", JSON.stringify(beats));
    };

    window.alterarImagem = function(event, index) {
        const file = event.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onload = e => {
                beats[index].img = e.target.result;
                localStorage.setItem("beats", JSON.stringify(beats));
            };
            reader.readAsDataURL(file);
        }
    };

    window.alterarImagemURL = function(url, index){
        if(url) {
            beats[index].img = url;
            localStorage.setItem("beats", JSON.stringify(beats));
        }
    };

    window.alterarAudio = function(event, index) {
        const file = event.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onload = e => {
                beats[index].arquivo = e.target.result;
                localStorage.setItem("beats", JSON.stringify(beats));
            };
            reader.readAsDataURL(file);
        }
    };

    window.alterarAudioURL = function(url, index){
        if(url){
            beats[index].arquivo = url;
            localStorage.setItem("beats", JSON.stringify(beats));
        }
    };

    window.removerBeat = function(index){
        beats.splice(index, 1);
        renderizarTabela();
    };

    formNovoBeat.addEventListener("submit", function(e){
        e.preventDefault();

        const nome = document.getElementById("novo-nome").value;
        const genero = document.getElementById("novo-genero").value;
        const bpm = document.getElementById("novo-bpm").value;
        const preco = document.getElementById("novo-preco").value;
        const imgFile = document.getElementById("novo-img").files[0];
        const audioFile = document.getElementById("novo-audio").files[0];
        const imgURL = document.getElementById("novo-img-url").value;
        const audioURL = document.getElementById("novo-audio-url").value;

        const novoBeat = { nome, genero, bpm, preco, img: '', arquivo: '' };

        if(imgFile){
            const readerImg = new FileReader();
            readerImg.onload = e => {
                novoBeat.img = e.target.result;
                salvarAudioOuURL();
            };
            readerImg.readAsDataURL(imgFile);
        } else if(imgURL){
            novoBeat.img = imgURL;
            salvarAudioOuURL();
        }

        function salvarAudioOuURL(){
            if(audioFile){
                const readerAudio = new FileReader();
                readerAudio.onload = e => {
                    novoBeat.arquivo = e.target.result;
                    beats.push(novoBeat);
                    renderizarTabela();
                    formNovoBeat.reset();
                };
                readerAudio.readAsDataURL(audioFile);
            } else if(audioURL){
                novoBeat.arquivo = audioURL;
                beats.push(novoBeat);
                renderizarTabela();
                formNovoBeat.reset();
            }
        }

        if(!imgFile && !imgURL){
            alert("Insira uma imagem (arquivo ou URL)!");
        } else if(!audioFile && !audioURL){
            alert("Insira um áudio (arquivo ou URL)!");
        }
    });

    renderizarTabela();
});
