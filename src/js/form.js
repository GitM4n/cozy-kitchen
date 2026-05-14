import { openModal, closeModal } from "./modal";

export function initForm() {
  const form = document.querySelector("#form");

  if (!form) return;

  const inputs = {
    name: form.querySelector("#name"),
    firstName: form.querySelector("#firstName"),
    lastName: form.querySelector("#email"),
    phone: form.querySelector("#phone"),
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isValid = validateFields(inputs);

    if (!isValid) return;

    openModal();

    form.reset();
  });

  function getErrorElement(input) {
    return document.getElementById(`${input.id}-error`);
  }

  function clearError(input) {
    input.classList.remove("error");
    input.removeAttribute("aria-invalid");

    const error = getErrorElement(input);

    if (error) {
      error.style.display = "none";
      error.textContent = "";
    }
  }

  function showError(input, message) {
    input.classList.add("error");
    input.setAttribute("aria-invalid", "true");

    const error = getErrorElement(input);

    if (error) {
      error.style.display = "block";
      error.textContent = message;
    }
  }

  function validateFields(fields) {
    let isValid = true;

    Object.values(fields).forEach((input) => {
      const value = input.value.trim();

      if (!value) {
        showError(input, "Поле обязательно");
        isValid = false;
      } else {
        clearError(input);
      }
    });

    return isValid;
  }
}
