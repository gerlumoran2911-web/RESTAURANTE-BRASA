
const filtros = document.querySelectorAll(".filtro");
const platos = document.querySelectorAll(".plato");

filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

        const categoria = filtro.dataset.categoria;

        filtros.forEach(boton => {
            boton.classList.remove("activo");
        });

        filtro.classList.add("activo");

        platos.forEach(plato => {

            if (
                categoria === "todos" ||
                plato.dataset.categoria === categoria
            ) {
                plato.classList.remove("oculto");
            } else {
                plato.classList.add("oculto");
            }

        });

    });

});

const formulario = document.querySelector(".formulario");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    alert("¡Gracias por elegir BRASA! Tu solicitud fue recibida.");

    formulario.reset();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("activo");

});
const enlaces = document.querySelectorAll(".nav-links a");

enlaces.forEach(enlace => {
    enlace.addEventListener("click", () => {
        navLinks.classList.remove("activo");
    });
});

const elementos = document.querySelectorAll(
    ".plato, .nosotros, .reservas"
);

elementos.forEach(elemento => {
    elemento.classList.add("revelar");
});

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});
const botonArriba = document.querySelector("#volverArriba");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        botonArriba.classList.add("visible");
    } else {
        botonArriba.classList.remove("visible");
    }

});

botonArriba.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});