const LANG_KEY = "siteLang";
const THEME_KEY = "siteTheme";

const bookingsTranslations = {
    uz: {
        page_title: "VoyageSync - Mening Bronlarim",
        nav_home: "Asosiy",
        nav_weather: "Ob-havo",
        nav_currency: "Valyuta",
        nav_bookings: "Bronlarim",
        nav_cabinet: "Kabinet",
        main_title: "🎫 Mening Bron Qilingan Chiptalarim",
        subtitle: "Siz tanlagan reyslar ro'yxati va qolgan vaqt.",
        empty_title: "Hozircha faol bronlar yo'q",
        empty_desc: "Asosiy sahifadan reys tanlab bron qilishingiz mumkin.",
        date_label: "Sana:",
        loading_timer: "Yuklanmoqda...",
        seat_label: "O'rindiq:",
        class_label: "KLASS:",
        expired_status: "Reys yakunlangan / vaqti o'tgan",
        confirmed_status: "Tasdiqlangan",
        cancel_btn: "Bekor qilish",
        cannot_cancel_btn: "Bekor qilib bo'lmaydi",
        cannot_cancel_title: "Reys vaqti o'tib ketgan, bekor qilib bo'lmaydi",
        cannot_cancel_alert: "Reys vaqti o'tib ketgan, chiptani bekor qilib bo'lmaydi!",
        flight_passed_timer: "✈️ Reys vaqti keldi / o'tib ketdi!",
        countdown_timer: (d, h, m, s) => `⏳ Reysga: ${d}k ${h}s ${m}d ${s}s qoldi`
    },
    ru: {
        page_title: "VoyageSync - Мои брони",
        nav_home: "Главная",
        nav_weather: "Погода",
        nav_currency: "Валюта",
        nav_bookings: "Мои брони",
        nav_cabinet: "Кабинет",
        main_title: "🎫 Мои забронированные билеты",
        subtitle: "Список выбранных вами рейсов и оставшееся время.",
        empty_title: "Активных броней пока нет",
        empty_desc: "Вы можете выбрать и забронировать рейс на главной странице.",
        date_label: "Дата:",
        loading_timer: "Загрузка...",
        seat_label: "Место:",
        class_label: "КЛАСС:",
        expired_status: "Рейс завершён / время истекло",
        confirmed_status: "Подтверждено",
        cancel_btn: "Отменить",
        cannot_cancel_btn: "Отмена невозможна",
        cannot_cancel_title: "Время рейса истекло, отмена невозможна",
        cannot_cancel_alert: "Время рейса истекло, билет нельзя отменить!",
        flight_passed_timer: "✈️ Время рейса наступило / прошло!",
        countdown_timer: (d, h, m, s) => `⏳ До рейса: ${d}д ${h}ч ${m}м ${s}с`
    },
    en: {
        page_title: "VoyageSync - My Bookings",
        nav_home: "Home",
        nav_weather: "Weather",
        nav_currency: "Currency",
        nav_bookings: "My Bookings",
        nav_cabinet: "Cabinet",
        main_title: "🎫 My Booked Tickets",
        subtitle: "List of your selected flights and remaining time.",
        empty_title: "No active bookings yet",
        empty_desc: "You can select and book a flight from the home page.",
        date_label: "Date:",
        loading_timer: "Loading...",
        seat_label: "Seat:",
        class_label: "CLASS:",
        expired_status: "Flight completed / time expired",
        confirmed_status: "Confirmed",
        cancel_btn: "Cancel",
        cannot_cancel_btn: "Cannot cancel",
        cannot_cancel_title: "Flight time has passed, cannot cancel",
        cannot_cancel_alert: "Flight time has passed, the ticket cannot be cancelled!",
        flight_passed_timer: "✈️ Flight time has arrived / passed!",
        countdown_timer: (d, h, m, s) => `⏳ Departure in: ${d}d ${h}h ${m}m ${s}s`
    }
};

let activeTimerIntervals = [];

function applyBookingsTheme() {
    const isDark = localStorage.getItem(THEME_KEY) === "dark";
    document.body.classList.toggle("dark-mode", isDark);
}

function getSavedLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
}

function getDict(lang = getSavedLang()) {
    return bookingsTranslations[lang] || bookingsTranslations.uz;
}

function applyBookingsHeaderLanguage(lang = getSavedLang()) {
    const dict = getDict(lang);
    document.documentElement.lang = lang;
    document.title = dict.page_title;

    const navLinks = document.querySelectorAll(".liquid a");
    const navKeys = ["nav_home", "nav_weather", "nav_currency", "nav_bookings"];
    navLinks.forEach((a, idx) => {
        if (navKeys[idx] && dict[navKeys[idx]]) {
            a.textContent = dict[navKeys[idx]];
        }
    });

    const cabinetLink = document.querySelector(".auth-btn .btn-primary");
    if (cabinetLink) {
        cabinetLink.innerHTML = `<i class='bx bxs-user-circle' style='color:#fffdfd'></i> ${dict.nav_cabinet}`;
    }

    const mainTitle = document.getElementById("bookingsMainTitle");
    if (mainTitle) mainTitle.textContent = dict.main_title;

    const subtitle = document.getElementById("bookingsSubtitle");
    if (subtitle) subtitle.textContent = dict.subtitle;
}

