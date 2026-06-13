/* =========================================================
   Bengissh Soundboard — Ana JavaScript Dosyası
   =========================================================
   
   📌 SES DOSYALARINI DÜZENLEMEK İÇİN:
   Aşağıdaki "sounds" dizisine yeni MP3 dosyalarınızı ekleyin.
   Format: "muzic/dosya-adi.mp3"
   
   ========================================================= */

// ─────────────────────────────────────────────
// 🎵 SES LİSTESİ — Buraya yeni sesler ekleyebilirsiniz
// ─────────────────────────────────────────────
const sounds = [
  "muzic/aklimi-aldi-gitti-yakuptv.mp3",
  "muzic/altima-sictim_9N5rb1F.mp3",
  "muzic/anime-ahh.mp3",
  "muzic/anime-girl-voice.mp3",
  "muzic/anime-kizi.mp3",
  "muzic/ayaz-top-mu.mp3",
  "muzic/aylelelelelelele.mp3",
  "muzic/bakir-kertenkele-31.mp3",
  "muzic/bizi-mi-sikeceksin-eren.mp3",
  "muzic/ceddin-deden.mp3",
  "muzic/degirmenci-dayi-bass.mp3",
  "muzic/dolunay-kufurlu.mp3",
  "muzic/efendim-burhan-abi-meme-hastane.mp3",
  "muzic/gogsumden-ama-kalbimi-kalbimi-sokuyo.mp3",
  "muzic/hub-intro-sound.mp3",
  "muzic/imam-ali-bashar.mp3",
  "muzic/john-cenaaaa.mp3",
  "muzic/kaldir-kollari-oynayalim.mp3",
  "muzic/keloglan-jenerik-sesi-fulleyin.mp3",
  "muzic/m-e-o-w.mp3",
  "muzic/manifest-kizlarina-cok-iyi-cevap.mp3",
  "muzic/merveee-mikrofonun-acik.mp3",
  "muzic/ne-diyor-lan-bu-kari.mp3",
  "muzic/olamazz-kadin-surucu.mp3",
  "muzic/pupg-cagrisi.mp3",
  "muzic/saka-yaptk-ganga-online-audio-converter.mp3",
  "muzic/sen-ayri-trende-ben-ayri-garda.mp3",
  "muzic/tm-reis-sen-tehlikesin.mp3",
  "muzic/wanda-nara-ultra-boosted.mp3",
  "muzic/wegh-balbiber-fullbass.mp3",
  "muzic/wegh.mp3",
  "muzic/wegh1.mp3",
  "muzic/whatsapp-bass-boosted.mp3",
  "muzic/yakup-ostam-slowed-0-5x.mp3",
  "muzic/yarrak-yarrak.mp3",
  "muzic/zoktayyyy.mp3",
];


// ─────────────────────────────────────────────
// DOM Elemanları
// ─────────────────────────────────────────────
const megaButton   = document.getElementById("megaButton");
const nowPlaying   = document.getElementById("nowPlaying");
const nowPlayingText = document.getElementById("nowPlayingText");
const soundCount   = document.getElementById("soundCount");
const bgParticles  = document.getElementById("bgParticles");


// ─────────────────────────────────────────────
// Ses Değişkenleri
// ─────────────────────────────────────────────
let currentAudio = null;    // Şu an çalan Audio nesnesi
let lastIndex    = -1;      // Son çalınan sesin indeksi (tekrar önleme)


// ─────────────────────────────────────────────
// Ses sayısını göster
// ─────────────────────────────────────────────
soundCount.textContent = sounds.length;


// ─────────────────────────────────────────────
// Rastgele ses seç (ardışık tekrar yok)
// ─────────────────────────────────────────────
function getRandomIndex() {
  if (sounds.length === 0) return -1;
  if (sounds.length === 1) return 0;

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * sounds.length);
  } while (newIndex === lastIndex);

  return newIndex;
}


