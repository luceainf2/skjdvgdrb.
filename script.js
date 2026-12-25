document.addEventListener('DOMContentLoaded', () => {
    const owlTrigger = document.getElementById('owlTrigger');
    const owlIntro = document.getElementById('owlIntro');
    const mainContent = document.getElementById('mainContent');

    function openOwlMail(e) {
        if (e) spawnSparks(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 24);
        if (owlIntro) owlIntro.classList.add('fly-away');

        setTimeout(() => {
            if (owlIntro) owlIntro.style.display = 'none';
            if (mainContent) mainContent.classList.remove('hidden-stage');
            moveSnitch();
        }, 650);
    }

    window.deliverLetter = openOwlMail;
    if (owlTrigger) {
        owlTrigger.addEventListener('click', openOwlMail);
    }

    // ТАЙМЕР ДО 2027 ГОДА
    const targetDate = new Date('January 1, 2027 00:00:00').getTime();
    function updateTimer() {
        const diff = targetDate - Date.now();
        const container = document.querySelector('.timer-container');
        if (!container) return;
        if (diff <= 0) {
            container.innerHTML = '🎉 С Новым 2027 Годом! Шалость удалась! 🎉';
            return;
        }
        document.getElementById('days').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
        document.getElementById('hours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
        document.getElementById('minutes').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
        document.getElementById('seconds').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }
    setInterval(updateTimer, 1000);
    updateTimer();

    // ЛЮМОС И ФАКУЛЬТЕТЫ
    window.toggleLumos = function(e) {
        document.body.classList.toggle('lumos-mode');
        if (e) spawnSparks(e.clientX, e.clientY, 10);
    };

    window.setHouse = function(e, color, text) {
        document.documentElement.style.setProperty('--accent', color);
        document.documentElement.style.setProperty('--glow', color);
        document.getElementById('house-banner').textContent = text;
        if (e) spawnSparks(e.clientX, e.clientY, 12);
    };

    // МИНИ-ИГРА I: 3D СНИТЧ
    let snitchPoints = 0;
    function moveSnitch() {
        const field = document.getElementById('quidditchField');
        const snitch = document.getElementById('goldenSnitch');
        if (!field || !snitch || snitchPoints >= 5) return;
        const maxX = Math.max(20, field.clientWidth - 115);
        const maxY = Math.max(40, field.clientHeight - 60);
        snitch.style.left = Math.floor(15 + Math.random() * maxX) + 'px';
        snitch.style.top = Math.floor(40 + Math.random() * (maxY - 35)) + 'px';
    }
    setInterval(moveSnitch, 1250);

    window.catchSnitch = function(e) {
        if (e) e.stopPropagation();
        if (snitchPoints >= 5) return;
        snitchPoints++;
        document.getElementById('snitchScore').textContent = snitchPoints;
        if (e) spawnSparks(e.clientX, e.clientY, 16);
        if (snitchPoints >= 5) {
            document.getElementById('snitch-message').textContent = '🏆 Победа! Ты поймал 3D Золотой Снитч и приносишь +150 очков факультету!';
            document.getElementById('goldenSnitch').classList.add('hidden-stage');
            document.getElementById('resetSnitchBtn').classList.remove('hidden-stage');
        } else {
            moveSnitch();
        }
    };

    window.resetSnitch = function() {
        snitchPoints = 0;
        document.getElementById('snitchScore').textContent = '0';
        document.getElementById('snitch-message').textContent = '';
        document.getElementById('goldenSnitch').classList.remove('hidden-stage');
        document.getElementById('resetSnitchBtn').classList.add('hidden-stage');
        moveSnitch();
    };

    // МИНИ-ИГРА II: ЗЕЛЬЕВАРЕНИЕ
    const recipe = ['phoenix', 'moon', 'star'];
    let currentStep = 0;
    window.addIngredient = function(e, item, label) {
        const liquid = document.getElementById('cauldronLiquid');
        const msg = document.getElementById('potion-message');
        if (e) spawnSparks(e.clientX, e.clientY, 12);

        if (item === recipe[currentStep]) {
            currentStep++;
            liquid.className = 'cauldron-liquid step-' + currentStep;
            if (currentStep === 1) msg.textContent = '🔥 Отлично! Добавлено: ' + label + '. Теперь брось Лунный камень!';
            if (currentStep === 2) msg.textContent = '💎 Верно! Зелье засияло голубым. Осталась Звёздная пыль!';
            if (currentStep === 3) {
                msg.textContent = '✨ Браво! «Феликс Фелицис» сварен идеально — удача на весь 2027 год обеспечена!';
                currentStep = 0;
            }
        } else {
            currentStep = 0;
            liquid.className = 'cauldron-liquid fail';
            msg.textContent = '💨 Пуф! Неверный порядок, пошёл серый дым. Попробуй снова с Пера феникса!';
        }
    };

    // РАЗНЫЕ ПОЖЕЛАНИЯ В СУНДУКАХ
    const wishesPool = [
        '🗺️ Карта Мародёров: пусть в 2027 году перед тобой откроются все тайные пути к большим победам!',
        '🧹 Метла «Молния»: желаем стремительного взлёта во всех идеях, учёбе и проектах!',
        '🧪 «Феликс Фелицис»: пусть весь 2027 год сопровождает редкая, почти волшебная удача!',
        '🕯️ Свет Патронуса: пусть любые тревоги рассеиваются, а рядом всегда будут верные друзья!',
        '🦉 Совиная почта: пусть в новом году тебе приходят только добрые и радостные вести!',
        '🔮 Пророчество Сивиллы: 2027 год принесёт неожиданное путешествие и исполнение заветной мечты!',
        '🏆 Кубок Хогвартса: пусть твои старания в новом году будут вознаграждены по достоинству!',
        '🍺 Сливочное пиво в «Трёх мётлах»: желаем уютных вечеров, тепла и душевной компании весь год!',
        '⏳ Маховик времени: пусть на все важные дела и любимые увлечения всегда хватает времени!'
    ];
    let lastWishIndex = -1;

    window.openRandomWish = function(e, element) {
        let idx;
        do { idx = Math.floor(Math.random() * wishesPool.length); } while (idx === lastWishIndex);
        lastWishIndex = idx;
        element.innerHTML = '✨<span>Открыто</span>';
        element.style.borderStyle = 'solid';
        document.getElementById('message-banner').textContent = wishesPool[idx];
        if (e) spawnSparks(e.clientX, e.clientY, 14);
    };

    function spawnSparks(x, y, count = 8) {
        for (let i = 0; i < count; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            spark.textContent = i % 2 === 0 ? '✨' : '✦';
            spark.style.left = (x + (Math.random() * 110 - 55)) + 'px';
            spark.style.top = (y + (Math.random() * 60 - 30)) + 'px';
            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 1500);
        }
    }

    const dustContainer = document.getElementById('magicDust');
    if (dustContainer) {
        for (let i = 0; i < 35; i++) {
            const dot = document.createElement('div');
            dot.className = 'dust-particle';
            dot.style.left = Math.random() * 100 + 'vw';
            dot.style.animationDuration = (7 + Math.random() * 10) + 's';
            dot.style.animationDelay = (Math.random() * 8) + 's';
            dustContainer.appendChild(dot);
        }
    }
});