function renderBookingsPage() {
    applyBookingsTheme();
    const lang = getSavedLang();
    const dict = getDict(lang);
    applyBookingsHeaderLanguage(lang);

    activeTimerIntervals.forEach((id) => clearInterval(id));
    activeTimerIntervals = [];

    let container = document.getElementById('myBookingsList');
    if (!container) return;

    let bookings = JSON.parse(localStorage.getItem('selectedFlights'));

    if (!bookings || bookings.length === 0) {
        let oldSingleFlight = localStorage.getItem('selectedFlight');
        if (oldSingleFlight) {
            bookings = [JSON.parse(oldSingleFlight)];
        }
    }

    if (!bookings || bookings.length === 0) {
        container.innerHTML = `
            <div class="flight-card" style="justify-content: center; text-align: center; width: 100%;">
                <div class="flight-info" style="align-items: center;">
                    <div class="airline-code"></div>
                    <div>
                        <h4>${dict.empty_title}</h4>
                        <p>${dict.empty_desc}</p>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = bookings.map((flight, index) => {
        const flightDate = flight.dateTime || `${flight.date}T10:00:00`;
        const isExpired = new Date(flightDate).getTime() < new Date().getTime();

        return `
            <div class="flight-card" id="ticket-${index}" style="margin-bottom: 20px;">
                <div class="flight-info">
                    <div class="biletni">
                        <h4>${flight.from || 'Toshkent'} ➔ ${flight.destination}</h4>
                        <p>${flight.airline} • ${dict.date_label} ${flight.date}</p>
                        <div id="timer-${index}" class="timer-badge">${dict.loading_timer}</div>
                    </div>
                    <div class="airline-code" style="color:#0284c7;">ID: ${356229 + index}</div>
                    <div class="airline-code" style="color:#0284c7;">${dict.seat_label} ${flight.seat || 'G-8'}</div>
                    <div class="airline-code" style="color:#0284c7;">${dict.class_label} ${flight.classType || 'Standard'}</div>
                </div>
                <div class="flight-price">
                    <span class="price">${flight.price}</span>
                    <p>${isExpired ? dict.expired_status : dict.confirmed_status}</p>
                    <div>
                        <button
                            class="atmen-btn"
                            data-index="${index}"
                            ${isExpired ? `disabled title="${dict.cannot_cancel_title}"` : ''}
                            style="
                                background-color: ${isExpired ? '#94a3b8' : '#0284c7'};
                                padding: 10px 20px;
                                color: white;
                                border-radius: 20px;
                                border: none;
                                cursor: ${isExpired ? 'not-allowed' : 'pointer'};
                                opacity: ${isExpired ? '0.65' : '1'};
                            "
                        >
                            ${isExpired ? dict.cannot_cancel_btn : dict.cancel_btn}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    bookings.forEach((flight, index) => {
        let flightDate = flight.dateTime || `${flight.date}T10:00:00`;

        function updateTimer() {
            const currentDict = getDict();
            const now = new Date().getTime();
            const distance = new Date(flightDate).getTime() - now;
            const timerEl = document.getElementById(`timer-${index}`);
            const btnEl = document.querySelector(`.atmen-btn[data-index="${index}"]`);

            if (!timerEl) return;

            if (distance < 0) {
                timerEl.innerHTML = currentDict.flight_passed_timer;
                if (btnEl && !btnEl.disabled) {
                    btnEl.disabled = true;
                    btnEl.textContent = currentDict.cannot_cancel_btn;
                    btnEl.title = currentDict.cannot_cancel_title;
                    btnEl.style.backgroundColor = "#94a3b8";
                    btnEl.style.cursor = "not-allowed";
                    btnEl.style.opacity = "0.65";
                }
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            timerEl.innerHTML = currentDict.countdown_timer(days, hours, minutes, seconds);
        }

        const intervalId = setInterval(updateTimer, 1000);
        activeTimerIntervals.push(intervalId);
        updateTimer();
    });

    document.querySelectorAll('.atmen-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const currentDict = getDict();
            const index = Number(e.target.getAttribute('data-index'));
            const flight = bookings[index];
            const flightDate = flight?.dateTime || `${flight?.date}T10:00:00`;

            if (new Date(flightDate).getTime() < new Date().getTime()) {
                alert(currentDict.cannot_cancel_alert);
                e.target.disabled = true;
                return;
            }

            const ticketCard = document.getElementById(`ticket-${index}`);
            const canvas = document.getElementById('thanos-canvas');
            const ctx = canvas.getContext('2d');

            e.target.disabled = true;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const rect = ticketCard.getBoundingClientRect();
            let particles = [];
            const rows = 35;
            const cols = 35;
            const pw = rect.width / cols;
            const ph = rect.height / rows;
            const colors = ['#8a2be2', '#4a154b', '#0284c7', '#2c1654', '#a1a1a1', '#cbd5e1'];

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    particles.push({
                        x: rect.left + c * pw,
                        y: rect.top + r * ph,
                        vx: (Math.random() * 6 + 2),
                        vy: (Math.random() * 4 - 2),
                        size: Math.random() * 3 + 1,
                        alpha: 1,
                        color: colors[Math.floor(Math.random() * colors.length)]
                    });
                }
            }

            ticketCard.style.opacity = '0';

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                let activeParticles = 0;

                particles.forEach(p => {
                    if (p.alpha > 0) {
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vx *= 0.97;
                        p.vy *= 0.97;
                        p.alpha -= 0.012;

                        ctx.fillStyle = p.color;
                        ctx.globalAlpha = Math.max(p.alpha, 0);
                        ctx.fillRect(p.x, p.y, p.size, p.size);
                        activeParticles++;
                    }
                });

                if (activeParticles > 0) {
                    requestAnimationFrame(animate);
                } else {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    bookings.splice(index, 1);
                    localStorage.setItem('selectedFlights', JSON.stringify(bookings));
                    localStorage.removeItem('selectedFlight');

                    location.reload();
                }
            }

            animate();
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderBookingsPage();
});

window.addEventListener("storage", (e) => {
    if (e.key === LANG_KEY) {
        renderBookingsPage();
    }
    if (e.key === THEME_KEY) {
        applyBookingsTheme();
    }
});