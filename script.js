function toggleMode() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  const btn = document.querySelector(".toggle");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

function showAlert() {
  alert("Message sent successfully!");
  return false;
}
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('Subject').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const privacy = document.getElementById('privacy').checked;

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName || !lastName || !email || !message) {
        alert("Please fill out all required fields!");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email!");
        return;
    }

    if (!privacy) {
        alert("You must agree to the Privacy Policy!");
        return;
    }

    // All good
    alert("Message Sent!");
    document.getElementById('contactForm').reset();
});

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}



