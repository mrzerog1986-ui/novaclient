// Kleine Interaktionen für NovaClient Website
document.addEventListener('DOMContentLoaded', () => {
  // Sanftes Einblenden der Feature-Karten
  const cards = document.querySelectorAll('.feature-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach((c, i) => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(16px)';
    c.style.transition = `opacity .5s ease ${i * 0.08}s, transform .5s ease ${i * 0.08}s`;
    io.observe(c);
  });
});
