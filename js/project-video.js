const player = document.querySelector('.demo');
const video = player.querySelector('video');
const controls = player.querySelector('.video-controls');
const [play, fullscreen] = controls.querySelectorAll('button');
const seek = controls.querySelector('input');
const time = controls.querySelector('span');

function formatTime(seconds) {
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

function updateProgress() {
    if (!Number.isFinite(video.duration)) return;
    seek.max = video.duration;
    seek.value = video.currentTime;
    time.textContent = formatTime(video.currentTime) + ' / ' + formatTime(video.duration);
    seek.setAttribute('aria-valuetext', time.textContent);
}

function togglePlayback() {
    if (video.paused) video.play();
    else video.pause();
}

function updatePlayButton() {
    play.setAttribute('aria-label', video.paused ? 'Reproduzir' : 'Pausar');
    play.querySelector('path').setAttribute('d', video.paused ? 'M6 4l13 8-13 8Z' : 'M8 5v14m8-14v14');
}

play.addEventListener('click', togglePlayback);
video.addEventListener('click', togglePlayback);
video.addEventListener('play', updatePlayButton);
video.addEventListener('pause', updatePlayButton);
video.addEventListener('loadedmetadata', updateProgress);
video.addEventListener('timeupdate', updateProgress);
seek.addEventListener('input', () => { video.currentTime = seek.valueAsNumber; });

if (document.fullscreenEnabled && player.requestFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else player.requestFullscreen();
    });
    document.addEventListener('fullscreenchange', () => {
        fullscreen.setAttribute('aria-label', document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia');
    });
}

updateProgress();
video.controls = false;
controls.hidden = false;
