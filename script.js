//Obter o botão pelo ID
const botaoEnviar = document.getElementById('botao-enviar');

botaoEnviar.addEventListener('click', function() {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Condição para verificar se os campos não estão vazios
    if(nome && email && mensagem) {
        // Exibindo uma mensagem de alerta no navegador
        alert(`Obrigado pelo seu contato, ${nome}! Sua Mensagem foi enviada.`);

         // Exibindo os dados no console do navegador
         console.log("Nome: ", nome);
         console.log("Email: ", email);
         console.log("Mensagem: ", mensagem);

         // Limpando os campos do formulário após o envio
         document.getElementById('nome').value = '';
         document.getElementById('email').value = '';
         document.getElementById('mensagem').value = '';

    } else {
        // Alerta para o usuário preencher todos os campos
        alert("Por favor, preencha todos os campos do formulário.")
    }
})