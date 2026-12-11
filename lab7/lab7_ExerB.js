
// Get all form elements
const membershipForm = document.getElementById("membership-form");

const formFields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar elements
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const successMessage = document.getElementById("success-message");


// Function to update form completion progress
function updateProgress() {

    let completedFields = 0;

    // Count the fields that have been filled
    formFields.forEach((field) => {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate percentage
    const percentage = (completedFields / formFields.length) * 100;

    // Update progress bar width
    progressFill.style.width = percentage + "%";

    // Display percentage text
    progressText.textContent = percentage + "% Completed";

    // Show message when all fields are completed
    if (percentage === 100) {

        successMessage.hidden = false;

    } else {

        successMessage.hidden = true;

    }
}


// Listen for changes in every form field
formFields.forEach((field) => {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// Handle form submission
membershipForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (membershipForm.checkValidity()) {

        alert("Thank you for joining KampusFit Club!");

        membershipForm.reset();

        updateProgress();

    } else {

        membershipForm.reportValidity();

    }

});


// Initialize progress bar
updateProgress();
