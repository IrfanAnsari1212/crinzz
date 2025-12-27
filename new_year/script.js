// DOM references
const startScreen = document.getElementById("startScreen");
const wishScreen = document.getElementById("wishScreen");
const wishText = document.getElementById("wishText");
const bgMusic = document.getElementById("bgMusic");
const bgLayer = document.getElementById("bgLayer");



// Image paths array


const images = [
  "assets/images/jan.jpg",
  "assets/images/feb.jpg",
  "assets/images/mar.jpg",
  "assets/images/apr.jpg",
  "assets/images/may.jpg",
  "assets/images/jun.jpg",
  "assets/images/jul.jpg",
  "assets/images/aug.jpg",
  "assets/images/sep.jpg",
  "assets/images/oct.jpg",
  "assets/images/nov.jpg",
  "assets/images/dec.jpg",
  "assets/images/wish.jpg"
];

// Wishes array (core content)
const wishes = [
  "January — I wish you calm mornings and quiet confidence, the kind that shows in your smile without you trying.",

  "February — I wish you love that feels safe, because the most beautiful thing about you is how gentle your heart is.",

  "March — I wish you strength, not because you are weak, but because even strong people deserve support.",

  "April — I wish you laughter that reaches your eyes, because your happiness makes everything around you lighter.",

  "May — I wish you growth, because watching you become more of yourself is something truly beautiful.",

  "June — I wish you rest, because you give so much of yourself and you deserve peace in return.",

  "July — I wish you confidence, because your beauty isn’t just in how you look, but in how you think and care.",

  "August — I wish you patience, especially with yourself, because you are already more than enough.",

  "September — I wish you clarity, so you always remember your worth, even on days you forget.",

  "October — I wish you warmth, the same warmth you bring into my life just by being you.",

  "November — I wish you gratitude, so you can see yourself the way I see you — kind, strong, and rare.",

  "December — I wish you hope, because the future feels brighter knowing you are part of it.",

  "And through every month, every change, and every season… I wish to keep choosing you. ❤️",

  "“your smile” → “the way your eyes light up when you’re excited”",

  "Happy New Year ✨"
];


let index = 0;

// Start button handler
function startWishes() {
    document.body.classList.add("active");

  // Start music safely (user interaction)
  bgMusic.volume = 0.45;
  bgMusic.play();

  // Switch screens
  startScreen.style.display = "none";
  wishScreen.classList.remove("hidden");

  startSnowfall(); // ❄️ start snowfall

  showNextWish();
}

// Show each wish with timing
function showNextWish() {
  if (index >= wishes.length) {
    document.getElementById("replayBtn").classList.remove("hidden");
    return;
  }


  // Change background image for first 12 wishes only
  if (index < images.length) {
    bgLayer.classList.remove("show");

    setTimeout(() => {
      bgLayer.style.backgroundImage = `url(${images[index]})`;
      bgLayer.classList.add("show");
    }, 300);
  }
  // Reset animation
  wishText.classList.remove("show");
  wishText.innerHTML = "";

  // Small delay to reset animation smoothly
  setTimeout(() => {
    wishText.innerHTML = wishes[index];
    wishText.classList.add("show");
    index++;
  }, 400);

  // Time each wish stays on screen
  setTimeout(showNextWish, 6200);
}

// ❄️ Snowfall generator
const snowContainer = document.querySelector(".snow");

function startSnowfall() {
  setInterval(() => {
    const snow = document.createElement("span");
    snow.innerHTML = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 10 + 10 + "px";
    snow.style.animationDuration = Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => snow.remove(), 10000);
  }, 300);
}

function replayWishes() {
  index = 0;
  document.getElementById("replayBtn").classList.add("hidden");
  showNextWish();
}
