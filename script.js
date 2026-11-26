// Vetor (array) com a senha secreta de 3 digitos (voce pode alterar os numeros se quiser)
const senhaSecreta = [4, 7, 2];

function executarAcao(acao) {
    // Captura os elementos do HTML
    const mensagem = document.getElementById("mensagem");
    const inputs = [
        document.getElementById("num0"),
        document.getElementById("num1"),
        document.getElementById("num2")
    ];

    switch (acao) {
        case 'jogar':
            // Verifica se algum campo ficou vazio
            if (inputs[0].value === "" || inputs[1].value === "" || inputs[2].value === "") {
                mensagem.innerText = "⚠️ Preencha todos os 3 digitos antes de tentar!";
                mensagem.style.color = "orange";
                return;
            }

            // Cria um vetor com a tentativa do usuario convertida para numero
            const tentativa = [
                Number(inputs[0].value),
                Number(inputs[1].value),
                Number(inputs[2].value)
            ];

            let acertos = 0;

            // Laco de repeticao para comparar o vetor tentativa com o vetor senhaSecreta
            for (let i = 0; i < 3; i++) {
                if (tentativa[i] === senhaSecreta[i]) {
                    acertos++;
                }
            }

            // Verifica o resultado
            if (acertos === 3) {
                mensagem.innerText = "🔓 PARABENS! Voce abriu o cofre secreto!";
                mensagem.style.color = "green";
            } else {
                mensagem.innerText = `❌ Senha incorreta! Voce acertou ${acertos} de 3 digitos na posicao certa.`;
                mensagem.style.color = "red";
            }
            break;

        case 'dica':
            // Calcula a soma dos numeros do vetor para dar como dica
            const soma = senhaSecreta[0] + senhaSecreta[1] + senhaSecreta[2];
            mensagem.innerText = `💡 Dica: A soma dos 3 digitos e igual a ${soma}, e o primeiro numero e maior que 5.`;
            mensagem.style.color = "#0056b3";
            break;

        case 'limpar':
            // Limpa os campos e reseta o visor
            for (let i = 0; i < 3; i++) {
                inputs[i].value = "";
            }
            mensagem.innerText = "Aguardando tentativa...";
            mensagem.style.color = "black";
            inputs[0].focus(); // Coloca o cursor de volta no primeiro quadrado
            break;

        default:
            mensagem.innerText = "Acao invalida.";
    }
}