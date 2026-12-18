const button =
document.getElementById("learnmore");

button.addEventListener("click",function(event) {
    event.preventDefault();
    alert("Thanks for visiting my portfolio!");
    window.location.href = "about.html";
});
const themeButton =
document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");
});