// Navigation
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Hero carousel — change image, headline and supporting copy.
const slides = [
  { image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=2000&q=85', title: 'Everything digital.<br><em>One trusted place.</em>', copy: 'From important online applications to everyday printing, we make technology work easier for you.' },
  { image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85', title: 'Your work deserves<br><em>a smoother way.</em>', copy: 'Get practical help with documents, forms, printing and the digital tasks on your to-do list.' },
  { image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2000&q=85', title: 'Local support.<br><em>Digital confidence.</em>', copy: 'Friendly assistance for students, families, job seekers and small businesses.' }
];
let slideIndex = 0;
const hero = document.querySelector('.hero');
const heroTitle = document.querySelector('.hero h1');
const heroCopy = document.querySelector('.hero-content>p');
const dots = [...document.querySelectorAll('.hero-dots button')];
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  hero.style.backgroundImage = `linear-gradient(90deg,rgba(5,29,37,.91),rgba(7,37,43,.62) 52%,rgba(7,37,43,.18)),url("${slides[slideIndex].image}")`;
  heroTitle.innerHTML = slides[slideIndex].title;
  heroCopy.textContent = slides[slideIndex].copy;
  dots.forEach((dot, i) => dot.classList.toggle('selected', i === slideIndex));
  document.querySelector('.hero-index b').textContent = `0${slideIndex + 1}`;
}
document.querySelector('.hero-arrow.prev').addEventListener('click', () => showSlide(slideIndex - 1));
document.querySelector('.hero-arrow.next').addEventListener('click', () => showSlide(slideIndex + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

// Testimonial slider (sample content; replace with genuine customer feedback).
const reviews = [
  { quote: 'The team explained the process clearly and helped me prepare all the documents I needed. A very convenient experience.', name: 'Guest customer', role: 'Local customer' },
  { quote: 'It was easy to get my documents printed and scanned. The service was helpful and the steps were explained properly.', name: 'Student customer', role: 'Sample review' },
  { quote: 'A convenient place for everyday digital work. I appreciated the clear communication about the process and charges.', name: 'Community customer', role: 'Sample review' }
];
let reviewIndex = 0;
function showReview(i) {
  reviewIndex = (i + reviews.length) % reviews.length;
  document.getElementById('quoteText').textContent = reviews[reviewIndex].quote;
  document.getElementById('quoteName').textContent = reviews[reviewIndex].name;
  document.getElementById('quoteRole').textContent = reviews[reviewIndex].role;
}
document.getElementById('testPrev').addEventListener('click', () => showReview(reviewIndex - 1));
document.getElementById('testNext').addEventListener('click', () => showReview(reviewIndex + 1));

// Demo form: validates input and opens a prefilled WhatsApp message only after
// the owner replaces the placeholder number below with the cafe's real number.
const WHATSAPP_NUMBER = ''; // Example: 919876543210 (country code + number, no +)
document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const phone = form.get('phone').trim();
  const service = form.get('service');
  const message = form.get('message').trim();
  const status = document.getElementById('formStatus');
  if (!name || !phone || !service) {
    status.textContent = 'Please complete your name, mobile number and service.';
    return;
  }
  const body = `Hello NextGen Cyber Cafe,%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADetails: ${encodeURIComponent(message || 'Please contact me about this service.')}`;
  if (WHATSAPP_NUMBER) {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${body}`, '_blank', 'noopener');
    status.textContent = 'Your request is ready to send in WhatsApp.';
  } else {
    status.textContent = 'Demo mode: add your WhatsApp number in script.js to receive real service requests.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500));
