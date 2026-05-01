const songs = [
  {
    title: "Afreen Afreen",
    artist: "Rahat Fateh Ali Khan",
    cover: "images/cover1.jpg",
    src: "music/music1.mp3"
  },
  {
    title: "Kana Yaari",
    artist: "Kaifi Khalil",
    cover: "images/cover2.jpg",
    src: "music/music2.mp3"
  },
  {
    title: "Pasoori",
    artist: "Ali Sethi",
    cover: "images/cover3.jpg",
    src: "music/music3.mp3"
  },

];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

const audio = new Audio();
const cover = document.getElementById('cover');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const progress = document.getElementById('progress');
const progressFill = document.querySelector('.progress-fill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volume = document.getElementById('volume');
const volumeFill = document.querySelector('.volume-fill');
const playlistEl = document.getElementById('playlist');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const playingIndicator = document.querySelector('.playing-indicator');

function init() {
  renderPlaylist();
  loadSong(currentSongIndex);

  volumeFill.style.width = (volume.value * 100) + '%';
}

function renderPlaylist() {
  playlistEl.innerHTML = '';
  songs.forEach((song, index) => {
    const li = document.createElement('li');
    li.setAttribute('data-num', String(index + 1).padStart(2, '0'));
    li.innerHTML = `<span class="song-name">${song.title}</span><span class="song-artist">${song.artist}</span>`;
    li.onclick = () => playSong(index);
    if (index === currentSongIndex) li.classList.add('active');
    playlistEl.appendChild(li);
  });
}

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;

  const items = playlistEl.querySelectorAll('li');
  items.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
}

function playSong(index) {
  currentSongIndex = index;
  loadSong(index);
  audio.play();
  isPlaying = true;
  updatePlayButton();
  playingIndicator.classList.add('playing');
}

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    playingIndicator.classList.remove('playing');
  } else {
    audio.play();
    isPlaying = true;
    playingIndicator.classList.add('playing');
  }
  updatePlayButton();
}

function updatePlayButton() {
  if (isPlaying) {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  } else {
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  }
}

function nextSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
  }
  playSong(currentSongIndex);
}

function prevSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  }
  playSong(currentSongIndex);
}

function shuffleToggle() {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
}

function repeatToggle() {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle('active', isRepeat);
}

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent;
    progressFill.style.width = percent + '%';
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

progress.addEventListener('input', (e) => {
  const time = (e.target.value / 100) * audio.duration;
  audio.currentTime = time;
  progressFill.style.width = e.target.value + '%';
});

volume.addEventListener('input', (e) => {
  audio.volume = e.target.value;
  volumeFill.style.width = (e.target.value * 100) + '%';
});

audio.addEventListener('ended', () => {
  if (isRepeat) {
    audio.currentTime = 0;
    audio.play();
  } else {
    nextSong();
  }
});

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.code === 'ArrowRight') {
    nextSong();
  } else if (e.code === 'ArrowLeft') {
    prevSong();
  }
});

init();