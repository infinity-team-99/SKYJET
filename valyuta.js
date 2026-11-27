let exchangeRates = {};
let lastCalculatedText = "";
let conversionHistory = JSON.parse(localStorage.getItem("currencyHistory")) || [];
let bookedFlightPrice = null;
let bookedFlightDestination = null;
let lastUpdatedTimeStr = null;

const LANG_KEY = "siteLang";
const THEME_KEY = "siteTheme";

const currencyTranslations = {
    uz: {
        page_title: "SkyJet - Valyuta Konvertori",
        nav_home: "Asosiy",
        nav_weather: "Ob-havo",
        nav_currency: "Valyuta",
        nav_bookings: "Bronlarim",
        nav_cabinet: "Kabinet",
        main_title: "Real Vaqt Valyuta Kurslari",
        subtitle: "Sayohat xarajatlarini xalqaro real vaqt kurslari asosida hisob-kitob qiling.",
        updating: "Yangilanmoqda...",
        updated_prefix: "Yangilandi:",
        rate_loading: "Kurs yangilanmoqda...",
        rate_error: "Kursni yuklab bo'lmadi! Internetni tekshiring.",
        result_prefix: "Natija:",
        apply_btn: "Qo'llash",
        booked_price_text: (dest, price) => `✈️ ${dest || "Bilet"} narxi: $${price}`,
        label_from: "Sizda bor Valyuta (From)",
        label_to: "Qaysi Valyuta (To)",
        label_amount: "Miqdor",
        swap_title: "Valyutalarni almashtirish",
        copy_btn: "Nusxa",
        copied_btn: "Nusxalandi!",
        copy_title: "Natijani nusxalash",
        history_title: "Oxirgi hisob-kitoblar",
        clear_btn: "Tozalash",
        recalc_title: "Qayta hisoblash",
        currencies: {
            USD: "USD (AQSh Dollari)",
            EUR: "EUR (Evro)",
            UZS: "UZS (O'zbek So'mi)",
            RUB: "RUB (Rossiya Rubli)",
            AED: "AED (BAA Dirhami)",
            KZT: "KZT (Qozog'iston Tengesi)"
        }
    },
    ru: {
        page_title: "SkyJet - Конвертер валют",
        nav_home: "Главная",
        nav_weather: "Погода",
        nav_currency: "Валюта",
        nav_bookings: "Мои брони",
        nav_cabinet: "Кабинет",
        main_title: "Курсы валют в реальном времени",
        subtitle: "Рассчитывайте расходы на путешествие по актуальным международным курсам.",
        updating: "Обновление...",
        updated_prefix: "Обновлено:",
        rate_loading: "Курс обновляется...",
        rate_error: "Не удалось загрузить курс! Проверьте интернет.",
        result_prefix: "Результат:",
        apply_btn: "Применить",
        booked_price_text: (dest, price) => `✈️ Цена билета (${dest || "Рейс"}): $${price}`,
        label_from: "Ваша валюта (From)",
        label_to: "Целевая валюта (To)",
        label_amount: "Сумма",
        swap_title: "Поменять валюты местами",
        copy_btn: "Копия",
        copied_btn: "Скопировано!",
        copy_title: "Скопировать результат",
        history_title: "Последние расчёты",
        clear_btn: "Очистить",
        recalc_title: "Пересчитать",
        currencies: {
            USD: "USD (Доллар США)",
            EUR: "EUR (Евро)",
            UZS: "UZS (Узбекский сум)",
            RUB: "RUB (Российский рубль)",
            AED: "AED (Дирхам ОАЭ)",
            KZT: "KZT (Казахстанский тенге)"
        }
    },
    en: {
        page_title: "SkyJet - Currency Converter",
        nav_home: "Home",
        nav_weather: "Weather",
        nav_currency: "Currency",
        nav_bookings: "My Bookings",
        nav_cabinet: "Cabinet",
        main_title: "Real-Time Exchange Rates",
        subtitle: "Calculate your travel expenses using live international exchange rates.",
        updating: "Updating...",
        updated_prefix: "Updated:",
        rate_loading: "Updating rate...",
        rate_error: "Failed to load rate! Check your internet connection.",
        result_prefix: "Result:",
        apply_btn: "Apply",
        booked_price_text: (dest, price) => `✈️ ${dest || "Ticket"} price: $${price}`,
        label_from: "Currency You Have (From)",
        label_to: "Target Currency (To)",
        label_amount: "Amount",
        swap_title: "Swap currencies",
        copy_btn: "Copy",
        copied_btn: "Copied!",
        copy_title: "Copy result",
        history_title: "Recent calculations",
        clear_btn: "Clear",
        recalc_title: "Recalculate",
        currencies: {
            USD: "USD (US Dollar)",
            EUR: "EUR (Euro)",
            UZS: "UZS (Uzbek Som)",
            RUB: "RUB (Russian Ruble)",
            AED: "AED (UAE Dirham)",
            KZT: "KZT (Kazakhstani Tenge)"
        }
    }
};

