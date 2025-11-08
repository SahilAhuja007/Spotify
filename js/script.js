console.log("Welcome To Spotify");

let songIndex = 0;
let isShuffle = false; // Shuffle mode flag
let audioElement = new Audio();
let masterPlay = document.getElementById("masterPlay");
let myProgressbar = document.getElementById("myProgressbar");
let gif = document.getElementById("gif");
let songContainer = document.querySelector(".songItemContainer");
let currentSongName = document.getElementById("currentSongName");
let currentTimeDisplay = document.getElementById("current-time");
let totalTimeDisplay = document.getElementById("total-time");
let nextSong = document.getElementById("nextSong");
let prevSong = document.getElementById("prevSong");
let container = document.querySelector(".container");

let defaultBackground = "../images/background/background.jpg"; // Default background image

let songs = [
  {
    songName: "Tere Naam Se",
    filePath: "../songs/Tere_Naam_Se_Ji.mp3",
    coverPath: "../images/Cover_Page_1.jpg",
    duration: "05:20",
  },
  {
    songName: "Tere Havale",
    filePath: "../songs/Tere_havale.mp3",
    coverPath: "../images/songs/Tere_havale.jpg",
    duration: "05:50",
  },
  {
    songName: "Suniya Suniya Rata",
    filePath: "../songs/Suniya_Suniya_Rata.mp3",
    coverPath: "../images/songs/Suniya_Suniya_Rata.jpg",
    duration: "03:30",
  },
  {
    songName: "Rang Lageya Ishq Da",
    filePath: "../songs/Rang_Lageya.mp3",
    coverPath: "../images/songs/Rang_Lageya.jpg",
    duration: "03:48",
  },
  {
    songName: "Kinna Sona",
    filePath: "../songs/Kinna_Sona.mp3",
    coverPath: "../images/songs/Kinna_Sona.jpg",
    duration: "05:03",
  },
  {
    songName: "Gulabi Sadi",
    filePath: "../songs/Gulabi_Sadi.mp3",
    coverPath: "../images/songs/Gulabi_Sadi.jpg",
    duration: "03:45",
  },
  {
    songName: "Kabiraa",
    filePath: "../songs/Kabiraa.mp3",
    coverPath: "../images/songs/Kabiraa.jpg",
    duration: "03:43",
  },
  {
    songName: "Tu Hai Kahan",
    filePath: "../songs/Tu_hai_kahan.mp3",
    coverPath: "../images/songs/Tu_hai_kahan.jpg",
    duration: "04:23",
  },
];

// Populate song list dynamically
songs.forEach((song, i) => {
  let songItem = document.createElement("div");
  songItem.classList.add("songItem");
  songItem.innerHTML = `
        <img src="${song.coverPath}" alt="${i}">
        <span class="songName">${song.songName}</span>
        <span class="songlistplay">
            <span class="timestamp">${song.duration} 
                <i class="fa-regular fa-circle-play playSong" id="cover${i}" data-index="${i}"></i>
            </span>
        </span>
    `;
  songContainer.appendChild(songItem);
});

// Event listener for clicking on song play buttons
document.querySelectorAll(".playSong").forEach((element) => {
  element.addEventListener("click", (e) => {
    songIndex = parseInt(e.target.getAttribute("data-index"));
    playSong(songIndex);
  });
});

// Play song function
function playSong(index) {
  if (!audioElement.paused) {
    audioElement.pause();
    updateSongButton(songIndex, "play");
    document
      .querySelectorAll(".songItem")
      [songIndex].classList.remove("highlight");
  }

  document.querySelectorAll(".playSong").forEach((icon) => {
    icon.classList.replace("fa-circle-pause", "fa-circle-play");
  });

  audioElement.src = songs[index].filePath;
  audioElement.play();
  masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
  gif.style.opacity = 1;
  currentSongName.innerText = songs[index].songName;

  updateBackground(songs[index].coverPath);
  updateSongButton(index, "pause");

  songIndex = index;
  document
    .querySelectorAll(".songItem")
    .forEach((item) => item.classList.remove("highlight"));
  document.querySelectorAll(".songItem")[index].classList.add("highlight");
}

// Function to update background image
function updateBackground(imagePath) {
  container.style.backgroundImage = `url('${imagePath}')`;
  container.style.backgroundSize = "cover";
  container.style.backgroundPosition = "center";
  container.style.backgroundRepeat = "no-repeat";
}

// Play/Pause functionality
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
    gif.style.opacity = 1;
    updateSongButton(songIndex, "pause");
    updateBackground(songs[songIndex].coverPath);
  } else {
    audioElement.pause();
    masterPlay.classList.replace("fa-circle-pause", "fa-circle-play");
    gif.style.opacity = 0;
    updateSongButton(songIndex, "play");
    updateBackground(defaultBackground);
  }
});

// Update progress bar & time display
audioElement.addEventListener("timeupdate", () => {
  let progress = (audioElement.currentTime / audioElement.duration) * 100;
  myProgressbar.value = progress;
  currentTimeDisplay.innerText = formatTime(audioElement.currentTime);
});

// Seek functionality
myProgressbar.addEventListener("change", () => {
  audioElement.currentTime =
    (myProgressbar.value * audioElement.duration) / 100;
});

// Show total song duration
audioElement.addEventListener("loadedmetadata", () => {
  totalTimeDisplay.innerText = formatTime(audioElement.duration);
});

// Next song handler
function nextSongHandler() {
  songIndex = isShuffle
    ? Math.floor(Math.random() * songs.length)
    : (songIndex + 1) % songs.length;
  playSong(songIndex);
}

// Previous song handler
function prevSongHandler() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  playSong(songIndex);
}

// Next/Prev buttons
nextSong.addEventListener("click", nextSongHandler);
prevSong.addEventListener("click", prevSongHandler);

// Reset background when song ends
audioElement.addEventListener("ended", () => {
  masterPlay.classList.replace("fa-circle-pause", "fa-circle-play");
  gif.style.opacity = 0;
  updateBackground(defaultBackground);
  nextSongHandler();
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case " ":
    case "Spacebar":
      e.preventDefault();
      masterPlay.click();
      break;
    case "ArrowUp":
    case "ArrowDown":
      songIndex =
        e.key === "ArrowUp"
          ? (songIndex - 1 + songs.length) % songs.length
          : (songIndex + 1) % songs.length;
      playSong(songIndex);
      break;
    case "ArrowRight":
      audioElement.currentTime = Math.min(
        audioElement.currentTime + 10,
        audioElement.duration
      );
      break;
    case "ArrowLeft":
      audioElement.currentTime = Math.max(audioElement.currentTime - 10, 0);
      break;
    case "Enter":
      nextSongHandler();
      break;
    case "s":
    case "S":
      isShuffle = !isShuffle;
      alert(`Shuffle mode: ${isShuffle ? "ON" : "OFF"}`);
      break;
  }
});

// Format time in MM:SS
function formatTime(seconds) {
  let mins = Math.floor(seconds / 60);
  let secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Update play/pause icons
function updateSongButton(index, state) {
  document.querySelectorAll(".playSong").forEach((icon) => {
    icon.classList.replace("fa-circle-pause", "fa-circle-play");
  });

  if (state === "pause") {
    document
      .getElementById(`cover${index}`)
      .classList.replace("fa-circle-play", "fa-circle-pause");
  }
}

// Error handling for audio file loading
audioElement.addEventListener("error", () => {
  alert("Error loading the audio file.");
});
