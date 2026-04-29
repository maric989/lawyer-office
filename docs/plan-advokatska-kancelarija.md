# Plan izrade sajta za advokatsku kancelariju

## 1. Cilj sajta

Cilj sajta je da predstavi advokatsku kancelariju profesionalno, jasno i pouzdano, uz fokus na usluge, iskustvo, kontakt i jednostavno zakazivanje konsultacija.

Sajt je statički i može biti urađen samo kroz:

- HTML
- CSS
- JavaScript

Bez backend-a, baze podataka ili admin panela.

---

## 2. Predloženi tip sajta

Preporuka je da sajt bude **moderan one-page sajt** sa dodatnim HTML stranicama po potrebi.

Za početnu verziju dovoljno je imati:

```text
/index.html
/o-nama.html
/usluge.html
/kontakt.html
```

Alternativno, može sve biti na jednoj strani ako je cilj jednostavnija i brža izrada.

---

## 3. Vizuelni stil

Sajt treba da izgleda ozbiljno, elegantno i profesionalno.

### Predložene boje

- Tamno plava: `#0F172A`
- Zlatna / bež akcenat: `#C9A227`
- Svetla pozadina: `#F8FAFC`
- Bela: `#FFFFFF`
- Tamno siva za tekst: `#1F2937`

### Fontovi

Predlog:

- Naslovi: `Playfair Display`, `Merriweather` ili sličan serif font
- Tekst: `Inter`, `Roboto` ili `Open Sans`

### Stil

- Čist layout
- Dosta belog prostora
- Jasni CTA dugmići
- Ozbiljne fotografije kancelarije, grada, pravnih knjiga ili tima
- Bez previše animacija

---

## 4. Struktura layout-a

## 4.1 Header / Navigacija

Header treba da bude fiksiran ili sticky na vrhu strane.

### Elementi

- Logo / naziv kancelarije
- Navigacija:
  - Početna
  - O nama
  - Usluge
  - Tim
  - Iskustvo
  - Kontakt
- CTA dugme: `Zakažite konsultacije`

### Mobile

Na mobilnom prikazu navigacija treba da se pretvori u hamburger meni.

---

## 4.2 Hero sekcija

Prva sekcija treba odmah da objasni ko je kancelarija i šta nudi.

### Predlog sadržaja

Naslov:

```text
Pouzdana pravna podrška za građane i privredu
```

Podnaslov:

```text
Advokatska kancelarija specijalizovana za građansko, privredno, radno i porodično pravo.
```

Dugmad:

- `Kontaktirajte nas`
- `Pogledajte usluge`

### Vizuelno

Levo tekst, desno slika kancelarije, advokata ili elegantna pravna ilustracija.

---

## 4.3 Sekcija: Oblasti prava / Usluge

Ovo je jedna od najvažnijih sekcija.

### Layout

Grid kartice, 2 ili 3 kolone na desktopu, jedna kolona na mobilnom.

### Predložene usluge

1. Građansko pravo
2. Privredno pravo
3. Radno pravo
4. Porodično pravo
5. Nasledno pravo
6. Nekretnine
7. Ugovori
8. Zastupanje pred sudovima

### Primer kartice

```text
Građansko pravo
Pružamo pravnu pomoć u sporovima, naknadi štete, ugovorima i zaštiti prava fizičkih lica.
```

Svaka kartica može imati ikonicu, kratak opis i link `Saznaj više`.

---

## 4.4 Sekcija: O kancelariji

Ova sekcija treba da izgradi poverenje.

### Predlog sadržaja

- Kratak opis kancelarije
- Godine iskustva
- Pristup radu
- Fokus na klijenta
- Diskrecija i profesionalnost

### Layout

Levo slika, desno tekst.

Može se dodati mini statistika:

```text
10+ godina iskustva
500+ zadovoljnih klijenata
Više oblasti prava
Individualan pristup svakom predmetu
```

---

## 4.5 Sekcija: Zašto izabrati nas

Ova sekcija treba da objasni prednosti kancelarije.

### Predložene stavke

- Jasna i direktna komunikacija
- Profesionalan pristup svakom predmetu
- Diskrecija i poverljivost
- Iskustvo u sudskim i vansudskim postupcima
- Pravno savetovanje prilagođeno klijentu

### Layout

Može biti 3 kartice u redu ili lista sa ikonama.

---

## 4.6 Sekcija: Tim

Ako postoji više advokata, dodati sekciju tima.

### Kartica člana tima

