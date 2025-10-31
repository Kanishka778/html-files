
// Audio player setup
const music = new Audio();
let currentSongIndex = 0;

// Playlist
const songs = [
  { title: "Chle ana", artist: "Arijit Singh", file: "songs/1.mp3", poster: "images/2.jpeg" },
  { title: "All Too Well", artist: "Taylor Swift", file: "songs/2.mp3", poster: "images/3.jpeg" },
  { title: "Cruel Summer", artist: "Taylor Swift", file: "songs/3.mp3", poster: "images/4.jpeg" },
  { title: "Love Story", artist: "Taylor Swift", file: "songs/4.mp3", poster: "images/5.jpeg" },
  { title: "Shake It Off", artist: "Taylor Swift", file: "songs/5.mp3", poster: "images/6.jpeg" },
  { title: "Bol Do Na Zara", artist: "Arijit Singh", file: "songs/7.mp3", poster: "images/7.jpeg" },
  { title: "Hua hai aaj pheli baar", artist: "Armaan Malik", file: "songs/8.mp3", poster: "images/8.jpeg" },
  { title: "mai rahoon ya na rahoon", artist: "Armaan Malik", poster: "10.jpeg" },
  { title: "tum kya mile", artist: "Arjit singh", poster: "11.jpeg" },
  { title: "phela pyaar", artist: "Arjit singh", poster: "12.jpeg" },
  { title: "Piyu bole", artist: "Shreya Ghoshal", poster: "13.jpeg" },
  { title: "samajhawan", artist: "Arjit singh", poster: "14.jpeg" },
  { title: "Dhadak", artist: "Ajay-Atul", poster: "15.jpeg" },
  { title: "Ghar more pardesia", artist: "Shreya Ghoshal", poster: "16.jpeg" },
  { title: "24k magic", artist: "Bruno Mars", poster: "17.jpeg" },
  { title: "Just the way you are", artist: "Bruno Mars", poster: "18.jpeg" },
  { title: "uptown funk", artist: "Bruno Mars", poster: "19.jpeg" },
  { title: "castel on the hill", artist: "Ed Sheeran", poster: "20.jpeg" },
  { title: "perfact", artist: "Ed Sheeran", poster: "21.jpeg" },
  { title: "Gerua", artist: "Arjit singh", poster: "22.jpeg" },
  { title: "That's what i like", artist: "Bruno Mars", poster: "23.jpeg" },
  { title: "Out of the heaven", artist: "Bruno Mars", poster: "24.jpeg" },
  { title: "Photograph", artist: "Ed Sheeran", poster: "25.jpeg" },
  { title: "Born this way", artist: "Lady Gaga", poster: "26.jpeg" },
  { title: "Thinking out loud", artist: "Ed Sheeran", poster: "27.jpeg" },
  { title: "Shape of you", artist: "Ed Sheeran", poster: "28.jpeg" },
  { title: "Shallow", artist: "Lady Gaga", poster: "29.jpeg" },
  { title: "just once", artist: "James Ingram", poster: "30.jpeg" },
  { title: "Bad rommance", artist: "Lady Gaga", poster: "31.jpeg" },
  { title: "Poker face", artist: "Lady Gaga", poster: "32.jpeg" },
  { title: "Tera yaar hu main", artist: "Arjit singh", poster: "33.jpeg" },
  { title: "O mahi", artist: "Arjit singh", poster: "34.jpeg" },
  { title: "Tere sang yaara", artist: "Atif Aslam", poster: "35.jpeg" },
  { title: "Ae dil hai mushkil", artist: "Arjit singh", poster: "36.jpeg" },

];

// DOM elements
const mainPoster = document.getElementById("mainPoster");
const mainTitle = document.getElementById("mainTitle");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const songList = document.getElementById("songList");

// Load song function
function loadSong(index) {
  const song = songs[index];
  music.src = song.file;
  mainPoster.src = song.poster;
  mainTitle.innerHTML = `${song.title} <div class="subtitle">${song.artist}</div>`;
  music.play();
}

// Control buttons
playBtn.addEventListener("click", () => {
  if (!music.src) loadSong(currentSongIndex);
  else music.play();
});

pauseBtn.addEventListener("click", () => music.pause());

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
});

// Progress bar update
music.addEventListener("timeupdate", () => {
  if (music.duration) {
    progress.value = (music.currentTime / music.duration) * 100;
  }
});

// Seek
progress.addEventListener("input", () => {
  music.currentTime = (progress.value * music.duration) / 100;
});

// Auto play next
music.addEventListener("ended", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
});

// Generate song list
songs.forEach((song, index) => {
  const div = document.createElement("div");
  div.classList.add("song-item");
  div.innerHTML = `
    <img src="${song.poster}" alt="">
    <div>
      <b>${song.title}</b>
      <div class="subtitle">${song.artist}</div>
    </div>
  `;
  div.addEventListener("click", () => {
    currentSongIndex = index;
    loadSong(index);
  });
  songList.appendChild(div);
});
