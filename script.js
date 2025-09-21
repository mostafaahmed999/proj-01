// زر التمرير السلس
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// فورم التواصل
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("شكراً! تم إرسال رسالتك 🚀");
});
