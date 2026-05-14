let modal;
let closeButtons;
let overlay;

export function initModal() {
  modal = document.querySelector("#modal");

  if (!modal) return;

  closeButtons = modal.querySelectorAll("[data-modal-close]");
  overlay = modal.querySelector(".modal__overlay");

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isModalOpen()) {
      closeModal();
    }
  });

  function isModalOpen() {
    return !modal.classList.contains("hidden");
  }
}

export function openModal() {
  modal.classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

export function closeModal() {
  modal.classList.add("hidden");

  document.body.style.overflow = "";
}
