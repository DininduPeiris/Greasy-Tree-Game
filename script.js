document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("toggle-btn");
  const pandaStep1 = document.getElementById("panda-step-1");
  const pandaStep2 = document.getElementById("panda-step-2");
  const scoreSpan = document.getElementById("scoreSpan");
  const hiddenBox = document.querySelector(".hidden-box");

  let isStep1Visible = true;
  let score = 0;
  let isFlipped = false;
  let gameInterval;
  let dropIntervals = [];
  let gameActive = true;

  pandaStep1.style.left = "50px";
  pandaStep2.style.left = "50px";

  let scoreInterval;

  setInterval(() => {
    if (isStep1Visible) {
      pandaStep1.style.display = "block";
      pandaStep2.style.display = "none";
    } else {
      pandaStep1.style.display = "none";
      pandaStep2.style.display = "block";
    }
    isStep1Visible = !isStep1Visible;

    increaseScore();
  }, 300);

  toggleButton.addEventListener("click", () => {
    if (isFlipped) {
      pandaStep1.style.transform = "rotateY(0deg)";
      pandaStep2.style.transform = "rotateY(0deg)";
      pandaStep1.style.left = "50px";
      pandaStep2.style.left = "50px";
    } else {
      pandaStep1.style.transform = "rotateY(180deg)";
      pandaStep2.style.transform = "rotateY(180deg)";
      pandaStep1.style.left = "156px";
      pandaStep2.style.left = "156px";
    }
    isFlipped = !isFlipped;
  });

  function createDrop(randomLeft) {
    const drop = document.createElement("img");
    drop.src = "./assets/greese_drop.webp";
    drop.alt = "greese drop";
    drop.classList.add("greeze-drop");

    drop.style.left = `${randomLeft}px`;
    hiddenBox.appendChild(drop);

    drop.style.animation = `greeze-drop 4s linear`;

    // Check for collision during the animation
    const collisionInterval = setInterval(() => {
      if (checkCollision(drop)) {
        endGame();
        clearInterval(collisionInterval);
      }
    }, 50);

    drop.addEventListener("animationend", () => {
      drop.remove();
      clearInterval(collisionInterval);
    });
  }

  function generateDrops() {
    gameInterval = setInterval(() => {
      if (!gameActive) return;
      const randomValue = Math.random();
      if (randomValue > 0.3) {
        const randomLeft = randomValue > 0.75 ? 110 : 155;
        createDrop(randomLeft);
      }
    }, Math.random() * 2000 + 1500);
  }

  function checkCollision(drop) {
    const panda = isStep1Visible ? pandaStep1 : pandaStep2;

    let dropTop = parseInt(
      window.getComputedStyle(drop).getPropertyValue("top")
    );

    if (dropTop > 200 && dropTop < 350) {
      const pandaLeft = panda.style.left;
      const dropLeft = drop.style.left;
      if (
        (pandaLeft == "50px" && dropLeft == "110px") ||
        (pandaLeft == "156px" && dropLeft == "155px")
      ) {
        return true;
      }
    }

    return false;
  }

  function endGame() {
    gameActive = false;
    // Pause all animations
    document.querySelectorAll(".greeze-drop").forEach((drop) => {
      drop.style.animationPlayState = "paused";
    });
    document
      .querySelectorAll("#greeze-tree, #greeze-tree-2")
      .forEach((tree) => {
        tree.style.animationPlayState = "paused";
      });

    // Stop intervals
    clearInterval(gameInterval);
    clearInterval(scoreInterval); // Stop score updates
    dropIntervals.forEach((interval) => clearInterval(interval));
    dropIntervals = [];

    // Show the "Game Over" alert
    Swal.fire({
      title: "Game Over!",
      text: "Do you want to restart?",
      icon: "info",
      confirmButtonText: "Restart",
      width: "300px", 
    }).then(() => {
      restartGame();
    });
  }

  function restartGame() {
    gameActive = true;
    // Reset score
    score = 0;
    scoreSpan.innerHTML = score;

    // Remove all existing drops
    document.querySelectorAll(".greeze-drop").forEach((drop) => drop.remove());

    isFlipped = false;

    // Reset animations
    document
      .querySelectorAll("#greeze-tree, #greeze-tree-2")
      .forEach((tree) => {
        tree.style.animationPlayState = "running";
      });

    // Restart the game
    generateDrops();
  }

  function increaseScore() {
    if (gameActive) {
      score = score + 0.5;
      if (score % 1 === 0) {
        scoreSpan.innerHTML = score;
      }
    }
  }

  generateDrops();
});
