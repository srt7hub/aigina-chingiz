# Приглашение Чингиза и Айгины

Статический сайт в стиле «Винный шёлк и семейное письмо». HTML, CSS, JavaScript без зависимостей. Шрифты и графика хранятся локально. Предыдущая версия HTML/CSS/JS сохранена в `versions/v1/`.

## Локальный запуск

`npm run dev` — открыть http://localhost:3000.

После правок обновить страницу в браузере.

## Vercel

`npm run build` создаёт папку `dist/`. В проекте есть `vercel.json` с настройками сборки. При импорте репозитория выбрать Framework Preset: Other. Команда сборки — `npm run build`, Output Directory — `dist`. База данных и переменные окружения не нужны.

## Данные

- Дата: 5 февраля 2027. Дата и год подтверждены парой. При изменении обновить тексты и атрибуты дат в `index.html`, а также параметры календаря в `app.js`.
- Telegram: `Aigina_arr`, параметр `telegram` в `app.js`. Кнопка открывает личный чат, сообщения автоматически не отправляются.
- Адреса и ссылки 2ГИС: в `index.html`.
- Иллюстрации зданий условные, не являются архитектурными портретами площадок.
- Публикация на Vercel пока не выполнялась.

## Анимации и обратный отсчёт

Таймер считает до 5 февраля 2027, 14:00 в Башкортостане (UTC+5). После начала показывает «Наш день настал!», после 23:00 — памятную подпись. Расчёт опирается на часы устройства; в скрытой вкладке обновления приостановлены и пересчитываются после возвращения.

Добавлены последовательное появление имён, лёгкое покачивание нагрудника и бүрека, прорисовка нити при чтении программы и приподнимание письма при наведении или фокусе. Бесконечные движения предметов приостанавливаются вне экрана. Настройка `prefers-reduced-motion` отключает декоративные движения.

Бүрек: `assets/burek-reference.png`, подготовлен из фотографии пользователя `i (8).webp` встроенным ImageGen. Сохранены тёмно-зелёная вышитая деталь, натуральный мех и два хвоста; удалены фон и чёрная подставка. Промпт правки: «Isolate this exact Bashkir burek from the supplied photograph. Remove grey background and black display stand. Preserve the tall curved dark green embroidered panel, exact gold and silver embroidery, natural golden fox fur and both long dangling fox-fur tails. Keep colours, silhouette and perspective. Transparent background, no redesign or recoloring; gently complete only cropped tail tips.» Предыдущий вариант `assets/burek.png` сохранён, но больше не используется на странице.

Шрифты Great Vibes, Oranienbaum, Cormorant Garamond и Manrope распространяются по SIL Open Font License; лицензии включены в `assets/`.

## Декоративные материалы версии 2

Созданы встроенным ImageGen; это художественная стилизация, не фотография музейного предмета. Файлы проекта: `assets/wine-silk.png`, `assets/heirloom.png`.

Промпт шёлка: «Photograph only luxurious deep oxblood burgundy silk satin draped softly, very dark rich wine with subtle luminous wine-red folds. Sweeping fluid diagonal folds concentrated on outer edges and bottom, central 60 percent calm dark wine fabric for ivory calligraphic text overlay. Soft chiaroscuro editorial lighting, tactile fine silk weave. No objects, people, text or watermark.»

Промпт украшения: «Isolated traditional southern Bashkir women's breast ornament seltar, front view, transparent background. Broad bib-shaped coral-red beaded textile necklace, semicircular lower edge, antique silver coins with embossed floral patterns, coral bead netting, dangling silver coin chains, two narrow neck straps. Historical Bashkir craftsmanship, rich burgundy beads and aged silver, fine-art still life photography. Single object, no mannequin, person, text or frame.»

Обновление расположения: на странице используется `assets/burek-sticker.png` — самостоятельный стикер в завершении программы дня. Нагрудник снова расположен отдельно по центру. Стикер подготовлен встроенным ImageGen из `burek-reference.png`. Промпт правки: «Preserve the exact Bashkir headdress, green embroidered panel, golden fur and two tails. Turn the photographic cutout into a matte die-cut paper sticker, adding a continuous warm ivory silhouette border and a faint tight contact shadow. Transparent outside the sticker; no redesign, no rectangular background, no text.»


