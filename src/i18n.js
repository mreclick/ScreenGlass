/* ScreenGlass UI localization: English (source) -> Русский / Español.
   English stays in the HTML and JS; this layer translates text nodes and
   the visible attributes, and follows dynamic DOM updates automatically. */
(function () {
  const DICT = {
    ru: {
      // Tray / menu
      "Screen capture is ready": "Захват экрана готов",
      "Hide panel": "Скрыть панель",
      "ScreenGlass menu": "Меню ScreenGlass",
      "Take screenshot": "Сделать скриншот",
      "Settings": "Настройки",
      "Change hotkey": "Изменить горячую клавишу",
      "Translation language": "Язык перевода",
      "Translation service": "Сервис перевода",
      "Launch at login": "Запускать при входе",
      "Quit ScreenGlass": "Выйти из ScreenGlass",
      "Open release page": "Открыть страницу релиза",

      // Settings
      "Capture, OCR and translation": "Захват, OCR и перевод",
      "Back": "Назад",
      "System": "Система",
      "Platform": "Платформа",
      "Session": "Сеанс",
      "Capture": "Захват",
      "Portal": "Портал",
      "Permission": "Разрешение",
      "Request permission": "Запросить разрешение",
      "Refresh": "Обновить",
      "Hotkey": "Горячая клавиша",
      "Screenshot": "Скриншот",
      "Recognition and translation": "Распознавание и перевод",
      "OCR language": "Язык OCR",
      "Auto (system)": "Авто (система)",
      "Auto (all installed)": "Авто (все установленные)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Авто использует все установленные языковые пакеты, поэтому распознаются скриншоты со смешанными языками.",
      "Online OCR fallback": "Онлайн-резерв OCR",
      "helloworld (public test key)": "helloworld (публичный тестовый ключ)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Используется, только если оба локальных движка не нашли текст. Тогда выделенная область загружается на api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Сначала работает встроенный офлайн-движок: без ключа, без сети и со всеми 13 языками меню, включая китайский, японский и корейский. Автоматический режим загружает английский, русский, китайский, японский и корейский; выберите язык, чтобы загрузить только его. Если текст не найден, используется системный движок.",
      "Translate to": "Переводить на",
      "Translation font": "Шрифт перевода",
      "Pixel (ScreenGlass)": "Пиксельный (ScreenGlass)",
      "System font": "Системный шрифт",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Применяется к переведённому тексту и к тексту на скриншоте. Китайский, японский и корейский всегда используют встроенные шрифты Noto.",
      "Saving": "Сохранение",
      "Format": "Формат",
      "Beautify": "Оформление",
      "What does Beautify do?": "Что делает Оформление?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Скругляет углы сохранённого скриншота и делает всё за ними прозрачным — без рамки, полей и тени. Скруглённые экспорты всегда сохраняются в PNG, сам захват не меняется.",
      "Copy after saving": "Копировать после сохранения",
      "Folder": "Папка",
      "Change folder": "Изменить папку",
      "Default": "По умолчанию",
      "Application": "Приложение",
      "Version": "Версия",
      "Identifier": "Идентификатор",
      "Language": "Язык",
      "Interface language": "Язык интерфейса",
      "Releases": "Релизы",
      "Quit": "Выход",

      // Hotkey view
      "Start a capture from any app": "Захват из любого приложения",
      "Press a key or combination": "Нажмите клавишу или сочетание",
      "Press a key or combination…": "Нажмите клавишу или сочетание…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + клавиша или одна клавиша, например Print Screen, Delete или F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + клавиша или одна клавиша, например Print Screen, Delete или F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Буквам и цифрам нужен модификатор. Одиночные клавиши работают для F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, стрелок и медиаклавиш — такая клавиша перехватывается системой.",
      "Use Print Screen": "Использовать Print Screen",
      "Save": "Сохранить",
      "Cancel": "Отмена",
      "Press Save to apply the shortcut.": "Нажмите «Сохранить», чтобы применить сочетание.",
      "Hotkey: {hotkey}": "Горячая клавиша: {hotkey}",

      // Translation language / service views
      "Where recognised text is translated": "Куда переводится распознанный текст",
      "Which engine translates your text": "Какой движок переводит текст",
      "API key": "API-ключ",
      "Paste your API key": "Вставьте API-ключ",
      "Stored locally in settings.json and sent only to the selected service.":
        "Хранится локально в settings.json и отправляется только выбранному сервису.",
      "Save key": "Сохранить ключ",
      "Google and MyMemory work without an API key.": "Google и MyMemory работают без API-ключа.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Бесплатно, без API-ключа. Если первый адрес Google ограничен, используется второй.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Бесплатно, без API-ключа. Анонимно — около 5 000 символов в день.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Бесплатный тариф: создайте API-ключ DeepL (оканчивается на :fx) и вставьте ниже.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Бесплатный тариф: создайте API-ключ Яндекс Перевод и вставьте ниже.",

      // Panel dynamic texts
      "Running": "Работает",
      "Error": "Ошибка",
      "No access": "Нет доступа",
      "Tray mode": "Режим трея",
      "No screen access": "Нет доступа к экрану",
      "Browser preview": "Предпросмотр в браузере",
      "Could not load settings: {error}": "Не удалось загрузить настройки: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Оформление всегда сохраняет PNG, чтобы скруглённые углы оставались прозрачными",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Системный языковой пакет OCR не найден. Встроенный офлайн-движок всё равно распознаёт текст, включая китайский, японский и корейский.",
      "Installed OCR language packs are listed in the desktop app.":
        "Установленные языковые пакеты OCR отображаются в приложении.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Установлено языковых пакетов OCR: {count}. Авто распознаёт все из них, включая скриншоты со смешанными языками.",
      "Folder selection is only available in the desktop app":
        "Выбор папки доступен только в приложении",
      "Screenshots folder updated": "Папка скриншотов изменена",
      "Screenshots go to the default folder": "Скриншоты сохраняются в папку по умолчанию",
      "Autostart enabled": "Автозапуск включён",
      "Autostart disabled": "Автозапуск выключен",
      "Translation language: {label}": "Язык перевода: {label}",
      "Translate to: {label}": "Переводить на: {label}",
      "Translation service: {label}": "Сервис перевода: {label}",
      "{provider} API key": "{provider} — API-ключ",
      "Paste an API key first": "Сначала вставьте API-ключ",
      "API key saved": "API-ключ сохранён",
      "available": "доступно",
      "not used": "не используется",
      "allowed": "разрешено",
      "denied": "запрещено",
      "Could not read system state: {error}": "Не удалось прочитать состояние системы: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Запрос разрешения отправлен. Перезапустите приложение, если система попросит.",
      "Update available: ScreenGlass v{latest}": "Доступно обновление ScreenGlass v{latest}",
      "key": "ключ",
      "free": "бесплатно",

      // Overlay
      "Drag to select an area": "Выделите область",
      "cancel": "отмена",
      "Capturing screen…": "Захват экрана…",
      "Select (V)": "Выделение (V)",
      "Pen (P)": "Ручка (P)",
      "Arrow (A)": "Стрелка (A)",
      "Rectangle (R)": "Прямоугольник (R)",
      "Text (T)": "Текст (T)",
      "Undo (Ctrl+Z)": "Отменить (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Вернуть (Ctrl+Y)",
      "Recognise text (Enter)": "Распознать текст (Enter)",
      "Translate (Ctrl+Enter)": "Перевести (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Копировать (Ctrl+C)",
      "Save (Ctrl+S)": "Сохранить (Ctrl+S)",
      "Share": "Поделиться",
      "Close (Esc)": "Закрыть (Esc)",
      "Close": "Закрыть",
      "Recognised text": "Распознанный текст",
      "Copy text": "Копировать текст",
      "Translate": "Перевести",
      "Translation": "Перевод",
      "Copy translation": "Копировать перевод",
      "Hide on image": "Скрыть на изображении",
      "Show on image": "Показать на изображении",
      "Text…": "Текст…",
      "Update available: ScreenGlass v{latest} — download":
        "Доступно обновление ScreenGlass v{latest} — скачать",
      "Could not display the screenshot": "Не удалось показать скриншот",
      "Select an area first": "Сначала выделите область",
      "Draw inside the selected area": "Рисуйте внутри выделенной области",
      "Image copied to clipboard": "Изображение скопировано в буфер",
      "Image sent to clipboard": "Изображение отправлено в буфер",
      "Text copied": "Текст скопирован",
      "Text sent to clipboard": "Текст отправлен в буфер",
      "Translation copied": "Перевод скопирован",
      "Translation sent to clipboard": "Перевод отправлен в буфер",
      "Saved: {path}": "Сохранено: {path}",
      "Ready to share: {path}": "Готово к отправке: {path}",
      "Run OCR first": "Сначала выполните OCR",
      "Translating…": "Перевод…",
      "No text found": "Текст не найден",
      "OCR + translation": "OCR + перевод",
      "Language not supported — {count} lines left unchanged.":
        "Язык не поддерживается — строк без изменений: {count}.",
      "Language not supported: {count} lines left unchanged":
        "Язык не поддерживается: строк без изменений — {count}",
      "Text size": "Размер текста",
      "Line thickness": "Толщина линии",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · строк: {lines} · {language} · {ms} мс",
      "{ms} ms · {from} → {to}": "{ms} мс · {from} → {to}"
    },
    es: {
      // Tray / menu
      "Screen capture is ready": "La captura de pantalla está lista",
      "Hide panel": "Ocultar panel",
      "ScreenGlass menu": "Menú de ScreenGlass",
      "Take screenshot": "Hacer captura",
      "Settings": "Ajustes",
      "Change hotkey": "Cambiar atajo",
      "Translation language": "Idioma de traducción",
      "Translation service": "Servicio de traducción",
      "Launch at login": "Iniciar al iniciar sesión",
      "Quit ScreenGlass": "Salir de ScreenGlass",
      "Open release page": "Abrir página de la versión",

      // Settings
      "Capture, OCR and translation": "Captura, OCR y traducción",
      "Back": "Atrás",
      "System": "Sistema",
      "Platform": "Plataforma",
      "Session": "Sesión",
      "Capture": "Captura",
      "Portal": "Portal",
      "Permission": "Permiso",
      "Request permission": "Solicitar permiso",
      "Refresh": "Actualizar",
      "Hotkey": "Atajo",
      "Screenshot": "Captura",
      "Recognition and translation": "Reconocimiento y traducción",
      "OCR language": "Idioma de OCR",
      "Auto (system)": "Automático (sistema)",
      "Auto (all installed)": "Automático (todos instalados)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Automático usa todos los paquetes de idioma instalados, así que reconoce capturas con varios idiomas.",
      "Online OCR fallback": "OCR en línea alternativo",
      "helloworld (public test key)": "helloworld (clave pública de prueba)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Solo se usa cuando ambos motores locales no encuentran texto. La zona seleccionada se sube a api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Primero se ejecuta el motor sin conexión incluido: sin clave, sin red y con los 13 idiomas del menú, incluidos chino, japonés y coreano. El modo automático carga inglés, ruso, chino, japonés y coreano; elige un idioma para cargar solo ese. Si no encuentra nada, se usa el motor del sistema.",
      "Translate to": "Traducir a",
      "Translation font": "Fuente de traducción",
      "Pixel (ScreenGlass)": "Píxel (ScreenGlass)",
      "System font": "Fuente del sistema",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Se aplica al texto traducido y al texto pintado en la captura. El chino, el japonés y el coreano siempre usan sus fuentes Noto incluidas.",
      "Saving": "Guardado",
      "Format": "Formato",
      "Beautify": "Embellecer",
      "What does Beautify do?": "¿Qué hace Embellecer?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Redondea las esquinas de la captura guardada y hace transparente todo lo de fuera — sin marco, relleno ni sombra. Las exportaciones redondeadas siempre se guardan como PNG y la captura no cambia.",
      "Copy after saving": "Copiar después de guardar",
      "Folder": "Carpeta",
      "Change folder": "Cambiar carpeta",
      "Default": "Predeterminada",
      "Application": "Aplicación",
      "Version": "Versión",
      "Identifier": "Identificador",
      "Language": "Idioma",
      "Interface language": "Idioma de la interfaz",
      "Releases": "Versiones",
      "Quit": "Salir",

      // Hotkey view
      "Start a capture from any app": "Inicia una captura desde cualquier app",
      "Press a key or combination": "Pulsa una tecla o combinación",
      "Press a key or combination…": "Pulsa una tecla o combinación…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tecla, o una sola tecla como Print Screen, Delete o F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tecla, o una sola tecla como Print Screen, Delete o F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Las letras y números necesitan un modificador. Las teclas solas funcionan para F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, flechas y teclas multimedia — esa tecla se captura a nivel del sistema.",
      "Use Print Screen": "Usar Print Screen",
      "Save": "Guardar",
      "Cancel": "Cancelar",
      "Press Save to apply the shortcut.": "Pulsa Guardar para aplicar el atajo.",
      "Hotkey: {hotkey}": "Atajo: {hotkey}",

      // Translation language / service views
      "Where recognised text is translated": "A dónde se traduce el texto reconocido",
      "Which engine translates your text": "Qué motor traduce tu texto",
      "API key": "Clave API",
      "Paste your API key": "Pega tu clave API",
      "Stored locally in settings.json and sent only to the selected service.":
        "Se guarda en local en settings.json y solo se envía al servicio elegido.",
      "Save key": "Guardar clave",
      "Google and MyMemory work without an API key.": "Google y MyMemory funcionan sin clave API.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Gratis, sin clave API. Se usa un segundo punto de Google si el primero tiene límite.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Gratis, sin clave API. El uso anónimo permite unos 5.000 caracteres al día.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Plan gratis: crea una clave API de DeepL (termina en :fx) y pégala abajo.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Plan gratis: crea una clave API de Yandex Translate y pégala abajo.",

      // Panel dynamic texts
      "Running": "En ejecución",
      "Error": "Error",
      "No access": "Sin acceso",
      "Tray mode": "Modo bandeja",
      "No screen access": "Sin acceso a la pantalla",
      "Browser preview": "Vista previa en navegador",
      "Could not load settings: {error}": "No se pudo cargar los ajustes: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Embellecer siempre guarda PNG para que las esquinas redondeadas sigan transparentes",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "No se encontró un paquete de idioma OCR del sistema. El motor sin conexión incluido sigue leyendo texto, incluidos chino, japonés y coreano.",
      "Installed OCR language packs are listed in the desktop app.":
        "Los paquetes de idioma OCR instalados aparecen en la app de escritorio.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Paquetes de idioma OCR instalados: {count}. Automático reconoce todos, incluidas capturas con varios idiomas.",
      "Folder selection is only available in the desktop app":
        "Elegir carpeta solo está disponible en la app de escritorio",
      "Screenshots folder updated": "Carpeta de capturas actualizada",
      "Screenshots go to the default folder": "Las capturas se guardan en la carpeta predeterminada",
      "Autostart enabled": "Inicio automático activado",
      "Autostart disabled": "Inicio automático desactivado",
      "Translation language: {label}": "Idioma de traducción: {label}",
      "Translate to: {label}": "Traducir a: {label}",
      "Translation service: {label}": "Servicio de traducción: {label}",
      "{provider} API key": "Clave API de {provider}",
      "Paste an API key first": "Pega primero una clave API",
      "API key saved": "Clave API guardada",
      "available": "disponible",
      "not used": "no se usa",
      "allowed": "permitido",
      "denied": "denegado",
      "Could not read system state: {error}": "No se pudo leer el estado del sistema: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Solicitud de permiso enviada. Reinicia la app si el sistema lo pide.",
      "Update available: ScreenGlass v{latest}": "Hay una actualización: ScreenGlass v{latest}",
      "key": "clave",
      "free": "gratis",

      // Overlay
      "Drag to select an area": "Arrastra para seleccionar un área",
      "cancel": "cancelar",
      "Capturing screen…": "Capturando pantalla…",
      "Select (V)": "Seleccionar (V)",
      "Pen (P)": "Lápiz (P)",
      "Arrow (A)": "Flecha (A)",
      "Rectangle (R)": "Rectángulo (R)",
      "Text (T)": "Texto (T)",
      "Undo (Ctrl+Z)": "Deshacer (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Rehacer (Ctrl+Y)",
      "Recognise text (Enter)": "Reconocer texto (Enter)",
      "Translate (Ctrl+Enter)": "Traducir (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Copiar (Ctrl+C)",
      "Save (Ctrl+S)": "Guardar (Ctrl+S)",
      "Share": "Compartir",
      "Close (Esc)": "Cerrar (Esc)",
      "Close": "Cerrar",
      "Recognised text": "Texto reconocido",
      "Copy text": "Copiar texto",
      "Translate": "Traducir",
      "Translation": "Traducción",
      "Copy translation": "Copiar traducción",
      "Hide on image": "Ocultar en la imagen",
      "Show on image": "Mostrar en la imagen",
      "Text…": "Texto…",
      "Update available: ScreenGlass v{latest} — download":
        "Actualización disponible: ScreenGlass v{latest} — descargar",
      "Could not display the screenshot": "No se pudo mostrar la captura",
      "Select an area first": "Selecciona primero un área",
      "Draw inside the selected area": "Dibuja dentro del área seleccionada",
      "Image copied to clipboard": "Imagen copiada al portapapeles",
      "Image sent to clipboard": "Imagen enviada al portapapeles",
      "Text copied": "Texto copiado",
      "Text sent to clipboard": "Texto enviado al portapapeles",
      "Translation copied": "Traducción copiada",
      "Translation sent to clipboard": "Traducción enviada al portapapeles",
      "Saved: {path}": "Guardado: {path}",
      "Ready to share: {path}": "Listo para compartir: {path}",
      "Run OCR first": "Ejecuta primero el OCR",
      "Translating…": "Traduciendo…",
      "No text found": "No se encontró texto",
      "OCR + translation": "OCR + traducción",
      "Language not supported — {count} lines left unchanged.":
        "Idioma no compatible — líneas sin cambios: {count}.",
      "Language not supported: {count} lines left unchanged":
        "Idioma no compatible: líneas sin cambios — {count}",
      "Text size": "Tamaño del texto",
      "Line thickness": "Grosor de línea",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · líneas: {lines} · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    uk: {
      "Screen capture is ready": "Захоплення екрана готове",
      "Hide panel": "Сховати панель",
      "ScreenGlass menu": "Меню ScreenGlass",
      "Take screenshot": "Зробити знімок",
      "Settings": "Налаштування",
      "Change hotkey": "Змінити гарячу клавішу",
      "Translation language": "Мова перекладу",
      "Translation service": "Сервіс перекладу",
      "Launch at login": "Запускати при вході",
      "Quit ScreenGlass": "Вийти з ScreenGlass",
      "Open release page": "Відкрити сторінку релізу",
      "Capture, OCR and translation": "Захоплення, OCR і переклад",
      "Back": "Назад",
      "System": "Система",
      "Platform": "Платформа",
      "Session": "Сеанс",
      "Capture": "Захоплення",
      "Portal": "Портал",
      "Permission": "Дозвіл",
      "Request permission": "Запросити дозвіл",
      "Refresh": "Оновити",
      "Hotkey": "Гаряча клавіша",
      "Screenshot": "Знімок екрана",
      "Recognition and translation": "Розпізнавання і переклад",
      "OCR language": "Мова OCR",
      "Auto (system)": "Авто (система)",
      "Auto (all installed)": "Авто (усі встановлені)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Авто використовує всі встановлені мовні пакети, тому розпізнаються знімки зі змішаними мовами.",
      "Online OCR fallback": "Онлайн-резерв OCR",
      "helloworld (public test key)": "helloworld (публічний тестовий ключ)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Використовується, лише якщо обидва локальні двигуни не знайшли тексту. Тоді виділену область завантажують на api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Спочатку працює вбудований офлайн-двигун: без ключа, без мережі і з усіма 13 мовами меню, включно з китайською, японською та корейською. Автоматичний режим завантажує англійську, російську, китайську, японську та корейську; виберіть мову, щоб завантажити лише її. Якщо нічого не знайдено, використовується системний двигун.",
      "Translate to": "Перекладати на",
      "Translation font": "Шрифт перекладу",
      "Pixel (ScreenGlass)": "Піксельний (ScreenGlass)",
      "System font": "Системний шрифт",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Застосовується до перекладеного тексту і до тексту на знімку. Китайська, японська та корейська завжди використовують вбудовані шрифти Noto.",
      "Saving": "Збереження",
      "Format": "Формат",
      "Beautify": "Оформлення",
      "What does Beautify do?": "Що робить Оформлення?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Скруглює кути збереженого знімка і робить усе за ними прозорим — без рамки, полів і тіні. Скруглені експорти завжди зберігаються як PNG, а сам знімок не змінюється.",
      "Copy after saving": "Копіювати після збереження",
      "Folder": "Папка",
      "Change folder": "Змінити папку",
      "Default": "За замовчуванням",
      "Application": "Програма",
      "Version": "Версія",
      "Identifier": "Ідентифікатор",
      "Language": "Мова",
      "Interface language": "Мова інтерфейсу",
      "Releases": "Релізи",
      "Quit": "Вихід",
      "Start a capture from any app": "Захоплення з будь-якої програми",
      "Press a key or combination": "Натисніть клавішу або сполучення",
      "Press a key or combination…": "Натисніть клавішу або сполучення…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + клавіша або одна клавіша, наприклад Print Screen, Delete чи F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + клавіша або одна клавіша, наприклад Print Screen, Delete чи F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Літерам і цифрам потрібен модифікатор. Окремі клавіші працюють для F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, стрілок і медіаклавіш — таку клавішу тоді перехоплює система.",
      "Use Print Screen": "Використати Print Screen",
      "Save": "Зберегти",
      "Cancel": "Скасувати",
      "Press Save to apply the shortcut.": "Натисніть «Зберегти», щоб застосувати сполучення.",
      "Hotkey: {hotkey}": "Гаряча клавіша: {hotkey}",
      "Where recognised text is translated": "Куди перекладається розпізнаний текст",
      "Which engine translates your text": "Який двигун перекладає текст",
      "API key": "API-ключ",
      "Paste your API key": "Вставте API-ключ",
      "Stored locally in settings.json and sent only to the selected service.":
        "Зберігається локально в settings.json і надсилається лише вибраному сервісу.",
      "Save key": "Зберегти ключ",
      "Google and MyMemory work without an API key.": "Google і MyMemory працюють без API-ключа.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Безкоштовно, без API-ключа. Якщо перший адрес Google обмежено, використовується другий.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Безкоштовно, без API-ключа. Анонімно — близько 5 000 символів на день.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Безкоштовний тариф: створіть API-ключ DeepL (закінчується на :fx) і вставте його нижче.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Безкоштовний тариф: створіть API-ключ Яндекс Перекладу і вставте його нижче.",
      "Running": "Працює",
      "Error": "Помилка",
      "No access": "Немає доступу",
      "Tray mode": "Режим трею",
      "No screen access": "Немає доступу до екрана",
      "Browser preview": "Перегляд у браузері",
      "Could not load settings: {error}": "Не вдалося завантажити налаштування: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Оформлення завжди зберігає PNG, щоб скруглені кути залишалися прозорими",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Системний мовний пакет OCR не знайдено. Вбудований офлайн-двигун усе одно розпізнає текст, включно з китайською, японською та корейською.",
      "Installed OCR language packs are listed in the desktop app.":
        "Встановлені мовні пакети OCR відображаються в програмі.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Встановлено мовних пакетів OCR: {count}. Авто розпізнає всі з них, включно зі знімками зі змішаними мовами.",
      "Folder selection is only available in the desktop app": "Вибір папки доступний лише в програмі",
      "Screenshots folder updated": "Папку знімків змінено",
      "Screenshots go to the default folder": "Знімки зберігаються в папку за замовчуванням",
      "Autostart enabled": "Автозапуск увімкнено",
      "Autostart disabled": "Автозапуск вимкнено",
      "Translation language: {label}": "Мова перекладу: {label}",
      "Translate to: {label}": "Перекладати на: {label}",
      "Translation service: {label}": "Сервіс перекладу: {label}",
      "{provider} API key": "{provider} — API-ключ",
      "Paste an API key first": "Спочатку вставте API-ключ",
      "API key saved": "API-ключ збережено",
      "available": "доступно",
      "not used": "не використовується",
      "allowed": "дозволено",
      "denied": "заборонено",
      "Could not read system state: {error}": "Не вдалося прочитати стан системи: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Запит дозволу надіслано. Перезапустіть програму, якщо система попросить.",
      "Update available: ScreenGlass v{latest}": "Доступне оновлення ScreenGlass v{latest}",
      "key": "ключ",
      "free": "безкоштовно",
      "Drag to select an area": "Виділіть область",
      "cancel": "скасувати",
      "Capturing screen…": "Захоплення екрана…",
      "Select (V)": "Виділення (V)",
      "Pen (P)": "Олівець (P)",
      "Arrow (A)": "Стрілка (A)",
      "Rectangle (R)": "Прямокутник (R)",
      "Text (T)": "Текст (T)",
      "Undo (Ctrl+Z)": "Скасувати (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Повторити (Ctrl+Y)",
      "Recognise text (Enter)": "Розпізнати текст (Enter)",
      "Translate (Ctrl+Enter)": "Перекласти (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Копіювати (Ctrl+C)",
      "Save (Ctrl+S)": "Зберегти (Ctrl+S)",
      "Share": "Поділитися",
      "Close (Esc)": "Закрити (Esc)",
      "Close": "Закрити",
      "Recognised text": "Розпізнаний текст",
      "Copy text": "Копіювати текст",
      "Translate": "Перекласти",
      "Translation": "Переклад",
      "Copy translation": "Копіювати переклад",
      "Hide on image": "Сховати на зображенні",
      "Show on image": "Показати на зображенні",
      "Text…": "Текст…",
      "Update available: ScreenGlass v{latest} — download":
        "Доступне оновлення ScreenGlass v{latest} — завантажити",
      "Could not display the screenshot": "Не вдалося показати знімок",
      "Select an area first": "Спочатку виділіть область",
      "Draw inside the selected area": "Малюйте всередині виділеної області",
      "Image copied to clipboard": "Зображення скопійовано в буфер",
      "Image sent to clipboard": "Зображення надіслано в буфер",
      "Text copied": "Текст скопійовано",
      "Text sent to clipboard": "Текст надіслано в буфер",
      "Translation copied": "Переклад скопійовано",
      "Translation sent to clipboard": "Переклад надіслано в буфер",
      "Saved: {path}": "Збережено: {path}",
      "Ready to share: {path}": "Готово до надсилання: {path}",
      "Run OCR first": "Спочатку виконайте OCR",
      "Translating…": "Переклад…",
      "No text found": "Текст не знайдено",
      "OCR + translation": "OCR + переклад",
      "Language not supported — {count} lines left unchanged.":
        "Мова не підтримується — рядків без змін: {count}.",
      "Language not supported: {count} lines left unchanged":
        "Мова не підтримується: рядків без змін — {count}",
      "Text size": "Розмір тексту",
      "Line thickness": "Товщина лінії",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · рядків: {lines} · {language} · {ms} мс",
      "{ms} ms · {from} → {to}": "{ms} мс · {from} → {to}"
    },
    de: {
      "Screen capture is ready": "Bildschirmaufnahme ist bereit",
      "Hide panel": "Panel ausblenden",
      "ScreenGlass menu": "ScreenGlass-Menü",
      "Take screenshot": "Bildschirmfoto erstellen",
      "Settings": "Einstellungen",
      "Change hotkey": "Tastenkürzel ändern",
      "Translation language": "Übersetzungssprache",
      "Translation service": "Übersetzungsdienst",
      "Launch at login": "Bei Anmeldung starten",
      "Quit ScreenGlass": "ScreenGlass beenden",
      "Open release page": "Versionsseite öffnen",
      "Capture, OCR and translation": "Aufnahme, OCR und Übersetzung",
      "Back": "Zurück",
      "System": "System",
      "Platform": "Plattform",
      "Session": "Sitzung",
      "Capture": "Aufnahme",
      "Portal": "Portal",
      "Permission": "Berechtigung",
      "Request permission": "Berechtigung anfordern",
      "Refresh": "Aktualisieren",
      "Hotkey": "Tastenkürzel",
      "Screenshot": "Bildschirmfoto",
      "Recognition and translation": "Erkennung und Übersetzung",
      "OCR language": "OCR-Sprache",
      "Auto (system)": "Automatisch (System)",
      "Auto (all installed)": "Automatisch (alle installierten)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Automatisch nutzt alle installierten Sprachpakete, sodass auch gemischtsprachige Bildschirmfotos erkannt werden.",
      "Online OCR fallback": "Online-OCR-Rückfall",
      "helloworld (public test key)": "helloworld (öffentlicher Testschlüssel)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Wird nur genutzt, wenn beide lokalen Engines keinen Text finden. Der ausgewählte Bereich wird dann an api.ocr.space hochgeladen.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Zuerst läuft die mitgelieferte Offline-Engine: ohne Schlüssel, ohne Netzwerk und mit allen 13 Menüsprachen, darunter Chinesisch, Japanisch und Koreanisch. Der automatische Modus lädt Englisch, Russisch, Chinesisch, Japanisch und Koreanisch; wähle eine Sprache, um nur diese zu laden. Findet sie nichts, wird die System-Engine als Rückfall genutzt.",
      "Translate to": "Übersetzen nach",
      "Translation font": "Übersetzungsschrift",
      "Pixel (ScreenGlass)": "Pixel (ScreenGlass)",
      "System font": "Systemschrift",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Gilt für den übersetzten Text und für den auf das Bildschirmfoto gemalten Text. Chinesisch, Japanisch und Koreanisch behalten immer ihre mitgelieferten Noto-Schriften.",
      "Saving": "Speichern",
      "Format": "Format",
      "Beautify": "Verschönern",
      "What does Beautify do?": "Was macht Verschönern?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Rundet die Ecken des gespeicherten Bildschirmfotos ab und macht alles außerhalb transparent — ohne Rahmen, Rand oder Schatten. Abgerundete Exporte werden immer als PNG gespeichert, die Aufnahme selbst bleibt unverändert.",
      "Copy after saving": "Nach dem Speichern kopieren",
      "Folder": "Ordner",
      "Change folder": "Ordner ändern",
      "Default": "Standard",
      "Application": "Anwendung",
      "Version": "Version",
      "Identifier": "Kennung",
      "Language": "Sprache",
      "Interface language": "Oberflächensprache",
      "Releases": "Versionen",
      "Quit": "Beenden",
      "Start a capture from any app": "Aufnahme aus jeder App starten",
      "Press a key or combination": "Taste oder Kombination drücken",
      "Press a key or combination…": "Taste oder Kombination drücken…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + Taste oder eine einzelne Taste wie Print Screen, Delete oder F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + Taste oder eine einzelne Taste wie etwa Print Screen, Delete oder F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Buchstaben und Ziffern brauchen einen Modifikator. Einzelne Tasten funktionieren für F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, Pfeiltasten und Medientasten — diese Taste wird dann systemweit abgefangen.",
      "Use Print Screen": "Print Screen verwenden",
      "Save": "Speichern",
      "Cancel": "Abbrechen",
      "Press Save to apply the shortcut.": "Drücke „Speichern“, um das Kürzel anzuwenden.",
      "Hotkey: {hotkey}": "Tastenkürzel: {hotkey}",
      "Where recognised text is translated": "Wohin der erkannte Text übersetzt wird",
      "Which engine translates your text": "Welche Engine deinen Text übersetzt",
      "API key": "API-Schlüssel",
      "Paste your API key": "API-Schlüssel einfügen",
      "Stored locally in settings.json and sent only to the selected service.":
        "Wird lokal in settings.json gespeichert und nur an den ausgewählten Dienst gesendet.",
      "Save key": "Schlüssel speichern",
      "Google and MyMemory work without an API key.": "Google und MyMemory funktionieren ohne API-Schlüssel.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Kostenlos, ohne API-Schlüssel. Ist der erste Google-Endpunkt begrenzt, wird ein zweiter verwendet.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Kostenlos, ohne API-Schlüssel. Anonym sind etwa 5.000 Zeichen pro Tag möglich.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Gratis-Tarif: Erstelle einen DeepL-API-Schlüssel (endet auf :fx) und füge ihn unten ein.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Gratis-Tarif: Erstelle einen Yandex-Translate-API-Schlüssel und füge ihn unten ein.",
      "Running": "Läuft",
      "Error": "Fehler",
      "No access": "Kein Zugriff",
      "Tray mode": "Tray-Modus",
      "No screen access": "Kein Bildschirmzugriff",
      "Browser preview": "Browser-Vorschau",
      "Could not load settings: {error}": "Einstellungen konnten nicht geladen werden: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Verschönern speichert immer PNG, damit die abgerundeten Ecken transparent bleiben",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Es wurde kein System-Sprachpaket für OCR gefunden. Die mitgelieferte Offline-Engine liest trotzdem Text, darunter Chinesisch, Japanisch und Koreanisch.",
      "Installed OCR language packs are listed in the desktop app.":
        "Installierte OCR-Sprachpakete werden in der Desktop-App angezeigt.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "OCR-Sprachpakete installiert: {count}. Automatisch erkennt alle, auch gemischtsprachige Bildschirmfotos.",
      "Folder selection is only available in the desktop app": "Ordnerauswahl ist nur in der Desktop-App verfügbar",
      "Screenshots folder updated": "Screenshot-Ordner aktualisiert",
      "Screenshots go to the default folder": "Screenshots werden im Standardordner gespeichert",
      "Autostart enabled": "Autostart aktiviert",
      "Autostart disabled": "Autostart deaktiviert",
      "Translation language: {label}": "Übersetzungssprache: {label}",
      "Translate to: {label}": "Übersetzen nach: {label}",
      "Translation service: {label}": "Übersetzungsdienst: {label}",
      "{provider} API key": "{provider}-API-Schlüssel",
      "Paste an API key first": "Zuerst einen API-Schlüssel einfügen",
      "API key saved": "API-Schlüssel gespeichert",
      "available": "verfügbar",
      "not used": "nicht genutzt",
      "allowed": "erlaubt",
      "denied": "verweigert",
      "Could not read system state: {error}": "Systemzustand konnte nicht gelesen werden: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Berechtigungsanfrage gesendet. Starte die App neu, falls das System danach fragt.",
      "Update available: ScreenGlass v{latest}": "Update verfügbar: ScreenGlass v{latest}",
      "key": "Schlüssel",
      "free": "kostenlos",
      "Drag to select an area": "Bereich markieren",
      "cancel": "abbrechen",
      "Capturing screen…": "Bildschirm wird aufgenommen…",
      "Select (V)": "Auswahl (V)",
      "Pen (P)": "Stift (P)",
      "Arrow (A)": "Pfeil (A)",
      "Rectangle (R)": "Rechteck (R)",
      "Text (T)": "Text (T)",
      "Undo (Ctrl+Z)": "Rückgängig (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Wiederholen (Ctrl+Y)",
      "Recognise text (Enter)": "Text erkennen (Enter)",
      "Translate (Ctrl+Enter)": "Übersetzen (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Kopieren (Ctrl+C)",
      "Save (Ctrl+S)": "Speichern (Ctrl+S)",
      "Share": "Teilen",
      "Close (Esc)": "Schließen (Esc)",
      "Close": "Schließen",
      "Recognised text": "Erkannter Text",
      "Copy text": "Text kopieren",
      "Translate": "Übersetzen",
      "Translation": "Übersetzung",
      "Copy translation": "Übersetzung kopieren",
      "Hide on image": "Im Bild ausblenden",
      "Show on image": "Im Bild anzeigen",
      "Text…": "Text…",
      "Update available: ScreenGlass v{latest} — download":
        "Update verfügbar: ScreenGlass v{latest} — herunterladen",
      "Could not display the screenshot": "Bildschirmfoto konnte nicht angezeigt werden",
      "Select an area first": "Zuerst einen Bereich markieren",
      "Draw inside the selected area": "Innerhalb des markierten Bereichs zeichnen",
      "Image copied to clipboard": "Bild in die Zwischenablage kopiert",
      "Image sent to clipboard": "Bild an die Zwischenablage gesendet",
      "Text copied": "Text kopiert",
      "Text sent to clipboard": "Text an die Zwischenablage gesendet",
      "Translation copied": "Übersetzung kopiert",
      "Translation sent to clipboard": "Übersetzung an die Zwischenablage gesendet",
      "Saved: {path}": "Gespeichert: {path}",
      "Ready to share: {path}": "Bereit zum Teilen: {path}",
      "Run OCR first": "Zuerst OCR ausführen",
      "Translating…": "Wird übersetzt…",
      "No text found": "Kein Text gefunden",
      "OCR + translation": "OCR + Übersetzung",
      "Language not supported — {count} lines left unchanged.":
        "Sprache nicht unterstützt — {count} Zeilen unverändert.",
      "Language not supported: {count} lines left unchanged":
        "Sprache nicht unterstützt: {count} Zeilen unverändert",
      "Text size": "Textgröße",
      "Line thickness": "Linienstärke",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} Zeilen · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    fr: {
      "Screen capture is ready": "La capture d'écran est prête",
      "Hide panel": "Masquer le panneau",
      "ScreenGlass menu": "Menu ScreenGlass",
      "Take screenshot": "Faire une capture",
      "Settings": "Paramètres",
      "Change hotkey": "Modifier le raccourci",
      "Translation language": "Langue de traduction",
      "Translation service": "Service de traduction",
      "Launch at login": "Lancer à l'ouverture de session",
      "Quit ScreenGlass": "Quitter ScreenGlass",
      "Open release page": "Ouvrir la page de version",
      "Capture, OCR and translation": "Capture, OCR et traduction",
      "Back": "Retour",
      "System": "Système",
      "Platform": "Plateforme",
      "Session": "Session",
      "Capture": "Capture",
      "Portal": "Portail",
      "Permission": "Autorisation",
      "Request permission": "Demander l'autorisation",
      "Refresh": "Actualiser",
      "Hotkey": "Raccourci",
      "Screenshot": "Capture d'écran",
      "Recognition and translation": "Reconnaissance et traduction",
      "OCR language": "Langue OCR",
      "Auto (system)": "Auto (système)",
      "Auto (all installed)": "Auto (toutes installées)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Auto utilise tous les modules linguistiques installés, les captures multilingues sont donc reconnues.",
      "Online OCR fallback": "OCR en ligne de secours",
      "helloworld (public test key)": "helloworld (clé de test publique)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Utilisé uniquement si les deux moteurs locaux ne trouvent aucun texte. La zone sélectionnée est alors envoyée à api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Le moteur hors ligne intégré s'exécute en premier : sans clé, sans réseau et avec les 13 langues du menu, dont le chinois, le japonais et le coréen. Le mode automatique charge l'anglais, le russe, le chinois, le japonais et le coréen ; choisissez une langue pour ne charger que celle-ci. S'il ne trouve rien, le moteur du système sert de secours.",
      "Translate to": "Traduire vers",
      "Translation font": "Police de traduction",
      "Pixel (ScreenGlass)": "Pixel (ScreenGlass)",
      "System font": "Police système",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "S'applique au texte traduit et au texte peint sur la capture. Le chinois, le japonais et le coréen conservent toujours leurs polices Noto intégrées.",
      "Saving": "Enregistrement",
      "Format": "Format",
      "Beautify": "Embellir",
      "What does Beautify do?": "Que fait Embellir ?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Arrondit les coins de la capture enregistrée et rend tout ce qui est à l'extérieur transparent — sans cadre, marge ni ombre. Les exports arrondis sont toujours enregistrés en PNG, et la capture elle-même reste inchangée.",
      "Copy after saving": "Copier après l'enregistrement",
      "Folder": "Dossier",
      "Change folder": "Changer de dossier",
      "Default": "Par défaut",
      "Application": "Application",
      "Version": "Version",
      "Identifier": "Identifiant",
      "Language": "Langue",
      "Interface language": "Langue de l'interface",
      "Releases": "Versions",
      "Quit": "Quitter",
      "Start a capture from any app": "Lancer une capture depuis n'importe quelle app",
      "Press a key or combination": "Appuyez sur une touche ou une combinaison",
      "Press a key or combination…": "Appuyez sur une touche ou une combinaison…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + touche, ou une seule touche comme Print Screen, Delete ou F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + touche, ou une seule touche comme Print Screen, Delete ou F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Les lettres et les chiffres nécessitent un modificateur. Les touches seules fonctionnent pour F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, les flèches et les touches multimédia — la touche est alors capturée à l'échelle du système.",
      "Use Print Screen": "Utiliser Print Screen",
      "Save": "Enregistrer",
      "Cancel": "Annuler",
      "Press Save to apply the shortcut.": "Appuyez sur Enregistrer pour appliquer le raccourci.",
      "Hotkey: {hotkey}": "Raccourci : {hotkey}",
      "Where recognised text is translated": "Vers où le texte reconnu est traduit",
      "Which engine translates your text": "Quel moteur traduit votre texte",
      "API key": "Clé API",
      "Paste your API key": "Collez votre clé API",
      "Stored locally in settings.json and sent only to the selected service.":
        "Stockée localement dans settings.json et envoyée uniquement au service sélectionné.",
      "Save key": "Enregistrer la clé",
      "Google and MyMemory work without an API key.": "Google et MyMemory fonctionnent sans clé API.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Gratuit, sans clé API. Un second point d'accès Google est utilisé si le premier est limité.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Gratuit, sans clé API. L'usage anonyme permet environ 5 000 caractères par jour.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Offre gratuite : créez une clé API DeepL (elle se termine par :fx) et collez-la ci-dessous.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Offre gratuite : créez une clé API Yandex Translate et collez-la ci-dessous.",
      "Running": "En cours",
      "Error": "Erreur",
      "No access": "Pas d'accès",
      "Tray mode": "Mode barre d'état",
      "No screen access": "Pas d'accès à l'écran",
      "Browser preview": "Aperçu navigateur",
      "Could not load settings: {error}": "Impossible de charger les paramètres : {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Embellir enregistre toujours en PNG pour que les coins arrondis restent transparents",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Aucun module linguistique OCR système n'a été trouvé. Le moteur hors ligne intégré lit quand même le texte, y compris le chinois, le japonais et le coréen.",
      "Installed OCR language packs are listed in the desktop app.":
        "Les modules linguistiques OCR installés sont listés dans l'application de bureau.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Modules linguistiques OCR installés : {count}. Auto les reconnaît tous, y compris les captures multilingues.",
      "Folder selection is only available in the desktop app":
        "Le choix du dossier n'est disponible que dans l'application de bureau",
      "Screenshots folder updated": "Dossier des captures mis à jour",
      "Screenshots go to the default folder": "Les captures vont dans le dossier par défaut",
      "Autostart enabled": "Démarrage automatique activé",
      "Autostart disabled": "Démarrage automatique désactivé",
      "Translation language: {label}": "Langue de traduction : {label}",
      "Translate to: {label}": "Traduire vers : {label}",
      "Translation service: {label}": "Service de traduction : {label}",
      "{provider} API key": "Clé API {provider}",
      "Paste an API key first": "Collez d'abord une clé API",
      "API key saved": "Clé API enregistrée",
      "available": "disponible",
      "not used": "non utilisé",
      "allowed": "accordé",
      "denied": "refusé",
      "Could not read system state: {error}": "Impossible de lire l'état du système : {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Demande d'autorisation envoyée. Redémarrez l'app si le système le demande.",
      "Update available: ScreenGlass v{latest}": "Mise à jour disponible : ScreenGlass v{latest}",
      "key": "clé",
      "free": "gratuit",
      "Drag to select an area": "Sélectionnez une zone",
      "cancel": "annuler",
      "Capturing screen…": "Capture de l'écran…",
      "Select (V)": "Sélection (V)",
      "Pen (P)": "Stylo (P)",
      "Arrow (A)": "Flèche (A)",
      "Rectangle (R)": "Rectangle (R)",
      "Text (T)": "Texte (T)",
      "Undo (Ctrl+Z)": "Annuler (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Rétablir (Ctrl+Y)",
      "Recognise text (Enter)": "Reconnaître le texte (Enter)",
      "Translate (Ctrl+Enter)": "Traduire (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Copier (Ctrl+C)",
      "Save (Ctrl+S)": "Enregistrer (Ctrl+S)",
      "Share": "Partager",
      "Close (Esc)": "Fermer (Esc)",
      "Close": "Fermer",
      "Recognised text": "Texte reconnu",
      "Copy text": "Copier le texte",
      "Translate": "Traduire",
      "Translation": "Traduction",
      "Copy translation": "Copier la traduction",
      "Hide on image": "Masquer sur l'image",
      "Show on image": "Afficher sur l'image",
      "Text…": "Texte…",
      "Update available: ScreenGlass v{latest} — download":
        "Mise à jour disponible : ScreenGlass v{latest} — télécharger",
      "Could not display the screenshot": "Impossible d'afficher la capture",
      "Select an area first": "Sélectionnez d'abord une zone",
      "Draw inside the selected area": "Dessinez à l'intérieur de la zone sélectionnée",
      "Image copied to clipboard": "Image copiée dans le presse-papiers",
      "Image sent to clipboard": "Image envoyée dans le presse-papiers",
      "Text copied": "Texte copié",
      "Text sent to clipboard": "Texte envoyé dans le presse-papiers",
      "Translation copied": "Traduction copiée",
      "Translation sent to clipboard": "Traduction envoyée dans le presse-papiers",
      "Saved: {path}": "Enregistré : {path}",
      "Ready to share: {path}": "Prêt à partager : {path}",
      "Run OCR first": "Lancez d'abord l'OCR",
      "Translating…": "Traduction…",
      "No text found": "Aucun texte trouvé",
      "OCR + translation": "OCR + traduction",
      "Language not supported — {count} lines left unchanged.":
        "Langue non prise en charge — {count} lignes inchangées.",
      "Language not supported: {count} lines left unchanged":
        "Langue non prise en charge : {count} lignes inchangées",
      "Text size": "Taille du texte",
      "Line thickness": "Épaisseur du trait",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} lignes · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    it: {
      "Screen capture is ready": "La cattura dello schermo è pronta",
      "Hide panel": "Nascondi pannello",
      "ScreenGlass menu": "Menu ScreenGlass",
      "Take screenshot": "Fai uno screenshot",
      "Settings": "Impostazioni",
      "Change hotkey": "Cambia scorciatoia",
      "Translation language": "Lingua di traduzione",
      "Translation service": "Servizio di traduzione",
      "Launch at login": "Avvia all'accesso",
      "Quit ScreenGlass": "Esci da ScreenGlass",
      "Open release page": "Apri pagina della versione",
      "Capture, OCR and translation": "Cattura, OCR e traduzione",
      "Back": "Indietro",
      "System": "Sistema",
      "Platform": "Piattaforma",
      "Session": "Sessione",
      "Capture": "Cattura",
      "Portal": "Portale",
      "Permission": "Autorizzazione",
      "Request permission": "Richiedi autorizzazione",
      "Refresh": "Aggiorna",
      "Hotkey": "Scorciatoia",
      "Screenshot": "Screenshot",
      "Recognition and translation": "Riconoscimento e traduzione",
      "OCR language": "Lingua OCR",
      "Auto (system)": "Automatico (sistema)",
      "Auto (all installed)": "Automatico (tutte installate)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Automatico usa tutti i pacchetti lingua installati, quindi vengono riconosciuti gli screenshot multilingue.",
      "Online OCR fallback": "OCR online di riserva",
      "helloworld (public test key)": "helloworld (chiave di test pubblica)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Usato solo se entrambi i motori locali non trovano alcun testo. L'area selezionata viene quindi caricata su api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Prima viene eseguito il motore offline incluso: senza chiave, senza rete e con tutte le 13 lingue del menu, inclusi cinese, giapponese e coreano. La modalità automatica carica inglese, russo, cinese, giapponese e coreano; scegli una lingua per caricare solo quella. Se non trova nulla, viene usato il motore del sistema come riserva.",
      "Translate to": "Traduci in",
      "Translation font": "Carattere della traduzione",
      "Pixel (ScreenGlass)": "Pixel (ScreenGlass)",
      "System font": "Carattere di sistema",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Si applica al testo tradotto e al testo disegnato sullo screenshot. Cinese, giapponese e coreano mantengono sempre i caratteri Noto inclusi.",
      "Saving": "Salvataggio",
      "Format": "Formato",
      "Beautify": "Abbellisci",
      "What does Beautify do?": "Cosa fa Abbellisci?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Arrotonda gli angoli dello screenshot salvato e rende trasparente tutto ciò che è fuori — senza cornice, margini o ombra. Le esportazioni arrotondate vengono sempre salvate in PNG e la cattura stessa non cambia.",
      "Copy after saving": "Copia dopo il salvataggio",
      "Folder": "Cartella",
      "Change folder": "Cambia cartella",
      "Default": "Predefinita",
      "Application": "Applicazione",
      "Version": "Versione",
      "Identifier": "Identificatore",
      "Language": "Lingua",
      "Interface language": "Lingua dell'interfaccia",
      "Releases": "Versioni",
      "Quit": "Esci",
      "Start a capture from any app": "Avvia una cattura da qualsiasi app",
      "Press a key or combination": "Premi un tasto o una combinazione",
      "Press a key or combination…": "Premi un tasto o una combinazione…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tasto, oppure un singolo tasto come Print Screen, Delete o F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tasto, oppure un singolo tasto come Print Screen, Delete o F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Lettere e cifre richiedono un modificatore. I tasti singoli funzionano per F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, frecce e tasti multimediali — il tasto viene quindi catturato a livello di sistema.",
      "Use Print Screen": "Usa Print Screen",
      "Save": "Salva",
      "Cancel": "Annulla",
      "Press Save to apply the shortcut.": "Premi Salva per applicare la scorciatoia.",
      "Hotkey: {hotkey}": "Scorciatoia: {hotkey}",
      "Where recognised text is translated": "Dove viene tradotto il testo riconosciuto",
      "Which engine translates your text": "Quale motore traduce il tuo testo",
      "API key": "Chiave API",
      "Paste your API key": "Incolla la chiave API",
      "Stored locally in settings.json and sent only to the selected service.":
        "Salvata localmente in settings.json e inviata solo al servizio selezionato.",
      "Save key": "Salva chiave",
      "Google and MyMemory work without an API key.": "Google e MyMemory funzionano senza chiave API.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Gratis, senza chiave API. Se il primo endpoint Google è limitato, si usa un secondo.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Gratis, senza chiave API. L'uso anonimo consente circa 5.000 caratteri al giorno.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Piano gratuito: crea una chiave API DeepL (termina con :fx) e incollala qui sotto.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Piano gratuito: crea una chiave API Yandex Translate e incollala qui sotto.",
      "Running": "In esecuzione",
      "Error": "Errore",
      "No access": "Nessun accesso",
      "Tray mode": "Modalità tray",
      "No screen access": "Nessun accesso allo schermo",
      "Browser preview": "Anteprima nel browser",
      "Could not load settings: {error}": "Impossibile caricare le impostazioni: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Abbellisci salva sempre PNG così gli angoli arrotondati restano trasparenti",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Nessun pacchetto lingua OCR di sistema trovato. Il motore offline incluso legge comunque il testo, inclusi cinese, giapponese e coreano.",
      "Installed OCR language packs are listed in the desktop app.":
        "I pacchetti lingua OCR installati sono elencati nell'app desktop.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Pacchetti lingua OCR installati: {count}. Automatico li riconosce tutti, inclusi gli screenshot multilingue.",
      "Folder selection is only available in the desktop app":
        "La scelta della cartella è disponibile solo nell'app desktop",
      "Screenshots folder updated": "Cartella degli screenshot aggiornata",
      "Screenshots go to the default folder": "Gli screenshot vanno nella cartella predefinita",
      "Autostart enabled": "Avvio automatico attivato",
      "Autostart disabled": "Avvio automatico disattivato",
      "Translation language: {label}": "Lingua di traduzione: {label}",
      "Translate to: {label}": "Traduci in: {label}",
      "Translation service: {label}": "Servizio di traduzione: {label}",
      "{provider} API key": "Chiave API {provider}",
      "Paste an API key first": "Prima incolla una chiave API",
      "API key saved": "Chiave API salvata",
      "available": "disponibile",
      "not used": "non usato",
      "allowed": "consentito",
      "denied": "negato",
      "Could not read system state: {error}": "Impossibile leggere lo stato del sistema: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Richiesta di autorizzazione inviata. Riavvia l'app se il sistema lo chiede.",
      "Update available: ScreenGlass v{latest}": "Aggiornamento disponibile: ScreenGlass v{latest}",
      "key": "chiave",
      "free": "gratis",
      "Drag to select an area": "Seleziona un'area",
      "cancel": "annulla",
      "Capturing screen…": "Cattura dello schermo…",
      "Select (V)": "Selezione (V)",
      "Pen (P)": "Penna (P)",
      "Arrow (A)": "Freccia (A)",
      "Rectangle (R)": "Rettangolo (R)",
      "Text (T)": "Testo (T)",
      "Undo (Ctrl+Z)": "Annulla (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Ripeti (Ctrl+Y)",
      "Recognise text (Enter)": "Riconosci testo (Enter)",
      "Translate (Ctrl+Enter)": "Traduci (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Copia (Ctrl+C)",
      "Save (Ctrl+S)": "Salva (Ctrl+S)",
      "Share": "Condividi",
      "Close (Esc)": "Chiudi (Esc)",
      "Close": "Chiudi",
      "Recognised text": "Testo riconosciuto",
      "Copy text": "Copia testo",
      "Translate": "Traduci",
      "Translation": "Traduzione",
      "Copy translation": "Copia traduzione",
      "Hide on image": "Nascondi sull'immagine",
      "Show on image": "Mostra sull'immagine",
      "Text…": "Testo…",
      "Update available: ScreenGlass v{latest} — download":
        "Aggiornamento disponibile: ScreenGlass v{latest} — scarica",
      "Could not display the screenshot": "Impossibile mostrare lo screenshot",
      "Select an area first": "Seleziona prima un'area",
      "Draw inside the selected area": "Disegna dentro l'area selezionata",
      "Image copied to clipboard": "Immagine copiata negli appunti",
      "Image sent to clipboard": "Immagine inviata agli appunti",
      "Text copied": "Testo copiato",
      "Text sent to clipboard": "Testo inviato negli appunti",
      "Translation copied": "Traduzione copiata",
      "Translation sent to clipboard": "Traduzione inviata negli appunti",
      "Saved: {path}": "Salvato: {path}",
      "Ready to share: {path}": "Pronto da condividere: {path}",
      "Run OCR first": "Esegui prima l'OCR",
      "Translating…": "Traduzione…",
      "No text found": "Nessun testo trovato",
      "OCR + translation": "OCR + traduzione",
      "Language not supported — {count} lines left unchanged.":
        "Lingua non supportata — {count} righe invariate.",
      "Language not supported: {count} lines left unchanged":
        "Lingua non supportata: {count} righe invariate",
      "Text size": "Dimensione testo",
      "Line thickness": "Spessore linea",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} righe · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    pt: {
      "Screen capture is ready": "A captura de tela está pronta",
      "Hide panel": "Ocultar painel",
      "ScreenGlass menu": "Menu do ScreenGlass",
      "Take screenshot": "Fazer captura",
      "Settings": "Configurações",
      "Change hotkey": "Alterar atalho",
      "Translation language": "Idioma de tradução",
      "Translation service": "Serviço de tradução",
      "Launch at login": "Iniciar ao fazer login",
      "Quit ScreenGlass": "Sair do ScreenGlass",
      "Open release page": "Abrir página da versão",
      "Capture, OCR and translation": "Captura, OCR e tradução",
      "Back": "Voltar",
      "System": "Sistema",
      "Platform": "Plataforma",
      "Session": "Sessão",
      "Capture": "Captura",
      "Portal": "Portal",
      "Permission": "Permissão",
      "Request permission": "Solicitar permissão",
      "Refresh": "Atualizar",
      "Hotkey": "Atalho",
      "Screenshot": "Captura de tela",
      "Recognition and translation": "Reconhecimento e tradução",
      "OCR language": "Idioma do OCR",
      "Auto (system)": "Automático (sistema)",
      "Auto (all installed)": "Automático (todos instalados)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "O automático usa todos os pacotes de idioma instalados, então capturas com vários idiomas são reconhecidas.",
      "Online OCR fallback": "OCR online alternativo",
      "helloworld (public test key)": "helloworld (chave de teste pública)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Usado apenas quando os dois motores locais não encontram texto algum. A área selecionada é então enviada para api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Primeiro roda o motor offline incluído: sem chave, sem rede e com todos os 13 idiomas do menu, incluindo chinês, japonês e coreano. O modo automático carrega inglês, russo, chinês, japonês e coreano; escolha um idioma para carregar só ele. Se nada for encontrado, o motor do sistema é usado como alternativa.",
      "Translate to": "Traduzir para",
      "Translation font": "Fonte da tradução",
      "Pixel (ScreenGlass)": "Pixel (ScreenGlass)",
      "System font": "Fonte do sistema",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Aplica-se ao texto traduzido e ao texto pintado na captura. Chinês, japonês e coreano sempre mantêm as fontes Noto incluídas.",
      "Saving": "Salvamento",
      "Format": "Formato",
      "Beautify": "Embelezar",
      "What does Beautify do?": "O que faz Embelezar?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Arredonda os cantos da captura salva e deixa tudo fora deles transparente — sem moldura, margem ou sombra. Exportações arredondadas são sempre salvas em PNG, e a captura em si não muda.",
      "Copy after saving": "Copiar após salvar",
      "Folder": "Pasta",
      "Change folder": "Alterar pasta",
      "Default": "Padrão",
      "Application": "Aplicativo",
      "Version": "Versão",
      "Identifier": "Identificador",
      "Language": "Idioma",
      "Interface language": "Idioma da interface",
      "Releases": "Versões",
      "Quit": "Sair",
      "Start a capture from any app": "Inicie uma captura de qualquer app",
      "Press a key or combination": "Pressione uma tecla ou combinação",
      "Press a key or combination…": "Pressione uma tecla ou combinação…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tecla, ou uma única tecla como Print Screen, Delete ou F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tecla, ou uma única tecla como Print Screen, Delete ou F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Letras e números precisam de um modificador. Teclas únicas funcionam para F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, setas e teclas de mídia — a tecla é então capturada em todo o sistema.",
      "Use Print Screen": "Usar Print Screen",
      "Save": "Salvar",
      "Cancel": "Cancelar",
      "Press Save to apply the shortcut.": "Pressione Salvar para aplicar o atalho.",
      "Hotkey: {hotkey}": "Atalho: {hotkey}",
      "Where recognised text is translated": "Para onde o texto reconhecido é traduzido",
      "Which engine translates your text": "Qual mecanismo traduz seu texto",
      "API key": "Chave de API",
      "Paste your API key": "Cole sua chave de API",
      "Stored locally in settings.json and sent only to the selected service.":
        "Armazenada localmente em settings.json e enviada apenas ao serviço selecionado.",
      "Save key": "Salvar chave",
      "Google and MyMemory work without an API key.": "Google e MyMemory funcionam sem chave de API.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Grátis, sem chave de API. Um segundo endpoint do Google é usado se o primeiro for limitado.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Grátis, sem chave de API. O uso anônimo permite cerca de 5.000 caracteres por dia.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Plano grátis: crie uma chave de API do DeepL (termina em :fx) e cole abaixo.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Plano grátis: crie uma chave de API do Yandex Translate e cole abaixo.",
      "Running": "Em execução",
      "Error": "Erro",
      "No access": "Sem acesso",
      "Tray mode": "Modo bandeja",
      "No screen access": "Sem acesso à tela",
      "Browser preview": "Prévia no navegador",
      "Could not load settings: {error}": "Não foi possível carregar as configurações: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Embelezar sempre salva em PNG para que os cantos arredondados fiquem transparentes",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Nenhum pacote de idioma OCR do sistema foi encontrado. O motor offline incluído ainda lê texto, incluindo chinês, japonês e coreano.",
      "Installed OCR language packs are listed in the desktop app.":
        "Os pacotes de idioma OCR instalados aparecem no app para desktop.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Pacotes de idioma OCR instalados: {count}. O automático reconhece todos, inclusive capturas com vários idiomas.",
      "Folder selection is only available in the desktop app":
        "A escolha da pasta só está disponível no app para desktop",
      "Screenshots folder updated": "Pasta das capturas atualizada",
      "Screenshots go to the default folder": "As capturas vão para a pasta padrão",
      "Autostart enabled": "Inicialização automática ativada",
      "Autostart disabled": "Inicialização automática desativada",
      "Translation language: {label}": "Idioma de tradução: {label}",
      "Translate to: {label}": "Traduzir para: {label}",
      "Translation service: {label}": "Serviço de tradução: {label}",
      "{provider} API key": "Chave de API do {provider}",
      "Paste an API key first": "Cole primeiro uma chave de API",
      "API key saved": "Chave de API salva",
      "available": "disponível",
      "not used": "não usado",
      "allowed": "permitido",
      "denied": "negado",
      "Could not read system state: {error}": "Não foi possível ler o estado do sistema: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Solicitação de permissão enviada. Reinicie o app se o sistema pedir.",
      "Update available: ScreenGlass v{latest}": "Atualização disponível: ScreenGlass v{latest}",
      "key": "chave",
      "free": "grátis",
      "Drag to select an area": "Arraste para selecionar uma área",
      "cancel": "cancelar",
      "Capturing screen…": "Capturando a tela…",
      "Select (V)": "Selecionar (V)",
      "Pen (P)": "Caneta (P)",
      "Arrow (A)": "Seta (A)",
      "Rectangle (R)": "Retângulo (R)",
      "Text (T)": "Texto (T)",
      "Undo (Ctrl+Z)": "Desfazer (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Refazer (Ctrl+Y)",
      "Recognise text (Enter)": "Reconhecer texto (Enter)",
      "Translate (Ctrl+Enter)": "Traduzir (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Copiar (Ctrl+C)",
      "Save (Ctrl+S)": "Salvar (Ctrl+S)",
      "Share": "Compartilhar",
      "Close (Esc)": "Fechar (Esc)",
      "Close": "Fechar",
      "Recognised text": "Texto reconhecido",
      "Copy text": "Copiar texto",
      "Translate": "Traduzir",
      "Translation": "Tradução",
      "Copy translation": "Copiar tradução",
      "Hide on image": "Ocultar na imagem",
      "Show on image": "Mostrar na imagem",
      "Text…": "Texto…",
      "Update available: ScreenGlass v{latest} — download":
        "Atualização disponível: ScreenGlass v{latest} — baixar",
      "Could not display the screenshot": "Não foi possível exibir a captura",
      "Select an area first": "Selecione uma área primeiro",
      "Draw inside the selected area": "Desenhe dentro da área selecionada",
      "Image copied to clipboard": "Imagem copiada para a área de transferência",
      "Image sent to clipboard": "Imagem enviada para a área de transferência",
      "Text copied": "Texto copiado",
      "Text sent to clipboard": "Texto enviado para a área de transferência",
      "Translation copied": "Tradução copiada",
      "Translation sent to clipboard": "Tradução enviada para a área de transferência",
      "Saved: {path}": "Salvo: {path}",
      "Ready to share: {path}": "Pronto para compartilhar: {path}",
      "Run OCR first": "Execute o OCR primeiro",
      "Translating…": "Traduzindo…",
      "No text found": "Nenhum texto encontrado",
      "OCR + translation": "OCR + tradução",
      "Language not supported — {count} lines left unchanged.":
        "Idioma não suportado — {count} linhas inalteradas.",
      "Language not supported: {count} lines left unchanged":
        "Idioma não suportado: {count} linhas inalteradas",
      "Text size": "Tamanho do texto",
      "Line thickness": "Espessura da linha",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} linhas · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    pl: {
      "Screen capture is ready": "Przechwytywanie ekranu jest gotowe",
      "Hide panel": "Ukryj panel",
      "ScreenGlass menu": "Menu ScreenGlass",
      "Take screenshot": "Zrób zrzut ekranu",
      "Settings": "Ustawienia",
      "Change hotkey": "Zmień skrót",
      "Translation language": "Język tłumaczenia",
      "Translation service": "Usługa tłumaczenia",
      "Launch at login": "Uruchamiaj przy logowaniu",
      "Quit ScreenGlass": "Zamknij ScreenGlass",
      "Open release page": "Otwórz stronę wydania",
      "Capture, OCR and translation": "Przechwytywanie, OCR i tłumaczenie",
      "Back": "Wstecz",
      "System": "System",
      "Platform": "Platforma",
      "Session": "Sesja",
      "Capture": "Przechwytywanie",
      "Portal": "Portal",
      "Permission": "Uprawnienie",
      "Request permission": "Poproś o uprawnienie",
      "Refresh": "Odśwież",
      "Hotkey": "Skrót",
      "Screenshot": "Zrzut ekranu",
      "Recognition and translation": "Rozpoznawanie i tłumaczenie",
      "OCR language": "Język OCR",
      "Auto (system)": "Auto (system)",
      "Auto (all installed)": "Auto (wszystkie zainstalowane)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Auto używa wszystkich zainstalowanych pakietów językowych, więc rozpoznawane są zrzuty z wieloma językami.",
      "Online OCR fallback": "Zapasowy OCR online",
      "helloworld (public test key)": "helloworld (publiczny klucz testowy)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Używany tylko, gdy oba lokalne silniki nie znajdą żadnego tekstu. Wybrany obszar jest wtedy wysyłany do api.ocr.space.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Najpierw działa wbudowany silnik offline: bez klucza, bez sieci i ze wszystkimi 13 językami menu, w tym chińskim, japońskim i koreańskim. Tryb automatyczny ładuje angielski, rosyjski, chiński, japoński i koreański; wybierz język, aby załadować tylko ten. Jeśli nic nie znajdzie, używany jest silnik systemowy.",
      "Translate to": "Tłumacz na",
      "Translation font": "Czcionka tłumaczenia",
      "Pixel (ScreenGlass)": "Pikselowa (ScreenGlass)",
      "System font": "Czcionka systemowa",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Dotyczy przetłumaczonego tekstu i tekstu namalowanego na zrzucie. Chiński, japoński i koreański zawsze używają wbudowanych czcionek Noto.",
      "Saving": "Zapisywanie",
      "Format": "Format",
      "Beautify": "Upiększanie",
      "What does Beautify do?": "Co robi Upiększanie?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Zaokrągla rogi zapisanego zrzutu i sprawia, że wszystko poza nimi jest przezroczyste — bez ramki, marginesów i cienia. Zaokrąglone eksporty są zawsze zapisywane jako PNG, a samo przechwycenie się nie zmienia.",
      "Copy after saving": "Kopiuj po zapisaniu",
      "Folder": "Folder",
      "Change folder": "Zmień folder",
      "Default": "Domyślny",
      "Application": "Aplikacja",
      "Version": "Wersja",
      "Identifier": "Identyfikator",
      "Language": "Język",
      "Interface language": "Język interfejsu",
      "Releases": "Wydania",
      "Quit": "Zakończ",
      "Start a capture from any app": "Uruchom przechwytywanie z dowolnej aplikacji",
      "Press a key or combination": "Naciśnij klawisz lub kombinację",
      "Press a key or combination…": "Naciśnij klawisz lub kombinację…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + klawisz albo pojedynczy klawisz, np. Print Screen, Delete lub F8.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + klawisz albo pojedynczy klawisz, np. Print Screen, Delete lub F8.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Litery i cyfry wymagają modyfikatora. Pojedyncze klawisze działają dla F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, strzałek i klawiszy multimedialnych — taki klawisz jest wtedy przechwytywany systemowo.",
      "Use Print Screen": "Użyj Print Screen",
      "Save": "Zapisz",
      "Cancel": "Anuluj",
      "Press Save to apply the shortcut.": "Naciśnij Zapisz, aby zastosować skrót.",
      "Hotkey: {hotkey}": "Skrót: {hotkey}",
      "Where recognised text is translated": "Dokąd tłumaczony jest rozpoznany tekst",
      "Which engine translates your text": "Który silnik tłumaczy tekst",
      "API key": "Klucz API",
      "Paste your API key": "Wklej klucz API",
      "Stored locally in settings.json and sent only to the selected service.":
        "Przechowywany lokalnie w settings.json i wysyłany tylko do wybranej usługi.",
      "Save key": "Zapisz klucz",
      "Google and MyMemory work without an API key.": "Google i MyMemory działają bez klucza API.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Za darmo, bez klucza API. Gdy pierwszy adres Google ma limit, używany jest drugi.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Za darmo, bez klucza API. Anonimowo — około 5000 znaków dziennie.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Darmowy plan: utwórz klucz API DeepL (kończy się na :fx) i wklej go poniżej.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Darmowy plan: utwórz klucz API Yandex Translate i wklej go poniżej.",
      "Running": "Działa",
      "Error": "Błąd",
      "No access": "Brak dostępu",
      "Tray mode": "Tryb zasobnika",
      "No screen access": "Brak dostępu do ekranu",
      "Browser preview": "Podgląd w przeglądarce",
      "Could not load settings: {error}": "Nie udało się wczytać ustawień: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Upiększanie zawsze zapisuje PNG, aby zaokrąglone rogi pozostały przezroczyste",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Nie znaleziono systemowego pakietu językowego OCR. Wbudowany silnik offline nadal rozpoznaje tekst, w tym chiński, japoński i koreański.",
      "Installed OCR language packs are listed in the desktop app.":
        "Zainstalowane pakiety językowe OCR są wyświetlane w aplikacji.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Zainstalowane pakiety językowe OCR: {count}. Auto rozpoznaje wszystkie, także zrzuty z wieloma językami.",
      "Folder selection is only available in the desktop app": "Wybór folderu jest dostępny tylko w aplikacji",
      "Screenshots folder updated": "Zmieniono folder zrzutów",
      "Screenshots go to the default folder": "Zrzuty trafiają do folderu domyślnego",
      "Autostart enabled": "Autostart włączony",
      "Autostart disabled": "Autostart wyłączony",
      "Translation language: {label}": "Język tłumaczenia: {label}",
      "Translate to: {label}": "Tłumacz na: {label}",
      "Translation service: {label}": "Usługa tłumaczenia: {label}",
      "{provider} API key": "Klucz API {provider}",
      "Paste an API key first": "Najpierw wklej klucz API",
      "API key saved": "Klucz API zapisany",
      "available": "dostępne",
      "not used": "nieużywane",
      "allowed": "dozwolone",
      "denied": "zabronione",
      "Could not read system state: {error}": "Nie udało się odczytać stanu systemu: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "Wysłano żądanie uprawnienia. Uruchom aplikację ponownie, jeśli system o to poprosi.",
      "Update available: ScreenGlass v{latest}": "Dostępna aktualizacja: ScreenGlass v{latest}",
      "key": "klucz",
      "free": "darmowe",
      "Drag to select an area": "Zaznacz obszar",
      "cancel": "anuluj",
      "Capturing screen…": "Przechwytywanie ekranu…",
      "Select (V)": "Zaznaczanie (V)",
      "Pen (P)": "Pióro (P)",
      "Arrow (A)": "Strzałka (A)",
      "Rectangle (R)": "Prostokąt (R)",
      "Text (T)": "Tekst (T)",
      "Undo (Ctrl+Z)": "Cofnij (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Ponów (Ctrl+Y)",
      "Recognise text (Enter)": "Rozpoznaj tekst (Enter)",
      "Translate (Ctrl+Enter)": "Przetłumacz (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Kopiuj (Ctrl+C)",
      "Save (Ctrl+S)": "Zapisz (Ctrl+S)",
      "Share": "Udostępnij",
      "Close (Esc)": "Zamknij (Esc)",
      "Close": "Zamknij",
      "Recognised text": "Rozpoznany tekst",
      "Copy text": "Kopiuj tekst",
      "Translate": "Przetłumacz",
      "Translation": "Tłumaczenie",
      "Copy translation": "Kopiuj tłumaczenie",
      "Hide on image": "Ukryj na obrazie",
      "Show on image": "Pokaż na obrazie",
      "Text…": "Tekst…",
      "Update available: ScreenGlass v{latest} — download":
        "Dostępna aktualizacja: ScreenGlass v{latest} — pobierz",
      "Could not display the screenshot": "Nie udało się pokazać zrzutu",
      "Select an area first": "Najpierw zaznacz obszar",
      "Draw inside the selected area": "Rysuj w zaznaczonym obszarze",
      "Image copied to clipboard": "Obraz skopiowany do schowka",
      "Image sent to clipboard": "Obraz wysłany do schowka",
      "Text copied": "Tekst skopiowany",
      "Text sent to clipboard": "Tekst wysłany do schowka",
      "Translation copied": "Tłumaczenie skopiowane",
      "Translation sent to clipboard": "Tłumaczenie wysłane do schowka",
      "Saved: {path}": "Zapisano: {path}",
      "Ready to share: {path}": "Gotowe do udostępnienia: {path}",
      "Run OCR first": "Najpierw uruchom OCR",
      "Translating…": "Tłumaczenie…",
      "No text found": "Nie znaleziono tekstu",
      "OCR + translation": "OCR + tłumaczenie",
      "Language not supported — {count} lines left unchanged.":
        "Język nieobsługiwany — bez zmian wierszy: {count}.",
      "Language not supported: {count} lines left unchanged":
        "Język nieobsługiwany: bez zmian wierszy — {count}",
      "Text size": "Rozmiar tekstu",
      "Line thickness": "Grubość linii",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · wierszy: {lines} · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    tr: {
      "Screen capture is ready": "Ekran yakalama hazır",
      "Hide panel": "Paneli gizle",
      "ScreenGlass menu": "ScreenGlass menüsü",
      "Take screenshot": "Ekran görüntüsü al",
      "Settings": "Ayarlar",
      "Change hotkey": "Kısayolu değiştir",
      "Translation language": "Çeviri dili",
      "Translation service": "Çeviri hizmeti",
      "Launch at login": "Oturum açılışında başlat",
      "Quit ScreenGlass": "ScreenGlass uygulamasından çık",
      "Open release page": "Sürüm sayfasını aç",
      "Capture, OCR and translation": "Yakalama, OCR ve çeviri",
      "Back": "Geri",
      "System": "Sistem",
      "Platform": "Platform",
      "Session": "Oturum",
      "Capture": "Yakalama",
      "Portal": "Portal",
      "Permission": "İzin",
      "Request permission": "İzin iste",
      "Refresh": "Yenile",
      "Hotkey": "Kısayol",
      "Screenshot": "Ekran görüntüsü",
      "Recognition and translation": "Tanıma ve çeviri",
      "OCR language": "OCR dili",
      "Auto (system)": "Otomatik (sistem)",
      "Auto (all installed)": "Otomatik (tüm kurulu)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "Otomatik, kurulu tüm dil paketlerini kullanır; böylece karışık dilli ekran görüntüleri tanınır.",
      "Online OCR fallback": "Çevrimiçi OCR yedeği",
      "helloworld (public test key)": "helloworld (genel test anahtarı)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "Yalnızca iki yerel motor da hiç metin bulamazsa kullanılır. Seçilen alan ardından api.ocr.space adresine yüklenir.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "Önce gömülü çevrimdışı motor çalışır: anahtar gerekmez, ağ gerekmez ve Çince, Japonca ve Korece dahil 13 menü dilinin tümü desteklenir. Otomatik mod İngilizce, Rusça, Çince, Japonca ve Koreceyi yükler; yalnızca birini yüklemek için dil seçin. Hiçbir şey bulamazsa sistem motoru yedek olarak kullanılır.",
      "Translate to": "Şuna çevir",
      "Translation font": "Çeviri yazı tipi",
      "Pixel (ScreenGlass)": "Piksel (ScreenGlass)",
      "System font": "Sistem yazı tipi",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "Çevrilmiş metne ve ekran görüntüsüne boyanan metne uygulanır. Çince, Japonca ve Korece her zaman gömülü Noto yazı tiplerini korur.",
      "Saving": "Kaydetme",
      "Format": "Biçim",
      "Beautify": "Güzelleştir",
      "What does Beautify do?": "Güzelleştir ne yapar?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "Kaydedilen ekran görüntüsünün köşelerini yuvarlar ve dışarıda kalan her şeyi saydam yapar — çerçeve, boşluk veya gölge olmadan. Yuvarlatılmış dışa aktarımlar her zaman PNG olarak kaydedilir; yakalamanın kendisi değişmez.",
      "Copy after saving": "Kaydettikten sonra kopyala",
      "Folder": "Klasör",
      "Change folder": "Klasörü değiştir",
      "Default": "Varsayılan",
      "Application": "Uygulama",
      "Version": "Sürüm",
      "Identifier": "Tanımlayıcı",
      "Language": "Dil",
      "Interface language": "Arayüz dili",
      "Releases": "Sürümler",
      "Quit": "Çık",
      "Start a capture from any app": "Her uygulamadan yakalama başlat",
      "Press a key or combination": "Bir tuşa veya tuş birleşimine basın",
      "Press a key or combination…": "Bir tuşa veya tuş birleşimine basın…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tuş ya da Print Screen, Delete veya F8 gibi tek bir tuş.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + tuş ya da Print Screen, Delete veya F8 gibi tek bir tuş.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "Harf ve rakamlar için değiştirici gerekir. Tek tuşlar F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, yön tuşları ve medya tuşları için çalışır — tuş o zaman sistem genelinde yakalanır.",
      "Use Print Screen": "Print Screen kullan",
      "Save": "Kaydet",
      "Cancel": "İptal",
      "Press Save to apply the shortcut.": "Kısayolu uygulamak için Kaydet'e basın.",
      "Hotkey: {hotkey}": "Kısayol: {hotkey}",
      "Where recognised text is translated": "Tanınan metnin çevrildiği yer",
      "Which engine translates your text": "Metninizi hangi motor çevirir",
      "API key": "API anahtarı",
      "Paste your API key": "API anahtarınızı yapıştırın",
      "Stored locally in settings.json and sent only to the selected service.":
        "Yerel olarak settings.json içinde saklanır ve yalnızca seçilen hizmete gönderilir.",
      "Save key": "Anahtarı kaydet",
      "Google and MyMemory work without an API key.": "Google ve MyMemory API anahtarı olmadan çalışır.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "Ücretsiz, API anahtarı gerekmez. İlki sınırlıysa ikinci Google uç noktası kullanılır.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "Ücretsiz, API anahtarı gerekmez. Anonim kullanımda günde yaklaşık 5.000 karakter.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "Ücretsiz plan: bir DeepL API anahtarı oluşturun (:fx ile biter) ve aşağıya yapıştırın.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "Ücretsiz plan: bir Yandex Translate API anahtarı oluşturun ve aşağıya yapıştırın.",
      "Running": "Çalışıyor",
      "Error": "Hata",
      "No access": "Erişim yok",
      "Tray mode": "Sistem tepsisi modu",
      "No screen access": "Ekran erişimi yok",
      "Browser preview": "Tarayıcı önizlemesi",
      "Could not load settings: {error}": "Ayarlar yüklenemedi: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "Güzelleştir her zaman PNG kaydeder, böylece yuvarlatılmış köşeler saydam kalır",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "Sistem OCR dil paketi bulunamadı. Gömülü çevrimdışı motor yine de metni okur; Çince, Japonca ve Korece dahil.",
      "Installed OCR language packs are listed in the desktop app.":
        "Kurulu OCR dil paketleri masaüstü uygulamasında listelenir.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "Kurulu OCR dil paketi: {count}. Otomatik hepsini tanır, karışık dilli ekran görüntüleri dahil.",
      "Folder selection is only available in the desktop app":
        "Klasör seçimi yalnızca masaüstü uygulamasında kullanılabilir",
      "Screenshots folder updated": "Ekran görüntüsü klasörü güncellendi",
      "Screenshots go to the default folder": "Ekran görüntüleri varsayılan klasöre kaydedilir",
      "Autostart enabled": "Otomatik başlatma açık",
      "Autostart disabled": "Otomatik başlatma kapalı",
      "Translation language: {label}": "Çeviri dili: {label}",
      "Translate to: {label}": "Şuna çevir: {label}",
      "Translation service: {label}": "Çeviri hizmeti: {label}",
      "{provider} API key": "{provider} API anahtarı",
      "Paste an API key first": "Önce bir API anahtarı yapıştırın",
      "API key saved": "API anahtarı kaydedildi",
      "available": "kullanılabilir",
      "not used": "kullanılmıyor",
      "allowed": "izin verildi",
      "denied": "reddedildi",
      "Could not read system state: {error}": "Sistem durumu okunamadı: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "İzin isteği gönderildi. Sistem isterse uygulamayı yeniden başlatın.",
      "Update available: ScreenGlass v{latest}": "Güncelleme mevcut: ScreenGlass v{latest}",
      "key": "anahtar",
      "free": "ücretsiz",
      "Drag to select an area": "Bir alan seçin",
      "cancel": "iptal",
      "Capturing screen…": "Ekran yakalanıyor…",
      "Select (V)": "Seçim (V)",
      "Pen (P)": "Kalem (P)",
      "Arrow (A)": "Ok (A)",
      "Rectangle (R)": "Dikdörtgen (R)",
      "Text (T)": "Metin (T)",
      "Undo (Ctrl+Z)": "Geri al (Ctrl+Z)",
      "Redo (Ctrl+Y)": "Yinele (Ctrl+Y)",
      "Recognise text (Enter)": "Metni tanı (Enter)",
      "Translate (Ctrl+Enter)": "Çevir (Ctrl+Enter)",
      "Copy (Ctrl+C)": "Kopyala (Ctrl+C)",
      "Save (Ctrl+S)": "Kaydet (Ctrl+S)",
      "Share": "Paylaş",
      "Close (Esc)": "Kapat (Esc)",
      "Close": "Kapat",
      "Recognised text": "Tanınan metin",
      "Copy text": "Metni kopyala",
      "Translate": "Çevir",
      "Translation": "Çeviri",
      "Copy translation": "Çeviriyi kopyala",
      "Hide on image": "Görüntüde gizle",
      "Show on image": "Görüntüde göster",
      "Text…": "Metin…",
      "Update available: ScreenGlass v{latest} — download":
        "Güncelleme mevcut: ScreenGlass v{latest} — indir",
      "Could not display the screenshot": "Ekran görüntüsü gösterilemedi",
      "Select an area first": "Önce bir alan seçin",
      "Draw inside the selected area": "Seçilen alanın içine çizin",
      "Image copied to clipboard": "Görüntü panoya kopyalandı",
      "Image sent to clipboard": "Görüntü panoya gönderildi",
      "Text copied": "Metin kopyalandı",
      "Text sent to clipboard": "Metin panoya gönderildi",
      "Translation copied": "Çeviri kopyalandı",
      "Translation sent to clipboard": "Çeviri panoya gönderildi",
      "Saved: {path}": "Kaydedildi: {path}",
      "Ready to share: {path}": "Paylaşıma hazır: {path}",
      "Run OCR first": "Önce OCR çalıştırın",
      "Translating…": "Çevriliyor…",
      "No text found": "Metin bulunamadı",
      "OCR + translation": "OCR + çeviri",
      "Language not supported — {count} lines left unchanged.":
        "Dil desteklenmiyor — {count} satır değişmedi.",
      "Language not supported: {count} lines left unchanged":
        "Dil desteklenmiyor: {count} satır değişmedi",
      "Text size": "Metin boyutu",
      "Line thickness": "Çizgi kalınlığı",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} satır · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    "zh-cn": {
      "Screen capture is ready": "屏幕截图已就绪",
      "Hide panel": "隐藏面板",
      "ScreenGlass menu": "ScreenGlass 菜单",
      "Take screenshot": "截取屏幕",
      "Settings": "设置",
      "Change hotkey": "更改快捷键",
      "Translation language": "翻译语言",
      "Translation service": "翻译服务",
      "Launch at login": "登录时启动",
      "Quit ScreenGlass": "退出 ScreenGlass",
      "Open release page": "打开发布页面",
      "Capture, OCR and translation": "截图、OCR 和翻译",
      "Back": "返回",
      "System": "系统",
      "Platform": "平台",
      "Session": "会话",
      "Capture": "截图",
      "Portal": "门户",
      "Permission": "权限",
      "Request permission": "请求权限",
      "Refresh": "刷新",
      "Hotkey": "快捷键",
      "Screenshot": "屏幕截图",
      "Recognition and translation": "识别和翻译",
      "OCR language": "OCR 语言",
      "Auto (system)": "自动（系统）",
      "Auto (all installed)": "自动（所有已安装）",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "自动模式会使用所有已安装的语言包，因此可识别多语言混合的截图。",
      "Online OCR fallback": "在线 OCR 备用",
      "helloworld (public test key)": "helloworld（公共测试密钥）",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "仅当两个本地引擎都找不到任何文字时使用。此时所选区域会上传到 api.ocr.space。",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "首先运行内置离线引擎：无需密钥、无需网络，支持菜单中的全部 13 种语言，包括中文、日文和韩文。自动模式会加载英语、俄语、中文、日文和韩文；选择某个语言则只加载该语言。如果找不到文字，则使用系统引擎作为后备。",
      "Translate to": "翻译为",
      "Translation font": "翻译字体",
      "Pixel (ScreenGlass)": "像素体（ScreenGlass）",
      "System font": "系统字体",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "应用于翻译文本和绘制在截图上的文字。中文、日文和韩文始终使用内置的 Noto 字体。",
      "Saving": "保存",
      "Format": "格式",
      "Beautify": "美化",
      "What does Beautify do?": "美化有什么作用？",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "将保存的截图四角变圆，并使其外部区域透明——不添加边框、留白或阴影。圆角导出始终保存为 PNG，截图本身保持不变。",
      "Copy after saving": "保存后复制",
      "Folder": "文件夹",
      "Change folder": "更改文件夹",
      "Default": "默认",
      "Application": "应用",
      "Version": "版本",
      "Identifier": "标识符",
      "Language": "语言",
      "Interface language": "界面语言",
      "Releases": "发布版本",
      "Quit": "退出",
      "Start a capture from any app": "从任何应用发起截图",
      "Press a key or combination": "按下按键或组合键",
      "Press a key or combination…": "按下按键或组合键…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + 按键，或单个按键，例如 Print Screen、Delete 或 F8。",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + 按键，或单个按键，例如 Print Screen、Delete 或 F8。",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "字母和数字需要配合修饰键。单独按键适用于 F1–F24、Delete、Insert、Home、End、Page Up/Down、Print Screen、Scroll Lock、Pause、方向键和媒体键——此时该按键会在系统范围内被捕获。",
      "Use Print Screen": "使用 Print Screen",
      "Save": "保存",
      "Cancel": "取消",
      "Press Save to apply the shortcut.": "按“保存”以应用快捷键。",
      "Hotkey: {hotkey}": "快捷键：{hotkey}",
      "Where recognised text is translated": "识别出的文字翻译到",
      "Which engine translates your text": "哪个引擎翻译你的文字",
      "API key": "API 密钥",
      "Paste your API key": "粘贴你的 API 密钥",
      "Stored locally in settings.json and sent only to the selected service.":
        "保存在本地 settings.json 中，只发送给所选服务。",
      "Save key": "保存密钥",
      "Google and MyMemory work without an API key.": "Google 和 MyMemory 无需 API 密钥即可使用。",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "免费，无需 API 密钥。如果第一个 Google 接口受限，会使用第二个。",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "免费，无需 API 密钥。匿名使用每天约 5,000 个字符。",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "免费套餐：创建 DeepL API 密钥（以 :fx 结尾）并粘贴到下方。",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "免费套餐：创建 Yandex Translate API 密钥并粘贴到下方。",
      "Running": "运行中",
      "Error": "错误",
      "No access": "无访问权限",
      "Tray mode": "托盘模式",
      "No screen access": "无法访问屏幕",
      "Browser preview": "浏览器预览",
      "Could not load settings: {error}": "无法加载设置：{error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "美化始终保存为 PNG，以保持圆角透明",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "未找到系统 OCR 语言包。内置离线引擎仍可识别文字，包括中文、日文和韩文。",
      "Installed OCR language packs are listed in the desktop app.":
        "已安装的 OCR 语言包会在桌面应用中列出。",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "已安装 {count} 个 OCR 语言包。自动模式会识别全部语言包，包括多语言混合截图。",
      "Folder selection is only available in the desktop app": "仅在桌面应用中可选择文件夹",
      "Screenshots folder updated": "截图文件夹已更新",
      "Screenshots go to the default folder": "截图将保存到默认文件夹",
      "Autostart enabled": "已启用开机启动",
      "Autostart disabled": "已禁用开机启动",
      "Translation language: {label}": "翻译语言：{label}",
      "Translate to: {label}": "翻译为：{label}",
      "Translation service: {label}": "翻译服务：{label}",
      "{provider} API key": "{provider} API 密钥",
      "Paste an API key first": "请先粘贴 API 密钥",
      "API key saved": "API 密钥已保存",
      "available": "可用",
      "not used": "未使用",
      "allowed": "已允许",
      "denied": "已拒绝",
      "Could not read system state: {error}": "无法读取系统状态：{error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "已发送权限请求。如果系统提示，请重启应用。",
      "Update available: ScreenGlass v{latest}": "有可用更新：ScreenGlass v{latest}",
      "key": "密钥",
      "free": "免费",
      "Drag to select an area": "拖动以选择区域",
      "cancel": "取消",
      "Capturing screen…": "正在截图…",
      "Select (V)": "选择 (V)",
      "Pen (P)": "画笔 (P)",
      "Arrow (A)": "箭头 (A)",
      "Rectangle (R)": "矩形 (R)",
      "Text (T)": "文字 (T)",
      "Undo (Ctrl+Z)": "撤销 (Ctrl+Z)",
      "Redo (Ctrl+Y)": "重做 (Ctrl+Y)",
      "Recognise text (Enter)": "识别文字 (Enter)",
      "Translate (Ctrl+Enter)": "翻译 (Ctrl+Enter)",
      "Copy (Ctrl+C)": "复制 (Ctrl+C)",
      "Save (Ctrl+S)": "保存 (Ctrl+S)",
      "Share": "分享",
      "Close (Esc)": "关闭 (Esc)",
      "Close": "关闭",
      "Recognised text": "识别出的文字",
      "Copy text": "复制文字",
      "Translate": "翻译",
      "Translation": "翻译",
      "Copy translation": "复制翻译",
      "Hide on image": "在图片上隐藏",
      "Show on image": "在图片上显示",
      "Text…": "文字…",
      "Update available: ScreenGlass v{latest} — download":
        "有可用更新：ScreenGlass v{latest} — 下载",
      "Could not display the screenshot": "无法显示截图",
      "Select an area first": "请先选择区域",
      "Draw inside the selected area": "在所选区域内绘制",
      "Image copied to clipboard": "图片已复制到剪贴板",
      "Image sent to clipboard": "图片已发送到剪贴板",
      "Text copied": "文字已复制",
      "Text sent to clipboard": "文字已发送到剪贴板",
      "Translation copied": "翻译已复制",
      "Translation sent to clipboard": "翻译已发送到剪贴板",
      "Saved: {path}": "已保存：{path}",
      "Ready to share: {path}": "准备好分享：{path}",
      "Run OCR first": "请先运行 OCR",
      "Translating…": "正在翻译…",
      "No text found": "未找到文字",
      "OCR + translation": "OCR + 翻译",
      "Language not supported — {count} lines left unchanged.":
        "不支持该语言 — {count} 行保持不变。",
      "Language not supported: {count} lines left unchanged":
        "不支持该语言：{count} 行保持不变",
      "Text size": "文字大小",
      "Line thickness": "线条粗细",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} 行 · {language} · {ms} 毫秒",
      "{ms} ms · {from} → {to}": "{ms} 毫秒 · {from} → {to}"
    },
    ja: {
      "Screen capture is ready": "画面キャプチャの準備ができました",
      "Hide panel": "パネルを隠す",
      "ScreenGlass menu": "ScreenGlass メニュー",
      "Take screenshot": "スクリーンショットを撮る",
      "Settings": "設定",
      "Change hotkey": "ショートカットを変更",
      "Translation language": "翻訳先の言語",
      "Translation service": "翻訳サービス",
      "Launch at login": "ログイン時に起動",
      "Quit ScreenGlass": "ScreenGlass を終了",
      "Open release page": "リリースページを開く",
      "Capture, OCR and translation": "キャプチャ、OCR、翻訳",
      "Back": "戻る",
      "System": "システム",
      "Platform": "プラットフォーム",
      "Session": "セッション",
      "Capture": "キャプチャ",
      "Portal": "ポータル",
      "Permission": "権限",
      "Request permission": "権限を要求",
      "Refresh": "更新",
      "Hotkey": "ショートカット",
      "Screenshot": "スクリーンショット",
      "Recognition and translation": "認識と翻訳",
      "OCR language": "OCR 言語",
      "Auto (system)": "自動（システム）",
      "Auto (all installed)": "自動（インストール済みすべて）",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "自動ではインストール済みのすべての言語パックを使用するため、複数言語が混ざったスクリーンショットも認識できます。",
      "Online OCR fallback": "オンライン OCR の代替",
      "helloworld (public test key)": "helloworld（公開テストキー）",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "ローカルの 2 つのエンジンで文字がまったく見つからない場合にのみ使われます。選択範囲は api.ocr.space にアップロードされます。",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "まず同梱のオフラインエンジンが動作します。キーもネットワークも不要で、中国語・日本語・韓国語を含むメニューの 13 言語すべてに対応します。自動モードは英語・ロシア語・中国語・日本語・韓国語を読み込みます。特定の言語だけを読み込むにはその言語を選択してください。文字が見つからない場合は、システムのエンジンが代替として使われます。",
      "Translate to": "翻訳先",
      "Translation font": "翻訳のフォント",
      "Pixel (ScreenGlass)": "ピクセル（ScreenGlass）",
      "System font": "システムフォント",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "翻訳されたテキストとスクリーンショットに描画されるテキストに適用されます。中国語・日本語・韓国語は常に同梱の Noto フォントを使用します。",
      "Saving": "保存",
      "Format": "形式",
      "Beautify": "装飾",
      "What does Beautify do?": "装飾とは？",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "保存するスクリーンショットの角を丸め、その外側を透明にします。枠・余白・影は付けません。角丸の書き出しは常に PNG で保存され、キャプチャ自体は変わりません。",
      "Copy after saving": "保存後にコピー",
      "Folder": "フォルダー",
      "Change folder": "フォルダーを変更",
      "Default": "既定",
      "Application": "アプリ",
      "Version": "バージョン",
      "Identifier": "識別子",
      "Language": "言語",
      "Interface language": "表示言語",
      "Releases": "リリース",
      "Quit": "終了",
      "Start a capture from any app": "どのアプリからでもキャプチャ",
      "Press a key or combination": "キーまたは組み合わせを押す",
      "Press a key or combination…": "キーまたは組み合わせを押してください…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + キー、または Print Screen、Delete、F8 などの単キー。",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + キー、または Print Screen、Delete、F8 などの単キー。",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "英字と数字には修飾キーが必要です。単独のキーは F1–F24、Delete、Insert、Home、End、Page Up/Down、Print Screen、Scroll Lock、Pause、矢印キー、メディアキーで使用できます。そのキーはシステム全体で捕捉されます。",
      "Use Print Screen": "Print Screen を使う",
      "Save": "保存",
      "Cancel": "キャンセル",
      "Press Save to apply the shortcut.": "ショートカットを適用するには保存を押してください。",
      "Hotkey: {hotkey}": "ショートカット: {hotkey}",
      "Where recognised text is translated": "認識したテキストの翻訳先",
      "Which engine translates your text": "テキストを翻訳するエンジン",
      "API key": "API キー",
      "Paste your API key": "API キーを貼り付け",
      "Stored locally in settings.json and sent only to the selected service.":
        "settings.json にローカル保存され、選択したサービスにのみ送信されます。",
      "Save key": "キーを保存",
      "Google and MyMemory work without an API key.": "Google と MyMemory は API キーなしで動作します。",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "無料・API キー不要。最初の Google エンドポイントが制限されている場合は 2 つ目が使われます。",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "無料・API キー不要。匿名利用は 1 日あたり約 5,000 文字までです。",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "無料プラン：DeepL API キー（:fx で終わる）を作成し、下に貼り付けてください。",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "無料プラン：Yandex Translate API キーを作成し、下に貼り付けてください。",
      "Running": "実行中",
      "Error": "エラー",
      "No access": "アクセスなし",
      "Tray mode": "トレイモード",
      "No screen access": "画面へのアクセスなし",
      "Browser preview": "ブラウザープレビュー",
      "Could not load settings: {error}": "設定を読み込めませんでした: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "装飾では角丸の透明を保つため常に PNG で保存します",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "システムの OCR 言語パックが見つかりませんでした。同梱のオフラインエンジンは中国語・日本語・韓国語を含むテキストを読み取れます。",
      "Installed OCR language packs are listed in the desktop app.":
        "インストール済みの OCR 言語パックはデスクトップアプリで表示されます。",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "インストール済みの OCR 言語パック: {count}。自動はすべてを認識し、複数言語のスクリーンショットにも対応します。",
      "Folder selection is only available in the desktop app":
        "フォルダーの選択はデスクトップアプリでのみ可能です",
      "Screenshots folder updated": "スクリーンショットのフォルダーを更新しました",
      "Screenshots go to the default folder": "スクリーンショットは既定のフォルダーに保存されます",
      "Autostart enabled": "自動起動を有効にしました",
      "Autostart disabled": "自動起動を無効にしました",
      "Translation language: {label}": "翻訳先の言語: {label}",
      "Translate to: {label}": "翻訳先: {label}",
      "Translation service: {label}": "翻訳サービス: {label}",
      "{provider} API key": "{provider} API キー",
      "Paste an API key first": "先に API キーを貼り付けてください",
      "API key saved": "API キーを保存しました",
      "available": "利用可能",
      "not used": "未使用",
      "allowed": "許可",
      "denied": "拒否",
      "Could not read system state: {error}": "システムの状態を読み取れませんでした: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "権限要求を送信しました。システムから求められた場合はアプリを再起動してください。",
      "Update available: ScreenGlass v{latest}": "更新があります: ScreenGlass v{latest}",
      "key": "キー",
      "free": "無料",
      "Drag to select an area": "範囲を選択",
      "cancel": "キャンセル",
      "Capturing screen…": "画面をキャプチャ中…",
      "Select (V)": "選択 (V)",
      "Pen (P)": "ペン (P)",
      "Arrow (A)": "矢印 (A)",
      "Rectangle (R)": "矩形 (R)",
      "Text (T)": "テキスト (T)",
      "Undo (Ctrl+Z)": "元に戻す (Ctrl+Z)",
      "Redo (Ctrl+Y)": "やり直し (Ctrl+Y)",
      "Recognise text (Enter)": "テキストを認識 (Enter)",
      "Translate (Ctrl+Enter)": "翻訳 (Ctrl+Enter)",
      "Copy (Ctrl+C)": "コピー (Ctrl+C)",
      "Save (Ctrl+S)": "保存 (Ctrl+S)",
      "Share": "共有",
      "Close (Esc)": "閉じる (Esc)",
      "Close": "閉じる",
      "Recognised text": "認識したテキスト",
      "Copy text": "テキストをコピー",
      "Translate": "翻訳",
      "Translation": "翻訳",
      "Copy translation": "翻訳をコピー",
      "Hide on image": "画像上で隠す",
      "Show on image": "画像上で表示",
      "Text…": "テキスト…",
      "Update available: ScreenGlass v{latest} — download":
        "更新があります: ScreenGlass v{latest} — ダウンロード",
      "Could not display the screenshot": "スクリーンショットを表示できませんでした",
      "Select an area first": "先に範囲を選択してください",
      "Draw inside the selected area": "選択した範囲内に描いてください",
      "Image copied to clipboard": "画像をクリップボードにコピーしました",
      "Image sent to clipboard": "画像をクリップボードに送りました",
      "Text copied": "テキストをコピーしました",
      "Text sent to clipboard": "テキストをクリップボードに送りました",
      "Translation copied": "翻訳をコピーしました",
      "Translation sent to clipboard": "翻訳をクリップボードに送りました",
      "Saved: {path}": "保存しました: {path}",
      "Ready to share: {path}": "共有の準備ができました: {path}",
      "Run OCR first": "先に OCR を実行してください",
      "Translating…": "翻訳中…",
      "No text found": "テキストが見つかりません",
      "OCR + translation": "OCR + 翻訳",
      "Language not supported — {count} lines left unchanged.":
        "言語は未対応です — {count} 行はそのままです。",
      "Language not supported: {count} lines left unchanged":
        "言語は未対応です: {count} 行はそのまま",
      "Text size": "文字サイズ",
      "Line thickness": "線の太さ",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines} 行 · {language} · {ms} ms",
      "{ms} ms · {from} → {to}": "{ms} ms · {from} → {to}"
    },
    ko: {
      "Screen capture is ready": "화면 캡처 준비 완료",
      "Hide panel": "패널 숨기기",
      "ScreenGlass menu": "ScreenGlass 메뉴",
      "Take screenshot": "스크린샷 찍기",
      "Settings": "설정",
      "Change hotkey": "단축키 변경",
      "Translation language": "번역 언어",
      "Translation service": "번역 서비스",
      "Launch at login": "로그인 시 실행",
      "Quit ScreenGlass": "ScreenGlass 종료",
      "Open release page": "릴리스 페이지 열기",
      "Capture, OCR and translation": "캡처, OCR 및 번역",
      "Back": "뒤로",
      "System": "시스템",
      "Platform": "플랫폼",
      "Session": "세션",
      "Capture": "캡처",
      "Portal": "포털",
      "Permission": "권한",
      "Request permission": "권한 요청",
      "Refresh": "새로 고침",
      "Hotkey": "단축키",
      "Screenshot": "스크린샷",
      "Recognition and translation": "인식 및 번역",
      "OCR language": "OCR 언어",
      "Auto (system)": "자동(시스템)",
      "Auto (all installed)": "자동(설치된 모든 항목)",
      "Auto runs every installed language pack, so mixed-language screenshots are recognised.":
        "자동은 설치된 모든 언어 팩을 사용하므로 여러 언어가 섞인 스크린샷도 인식합니다.",
      "Online OCR fallback": "온라인 OCR 대체",
      "helloworld (public test key)": "helloworld(공개 테스트 키)",
      "Only used when both local engines find no text at all. The selected area is then uploaded to api.ocr.space.":
        "두 로컬 엔진이 모두 아무 텍스트도 찾지 못할 때만 사용됩니다. 선택한 영역은 api.ocr.space로 업로드됩니다.",
      "The bundled offline engine runs first: no key, no network, and all 13 menu languages including Chinese, Japanese and Korean. Automatic mode loads English, Russian, Chinese, Japanese and Korean; pick a language to load just that one. If it finds nothing, the system engine is used as a fallback.":
        "먼저 내장 오프라인 엔진이 실행됩니다. 키와 네트워크가 필요 없고 중국어, 일본어, 한국어를 포함한 메뉴의 13개 언어를 모두 지원합니다. 자동 모드는 영어, 러시아어, 중국어, 일본어, 한국어를 불러옵니다. 하나만 불러오려면 해당 언어를 선택하세요. 아무것도 찾지 못하면 시스템 엔진이 대체로 사용됩니다.",
      "Translate to": "번역 대상",
      "Translation font": "번역 글꼴",
      "Pixel (ScreenGlass)": "픽셀(ScreenGlass)",
      "System font": "시스템 글꼴",
      "Applies to the translated text and to the text painted on the screenshot. Chinese, Japanese and Korean always keep their bundled Noto fonts.":
        "번역된 텍스트와 스크린샷에 그려지는 텍스트에 적용됩니다. 중국어, 일본어, 한국어는 항상 포함된 Noto 글꼴을 유지합니다.",
      "Saving": "저장",
      "Format": "형식",
      "Beautify": "꾸미기",
      "What does Beautify do?": "꾸미기는 무엇을 하나요?",
      "Rounds the corners of the saved screenshot and makes everything outside them transparent — no frame, padding or shadow. Rounded exports are always saved as PNG, and the capture itself is unchanged.":
        "저장된 스크린샷의 모서리를 둥글게 하고 바깥 영역을 투명하게 만듭니다. 테두리, 여백 또는 그림자 없이요. 둥근 모서리 내보내기는 항상 PNG로 저장되며 캡처 자체는 변경되지 않습니다.",
      "Copy after saving": "저장 후 복사",
      "Folder": "폴더",
      "Change folder": "폴더 변경",
      "Default": "기본",
      "Application": "앱",
      "Version": "버전",
      "Identifier": "식별자",
      "Language": "언어",
      "Interface language": "인터페이스 언어",
      "Releases": "릴리스",
      "Quit": "종료",
      "Start a capture from any app": "어떤 앱에서든 캡처 시작",
      "Press a key or combination": "키 또는 조합을 누르세요",
      "Press a key or combination…": "키 또는 조합을 누르세요…",
      "Alt/Ctrl/Shift/Super + key, or a single key like Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + 키, 또는 Print Screen, Delete, F8 같은 단일 키.",
      "Alt/Ctrl/Shift/Super + key, or a single key such as Print Screen, Delete or F8.":
        "Alt/Ctrl/Shift/Super + 키, 또는 Print Screen, Delete, F8 같은 단일 키.",
      "Letters and digits need a modifier. Single keys work for F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, arrows and media keys — the key is then captured system-wide.":
        "문자와 숫자에는 보조 키가 필요합니다. 단일 키는 F1–F24, Delete, Insert, Home, End, Page Up/Down, Print Screen, Scroll Lock, Pause, 화살표 및 미디어 키에 사용할 수 있으며, 해당 키는 시스템 전체에서 캡처됩니다.",
      "Use Print Screen": "Print Screen 사용",
      "Save": "저장",
      "Cancel": "취소",
      "Press Save to apply the shortcut.": "단축키를 적용하려면 저장을 누르세요.",
      "Hotkey: {hotkey}": "단축키: {hotkey}",
      "Where recognised text is translated": "인식된 텍스트가 번역되는 곳",
      "Which engine translates your text": "텍스트를 번역하는 엔진",
      "API key": "API 키",
      "Paste your API key": "API 키를 붙여넣으세요",
      "Stored locally in settings.json and sent only to the selected service.":
        "settings.json에 로컬로 저장되며 선택한 서비스로만 전송됩니다.",
      "Save key": "키 저장",
      "Google and MyMemory work without an API key.": "Google과 MyMemory는 API 키 없이 작동합니다.",
      "Free, no API key. A second Google endpoint is used if the first is rate-limited.":
        "무료, API 키 불필요. 첫 번째 Google 엔드포인트가 제한되면 두 번째가 사용됩니다.",
      "Free, no API key. Anonymous use allows about 5,000 characters a day.":
        "무료, API 키 불필요. 익명 사용은 하루 약 5,000자까지 가능합니다.",
      "Free tier: create a DeepL API key (it ends with :fx) and paste it below.":
        "무료 요금제: DeepL API 키(:fx로 끝남)를 만들어 아래에 붙여넣으세요.",
      "Free tier: create a Yandex Translate API key and paste it below.":
        "무료 요금제: Yandex Translate API 키를 만들어 아래에 붙여넣으세요.",
      "Running": "실행 중",
      "Error": "오류",
      "No access": "접근 권한 없음",
      "Tray mode": "트레이 모드",
      "No screen access": "화면 접근 권한 없음",
      "Browser preview": "브라우저 미리보기",
      "Could not load settings: {error}": "설정을 불러오지 못했습니다: {error}",
      "Beautify always saves PNG so the rounded corners stay transparent":
        "꾸미기는 둥근 모서리의 투명도를 유지하기 위해 항상 PNG로 저장합니다",
      "No system OCR language pack was found. The bundled offline engine still reads text, including Chinese, Japanese and Korean.":
        "시스템 OCR 언어 팩을 찾지 못했습니다. 내장 오프라인 엔진은 중국어, 일본어, 한국어를 포함한 텍스트를 읽을 수 있습니다.",
      "Installed OCR language packs are listed in the desktop app.":
        "설치된 OCR 언어 팩은 데스크톱 앱에 표시됩니다.",
      "{count} OCR language packs installed. Auto recognises all of them, including mixed-language screenshots.":
        "설치된 OCR 언어 팩: {count}. 자동은 여러 언어가 섞인 스크린샷을 포함해 모두를 인식합니다.",
      "Folder selection is only available in the desktop app":
        "폴더 선택은 데스크톱 앱에서만 가능합니다",
      "Screenshots folder updated": "스크린샷 폴더가 업데이트되었습니다",
      "Screenshots go to the default folder": "스크린샷이 기본 폴더에 저장됩니다",
      "Autostart enabled": "자동 실행 켜짐",
      "Autostart disabled": "자동 실행 꺼짐",
      "Translation language: {label}": "번역 언어: {label}",
      "Translate to: {label}": "번역 대상: {label}",
      "Translation service: {label}": "번역 서비스: {label}",
      "{provider} API key": "{provider} API 키",
      "Paste an API key first": "먼저 API 키를 붙여넣으세요",
      "API key saved": "API 키를 저장했습니다",
      "available": "사용 가능",
      "not used": "사용 안 함",
      "allowed": "허용됨",
      "denied": "거부됨",
      "Could not read system state: {error}": "시스템 상태를 읽지 못했습니다: {error}",
      "Permission request sent. Restart the app if the system asks for it.":
        "권한 요청을 보냈습니다. 시스템이 요구하면 앱을 다시 시작하세요.",
      "Update available: ScreenGlass v{latest}": "업데이트 있음: ScreenGlass v{latest}",
      "key": "키",
      "free": "무료",
      "Drag to select an area": "영역을 선택하세요",
      "cancel": "취소",
      "Capturing screen…": "화면 캡처 중…",
      "Select (V)": "선택 (V)",
      "Pen (P)": "펜 (P)",
      "Arrow (A)": "화살표 (A)",
      "Rectangle (R)": "사각형 (R)",
      "Text (T)": "텍스트 (T)",
      "Undo (Ctrl+Z)": "실행 취소 (Ctrl+Z)",
      "Redo (Ctrl+Y)": "다시 실행 (Ctrl+Y)",
      "Recognise text (Enter)": "텍스트 인식 (Enter)",
      "Translate (Ctrl+Enter)": "번역 (Ctrl+Enter)",
      "Copy (Ctrl+C)": "복사 (Ctrl+C)",
      "Save (Ctrl+S)": "저장 (Ctrl+S)",
      "Share": "공유",
      "Close (Esc)": "닫기 (Esc)",
      "Close": "닫기",
      "Recognised text": "인식된 텍스트",
      "Copy text": "텍스트 복사",
      "Translate": "번역",
      "Translation": "번역",
      "Copy translation": "번역 복사",
      "Hide on image": "이미지에서 숨기기",
      "Show on image": "이미지에서 표시",
      "Text…": "텍스트…",
      "Update available: ScreenGlass v{latest} — download":
        "업데이트 있음: ScreenGlass v{latest} — 다운로드",
      "Could not display the screenshot": "스크린샷을 표시하지 못했습니다",
      "Select an area first": "먼저 영역을 선택하세요",
      "Draw inside the selected area": "선택한 영역 안에 그리세요",
      "Image copied to clipboard": "이미지를 클립보드에 복사했습니다",
      "Image sent to clipboard": "이미지를 클립보드로 보냈습니다",
      "Text copied": "텍스트를 복사했습니다",
      "Text sent to clipboard": "텍스트를 클립보드로 보냈습니다",
      "Translation copied": "번역을 복사했습니다",
      "Translation sent to clipboard": "번역을 클립보드로 보냈습니다",
      "Saved: {path}": "저장됨: {path}",
      "Ready to share: {path}": "공유 준비 완료: {path}",
      "Run OCR first": "먼저 OCR을 실행하세요",
      "Translating…": "번역 중…",
      "No text found": "텍스트를 찾지 못했습니다",
      "OCR + translation": "OCR + 번역",
      "Language not supported — {count} lines left unchanged.":
        "지원하지 않는 언어 — 변경되지 않은 줄: {count}.",
      "Language not supported: {count} lines left unchanged":
        "지원하지 않는 언어: 변경되지 않은 줄 — {count}",
      "Text size": "텍스트 크기",
      "Line thickness": "선 두께",
      "{engine} · {lines} lines · {language} · {ms} ms":
        "{engine} · {lines}줄 · {language} · {ms}ms",
      "{ms} ms · {from} → {to}": "{ms}ms · {from} → {to}"
    }
  };

  const ATTRS = ["title", "aria-label", "placeholder"];
  const textOrig = new WeakMap();
  const attrOrig = new WeakMap();
  let current = "en";
  let applying = false;

  function norm(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function lookup(source) {
    if (current === "en") return null;
    const dict = DICT[current];
    return dict && Object.prototype.hasOwnProperty.call(dict, source) ? dict[source] : null;
  }

  function t(template, vars) {
    let out = template;
    const translated = lookup(norm(template));
    if (translated !== null) out = translated;
    if (vars) {
      out = out.replace(/\{(\w+)\}/g, (match, key) =>
        vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : match
      );
    }
    return out;
  }

  function translateTextNode(node) {
    let raw = textOrig.get(node);
    if (raw === undefined) {
      raw = node.nodeValue;
      textOrig.set(node, raw);
    }
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m) return;
    const core = norm(m[2]);
    if (!core) return;
    const tr = lookup(core);
    const next = tr === null ? raw : m[1] + tr + m[3];
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    let map = attrOrig.get(el);
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      if (!map) {
        map = {};
        attrOrig.set(el, map);
      }
      const cur = el.getAttribute(attr);
      let raw = map[attr];
      if (raw === undefined) {
        raw = cur;
        map[attr] = raw;
      } else {
        const expected = lookup(norm(raw)) === null ? raw : lookup(norm(raw));
        if (cur !== expected) {
          raw = cur;
          map[attr] = raw;
        }
      }
      const tr = lookup(norm(raw));
      const next = tr === null ? raw : tr;
      if (cur !== next) el.setAttribute(attr, next);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
      translateAttrs(root);
    }
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      {
        acceptNode(node) {
          if (
            node.nodeType === 1 &&
            (node.tagName === "SCRIPT" || node.tagName === "STYLE")
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      },
      false
    );
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) translateTextNode(node);
      else if (node.nodeType === 1) translateAttrs(node);
    }
  }

  function apply() {
    if (applying || !document.body) return;
    applying = true;
    try {
      walk(document.body);
    } finally {
      applying = false;
    }
  }

  function setLanguage(lang) {
    const key = String(lang || "").toLowerCase();
    current = Object.prototype.hasOwnProperty.call(DICT, key) ? key : "en";
    document.documentElement.lang = current;
    apply();
  }

  const observer = new MutationObserver((mutations) => {
    if (applying) return;
    applying = true;
    try {
      for (const m of mutations) {
        if (m.type === "childList") {
          m.addedNodes.forEach((n) => walk(n));
        } else if (m.type === "characterData") {
          translateTextNode(m.target);
        } else if (m.type === "attributes") {
          translateAttrs(m.target);
        }
      }
    } finally {
      applying = false;
    }
  });

  if (document.documentElement) {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  window.I18N = { t, setLanguage, getLanguage: () => current, apply };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply, { once: true });
  } else {
    apply();
  }
})();
