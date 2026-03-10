/**
 * Main JavaScript File
 * Handles Mobile Menu Toggle, smooth scrolling, FAQ Accordions, and minimal slider interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Menu Toggle ---
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
      }
    });

    // Close menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // --- FAQ Accordion ---
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const currentItem = question.parentElement;
      const isActive = currentItem.classList.contains('active');

      // Close all other FAQs (optional, typical accordion behavior)
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        currentItem.classList.add('active');
      }
    });
  });

  // --- Simple Drag to Scroll for Video Slider (Desktop) ---
  const slider = document.querySelector('.video-slider');
  let isDown = false;
  let startX;
  let scrollLeft;

  if (slider) {
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.style.cursor = 'grabbing';
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.style.cursor = '';
    });
    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.style.cursor = '';
    });
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      // Depending on RTL/LTR, scrolling direction might differ visually, 
      // but subtraction is standard. Multiplier adjust drag speed.
      const walk = (x - startX) * 2; 
      
      // Handle RTL drag direction correctly
      const dir = document.documentElement.getAttribute('dir');
      if (dir === 'rtl') {
          slider.scrollLeft = scrollLeft + walk;
      } else {
          slider.scrollLeft = scrollLeft - walk;
      }
    });
  }
});
