document.addEventListener("DOMContentLoaded", () => {
    const maleRow = document.getElementById("maleRow");
    const femaleRow = document.getElementById("femaleRow");
    const kidsRow = document.getElementById("kidsRow");


    document.querySelectorAll(".arrow").forEach(button => {
        button.addEventListener("click", () => {
            let row; 

            if (button.dataset.category === "male") row = maleRow;
            if (button.dataset.category === "female") row = femaleRow;
            if (button.dataset.category === "kids") row = kidsRow;

            if (!row) return; // sécurité

            // Scroll simple (comme si tu utilisais la barre)
            if (button.classList.contains("next")) {
                row.scrollLeft += 300; // 300px à droite
            } else {
                row.scrollLeft -= 300; // 300px à gauche
            }
        });
    });

    // Boutons Buy Now
    document.querySelectorAll(".buyBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            const productName = btn.parentElement.querySelector("h3").innerText;
            alert(`${productName} has been added to your card!`);
        });
    });
});
