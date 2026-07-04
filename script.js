// pop up
window.addEventListener('load', function(){
  var myModal = new bootstrap.Modal(document.getElementById('freeSessionModal'));
  myModal.show();
});


document.addEventListener("DOMContentLoaded", () => {
  // ✅ Initialize Animate on Scroll
  AOS.init({
    duration: 900,
    once: true,
    offset: 70,
  });

  // ✅ Sticky Navbar + Active Links
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 80);
  });

  // ✅ Mobile Menu
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("nav-active");
    hamburger.setAttribute("aria-expanded", navMenu.classList.contains("nav-active"));
  });

  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && navMenu.classList.contains("nav-active")) {
      navMenu.classList.remove("nav-active");
      hamburger.setAttribute("aria-expanded", false);
    }
  });

  // ✅ Horizontal Carousels
  const initCarousel = (container) => {
    const carousel = container.querySelector(".h-carousel");
    const prevBtn = container.querySelector(".carousel-btn.prev");
    const nextBtn = container.querySelector(".carousel-btn.next");

    if (!carousel || !prevBtn || !nextBtn) return;

    let cardWidth = 0;

    const updateCardWidth = () => {
      const card = carousel.querySelector(".city-card, .astro-card");
      if (card) {
        const gap = parseInt(getComputedStyle(carousel).gap) || 20;
        cardWidth = card.offsetWidth + gap;
      }
    };

    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);

    prevBtn.addEventListener("click", () => {
      carousel.scrollBy({ left: -cardWidth, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      carousel.scrollBy({ left: cardWidth, behavior: "smooth" });
    });

    // Keyboard support
    container.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prevBtn.click();
      if (e.key === "ArrowRight") nextBtn.click();
    });
  };

  document.querySelectorAll(".h-carousel-container").forEach(initCarousel);
});

document.getElementById('year')?.appendChild(document.createTextNode(new Date().getFullYear()));

const authSection = document.getElementById('authSection');
const username = localStorage.getItem('username');

if (username) {
  // Replace login icon with dashboard link and greeting
  authSection.innerHTML = `
    <span class="me-2">Hi, ${username}</span>
    <a href="dashboard.html" class="btn btn-sm btn-warning">Dashboard</a>
    <button id="logoutBtn" class="btn btn-sm btn-outline-light ms-2">Logout</button>
  `;

  // Logout functionality
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    location.reload(); // reload page to revert to login
  });
}
// form above footer
document.querySelector('.contact-form').addEventListener('submit', async function(e){
  e.preventDefault();
  const form = e.target;

  const data = new FormData(form);
  const response = await fetch(form.action, {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  });

  if (response.ok) {
    alert('Thanks! Your message has been sent.');
    form.reset();
  } else {
    alert('Oops! There was a problem submitting your form.');
  }
});