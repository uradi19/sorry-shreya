// ---- Personalise here ----
const NAME = "Shreya";        // shown in "Hey Shreya..."
const SIGNER = "Adi";   // change this to your name (shown in the letter and sign-off)
// --------------------------

document.querySelectorAll("[data-name]").forEach(el => el.textContent = NAME);
document.querySelectorAll("[data-signer]").forEach(el => el.textContent = SIGNER);

// ---- Page navigation ----
function showPage(id) {
  const current = document.querySelector(".page.active");
  const next = document.getElementById(id);
  if (!next || next === current) return;
  if (current) {
    current.classList.add("leaving");
    setTimeout(() => {
      current.classList.remove("active", "leaving");
      next.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 280);
  } else {
    next.classList.add("active");
  }
  if (id === "p1") resetFlow();
  burstHearts(12);
}
document.querySelectorAll("[data-go]").forEach(btn =>
  btn.addEventListener("click", () => showPage(btn.dataset.go)));

// ---- Envelope (page 3) ----
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const moreBtn = document.getElementById("more-btn");
let letterOpened = false;
function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;
  envelope.classList.add("open");
  setTimeout(() => {
    letter.classList.add("show");
    moreBtn.classList.add("show");
    moreBtn.disabled = false;
    burstHearts(10);
  }, 600);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openEnvelope(); });

// ---- Page 5 options: pick one (toggle) ----
document.querySelectorAll("[data-opt]").forEach(btn =>
  btn.addEventListener("click", () => btn.classList.toggle("picked")));

// ---- Page 6 ----
const timeNote = document.getElementById("time-note");
document.getElementById("need-time").addEventListener("click", () => {
  timeNote.textContent = "Take all the time you need 💛 I'll be right here.";
});

// ---- Page 7 hug ----
const hugBtn = document.getElementById("hug-btn");
const hugNote = document.getElementById("hug-note");
hugBtn.addEventListener("click", () => {
  if (hugBtn.classList.contains("sent")) return;
  hugBtn.classList.add("sent");
  hugBtn.textContent = "Sending...";
  setTimeout(() => {
    hugBtn.textContent = "Hug sent 🫂";
    hugNote.textContent = "Hug delivered. I hope it felt warm. 🫂";
    burstHearts(25);
  }, 1200);
});

// ---- Reset when starting over ----
function resetFlow() {
  letterOpened = false;
  envelope.classList.remove("open");
  letter.classList.remove("show");
  moreBtn.classList.remove("show");
  moreBtn.disabled = true;
  document.querySelectorAll(".opt.picked").forEach(b => b.classList.remove("picked"));
  timeNote.textContent = "";
  hugNote.textContent = "";
  hugBtn.classList.remove("sent");
  hugBtn.textContent = "Sending You A Virtual Hug 🫂";
}

// ---- Hearts ----
const heartsLayer = document.getElementById("hearts");
const glyphs = ["❤", "💗", "💕", "🌸", "✨"];
function burstHearts(n = 8) {
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "heart-particle";
    h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    h.style.left = Math.random() * 100 + "%";
    h.style.animationDelay = Math.random() * 0.6 + "s";
    h.style.fontSize = 14 + Math.random() * 14 + "px";
    heartsLayer.appendChild(h);
    setTimeout(() => h.remove(), 4200);
  }
}
setInterval(() => { if (document.hidden === false && Math.random() < .5) burstHearts(1); }, 2500);

// ---- Music ----
const audio = document.getElementById("bgm");
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
audio.volume = 0.5;
function setPlaying(on) {
  musicIcon.innerHTML = on ? "&#10074;&#10074;" : "&#9654;";
  musicBtn.classList.toggle("playing", on);
  musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
}
musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  } else {
    audio.pause();
    setPlaying(false);
  }
});
// Browsers block autoplay, so start music on the first tap anywhere.
document.addEventListener("pointerdown", function startOnce() {
  document.removeEventListener("pointerdown", startOnce);
  audio.play().then(() => setPlaying(true)).catch(() => {});
}, { once: true });
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("play", () => setPlaying(true));