# МЫС — сайт о проекте (`about.soufos.ru`)

Статическая страница: `index.html`, `style.css`, `theme.js` (тема до отрисовки и
переключатель), `fonts/`. Без сборки, фреймворков и внешних запросов.

## Локально

```sh
python -m http.server -d landing 8080
# http://localhost:8080
```

## Конфиг ссылок

Тот же список стоит HTML-комментарием в начале `index.html`. При замене поменяйте
и все соответствующие `href` в разметке.

```
messenger: https://soufos.ru
github_web: https://github.com/terrentii/vsc_web
github_desktop: https://github.com/terrentii/vsc_desktop
github_android: https://github.com/terrentii/vsc_mobile
releases_desktop: https://github.com/terrentii/vsc_desktop/releases/latest
releases_android: https://github.com/terrentii/vsc_mobile/releases/latest
license: https://github.com/terrentii/vsc_web/blob/main/LICENSE.md
```

## Шрифты

ГОСТ 2.304 type B (текст) и type A (моно) скопированы из `static/fonts/` в
`landing/fonts/` вместе с `COPYRIGHT.txt`. Если файлов нет, срабатывает fallback
`system-ui, sans-serif` / `ui-monospace, monospace`.

## Деплой (nginx)

```sh
sudo mkdir -p /var/www/mys-landing
sudo cp -r landing/index.html landing/style.css landing/theme.js landing/fonts /var/www/mys-landing/
```

```nginx
server {
    listen 443 ssl http2;
    server_name about.soufos.ru;
    root /var/www/mys-landing;
    index index.html;
    add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; base-uri 'none'; frame-ancestors 'none'" always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy no-referrer always;
    location ~* \.(css|js|ttf|woff2|svg|png)$ { expires 30d; }
}
```

Сертификат (DNS-запись A для `about` должна указывать на сервер):

```sh
sudo certbot --nginx -d about.soufos.ru
```

Страница не использует inline-скрипты и inline-стили, поэтому CSP выше проходит
без ошибок.
