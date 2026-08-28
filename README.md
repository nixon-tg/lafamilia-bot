# La Familia Bot

Telegram-only bot project.

## Koncepcja

Interfejs działa bez Mini App. Nawigacja sklepu:

**Sklep → Miasto → Dzielnica → Produkty → Szczegóły produktu**

Projekt jest przygotowany jako neutralny katalog i obsługę legalnych produktów/usług. Nie zawiera funkcji wspierających sprzedaż substancji nielegalnych lub innych regulowanych towarów.

## Struktura

```text
bot/
└── src/
    ├── bot.js
    ├── db.js
    ├── menus/
    ├── handlers/
    └── admin/
```

## Uruchomienie

Wymagane zmienne środowiskowe:

- `BOT_TOKEN`
- `DATABASE_URL`
- `ADMIN_IDS`

```bash
npm install
npm start
```
