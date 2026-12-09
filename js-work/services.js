
document.querySelectorAll(".services-sidebar a").forEach(link => {

    link.addEventListener("click", function () {

        document.querySelectorAll(".service-card").forEach(card => {
            card.classList.remove("highlighted");
        });

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            const card = target.querySelector(".service-card");

            if (card) {
                card.classList.add("highlighted");
            }

            target.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });

});
