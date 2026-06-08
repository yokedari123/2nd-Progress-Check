// Alert message when button is clicked
function showMessage() {
  alert("Thank you for visiting my portfolio! I'll get back to you soon. 😊");
}

// Smooth scroll to contact section
function scrollToContact() {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Animate skill bars when they scroll into view
const skillBars = document.querySelectorAll('.skill-bar');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth + '%';
    }
  });
}, { threshold: 0.4 });

skillBars.forEach(bar => observer.observe(bar));