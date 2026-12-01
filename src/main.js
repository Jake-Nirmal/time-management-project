const base = document.querySelector(".base");

for (let i = 0; i < 60; i++) {
  const tick = document.createElement("div");
  tick.className = i % 5 === 0 ? "tick major" : "tick";
  tick.style.setProperty("--i", i);
  base.appendChild(tick);
}

const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand = document.querySelector(".second");
const timeText = document.querySelector(".time");
const dateText = document.querySelector(".date");

function updateClock() {
  const now = new Date();
  timeText.textContent = now.toLocaleTimeString([], { hour : "2-digit", minute : "2-digit"});
  dateText.textContent = now.toLocaleDateString([], { weekday : "long", day: "numeric", month : "long", year: "numeric"});
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;
  secondHand.style.transform = `rotate(${seconds * 6}deg)`;
  minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
  hourHand.style.transform = `rotate(${hours * 30}deg)`;

  requestAnimationFrame(updateClock);
}

updateClock();

const toggleBtn = document.querySelector("#toggle-btn");

toggleBtn.addEventListener("click", () => {
  base.classList.toggle("moved"); 
})

const createP = document.querySelector("#createP");


createP.addEventListener("click", () => {
  const plan = document.createElement("div");
  plan.className = "plan";
  createP.before(plan);
})