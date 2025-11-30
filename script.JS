document.addEventListener('DOMContentLoaded', function() {
    const tulips = document.querySelector('.tulips');
    const phrase = document.querySelector('.phrase');

    setTimeout(function() {
        tulips.classList.remove('hidden');
        tulips.classList.add('visible');
        setTimeout(function() {
            phrase.classList.remove('hidden');
            phrase.classList.add('visible');
        }); // Mostrar la frase 1 segundo después de los tulipanes
    }); // 5 segundos
});