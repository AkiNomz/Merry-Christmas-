const openButton = document.getElementById('openLetter');
const welcome = document.getElementById('welcome');
const letterSection = document.getElementById('letterSection');
const musicPlayer = document.getElementById('musicPlayer');
const audio = document.getElementById('themeSong');
const playPause = document.getElementById('playPause');

openButton.addEventListener('click', async () => {
  welcome.classList.add('hidden');
  letterSection.classList.remove('hidden');
  musicPlayer.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Browsers permit audio playback here because this runs directly after her tap.
  try {
    await audio.play();
    playPause.textContent = 'Ⅱ';
    playPause.setAttribute('aria-label', 'Pause music');
  } catch (error) {
    playPause.textContent = '▶';
    playPause.setAttribute('aria-label', 'Play music');
  }
});

playPause.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      playPause.textContent = 'Ⅱ';
      playPause.setAttribute('aria-label', 'Pause music');
    } catch (error) {
      playPause.textContent = '▶';
    }
  } else {
    audio.pause();
    playPause.textContent = '▶';
    playPause.setAttribute('aria-label', 'Play music');
  }
});
