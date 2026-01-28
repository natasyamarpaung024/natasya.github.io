const screens = document.querySelectorAll(".screen");
const music = document.getElementById("music");
const heartsContainer = document.querySelector(".hearts");
const sparklesContainer = document.querySelector(".sparkles");

let index = 0;

/**
 * Memulai pengalaman romantis
 */
function startLove() {
  // Mulai musik (beberapa browser butuh interaksi user)
  music.play().catch(() => {
    console.log("Musik tertunda karena kebijakan browser.");
  });
  nextScreen();
}

/**
 * Pindah ke layar berikutnya secara manual via tombol
 */
function nextScreen() {
  // Hapus class active dari semua screen
  screens.forEach(s => {
    s.classList.remove("active");
    s.style.opacity = "0"; // Reset opacity untuk efek transisi
  });

  if (index < screens.length) {
    const currentScreen = screens[index];
    currentScreen.classList.add("active");
    
    // Animasi muncul pelan-pelan (fade in)
    setTimeout(() => {
      currentScreen.style.opacity = "1";
    }, 50);

    index++;
  } else {
    // Jika sudah di akhir, balik ke screen awal (opsional)
    index = 0;
    screens[index].classList.add("active");
  }
}

/**
 * Efek Hati Berjatuhan (Floating Hearts)
 */
setInterval(() => {
  const heart = document.createElement("span");
  const emojis = ["❤️", "💖", "✨", "🌸", "💓"]; // Variasi emoji biar makin gemas
  
  heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.position = "fixed";
  heart.style.top = "-10%";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 15) + "px";
  heart.style.opacity = Math.random();
  heart.style.zIndex = "1000";
  heart.style.pointerEvents = "none";
  heart.style.animation = `fall ${Math.random() * 3 + 4}s linear forwards`;
  
  heartsContainer.appendChild(heart);
  
  // Hapus elemen setelah animasi selesai agar tidak membebani RAM browser
  setTimeout(() => {
    heart.remove();
  }, 7000);
}, 350);

/**
 * Efek Cahaya/Sparkles
 */
setInterval(() => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle-item"; // Gunakan class untuk styling di CSS
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";
  sparkle.style.animationDuration = (Math.random() * 2 + 2) + "s";
  
  sparklesContainer.appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, 4000);
}, 500);