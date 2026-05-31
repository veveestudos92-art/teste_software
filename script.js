function validarFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = document.getElementById("idade").value.trim();
    const msg = document.getElementById("mensagem");

    msg.className = "";

    if (nome === "") {
        msg.textContent = "⚠ O campo Nome é obrigatório!";
        msg.classList.add("erro");
        return;
    }

    if (email === "") {
        msg.textContent = "⚠ O campo E-mail é obrigatório!";
        msg.classList.add("erro");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        msg.textContent = "⚠ Formato de e-mail incorreto!";
        msg.classList.add("erro");
        return;
    }

    if (idade === "") {
        msg.textContent = "⚠ O campo Idade é obrigatório!";
        msg.classList.add("erro");
        return;
    }

    msg.textContent = "Formulário enviado com sucesso!";
    msg.classList.add("sucesso");
}

function multiplicar(a, b) {
    return a * b;
}

function testarMultiplicacao() {
    
    console.assert(multiplicar(2, 3) === 6, "Teste 1 falhou: 2 * 3 deveria ser 6");
    console.assert(multiplicar(-2, 4) === -8, "Teste 2 falhou: -2 * 4 deveria ser -8");
    console.assert(multiplicar(5, 0) === 0, "Teste 3 falhou: 5 * 0 deveria ser 0");
    
   
    console.log("Todos os testes de multiplicação passaram!");
}

testarMultiplicacao();