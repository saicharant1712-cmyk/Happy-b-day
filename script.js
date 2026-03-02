// --- CUSTOMIZE THESE ---
const birthdayName = "Kanasu";
const birthdayYear = "14";
const slideDuration = 4000; // 4 seconds per slide

// Update text on page
document.getElementById('display-name').innerText = `Happy Birthday, ${birthdayName}!`;
document.getElementById('display-age').innerText = `Happy ${birthdayYear}th Birthday`;

// Auto-Transition Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Start the sequence
setInterval(nextSlide, slideDuration);
