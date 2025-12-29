import Swiper from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function swi() {
  let swiper = new Swiper(".mySwiper", {

    slidesPerView: 4,
    spaceBetween: 10,
    freeMode: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    autoplay: {
      delay: 100,
      disableOnInteraction: false,
    },
    breakpoints: {
      601: {
        slidesPerView: 6,
      },
      950: {
        slidesPerView: 5,
      },
    },
  });

  let swiper_2 = new Swiper(".mySwiper_2", {
    autoplay: {
      delay: 1000,
    },
    slidesPerView: 1,
    spaceBetween: 7,
    freeMode: true,
    breakpoints: {
      601: {
        slidesPerView: 1,
      },
      950: {
        direction: "vertical",
        slidesPerView: 5,
      },
    },
  });

  return { swiper, swiper_2 };
}

// export function updateSwipers() {
//   swiper.update();
//   swiper_2.update();
