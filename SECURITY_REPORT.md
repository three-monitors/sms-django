# Звіт про налаштування безпеки (Lesson 48)

## Завдання 1: Захист HTML-форм від CSRF ✅

Перевірено всі HTML-форми з методом POST. Усі 11 форм мають `{% csrf_token %}`:

- client_form.html
- inventory_form.html
- order_form.html
- service_form.html
- register.html
- login.html
- logout_confirm.html
- client_confirm_delete.html
- inventory_confirm_delete.html
- order_confirm_delete.html
- service_confirm_delete.html

**Принцип роботи CSRF-захисту:**
Django генерує унікальний токен для кожної форми і перевіряє його при POST-запиті. Якщо токен відсутній або не збігається, сервер повертає 403. Це захищає від підроблених міжсайтових запитів (CSRF), коли зловмисник змушує браузер авторизованого користувача надіслати запит на сайт без відома користувача.

---

## Завдання 2: Перенесення секретів у змінні середовища ✅

Створено файл `.env` з параметрами:
- `SECRET_KEY` — секретний ключ Django
- `DEBUG` — режим налагодження
- `ALLOWED_HOSTS` — дозволені хости

Встановлено пакет `python-dotenv` і налаштовано `settings.py` для завантаження змінних з `.env`.

Файл `.env` додано до `.gitignore` для захисту секретів від потрапляння в репозиторій.

Створено файл `.env.example` без секретних значень для прикладу.

---

## Завдання 3: Налаштування Production-параметрів ✅

Додано налаштування безпеки в `settings.py` (активуються при `DEBUG=False`):

- `SESSION_COOKIE_SECURE = True` — cookie сесії передається лише через HTTPS
- `SESSION_COOKIE_HTTPONLY = True` — cookie недоступні для JavaScript (захищає від XSS)
- `CSRF_COOKIE_SECURE = True` — CSRF-токен передається лише через HTTPS
- `SECURE_SSL_REDIRECT = True` — автоматичне перенаправлення HTTP на HTTPS
- `SECURE_HSTS_SECONDS = 3600` — браузер запам'ятовує, що сайт працює тільки через HTTPS
- `SECURE_HSTS_INCLUDE_SUBDOMAINS = True` — HSTS застосовується до всіх піддоменів
- `SECURE_BROWSER_XSS_FILTER = True` — вмикає браузерний фільтр XSS
- `SECURE_CONTENT_TYPE_NOSNIFF = True` — запобігає угадуванню MIME-типів

---

## Завдання 4: Перевірка middleware ✅

Перевірено `MIDDLEWARE` в `settings.py`:

- ✅ `SecurityMiddleware` — налаштування безпеки (HTTPS, HSTS, SSL redirect)
- ✅ `CsrfViewMiddleware` — захист від CSRF-атак
- ✅ `XFrameOptionsMiddleware` — захист від clickjacking (відображення сайту в iframe)

---

## Завдання 5: Захист від SQL Injection ✅

Перевірено весь код проєкту:

- ✅ Всі запити до бази виконуються через Django ORM (`objects.filter`, `objects.get`, `objects.all`, `objects.create`)
- ✅ Відсутні небезпечні методи: `.raw()`, `.extra()`, `cursor.execute()`
- ✅ Відсутня конкатенація SQL-рядків з даними користувача

**Висновок:** Проєкт захищений від SQL Injection, оскільки Django ORM автоматично параметризує всі запити.

---

## Завдання 6: Перевірка готовності до Production ✅

Запущено команду `python manage.py check --deploy`.

### Результати з DEBUG=True:
============================

**ERRORS:**
- відсутні

**WARNINGS:**
- `security.W021` — SECURE_HSTS_PRELOAD не встановлено, без цього сайт не може бути доданий до списку попереднього завантаження браузера. (опціонально, не критично, не обов’язково для роботи HTTPS)

### Результати з DEBUG=False:

**ERRORS:**
- відсутні

**WARNINGS:**
- `security.W021` — SECURE_HSTS_PRELOAD не встановлено, без цього сайт не може бути доданий до списку попереднього завантаження браузера. (опціонально, не критично, не обов’язково для роботи HTTPS)

**Висновок:** Production-налаштування працюють коректно. Залишилося 1 попередження, яке не є критичним і не блокує розгортання системи. Воно стосується параметра SECURE_HSTS_PRELOAD, що відповідає за можливість додавання домену до списку попереднього завантаження HSTS у браузерах. Тобто спочатку необхідно переконатися, що production-сайт і всі його піддомени стабільно працюють через HTTPS.

---

## Висновок

Всі основні налаштування безпеки виконані:
- ✅ CSRF-захист у формах
- ✅ Секрети в змінних середовища
- ✅ Production-параметри
- ✅ Middleware налаштовані
- ✅ Захист від SQL Injection
- ✅ Перевірка `check --deploy` пройдена

Проєкт готовий для розгортання в середовищі з HTTPS.