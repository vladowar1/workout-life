// ========== ДАННЫЕ УПРАЖНЕНИЙ ==========
// Вставьте ссылки на свои фото в поле image. Если оставить пустым – фото не отобразится.
const exercises = [
    {
        id: 'pullup',
        title: 'Подтягивания',
        desc: 'Почувствуй, как спина и бицепсы включаются в работу. Поднимайся плавно, без рывка, и так же мягко опускайся — мышцы растут именно на негативе.',
        image: 'https://gymbot.ru/wp-content/uploads/2024/06/pull-up-768x680-1.png', // ← ВСТАВЬТЕ ССЫЛКУ НА ФОТО ПОДТЯГИВАНИЙ
        svg: `<svg width="160" height="150" viewBox="0 0 160 150">
                <rect x="20" y="20" width="120" height="8" rx="4" fill="#4a4a4a"/>
                <rect x="28" y="28" width="6" height="110" rx="3" fill="#3a3a3a"/>
                <rect x="126" y="28" width="6" height="110" rx="3" fill="#3a3a3a"/>
                <g class="pullup-athlete">
                    <circle cx="80" cy="65" r="10" fill="#e0e0e0"/>
                    <line x1="80" y1="75" x2="80" y2="115" stroke="#e0e0e0" stroke-width="6"/>
                    <line x1="68" y1="52" x2="52" y2="24" stroke="#ff8c42" stroke-width="5"/>
                    <line x1="92" y1="52" x2="108" y2="24" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <text x="80" y="145" text-anchor="middle" fill="#909090" font-size="9">подтягивания</text>
            </svg>`,
        detailTitle: 'Идеальная техника',
        detailText: 'Хват на ширине плеч, лопатки сведены. В верхней точке подбородок над перекладиной. Опускайтесь 2–3 секунды — негативная фаза даёт силу.'
    },
    {
        id: 'pushup',
        title: 'Отжимания',
        desc: 'Грудь, плечи, трицепс — классика, которая никогда не подводит. Держи тело ровным, словно доска, и касайся грудью пола.',
        image: 'https://goodlooker.ru/wp-content/uploads/2017/07/Push-Up-7.jpg', // ← ВСТАВЬТЕ ССЫЛКУ НА ФОТО ОТЖИМАНИЙ
        svg: `<svg width="150" height="130" viewBox="0 0 150 130">
                <line x1="25" y1="115" x2="125" y2="115" stroke="#3a3a3a" stroke-width="6"/>
                <g class="pushup-athlete">
                    <line x1="50" y1="60" x2="100" y2="60" stroke="#e0e0e0" stroke-width="7"/>
                    <circle cx="75" cy="50" r="9" fill="#e0e0e0"/>
                    <line x1="42" y1="75" x2="32" y2="110" stroke="#ff8c42" stroke-width="5"/>
                    <line x1="108" y1="75" x2="118" y2="110" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <text x="75" y="128" text-anchor="middle" fill="#909090" font-size="9">отжимания</text>
            </svg>`,
        detailTitle: 'Правильная постановка',
        detailText: 'Руки чуть шире плеч, локти назад на 45°. Опускайтесь, пока грудь почти не коснётся пола. Держите пресс напряжённым всё время.'
    },
    {
        id: 'dips',
        title: 'Брусья',
        desc: 'Лучшее упражнение для трицепса и низа груди. Опускайтесь до угла 90° в локтях, а затем мощно выжимайте себя вверх.',
        image: 'https://barfits.ru/upload/iblock/166/3j8hb104xm3zab1eyk2e02lncskrj8os/otzhimanie_na_brusyakh_kakie_myshtsy_rabotayut.jpg', // ← ВСТАВЬТЕ ССЫЛКУ НА ФОТО БРУСЬЕВ
        svg: `<svg width="140" height="140" viewBox="0 0 140 140">
                <rect x="20" y="20" width="8" height="110" rx="3" fill="#4a4a4a"/>
                <rect x="112" y="20" width="8" height="110" rx="3" fill="#4a4a4a"/>
                <g class="dip-athlete">
                    <circle cx="70" cy="50" r="10" fill="#e0e0e0"/>
                    <line x1="70" y1="60" x2="70" y2="105" stroke="#e0e0e0" stroke-width="6"/>
                    <line x1="58" y1="38" x2="28" y2="24" stroke="#ff8c42" stroke-width="5"/>
                    <line x1="82" y1="38" x2="112" y2="24" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <text x="70" y="135" text-anchor="middle" fill="#909090" font-size="9">брусья</text>
            </svg>`,
        detailTitle: 'Техника на брусьях',
        detailText: 'Корпус слегка наклонён вперёд. Опускайтесь медленно, внизу пауза 1 сек. Не разводите локти в стороны — держите ближе к телу.'
    },
    {
        id: 'muscle1',
        title: 'Выход на одну',
        desc: 'Твой первый шаг к зрелищным выходам. Сначала одна рука переворачивается в упор, затем вторая помогает, и только потом выжимаешь себя вверх.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvuS7CUr5-LIE8wUHUsDifBsVY05XOeXHA7w&s', // ← ВСТАВЬТЕ ССЫЛКУ НА ФОТО ВЫХОДА НА ОДНУ
        svg: `<svg width="150" height="150" viewBox="0 0 150 150">
                <rect x="25" y="30" width="100" height="7" rx="3" fill="#4a4a4a"/>
                <g class="muscleup-one-left">
                    <line x1="63" y1="52" x2="48" y2="32" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <g class="muscleup-one-right">
                    <line x1="87" y1="52" x2="102" y2="32" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <g class="muscleup-one-body">
                    <circle cx="75" cy="65" r="10" fill="#e0e0e0"/>
                    <line x1="75" y1="75" x2="75" y2="115" stroke="#e0e0e0" stroke-width="6"/>
                </g>
                <text x="75" y="145" text-anchor="middle" fill="#909090" font-size="9">выход на 1</text>
            </svg>`,
        detailTitle: 'Пошаговый переход',
        detailText: '1) Правая рука резко закидывается локтем вверх. 2) Левая рука подхватывает движение. 3) Мощным усилием выжимаете корпус над перекладиной. Тренируйте на низком турнике.'
    },
    {
        id: 'muscle2',
        title: 'Выход на две',
        desc: 'Строгий muscle-up — визитная карточка сильного атлета. Рывок, проворот кистей, дожим.',
        image: 'https://cross-expert.com/wp-content/uploads/2016/12/vyhod-siloy-na-dve-ruki.jpg',
        svg: `<svg width="150" height="150" viewBox="0 0 150 150">
                <rect x="20" y="26" width="110" height="7" rx="3" fill="#4a4a4a"/>
                <g class="muscleup-athlete">
                    <circle cx="75" cy="60" r="10" fill="#e0e0e0"/>
                    <line x1="75" y1="70" x2="75" y2="110" stroke="#e0e0e0" stroke-width="6"/>
                    <line x1="61" y1="46" x2="46" y2="28" stroke="#ff8c42" stroke-width="5"/>
                    <line x1="89" y1="46" x2="104" y2="28" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <text x="75" y="145" text-anchor="middle" fill="#909090" font-size="9">выход на две</text>
            </svg>`,
        detailTitle: 'Фазы движения',
        detailText: '1) Высокий подрыв грудью к перекладине. 2) Быстрый проворот кистей. 3) Мощное отжимание над турником. Используйте резиновую петлю на первых порах.'
    },
    {
        id: 'corner',
        title: 'Выход с уголком',
        desc: 'Экстремальная нагрузка на пресс и плечи. Ноги удерживаются параллельно земле, пока вы выходите в упор.',
        image: 'https://www.xfit.ru/blog/19/08f7361831fafcc8e8e6c2a5248466a1.jpg',
        svg: `<svg width="150" height="150" viewBox="0 0 150 150">
                <rect x="25" y="30" width="100" height="7" rx="3" fill="#4a4a4a"/>
                <g class="muscleup-athlete">
                    <circle cx="75" cy="63" r="10" fill="#e0e0e0"/>
                    <line x1="75" y1="73" x2="60" y2="103" stroke="#e0e0e0" stroke-width="5"/>
                    <line x1="75" y1="73" x2="90" y2="103" stroke="#e0e0e0" stroke-width="5"/>
                    <line x1="63" y1="50" x2="48" y2="32" stroke="#ff8c42" stroke-width="5"/>
                    <line x1="87" y1="50" x2="102" y2="32" stroke="#ff8c42" stroke-width="5"/>
                </g>
                <text x="75" y="145" text-anchor="middle" fill="#909090" font-size="9">выход с уголком</text>
            </svg>`,
        detailTitle: 'Удержание уголка',
        detailText: 'Ноги подняты под прямым углом весь подход. Начинайте с обычных подъёмов ног в висе, затем добавляйте выход.'
    }
];

