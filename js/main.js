// Home page: clicking the portrait switches between the photo and the illustration.
const portrait = document.querySelector(".portrait");

if (portrait) {
  const images = portrait.querySelectorAll("img");

  portrait.addEventListener("click", () => {
    images.forEach((image) => {
      image.hidden = !image.hidden;
    });
  });
}
