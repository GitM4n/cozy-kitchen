import "../css/style.css";
import { initSlider } from "./slider.js";
import { initAccordeon } from "./accordion.js";
import { initForm } from "./form.js";
import { initModal } from "./modal.js";

document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  initAccordeon();
  initForm();
  initModal();
});
