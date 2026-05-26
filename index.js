
let navbarLinks = document.getElementById('navbar-links');

const clickToShow = document.getElementById('God');

clickToShow.addEventListener('click',Show);

function Show() {
    navbarLinks.style.display = 'grid';
}


const closeButton = document.getElementById('closebtn');

closeButton.addEventListener('click',clickToCloseNavbar);

function clickToCloseNavbar(){
    navbarLinks.style.display = 'none';
}