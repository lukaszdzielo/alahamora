import { krakowRevelio } from './revelio';

// Dane lokali. Każde miasto to ten sam widok (CityPage) z innym zestawem danych.
// Nowa lokalizacja = nowy obiekt tutaj – strona wygeneruje się sama.
// Kolejność obiektów = kolejność na ekranie wyboru (najpierw Kraków).

import krakowHero from '@/assets/img/krakow-hero.webp'; // AI (Gemini), 04.12
import krakowPinkRoom from '@/assets/img/krakow-pink-room.webp'; // AI, 04.12
import krakowForest from '@/assets/img/krakow-green-vault.webp'; // AI, 04.12
import krakowPinkTea from '@/assets/img/krakow-pink-tea.webp'; // AI, 04.12
import krakowWardrobe from '@/assets/img/krakow-wardrobe.webp'; // AI, 04.12
import krakowCamera from '@/assets/img/krakow-camera.webp'; // AI, 04.12
import krakowBall from '@/assets/img/krakow-crystal-ball.webp'; // AI, 04.12
import krakowTeapot from '@/assets/img/krakow-teapot.webp'; // AI, 04.12
import krakowPortraits from '@/assets/img/krakow-portraits.webp'; // AI, 04.12
import krakowPlates from '@/assets/img/krakow-brass-plates.webp'; // AI, 04.12
import krakowKlub from '@/assets/img/krakow-kids-corner.webp'; // AI, 04.12
import krakowTelefon from '@/assets/img/krakow-games.webp'; // AI, 04.12

import katowiceHero from '@/assets/img/katowice-hero.webp'; // AI (Gemini), 04.12
import katowicePortraits from '@/assets/img/katowice-portraits.webp'; // AI, 04.12
import katowiceBooth from '@/assets/img/katowice-booth.webp'; // AI, 04.12
import katowicePlate from '@/assets/img/katowice-flower-tea.webp'; // AI, 04.12
import katowiceNook from '@/assets/img/katowice-cellar.webp'; // AI, 04.12
import foodCake from '@/assets/img/food-cake.webp'; // AI, 04.12
import foodBeet from '@/assets/img/food-dinner.webp'; // AI, 04.12
import katowiceNapoje from '@/assets/img/katowice-drinks.webp'; // AI, 04.12
import katowiceWege from '@/assets/img/katowice-veggie.webp'; // AI, 04.12

import foodOwl from '@/assets/img/food-owl-dessert.webp'; // AI, 04.12
import foodBagel from '@/assets/img/food-rainbow-bagel.webp'; // AI, 04.12
import krakowPotions from '@/assets/img/krakow-potions.webp'; // AI, 04.12
import krakowFace from '@/assets/img/krakow-stone-face.webp'; // AI, 04.12
import katowiceBlueHall from '@/assets/img/katowice-blue-hall.webp'; // AI, 04.12
import katowiceSconces from '@/assets/img/katowice-sconces.webp'; // AI, 04.12
import katowiceDoors from '@/assets/img/katowice-doors.webp'; // AI, 04.12
import katowiceLanterns from '@/assets/img/katowice-lanterns.webp'; // AI, 04.12
import katowiceMoss from '@/assets/img/katowice-courtyard.webp'; // AI, 04.12
// mapy okolicy: OpenStreetMap (OpenFreeMap, styl „liberty” przekolorowany na pergamin), środek = coords lokalu
import krakowMap from '@/assets/img/mapa/osm-krakow.webp';
import katowiceMap from '@/assets/img/mapa/osm-katowice.webp';

// gallery.items[].fx = drobne efekty na zdjęciu (opis w components/GalleryFx.jsx)
// `placeholder: true` = zdjęcie zastępcze (brak zdjęcia tej atrakcji) – do podmiany.

