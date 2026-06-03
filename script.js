const envelope = document.querySelector(".envelope");
const resetButton = document.querySelector(".reset-button");
const heartsLayer = document.querySelector(".hearts");

const heartColors = ["#ff5f8f", "#ff7fab", "#f94f77", "#ff9db8", "#d94b73"];
let heartTimer = null;
let letterTimer = null;
let closeTimer = null;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createHeart() {
  const heart = document.createElement("span");
  const size = randomBetween(12, 24);

  heart.className = "heart";
  heart.style.setProperty("--x", `${randomBetween(4, 96)}vw`);
  heart.style.setProperty("--size", `${size}px`);
  heart.style.setProperty("--duration", `${randomBetween(4.8, 8)}s`);
  heart.style.setProperty("--drift", `${randomBetween(-85, 85)}px`);
  heart.style.setProperty(
    "--heart-color",
    heartColors[Math.floor(Math.random() * heartColors.length)]
  );

  heartsLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function startHearts() {
  if (heartTimer) return;

  createHeart();
  heartTimer = setInterval(createHeart, 320);
}

function stopHearts() {
  clearInterval(heartTimer);
  heartTimer = null;
}

function openEnvelope() {
  if (envelope.classList.contains("is-open")) return;

  clearTimeout(letterTimer);
  clearTimeout(closeTimer);
  envelope.classList.remove("is-closing");
  envelope.classList.add("is-opening", "is-open");
  envelope.setAttribute("aria-label", "Amplop terbuka");
  startHearts();

  letterTimer = setTimeout(() => {
    envelope.classList.add("is-letter-out");
  }, 720);
}

function closeEnvelope() {
  if (!envelope.classList.contains("is-open")) return;

  clearTimeout(letterTimer);
  clearTimeout(closeTimer);
  envelope.classList.add("is-closing");
  envelope.classList.remove("is-opening", "is-open", "is-letter-out");
  envelope.setAttribute("aria-label", "Buka amplop");
  stopHearts();

  closeTimer = setTimeout(() => {
    envelope.classList.remove("is-closing");
  }, 1200);
}

envelope.addEventListener("click", openEnvelope);
resetButton.addEventListener("click", closeEnvelope);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeEnvelope();
  }
});
