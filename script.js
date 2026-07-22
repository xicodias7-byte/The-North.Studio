// ==========================
// HORIZON DENTAL
// script.js
// ==========================


// ==========================
// HEADER AO FAZER SCROLL
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(255,255,255,.98)";
        header.style.padding = "16px 8%";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.12)";

    } else {

        header.style.background = "rgba(255,255,255,.92)";
        header.style.padding = "22px 8%";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});


// ==========================
// SCROLL SUAVE
// ==========================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ==========================
// ANIMAÇÃO DAS SECÇÕES
// ==========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});


// ==========================
// CONTADORES
// ==========================

const counters = document.querySelectorAll(".stats h3");

let started = false;

window.addEventListener("scroll",()=>{

    if(started) return;

    const stats = document.querySelector(".stats");

    if(!stats) return;

    const top = stats.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

        started = true;

        counters.forEach(counter=>{

            const original = counter.innerText;

            const value = parseInt(original);

            if(isNaN(value)) return;

            let count = 0;

            const speed = value / 80;

            const update = ()=>{

                count += speed;

                if(count < value){

                    if(original.includes("%")){

                        counter.innerText = Math.floor(count) + "%";

                    }else if(original.includes("+")){

                        counter.innerText = Math.floor(count) + "+";

                    }else{

                        counter.innerText = Math.floor(count);

                    }

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = original;

                }

            };

            update();

        });

    }

});


// ==========================
// BOTÃO CONSULTA
// ==========================

const btn = document.querySelector(".contact .btn");

if(btn){

btn.addEventListener("click",(e)=>{

e.preventDefault();

alert("Obrigado! O seu pedido de marcação foi recebido. Entraremos em contacto brevemente.");

});

}


// ==========================
// EFEITO NOS CARTÕES
// ==========================

const cards = document.querySelectorAll(".service-card, .doctor, .review, .result");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


// ==========================
// MENSAGEM
// ==========================

console.log("Horizon Dental carregado com sucesso 🦷");