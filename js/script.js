/*
 * Main JavaScript file
 *
 * Provides simple interactivity: a typewriter effect in the hero section
 * and auto‑updating the year in the footer. Additional behaviours such
 * as smooth scrolling can be added here if desired.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Typed effect in hero section
  const typedElement = document.querySelector('.typed-text');
  const phrases = [
    'Software Engineer',
    'Full‑Stack Developer',
    'Problem Solver',
    'Tech Enthusiast'
  ];
  let phraseIndex = 0;
  let letterIndex = 0;
  let typingSpeed = 100;
  let erasingSpeed = 60;
  let delayBetweenPhrases = 2000;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    if (!isDeleting) {
      // Typing
      typedElement.textContent = currentPhrase.substring(0, letterIndex + 1);
      letterIndex++;
      if (letterIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(type, delayBetweenPhrases);
      } else {
        setTimeout(type, typingSpeed);
      }
    } else {
      // Deleting
      typedElement.textContent = currentPhrase.substring(0, letterIndex - 1);
      letterIndex--;
      if (letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, typingSpeed);
      } else {
        setTimeout(type, erasingSpeed);
      }
    }
  }
  type();

  // Update year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 60, // offset for fixed navbar
          behavior: 'smooth'
        });
      }
    });
  });
});