const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Interactive WellRing indicator

const indicatorData = {
  green: {
    title: "Stable pattern",
    text: "Green represents a stable pattern in this concept's visual system.",
    ring: "#77966b"
  },
  blue: {
    title: "Rest and recovery",
    text: "Blue represents a rest or recovery theme in the concept.",
    ring: "#718ca7"
  },
  yellow: {
    title: "Pay attention",
    text: "Yellow represents a reminder to pay attention to your personal patterns.",
    ring: "#e0c45c"
  },
  orange: {
    title: "Elevated attention",
    text: "Orange represents a stronger visual reminder to review your trends.",
    ring: "#d98b52"
  },
  red: {
    title: "Check-in reminder",
    text: "Red represents a reminder to check your information and seek appropriate advice when needed.",
    ring: "#b95c56"
  },
  white: {
    title: "No reading",
    text: "White represents a state where no reading is currently displayed.",
    ring: "#ffffff"
  }
};

const indicatorRing = document.getElementById("indicatorRing");
const indicatorLight = document.querySelector(".indicator-light");
const indicatorTitle = document.getElementById("indicatorTitle");
const indicatorText = document.getElementById("indicatorText");
const indicatorButtons = document.querySelectorAll(".indicator-btn");

indicatorButtons.forEach(button => {
  button.addEventListener("click", () => {
    const color = button.dataset.color;
    const selected = indicatorData[color];

    indicatorTitle.textContent = selected.title;
    indicatorText.textContent = selected.text;
    indicatorRing.style.borderColor = selected.ring;
    indicatorLight.style.background = selected.ring;
    indicatorLight.style.boxShadow = `0 0 15px ${selected.ring}`;

    indicatorButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
  });
});

// Smooth reveal when sections enter the screen

const revealElements = document.querySelectorAll(
  ".intro, .technology, .experience, .app-section, .indicator-section, .components-section, .closing-section"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}