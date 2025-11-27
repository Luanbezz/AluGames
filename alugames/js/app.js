function alterarStatus(id) {
    // 1. Recupera o elemento do jogo clicado pelo ID (ex: game-1)
    let gameClicado = document.getElementById(`game-${id}`);

    // 2. Dentro do jogo clicado, busca a imagem e o botão
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');

    // 3. Verifica se a imagem já possui a classe de alugado
    if (imagem.classList.contains('dashboard__item__img--rented')) {
        // Se já está alugado, vamos DEVOLVER:
        
        // Remove a classe que deixa a imagem escura
        imagem.classList.remove('dashboard__item__img--rented');
        
        // Remove a classe visual do botão de devolver
        botao.classList.remove('dashboard__item__button--return');
        
        // Muda o texto do botão de volta para "Alugar"
        botao.textContent = 'Alugar';

    } else {
        // Se não está alugado, vamos ALUGAR:
        
        // Adiciona a classe que deixa a imagem escura
        imagem.classList.add('dashboard__item__img--rented');
        
        // Adiciona a classe visual do botão de devolver
        botao.classList.add('dashboard__item__button--return');
        
        // Muda o texto do botão para "Devolver"
        botao.textContent = 'Devolver';
    }
}