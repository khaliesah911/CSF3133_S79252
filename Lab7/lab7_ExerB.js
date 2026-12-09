// Update the form completion progress based on the four required fields.
const membershipForm = document.getElementById("membership-form");
const formFields = membershipForm.querySelectorAll("input, select");
const formProgress = document.getElementById("form-progress");
const progressText = document.getElementById("progress-text");
const readyMessage = document.getElementById("ready-message");
const progressContainer = document.querySelector(".progress-container");
const formMessage = document.getElementById("form-message");

function updateFormProgress() {
    let completedFields = 0;

    // Count a field when it contains a value.
    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    // There are four fields, so each completed field is worth 25%.
    const percentage = completedFields * 25;

    formProgress.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    progressContainer.setAttribute("aria-valuenow", percentage);

    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing, selection changes and fields being cleared.
formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Demonstration submit handler; browser required-field validation still applies.
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "Thank you! Your registration has been submitted.";
});
