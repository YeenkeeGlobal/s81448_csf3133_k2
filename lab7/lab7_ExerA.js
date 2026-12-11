// 1. Automatic Slideshow

const slides = document.querySelectorAll(".slide");
const slideCaption = document.getElementById("slide-caption");

const slideCaptions = [
    "Beach clean-up",
    "Tree planting",
    "Recycling booth"
];

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === index);
    });

    if (slideCaption) {
        slideCaption.textContent = slideCaptions[index];
    }
}

if (slides.length > 0) {

    showSlide(currentSlide);

    // Change slide every 3 seconds
    setInterval(() => {

        currentSlide = (currentSlide + 1) % slides.length;

        showSlide(currentSlide);

    }, 3000);
}


// 2. Volunteer Registration Progress Bar

const joinButton = document.getElementById("join-button");
const resetButton = document.getElementById("reset-button");

const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const fullMessage = document.getElementById("full-message");

const maximumVolunteers = 10;

let registeredVolunteers = 0;


// Update Progress
function updateProgress() {

    const percentage =
        (registeredVolunteers / maximumVolunteers) * 100;

    progressFill.style.width = percentage + "%";

    progressText.textContent =
        percentage + "% registered (" +
        registeredVolunteers + " of " +
        maximumVolunteers + " volunteers)";

    progressTrack.setAttribute("aria-valuenow", percentage);


    // Check whether registration is full
    if (registeredVolunteers >= maximumVolunteers) {

        fullMessage.hidden = false;

        joinButton.disabled = true;

    } else {

        fullMessage.hidden = true;

        joinButton.disabled = false;
    }
}


// Join Button
joinButton.addEventListener("click", () => {

    if (registeredVolunteers < maximumVolunteers) {

        registeredVolunteers++;

        updateProgress();
    }

});


// Reset Button
resetButton.addEventListener("click", () => {

    registeredVolunteers = 0;

    updateProgress();

});


// 3. FAQ Accordion

const faqQuestions =
    document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        const isExpanded =
            question.getAttribute("aria-expanded") === "true";

        question.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        answer.hidden = isExpanded;

    });

});


// Initial Progress Display
updateProgress();