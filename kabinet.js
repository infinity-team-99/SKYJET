const ism = document.getElementById('name');
const jsr = document.getElementById('jsr');
const age = document.getElementById('age');
const tarix = document.getElementById('tarix');
const uchishlar = document.getElementById('uchishlar');
const malumot = document.getElementById('malumot');
const reg = document.getElementById('reg');
const save = document.getElementById('save');

const STORAGE_KEY = "userProfileData";
const LANG_KEY = "siteLang";

const cabinetLangData = {
    uz: {
        history: "Tarix",
        back: "Orqaga",
        namePlaceholder: "Ismingizni kiriting",
        agePlaceholder: "Yoshingizni kiriting",
        cardPlaceholder: "Karta raqami",
        saveBtn: "Saqlash",
        nameLabel: "Ismingiz:",
        ageLabel: "Yoshingiz:",
        cardLabel: "Karta raqamingiz:",
        logoutBtn: "Profildan chiqish",
        fillAllAlert: "Barcha maydonlarni toldiring",
        emptyHistory: "Tanlangan uchishlar hali mavjud emas.",
        dateLabel: "Sana:",
        timeLabel: "Vaqt:",
        seatLabel: "Joy:",
        classLabel: "Klass:",
        priceLabel: "Narxi:"
    },
    ru: {
        history: "История",
        back: "Назад",
        namePlaceholder: "Введите ваше имя",
        agePlaceholder: "Введите ваш возраст",
        cardPlaceholder: "Номер карты",
        saveBtn: "Сохранить",
        nameLabel: "Ваше имя:",
        ageLabel: "Ваш возраст:",
        cardLabel: "Номер карты:",
        logoutBtn: "Выйти из профиля",
        fillAllAlert: "Заполните все поля",
        emptyHistory: "Выбранных рейсов пока нет.",
        dateLabel: "Дата:",
        timeLabel: "Время:",
        seatLabel: "Место:",
        classLabel: "Класс:",
        priceLabel: "Цена:"
    },
    en: {
        history: "History",
        back: "Back",
        namePlaceholder: "Enter your name",
        agePlaceholder: "Enter your age",
        cardPlaceholder: "Card number",
        saveBtn: "Save",
        nameLabel: "Your name:",
        ageLabel: "Your age:",
        cardLabel: "Card number:",
        logoutBtn: "Log out",
        fillAllAlert: "Please fill in all fields",
        emptyHistory: "No selected flights yet.",
        dateLabel: "Date:",
        timeLabel: "Time:",
        seatLabel: "Seat:",
        classLabel: "Class:",
        priceLabel: "Price:"
    }
};

let currentCabinetProfile = null;
let isHistoryRendered = false;

function getCurrentCabinetLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
}

function getCabinetDict(lang = getCurrentCabinetLang()) {
    return cabinetLangData[lang] || cabinetLangData.uz;
}

function renderHistoryList(lang = getCurrentCabinetLang()) {
    if (!uchishlar) return;
    const dict = getCabinetDict(lang);
    const rawData = localStorage.getItem('selectedFlights');
    const flig = rawData ? JSON.parse(rawData) : [];

    uchishlar.innerHTML = '';

    if (!Array.isArray(flig) || flig.length === 0) {
        uchishlar.innerHTML = `<p>${dict.emptyHistory}</p>`;
        return;
    }

    flig.forEach((item) => {
        uchishlar.innerHTML += `
            <div class="flight-card">
                <h3>${item.airline} — ${item.destination}</h3>
                <p><strong>${dict.dateLabel}</strong> ${item.date} | <strong>${dict.timeLabel}</strong> ${item.time}</p>
                <p><strong>${dict.seatLabel}</strong> ${item.seat} | <strong>${dict.classLabel}</strong> ${item.classType}</p>
                <p><strong>${dict.priceLabel}</strong> ${item.price}</p>
            </div>
        `;
    });
}

function renderProfile(data) {
    currentCabinetProfile = data;

    if (typeof reg !== "undefined" && reg) {
        reg.style.display = "none";
    }

    const dict = getCabinetDict();
    const maskedCard = data.card.length > 8
        ? data.card.slice(0, 4) + "****" + data.card.slice(-4)
        : data.card;

    malumot.innerHTML = `
        <h1>${dict.nameLabel} ${data.name}</h1>
        <p>${dict.ageLabel} ${data.age}</p>
        <p>${dict.cardLabel} ${maskedCard}</p>
        <button type="button" id="logoutBtn">${dict.logoutBtn}</button>
    `;

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            currentCabinetProfile = null;
            localStorage.removeItem(STORAGE_KEY);
            malumot.innerHTML = "";
            if (typeof reg !== "undefined" && reg) {
                reg.style.display = "";
            }
            ism.value = "";
            age.value = "";
            jsr.value = "";
        });
    }
}

function applyCabinetTexts(lang) {
    const validLang = ["uz", "ru", "en"].includes(lang) ? lang : "uz";
    const dict = getCabinetDict(validLang);

    document.documentElement.lang = validLang;
    localStorage.setItem(LANG_KEY, validLang);

    if (tarix) tarix.textContent = dict.history;

    const backLink = document.querySelector(".nav .chiq");
    if (backLink) backLink.textContent = dict.back;

    if (ism) ism.placeholder = dict.namePlaceholder;
    if (age) age.placeholder = dict.agePlaceholder;
    if (jsr) jsr.placeholder = dict.cardPlaceholder;
    if (save) save.textContent = dict.saveBtn;

    document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === validLang);
    });

    if (currentCabinetProfile) {
        renderProfile(currentCabinetProfile);
    }

    if (isHistoryRendered) {
        renderHistoryList(validLang);
    }
}

const savedProfile = localStorage.getItem(STORAGE_KEY);
if (savedProfile) {
    try {
        const parsedProfile = JSON.parse(savedProfile);
        if (parsedProfile && parsedProfile.name && parsedProfile.age && parsedProfile.card) {
            currentCabinetProfile = parsedProfile;
            renderProfile(parsedProfile);
        }
    } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
    }
}

save.addEventListener("click", () => {
    const dict = getCabinetDict();
    if (ism.value.trim().length !== 0 && jsr.value.trim().length !== 0 && age.value.trim().length !== 0) {
        const profileData = {
            name: ism.value.trim(),
            age: age.value.trim(),
            card: jsr.value.trim()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(profileData));
        renderProfile(profileData);
    } else {
        alert(dict.fillAllAlert);
    }
});

tarix.addEventListener('click', () => {
    isHistoryRendered = true;
    renderHistoryList(getCurrentCabinetLang());
});

document.addEventListener("DOMContentLoaded", () => {
    applyCabinetTexts(getCurrentCabinetLang());

    document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            applyCabinetTexts(btn.dataset.lang);
        });
    });
});

window.addEventListener("storage", (e) => {
    if (e.key === LANG_KEY) {
        applyCabinetTexts(e.newValue || "uz");
    }
});