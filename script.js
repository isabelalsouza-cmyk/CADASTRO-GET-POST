// Função que envia os dados para o servidor JSON
// POST _ CREATE
function enviarDados() {
    //Obter os valores do input
    var nome = document.getElementById('nome').value 
    var senha = document.getElementById('senha').value 
    

    //Enviar dados para o servidor
    fetch('http://localhost:3000/pessoas',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }, 
        body: JSON.stringify({nome: nome, senha: senha}) // Dados a serem enviados pra o JSON
    }).then (resposta => resposta.json()) // Converter a resposta para o Json
}
