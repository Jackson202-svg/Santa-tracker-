let music = new Audio('assets/sounds/christmas.mp3');
music.loop = true;

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}