const btn = document.getElementById('btn');
const audio = document.getElementById('audio');

btn.addEventListener('click', () => {
  audio.play();
  alert('🔥 TERIMA KASIH TELAH SUBSCRIBE! 🔥');
  window.open('https://www.youtube.com/channel/UCmHYW5RB6Ku00PuaYD783Rw', '_blank');
});
