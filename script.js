/* ================= NAVBAR TOGGLE ================= */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("show");
  });
});

/* ================= STICKY NAV ================= */
const navbar = document.querySelector(".navbar");
window.addEventListener(
  "scroll",
  () => navbar?.classList.toggle("scrolled", window.scrollY > 20),
  { passive: true }
);

/* ================= DARK MODE ================= */
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
});

/* ================= CONTACT FORM ================= */
const contactForm = document.getElementById("contactForm");
const successBox = document.getElementById("formSuccess");

contactForm?.addEventListener("submit", async e => {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const btn = contactForm.querySelector("button");

  if (!name.value || !validateEmail(email.value) || !message.value) return;

  btn.disabled = true;
  btn.classList.add("loading");
  btn.innerHTML = "Sending...";

  // 👉 reCAPTCHA v3 ready (enable when backend exists)
  // grecaptcha.execute("YOUR_SITE_KEY", { action: "submit" }).then(token => {})

  await new Promise(r => setTimeout(r, 1200));

  contactForm.style.display = "none";
  successBox.style.display = "block";

  btn.disabled = false;
});

/* ================= FORM HELPERS ================= */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ================= ANIMATED COUNTERS ================= */
const counters = document.querySelectorAll(".counter");

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = +el.dataset.target;
        let current = 0;
        const step = Math.max(1, target / 120);

        const update = () => {
          current += step;
          el.textContent = current < target ? Math.floor(current) : target;
          if (current < target) requestAnimationFrame(update);
        };

        update();
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach(c => counterObserver.observe(c));
}

/* ================= TESTIMONIAL AUTO SLIDER ================= */
const testimonialCards = document.querySelectorAll(".testimonial-card");
let testimonialIndex = 0;

function showTestimonial(index) {
  testimonialCards.forEach(t => t.classList.remove("active"));
  testimonialCards[index]?.classList.add("active");
}

if (testimonialCards.length) {
  showTestimonial(testimonialIndex);

  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
    showTestimonial(testimonialIndex);
  }, 3000); // stays 3s
}

/* ================= SWIPE TESTIMONIALS ================= */
let startX = 0;
const testimonialsWrap = document.querySelector(".testimonials");

testimonialsWrap?.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

testimonialsWrap?.addEventListener("touchend", e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    testimonialIndex =
      diff > 0
        ? (testimonialIndex + 1) % testimonialCards.length
        : (testimonialIndex - 1 + testimonialCards.length) %
          testimonialCards.length;
    showTestimonial(testimonialIndex);
  }
});

/* ================= VIDEO MODAL ================= */
const videoBtns = document.querySelectorAll(".video-btn");
const videoModal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");

videoBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    videoFrame.src = `${btn.dataset.video}?autoplay=1`;
    videoModal?.classList.add("show");
  });
});

videoModal?.addEventListener("click", e => {
  if (e.target === videoModal) {
    videoModal.classList.remove("show");
    videoFrame.src = "";
  }
});

/* ================= SCROLL REVEAL ================= */
document.documentElement.classList.remove("no-js");

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add("active"));
}

/* ================= SEO SCHEMA ================= */
const schema = {
  "@context": "https://schema.org",
  "@type": "ConstructionCompany",
  name: "BuildRight Construction",
  url: "https://yourwebsite.com",
  logo: "https://yourwebsite.com/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+233000000000",
    contactType: "customer service"
  }
};

const schemaScript = document.createElement("script");
schemaScript.type = "application/ld+json";
schemaScript.textContent = JSON.stringify(schema);
document.head.appendChild(schemaScript);
