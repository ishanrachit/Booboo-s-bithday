const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");

const gift = document.getElementById("gift");

const starwarsAudio = document.getElementById("starwarsAudio");
const birthdayAudio = document.getElementById("birthdayAudio");

gift.addEventListener("click", () => {
  slide1.classList.remove("active");
  slide2.classList.add("active");

  starwarsAudio.currentTime = 0;
  starwarsAudio.play();

  // Transition AFTER crawl finishes
  setTimeout(() => {
    slide2.classList.remove("active");
    slide3.classList.add("active");

    starwarsAudio.pause();
    birthdayAudio.currentTime = 0;
    birthdayAudio.play();
  }, 72000); // synced with crawl animation
});
