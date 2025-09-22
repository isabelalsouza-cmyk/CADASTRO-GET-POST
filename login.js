// Função que é chamada quando o botão de login é clicado
function fazerLogin() {
    //Obter os valores do input
    var nome = document.getElementById('nome').value 
    var senha = document.getElementById('senha').value 

    // Fazer uma resquisição GET- READ e busca a pessoa
    fetch ('http://localhost:3000/pessoas').then(resposta => resposta.json())
    .then(data => {
    //Busca a pessoa cujo usuario e senha estejam com os valores digitados
    //Esse seria um parametro FIND
    var pessoa = data.find(pessoas => pessoas.nome === nome && pessoas.senha === senha)
    if(pessoa) {
        window.location.href = "./bemvindo.html"
        // Caso contrario exibir um alerta com erro de uduario e senha
    } else {
        alert("Usuário/Nome incorretos! Tente novamente!")
    }
})

}