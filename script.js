// script.js

function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  const isHidden = menu.classList.toggle('hidden');
  if (!isHidden) {
    menu.classList.remove('animate-fade-in');
    void menu.offsetWidth;
    menu.classList.add('animate-fade-in');
  } else {
    menu.classList.remove('animate-fade-in');
  }
}

function openModal() {
  const modal = document.getElementById('videoModal');
  const video = document.getElementById('replayVideo');
  modal.classList.remove('hidden');
  video.currentTime = 0;
  video.play();
}

function closeModal() {
  const modal = document.getElementById('videoModal');
  const video = document.getElementById('replayVideo');
  modal.classList.add('hidden');
  video.pause();
}

function toggleNews(button) {
  const content = button.nextElementSibling;
  const arrow = button.querySelector('.arrow');

  content.classList.toggle('hidden');
  arrow.classList.toggle('rotate-180');
}
let slideIndex = 0;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName("slides");
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slides[slideIndex].style.display = "block";
}


