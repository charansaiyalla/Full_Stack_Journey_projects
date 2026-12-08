const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu and highlight active link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Contact form validation and mailto submission
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function checkField(inputId, errorId, isValid, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  error.textContent = isValid ? "" : message;
  input.classList.toggle("invalid", !isValid);
  return isValid;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validName = checkField("name", "name-error", name.length >= 2, "Please enter at least 2 characters.");
  const validEmail = checkField("email", "email-error", emailPattern.test(email), "Please enter a valid email address.");
  const validSubject = checkField("subject", "subject-error", subject.length >= 3, "Please enter at least 3 characters.");
  const validMessage = checkField("message", "message-error", message.length >= 10, "Please enter at least 10 characters.");

  if (!validName || !validEmail || !validSubject || !validMessage) {
    formStatus.textContent = "Please fix the errors above before submitting.";
    formStatus.className = "form-status error";
    return;
  }

  const mailtoBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const mailtoUrl = `mailto:charanysai1307@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

  formStatus.textContent = "Opening your email client to send the message...";
  formStatus.className = "form-status success";

  window.location.href = mailtoUrl;
  contactForm.reset();
});
