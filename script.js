document.addEventListener("DOMContentLoaded", () => {

  const envelope = document.getElementById("envelope");
  const envelopeScreen = document.querySelector(".envelope-screen");
  const letterScreen = document.querySelector(".letter-screen");
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const question = document.getElementById("question");
  const danceDog = document.getElementById("dance-dog");
  const heartDog = document.getElementById("heart-dog");
  const music = document.getElementById("bg-music");

  let yesSize = 1;

  // Open letter and play music
  envelope.addEventListener("click", () => {
    envelopeScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    // Play background music
    music.play().catch(() => {
      console.log("Autoplay blocked. Click required to start music.");
    });
  });

  // Grow YES button if NO is clicked
  noBtn.addEventListener("click", () => {
    yesSize += 0.2;
    yesBtn.style.transform = `scale(${yesSize})`;
  });

  // Make NO button run away when hovered
  noBtn.addEventListener("mouseenter", () => {
    const container = document.querySelector(".letter-container");

    // Container dimensions
    const containerRect = container.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    // Maximum position to stay inside container
    const maxX = container.clientWidth - noBtn.offsetWidth;
    const maxY = container.clientHeight - noBtn.offsetHeight;

    // Random position inside container
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
  });

  // When YES is clicked
  yesBtn.addEventListener("click", () => {
    question.innerText = "My Sol 💕";

    // Hide dancing dog
    danceDog.classList.add("hidden");

    // Show heart dog
    heartDog.classList.remove("hidden");

    yesBtn.innerText = "I love you Yanyan 💖";
    noBtn.style.display = "none";
  });

});
