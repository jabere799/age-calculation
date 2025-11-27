// نافذة الترحيب
const welcomeModal = document.getElementById('welcomeModal');
const startBtn = document.getElementById('startBtn');

// عناصر الصفحة
const yearSelect = document.getElementById('year');
const monthSelect = document.getElementById('month');
const daySelect = document.getElementById('day');
const resultDiv = document.getElementById('result');
const messageDiv = document.getElementById('message');
const containerDiv = document.getElementById('container');
const toggleDarkModeBtn = document.getElementById('toggleDarkMode');
const clockDiv = document.getElementById('clock');
const body = document.body;
const currentYear = new Date().getFullYear();

let birthDate = null;
let ageInterval = null;

// عند تحميل الصفحة
window.addEventListener('load', () => {
    const visited = localStorage.getItem('visited');
    if (!visited) {
        welcomeModal.style.display = 'flex';
    } else {
        welcomeModal.style.display = 'none';
    }

    // تفعيل الوضع الليلي حسب التخزين
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'enabled') {
        body.classList.add('dark-mode');
        toggleDarkModeBtn.textContent = 'إيقاف الوضع الليلي';
    } else {
        toggleDarkModeBtn.textContent = 'تبديل الوضع الليلي';
        body.style.background = 'linear-gradient(135deg, #d9e2ec, #bcccdc)';
        containerDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
    }

    fillYears();
    fillMonths();
    fillDays(yearSelect.value, monthSelect.value);
    loadLastResult();

    updateClock();
    setInterval(updateClock, 1000);
});

// إخفاء نافذة الترحيب عند الضغط على زر ابدأ
startBtn.addEventListener('click', () => {
    welcomeModal.style.display = 'none';
    localStorage.setItem('visited', 'true');
});

// تعبئة السنوات
function fillYears() {
    yearSelect.innerHTML = '';
    for (let y = currentYear; y >= 1900; y--) {
        const option = document.createElement('option');
        option.value = y;
        option.textContent = y;
        yearSelect.appendChild(option);
    }
}

// تعبئة الشهور
function fillMonths() {
    monthSelect.innerHTML = '';
    for (let m = 1; m <= 12; m++) {
        const option = document.createElement('option');
        option.value = m;
        option.textContent = m;
        monthSelect.appendChild(option);
    }
}

// تعبئة الأيام حسب السنة والشهر
function fillDays(year, month) {
    daySelect.innerHTML = '';
    if (!year || !month) return;
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
        const option = document.createElement('option');
        option.value = d;
        option.textContent = d;
        daySelect.appendChild(option);
    }
}

// تحديث الأيام عند تغير السنة أو الشهر
yearSelect.addEventListener('change', () => fillDays(yearSelect.value, monthSelect.value));
monthSelect.addEventListener('change', () => fillDays(yearSelect.value, monthSelect.value));

// تغيير لون الخلفية حسب العمر
function changeBackgroundColor(age) {
    let color;
    if (age < 13) color = 'linear-gradient(135deg, #d0e8f2, #a0c4ff)';
    else if (age < 20) color = 'linear-gradient(135deg, #dbe7e4, #a9def9)';
    else if (age < 40) color = 'linear-gradient(135deg, #fefefe, #f0f4f8)';
    else if (age < 60) color = 'linear-gradient(135deg, #f3f0f0, #e8e1e1)';
    else color = 'linear-gradient(135deg, #f9f5f5, #f3e8e8)';

    // إذا الوضع ليلي، خليه أغمق شوي
    if (body.classList.contains('dark-mode')) {
        color = 'linear-gradient(135deg, #202830, #37475a)';
    }

    body.style.background = color;
    containerDiv.style.backgroundColor = body.classList.contains('dark-mode') 
        ? 'rgba(30, 30, 30, 0.85)' 
        : 'rgba(255, 255, 255, 0.85)';
}

// حساب وتحديث العمر بالتفصيل
function calculateAndUpdateAge() {
    if (!birthDate) return;

    const now = new Date();

    if (birthDate > now) {
        messageDiv.textContent = 'لا يمكن اختيار تاريخ ميلاد مستقبلي.';
        resultDiv.textContent = '';
        return;
    }

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    let hours = now.getHours() - birthDate.getHours();
    let minutes = now.getMinutes() - birthDate.getMinutes();
    let seconds = now.getSeconds() - birthDate.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    if (years < 0) {
        messageDiv.textContent = 'لا يمكن اختيار تاريخ ميلاد مستقبلي.';
        resultDiv.textContent = '';
        return;
    }
    resultDiv.innerHTML = `
        عمرك هو:<br> 
        <span style="color:#4c6ef5; font-weight:bold;">
        ${years} سنة، ${months} شهر، ${days} يوم،<br>
        ${hours} ساعة، ${minutes} دقيقة، و ${seconds} ثانية
        </span>
        <br><br>
        <span style="color:#2a9d8f; font-weight:bold;"> تذكر
        إنّ الحياة قصيرة، والفرص محدودة، فلا تُضيّعها في الكسل أو التأجيل، ولا تترك أحلامك معلقة على أرفف الانتظار. اغتنم الوقت وكن على يقين بأن كل دقيقة تمضي هي خطوة تقربك من نهاية الطريق، فهل أنت مستعد لها؟
        </span>
    `;

    changeBackgroundColor(years);

    localStorage.setItem('lastAge', `${years} سنة، ${months} شهر، ${days} يوم، ${hours} ساعة، ${minutes} دقيقة، و ${seconds} ثانية`);
    localStorage.setItem('lastCalcDate', new Date().toLocaleString());
}

// زر حساب العمر
const calculateBtn = document.getElementById('calculateBtn');
calculateBtn.addEventListener('click', () => {
    const y = parseInt(yearSelect.value);
    const m = parseInt(monthSelect.value);
    const d = parseInt(daySelect.value);

    if (!y || !m || !d) {
        messageDiv.textContent = 'من فضلك اختر التاريخ كاملاً.';
        resultDiv.textContent = '';
        return;
    }

    birthDate = new Date(y, m - 1, d);

    if (birthDate > new Date()) {
        messageDiv.textContent = 'لا يمكن اختيار تاريخ ميلاد مستقبلي.';
        resultDiv.textContent = '';
        return;
    }

    calculateAndUpdateAge();

    if (ageInterval) clearInterval(ageInterval);
    ageInterval = setInterval(calculateAndUpdateAge, 1000);
});

// تحميل آخر نتيجة محفوظة عند فتح الصفحة
function loadLastResult() {
    const lastAge = localStorage.getItem('lastAge');
    const lastCalcDate = localStorage.getItem('lastCalcDate');

    if (lastAge && lastCalcDate) {
        resultDiv.innerHTML = `آخر حساب للعمر كان:<br>${lastAge}<br>في ${lastCalcDate}`;
        

        const ageNumber = parseInt(lastAge);
        if (!isNaN(ageNumber)) {
            changeBackgroundColor(ageNumber);
        }
    }
}

// تحديث الساعة الحية
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    clockDiv.textContent = `الساعة الآن: ${hours}:${minutes}:${seconds}`;
}

// زر تبديل الوضع الليلي
toggleDarkModeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        toggleDarkModeBtn.textContent = 'إيقاف الوضع الليلي';
        changeBackgroundColor(parseInt(localStorage.getItem('lastAge')) || 0);
    } else {
        localStorage.setItem('darkMode', 'disabled');
        toggleDarkModeBtn.textContent = 'تبديل الوضع الليلي';
        body.style.background = 'linear-gradient(135deg, #d9e2ec, #bcccdc)';
        containerDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
    }
});