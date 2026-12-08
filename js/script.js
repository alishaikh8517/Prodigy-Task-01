// Wait for the DOM content to fully load
document.addEventListener('DOMContentLoaded', function () {
  // Select the navbar element
  const navbar = document.querySelector('.navbar');

  // Change navbar style when scrolling
  window.addEventListener('scroll', function () {
    // If scrolled more than 50px from top, add 'scrolled' class
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile hamburger menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    // Toggle mobile menu open/close on button click
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when a navigation link is clicked
    const links = navLinks.querySelectorAll('.nav-link');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('active');
      });
    });
  }
});
