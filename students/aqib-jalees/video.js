const video = document.querySelector(".projectVideo");
const playButton = document.querySelector(".playBtn");


playButton.addEventListener("click", function () {
    if (video.paused) {
        video.play();
        playButton.textContent = "Pause";
    }
    else {
        video.pause();
        playButton.textContent = "Play";
    }
});

video.addEventListener("ended", function () {
    playButton.textContent = "Play";
});
