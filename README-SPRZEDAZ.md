# Zielnik Maturzysty — wdrożenie i sprzedaż

## Co jest w tej wersji

- Strona sprzedaży (landing) na stronie głównej: hero, „Co dostajesz”, lista działów, cennik 49 zł, FAQ.
- Darmowe demo bez hasła: dział I Chemizm życia (`#/chemizm-zycia`).
- Reszta działów za hasłem jak dotychczas (hasło bez zmian; po wpisaniu działa do zamknięcia karty przeglądarki).
- Fala 1 pytań: III Energia i metabolizm, IV Podziały komórkowe, XI Funkcjonowanie zwierząt, XIII Ekspresja informacji genetycznej, XIV Genetyka klasyczna.
- Gotowych jest 8 z 18 działów. Landing mówi o tym wprost („kolejne dokładamy w cenie”) — nie obiecuj 18 działów, dopóki nie będą gotowe.

## Przed publikacją — 1 rzecz do uzupełnienia

W `src/components/Landing.tsx` na górze pliku uzupełnij kontakt do sprzedaży:

```ts
const CONTACT_HREF = 'https://instagram.com/twoj.profil' // albo link do Messengera
const CONTACT_LABEL = 'Napisz wiadomość i kup dostęp'
```

Bez tego przycisk zakupu pokazuje „Sprzedaż rusza wkrótce”.

## Wdrożenie na Vercel

Opcja A — przez stronę Vercela (najprościej):
1. Wejdź na vercel.com → projekt quiz-biologia → zakładka Deployments.
2. Jeśli projekt jest podpięty pod GitHub: wgraj zmienione pliki do repo (bez `node_modules` i bez `dist`), Vercel sam zbuduje i wdroży.
3. Jeśli nie jest podpięty: zainstaluj Vercel CLI (`npm i -g vercel`), w folderze projektu uruchom `vercel --prod` i zaloguj się na swoje konto.

Opcja B — ręcznie:
1. `npm install`
2. `npm run build` (powstaje folder `dist`)
3. Wrzuć zawartość `dist` jako nowy deployment w panelu Vercela.

Ustawienia buildu, gdyby Vercel pytał: Framework Preset = Vite, Build Command = `npm run build`, Output Directory = `dist`.

## Sprzedaż na start (ręcznie, BLIK)

1. Klient pisze wiadomość (Instagram/Messenger z przycisku na stronie).
2. Wysyłasz numer BLIK i kwotę 49 zł.
3. Po zaksięgowaniu wysyłasz hasło do pełnej wersji.
4. Zapisuj kupujących (nick + data) w arkuszu — przyda się przy zmianie hasła.

Uwaga: hasło jest jedno dla wszystkich i da się je przekazać dalej. Na start to OK; automatyczne płatności i konta użytkowników mają sens dopiero po pierwszych ~20 sprzedażach.

## Promocja

- Darmowy dział jako link w bio TikToka/Instagrama.
- Codzienne 15-sekundowe pytanie maturalne z Tosią, na końcu: „Darmowy dział w bio”.
- Nie obiecuj wyniku matury w ogłoszeniach.
