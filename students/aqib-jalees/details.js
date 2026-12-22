const turnstileButton = document.querySelector(".turnstileBtn");
const turnstileDetails = document.querySelector(".turnstileDetails");
const muxButton = document.querySelector(".muxBtn");
const muxDetails = document.querySelector(".muxDetails");
const doorlockButton = document.querySelector(".doorlockBtn");
const doorlockDetails = document.querySelector(".doorlockDetails");

// listen, change
turnstileButton.addEventListener("click", function () {
    turnstileDetails.classList.toggle("contentCollapsed");
});

muxButton.addEventListener("click", function () {
    muxDetails.classList.toggle("contentCollapsed");
});

doorlockButton.addEventListener("click", function () {
    doorlockDetails.classList.toggle("contentCollapsed");
});
