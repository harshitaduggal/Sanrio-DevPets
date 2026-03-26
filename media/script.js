
// @ts-check
/// <reference lib="dom" />
const melody = /** @type {HTMLImageElement} */ (document.getElementById("melody"));
const melodyHeart = document.getElementById("melody-heart");
const melodyPet = document.getElementById("pet-melody"); 

console.log("Melody running");
let mx = 100;
let my = 100;
let mdirection = 1;        // current direction
let targetDirection = 1;   // smooth direction target
let speed = 2;

// 🎬 Movement loop
function moveMelody() {

  // occasionally choose new direction
  if (Math.random() < 0.01) {
    targetDirection = Math.random() < 0.5 ? -1 : 1;
  }

  // smooth transition (no instant flip)
  mdirection += (targetDirection - mdirection) * 0.05;

  // movement
  mx += mdirection * speed;
  my += Math.sin(mx * 0.05) * 0.5; // smooth vertical wave

  melodyPet.style.left = mx + "px";
  melodyPet.style.top = my + "px";

  // face direction (FIXED for your sprite)
  const flip = mdirection > 0 ? -1 : 1;

  // tilt (flying feel)
  const tilt = Math.sin(mx * 0.1) * 5;

  melodyPet.style.transform = `scaleX(${flip}) rotate(${tilt}deg)`;

  requestAnimationFrame(moveMelody);
}

// 💬 Behavior cycle
function melodyCycle() {

  // ✈️ normal flying
  speed = 2;
  //melody.src = "/media/flymy.png";

  setTimeout(() => {

    // 🛑 hover (slow down, not stop)
    speed = 0.3;

    // ❤️ heart appears near her
    melodyHeart.style.left = mx + 20 + "px";
    melodyHeart.style.top = my - 20 + "px";
    melodyHeart.classList.add("show");

    setTimeout(() => {
      melodyHeart.classList.remove("show");

      melodyCycle(); // loop

    }, 2000);

  }, 4000);
}

// 🚀 start
moveMelody();
melodyCycle();