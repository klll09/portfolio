document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll('.reveal');
  
  // Create an intersection observer for on-scroll reveal effects
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { 
        e.target.classList.add('visible'); 
        io.unobserve(e.target); 
      }
    });
  }, { 
    threshold: 0.08, 
    rootMargin: '0px 0px -36px 0px' 
  });

  reveals.forEach(el => io.observe(el));

  // Sequenced entrance animations for the Hero section elements
  document.querySelectorAll('#hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 80 + i * 140);
  });
});