// ===============================
// MATRIX RAIN EFFECT
// ===============================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars =
  "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@{}[]<>/\\|";
const letters = chars.split("");

const fontSize = 14;
const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for (let i = 0; i < columns; i++) {
  drops[i] = Math.random() * -100;
}

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#39ff14";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text =
      letters[Math.floor(Math.random() * letters.length)];

    ctx.fillText(
      text,
      i * fontSize,
      drops[i] * fontSize
    );

    if (
      drops[i] * fontSize > canvas.height &&
      Math.random() > 0.975
    ) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(drawMatrix, 35);

// ===============================
// RESIZE
// ===============================

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ===============================
// MOUSE GLOW
// ===============================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.zIndex = "-1";

glow.style.background =
  "radial-gradient(circle, rgba(57,255,20,.18), transparent 70%)";

glow.style.transform =
  "translate(-50%, -50%)";

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// ===============================
// 3D CARD EFFECT
// ===============================

const cards = document.querySelectorAll(
  ".glass"
);

cards.forEach(card => {

  card.addEventListener("mousemove", e => {

    const rect =
      card.getBoundingClientRect();

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;

    const centerX =
      rect.width / 2;

    const centerY =
      rect.height / 2;

    const rotateY =
      ((x - centerX) / centerX) * 8;

    const rotateX =
      ((centerY - y) / centerY) * 8;

    card.style.transform =
      `perspective(1000px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-5px)`;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0)";

  });

});

// ===============================
// SCROLL REVEAL
// ===============================

const revealElements =
  document.querySelectorAll(
    ".section,.hero,.quote,.glass"
  );

revealElements.forEach(el => {

  el.style.opacity = "0";
  el.style.transform =
    "translateY(60px)";
  el.style.transition =
    "all .8s ease";

});

function revealOnScroll() {

  revealElements.forEach(el => {

    const top =
      el.getBoundingClientRect().top;

    const visible =
      window.innerHeight - 100;

    if (top < visible) {

      el.style.opacity = "1";

      el.style.transform =
        "translateY(0px)";
    }

  });

}

window.addEventListener(
  "scroll",
  revealOnScroll
);

revealOnScroll();

// ===============================
// HERO PARALLAX
// ===============================

const heroImage =
  document.querySelector(".hero-image img");

document.addEventListener(
  "mousemove",
  e => {

    if (!heroImage) return;

    const x =
      (e.clientX /
        window.innerWidth -
        0.5) *
      25;

    const y =
      (e.clientY /
        window.innerHeight -
        0.5) *
      25;

    heroImage.style.transform =
      `translate(${x}px, ${y}px)
       scale(1.02)`;

  }
);

// ===============================
// NAVBAR ACTIVE LINKS
// ===============================

const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(
    ".navbar ul li a"
  );

window.addEventListener(
  "scroll",
  () => {

    let current = "";

    sections.forEach(section => {

      const sectionTop =
        section.offsetTop - 150;

      if (
        pageYOffset >= sectionTop
      ) {
        current =
          section.getAttribute("id");
      }

    });

    navLinks.forEach(link => {

      link.classList.remove(
        "active-link"
      );

      if (
        link.getAttribute("href") ===
        "#" + current
      ) {
        link.classList.add(
          "active-link"
        );
      }

    });

  }
);

// ===============================
// TYPING EFFECT FOR HERO
// ===============================

const heroTitle =
  document.querySelector(".hero h1 span");

if (heroTitle) {

  const text =
    heroTitle.textContent;

  heroTitle.textContent = "";

  let i = 0;

  function typeWriter() {

    if (i < text.length) {

      heroTitle.textContent +=
        text.charAt(i);

      i++;

      setTimeout(
        typeWriter,
        70
      );
    }

  }

  typeWriter();

}

// ===============================
// RANDOM GLOW PULSE
// ===============================

setInterval(() => {

  cards.forEach(card => {

    card.style.boxShadow =
      `0 0 ${
        15 + Math.random() * 25
      }px rgba(57,255,20,.15)`;

  });

}, 1500);