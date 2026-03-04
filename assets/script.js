const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

let currentIndex = 0;

// DOM elements
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner > p");
const dotsContainer = document.querySelector("#banner .dots");
const leftArrow = document.querySelector(".arrow_left");
const rightArrow = document.querySelector(".arrow_right");

// event listener sur les flèches
leftArrow.addEventListener("click", goPrev);
rightArrow.addEventListener("click", goNext);

// Création des dots
slides.forEach((_, idx) => {
	const dot = document.createElement("div");
	dot.classList.add("dot");
	if (idx === 0) dot.classList.add("dot_selected");
	dotsContainer.appendChild(dot);
});

const allDots = document.querySelectorAll(".dots .dot");

// Gestion de l'affichage (img, text, dots)
function render() {
	bannerImg.src = `./assets/images/slideshow/${slides[currentIndex].image}`;
	bannerText.innerHTML = slides[currentIndex].tagLine;

	const selected = document.querySelector(".dot.dot_selected");
	if (selected) selected.classList.remove("dot_selected");
	allDots[currentIndex].classList.add("dot_selected");
}

// Slide suivant
function goNext() {
	if (currentIndex < slides.length - 1) currentIndex++
	else currentIndex = 0
	render();
}

// Slide précédent
function goPrev() {
	if (currentIndex > 0) currentIndex--
	else currentIndex = slides.length - 1
	render();
}