- Slika
- Ime i prezime
- Pozicija
- Oblasti prava
- Kratak opis

Primer:

```text
Advokat Marko Marković
Specijalizacija: privredno i građansko pravo
```

Ako postoji samo jedan advokat, ova sekcija može biti spojena sa `O nama`.

---

## 4.7 Sekcija: Proces saradnje

Ovo korisnicima pomaže da razumeju kako saradnja funkcioniše.

### Predloženi koraci

1. Kontaktirate kancelariju
2. Zakazujemo konsultacije
3. Analiziramo pravni problem
4. Predlažemo strategiju
5. Zastupamo vas ili izrađujemo dokumentaciju

### Layout

Horizontalni timeline na desktopu, vertikalni timeline na mobilnom.

---

## 4.8 Sekcija: Reference / Iskustvo

Zbog etike advokatske profesije treba biti pažljiv sa tvrdnjama i klijentima.

Umesto konkretnih klijenata, bolje koristiti opšte formulacije:

- Zastupanje fizičkih i pravnih lica
- Iskustvo u sudskim postupcima
- Pravno savetovanje privrednih subjekata
- Izrada ugovora i pravnih akata

---

## 4.9 Sekcija: Česta pitanja

FAQ sekcija može biti urađena kroz JavaScript accordion.

### Predložena pitanja

1. Kako mogu da zakažem konsultacije?
2. Da li je prvi razgovor besplatan?
3. Koju dokumentaciju treba da donesem?
4. Da li pružate online konsultacije?
5. Koliko traje pravni postupak?

---

## 4.10 Kontakt sekcija

Kontakt treba da bude jasan i lako dostupan.

### Elementi

- Telefon
- Email
- Adresa kancelarije
- Radno vreme
- Google mapa iframe
- Kontakt forma bez backend-a

Pošto nema backend-a, forma može da koristi `mailto:` ili eksterni servis kao Formspree, Netlify Forms ili sličan servis.

### Kontakt forma

Polja:

- Ime i prezime
- Email
- Telefon
- Poruka
- Dugme: `Pošaljite upit`

---

## 5. Predložena struktura foldera

```text
law-office-website/
│
├── index.html
├── o-nama.html
├── usluge.html
├── kontakt.html
│
├── assets/
│   ├── images/
│   │   ├── hero.jpg
│   │   ├── office.jpg
│   │   └── team-1.jpg
│   │
│   ├── icons/
│   │   └── legal-icon.svg
│   │
│   └── fonts/
│
├── css/
│   ├── reset.css
│   ├── style.css
│   └── responsive.css
│
└── js/
    └── main.js
```

---

## 6. JavaScript funkcionalnosti

Pošto nema backend-a, JavaScript treba koristiti samo za frontend interakcije.

### Potrebno

- Mobile hamburger meni
- FAQ accordion
- Smooth scroll do sekcija
- Sticky header efekat na scroll
- Validacija kontakt forme na frontend-u
- Dugme za povratak na vrh strane

### Opcionalno

- Animacije pri ulasku elemenata u viewport
- Light/dark mode
- Language switcher ako treba srpski/engleski

---

## 7. Predlog sekcija na početnoj strani

Redosled sekcija na `index.html`:

```text
1. Header
2. Hero sekcija
3. Oblasti prava
4. O kancelariji
5. Zašto izabrati nas
6. Proces saradnje
7. Tim
8. FAQ
9. Kontakt
10. Footer
```

---

## 8. Footer

Footer treba da sadrži:

- Naziv kancelarije
- Kratak opis
- Linkove ka stranicama
- Kontakt podatke
- Copyright
- Link ka politici privatnosti ako postoji kontakt forma

Primer:

```text
© 2026 Advokatska kancelarija [Naziv]. Sva prava zadržana.
```

---

## 9. Responsive dizajn

Sajt mora dobro da izgleda na:

- Desktop računarima
- Tabletima
- Mobilnim telefonima

### Breakpoint predlog

```css
/* Tablet */
@media (max-width: 1024px) {}

/* Mobile */
@media (max-width: 768px) {}

/* Small mobile */
@media (max-width: 480px) {}
```

### Mobile pravila

- Hero sekcija ide jedna ispod druge
- Grid kartice postaju jedna kolona
- Navigacija postaje hamburger meni
- CTA dugmad su full width ili centrirana
- Fontovi se smanjuju

---

## 10. SEO osnove

Svaka stranica treba da ima:

