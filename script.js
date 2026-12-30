function showMessage() {
  document.getElementById("message").innerHTML =
    "Welcome Vidhya! Your website is working!";
}

document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you! Your message is submitted.");
    this.reset();
  });
});
