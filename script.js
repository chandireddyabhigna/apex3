// Image Carousel Logic
let currentSlide = 0;
const slides = document.getElementById("carouselSlides");
const totalSlides = slides.children.length;

function updateCarousel() {
  const width = slides.clientWidth;
  slides.style.transform = `translateX(-${currentSlide * width}px)`;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
}

window.addEventListener("resize", updateCarousel);
updateCarousel();

// Fetch Joke from API
async function getJoke() {
  const jokeBox = document.getElementById("joke-box");
  jokeBox.innerText = "Loading...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeBox.innerHTML = `<strong>${data.setup}</strong><br>${data.punchline}`;
  } catch (error) {
    jokeBox.innerText = "Failed to load joke.";
  }
}
