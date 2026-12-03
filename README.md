# tttair.github.io

Сайт плагинов holoraze (адрес пока tttair.github.io, потом свой домен): главная со всеми плагинами, страница каждого плагина (описание, скачивание, установка, отпечатки SHA-256), видеоуроки и об авторе. Языки: русский (в разметке), English и o‘zbekcha (в `assets/site.js`).

Адрес `https://tttair.github.io/` и страницы `/soroka/`, `/galka/` прописаны в самих плагинах — их нельзя переименовывать.

| Что | Где |
|---|---|
| Главная | `index.html` |
| Страницы плагинов | `soroka/index.html`, `galka/index.html` |
| Стили и переводы | `assets/site.css`, `assets/site.js` |
| Установщики | `downloads/<плагин>/` |

## После выпуска плагина

```powershell
python tools\sync_downloads.py          # все плагины
python tools\sync_downloads.py galka    # только Galka
```

Скрипт берёт свежие `*-Setup-<версия>.exe` и `*-Mac-<версия>.zip` из папки `dist` плагина. Установщик для Windows он кладёт в архив `*-Windows-<версия>.zip`: голый `.exe` браузеры блокируют чаще. Если `.exe` не изменился, архив остаётся прежним, чтобы не сбрасывать доверие браузеров к файлу. Затем скрипт убирает старые версии и вписывает в страницы новую версию, размеры и отпечатки (у Windows — отпечаток самого `.exe`).

## Новый плагин

1. Скопировать `galka/` в папку с именем плагина и заменить тексты (RU — в разметке, EN/UZ — ключи в `assets/site.js`).
2. Добавить клип на таймлайн и карточку в `index.html`.
3. Добавить плагин в `PLUGINS` и страницу в `PAGES` в `tools/sync_downloads.py`.

## Видеоурок

Заменить блок `.monitor-screen` на странице плагина вставкой YouTube (адрес `youtube-nocookie.com` — без cookies).

## Предпросмотр

```powershell
python -m http.server 8767 --directory .
```
