function comprar(){
    //coletar informações: tipo de ingresso e quantidade.
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);
    //acessar item correspondente
    if (tipoIngresso == 'pista'){
        let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent);
        quantidadePista = quantidadePista - quantidade;
        if (quantidadePista >= 0){
            document.getElementById('qtd-pista').textContent = quantidadePista;
        } else {
            alert('Quantidade indisponível')
        }
        limparQuantidade()

    } else if (tipoIngresso == 'superior'){
        let quantidadeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
        quantidadeSuperior = quantidadeSuperior - quantidade;
        if(quantidadeSuperior >= 0){
            document.getElementById('qtd-superior').textContent = quantidadeSuperior;
        } else{
            alert('Quantidade indisponível')
        }
        limparQuantidade()
    } else if (tipoIngresso == 'inferior'){
        let quantidadeInferior = parseInt(document.getElementById('qtd-inferior').textContent);
        quantidadeInferior = quantidadeInferior - quantidade;
        if(quantidadeInferior >= 0){
            document.getElementById('qtd-inferior').textContent = quantidadeInferior;
        } else{
            alert('Quantidade indisponível')
        }
        limparQuantidade()
    }
}

function limparQuantidade(){
    document.getElementById('qtd').value = '';
}