
// ===============================
// JAVASCRIPT FUNCTIONALITY
// ===============================

// Display welcome message
function welcomeMessage() {
    alert("Welcome to My Personal Portfolio Website!");
}

// Display current date
function displayDate() {
    let today = new Date();

    let date = today.toLocaleDateString();

    let dateElement = document.getElementById("resume-date");

    if (dateElement) {
        dateElement.innerHTML = date;
    }
}

// Run JavaScript function
displayDate();


// ===============================
// JQUERY FUNCTIONALITY
// ===============================

$(document).ready(function () {

    // Change heading color on hover
    $(".resume-heading h1, .biodata-heading h1").hover(
        function () {
            $(this).css("color", "#b084e8");
        },
        function () {
            $(this).css("color", "#7652a8");
        }
    );

    // Smooth card appearance
    $(".resume-card, .biodata-card").hide().fadeIn(1000);

    // Button click effect
    $(".btn").click(function () {
        console.log("Navigation button clicked!");
    });

});