// Советы
const advices = [
    { icon: `<circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>`, text: 'Разминка 10 мин: суставы, вращения, лёгкий вис.' },
    { icon: `<path d="M4 12h16M4 6h16M4 18h16"/>`, text: 'Мозоли: скраб после душа и крем с мочевиной. Не сдирайте кожу.' },
    { icon: `<rect x="6" y="4" width="12" height="16" rx="2"/><line x1="10" y1="8" x2="14" y2="8"/>`, text: 'Перчатки только при травмах. Мел или магнезия дают лучший хват.' },
    { icon: `<circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>`, text: 'Отдых 2–3 мин для силы, 60 сек для выносливости.' }
];

// ========== ГЕНЕРАЦИЯ КАРТОЧЕК (БЕЗ ФОТО) ==========
const grid = document.getElementById('exerciseGrid');
exercises.forEach(ex => {
    const card = document.createElement('div');
    card.className = 'card';
    // Только SVG, заголовок, описание и кнопка – без фото
    card.innerHTML = `
        <div class="exercise-svg">${ex.svg}</div>
        <h3>${ex.title}</h3>
        <p>${ex.desc}</p>
        <button class="btn" data-id="${ex.id}">📐 техника</button>
    `;
    grid.appendChild(card);
});

// Советы
const adviceGrid = document.getElementById('adviceGrid');
advices.forEach(adv => {
    const div = document.createElement('div');
    div.className = 'advice-item';
    div.innerHTML = `<svg viewBox="0 0 24 24">${adv.icon}</svg><span>${adv.text}</span>`;
    adviceGrid.appendChild(div);
});

