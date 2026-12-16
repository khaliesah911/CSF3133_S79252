// Display the current year automatically in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation menu after a navigation link is selected.
const navMenu = document.getElementById("mainNav");
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

// Validate the booking form and show a success alert and toast.
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (!bookingForm.checkValidity()) {
    bookingForm.classList.add("was-validated");
    document.getElementById("successAlert").classList.add("d-none");
    return;
  }

  bookingForm.classList.add("was-validated");
  document.getElementById("successAlert").classList.remove("d-none");
  bootstrap.Toast.getOrCreateInstance(document.getElementById("bookingToast")).show();
});
