export function initAccordeon() {
const accordion = document.querySelector(".accordion");

accordion.querySelectorAll(".accordion__item").forEach((item) => {
  const btn = item.querySelector(".accordion__header");
  const content = item.querySelector(".accordion__content");

  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    if (isOpen) {
      item.classList.remove("active");
      content.style.maxHeight = null;
      btn.setAttribute("aria-expanded", "false");
    } else {
      item.classList.add("active");
      content.style.maxHeight = content.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});
}
