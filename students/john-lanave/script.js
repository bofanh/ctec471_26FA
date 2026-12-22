
const button = document.getElementById("sparkle-button");

button.addEventListener("click", function () {
    const photo = document.querySelector(".photo-frame");
    const name = document.querySelector(".hero h1");

    photo.classList.add("is-surprise-glowing");
    name.classList.add("is-surprise-highlighted");

    const colors = ["#d6a64f", "#e8793b", "#2e86ab", "#0f1b2d"];
    const confetti = document.createElement("div");
    confetti.className = "confetti-layer";

    for (let i = 0; i < 38; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[i % colors.length];
        confetti.appendChild(piece);
    }

    document.body.appendChild(confetti);
    button.disabled = true;
    button.textContent = "not so secret anymore...";

    setTimeout(function () {
        confetti.remove();
        photo.classList.remove("is-surprise-glowing");
        name.classList.remove("is-surprise-highlighted");
        button.disabled = false;
        button.textContent = "Secret Button";
    }, 3400);
});