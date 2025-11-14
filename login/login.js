function encodeObj(obj) {
    return btoa(JSON.stringify(obj));
}

function decodeObj(encoded) {
    return JSON.parse(atob(encoded));
}

const encoded = "eyJsb2dpbiI6ImxvY2FsaXphIiwic2VuaGEiOiJkZ3BwdyJ9";

function logar(event) {
    event.preventDefault();

    const loginInput = document.getElementById('login');
    const senhaInput = document.getElementById('senha');

    const login = loginInput.value.trim();
    const senha = senhaInput.value.trim();

    if (!login || !senha) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    try {
        const loca = decodeObj(encoded);
        if (login === loca.login && senha === loca.senha) {
            localStorage.setItem("usuarioLogado", "true");
            localStorage.setItem("nomeUsuario", loca.login);
            alert(`Bem-vindo(a), ${loca.login}!`);
            window.location.href = "/index.html";
            return;
        }
    } catch (err) {
        console.error("Erro ao decodificar credenciais codificadas:", err);
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => (u.nome === login || u.email === login) && u.senha === senha);

    if (user) {
        localStorage.setItem("usuarioLogado", "true");
        localStorage.setItem("nomeUsuario", user.nome);
        alert(`Bem-vindo(a), ${user.nome}!`);
        window.location.href = "/index.html";
    } else {
        alert("Usuário ou senha incorretos.");
    }
}
