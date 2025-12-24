const stops = [
  "North Pole 🎅",
  "Japan 🇯🇵",
  "Australia 🇦🇺",
  "Europe 🇪🇺",
  "Africa 🌍",
  "North America 🇺🇸"
];

let index = 0;
const locationEl = document.getElementById("location");
const statusEl = document.getElementById("status");
const countdownEl = document.getElementById("countdown");

function countdown() {
  const christmas = new Date(CONFIG.year, 11, 25);
  const now = new Date();
  const diff = christmas - now;

  if (diff <= 0) {
    statusEl.innerText = "🎁 Santa is delivering presents!";
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;

  countdownEl.innerText = `⏳ ${d}d ${h}h ${m}m ${s}s until Santa flies`;
}

setInterval(() => {
  locationEl.innerText = "📍 Santa is in: " + stops[index];
  index = (index + 1) % stops.length;
}, CONFIG.updateInterval);

setInterval(countdown, 1000);