// ========== МОДАЛЬНЫЕ ОКНА ==========
const detailModal = document.getElementById('detailModal');
const timerModal = document.getElementById('timerModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const modalImage = document.getElementById('modalImage');

function openModal(modal) { modal.classList.add('active'); }
function closeModal(modal) { modal.classList.remove('active'); }

document.querySelectorAll('.close-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        closeModal(e.target.closest('.modal'));
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) closeModal(e.target);
});

// Детали упражнения – фото внизу текста, если есть ссылка
document.addEventListener('click', (e) => {
    if (e.target.matches('[data-id]')) {
        const id = e.target.getAttribute('data-id');
        const ex = exercises.find(ex => ex.id === id);
        if (ex) {
            modalTitle.textContent = ex.detailTitle;
            modalContent.textContent = ex.detailText;
            // Очищаем блок фото
            modalImage.innerHTML = '';
            if (ex.image) {
                const img = document.createElement('img');
                img.src = ex.image;
                img.alt = ex.title;
                modalImage.appendChild(img);
            }
            // Если image пустое, блок остаётся просто пустым и невидимым
            openModal(detailModal);
        }
    }
});

// ========== ТАЙМЕР ==========
const timerDisplay = document.getElementById('timerDisplay');
const timerInput = document.getElementById('timerInput');
let timerInterval = null;
let timeLeft = 120;

function updateTimerDisplay(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2,'0');
    const s = (sec % 60).toString().padStart(2,'0');
    timerDisplay.textContent = `${m}:${s}`;
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

document.getElementById('startTimerBtn').addEventListener('click', () => {
    stopTimer();
    const val = parseInt(timerInput.value, 10);
    timeLeft = (isNaN(val) || val < 10) ? 120 : val;
    updateTimerDisplay(timeLeft);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('Отдых окончен! Пора за работу 💪');
        }
    }, 1000);
});

document.getElementById('stopTimerBtn').addEventListener('click', stopTimer);

document.getElementById('openTimerBtn').addEventListener('click', () => {
    updateTimerDisplay(parseInt(timerInput.value, 10) || 120);
    openModal(timerModal);
});

// ========== ПЛАН + РЕКОРДЫ ==========
const pullupSlider = document.getElementById('pullupMax');
const pushupSlider = document.getElementById('pushupMax');
const pullupValue = document.getElementById('pullupValue');
const pushupValue = document.getElementById('pushupValue');
const planOutput = document.getElementById('plan-output');
const recordDisplay = document.getElementById('recordDisplay');

function loadRecords() {
    return JSON.parse(localStorage.getItem('workoutRecords')) || { pullup: 0, pushup: 0 };
}
function saveRecords(pullup, pushup) {
    localStorage.setItem('workoutRecords', JSON.stringify({ pullup, pushup }));
}
function updateRecordDisplay() {
    const r = loadRecords();
    recordDisplay.textContent = `🏆 Рекорды: подтягивания ${r.pullup} раз, отжимания ${r.pushup} раз`;
}

function generatePlan(maxPull, maxPush) {
    const pb = Math.floor(maxPull * 0.7);
    const ps = Math.floor(maxPush * 0.7);
    const days = [
        { name: 'ПН', pull: Math.floor(pb * 0.8), push: Math.floor(ps * 0.9), desc: 'лёгкий' },
        { name: 'СР', pull: pb, push: ps, desc: 'средний' },
        { name: 'ПТ', pull: Math.floor(pb * 1.15), push: Math.floor(ps * 1.1), desc: 'тяжёлый' },
        { name: 'СБ', pull: Math.floor(maxPull * 0.5), push: Math.floor(maxPush * 0.6), desc: 'техника' }
    ];
    planOutput.innerHTML = days.map(d => `
        <div class="plan-day">
            <small>${d.name} · ${d.desc}</small>
            <span>${d.pull}</span> подтягиваний
            <span>${d.push}</span> отжиманий
        </div>
    `).join('');
}

function updateSlidersAndPlan() {
    const pull = parseInt(pullupSlider.value, 10);
    const push = parseInt(pushupSlider.value, 10);
    pullupValue.textContent = pull;
    pushupValue.textContent = push;
    generatePlan(pull, push);
    const r = loadRecords();
    if (pull > r.pullup || push > r.pushup) {
        saveRecords(Math.max(pull, r.pullup), Math.max(push, r.pushup));
        updateRecordDisplay();
    }
}

pullupSlider.addEventListener('input', updateSlidersAndPlan);
pushupSlider.addEventListener('input', updateSlidersAndPlan);
document.getElementById('generatePlanBtn').addEventListener('click', updateSlidersAndPlan);

updateSlidersAndPlan();
updateRecordDisplay();

// ========== ТЕМА ==========
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('workoutTheme');
if (savedTheme === 'light') document.body.classList.add('light-theme');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('workoutTheme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
});