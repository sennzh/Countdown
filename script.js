// ----- Настройки -----
// Цель: 1 января следующего года в 00:00 по местному времени
function getNewYearDate() {
  const now = new Date();
  const year = now.getMonth() === 0 && now.getDate() === 1 && now.getHours() === 0 && now.getMinutes() < 1
    ? now.getFullYear()
    : now.getFullYear() + 1;
  return new Date(year, 0, 1, 0, 0, 0);
}

const wishes = [
  "Пусть в новом году сбудется всё задуманное 🎄",
  "Пусть будет больше смеха, тепла и добрых встреч ❄️",
  "Здоровья, любви и успехов в новом году 🥂",
  "Пусть каждый день приносит что-то хорошее 🌟",
  "Пусть мечты становятся планами, а планы — делами 🎁"
];

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  timer: document.getElementById("timer"),
  title: document.getElementById("title"),
  subtitle: document.getElementById("subtitle"),
  celebrate: document.getElementById("celebrate"),
  wish: document.getElementById("wish"),
  garland: document.getElementById("garland"),
  snow: document.getElementById("snow")
};

const pad = n => String(n).padStart(2, "0");

function setValue(el, value) {
  if (el.textContent !== value) {
    el.textContent = value;
    el.classList.add("tick");
    setTimeout(() => el.classList.remove("tick"), 150);
  }
}

// ----- Таймер -----
let target = getNewYearDate();
let celebrated = false;

function update() {
  const diff = target - new Date();

  if (diff <= 0) {
    if (!celebrated) celebrate();
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setValue(els.days, pad(days));
  setValue(els.hours, pad(hours));
  setValue(els.minutes, pad(minutes));
  setValue(els.seconds, pad(seconds));
}

function celebrate() {
  celebrated = true;
  els.timer.classList.add("hidden");
  els.subtitle.classList.add("hidden");
  els.title.classList.add("hidden");
  els.wish.classList.add("hidden");
  els.celebrate.classList.add("show");
  startFireworks();
}

// ----- Рандомное пожелание -----
function showWish() {
  const text = wishes[Math.floor(Math.random() * wishes.length)];
  els.wish.style.opacity = 0;
  setTimeout(() => {
    els.wish.textContent = text;
    els.wish.style.opacity = 1;
  }, 600);
}

// ----- Гирлянда -----
function buildGarland() {
  const count = Math.max(10, Math.floor(window.innerWidth / 50));
  els.garland.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement("div");
    bulb.className = "bulb";
    els.garland.appendChild(bulb);
  }
}

// ----- Снег -----
function buildSnow() {
  els.snow.innerHTML = "";
  const count = Math.min(120, Math.floor(window.innerWidth / 12));
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = ["❄", "❅", "❆", "•"][Math.floor(Math.random() * 4)];
    const size = 8 + Math.random() * 16;
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = size + "px";
    flake.style.opacity = 0.4 + Math.random() * 0.6;
    flake.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    flake.style.animationDuration = (8 + Math.random() * 12) + "s";
    flake.style.animationDelay = (-Math.random() * 20) + "s";
    els.snow.appendChild(flake);
  }
}

// ----- Фейерверк -----
function startFireworks() {
  const colors = ["#f5c542", "#ff4d6d", "#4cc9f0", "#06d6a0", "#ffffff"];
  let bursts = 0;

  const interval = setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.6;
    const color = colors[Math.floor(Math.random() * colors.length)];
    burst(x, y, color);
    bursts++;
    if (bursts > 25) clearInterval(interval);
  }, 400);
}

function burst(x, y, color) {
  const particles = 24;
  for (let i = 0; i < particles; i++) {
    const p = document.createElement("div");
    p.className = "firework";
    p.style.background = color;
    p.style.left = x + "px";
    p.style.top = y + "px";
    document.body.appendChild(p);

    const angle = (Math.PI * 2 * i) / particles;
    const distance = 60 + Math.random() * 60;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    p.animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0 }
      ],
      { duration: 900, easing: "ease-out", fill: "forwards" }
    ).onfinish = () => p.remove();
  }
}

// ----- Запуск -----
buildGarland();
buildSnow();
update();
showWish();
setInterval(update, 1000);
setInterval(showWish, 8000);

window.addEventListener("resize", () => {
  buildGarland();
  buildSnow();
});