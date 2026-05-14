import { debounce } from "./debounce";

export function initSlider() {
  const slider = document.querySelector(".slider");
  const sliderTrack = slider.querySelector(".slider__items");
  const slides = slider.querySelectorAll(".slider__item");
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");
  const dotsContainer = slider.querySelector(".dots");

  let index = 0;
  let slidesPerView = getSlidesPerView();

  function getSlidesPerView() {
    return window.innerWidth <= 768 ? 1 : 3;
  }

  function maxIndex() {
    return slides.length - slidesPerView;
  }

  function updateSlider() {
    const slide = slides[0];
    const slideWidth = slide.offsetWidth;
    const gap = 16;

    const move = index * (slideWidth + gap);

    sliderTrack.style.transform = `translateX(-${move}px)`;

    updateDots();
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll(".dot");

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function createDots() {
    dotsContainer.innerHTML = "";
    const dotsCount = maxIndex() + 1;

    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.addEventListener("click", () => {
        index = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function next() {
    if (index < maxIndex()) {
      index++;
      updateSlider();
    }
  }

  function prev() {
    if (index > 0) {
      index--;
      updateSlider();
    }
  }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  //обработка touch
  let startX = 0;

  sliderTrack.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  sliderTrack.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;

    if (Math.abs(diff) < 40) return; // защита от случайных движений

    if (diff < 0) next();
    else prev();
  });
  //

  function onResize() {
    const newValue = getSlidesPerView();

    if (newValue === slidesPerView) return;

    slidesPerView = newValue;
    index = 0;
    createDots();
    updateSlider();
  }

  window.addEventListener("resize", debounce(onResize, 300));

  createDots();
  updateSlider();
}
