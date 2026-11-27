const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }
});

const joinForm = document.querySelector("#join-form");
const formMessage = document.querySelector("#form-message");

if (joinForm && formMessage) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

    if (!joinForm.reportValidity()) {
      return;
    }

    const name = new FormData(joinForm).get("name").trim();
    formMessage.textContent = `Thanks, ${name}! Your details are ready — please contact the club team to complete registration.`;
    joinForm.reset();
  });
}
