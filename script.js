
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// TYPING ANIMATION

const typingText = document.getElementById("typingText");

const roles = [
  "Software Developer",
  "Web Developer",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {

  const current = roles[roleIndex];

  typingText.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {

    charIndex++;

    setTimeout(typeRole, 95);

  } else if (deleting && charIndex > 0) {

    charIndex--;

    setTimeout(typeRole, 45);

  } else {

    deleting = !deleting;

    if (!deleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, deleting ? 1300 : 350);
  }
}

typeRole();


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// PROJECT CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    // Update active button

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    // Filter projects

    projectCards.forEach(card => {

      const matches =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !matches);

      if (matches) {

        card.classList.remove("visible");

        requestAnimationFrame(() => {
          card.classList.add("visible");
        });

      }

    });

  });

});


// SCROLL PROGRESS BAR

const progress = document.getElementById("scrollProgress");

const backToTop = document.getElementById("backToTop");

const sections = document.querySelectorAll("main section[id]");

function updateOnScroll() {

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;


  // Back to top visibility

  backToTop.classList.toggle(
    "show",
    window.scrollY > 450
  );


  // Active navigation link

  let current = "home";

  sections.forEach(section => {

    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }

  });

  document.querySelectorAll(".nav-link").forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );

  });

}

window.addEventListener(
  "scroll",
  updateOnScroll,
  { passive: true }
);

updateOnScroll();


// BACK TO TOP BUTTON

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();
