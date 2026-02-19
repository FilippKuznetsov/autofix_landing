const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Danke! Wir melden uns bald bei Ihnen.");
  form.reset();
});
