let flightsData = [
  { id: 1, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Dubay (DXB)", time: "08:00 - 11:30", price: 320, date: "2026-11-30" },
  { id: 2, airline: "Turkish Airlines", code: "TK", from: "Toshkent (TAS)", destination: "Istanbul (IST)", time: "05:30 - 09:00", price: 450, date: "2026-12-01" },
  { id: 3, airline: "FlyDubai", code: "FZ", from: "Toshkent (TAS)", destination: "Dubay (DXB)", time: "14:15 - 17:50", price: 290, date: "2026-12-02" },
  { id: 4, airline: "Air Astana", code: "KC", from: "Toshkent (TAS)", destination: "Olma-ota (ALA)", time: "09:00 - 10:15", price: 150, date: "2026-12-03" },
  { id: 5, airline: "Qatar Airways", code: "QR", from: "Toshkent (TAS)", destination: "Doha (DOH)", time: "22:00 - 01:20", price: 580, date: "2026-12-04" },
  { id: 6, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Seul (ICN)", time: "21:40 - 08:15", price: 640, date: "2026-12-05" },
  { id: 7, airline: "Centrum Air", code: "C6", from: "Toshkent (TAS)", destination: "Jidda (JED)", time: "06:15 - 10:45", price: 410, date: "2026-12-07" },
  { id: 8, airline: "Aeroflot", code: "SU", from: "Toshkent (TAS)", destination: "Moskva (SVO)", time: "11:20 - 13:50", price: 270, date: "2026-12-08" },
  { id: 9, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "London (LHR)", time: "13:10 - 16:40", price: 720, date: "2026-12-10" },
  { id: 10, airline: "Turkish Airlines", code: "TK", from: "Toshkent (TAS)", destination: "Antaliya (AYT)", time: "04:45 - 08:25", price: 390, date: "2026-12-11" },
  { id: 11, airline: "Emirates", code: "EK", from: "Toshkent (TAS)", destination: "Dubay (DXB)", time: "19:30 - 23:00", price: 490, date: "2026-12-12" },
  { id: 12, airline: "Qanot Sharq", code: "HH", from: "Toshkent (TAS)", destination: "Phuket (HKT)", time: "23:50 - 07:30", price: 560, date: "2026-12-14" },
  { id: 13, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Frankfurt (FRA)", time: "07:15 - 10:50", price: 610, date: "2026-12-15" },
  { id: 14, airline: "Air Arabia", code: "G9", from: "Toshkent (TAS)", destination: "Sharja (SHJ)", time: "16:00 - 19:20", price: 260, date: "2026-12-17" },
  { id: 15, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Nyu-York (JFK)", time: "06:45 - 11:15", price: 980, date: "2026-12-18" },
  { id: 16, airline: "Azerbaijan Airlines", code: "J2", from: "Toshkent (TAS)", destination: "Boku (GYD)", time: "12:30 - 14:40", price: 230, date: "2026-12-20" },
  { id: 17, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Parij (CDG)", time: "14:50 - 18:30", price: 680, date: "2026-12-21" },
  { id: 18, airline: "Somon Air", code: "SZ", from: "Toshkent (TAS)", destination: "Dushanbe (DYU)", time: "10:10 - 11:05", price: 110, date: "2026-12-23" },
  { id: 19, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Kuala-Lumpur (KUL)", time: "22:30 - 08:40", price: 540, date: "2026-12-24" },
  { id: 20, airline: "China Southern", code: "CZ", from: "Toshkent (TAS)", destination: "Pekin (PKX)", time: "18:15 - 01:45", price: 470, date: "2026-12-26" },
  { id: 21, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Urganch (UGC)", time: "07:30 - 09:00", price: 75, date: "2026-12-27" },
  { id: 22, airline: "Pegasus Airlines", code: "PC", from: "Toshkent (TAS)", destination: "Istanbul (SAW)", time: "03:20 - 06:55", price: 310, date: "2026-12-28" },
  { id: 23, airline: "Uzbekistan Airways", code: "HY", from: "Toshkent (TAS)", destination: "Tokio (NRT)", time: "20:05 - 07:50", price: 790, date: "2026-12-29" },
  { id: 24, airline: "Wizz Air", code: "5W", from: "Toshkent (TAS)", destination: "Abu-Dabi (AUH)", time: "15:40 - 19:05", price: 240, date: "2026-12-30" }
];

let selectedFlightObj = null;
let selectedSeatNumber = null;
let selectedClassType = "Standard";
let classMultiplier = 1;

const LANG_KEY = "siteLang";
const THEME_KEY = "siteTheme";

const homeTranslations = {
  uz: {
    nav_home: "Asosiy",
    nav_weather: "Ob-havo",
    nav_currency: "Valyuta",
    nav_bookings: "Bronlarim",
    nav_cabinet: "Kabinet",
    nav_translate: "Tarjimon",
    hero_title: "Dunyo bo'ylab orzuingizdagi parvozni toping",
    hero_subtitle: "Tezkor qidiruv, interaktiv klass va joy tanlash xizmatlari bilan sayohatingizni boshlang.",
    label_from: "Qayerdan",
    label_to: "Qayerga",
    placeholder_to: "Masalan: Dubay, Istanbul...",
    label_date: "Uchish sanasi",
    search_btn: "Reysni Qidirish",
    available_flights: "Mavjud Reyslar",
    sort_price: "Arzonroq narxda ",
    sort_date: "Kuni bo'yicha ",
    select_btn: "Tanlash",
    price_from: "dan",
    no_flights: "Hech qanday reys topilmadi.",
    modal_title: " Parvoz Tafsilotlarini Tanlang",
    modal_class: "Bilet Klassi",
    modal_seat: "O'rindiqni tanlang",
    modal_total: "Jami narx:",
    modal_cancel: "Bekor qilish",
    modal_book: "Bron qilish",
    nearby_title: "Yaqin atrofdagi aeroportlar",
    nearby_desc: "Turgan joyingizdan marshrut tuzish uchun aeroportni tanlang",
    nearby_route: "Marshrut tuzish",
    ticket_confirmed: "Tasdiqlangan",
    ticket_seat: (seat) => `O'rindiq: ${seat}`,
    ticket_class: (cls) => `KLASS: ${cls}`,
    ticket_date: (date) => `Sana: ${date}`
  },
  ru: {
    nav_home: "Главная",
    nav_weather: "Погода",
    nav_currency: "Валюта",
    nav_bookings: "Мои брони",
    nav_cabinet: "Кабинет",
    nav_translate: "Переводчик",
    hero_title: "Найдите рейс мечты по всему миру",
    hero_subtitle: "Начните путешествие с быстрым поиском, выбором класса и места на борту.",
    label_from: "Откуда",
    label_to: "Куда",
    placeholder_to: "Например: Дубай, Стамбул...",
    label_date: "Дата вылета",
    search_btn: "Найти рейс",
    available_flights: "Доступные рейсы",
    sort_price: "Сначала дешевле ",
    sort_date: "По дню ",
    select_btn: "Выбрать",
    price_from: "от",
    no_flights: "Рейсы не найдены.",
    modal_title: " Выберите детали перелета",
    modal_class: "Класс билета",
    modal_seat: "Выберите место",
    modal_total: "Итого:",
    modal_cancel: "Отмена",
    modal_book: "Забронировать",
    nearby_title: "Аэропорты поблизости",
    nearby_desc: "Выберите аэропорт для построения маршрута от вашего местоположения",
    nearby_route: "Построить маршрут",
    ticket_confirmed: "Подтверждено",
    ticket_seat: (seat) => `Место: ${seat}`,
    ticket_class: (cls) => `КЛАСС: ${cls}`,
    ticket_date: (date) => `Дата: ${date}`
  },
  en: {
    nav_home: "Home",
    nav_weather: "Weather",
    nav_currency: "Currency",
    nav_bookings: "My Bookings",
    nav_cabinet: "Cabinet",
    nav_translate: "Translator",
    hero_title: "Find Your Dream Flight Around the World",
    hero_subtitle: "Start your journey with fast search, interactive cabin class, and seat selection.",
    label_from: "From",
    label_to: "To",
    placeholder_to: "For example: Dubai, Istanbul...",
    label_date: "Departure date",
    search_btn: "Search Flight",
    available_flights: "Available Flights",
    sort_price: "Lowest price ",
    sort_date: "By day ",
    select_btn: "Select",
    price_from: "from",
    no_flights: "No flights found.",
    modal_title: " Select Flight Details",
    modal_class: "Ticket Class",
    modal_seat: "Select a seat",
    modal_total: "Total price:",
    modal_cancel: "Cancel",
    modal_book: "Book now",
    nearby_title: "Nearby Airports",
    nearby_desc: "Select an airport to build a route from your current location",
    nearby_route: "Get directions",
    ticket_confirmed: "Confirmed",
    ticket_seat: (seat) => `Seat: ${seat}`,
    ticket_class: (cls) => `CLASS: ${cls}`,
    ticket_date: (date) => `Date: ${date}`
  }
};

function getSavedTheme() {
  return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

function applySiteTheme(theme = getSavedTheme(), animate = false) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  localStorage.setItem(THEME_KEY, theme);

  const darkBtn = document.getElementById("dark");
  if (darkBtn) {
    darkBtn.classList.remove("is-dark", "is-light");
    if (animate) {
      void darkBtn.offsetWidth;
    }
    darkBtn.classList.add(isDark ? "is-dark" : "is-light");
  }
}

function getSavedLang() {
  const saved = localStorage.getItem(LANG_KEY);
  return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
}

function getDict(lang = getSavedLang()) {
  return homeTranslations[lang] || homeTranslations.uz;
}

function applyHomeLanguage(lang = getSavedLang()) {
  const dict = getDict(lang);
  document.documentElement.lang = lang;

  const navLinks = document.querySelectorAll(".liquid a");
  const navKeys = ["nav_home", "nav_weather", "nav_currency", "nav_bookings"];
  navLinks.forEach((a, idx) => {
    if (navKeys[idx] && dict[navKeys[idx]]) {
      a.textContent = dict[navKeys[idx]];
    }
  });

  const cabinetLink = document.querySelector(".auth-btn .btn-primary");
  if (cabinetLink) {
    cabinetLink.innerHTML = `<i class='bx bxs-user-circle' style='color:#fffdfd'></i>${dict.nav_cabinet}`;
  }

  const translateLink = document.querySelector(".auth-btn .ww");
  if (translateLink) {
    translateLink.textContent = dict.nav_translate;
  }

  const heroH1 = document.querySelector(".hero-content h1");
  if (heroH1) heroH1.textContent = dict.hero_title;

  const heroP = document.querySelector(".hero-content p");
  if (heroP) heroP.textContent = dict.hero_subtitle;

  const labels = document.querySelectorAll(".search-widget .input-group label");
  if (labels[0]) labels[0].textContent = dict.label_from;
  if (labels[1]) labels[1].textContent = dict.label_to;
  if (labels[2]) labels[2].textContent = dict.label_date;

  const toInput = document.getElementById("toInput");
  if (toInput) toInput.placeholder = dict.placeholder_to;

  const searchBtn = document.querySelector(".search-widget .search-btn");
  if (searchBtn) searchBtn.textContent = dict.search_btn;

  const resultsH2 = document.querySelector(".results-header h2");
  if (resultsH2) resultsH2.textContent = dict.available_flights;

  const sortBtns = document.querySelectorAll(".sort-buttons .btn-sort");
  if (sortBtns[0]) sortBtns[0].textContent = dict.sort_price;
  if (sortBtns[1]) sortBtns[1].textContent = dict.sort_date;

  document.querySelectorAll(".flight-card .btn-select").forEach((btn) => {
    btn.textContent = dict.select_btn;
  });

  document.querySelectorAll(".flight-card .flight-price .price").forEach((priceEl) => {
    const match = priceEl.textContent.match(/^\$\d+/);
    if (match) {
      priceEl.textContent = `${match[0]} ${dict.price_from}`;
    }
  });

  const modalH3 = document.querySelector("#seatModal .modal-content h3");
  if (modalH3) modalH3.textContent = dict.modal_title;

  const modalLabels = document.querySelectorAll("#seatModal .modal-content > div > label");
  if (modalLabels[0]) modalLabels[0].textContent = dict.modal_class;
  if (modalLabels[1]) modalLabels[1].textContent = dict.modal_seat;

  const modalTotalSpan = document.querySelector("#seatModal .modal-content > div:nth-of-type(3) span:first-child");
  if (modalTotalSpan) modalTotalSpan.textContent = dict.modal_total;

  const modalActionsBtns = document.querySelectorAll("#seatModal .modal-actions button");
  if (modalActionsBtns[0]) modalActionsBtns[0].textContent = dict.modal_cancel;
  if (modalActionsBtns[1]) modalActionsBtns[1].textContent = dict.modal_book;

  const nearbyHeadH3 = document.querySelector(".nearby-modal-head h3");
  if (nearbyHeadH3) nearbyHeadH3.textContent = dict.nearby_title;

  const nearbyHeadP = document.querySelector(".nearby-modal-head p");
  if (nearbyHeadP) nearbyHeadP.textContent = dict.nearby_desc;

  document.querySelectorAll(".nearby-route-btn").forEach((btn) => {
    btn.textContent = dict.nearby_route;
  });

  window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
}

document.addEventListener("DOMContentLoaded", () => {
  applySiteTheme(getSavedTheme(), false);

  const darkBtn = document.getElementById("dark");
  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      const nextTheme = getSavedTheme() === "dark" ? "light" : "dark";
      applySiteTheme(nextTheme, true);
    });
  }

  const dateInput = document.getElementById('dateInput');
  if (dateInput) {
    dateInput.value = "2026-11-08";
  }

  renderFlights(flightsData);
  applyHomeLanguage(getSavedLang());
});

window.addEventListener("storage", (e) => {
  if (e.key === LANG_KEY) {
    applyHomeLanguage(e.newValue || "uz");
  }
  if (e.key === THEME_KEY) {
    applySiteTheme(e.newValue || "light", true);
  }
});

function renderFlights(list) {
  const container = document.getElementById('flightListContainer') || document.querySelector('.flight-list');
  if (!container) return;

  const dict = getDict();
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#64748b; padding:20px; font-weight:600;">${dict.no_flights}</p>`;
    return;
  }

  const rightPlaneUrl = "https://www.pngarts.com/files/4/Plane-PNG-Image-Transparent-Background.png";
  const leftPlaneUrl = "https://static.vecteezy.com/system/resources/thumbnails/068/972/609/small/modern-passenger-jet-airplane-with-blue-and-white-livery-isolated-on-transparent-background-free-png.png";

  list.forEach((flight, index) => {
    const isEvenIndex = index % 2 === 0;
    const aosType = isEvenIndex ? "fade-right" : "fade-left";
    const planeSrc = isEvenIndex ? rightPlaneUrl : leftPlaneUrl;
    const planeClass = isEvenIndex ? "plane-fly-left" : "plane-fly-right";

    const card = document.createElement("div");
    card.className = "flight-card";
    card.setAttribute("data-aos", aosType);
    card.setAttribute("data-aos-duration", "800");

    card.innerHTML = `
      <img src="${planeSrc}" alt="Airplane" class="flight-plane ${planeClass}" />
      <div class="flight-info">
        <div class="airline-code">${flight.code}</div>
        <div>
          <h4>${flight.from} ➔ ${flight.destination}</h4>
          <p>${flight.airline} • ${flight.time} • ${dict.ticket_date(flight.date)}</p>
        </div>
      </div>
      <div class="flight-price">
        <span class="price">$${flight.price} ${dict.price_from}</span>
      </div>
      <button onclick="openSeatModal(${flight.id})" class="btn-select">${dict.select_btn}</button>
    `;
    container.appendChild(card);
  });

  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }

  const cards = container.querySelectorAll(".flight-card");

  if (window.__flightPlaneObserver) {
    window.__flightPlaneObserver.disconnect();
  }

  let stepQueue = 0;
  let queueResetTimer = null;

  const planeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const targetCard = entry.target;

      if (entry.isIntersecting) {
        if (targetCard.dataset.planeFlying === "true") return;
        targetCard.dataset.planeFlying = "true";

        const delay = stepQueue * 160;
        stepQueue += 1;

        setTimeout(() => {
          targetCard.classList.remove("plane-active");
          void targetCard.offsetWidth;
          targetCard.classList.add("plane-active");
        }, delay);

        clearTimeout(queueResetTimer);
        queueResetTimer = setTimeout(() => {
          stepQueue = 0;
        }, delay + 180);
      } else {
        targetCard.dataset.planeFlying = "false";
        targetCard.classList.remove("plane-active");
      }
    });
  }, {
    threshold: 0.15
  });

  cards.forEach((card) => planeObserver.observe(card));
  window.__flightPlaneObserver = planeObserver;
}