export const cities = {
  krakow: {
    slug: 'krakow',
    name: 'Kraków',
    inCity: 'w Krakowie', // do tytułu strony (SEO)
    themeColor: '#0F2621',
    og: '/og/krakow.jpg', // obrazek do udostępnień 1200×630 (public/og)
    theme: 'krakow', // zieleń + srebro
    nav: ['Menu', 'Dormitorium', 'Oferta', 'Galeria', 'Blog', 'Kontakt'],
    h1: { before: 'Magiczne dormitorium w ', em: 'Krakowie' },
    lead:
      'Kamienica na Kazimierzu, w której mugole na chwilę stają się czarodziejami: zielony pokój wspólny, skrzypiące regały i eliksiry parujące w kociołkach. Wpadnij na kawę, deser albo obiad.',
    hero: {
      src: krakowHero,
      alt: 'Zielony pokój wspólny z antycznymi fotelami',
      position: '60% 45%',
    },
    address: 'ul. Józefa 18, Kraków',
    addressShort: 'ul. Józefa 18',
    phone: '+48 12 000 00 00', // fikcyjny – wyświetlany jako tekst
    email: 'krakow@dormitorium.pl', // fikcyjny – wyświetlany jako tekst
    hours: 'Codziennie 12:00–21:00',
    openingHours: { opens: '12:00', closes: '21:00' }, // codziennie – do danych strukturalnych
    notice: {
      icon: 'door',
      title: 'Od poniedziałku do czwartku bez rezerwacji',
      text: 'Wpadnij spontanicznie na kawę, deser lub obiad. Przy większej grupie zarezerwuj stolik.',
      button: { label: 'Zarezerwuj stolik', href: null }, // rezerwacje – na razie nieaktywny
    },
    features: {
      id: 'dormitorium',
      frost: [1, 4, 6], // lustra, na których co jakiś czas osiada szron (indeksy od 0)
      title: 'Co czeka w Dormitorium',
      lead: 'Kamienica pełna historii, antyków i drobnej magii. List ze szkoły czarodziejów nie jest potrzebny – wpuszczamy w każdym wieku.',
      items: [
        { img: krakowPinkRoom, title: 'Pokój Amortencji', text: 'Pastelowe barwy, porcelana i kwiaty pod sufitem. Pachnie dokładnie tym, co lubisz najbardziej.' },
        { img: krakowForest, title: 'Zakazany Las', text: 'Sklepienie w pnączach, złocone fotele i światło świec. Wejść można, zgubić się też.' },
        { img: krakowWardrobe, title: 'Szafa z szatami', text: 'Wybierz szatę i spiczasty kapelusz, a herbatę wypijesz jak prawdziwy czarodziej.' },
        { img: krakowKlub, title: 'Kącik pierwszorocznych', text: 'Przestrzeń dla najmłodszych adeptów: zabawki, książeczki i zagadki do rozwiązania.' },
        { img: krakowTelefon, title: 'Dział ksiąg zakazanych', text: 'Regał z planszówkami i starymi księgami. Tu nie da się nudzić.' },
        { img: krakowCamera, title: 'Kadry do Proroka', text: 'Stary aparat, lustra w złoconych ramach i zakątki, które same proszą o zdjęcie.' },
        { img: krakowBall, title: 'Lekcja wróżbiarstwa', text: 'Zapisz życzenie na zwoju i zostaw je przy kryształowej kuli. Kto wie, może się spełni.' },
        { img: krakowTeapot, title: 'Pokój Życzeń', text: 'Pojawia się, gdy go potrzebujesz: mosiądz, porcelana i przedmioty z duszą na każdej półce.' },
      ],
    },
    menu: {
      layout: 'list', // Kraków: zdjęcie + lista; Katowice: łuki
      title: 'Dania, których nie ma nigdzie indziej',
      lead: 'Dymiące eliksiry, lody w kociołku, deser Sowa Pocztowa i domowe obiady.',
      image: krakowPotions,
      imageAlt: 'Kolorowe eliksiry',
      items: [
        { img: krakowPotions, title: 'Eliksir Wielosokowy', text: 'Napoje, które parują, mienią się i zmieniają kolor w trakcie picia.' },
        { icon: 'ice', title: 'Lody w kociołku', text: 'Gałki lodów w miniaturowym kociołku, otulone mgłą.' },
        { img: foodOwl, title: 'Sowa Pocztowa', text: 'Deser w kształcie sowy na kolorowej posypce.' },
        { img: foodBeet, title: 'Uczta powitalna', text: 'Domowe dania na ciepło, gdy magia wzbudzi apetyt.' },
      ],
      menuUrl: '#', // TODO: link do pełnego menu Krakowa
    },
    offers: {
      title: 'Urodziny, klasy i rodzinne okazje',
      lead: 'Urodziny, wycieczki szkolne i rodzinne uroczystości w Dormitorium. Przygotujemy menu i atrakcje pod Twoją okazję.',
      items: [
        { icon: 'cake', title: 'Urodziny z Ceremonią Przydziału', text: 'Przebrania, przydział do domów i menu dla młodych czarodziejów.' },
        { icon: 'group', title: 'Wycieczka pierwszo\u00ADrocznych', text: 'Wyjścia klasowe i grupy zorganizowane w czarodziejskim wnętrzu.' },
        { icon: 'wand', title: 'Imprezy okoliczno\u00ADściowe', text: 'Chrzciny, komunie, rocznice i spotkania przy wspólnym stole.' },
        { icon: 'paper', title: 'List z zaproszeniem', text: 'Voucher w lakowanej kopercie, mailem albo do odebrania na miejscu.' },
      ],
    },
    gallery: {
      title: 'Zajrzyj do Dormitorium',
      lead: 'Zielony pokój wspólny, mosiężne talerze na kaflach i kamienna twarz w gąszczu pnączy.',
      url: null, // galeria Krakowa – link na razie nieaktywny
      // ramy: kolejno dla 12 miejsc na ścianie (patrz Gallery.jsx)
      frames: ['silver-orn', 'black', 'gothic-gold', 'oval-wood', 'wood', 'arch-silver', 'black-orn-gold', 'oval-gold', 'gothic-black', 'gold', 'wood-orn', 'bronze'],
      items: [
        { img: krakowPortraits, caption: 'Galeria portretów', fx: { flicker: [[30.5, 19, 9], [70.5, 30.5, 8]] } }, // kinkiety
        { img: krakowPlates, caption: 'Mosiężne talerze', fx: { twinkle: 4, gleam: true } },
        { img: krakowFace, caption: 'Kamienna twarz', fx: { dust: 2, flicker: [[19.5, 46, 10], [80, 45, 10]] } }, // latarenki
        { img: krakowBall, alt: 'Kryształowa kula', fx: { twinkle: 5 } },
        { img: krakowTeapot, caption: 'Pokój Życzeń', fx: { gleam: true } },
        { img: krakowPotions, caption: 'Lekcja eliksirów', fx: { hue: true, dust: 9 } },
        { img: krakowForest, caption: 'Zakazany Las', fx: { twinkle: 6 } },
        { img: krakowPinkTea, alt: 'Herbata w różowej porcelanie', fx: { gleam: true } },
        { img: krakowCamera, caption: 'Kącik do zdjęć', fx: { flash: true } },
        { img: krakowPinkRoom, caption: 'Pokój Amortencji', fx: { twinkle: 3 } },
        { img: krakowHero, caption: 'Pokój wspólny', fx: { dust: 4 } },
        { img: foodOwl, caption: 'Sowa Pocztowa', fx: { twinkle: 7 } },
      ],
    },
    contact: {
      title: 'Odwiedź Dormitorium w Krakowie',
      lead: 'Znajdziesz nas na Kazimierzu, w kamienicy przy ulicy Józefa. Drzwi otwieramy codziennie w południe – bez hasła.',
      hoursLong: 'Poniedziałek–niedziela, 12:00–21:00',
      mapQuery: 'ul. Józefa 18, Kraków',
      coords: [50.050717, 19.9446858], // ul. Józefa 18 (Nominatim/OSM) – środek mapy i miejsce pieczęci
      mapImg: krakowMap, // statyczna mapa OSM 1200×1200 (środek = coords)
      seal: 'red', // kolor pieczęci na mapie: 'red' | 'green' (kolory Krakowa) | 'navy' (kolory Katowic)
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ul.+J%C3%B3zefa+18+Krak%C3%B3w',
      // link z ich stopki (ikona „G”) – okno „Napisz opinię” wizytówki Google
      reviews: { href: null, label: 'Oceń nas w Google' }, // lokal fikcyjny – przycisk nieaktywny
      other: { slug: 'katowice', img: katowicePortraits, title: 'Zajrzyj też do Katowic', text: 'Granatowa pracownia przy Stawowej: ruchome obrazy, Amortencja i wróżby z fusów.' },
    },
    effects: { lamps: false, revelio: true },
    revelio: krakowRevelio, // ukryte rysunki pod różdżką (src/data/revelio.js)
  },

  katowice: {
    slug: 'katowice',
    name: 'Katowice',
    inCity: 'w Katowicach',
    themeColor: '#121829',
    og: '/og/katowice.jpg',
    theme: 'katowice', // granat + złoto
    nav: ['Menu', 'Lokal', 'Oferta', 'Galeria', 'Blog', 'Kontakt'],
    h1: { before: 'Magiczna kawiarnia w sercu ', em: 'Katowic' },
    lead:
      'Ruchome obrazy, antyczne meble i drzwi, które prowadzą nie wiadomo dokąd. Wpadnij na eliksir, kwiatowy napar z wróżbą z fusów albo wegetariański obiad.',
    hero: {
      src: katowiceHero,
      alt: 'Granatowa sala z obrazami w złotych ramach',
      position: '62% 45%', // drzwi na środku kadru (także w ramie na ekranie wyboru)
    },
    address: 'ul. Stawowa 7, Katowice',
    addressShort: 'ul. Stawowa 7',
    phone: '+48 32 000 00 00', // fikcyjny – wyświetlany jako tekst
    email: 'katowice@dormitorium.pl', // fikcyjny – wyświetlany jako tekst
    hours: 'Codziennie 12:00–21:00',
    openingHours: { opens: '12:00', closes: '21:00' },
    notice: {
      icon: 'school',
      title: 'Lekcja zielarstwa za 15 zł od osoby',
      text: 'Zielarstwo i dymiące napary dla szkół i grup zorganizowanych.',
      button: { label: 'Sprawdź ofertę', href: '#oferta' },
    },
    features: {
      id: 'lokal',
      frost: [0, 3, 5],
      title: 'Co czeka za drzwiami',
      lead: 'Dormitorium to miejsce dla wymagających czarodziejów. Witają tu doświadczeni alchemicy, a mugole też są mile widziani.',
      items: [
        { img: katowicePortraits, title: 'Ruchome obrazy', text: 'Portrety w złotych ramach, które nie zawsze siedzą spokojnie. Antyczne meble w samym centrum Katowic.' },
        { img: katowiceBooth, title: 'Ciche loże', text: 'Kameralne zakamarki, w których czas płynie wolniej, jak po obrocie zmieniacza czasu.' },
        { img: katowiceNapoje, title: 'Magiczne napoje', text: 'Amortencja, Felix Felicis i Smocza Krew. Każdy łyk to inny rodzaj magii.' },
        { img: katowicePlate, title: 'Napary kwiatowe', text: 'Kwiaty rozkwitające w filiżance, ziołowe mieszanki i wróżenie z fusów jak na lekcji wróżbiarstwa.' },
        { img: katowiceWege, title: 'Kuchnia skrzatów', text: 'Wegetariańska carbonara czy bezmięsny gulasz? Smaki, które oszukają niejednego mięsożercę.' },
        { img: katowiceNook, adult: true, title: 'Piwnica alchemika', text: 'Ognista Whisky i trunki dla pełnoletnich czarodziejów (18+).' },
      ],
    },
    menu: {
      layout: 'arches',
      title: 'Z magicznej karty',
      lead: 'Tęczowe bajgle, kremy robione od podstaw i eliksiry z magicznych ziół.',
      items: [
        { img: foodOwl, title: 'Sowa Pocztowa', text: 'Deser w kształcie sowy na kolorowej posypce.' },
        { img: foodBagel, title: 'Tęczowe bajgle', text: 'Wypiekane przez naszych alchemików, na słodko i na słono.' },
        { img: foodCake, title: 'Ciasta z kolorowym kremem', text: 'Kremy robione od podstaw, z odrobiną sekretnej magii.' },
        { img: foodBeet, title: 'Obiad bez mięsa', text: 'Sezonowe dania wegetariańskie, które zaskakują smakiem.' },
      ],
      menuUrl: '#', // TODO: link do pełnego menu Katowic
    },
    offers: {
      title: 'Urodziny, klasy i wyjątkowe okazje',
      lead: 'Zorganizujemy magiczne urodziny, lekcję dla klasy albo warsztaty. Wybierz okazję, resztą zajmą się czarodzieje.',
      items: [
        { icon: 'group', title: 'Lekcja zielarstwa', price: '15 zł', text: 'Zielarstwo i dymiące napary dla szkół i grup.' },
        { icon: 'cake', title: 'Magiczne urodziny', text: 'Przyjęcie w zaczarowanym wnętrzu z menu dla małych i dużych czarodziejów.' },
        { icon: 'wand', title: 'Lekcje eliksirów', text: 'Warsztaty z eliksirów, zielarstwa i wróżbiarstwa dla początkujących.' },
        { icon: 'gift', title: 'Skrzynka eliksirów', text: 'Zestaw naparów i słodyczy na prezent, w drewnianej skrzyneczce.' },
      ],
    },
    gallery: {
      title: 'Zajrzyj do środka',
      lead: 'Granatowe ściany, złote ramy, setki światełek i drzwi, które prowadzą nie wiadomo dokąd.',
      url: null, // galeria Katowic – link na razie nieaktywny
      frames: ['gold-orn', 'black-silver', 'gothic-silver', 'oval-wood', 'wood', 'arch-gold', 'black-orn', 'oval-silver', 'gothic-black', 'silver', 'wood-orn', 'pewter'],
      items: [
        { img: katowiceBlueHall, caption: 'Granatowa sala', fx: { twinkle: 3 } },
        { img: katowiceSconces, caption: 'Kinkiety', fx: { flicker: [[37.5, 33, 18], [70, 42, 14]] } }, // żarówki kinkietów
        { img: katowiceDoors, caption: 'Drzwi do innych światów', fx: { twinkle: 11, flicker: [[54, 50, 10]] } }, // światło z uchylonych drzwi
        { img: katowicePortraits, alt: 'Obrazy w złotych ramach', fx: { dust: 5 } },
        { img: katowicePlate, caption: 'Wróżba z fusów', fx: { gleam: true } },
        { img: katowiceLanterns, caption: 'Lampiony', fx: { flicker: [[49, 23, 14], [80, 26, 12]], dust: 5 } }, // dwa duże lampiony
        { img: katowiceBooth, caption: 'Ciche loże', fx: { flicker: [[51, 36, 12]] } }, // lampka na stole
        { img: foodCake, alt: 'Ciasto z magicznej kawiarni', fx: { twinkle: 2 } },
        { img: katowiceMoss, caption: 'Pokątna', fx: { twinkle: 8 } },
        { img: katowiceNook, caption: 'Piwnica alchemika', fx: { twinkle: 12 } },
        { img: katowiceHero, caption: 'Granatowy salon', fx: { dust: 3 } },
        { img: foodOwl, caption: 'Sowa Pocztowa', fx: { twinkle: 7 } },
      ],
    },
    contact: {
      title: 'Odwiedź nas w Katowicach',
      lead: 'Znajdziesz nas przy ulicy Stawowej, kilka minut spacerem od Rynku i dworca.',
      hoursLong: 'Poniedziałek–niedziela, 12:00–21:00',
      mapQuery: 'ul. Stawowa 7, Katowice',
      coords: [50.2603819, 19.0180331], // ul. Stawowa 7 (Nominatim/OSM)
      mapImg: katowiceMap,
      seal: 'red', // 'red' | 'green' | 'navy'
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ul.+Stawowa+7+Katowice',
      reviews: { href: null, label: 'Opinie w Google' }, // lokal fikcyjny – przycisk nieaktywny
      other: { slug: 'krakow', img: krakowHero, title: 'Zajrzyj też do Krakowa', text: 'Dormitorium na Kazimierzu: Pokój Amortencji, kącik pierwszorocznych i lody w kociołku.' },
    },
    effects: { lamps: true, revelio: false },
  },
};

export const citySlugs = Object.keys(cities);

// Profile marki – lokal fikcyjny, więc na razie bez adresów (ikony nieaktywne, „Wkrótce”).
export const social = {
  facebook: null,
  instagram: null,
  tiktok: null,
};