## Видеофон и вступительная обложка

`assets/wine-silk-motion.mp4` — бесшовный четырёхсекундный цикл, 720 × 1080, 24 кадра/с, H.264, около 202 КиБ. Получен программной анимацией складок из `wine-silk.png`, без внешнего видеосервиса. Пересоздание при установленном FFmpeg: `node scripts/render-silk.mjs`. Для обычной сборки FFmpeg не нужен.

Видео работает без звука, приостанавливается в скрытой вкладке и вне основных участков с тканью. При системном уменьшении движения, экономии трафика или блокировке автозапуска остаётся статичная фактура.

При первом открытии вкладки показана бордовая обложка с тиснением и золотой печатью: нажатие убирает печать и раскрывает две створки в стороны. Есть пропуск, клавиатурная навигация, Escape и повтор через кнопку внизу. Прямые ссылки на разделы обходят вступление. Без JavaScript содержание доступно сразу.

Утверждённая фраза: «С любовью приглашаем вас на наш никах». В блоке «Родные и близкие» уменьшены шрифты и сокращён текст.

Проверено локально: сборка, открытие и пропуск конверта, повторный показ, мобильный вид 400 × 792 в Яндекс Браузере. На реальном iPhone/Android и после публикации проверка пока не выполнялась.


## Музыка

Используется предоставленный пользователем Ed Sheeran — Perfect. Веб-версия `assets/music.m4a` (AAC 128 кбит/с, около 4,1 МиБ), без обрезки композиции. Исходный `ed-sheeran-perfect.mp3` остаётся локально и исключён из Git, дублировать его для сборки не нужно.

Музыка зациклена; сайт пытается включить её сразу. Если браузер запрещает автозапуск со звуком, запуск повторяется синхронно при click/touchend или нажатии Enter/пробела, в том числе при открытии конверта. Кнопка «Музыка» доступна на конверте и на странице. Выключение запоминается на время вкладки. В скрытой вкладке звук приостанавливается. Громкость задана 22%; некоторые мобильные браузеры управляют громкостью только через устройство.

Кнопка сохранения в календарь и генерация ICS удалены; календарь и отсчёт сохранены. Ускоренный видеофон использует локальные волны по двум осям и изменение освещения, вместо общего сдвига изображения. Это программная анимация фактуры.

Проверено: сборка, наличие медиа в `dist`, включение/выключение музыки и сохранение выключенного состояния при повторном открытии конверта в Яндекс Браузере. Проверка на настоящих iPhone/Android пока не выполнялась.


## Обложка по референсу

Новая полноэкранная обложка заменяет небольшой конверт. Бордовая бумага с тиснёными растениями и золотая восковая печать подготовлены встроенным ImageGen. Файлы: `assets/cover-embossed.png`, `assets/gold-wax-seal.png`. Золотая печать имеет прозрачный фон. Цвет бумаги затемнён стилями до основного бургунди сайта.

Промпт фактуры: «Portrait, face-on burgundy embossed paper surface filling every edge. Deep oxblood matte handmade paper. Tone-on-tone debossed botanical motifs, wild grasses, tiny flowers, understated folk ornamental flourishes. Calm central space for a separate seal. Grazing warm light, tactile relief. No seal, gold, text, phone, frame or mockup.»

Промпт печати: «A single antique champagne-gold wax seal, precisely straight on. Subtly irregular scalloped rim, double circular border, engraved botanical sprig, realistic soft studio light, luminous raised edges and darker grooves. Transparent background. No paper, envelope, text, letters or logo.»

При уменьшении движения анимация раскрытия пропускается. Проверены мобильный вид 400 × 792, открытие по печати и повторный показ в браузере. На настоящем телефоне проверка не выполнялась.


## Кружевной конверт ответа

