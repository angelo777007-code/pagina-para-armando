
/* =====================================
   INTERACCIÓN DE LAS CARTAS
===================================== */

const cartas = document.querySelectorAll(".carta");

cartas.forEach((carta) => {

    carta.addEventListener("toggle", () => {

        // Cuando se abre una carta,
        // cerramos automáticamente la otra.

        if (carta.open) {

            cartas.forEach((otraCarta) => {

                if (otraCarta !== carta) {
                    otraCarta.open = false;
                }

            });

        }

    });

});
