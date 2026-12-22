const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll(".price-link").forEach(link => {
  link.addEventListener("click", () => {
    const plan = link.dataset.plan;
    const message = document.querySelector('textarea[name="message"]');
    message.value = `I'm interested in the ${plan} package. Please share more details.`;
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiryForm");
form.addEventListener("submit", () => {
  document.getElementById("formNote").textContent =
    "Sending your enquiry… If this is your first FormSubmit submission, check the company inbox for its activation email.";
});
