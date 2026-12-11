const appData = {
  "meta": {
    "title": "СТОП-КВЕСТ: навигатор безопасных решений",
    "audience": "6–8 классы; основной разработчик — команда 7 класса",
    "competition": "Просветительский марафон «Дети и молодёжь против экстремизма и терроризма», 2026/27",
    "version": "1.0",
    "emergency": "Если сейчас угрожают жизни/здоровью или найден подозрительный предмет: отойти в безопасное место, сообщить взрослому, звонить 112.",
    "privacy": "Не запрашивать личные данные, коды, пароли, переписки, геолокацию; не хранить выбор пользователя на сервере.",
    "disclaimer": "Навигатор не заменяет экстренные службы, родителей, полицию, банк или психолога."
  },
  "scenarios": [
    {
      "id": "S01",
      "title": "Звонят: «Родственник попал в беду»",
      "intro": "Неизвестный сообщает о беде родственника и срочно просит деньги.",
      "question": "Ты уже перевёл деньги или сообщил код?",
      "answers": [
        { "label": "Нет", "result": "Не выполняй просьбы и заверши разговор. Сам набери родственника по известному номеру или свяжись с другим близким. Голос и номер могут быть подделаны." },
        { "label": "Да", "result": "Сразу скажи родителям. Если переводил деньги — вместе позвоните в банк по официальному номеру, сообщите о мошенничестве; сохраните историю звонков и переводов." }
      ],
      "developer_note": "Не проверяй личность только вопросом «как зовут собаку»: знакомые факты могут быть известны мошенникам. Важнее независимый обратный звонок."
    },
    {
      "id": "S02",
      "title": "«Ты выиграл приз — перейди по ссылке»",
      "intro": "Письмо или сообщение обещает приз, подарок, выплату и требует перейти по ссылке.",
      "question": "Ты открывал ссылку или вводил данные?",
      "answers": [
        { "label": "Нет", "result": "Не открывай ссылку и вложения. Проверь конкурс только через официальный сайт, открытый самостоятельно; покажи сообщение взрослому." },
        { "label": "Только открыл", "result": "Закрой страницу, ничего не скачивай. Сообщи взрослому; если скачался файл — не запускай и попроси проверить устройство." },
        { "label": "Ввёл пароль, код или данные карты", "result": "Немедленно расскажи взрослому. Открой настоящий сервис самостоятельно, смени пароль и заверши чужие сеансы; при данных карты — свяжитесь с банком и заблокируйте карту." }
      ],
      "developer_note": "Даже знак замка и похожий адрес сайта не гарантируют подлинность."
    },
    {
      "id": "S03",
      "title": "Просят собирать пожертвования на мою карту",
      "intro": "Незнакомый «благотворительный фонд» просит принимать пожертвования от других людей.",
      "question": "Тебе уже переводили деньги или просили их переслать?",
      "answers": [
        { "label": "Нет", "result": "Не соглашайся использовать личную карту. Проверяй фонд через официальные контакты вместе со взрослым." },
        { "label": "Да, деньги поступили", "result": "Не снимай и не пересылай деньги, не трать их. Сообщи родителям и банку по официальному номеру, затем действуй по их инструкциям." },
        { "label": "Я уже переслал деньги", "result": "Сразу сообщи родителям и банку; сохрани переписку и данные операций. Не скрывай случившееся и не пытайся исправить ситуацию новыми переводами." }
      ],
      "developer_note": "Получение и пересылка чужих денег за вознаграждение — признак вовлечения в дропперство."
    },
    {
      "id": "S04",
      "title": "В игре обещают валюту за «секретный квест»",
      "intro": "Игрок или якобы администратор обещает игровую валюту за действия вне игры.",
      "question": "Что от тебя требуют?",
      "answers": [
        { "label": "Ссылку, пароль или код", "result": "Не открывай ссылку и не сообщай код или пароль. Используй жалобу и блокировку внутри игры; сообщи взрослому." },
        { "label": "Встретиться, забрать или перенести предмет", "result": "Не ходи на встречу и ничего не переноси. Сохрани сообщения и немедленно расскажи взрослому. Если угрожают или опасность близко — обращайся за экстренной помощью." },
        { "label": "Я уже согласился или пришёл", "result": "Прекрати выполнение поручения. Не трогай неизвестные предметы, отойди в безопасное место и сообщи взрослому; при угрозе звони 112." }
      ],
      "developer_note": "Настоящая игровая награда не требует тайных офлайн-поручений."
    },
    {
      "id": "S05",
      "title": "Предлагают лёгкую подработку: переводы или карты",
      "intro": "Обещают быстрые деньги за оформление карты, приём или пересылку переводов.",
      "question": "Ты уже передал доступ к карте или получил перевод?",
      "answers": [
        { "label": "Нет", "result": "Не соглашайся. Не передавай карту, реквизиты, доступ к банку или коды. Покажи объявление взрослому." },
        { "label": "Передал доступ или карту", "result": "Немедленно сообщи взрослому и банку, попроси заблокировать доступ и проверить операции. Сохрани переписку." },
        { "label": "Получил деньги", "result": "Не пересылай и не снимай их. Свяжитесь с банком и обсудите заявление в полицию." }
      ],
      "developer_note": "«Ничего незаконного, только переводи деньги» — распространённый красный флаг."
    },
    {
      "id": "S06",
      "title": "Друг просит срочно перевести деньги",
      "intro": "Со знакомого аккаунта пришло необычное сообщение о срочном переводе.",
      "question": "Ты проверил просьбу другим способом?",
      "answers": [
        { "label": "Нет", "result": "Позвони другу по известному номеру или спроси лично, но не через тот же чат. Не переводи до подтверждения." },
        { "label": "Да, друг не просил", "result": "Не переводи. Предупреди друга о возможном взломе аккаунта и сообщи взрослому." },
        { "label": "Уже перевёл", "result": "Покажи переписку взрослому и сразу вместе обратитесь в банк; сохрани данные перевода." }
      ],
      "developer_note": "Фото, голос и имя в аккаунте могут не принадлежать реальному отправителю."
    },
    {
      "id": "S07",
      "title": "Просят назвать код из СМС или мессенджера",
      "intro": "«Сотрудник», знакомый или бот просит одноразовый код подтверждения.",
      "question": "Ты сообщил код?",
      "answers": [
        { "label": "Нет", "result": "Никому не сообщай код. Прекрати разговор, зайди в аккаунт или приложение через свой обычный способ, проверь уведомления." },
        { "label": "Да", "result": "Немедленно сообщи взрослому. Проверь входы в аккаунт через официальное приложение, выйди из неизвестных сеансов, смени пароль и включи двухфакторную защиту; при банковском доступе свяжись с банком." }
      ],
      "developer_note": "Код может быть ключом для входа в аккаунт; сотрудники поддержки не должны запрашивать его в чате."
    },
    {
      "id": "S08",
      "title": "Шантажируют фотографиями или перепиской",
      "intro": "Кто-то требует деньги или действие, угрожая распространить личные материалы.",
      "question": "Тебе угрожают прямо сейчас?",
      "answers": [
        { "label": "Да", "result": "Не плати и не выполняй требования. Сохрани сообщения и адрес профиля, сообщи взрослому, которому доверяешь; при угрозе жизни и безопасности — 112." },
        { "label": "Нет, но боюсь публикации", "result": "Не отправляй новые фото и не вступай в торг. Сохрани доказательства, подай жалобу платформе вместе со взрослым." },
        { "label": "Я уже заплатил или отправил новые материалы", "result": "Не продолжай платить или отправлять что-либо. Срочно расскажи взрослому; при переводах вместе обратитесь в банк и полицию." }
      ],
      "developer_note": "Не проси несовершеннолетнего пересылать интимные изображения для «проверки»; достаточно рассказать об угрозах взрослому и обратиться к службам."
    },
    {
      "id": "S09",
      "title": "Зовут в закрытый чат «своих» и требуют опасное задание",
      "intro": "Незнакомцы убеждают доказать преданность группе, ненавидеть кого-то или причинить вред.",
      "question": "Есть требование выполнить действие или угроза?",
      "answers": [
        { "label": "Нет, только приглашение", "result": "Не вступай, не распространяй материалы и не принимай секретные задания. Покажи приглашение взрослому; при необходимости пожалуйся платформе." },
        { "label": "Да, требуют действие", "result": "Не выполняй. Сохрани доступные безопасным способом сведения о контакте, сообщи взрослому и обратитесь в полицию; при непосредственной угрозе — 112." },
        { "label": "Я уже согласился", "result": "Остановись, не иди на встречу, не трогай предметы. Сообщи взрослому и полиции, даже если тебя запугивают." }
      ],
      "developer_note": "Не требуется самостоятельно выяснять личности участников или вступать в спор."
    },
    {
      "id": "S10",
      "title": "Предлагают забрать и оставить пакет в указанном месте",
      "intro": "Незнакомец просит быть «курьером» и не интересоваться содержимым.",
      "question": "Где сейчас предмет?",
      "answers": [
        { "label": "Ещё не забрал", "result": "Откажись, не иди на встречу. Покажи переписку взрослому; если угрожают — обращайся в полицию." },
        { "label": "Рядом, но не трогал", "result": "Не трогай и не открывай предмет. Отойди, предупреди окружающих и сообщи взрослому; если предмет выглядит подозрительным — 112." },
        { "label": "Уже взял", "result": "Не открывай, не переноси дальше и не оставляй в людном месте. Прекрати действие и немедленно обратись за помощью к взрослому и экстренным службам при опасности; выполняй указания специалистов." }
      ],
      "developer_note": "Никаких инструкций по обращению с содержимым или его сокрытию."
    },
    {
      "id": "S11",
      "title": "Якобы банк или полиция требует «спасти деньги»",
      "intro": "Звонящий представляется службой безопасности, полицией, следователем и требует перевода.",
      "question": "Ты уже сделал перевод или установил приложение?",
      "answers": [
        { "label": "Нет", "result": "Заверши разговор. Свяжись с родителями и с банком через официальный номер; не переводите деньги на «безопасный счёт»." },
        { "label": "Перевёл деньги", "result": "Сразу сообщи взрослому и в банк по официальному номеру; сохрани данные операции и обратитесь в полицию." },
        { "label": "Установил приложение или дал доступ к экрану", "result": "Отключи удалённый доступ, не открывай банковские приложения при постороннем подключении; сообщи взрослому и банку, проверь устройство со специалистом." }
      ],
      "developer_note": "Само звание звонящего не доказывает его полномочий."
    },
    {
      "id": "S12",
      "title": "Фальшивый учитель просит срочно пройти «опрос»",
      "intro": "Сообщение якобы из школы или от педагога просит войти по ссылке или назвать код.",
      "question": "Ты уже вводил пароль или код?",
      "answers": [
        { "label": "Нет", "result": "Не переходи из сообщения. Уточни информацию через МЭШ, официальный школьный канал или личный разговор с педагогом." },
        { "label": "Да", "result": "Расскажи родителям и школьному сотруднику. Зайди в настоящий сервис самостоятельно, смени пароль и проверь активные устройства." }
      ],
      "developer_note": "Не добавлять в приложение настоящие данные учеников или учителей."
    },
    {
      "id": "S13",
      "title": "За покупку игрового скина просят оплату на чужую карту",
      "intro": "Неизвестный продавец предлагает дешёвый аккаунт, скин или игровую валюту.",
      "question": "Ты уже оплатил или дал доступ к аккаунту?",
      "answers": [
        { "label": "Нет", "result": "Не переводите деньги незнакомцам и не сообщайте пароль. Используйте только официальные внутриигровые способы с разрешения взрослого." },
        { "label": "Заплатил", "result": "Не отправляй ещё деньги за «комиссию». Покажи переписку взрослому и обратитесь в банк." },
        { "label": "Передал пароль", "result": "Немедленно сообщи взрослому, восстанови доступ через официальный сайт и смени пароль; заверши посторонние сеансы." }
      ],
      "developer_note": "Низкая цена и ограничение «только сейчас» — типичные приёмы давления."
    },
    {
      "id": "S14",
      "title": "В чате прислали пугающий файл или ссылку",
      "intro": "Неизвестный требует открыть файл, установить программу или включить демонстрацию экрана.",
      "question": "Что ты успел сделать?",
      "answers": [
        { "label": "Ничего", "result": "Не открывай и не устанавливай ничего. Сообщи взрослому, пожалуйся на сообщение и заблокируй отправителя." },
        { "label": "Скачал, но не открыл", "result": "Не запускай файл. Сообщи взрослому и попроси проверить устройство." },
        { "label": "Установил или запустил", "result": "Останови работу подозрительного приложения и отключи удалённый доступ, если он включён. С взрослым проверь устройство; смените пароли с безопасного устройства, при затронутом банке позвоните в банк." }
      ],
      "developer_note": "Не следует самостоятельно исследовать вредоносный файл или пересылать его друзьям."
    },
    {
      "id": "S15",
      "title": "В интернете просят хранить тайну и угрожают семье",
      "intro": "Собеседник требует выполнять действия и запрещает рассказывать взрослым.",
      "question": "Есть непосредственная опасность тебе или другим?",
      "answers": [
        { "label": "Да", "result": "Прекрати общение, перейди в безопасное место, срочно обратись к взрослому рядом и звони 112." },
        { "label": "Нет, но меня шантажируют", "result": "Ничего не выполняй, не отправляй деньги и данные, сохрани переписку; расскажи родителям, педагогу или другому надёжному взрослому и обратитесь в полицию." },
        { "label": "Я уже что-то сделал", "result": "Остановись. Не уничтожай переписку, не скрывай ошибку. Срочно сообщи взрослому, а если возможен вред людям — экстренным службам." }
      ],
      "developer_note": "Даже если обещают наказать за рассказ, безопасность важнее тайны."
    }
  ]
};
const visualMeta = {
    S01: { emoji: "📞", cat: "money" },
    S02: { emoji: "🎁", cat: "social" },
    S03: { emoji: "💳", cat: "money" },
    S04: { emoji: "🎮", cat: "social" },
    S05: { emoji: "💸", cat: "money" },
    S06: { emoji: "💬", cat: "money" },
    S07: { emoji: "🔐", cat: "social" },
    S08: { emoji: "📸", cat: "danger" },
    S09: { emoji: "🕵️", cat: "danger" },
    S10: { emoji: "📦", cat: "danger" },
    S11: { emoji: "🏦", cat: "money" },
    S12: { emoji: "🏫", cat: "social" },
    S13: { emoji: "⚔️", cat: "social" },
    S14: { emoji: "🦠", cat: "social" },
    S15: { emoji: "🤫", cat: "danger" }
};

