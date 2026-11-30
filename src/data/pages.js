// Ссылка на расписание (бот) — вставьте свою
export const BOT_URL = "https://t.me/rec_media_schedule_bot";

// icon — имя иконки из components/Icon.jsx, label — маленькая подпись над названием
export const PAGES = [
  { path: "checklist",  icon: "check",    label: "Перед собранием", title: "Чек-лист перед началом собрания", desc: "Пошаговый список с отметками" },
  { path: "equipment",  icon: "sliders",  label: "Справочник",      title: "Оборудование Rec-church", desc: "Что есть и где что лежит" },
  { path: "connection", icon: "plug",     label: "Инструкция",      title: "Подключение оборудования", desc: "Как всё соединить" },
  { path: "patching",   icon: "table",    label: "Звук",            title: "Таблица подключения звука", desc: "Входы и выходы микшера" },
  { path: "cutting",    icon: "scissors", label: "После собрания",  title: "Обрезка собраний", desc: "YouTube и Mave" },
  { path: "schedule",   icon: "calendar", label: "Команда",         title: "Расписание команды", desc: "Откроется бот" },
];
