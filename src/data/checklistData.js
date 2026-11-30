/* Данные чек-листа — как в checklist.html.
   Поля задачи: id (уникальный, не менять), type ("required" | "recommended" | "conditional"),
   title, description, steps (строки или { text, img }), note, warning, images.
   Картинки берутся из public/images/ */
export const LABELS = { required: "Обязательно", recommended: "Рекомендуется", conditional: "Условно" };

export const DATA = [
  { title: "До начала служения", tasks: [
    { id: "s1t1", type: "required", title: "Включить компьютер", note: "краказябра" },
    { id: "s1t2", type: "required", title: "Проверить REAPER на наличие ошибок",
      images: [{ src: "2-1.jpg", caption: "Так выглядит программа" }],
      steps: [
        { text: "Если возникает эта ошибка — перезапустить Reaper", img: "2-2.png" },
        { text: "Если после перезапуска не исчезает ошибка — вытащить USB и вставить снова через несколько секунд" },
        { text: "Если не помогло — включить резервный канал ATEM в OBS и сообщить о проблеме", img: "2-3.jpg" },
      ] },
    { id: "s1t3", type: "recommended", title: "Проверить звук в Master REAPER",
      description: "Слева внизу в REAPER должен быть зелёный индикатор уровня", images: ["3-1.png"] },
    { id: "s1t4", type: "required", title: "Запустить OBS и выбрать запланированную трансляцию",
      steps: [
        { text: "Проверить наличие звука на Mixer USB (Reaper)", img: "4-1.jpg" },
        { text: "Если звука нет — перезапустить OBS" },
        { text: "Управлять трансляцией", img: "4-02.jpg" },
        { text: "Выбрать уже запланированную трансляцию и начать", img: "4-2.jpg" },
      ] },
    { id: "s1t5", type: "required", title: "Запустить FreeShow и подготовить тексты песен",
      steps: [
        { text: "Открыть Google Диск: Группа прославления\\TXT и скопировать тексты песен", img: "5-1.png" },
        { text: "В FreeShow создать новое шоу → категория «Песни» → Быстрый ввод песни", img: ["5-2.png", "5-3.png"] },
        { text: "Проверить текст на опечатки/соответствие" },
        { text: "Установить шаблон «Прославление»", img: "5-4.png" },
      ] },
    { id: "s1t6", type: "required", title: "Загрузить баннер YouTube-трансляции",
      steps: [
        { text: "Google Диск: Media\\Banners\\ДД.ММ.ГГГГ — найти баннер нужной даты", img: "6-1.png" },
        { text: "В FreeShow: Обратные отсчёты → Баннер → заменить на новый (Drag&Drop из папки Медиа)", img: "6-2.png" },
      ] },
    { id: "s1t7", type: "conditional", title: "Подготовить презентацию проповедника",
      description: "PDF — импортировать в FreeShow (фото ниже). Другой формат — по шагам:",
      images: ["7-1.PNG", "7-2.PNG"],
      steps: [
        { text: "Сохранить слайды PowerPoint в формате JPEG/JPG" },
        { text: "В FreeShow создать пустое шоу типа «Презентация»", img: ["7-3.png", "7-4.png"] },
        { text: "Добавить в шоу картинки слайдов (Drag&Drop из папки Медиа)", img: "7-5.png" },
        { text: "В режиме редактирования нажать «Преобразовать фон в медиа» для каждого слайда", img: "7-6.JPG" },
      ],
      note: "Если есть презентация" },
    { id: "s1t8", type: "conditional", title: "Подготовить стихи из конспекта проповеди",
      steps: [{ text: "FreeShow: Священное Писание → Преобразовать в шоу", img: "8-1.png" }],
      note: "Если есть конспект" },
  ] },
  { title: "За 10 минут до начала", tasks: [
    { id: "s2t1", type: "recommended", title: "Запустить таймер на 10 минут в FreeShow", images: ["14-1.JPG"] },
    { id: "s2t2", type: "required", title: "Выйти в эфир в OBS", images: ["9-1.jpg"] },
  ] },
  { title: "Во время служения", tasks: [
    { id: "s3t1", type: "recommended", title: "Баннер «Время молитвы»",
      description: "Поставить заставку «Время молитвы» в FreeShow", images: ["10-1.png"] },
    { id: "s3t2", type: "required", title: "Запустить запись проповеди в OBS",
      description: "Запустить запись перед началом проповеди", images: ["11-1.JPG"] },
  ] },
  { title: "После служения", tasks: [
    { id: "s4t1", type: "recommended", title: "Высветить QR-код на проектор и в трансляцию",
      description: "В FreeShow запустить слайдшоу на проектор и QR на трансляцию", images: ["13-1.jpg"] },
    { id: "s4t2", type: "required", title: "Завершить трансляцию в OBS", images: ["15-1.jpg"] },
    { id: "s4t3", type: "recommended", title: "Загрузить запись проповеди на Google Диск",
      steps: [
        { text: "Исходный файл: F:\\Записи служений\\ддМесяцГГГГ.mkv", img: "12-1.jpg" },
        { text: "Загрузить на Google Диск: Media\\Проповеди (архив)\\проповеди смонтировать", img: "12-2.png" },
      ] },
  ] },
];