function applyCurrencyTheme() {
    const isDark = localStorage.getItem(THEME_KEY) === "dark";
    document.body.classList.toggle("dark-mode", isDark);
}

function getSavedLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
}

function getDict(lang = getSavedLang()) {
    return currencyTranslations[lang] || currencyTranslations.uz;
}

function updateCurrencySelectOptions(selectId, dict) {
    const selectEl = document.getElementById(selectId);
    if (!selectEl) return;
    Array.from(selectEl.options).forEach((opt) => {
        if (dict.currencies[opt.value]) {
            opt.textContent = dict.currencies[opt.value];
        }
    });
}

function applyCurrencyLanguage(lang = getSavedLang()) {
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

    const mainTitle = document.getElementById("currencyMainTitle");
    if (mainTitle) mainTitle.textContent = dict.main_title;

    const subtitle = document.getElementById("currencySubtitle");
    if (subtitle) subtitle.textContent = dict.subtitle;

    const lastUpdatedEl = document.getElementById("lastUpdated");
    if (lastUpdatedEl) {
        lastUpdatedEl.textContent = lastUpdatedTimeStr
            ? `${dict.updated_prefix} ${lastUpdatedTimeStr}`
            : dict.updating;
    }

    const applyBtn = document.getElementById("applyBookedBtn");
    if (applyBtn) {
        applyBtn.innerHTML = `<i class='bx bx-transfer-alt'></i> ${dict.apply_btn}`;
    }

    if (bookedFlightPrice) {
        const importText = document.getElementById("bookingImportText");
        if (importText) {
            importText.textContent = dict.booked_price_text(bookedFlightDestination, bookedFlightPrice);
        }
    }

    const fromLabel = document.getElementById("fromCurrencyLabel");
    if (fromLabel) fromLabel.textContent = dict.label_from;

    const toLabel = document.getElementById("toCurrencyLabel");
    if (toLabel) toLabel.textContent = dict.label_to;

    const amountLabel = document.getElementById("amountInputLabel");
    if (amountLabel) amountLabel.textContent = dict.label_amount;

    const swapBtn = document.getElementById("swapBtn");
    if (swapBtn) swapBtn.title = dict.swap_title;

    const copyBtn = document.getElementById("copyBtn");
    if (copyBtn) copyBtn.title = dict.copy_title;

    const copyBtnText = document.getElementById("copyBtnText");
    if (copyBtnText) copyBtnText.textContent = dict.copy_btn;

    const historyTitle = document.getElementById("historyTitleText");
    if (historyTitle) historyTitle.textContent = dict.history_title;

    const clearHistoryBtn = document.getElementById("clearHistoryBtn");
    if (clearHistoryBtn) clearHistoryBtn.textContent = dict.clear_btn;

    updateCurrencySelectOptions("fromCurrency", dict);
    updateCurrencySelectOptions("toCurrency", dict);

    if (Object.keys(exchangeRates).length > 0) {
        convertCurrency(false);
    } else {
        const rateInfoEl = document.getElementById("rateInfo");
        if (rateInfoEl) rateInfoEl.textContent = dict.rate_loading;
        const resultTextEl = document.getElementById("resultText");
        if (resultTextEl) resultTextEl.textContent = `${dict.result_prefix} -`;
    }

    renderHistory();
}

async function fetchRates(saveToHistory = false) {
    const dict = getDict();
    const from = document.getElementById("fromCurrency").value;
    const rateInfoEl = document.getElementById("rateInfo");
    const resultBox = document.getElementById("resultBox");

    resultBox.classList.add("loading-shimmer");
    rateInfoEl.innerText = dict.rate_loading;

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await response.json();
        exchangeRates = data.rates;

        const now = new Date();
        lastUpdatedTimeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        document.getElementById("lastUpdated").innerText = `${getDict().updated_prefix} ${lastUpdatedTimeStr}`;

        convertCurrency(saveToHistory);
    } catch (error) {
        rateInfoEl.innerText = getDict().rate_error;
    } finally {
        resultBox.classList.remove("loading-shimmer");
    }
}