function searchFlights() {
  filterFlights();
}

function filterFlights() {
  const toInputVal = document.getElementById('toInput').value.toLowerCase().trim();
  const dateInputVal = document.getElementById('dateInput').value;

  let filtered = flightsData.filter(flight => {
    let matchesDestination = toInputVal === "" || flight.destination.toLowerCase().includes(toInputVal);
    let matchesDate = dateInputVal === "" || flight.date === dateInputVal;
    return matchesDestination && matchesDate;
  });

  renderFlights(filtered);
}

function sortFlights(criteria) {
  let sorted = [...flightsData];
  if (criteria === 'price') {
    sorted.sort((a, b) => (a.price * classMultiplier) - (b.price * classMultiplier));
  } else if (criteria === 'kun') {
    sorted.sort((a, b) => a.date.slice(-2) - b.date.slice(-2));
  }
  renderFlights(sorted);
}

function openSeatModal(flightId) {
  selectedFlightObj = flightsData.find(f => f.id === flightId);
  selectedSeatNumber = null;
  selectedClassType = "Standard";
  classMultiplier = 1;

  const dict = getDict();
  let modal = document.getElementById('seatModal');
  if (!modal) {
    const modalHTML = `
    <div id="seatModal" class="modal-overlay">
      <div class="modal-content" style="width: 450px;">
        <h3>${dict.modal_title}</h3>
        <p id="modalFlightTitle" style="color: #64748b; font-size: 14px; margin-bottom: 15px;"></p>

        <div style="text-align: left; margin-bottom: 15px;">
          <label style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">${dict.modal_class}</label>
          <div class="class-selector" style="display: flex; gap: 10px; margin-top: 5px;">
            <button type="button" class="class-btn active" onclick="selectClass('Standard', 1, this)">Standard</button>
            <button type="button" class="class-btn" onclick="selectClass('Business', 1.8, this)">Business (+80%)</button>
            <button type="button" class="class-btn" onclick="selectClass('First Class', 2.5, this)">1-Klass (+150%)</button>
          </div>
        </div>

        <div style="text-align: left;">
          <label style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">${dict.modal_seat}</label>
          <div class="seat-grid" id="seatGrid"></div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin: 15px 0; border-top: 1px solid #e2e8f0; padding-top: 15px;">
          <span style="font-size: 14px; font-weight: 600; color: #64748b;">${dict.modal_total}</span>
          <span id="modalTotalPrice" style="font-size: 20px; font-weight: 800; color: #0284c7;">$0</span>
        </div>

        <div class="modal-actions">
          <button class="btn-sort" onclick="closeModal()">${dict.modal_cancel}</button>
          <button class="search-btn" id="confirmBookBtn" style="margin-top:0; padding: 10px 20px;" disabled>${dict.modal_book}</button>
        </div>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modal = document.getElementById('seatModal');
  }

  document.getElementById('modalFlightTitle').innerText = `${selectedFlightObj.from} ➔ ${selectedFlightObj.destination} (${selectedFlightObj.airline})`;

  document.querySelectorAll('.class-btn').forEach((btn, idx) => {
    if (idx === 0) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  updateTotalPrice();

  const seatGrid = document.getElementById('seatGrid');
  const rows = ['A', 'B', 'C', 'D'];
  let seatsHTML = '';

  rows.forEach(row => {
    for (let i = 1; i <= 4; i++) {
      let seatId = `${row}-${i}`;
      seatsHTML += `<div class="seat" onclick="selectSeat('${seatId}', this)">${seatId}</div>`;
    }
  });
  seatGrid.innerHTML = seatsHTML;

  modal.style.display = 'flex';
  document.getElementById('confirmBookBtn').onclick = confirmBooking;
  applyHomeLanguage(getSavedLang());
}

function selectClass(className, multiplier, element) {
  document.querySelectorAll('.class-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');
  selectedClassType = className;
  classMultiplier = multiplier;
  updateTotalPrice();
}

function updateTotalPrice() {
  if (!selectedFlightObj) return;
  let finalPrice = Math.round(selectedFlightObj.price * classMultiplier);
  const priceEl = document.getElementById('modalTotalPrice');
  if (priceEl) priceEl.innerText = `$${finalPrice}`;
}

function selectSeat(seatId, element) {
  document.querySelectorAll('.seat').forEach(s => s.classList.remove('selected'));
  element.classList.add('selected');
  selectedSeatNumber = seatId;
  const confirmBtn = document.getElementById('confirmBookBtn');
  if (confirmBtn) confirmBtn.disabled = false;
}

function closeModal() {
  const modal = document.getElementById('seatModal');
  if (modal) modal.style.display = 'none';
}

function confirmBooking() {
  if (!selectedFlightObj || !selectedSeatNumber) return;

  let finalPrice = Math.round(selectedFlightObj.price * classMultiplier);

  let newBooking = {
    id: Date.now(),
    airline: selectedFlightObj.airline,
    from: selectedFlightObj.from,
    destination: selectedFlightObj.destination,
    time: selectedFlightObj.time,
    date: selectedFlightObj.date,
    price: `$${finalPrice}`,
    seat: selectedSeatNumber,
    classType: selectedClassType
  };

  let existingBookings = JSON.parse(localStorage.getItem('selectedFlights')) || [];
  existingBookings.push(newBooking);
  localStorage.setItem('selectedFlights', JSON.stringify(existingBookings));
  localStorage.setItem('selectedFlight', JSON.stringify(newBooking));

  closeModal();
  showPurchasedTicketPopup(newBooking);

  setTimeout(() => {
    if (typeof launchConfetti === "function") {
      launchConfetti();
    }
  }, 100);
}

function showPurchasedTicketPopup(ticket) {
  const oldPopup = document.getElementById("instantTicketOverlay");
  if (oldPopup) {
    oldPopup.remove();
  }

  const dict = getDict();
  const ticketCode = Math.floor(356229 + Math.random() * 1000);

  const overlay = document.createElement("div");
  overlay.id = "instantTicketOverlay";
  overlay.className = "instant-ticket-backdrop";

  overlay.innerHTML = `
    <div class="instant-ticket-wrapper">
      <div class="instant-ticket-card">
        <div class="instant-ticket-details">
          <div class="instant-ticket-route">
            <h4>${ticket.from || "Toshkent"} ➔ ${ticket.destination}</h4>
            <p>${ticket.airline} • ${dict.ticket_date(ticket.date)}</p>
          </div>
          <div class="instant-ticket-tag">ID: ${ticketCode}</div>
          <div class="instant-ticket-tag">${dict.ticket_seat(ticket.seat)}</div>
          <div class="instant-ticket-tag">${dict.ticket_class(ticket.classType)}</div>
        </div>
        <div class="instant-ticket-fare">
          <span class="instant-ticket-amount">${ticket.price}</span>
          <p>${dict.ticket_confirmed}</p>
        </div>
      </div>
      <button type="button" id="instantTicketOkBtn" class="instant-ticket-ok-btn">OK</button>
    </div>
  `;

  document.body.appendChild(overlay);

  const okBtn = document.getElementById("instantTicketOkBtn");
  okBtn.addEventListener("click", () => {
    overlay.remove();
  });
}

function launchConfetti() {
  const end = Date.now() + 6 * 1000;
  const colors = ["#bb0000", "#ffffff"];

  (function frame() {
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors,
    });

    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

(() => {
  const nearbyAirportsData = [
    {
      name: "Toshkent Xalqaro Aeroporti",
      address: "Qumariq koʻchasi, 13-uy, Toshkent",
      distanceText: "13,4 km (to‘g‘ri) • Avto: 19,5 km (~53 daq.)",
      routeUrl: "https://www.google.com/maps/dir//Toshkent+Xalqaro+Aeroporti,+Qumariq+ko%CA%BBchasi,+13-uy,+%D0%A2%D0%BEshkent,+O%CA%BBzbekiston/data=!4m9!4m8!1m0!1m5!1m1!19sChIJ8ysUxQVgrjgRfy1dg0byS-A!2m2!1d69.279151!2d41.2595981!3e0?entry=gemini&utm_source=gemini&utm_campaign=gem-default"
    },
    {
      name: "Toshkent-sharqiy aerodromi",
      address: "Aeroport, Toshkent, Toshkent Viloyati",
      distanceText: "13,1 km (to‘g‘ri) • Avto: 27,5 km (~1 soat 2 daq.)",
      routeUrl: "https://www.google.com/maps/dir//Toshkent-sharqiy+aerodromi,+%D0%90%D1%8D%D1%80%D0%BE%D0%BF%D0%BE%D1%80%D1%82,+%D0%A2%D0%BEshkent,+O%CA%BBzbekiston/data=!4m9!4m8!1m0!1m5!1m1!19sChIJoSS65nL2rjgRzAur1K4uUAk!2m2!1d69.390273999999991!2d41.3125!3e0?entry=gemini&utm_source=gemini&utm_campaign=gem-default"
    },
    {
      name: "Toshkent aeroport",
      address: "7728+62F, Toshkent",
      distanceText: "14,3 km (to‘g‘ri) • Avto: 19,6 km (~54 daq.)",
      routeUrl: "https://www.google.com/maps/dir//Toshkent+aeroport,+7728%2B62F,+%D0%A2%D0%BEshkent,+O%CA%BBzbekiston/data=!4m9!4m8!1m0!1m5!1m1!19sChIJFwcrwwVhrjgRNTCS18HWldU!2m2!1d69.2648719!2d41.2508097!3e0?entry=gemini&utm_source=gemini&utm_campaign=gem-default"
    }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("nearbyAirportsBtn");
    const closeBtn = document.getElementById("closeNearbyAirportsBtn");
    const modal = document.getElementById("nearbyAirportsModal");
    const listEl = document.getElementById("nearbyAirportsList");

    if (!openBtn || !closeBtn || !modal || !listEl) return;

    function renderNearbyAirports(userCoords = null) {
      const routeLabel = getDict().nearby_route;
      listEl.innerHTML = nearbyAirportsData.map((airport) => {
        let href = airport.routeUrl;
        if (userCoords) {
          href = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${encodeURIComponent(airport.name + ", " + airport.address)}&travelmode=driving`;
        }
        return `
          <div class="nearby-airport-card">
            <div class="nearby-airport-meta">
              <h4>${airport.name}</h4>
              <p>📍 ${airport.address}</p>
              <p>📏 ${airport.distanceText}</p>
            </div>
            <a href="${href}" target="_blank" rel="noopener noreferrer" class="nearby-route-btn">
              ${routeLabel}
            </a>
          </div>
        `;
      }).join("");
    }

    renderNearbyAirports();

    window.addEventListener("languageChanged", () => {
      renderNearbyAirports();
    });

    openBtn.addEventListener("click", () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            renderNearbyAirports({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude
            });
          },
          () => {
            renderNearbyAirports();
          }
        );
      }
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  });
})();