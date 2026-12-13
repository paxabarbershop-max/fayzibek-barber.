const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const dateInput = document.getElementById('bookingDate');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localDate;

const timeSelect = document.getElementById('timeSelect');
for (let hour = 10; hour <= 22; hour++) {
  const option = document.createElement('option');
  option.value = `${String(hour).padStart(2, '0')}:00`;
  option.textContent = option.value;
  timeSelect.appendChild(option);
}

document.querySelectorAll('[data-booking-kind]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.getElementById('serviceSelect');
    select.value = 'Обучение с нуля';
  });
});

const form = document.getElementById('bookingForm');
const successPanel = document.getElementById('successPanel');
const telegramSend = document.getElementById('telegramSend');
const instagramSend = document.getElementById('instagramSend');
const resetForm = document.getElementById('resetForm');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    'Здравствуйте! Хочу записаться к Fayzibek Barber.',
    `Имя: ${data.get('name')}`,
    `Контакт: ${data.get('contact')}`,
    `Услуга: ${data.get('service')}`,
    `Дата: ${data.get('date')}`,
    `Время: ${data.get('time')}`,
    data.get('comment') ? `Комментарий: ${data.get('comment')}` : ''
  ].filter(Boolean).join('\n');

  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent('https://instagram.com/fayzibek_barber')}&text=${encodeURIComponent(message)}`;
  telegramSend.href = shareUrl;
  instagramSend.href = 'https://ig.me/m/fayzibek_barber';

  [...form.querySelectorAll('label, .submit-btn, .form-privacy')].forEach(el => el.hidden = true);
  successPanel.hidden = false;
  successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

resetForm.addEventListener('click', () => {
  form.reset();
  [...form.querySelectorAll('label, .submit-btn, .form-privacy')].forEach(el => el.hidden = false);
  successPanel.hidden = true;
});
