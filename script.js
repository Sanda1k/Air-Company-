// Получаем основные элементы со страницы
const searchForm = document.getElementById('search-form');
const fromInput = document.getElementById('from-city');
const toInput = document.getElementById('to-city');
const dateInput = document.getElementById('flight-date');
const swapBtn = document.getElementById('swap-btn');

const resultsSection = document.getElementById('search-results');
const flightsList = document.getElementById('flights-list');

const bookingModal = document.getElementById('booking-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalRouteInfo = document.getElementById('modal-route-info');
const bookingForm = document.getElementById('booking-form');
const passengerInput = document.getElementById('passenger-name');

// Устанавливаем минимальную и текущую дату вылета на сегодня
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;
dateInput.value = today;

// 1. Обмен городов местами («Откуда» ↔ «Куда»)
swapBtn.addEventListener('click', () => {
  const temp = fromInput.value;
  fromInput.value = toInput.value;
  toInput.value = temp;
});

// 2. Поиск билетов и вывод карточек рейсов
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const from = fromInput.value.trim();
  const to = toInput.value.trim();
  const date = dateInput.value;

  // Формируем 3 варианта рейса для выбранного направления
  const flights = [
    {
      time: '08:30 — 11:45',
      duration: '3 ч 15 мин • Прямой рейс',
      price: '4 900 ₽'
    },
    {
      time: '14:15 — 17:40',
      duration: '3 ч 25 мин • Прямой рейс',
      price: '6 200 ₽'
    },
    {
      time: '20:00 — 23:20',
      duration: '3 ч 20 мин • Прямой рейс',
      price: '5 400 ₽'
    }
  ];

  // Очищаем прошлые результаты и создаём новые карточки
  flightsList.innerHTML = '';

  flights.forEach((flight) => {
    const routeTitle = `${from} — ${to} (${date})`;
    const card = document.createElement('article');
    card.className = 'card';

    card.innerHTML = `
      <h3>${from} — ${to}</h3>
      <p class="card-info">Вылет: ${flight.time}</p>
      <p class="card-info">${flight.duration}</p>
      <p class="card-price">${flight.price}</p>
      <button
        type="button"
        class="btn-secondary book-btn"
        data-route="${routeTitle}"
        data-price="${flight.price}"
      >
        Выбрать билет
      </button>
    `;

    flightsList.appendChild(card);
  });

  // Показываем блок с результатами и плавно прокручиваем к нему
  resultsSection.classList.remove('hidden');
  resultsSection.scrollIntoView({ behavior: 'smooth' });
});

// 3. Открытие модального окна при клике на любую кнопку «Выбрать билет»
document.addEventListener('click', (event) => {
  if (event.target.classList.contains('book-btn')) {
    const route = event.target.dataset.route;
    const price = event.target.dataset.price;

    modalRouteInfo.textContent = `Маршрут: ${route} • Стоимость: ${price}`;
    bookingModal.classList.remove('hidden');
  }
});

// Закрытие модального окна по крестику или клику по фону
closeModalBtn.addEventListener('click', () => {
  bookingModal.classList.add('hidden');
});

bookingModal.addEventListener('click', (event) => {
  if (event.target === bookingModal) {
    bookingModal.classList.add('hidden');
  }
});

// 4. Подтверждение бронирования
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const passenger = passengerInput.value.trim();
  const routeDetails = modalRouteInfo.textContent;

  alert(`Бронь оформлена!\nПассажир: ${passenger}\n${routeDetails}`);

  bookingForm.reset();
  bookingModal.classList.add('hidden');
});