Последний блок: текст и кнопка Telegram расположены на бордовой ткани над цельным закрытым айвори-конвертом с кружевным краем клапана. Выступающая карточка убрана. Монограмма «Ч & А» наложена текстом. Изображение `assets/ivory-lace-envelope.png` подготовлено встроенным ImageGen с прозрачным фоном. Проверены мобильный вид 400 × 792 и читаемость карточки; кнопка сохраняет адрес `https://t.me/Aigina_arr`.

Промпт: «A single elegant closed warm ivory paper envelope, landscape 1.5:1, straight-on, fully visible. Wide rounded V flap lined with antique ivory cotton lace: scalloped floral lace, tiny woven loops and embroidered flower petals, realistic translucent holes. Thick off-white stationery, soft shadow under lace edge, blank center for monogram added in code. Transparent background, tight contact shadow. No text, letters, wax seal, flowers outside, hands or backdrop.»


## Исправление музыки для iPhone и встроенных браузеров

Запуск перенесён с `pointerdown` на завершённые нажатия `click`/`touchend`. Открытие обложки и её пропуск также вызывают `play()` прямо из обработчика нажатия. Ожидание загрузки показывает «Загрузка…», не имитируя начавшееся воспроизведение. Отказ автозапуска оставляет кнопку «Включить», повторное нажатие пробует снова. Загружаются метаданные аудио (`preload=metadata`).

`npm test` проверяет отказ автозапуска, повтор по click/touchend, выключение пользователем и смену видимости страницы. Это проверка логики на модели браузера; проверка в Telegram на настоящем iPhone ещё требуется.

На `https://aigina-chingiz.vercel.app/` проверена отдача текущего AAC-файла: MIME `audio/mp4`, частичные ответы `206`, `Accept-Ranges: bytes`. Файл AAC-LC, 44,1 кГц, стерео. Ошибки отдачи файла при проверке не обнаружены.


## Свадьба, орнаменты и дресс-код

Основные тексты, заголовок вкладки, метаданные, календарь и подпись отсчёта используют слово «свадьба». Никах оставлен названием обряда на 14:00 в программе и в блоке мечети.

Добавлены авторские SVG-мотивы по предоставленным референсам: `assets/bashkir-weave.svg`, `assets/bashkir-gold.svg`, `assets/bashkir-scroll.svg`. Ромбы, завитки и кайма оформляют обложку, первый экран, переход к программе и раздел дресс-кода. Это графическая интерпретация референсов, без утверждения конкретного исторического происхождения узоров.

В `#dress-code` добавлены пять подписанных оттенков из предоставленной палитры: кремовый, песочный, пыльная роза, бургунди и винный. Указано пожелание добавить башкирские украшения, вышивку или национальный аксессуар. Пожелание сформулировано мягко, как в запросе пары.

Проверены сборка, регрессия музыки и десктопный/мобильный вид раздела дресс-кода (400 × 792 в браузере). На настоящем телефоне этот вариант ещё не проверялся.


## Стикеры украшений в дресс-коде

В блоке «Деталь, которая нас объединяет» добавлена композиция `assets/bashkir-jewelry-stickers.png` с прозрачным фоном, подготовленная встроенным ImageGen из предоставленного `IMG_6751.JPG`. На айвори показаны подвеска с серьгами, ажурное украшение с цепочками, длинные серьги и кольцо. Это наглядные примеры для выбора аксессуара. Исходная фотография не изменена.

Промпт правки: «Edit the attached silver jewelry product collage into one transparent-background collage of four photographic die-cut stickers. Preserve the recognizable spiral pendant necklace and matching round earrings, ornate curved silver ornament with cascading chains, long chain earrings, and one openwork ring. Arrange loosely in two rows, with narrow warm ivory silhouette borders and faint contact shadows, slight differing rotations. Remove black background, quadrant dividers and source brand marks; no replacement marks, captions, text, rectangular cards or added objects. Keep silver contrast readable on cream paper.»

Изображение загружается лениво, его размеры заданы в HTML. Добавлены подписи «Серьги · Подвески · Кольца», пояснение сокращено. Проверены сборка, тесты музыки и вид композиции при ширине 400 px. Настоящий iPhone для этой правки не проверялся.