// ─────────────────────────────────────────────
// Ses dosyası adından okunabilir isim çıkar
// ─────────────────────────────────────────────
function formatSoundName(path) {
  // "muzic/john-cenaaaa.mp3" → "john cenaaaa"
  const filename = path.split("/").pop().replace(".mp3", "");
  return filename.replace(/[-_]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}


// ─────────────────────────────────────────────
// Ses çal
// ─────────────────────────────────────────────
function playRandomSound() {
  // Ses listesi boşsa uyar
  if (sounds.length === 0) {
    nowPlayingText.textContent = "⚠️ Ses dosyası bulunamadı!";
    return;
  }

  // Eğer bir ses çalıyorsa durdur
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  // Rastgele ses seç
  const index = getRandomIndex();
  lastIndex = index;

  const soundPath = sounds[index];
  currentAudio = new Audio(soundPath);

  // "Şu an çalıyor" göster
  const displayName = formatSoundName(soundPath);
  nowPlayingText.textContent = `🎶 ${displayName}`;
  nowPlaying.classList.add("active");

  // Ses bitince göstergeyi sıfırla
  currentAudio.addEventListener("ended", () => {
    nowPlayingText.textContent = "Bir sese bas!";
    nowPlaying.classList.remove("active");
    currentAudio = null;
  });

  // Hata durumunda bilgilendir
  currentAudio.addEventListener("error", () => {
    nowPlayingText.textContent = "⚠️ Ses yüklenemedi!";
    nowPlaying.classList.remove("active");
    currentAudio = null;
  });

  // Sesi oynat
  currentAudio.play().catch(() => {
    nowPlayingText.textContent = "🔇 Tarayıcı sesi engelledi — tekrar dene!";
  });
}


// ─────────────────────────────────────────────
// Buton basma animasyonları
// ─────────────────────────────────────────────
function triggerButtonEffects() {
  // Buton çökme efekti
  megaButton.classList.add("pressed");
  setTimeout(() => megaButton.classList.remove("pressed"), 150);

  // Dalga (ripple) efekti
  megaButton.classList.remove("ripple");
  // Reflow tetikle (animasyonu sıfırla)
  void megaButton.offsetWidth;
  megaButton.classList.add("ripple");

  // Ekran flash efekti
  const flash = document.createElement("div");
  flash.className = "screen-flash";
  document.body.appendChild(flash);
  flash.addEventListener("animationend", () => flash.remove());
}


// ─────────────────────────────────────────────
// Buton tıklama olayı
// ─────────────────────────────────────────────
megaButton.addEventListener("click", () => {
  triggerButtonEffects();
  playRandomSound();
});


// ─────────────────────────────────────────────
// Klavye desteği (Boşluk/Enter)
// ─────────────────────────────────────────────
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "Enter") {
    e.preventDefault();
    megaButton.click();
  }
});


// ─────────────────────────────────────────────
// Arka plan parçacık efekti
// ─────────────────────────────────────────────
function createParticles() {
  const count = window.innerWidth < 768 ? 15 : 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    // Rastgele boyut (2px – 6px)
    const size = Math.random() * 4 + 2;
    particle.style.width  = `${size}px`;
    particle.style.height = `${size}px`;

    // Rastgele yatay konum
    particle.style.left = `${Math.random() * 100}%`;

    // Rastgele başlangıç gecikmesi ve süre
    const duration = Math.random() * 15 + 10; // 10–25s
    const delay    = Math.random() * 15;       // 0–15s gecikme
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay    = `${delay}s`;

    bgParticles.appendChild(particle);
  }
}

// Parçacıkları oluştur
createParticles();


// ─────────────────────────────────────────────
// Konsol bilgisi
// ─────────────────────────────────────────────
console.log(
  "%c🎵 Bengissh Soundboard 🎵",
  "color: #ff4444; font-size: 18px; font-weight: bold;"
);
console.log(
  `%c${sounds.length} ses efekti yüklendi.`,
  "color: #aaa; font-size: 12px;"
);
