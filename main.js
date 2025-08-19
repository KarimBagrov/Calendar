
const monthYearEl = document.getElementById('month-year');
const daysContainer = document.getElementById('calendar-days'); // сюда будут выводиться дни месяца
const dayMamesContainer = document.querySelector('.calendar__day-names'); // сюда выводятся имена дней недели
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let months = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

let numDays = [
  "Пн",
  "Вт",
  "Ср",
  "Чт",
  "Пт",
  "Сб",
  "Вс",
];

let currentDate = new Date(); 

// Функция для рендера заголовков дней недели
const renderDayName = () => {
  dayMamesContainer.innerHTML = numDays.map(day => `<span>${day}</span>`).join('');
};

// Основная функция для построения календаря
const renderCalendar = () => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Показываем месяц и год в шапке
  monthYearEl.textContent = `${months[month]} ${year}`;

  // Начало первой недели месяца
  const firstDay = (new Date(year, month).getDay() + 6) % 7;

  // Количество дней в месяце
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Очищаем календарь
  daysContainer.innerHTML = '';

  // Заполняем ячейки пустыми ячейками для выравнивания начала месяца
  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += '<span class="calendar__day-hidden"></span>';
  }

  // Заполняем дни месяца
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === new Date().getDate() && 
                   month === new Date().getMonth() &&
                   year === new Date().getFullYear();
    
    daysContainer.innerHTML += `<span class="${isToday ? 'today' : ''}">${day}</span>`;
  }
};

// Функция изменения месяца
const changeMonth = (delta) => {
  currentDate.setMonth(currentDate.getMonth() + delta);
  renderCalendar();
};

// Подписываем обработчики кнопок
prevBtn.addEventListener('click', () => changeMonth(-1));
nextBtn.addEventListener('click', () => changeMonth(1));

// Изначально показываем календарь
renderDayName();
renderCalendar();
