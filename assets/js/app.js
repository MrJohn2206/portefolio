// On va selectionner nos element
const sections = document.querySelectorAll('section');
const linksNav = document.querySelectorAll('.navigation a');
const header = document.querySelector('header');
const btnHome = document.querySelector('.btn-home');
const menuIcon = document.querySelector('#menu-burger');
const nav = document.querySelector('.navigation');

// On va realiser une fonction flecher pour que quand on click sur l'icon 3 bas pour afficher le un petit croix
const burgerActive = () => {
    menuIcon.classList.toggle('bx-x');
    nav.classList.toggle('active');
}

const scrollActive = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

// on va faire une condition pour que quand on scroll ca affiche le menu active
        if (top >= offset && top < offset + height){
            linksNav.forEach(links => {
                links.classList.remove('active');
                // on va faire une condition pour que quand on scroll ca affiche le menu active
                document.querySelector('.navigation a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', {origin: 'top'});
ScrollReveal().reveal('.home-img, .service-container, .portfolio-box, .contact form', {origin: 'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img', {origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', {origin: 'right'});

const typed = new Typed('.multiple',{
    strings: ["Developpeur Fulstack Web et Mobile en JAVA", "Administrateur Systeme Et Reseau", 
    "Analyste de Donnee" , "Write Hacker"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
})

// on va donnee un evenement pour que lorsqu'on clic pour ca afficher
menuIcon.addEventListener('click', burgerActive);
// on va donner un evenement pour que quand on scroll ca affiche le menu
window.addEventListener('scroll', scrollActive);