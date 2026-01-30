// Устанавливаем текущую дату
const dateEl = document.getElementById("current-date");
const now = new Date();
const options = { weekday: "long", day: "numeric", month: "long" };
dateEl.textContent =
  now.toLocaleDateString("ru-RU", options) + ` · неделя ${getWeekDayShort(now)}`;

function getWeekDayShort(d) {
  const arr = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  return arr[d.getDay()];
}

// Локальное хранилище для чекбоксов (ключ на каждый день)
const STORAGE_KEY_PREFIX = "vit-skin-tracker-";

// сегодня как YYYY-MM-DD
const todayKey = new Date().toISOString().slice(0, 10);
const storageKey = STORAGE_KEY_PREFIX + todayKey;

// Загрузка состояния
const checkboxes = Array.from(
  document.querySelectorAll('input[type="checkbox"]')
);

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return;
  try {
    const obj = JSON.parse(saved);
    checkboxes.forEach((cb) => {
      if (obj.hasOwnProperty(cb.id)) {
        cb.checked = !!obj[cb.id];
      }
    });
  } catch (e) {
    console.error("Ошибка парсинга сохранённого состояния", e);
  }
}

function saveState() {
  const obj = {};
  checkboxes.forEach((cb) => {
    obj[cb.id] = cb.checked;
  });
  localStorage.setItem(storageKey, JSON.stringify(obj));
}

// Подписываемся на изменения
checkboxes.forEach((cb) => {
  cb.addEventListener("change", saveState);
});

// Сброс только для сегодняшнего дня
const resetBtn = document.getElementById("reset-today");
resetBtn.addEventListener("click", () => {
  checkboxes.forEach((cb) => (cb.checked = false));
  localStorage.removeItem(storageKey);
});

// Переключение вкладок дней недели
const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
const dayPanels = Array.from(document.querySelectorAll(".day-panel"));

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const day = btn.dataset.day;
    tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
    dayPanels.forEach((panel) =>
      panel.classList.toggle("active", panel.dataset.day === day)
    );
  });
});

// Авто‑выбор вкладки по сегодняшнему дню
function activateTodayTab() {
  const dayIndex = now.getDay(); // 0 - Вс, 1 - Пн ...
  const map = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const todayCode = map[dayIndex];

  const btn = tabButtons.find((b) => b.dataset.day === todayCode);
  const panel = dayPanels.find((p) => p.dataset.day === todayCode);

  if (btn && panel) {
    tabButtons.forEach((b) => b.classList.remove("active"));
    dayPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    panel.classList.add("active");
  }
}

// Инициализация
activateTodayTab();
loadState();
