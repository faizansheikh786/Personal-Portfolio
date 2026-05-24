const cards = document.querySelectorAll(
    ".card, .project-card, .skill"
);

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});



cards.forEach((card) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease";

});



const text = "Frontend Developer | Web Designer";
let index = 0;

function typingEffect() {

    document.querySelector(".hero-text h3").innerHTML =
        text.slice(0, index);

    index++;

    if (index <= text.length) {

        setTimeout(typingEffect, 100);

    }

}

typingEffect();