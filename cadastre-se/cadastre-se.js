// cadastre-se.js
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();
        const nome = document.getElementById("nome").value.trim();
        const pais = document.getElementById("pais").value;

        if (!email || !senha || !nome || !pais) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        if (senha.length < 5) {
            alert("A senha deve conter pelo menos 5 caracteres.");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Admin já existe (garantido por init.js)

        const existe = users.find(user => user.email === email);
        if (existe) {
            alert("Este email já está cadastrado.");
            return;
        }

        users.push({ email, senha, nome, pais });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Cadastro realizado com sucesso!");
        form.reset();
        window.location.href = "/login/login.html";
    });
});
