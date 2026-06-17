const btnMenu = document.getElementById('btn-menu');
const navLista = document.getElementById('nav-lista');

btnMenu.addEventListener('click', () => {
    // Adiciona ou remove a classe 'ativo' que mostra o menu no mobile
    navLista.classList.toggle('ativo');
});