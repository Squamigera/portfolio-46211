// Меню на телефоне: открыть, закрыть, закрыть после выбора пункта
const menu = document.getElementById('menu');
const toggler = document.querySelector('.navbar-toggler');
const setMenu = (open) => {
  menu.classList.toggle('show', open);
  toggler.setAttribute('aria-expanded', open);
};
toggler.addEventListener('click', () => setMenu(!menu.classList.contains('show')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Подсветка текущего раздела в меню
const links = [...document.querySelectorAll('#menu .nav-link')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
const mark = () => {
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  links.forEach((a, i) => a.classList.toggle('active', i === current));
};
addEventListener('scroll', mark, { passive: true });
mark();

// Проверка формы
const form = document.getElementById('feedback');
const showError = (id, text) => {
  document.getElementById(id + '-err').textContent = text;
  document.getElementById(id).setAttribute('aria-invalid', text !== '');
  return text === '';
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const okName = showError('name', name ? '' : 'Введите имя');
  const okEmail = showError('email', !email.includes('@') ? 'В адресе должен быть знак @'
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Проверьте адрес: например, name@mail.ru');
  const okMessage = showError('message', message ? '' : 'Напишите сообщение');
  const done = document.getElementById('done');
  done.textContent = '';
  if (!(okName && okEmail && okMessage)) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  // Сервера у сайта нет, поэтому письмо готовится в почтовой программе посетителя
  const to = document.querySelector('a[href^="mailto:"]').getAttribute('href');
  location.href = to + '?subject=' + encodeURIComponent('Сообщение с сайта от ' + name)
    + '&body=' + encodeURIComponent(message + '\n\nОтветить: ' + email);
  done.textContent = 'Письмо готово. Отправьте его в открывшейся почтовой программе.';
});
