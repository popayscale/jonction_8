document.addEventListener('DOMContentLoaded', () => {
    const helpTitle = document.getElementById('help-title');
    const helpText = document.getElementById('help-text');
    const menuLinks = document.querySelectorAll('.menu-link');
    const cursor = document.getElementById('menu-cursor');

    // Sauvegarde dynamique des textes présents au chargement de la page
    const defaultTitle = helpTitle.innerText;
    const defaultText = helpText.innerText;

    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const title = link.getAttribute('data-title');
            const help = link.getAttribute('data-help');
            
            helpTitle.innerText = title;
            helpText.innerText = help;

            cursor.style.display = 'block';
            const linkRect = link.getBoundingClientRect();
            const containerRect = document.querySelector('.main-container').getBoundingClientRect();

            // Calcul de position
            const topPos = (linkRect.top - containerRect.top) + (linkRect.height / 2) - 20;
            const leftPos = (linkRect.left - containerRect.left) - 45; 

            cursor.style.top = `${topPos}px`;
            cursor.style.left = `${leftPos}px`;
        });

        link.addEventListener('mouseleave', () => {
            helpTitle.innerText = defaultTitle;
            helpText.innerText = defaultText;
            cursor.style.display = 'none';
        });
    });
});