Размещение по разметке пользователя: большой коллаж и подписи убраны. Четыре небольших декоративных стикера стоят по краям блока — два у заголовка и два возле нижнего текста. Используется исходная композиция как CSS-спрайт, без повторной генерации и изменения файла. Декоративные элементы скрыты от скринридера и не перехватывают нажатия. Расположение проверено в мобильном режиме 400 × 792; текст не перекрывается.

Стикеры увеличены примерно в 1,5 раза; нижние серьги подняты к завершающему тексту. Отступы подвески и кольца подогнаны после визуальной проверки в мобильном режиме, без наложения на строки.


## Детский портрет на первом экране

Одобренный парой составной снимок добавлен в `assets/childhood-portrait.webp` (960 × 1200, около 100 КБ). Исходный результат встроенного ImageGen сохранён отдельно в пользовательской папке generated_images; лица после согласования дополнительно не редактировались. Для сайта выполнено только уменьшение и сжатие в WebP.

Промпт генерации: «Combine both supplied childhood photographs into one natural archival family portrait. Preserve each child's original facial features, expression, hairstyle and age as closely as possible. Boy on the left, girl on the right, retain their original poses. Warm ivory background with restrained burgundy fabric at the edge, ivory childhood clothing and burgundy accents, soft natural light and fine photographic grain. No adult wedding styling, no text, no extra people.» Генеративное объединение не гарантирует побитового сохранения лиц; показанный вариант согласован пользователем перед размещением.

На компьютере фотография находится справа от имён, на телефоне — под именами. Оформлена как бумажный отпечаток с айвори-полями, тонкой рамкой и небольшим наклоном. Размеры изображения заданы заранее, загрузка приоритетная. Проверены сборка и снимки экрана Chromium при 400 × 950 и 1440 × 1000 с отключёнными анимациями. Проверка на настоящем iPhone и публикация этого варианта пока не выполнены.


Палитра дресс-кода обновлена по новому фото пары: нежно-голубой `#bccddd`, вишнёвый `#70141e`, кремовый `#f3e8d8`. Это визуально подобранные экранные оттенки по референсу, без заявления точного соответствия Pantone. Пять прежних образцов заменены тремя, сетка и подписи адаптированы под мобильный экран.


## Перестановка детей и новая музыка — 2 декабря 2026

На первом экране подключён `assets/childhood-portrait-v2.webp`: девочка слева, мальчик справа. Новый вариант выполнен встроенным ImageGen по одобренному портрету, затем уменьшен до 960 × 1200 и сохранён как WebP (около 95 КБ). Предыдущий файл сохранён. Промпт: «Swap only the positions of the existing children: girl on the LEFT, boy on the RIGHT. Preserve original facial identities, expressions, hair, age, individual poses and hands, proportions, clothing, ivory wall, burgundy curtain on the RIGHT edge, light, grain, crop and portrait aspect ratio. Do not mirror faces or reinterpret the photograph; reconstruct only occluded areas required for the swap. No text or new objects.» Генеративная правка может менять мелкие детали; точное пиксельное сохранение лиц не гарантируется.

Вместо прежней песни подключён `assets/khan-kyzy.m4a`, подготовленный из предоставленного пользователем `YUnir_Saginbaev_Zaliya_Ganiatullina_KHAN_KYZY_Sadykov_63077645.mp3`. AAC-LC, 128 кбит/с, 44,1 кГц, стерео, 3:50, около 3,74 МБ; контейнер с faststart. Исходный MP3 остаётся локально и исключён из Git. Управление музыкой и запуск по нажатию обложки сохранены. Сборка, декодирование AAC и тесты логики музыки проверены; настоящий iPhone не проверялся. Эта правка пока локальная.


Музыка заменена на предоставленный файл `Ajnur_LORIAN_Mansurov_Ziliya_Bahtieva_-_Irend_rg_irend_re_Bashkir_Version_(mp3.mn).aac`. Для сайта подключён `assets/irend-bashkir.m4a`: исходный AAC перепакован в M4A с faststart без перекодирования. Исходник сохранён локально, исключён из Git. По просьбе пользователя проверка сайта и повторные тесты для этой замены не выполнялись.
