const images = ["ima.ges.jpg", "image..jpg", "image.jpg", "images.jpg"];

const slider = document.getElementById("slider-img");

let i = 0;

const nextBtn = document.getElementById("next");
nextBtn.addEventListener("click", () => {
  i++;

  if (i >= images.length) {
    i = 0;
  }

  slider.src = images[i];
});
const prevBtn = document.getElementById("prev");
prevBtn.addEventListener("click", () => {
  i--;

  if (i < 0) {
    i = images.length - 1;
  }

  slider.src = images[i];
});

setInterval(() => {
  i++;

  if (i >= images.length) {
    i = 0;
  }

  showImage();
}, 3000);
