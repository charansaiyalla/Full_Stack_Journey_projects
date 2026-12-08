document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile navigation toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight active navigation link when clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Contact form validation and mailto handling
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    function setFieldError(input, errorElement, message) {
      errorElement.textContent = message;
      if (message) {
        input.classList.add("input-invalid");
      } else {
        input.classList.remove("input-invalid");
      }
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let isValid = true;

      if (name.length < 2) {
        setFieldError(nameInput, nameError, "Please enter at least 2 characters for your name.");
        isValid = false;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      if (!isValidEmail(email)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address.");
        isValid = false;
      } else {
        setFieldError(emailInput, emailError, "");
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, subjectError, "Please enter a subject (at least 3 characters).");
        isValid = false;
      } else {
        setFieldError(subjectInput, subjectError, "");
      }

      if (message.length < 10) {
        setFieldError(messageInput, messageError, "Please enter a message (at least 10 characters).");
        isValid = false;
      } else {
        setFieldError(messageInput, messageError, "");
      }

      if (!isValid) {
        formStatus.textContent = "Please fix the errors above before submitting.";
        formStatus.className = "form-status error";
        return;
      }

      const mailtoSubject = encodeURIComponent(subject);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      const mailtoLink = `mailto:charanysai1307@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formStatus.textContent =
        "Validation passed! Opening your default email client to send the message.";
      formStatus.className = "form-status success";

      window.location.href = mailtoLink;
      contactForm.reset();
    });
  }
});