- Jasan `<title>`
- Meta description
- Jedan `<h1>`
- Logičnu heading strukturu: `h1`, `h2`, `h3`
- Alt tekst za slike
- Semantički HTML: `header`, `main`, `section`, `footer`

### Primer title-a

```html
<title>Advokatska kancelarija | Pravno savetovanje i zastupanje</title>
```

### Primer meta description-a

```html
<meta name="description" content="Advokatska kancelarija pruža pravno savetovanje i zastupanje u oblastima građanskog, privrednog, radnog i porodičnog prava.">
```

---

## 11. Accessibility osnove

Voditi računa o:

- Dovoljnom kontrastu boja
- Vidljivom focus state-u za tastaturu
- Alt tekstovima za slike
- Dugmadima koja imaju jasan tekst
- Form labelama
- Navigaciji koja radi i bez miša

---

## 12. Predlog sadržaja za CTA

CTA tekstovi koji mogu da se koriste:

```text
Zakažite konsultacije
Kontaktirajte advokata
Pošaljite upit
Pogledajte oblasti prava
Saznajte više o kancelariji
```

---

## 13. Faze izrade

## Faza 1: Priprema

- Definisati naziv kancelarije
- Prikupiti logo ako postoji
- Prikupiti slike
- Definisati usluge
- Pripremiti tekstove za sekcije

## Faza 2: HTML struktura

- Napraviti osnovni `index.html`
- Dodati sve glavne sekcije
- Dodati semantičke HTML elemente
- Dodati osnovne linkove u navigaciji

## Faza 3: CSS dizajn

- Definisati boje i fontove
- Napraviti hero sekciju
- Stilizovati kartice usluga
- Stilizovati kontakt sekciju
- Dodati responsive pravila

## Faza 4: JavaScript

- Hamburger meni
- FAQ accordion
- Smooth scroll
- Validacija kontakt forme
- Sticky header efekat

## Faza 5: Optimizacija

- Optimizovati slike
- Proveriti mobile prikaz
- Proveriti SEO tagove
- Testirati kontakt linkove
- Testirati brzinu učitavanja

## Faza 6: Deploy

Opcije za hosting:

- Netlify
- Vercel
- GitHub Pages
- Klasičan hosting preko FTP-a

Za statički sajt, Netlify ili Vercel su najjednostavniji.

---

## 14. Minimalni MVP obim

Ako želiš najbržu prvu verziju sajta, MVP treba da ima:

```text
1. Header
2. Hero
3. Usluge
4. O nama
5. Kontakt
6. Footer
```

To je dovoljno za prvu produkcionu verziju.

Kasnije se mogu dodati:

- Tim
- FAQ
- Blog
- Višejezičnost
- Posebne stranice za svaku oblast prava

---

## 15. Predlog finalnog izgleda početne strane

```text
--------------------------------------------------
HEADER
Logo | Početna | O nama | Usluge | Kontakt | CTA
--------------------------------------------------
HERO
Veliki naslov + opis + CTA dugmad + slika
--------------------------------------------------
USLUGE
Grid kartice sa oblastima prava
--------------------------------------------------
O KANCELARIJI
Slika + tekst + statistika
--------------------------------------------------
ZAŠTO MI
Prednosti kancelarije
--------------------------------------------------
PROCES SARADNJE
5 koraka saradnje
--------------------------------------------------
FAQ
Accordion pitanja i odgovori
--------------------------------------------------
KONTAKT
Forma + telefon + email + mapa
--------------------------------------------------
FOOTER
Linkovi + kontakt + copyright
--------------------------------------------------
```

---

## 16. Napomena za pravni sadržaj

Tekstovi na sajtu treba da budu profesionalni i precizni, ali ne treba obećavati ishod postupka.

Izbegavati formulacije kao:

```text
Garantujemo pobedu na sudu.
```

Bolje koristiti:

```text
Pružamo stručno pravno savetovanje i zastupanje uz pažljivu analizu svakog predmeta.
```

---

## 17. Zaključak

Najbolji pristup je napraviti čist, ozbiljan i brz statički sajt koji jasno komunicira:

- Ko je advokatska kancelarija
- Kojim oblastima prava se bavi
- Zašto joj klijenti mogu verovati
- Kako klijent može brzo da stupi u kontakt

Za prvu verziju ne treba komplikovati. Fokus treba da bude na dobrom layout-u, kvalitetnom tekstu, mobilnoj optimizaciji i jasnom kontaktu.
