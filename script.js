
document.addEventListener("DOMContentLoaded", function () {
    console.log("Save Innocent Souls Foundation is ready!");

    const donateButtons = document.querySelectorAll(".donate-btn");

    donateButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            alert("Thank you for choosing to support Save Innocent Souls Foundation!");
        });
    });
});
