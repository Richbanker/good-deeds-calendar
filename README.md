# Good Deeds Calendar

[![Просмотры README](https://vbr.nathanchung.dev/badge?page_id=Richbanker.good-deeds-calendar&text=README_Views)](https://github.com/Richbanker/good-deeds-calendar)

Telegram Mini App для ежедневного учёта добрых поступков. Пользователь отмечает события в календаре, выбирает эмодзи и сохраняет историю непосредственно на устройстве.

## Демо

[good-deeds-calendar.vercel.app](https://good-deeds-calendar.vercel.app/)

## Возможности

- календарное отображение добрых поступков;
- добавление записей с эмодзи;
- локальное сохранение данных;
- адаптация интерфейса под мобильные устройства;
- интеграция с Telegram Mini Apps SDK;
- управление состоянием через Zustand.

## Стек

- React 19;
- TypeScript;
- Zustand;
- Vite;
- Tailwind CSS;
- Telegram Web Apps SDK;
- Jest и Testing Library настроены как test stack; тестовые файлы пока не добавлены.

## Архитектура

React-компоненты отвечают за календарь и формы, Zustand хранит состояние приложения, а LocalStorage сохраняет записи между сессиями. Telegram Web Apps SDK предоставляет контекст запуска внутри Mini App; browser-режим остаётся доступным для локальной разработки.

## Локальный запуск

```bash
git clone https://github.com/Richbanker/good-deeds-calendar.git
cd good-deeds-calendar
npm ci
npm run dev
```

## Проверка проекта

```bash
npm run lint
npm run build
```

Команда `npm run test` существует, но в текущей версии нет тестовых файлов. До добавления тестов она не считается рабочей проверкой проекта.

## Работа в Telegram

Для публикации приложение необходимо разместить по HTTPS и зарегистрировать URL как Mini App через Telegram BotFather. В браузере проект можно запускать локально как обычное React-приложение.

## Что демонстрирует проект

- разработку мобильного интерфейса на React;
- интеграцию с Telegram Web Apps SDK;
- работу с локальным состоянием и LocalStorage;
- типизацию компонентов и пользовательских данных;
- адаптивную вёрстку.

## Статус

Pet project / Telegram Mini App. Проект пригоден для дальнейшего развития: синхронизации данных между устройствами, авторизации пользователя и подключения backend-хранилища.

## Вклад и обратная связь

Будем рады вашим идеям, багрепортам и pull-request!

## Лицензия

MIT
