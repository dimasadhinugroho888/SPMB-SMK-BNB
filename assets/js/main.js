// Ubah navbar jadi gelap saat di-scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) navbar.classList.add('bg-dark');
  else navbar.classList.remove('bg-dark');
});