function convertCurrency(saveToHistory = false) {
    const dict = getDict();
    const to = document.getElementById("toCurrency").value;
    const from = document.getElementById("fromCurrency").value;
    const amount = parseFloat(document.getElementById("amountInput").value) || 0;
    const resultTextEl = document.getElementById("resultText");
    const rateInfoEl = document.getElementById("rateInfo");

    updateQuickButtonsState(amount);

    if (exchangeRates[to]) {
        const rate = exchangeRates[to];
        const formattedResult = (amount * rate).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        rateInfoEl.innerText = `1 ${from} = ${rate.toFixed(4)} ${to}`;
        lastCalculatedText = `${formattedResult} ${to}`;
        resultTextEl.innerText = `${dict.result_prefix} ${lastCalculatedText}`;

        resultTextEl.classList.remove("result-pop");
        void resultTextEl.offsetWidth;
        resultTextEl.classList.add("result-pop");

        if (saveToHistory && amount > 0) {
            addHistoryItem(amount, from, formattedResult, to);
        }
    }
}

function swapCurrencies() {
    const fromEl = document.getElementById("fromCurrency");
    const toEl = document.getElementById("toCurrency");
    const swapBtn = document.getElementById("swapBtn");

    const temp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = temp;

    swapBtn.classList.toggle("rotated");
    fetchRates(true);
}

function setQuickAmount(val) {
    const amountInput = document.getElementById("amountInput");
    amountInput.value = val;
    convertCurrency(true);
}

function updateQuickButtonsState(currentVal) {
    document.querySelectorAll(".quick-btn").forEach((btn) => {
        const btnVal = parseFloat(btn.innerText.replace(/\s/g, ""));
        btn.classList.toggle("active", btnVal === currentVal);
    });
}

function copyResult() {
    if (!lastCalculatedText) return;

    navigator.clipboard.writeText(lastCalculatedText).then(() => {
        const btnText = document.getElementById("copyBtnText");
        btnText.innerText = getDict().copied_btn;
        setTimeout(() => {
            btnText.innerText = getDict().copy_btn;
        }, 1500);
    });
}

function checkBookedFlight() {
    const savedFlight = JSON.parse(localStorage.getItem("selectedFlight"));
    if (savedFlight && savedFlight.price) {
        const numericPrice = parseFloat(String(savedFlight.price).replace(/[^0-9.]/g, ""));
        if (!isNaN(numericPrice) && numericPrice > 0) {
            bookedFlightPrice = numericPrice;
            bookedFlightDestination = savedFlight.destination || null;
            const importBox = document.getElementById("bookingImportBox");
            const importText = document.getElementById("bookingImportText");
            importText.innerText = getDict().booked_price_text(bookedFlightDestination, numericPrice);
            importBox.classList.remove("hidden");
        }
    }
}

function applyBookedPrice() {
    if (!bookedFlightPrice) return;
    document.getElementById("fromCurrency").value = "USD";
    document.getElementById("amountInput").value = bookedFlightPrice;
    fetchRates(true);
}

function addHistoryItem(amount, from, result, to) {
    const entry = { amount, from, result, to };

    if (
        conversionHistory.length > 0 &&
        conversionHistory[0].amount === amount &&
        conversionHistory[0].from === from &&
        conversionHistory[0].to === to
    ) {
        return;
    }

    conversionHistory.unshift(entry);
    conversionHistory = conversionHistory.slice(0, 4);
    localStorage.setItem("currencyHistory", JSON.stringify(conversionHistory));
    renderHistory();
}

function renderHistory() {
    const section = document.getElementById("historySection");
    const listEl = document.getElementById("historyList");
    const dict = getDict();

    if (conversionHistory.length === 0) {
        section.classList.add("hidden");
        return;
    }

    section.classList.remove("hidden");
    listEl.innerHTML = conversionHistory
        .map(
            (item, index) => `
            <div class="history-item" onclick="restoreHistory(${index})" title="${dict.recalc_title}">
                <span>${item.amount.toLocaleString()} ${item.from}</span>
                <strong>➔ ${item.result} ${item.to}</strong>
            </div>
        `
        )
        .join("");
}

function restoreHistory(index) {
    const item = conversionHistory[index];
    if (!item) return;

    document.getElementById("fromCurrency").value = item.from;
    document.getElementById("toCurrency").value = item.to;
    document.getElementById("amountInput").value = item.amount;
    fetchRates(false);
}

function clearHistory() {
    conversionHistory = [];
    localStorage.removeItem("currencyHistory");
    renderHistory();
}

document.addEventListener("DOMContentLoaded", () => {
    applyCurrencyTheme();
    checkBookedFlight();
    applyCurrencyLanguage(getSavedLang());
    renderHistory();
    fetchRates(false);
});

window.addEventListener("storage", (e) => {
    if (e.key === LANG_KEY) {
        applyCurrencyLanguage(e.newValue || "uz");
    }
    if (e.key === THEME_KEY) {
        applyCurrencyTheme();
    }
});