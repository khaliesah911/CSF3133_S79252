// Automatic Slideshow
let slideIndex = 0;

function showSlides() {
let slides = document.getElementsByClassName("slide");
for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
}

slideIndex++;

if (slideIndex > slides.length) {
    slideIndex = 1;
}

slides[slideIndex - 1].style.display = "block";
setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer Progress Bar
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const fullMessage = document.getElementById("full-message");

function updateProgress() {

bar.style.width = progress + "%";
percentage.textContent = progress + "%";

if (progress == 100) {
    fullMessage.textContent = "Registration full!";
    joinButton.disabled = true;
} else {
    fullMessage.textContent = "";
    joinButton.disabled = false;
}
}

// Increase progress by 10%
joinButton.addEventListener("click", function() {

if (progress < 100) {
    progress += 10;
    updateProgress();
}
});

// Reset progress
resetButton.addEventListener("click", function() {

progress = 0;
updateProgress();
});

// FAQ Collapsible Section
const buttons = document.querySelectorAll(".collapsible");
buttons.forEach(function(button) {
button.addEventListener("click", function() {
    const panel = button.nextElementSibling;
    panel.classList.toggle("open");

});
});