function playSound(file) {
    const audio = new Audio(file);
    audio.play().catch(error => {
        console.error("Error playing sound:", error);
    });
}

const sounds = {
    '1': 'audios/crash-cymbal.mp3',
    '2': 'audios/crash-cymbal.mp3',
    '3': 'audios/open-hihat.mp3',
    '4': 'audios/high-tom.mp3',
    '5': 'audios/low-tom.mp3',
    '6': 'audios/ride-cymbal.mp3',
    '7': 'audios/snare-drum.mp3',
    '8': 'audios/floor-tom.mp3',
    ' ': 'audios/bass-drum.mp3',
};

// Event listeners for click events
document.querySelector('.crash-cymbal-1').addEventListener("click", () => {
    playSound('audios/crash-cymbal.mp3');
});

document.querySelector('.crash-cymbal-2').addEventListener("click", () => {
    playSound('audios/crash-cymbal.mp3');
});

document.querySelector('.open-hiHat').addEventListener("click", () => {
    playSound('audios/open-hihat.mp3');
});

document.querySelector('.high-tom').addEventListener("click", () => {
    playSound('audios/high-tom.mp3');
});

document.querySelector('.low-tom').addEventListener("click", () => {
    playSound('audios/low-tom.mp3');
});

document.querySelector('.ride-cymbal').addEventListener("click", () => {
    playSound('audios/ride-cymbal.mp3');
});

document.querySelector('.snare-drum').addEventListener("click", () => {
    playSound('audios/snare-drum.mp3');
});

document.querySelector('.bass-drum').addEventListener("click", () => {
    playSound('audios/bass-drum.mp3');
});

document.querySelector('.floor-tom').addEventListener("click", () => {
    playSound('audios/floor-tom.mp3');
});

// Event listener for keydown events
document.addEventListener("keydown", (event) => {
    const soundFile = sounds[event.key];
    if (soundFile) {
        playSound(soundFile);
    }
});