let currentScenario = null;
let currentAnswer = null;

document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('intro-overlay');
    if (overlay) {
        document.body.classList.add('intro-playing');
        setTimeout(() => {
            overlay.classList.add('fade-out');
            document.body.classList.remove('intro-playing');
        }, 3700);
    }

    initStarfield();
    initSpotlight();
    initWindowTilt();

    if (appData.meta) {
        document.getElementById('emergency-text').textContent = appData.meta.emergency;
        document.getElementById('disclaimer-text').textContent = appData.meta.disclaimer;
    }

    renderScenarios('all', 'Все ситуации');

    document.querySelectorAll('.win-cat[data-cat]').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.win-cat').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const label = btn.querySelector('span').textContent.replace(/^[^\s]+\s/, '');
            renderScenarios(btn.dataset.cat, label);
        };
    });
});

function initSpotlight() {
    document.addEventListener('mousemove', (e) => {
        document.querySelectorAll('.spotlight-card').forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

function initWindowTilt() {
    const win = document.getElementById('screen-start');
    if (!win) return;

    win.addEventListener('mousemove', (e) => {
        const rect = win.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        win.style.transform = `perspective(1200px) rotateX(${(-y * 1.8).toFixed(2)}deg) rotateY(${(x * 1.8).toFixed(2)}deg)`;
    });

    win.addEventListener('mouseleave', () => {
        win.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
}

function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars = Array.from({ length: 160 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.3 + 0.2,
            a: Math.random() * 0.7 + 0.15,
            s: Math.random() * 0.15 + 0.03
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(st => {
            st.y -= st.s;
            if (st.y < 0) st.y = canvas.height;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${st.a})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
}

function renderScenarios(category, titleText) {
    document.getElementById('current-cat-name').textContent = titleText;
    const listContainer = document.getElementById('scenarios-list');
    listContainer.innerHTML = '';

    const filtered = category === 'all' 
        ? appData.scenarios 
        : appData.scenarios.filter(s => visualMeta[s.id]?.cat === category);

    filtered.forEach(scenario => {
        const meta = visualMeta[scenario.id] || { emoji: "🛡️" };
        const card = document.createElement('button');
        card.className = 'spotlight-card mod-item';
        card.innerHTML = `
            <div class="mod-head">
                <span class="mod-ico">${meta.emoji}</span>
                <span class="fake-toggle"></span>
            </div>
            <div>
                <div class="mod-code">${scenario.id}</div>
                <div class="mod-title">${scenario.title}</div>
            </div>
        `;
        card.onclick = () => openScenario(scenario);
        listContainer.appendChild(card);
    });
}

function showScreen(screenId) {
    document.querySelectorAll('.system-window').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
}

function goHome() {
    currentScenario = null;
    currentAnswer = null;
    showScreen('screen-start');
}

function openScenario(scenario) {
    currentScenario = scenario;
    const meta = visualMeta[scenario.id] || { emoji: "🛡️" };
    document.getElementById('q-emoji').textContent = meta.emoji;
    document.getElementById('q-badge').textContent = scenario.id;
    document.getElementById('q-title').textContent = scenario.title;
    document.getElementById('q-intro').textContent = scenario.intro;
    document.getElementById('q-text').textContent = scenario.question;

    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = '';

    scenario.answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'ans-btn';
        btn.textContent = ans.label;
        btn.onclick = () => showResult(ans);
        answersContainer.appendChild(btn);
    });

    showScreen('screen-question');
}

function showResult(answer) {
    currentAnswer = answer;
    document.getElementById('res-text').textContent = answer.result;
    document.getElementById('res-note').textContent = currentScenario.developer_note;
    showScreen('screen-result');
}

function getMemoText() {
    return [
        'ПАМЯТКА БЕЗОПАСНОСТИ — СТОП-КВЕСТ',
        '====================================',
        `Ситуация: ${currentScenario.title}`,
        `Выбор: ${currentAnswer.label}`,
        '',
        'ЧТО ДЕЛАТЬ:',
        currentAnswer.result,
        '',
        'ВАЖНО:',
        currentScenario.developer_note,
        '',
        'Обязательно расскажи о ситуации взрослым!',
        'Единый номер экстренных служб: 112'
    ].join('\n');
}

function saveMemo() {
    if (!currentScenario || !currentAnswer) return;
    const blob = new Blob([getMemoText()], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Памятка_${currentScenario.id}.txt`;
    link.click();
}

function copyMemo() {
    if (!currentScenario || !currentAnswer) return;
    navigator.clipboard.writeText(getMemoText()).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2200);
    });
}
