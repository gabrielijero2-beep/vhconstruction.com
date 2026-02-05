document.addEventListener("DOMContentLoaded", () => {

  /* ================= AUTO SLIDER ================= */
  const cards = document.querySelectorAll(".testimonial-card");
  let index = 0;

  function showTestimonial(i) {
    cards.forEach(card => card.classList.remove("active"));
    cards[i].classList.add("active");
  }

  if (cards.length > 0) {
    showTestimonial(index);

    setInterval(() => {
      index = (index + 1) % cards.length;
      showTestimonial(index);
    }, 3000); // ⏱ stays visible for 3 seconds
  }

  /* ================= TESTIMONIAL MODAL ================= */
  const modal = document.getElementById("testimonialModal");
  const modalImg = document.getElementById("modalClientImage");
  const modalName = document.getElementById("modalClientName");
  const modalRole = document.getElementById("modalClientRole");
  const modalStory = document.getElementById("modalClientStory");
  const closeBtn = modal.querySelector(".close-modal");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      modalImg.src = card.querySelector("img").src;
      modalName.textContent = card.dataset.name;
      modalRole.textContent = card.dataset.role;
      modalStory.textContent = card.dataset.story;

      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) closeBtn.click();
  });

  /* ================= REVEAL ================= */
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
});
