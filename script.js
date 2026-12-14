const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const tabs = document.querySelectorAll(".menu-tabs button");
const cards = document.querySelectorAll(".menu-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const category = tab.dataset.category;
    cards.forEach((card) => {
      const visible = category === "all" || card.dataset.category === category;
      card.classList.toggle("hidden", !visible);
    });
  });
});

const dateInput = document.querySelector('input[type="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

const bookingForm = document.querySelector("#booking-form");
const toast = document.querySelector(".toast");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
});
