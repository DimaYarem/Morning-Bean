const page = document.body.dataset.page;

const serviceItems = [
  {
    title: 'Еспресо та класичні кавові напої',
    description: 'Еспресо, американо, капучино, лате та флет уайт із добірного зерна.',
    price: 'від 55 грн',
    tags: ['Кава', 'Класика', 'Щодня']
  },
  {
    title: 'Авторські сезонні напої',
    description: 'Лавандовий лате, карамельний раф, гарбузове капучино та літні cold brew мікси.',
    price: 'від 85 грн',
    tags: ['Сезонне меню', 'Авторські рецепти']
  },
  {
    title: 'Сніданки весь день',
    description: 'Сирники, тости з авокадо, омлети та гранола, доступні протягом усього дня.',
    price: 'від 125 грн',
    tags: ['Сніданки', 'Популярне']
  },
  {
    title: 'Десерти та випічка',
    description: 'Круасани, чизкейки, брауні, банановий хліб і щоденна свіжа випічка.',
    price: 'від 70 грн',
    tags: ['Десерти', 'Свіжа випічка']
  },
  {
    title: 'Напої із собою',
    description: 'Швидке замовлення на виніс для гостей, які цінують час та мобільність.',
    price: 'від 60 грн',
    tags: ['To go', 'Швидко']
  },
  {
    title: 'Бронювання столика',
    description: 'Попередній запис для особистих зустрічей, невеликих свят чи роботи в комфорті.',
    price: 'безкоштовно',
    tags: ['Сервіс', 'За запитом']
  }
];

function setActiveNav() {
  const navLinks = document.querySelectorAll('.site-nav a');
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (
      (page === 'home' && href === 'index.html') ||
      (page === 'services' && href === 'services.html') ||
      (page === 'contacts' && href === 'contacts.html')
    ) {
      link.classList.add('active');
    }
  });
}

function renderServices() {
  const list = document.getElementById('services-list');
  if (!list) return;

  list.innerHTML = serviceItems.map((item) => `
    <article class="card service-card">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span class="price">${item.price}</span>
      <div class="service-meta">
        ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function initForm() {
  const form = document.getElementById('contact-form');
  const messageBox = document.getElementById('form-message');
  if (!form || !messageBox) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name').toString().trim();
    const email = formData.get('email').toString().trim();
    const topic = formData.get('topic').toString().trim();
    const message = formData.get('message').toString().trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !topic || !message) {
      messageBox.textContent = 'Будь ласка, заповніть усі поля форми.';
      messageBox.className = 'form-message error';
      return;
    }

    if (!emailValid) {
      messageBox.textContent = 'Вкажіть коректну електронну адресу.';
      messageBox.className = 'form-message error';
      return;
    }

    messageBox.textContent = 'Дякуємо! Вашу заявку успішно сформовано. Ми зв’яжемося з вами найближчим часом.';
    messageBox.className = 'form-message success';
    form.reset();
  });
}

function initMobileMenu() {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!button || !nav) return;

  button.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

setActiveNav();
renderServices();
initForm();
initMobileMenu();
