// ================================================================
// Открытка ко Дню матери — сценарий (Vanilla JS)
// ================================================================

(function () {
    'use strict';

    // Элементы DOM
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const waxSeal = document.getElementById('waxSeal');
    const letterText = document.getElementById('letterText');
    const cursor = document.getElementById('cursor');
    const scene = document.getElementById('scene');
    const petalsContainer = document.getElementById('petals');
    const heartsContainer = document.getElementById('hearts');

    // Флаг блокировки повторного запуска анимации
    let isAnimating = false;
    let isOpened = false;

    // -----------------------------
    // Текст поздравления (легко редактировать)
    // -----------------------------
    const greetingText = `Мамочка, поздравляю тебя с Днём матери!

Спасибо тебе за твою заботу, доброту, терпение и бесконечную любовь. Спасибо за то, что всегда поддерживаешь меня, веришь в меня и помогаешь даже в самые непростые моменты.

Я хочу пожелать тебе крепкого здоровья, счастья, душевного спокойствия и как можно больше поводов для улыбки. Пусть каждый день приносит тебе радость, тепло и приятные моменты.

Ты самый дорогой для меня человек. Я очень тебя люблю!`;

    // -----------------------------
    // Проверка предпочтений пользователя по снижению движения
    // -----------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // -----------------------------
    // Анимация открытия конверта
    // -----------------------------
    function openEnvelope() {
        if (isAnimating || isOpened) return;
        isAnimating = true;
        isOpened = true;

        envelope.setAttribute('aria-pressed', 'true');
        envelope.classList.add('glow');

        // Шаг 1: Сургучная печать исчезает
        waxSeal.style.transform = 'translateX(-50%) scale(0) rotate(180deg)';
        waxSeal.style.opacity = '0';

        // Шаг 2: Верхний клапан открывается
        setTimeout(() => {
            envelope.classList.add('opening');
        }, 250);

        // Шаг 3-4: Письмо появляется и поднимается
        setTimeout(() => {
            letter.classList.add('visible');
        }, 900);

        // Шаг 5: Конверт исчезает
        setTimeout(() => {
            envelope.style.opacity = '0';
            envelope.style.pointerEvents = 'none';
        }, 1300);

        // Шаг 6-7: Письмо приближается к экрану (эффект камеры)
        setTimeout(() => {
            letter.classList.add('expanded');
        }, 1700);

        // Запуск печатания текста после завершения основной анимации
        setTimeout(() => {
            letterText.classList.add('ready');
            startTyping();
            startDecorations();
        }, 2100);
    }
    // -----------------------------
    // Эффект печатания текста
    // -----------------------------
    function startTyping() {
        let index = 0;

        function typeChar() {
            if (index >= greetingText.length) {
                cursor.style.display = 'none';
                showSignature();
                return;
            }

            const char = greetingText[index];

            // Перенос строки
            if (char === '\n') {
                letterText.innerHTML += '<br>';
            } else {
                letterText.innerHTML += char;
            }

            index++;

            // Паузы: после точек/вопросов/восклицаний — дольше, после запятых — средне
            let delay = 50;
            if ('.!?'.includes(char)) {
                delay = 450;
            } else if (',;:'.includes(char)) {
                delay = 180;
            } else if (char === '\n') {
                delay = 350;
            }

            setTimeout(typeChar, delay);
        }

        typeChar();
    }

    function showSignature() {
        const signature = document.querySelector('.signature');
        if (signature) {
            signature.classList.add('visible');
        }
    }
    // -----------------------------
    // Декоративные эффекты: лепестки и сердечки
    // -----------------------------
    function createPetal() {
        if (prefersReducedMotion) return;

        const petal = document.createElement('div');
        petal.className = 'petal';

        const startX = Math.random() * 100;
        const endX = Math.random() * 100;
        const duration = 10 + Math.random() * 12;
        const delay = Math.random() * 5;
        const endY = 110 + Math.random() * 40;
        const size = 6 + Math.random() * 6;

        petal.style.left = startX + 'vw';
        petal.style.top = '-15px';
        petal.style.width = size + 'px';
        petal.style.height = (size * 1.4) + 'px';
        petal.style.opacity = 0.5 + Math.random() * 0.4;
        petal.style.setProperty('--end-y', endY + 'vh');
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay = delay + 's';

        petal.style.transform = `translateX(${endX - startX}vw)`;

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
            createPetal();
        }, (duration + delay) * 1000);
    }

    function createHeart() {
        if (prefersReducedMotion) return;

        const heart = document.createElement('div');
        heart.className = 'heart';

        const startX = Math.random() * 100;
        const duration = 5 + Math.random() * 6;
        const delay = Math.random() * 3;

        heart.style.left = startX + 'vw';
        heart.style.top = '100vh';
        heart.style.opacity = 0.4 + Math.random() * 0.4;
        heart.style.animationDuration = duration + 's';
        heart.style.animationDelay = delay + 's';

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
            createHeart();
        }, (duration + delay) * 1000);
    }

    function startDecorations() {
        const petalCount = prefersReducedMotion ? 0 : 6;
        const heartCount = prefersReducedMotion ? 0 : 4;

        for (let i = 0; i < petalCount; i++) {
            setTimeout(createPetal, i * 900);
        }

        for (let i = 0; i < heartCount; i++) {
            setTimeout(createHeart, i * 1100);
        }
    }

    // -----------------------------
    // Обработчики событий (одно нажатие)
    // -----------------------------
    function handleEnvelopeClick() {
        openEnvelope();
    }

    envelope.addEventListener('click', handleEnvelopeClick);
    envelope.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleEnvelopeClick();
        }
    });

    // Закрытие письма (перезагрузка для повторного просмотра)
    const closeBtn = document.getElementById('letterClose');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            location.reload();
        });
    }

    // -----------------------------
    // Инициализация
    // -----------------------------
    document.addEventListener('DOMContentLoaded', () => {
        if (window.innerWidth <= 414) {
            document.body.style.position = '';
            document.body.style.width = '';
            document.body.style.overflowX = '';
        }
    });
})();