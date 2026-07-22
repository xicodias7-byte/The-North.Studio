// ==============================
// BELLA NAPOLI
// script.js
// ==============================

// Animações ao fazer scroll

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

entries.forEach((entry) => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

sections.forEach((section) => {

section.classList.add("hidden");

observer.observe(section);

});

// Navbar dinâmica

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if(window.scrollY > 80){

header.style.background = "rgba(18,18,18,.96)";
header.style.padding = "16px 8%";
header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

}else{

header.style.background = "rgba(18,18,18,.88)";
header.style.padding = "20px 8%";
header.style.boxShadow = "none";

}

});

// Scroll suave do menu

document.querySelectorAll("nav a").forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});

// Formulário de reserva (demo)

const form = document.querySelector(".reservation-form");

if(form){

form.addEventListener("submit", (e) => {

e.preventDefault();

alert("Reserva enviada com sucesso! Entraremos em contacto em breve.");

form.reset();

});

}

console.log("Bella Napoli carregado com sucesso 🍕");
