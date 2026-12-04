const mantraAudio = document.getElementById("mantraAudio");
const audioButtons = document.querySelectorAll("[data-audio-toggle]");

function updateAudioUI() {
    const playing = mantraAudio && !mantraAudio.paused;
    audioButtons.forEach(button => {
        button.classList.toggle("is-playing", playing);
        const label = button.querySelector("[data-audio-label]");
        if (label) label.textContent = playing ? "Pause Mantra" : "Play Mantra";
    });
}

audioButtons.forEach(button => {
    button.addEventListener("click", async () => {
        if (!mantraAudio) return;
        if (mantraAudio.paused) {
            try {
                await mantraAudio.play();
            } catch (error) {
                alert("Add your supplied mantra audio as assets/audio/mantra.mp3 and try again.");
            }
        } else {
            mantraAudio.pause();
        }
        updateAudioUI();
    });
});

if (mantraAudio) {
    mantraAudio.addEventListener("play", updateAudioUI);
    mantraAudio.addEventListener("pause", updateAudioUI);
    mantraAudio.addEventListener("ended", updateAudioUI);
}

/* Subtle 3D tilt for the visual theme only. */
document.querySelectorAll("[data-tilt]").forEach(card => {
    card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
    });

    card.addEventListener("pointerleave", () => {
        card.style.transform = "";
    });
});
