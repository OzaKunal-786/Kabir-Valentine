// ==================== AUDIO SYSTEM ====================
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let musicPlaying = false;
let musicTimeoutId = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playSound(type) {
    try {
        initAudio();
        switch (type) {
            case 'pop': playPopSound(); break;
            case 'sparkle': playSparkleSound(); break;
            case 'success': playSuccessSound(); break;
            case 'click': playClickSound(); break;
            case 'kiss': playKissSound(); break;
            case 'match': playMatchSound(); break;
            case 'catch': playCatchSound(); break;
        }
    } catch (e) { /* audio not supported */ }
}

function playPopSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
}

function playSparkleSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2400, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
}

function playSuccessSound() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.15);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.15 + 0.3);
        osc.start(audioCtx.currentTime + i * 0.15);
        osc.stop(audioCtx.currentTime + i * 0.15 + 0.3);
    });
}

function playClickSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
}

function playKissSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.05);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
}

function playMatchSound() {
    [660, 880].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.12);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.12 + 0.2);
        osc.start(audioCtx.currentTime + i * 0.12);
        osc.stop(audioCtx.currentTime + i * 0.12 + 0.2);
    });
}

function playCatchSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(500, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
}

// ==================== BACKGROUND MUSIC ====================
let musicGainNode = null;

function startMusic() {
    try {
        initAudio();
        if (musicPlaying) return;
        musicPlaying = true;
        document.getElementById('music-toggle').textContent = '🎵';

        musicGainNode = audioCtx.createGain();
        musicGainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
        musicGainNode.connect(audioCtx.destination);

        const melody = [
            262, 294, 330, 349, 392, 349, 330, 294,
            330, 349, 392, 440, 392, 349, 330, 294,
            262, 330, 392, 523, 392, 330, 262, 294,
            330, 349, 392, 440, 523, 440, 392, 349
        ];
        const noteDuration = 0.25;
        const loopDuration = melody.length * noteDuration;

        function playLoop() {
            if (!musicPlaying) return;
            const now = audioCtx.currentTime;
            melody.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const noteGain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * noteDuration);
                osc.connect(noteGain);
                noteGain.connect(musicGainNode);
                noteGain.gain.setValueAtTime(0.5, now + i * noteDuration);
                noteGain.gain.exponentialRampToValueAtTime(0.01, now + i * noteDuration + noteDuration * 0.9);
                osc.start(now + i * noteDuration);
                osc.stop(now + i * noteDuration + noteDuration);
            });
            musicTimeoutId = setTimeout(playLoop, loopDuration * 1000);
        }
        playLoop();
    } catch (e) { /* audio not supported */ }
}

function stopMusic() {
    musicPlaying = false;
    document.getElementById('music-toggle').textContent = '🔇';
    if (musicTimeoutId) {
        clearTimeout(musicTimeoutId);
        musicTimeoutId = null;
    }
    if (musicGainNode) {
        try { musicGainNode.gain.setValueAtTime(0, audioCtx.currentTime); } catch (e) {}
    }
}

// ==================== GLOBALS ====================
const app = document.getElementById('app');
let totalStars = 0;
let currentScreen = 0;

const screenOrder = [
    'welcome',
    'popHearts',
    'memoryMatch',
    'catchCandy',
    'colorHeart',
    'papaLovesYou',
    'scratchCard',
    'blowKiss',
    'trophy',
    'danceParty'
];

// ==================== UTILITIES ====================
function updateStarCount(amount) {
    totalStars += amount;
    document.getElementById('star-count').textContent = totalStars;
    const counter = document.getElementById('star-counter');
    counter.classList.add('bounce');
    setTimeout(() => counter.classList.remove('bounce'), 400);
}

function createConfetti(container, count) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#ff9ff3', '#54a0ff', '#ff1493', '#ffd700'];
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
        confetti.style.width = (6 + Math.random() * 8) + 'px';
        confetti.style.height = (6 + Math.random() * 8) + 'px';
        container.appendChild(confetti);
    }
}

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 600);
}

function nextScreen() {
    currentScreen++;
    if (currentScreen < screenOrder.length) {
        showScreen(screenOrder[currentScreen]);
    }
}

function showScreen(screenName) {
    app.innerHTML = '';
    switch (screenName) {
        case 'welcome': showWelcome(); break;
        case 'popHearts': showPopHearts(); break;
        case 'memoryMatch': showMemoryMatch(); break;
        case 'catchCandy': showCatchCandy(); break;
        case 'colorHeart': showColorHeart(); break;
        case 'papaLovesYou': showPapaLovesYou(); break;
        case 'scratchCard': showScratchCard(); break;
        case 'blowKiss': showBlowKiss(); break;
        case 'trophy': showTrophy(); break;
        case 'danceParty': showDanceParty(); break;
    }
}

// ==================== MASCOT ====================
function createMascot(message, size) {
    const mascotDiv = document.createElement('div');
    mascotDiv.className = 'mascot' + (size === 'small' ? ' small' : '');
    mascotDiv.innerHTML = `
        <div class="mascot-body">
            <div class="mascot-face">
                <div class="mascot-eye left"></div>
                <div class="mascot-eye right"></div>
            </div>
            <div class="mascot-mouth"></div>
            <div class="mascot-number">1</div>
            <div class="mascot-arm left">👋</div>
            <div class="mascot-arm right">👋</div>
        </div>
        <div class="speech-bubble">${message}</div>
    `;
    return mascotDiv;
}

// ==================== 1. WELCOME SCREEN ====================
function showWelcome() {
    const container = document.createElement('div');
    container.className = 'welcome-screen';

    const nameDiv = document.createElement('div');
    nameDiv.className = 'sparkly-name';
    'KABIR'.split('').forEach((letter, i) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.animationDelay = (i * 0.2) + 's';
        span.className = 'sparkle-letter';
        nameDiv.appendChild(span);
    });

    const title = document.createElement('h1');
    title.className = 'welcome-title';
    title.textContent = "💖 Happy Valentine's Day! 💖";

    const mascot = createMascot("Hi Kabir! I'm your buddy! Let's have fun together! 🎉");

    const subtitle = document.createElement('p');
    subtitle.className = 'welcome-subtitle';
    subtitle.textContent = 'Papa made this just for you! ❤️';

    const startBtn = document.createElement('button');
    startBtn.className = 'big-btn';
    startBtn.textContent = "Let's Play! 🎮";
    startBtn.addEventListener('click', () => {
        playSound('click');
        nextScreen();
    });

    container.appendChild(nameDiv);
    container.appendChild(title);
    container.appendChild(mascot);
    container.appendChild(subtitle);
    container.appendChild(startBtn);

    // Floating hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.animationDuration = (3 + Math.random() * 4) + 's';
        heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        container.appendChild(heart);
    }

    app.appendChild(container);
}

// ==================== 2. POP THE HEARTS ====================
function showPopHearts() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Pop the hearts before they fly away! 💖", 'small'));

    const title = document.createElement('h2');
    title.textContent = '🎈 Pop the Hearts! 🎈';
    container.appendChild(title);

    const info = document.createElement('div');
    info.className = 'game-info';
    info.innerHTML = '<span id="pop-score">Score: 0</span> &nbsp;|&nbsp; <span id="pop-timer">Time: 20s</span>';
    container.appendChild(info);

    const gameArea = document.createElement('div');
    gameArea.className = 'pop-game-area';
    container.appendChild(gameArea);

    const startBtn = document.createElement('button');
    startBtn.className = 'big-btn';
    startBtn.textContent = 'Start! 🎈';
    container.appendChild(startBtn);

    app.appendChild(container);

    let popScore = 0;
    let popTimer = 20;
    let gameActive = false;

    startBtn.addEventListener('click', () => {
        playSound('click');
        startBtn.style.display = 'none';
        gameActive = true;

        const heartInterval = setInterval(() => {
            if (!gameActive) return;
            const heart = document.createElement('div');
            heart.className = 'pop-heart';
            heart.textContent = ['❤️', '💖', '💗', '💕'][Math.floor(Math.random() * 4)];
            heart.style.left = (10 + Math.random() * 80) + '%';
            heart.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
            const duration = 2 + Math.random() * 2;
            heart.style.animationDuration = duration + 's';

            heart.addEventListener('click', (e) => {
                if (!gameActive) return;
                playSound('pop');
                popScore++;
                document.getElementById('pop-score').textContent = 'Score: ' + popScore;
                createSparkle(e.clientX, e.clientY);
                heart.classList.add('popped');
                setTimeout(() => heart.remove(), 300);
            });

            gameArea.appendChild(heart);
            setTimeout(() => { if (heart.parentNode) heart.remove(); }, duration * 1000);
        }, 600);

        const timerInterval = setInterval(() => {
            popTimer--;
            document.getElementById('pop-timer').textContent = 'Time: ' + popTimer + 's';
            if (popTimer <= 0) {
                gameActive = false;
                clearInterval(heartInterval);
                clearInterval(timerInterval);

                // End game
                gameArea.innerHTML = '';
                const starsEarned = Math.min(5, Math.max(1, Math.ceil(popScore / 3)));
                updateStarCount(starsEarned);
                playSound('success');

                const result = document.createElement('div');
                result.className = 'game-result';
                result.innerHTML = '<h3>🎉 Amazing Kabir! 🎉</h3>' +
                    '<p>You popped ' + popScore + ' hearts!</p>' +
                    '<p>⭐ You earned ' + starsEarned + ' stars! ⭐</p>';

                const nextBtn = document.createElement('button');
                nextBtn.className = 'big-btn';
                nextBtn.textContent = 'Next Game! ➡️';
                nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                result.appendChild(nextBtn);
                gameArea.appendChild(result);
            }
        }, 1000);
    });
}

// ==================== 3. MEMORY MATCH ====================
function showMemoryMatch() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Match the pairs! Can you find them all? 🧠", 'small'));

    const title = document.createElement('h2');
    title.textContent = '🃏 Memory Match! 🃏';
    container.appendChild(title);

    const info = document.createElement('div');
    info.className = 'game-info';
    info.innerHTML = '<span id="match-moves">Moves: 0</span> &nbsp;|&nbsp; <span id="match-pairs">Pairs: 0/6</span>';
    container.appendChild(info);

    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    container.appendChild(grid);

    app.appendChild(container);

    const emojis = ['🧸', '🌹', '🍫', '🦋', '⭐', '🎁'];
    const cards = [...emojis, ...emojis];
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let canFlip = true;

    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;

        const front = document.createElement('div');
        front.className = 'card-front';
        front.textContent = '❤️';

        const back = document.createElement('div');
        back.className = 'card-back';
        back.textContent = emoji;

        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener('click', () => {
            if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;
            playSound('click');
            card.classList.add('flipped');
            flippedCards.push(card);

            if (flippedCards.length === 2) {
                moves++;
                document.getElementById('match-moves').textContent = 'Moves: ' + moves;
                canFlip = false;

                if (flippedCards[0].dataset.emoji === flippedCards[1].dataset.emoji) {
                    playSound('match');
                    flippedCards[0].classList.add('matched');
                    flippedCards[1].classList.add('matched');
                    matchedPairs++;
                    document.getElementById('match-pairs').textContent = 'Pairs: ' + matchedPairs + '/6';
                    flippedCards = [];
                    canFlip = true;

                    if (matchedPairs === 6) {
                        setTimeout(() => {
                            const starsEarned = moves <= 10 ? 5 : moves <= 15 ? 4 : moves <= 20 ? 3 : 2;
                            updateStarCount(starsEarned);
                            playSound('success');
                            grid.innerHTML = '';
                            const result = document.createElement('div');
                            result.className = 'game-result';
                            result.innerHTML = '<h3>🎉 You did it Kabir! 🎉</h3>' +
                                '<p>All pairs found in ' + moves + ' moves!</p>' +
                                '<p>⭐ You earned ' + starsEarned + ' stars! ⭐</p>';
                            const nextBtn = document.createElement('button');
                            nextBtn.className = 'big-btn';
                            nextBtn.textContent = 'Next Game! ➡️';
                            nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                            result.appendChild(nextBtn);
                            grid.appendChild(result);
                        }, 600);
                    }
                } else {
                    setTimeout(() => {
                        flippedCards[0].classList.remove('flipped');
                        flippedCards[1].classList.remove('flipped');
                        flippedCards = [];
                        canFlip = true;
                    }, 800);
                }
            }
        });

        grid.appendChild(card);
    });
}

// ==================== 4. CATCH THE CANDY ====================
function showCatchCandy() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Catch the yummy candies! 🍬", 'small'));

    const title = document.createElement('h2');
    title.textContent = '🍬 Catch the Candy! 🍬';
    container.appendChild(title);

    const info = document.createElement('div');
    info.className = 'game-info';
    info.innerHTML = '<span id="candy-score">Caught: 0</span> &nbsp;|&nbsp; <span id="candy-timer">Time: 25s</span>';
    container.appendChild(info);

    const gameArea = document.createElement('div');
    gameArea.className = 'candy-game-area';
    container.appendChild(gameArea);

    const basket = document.createElement('div');
    basket.className = 'basket';
    basket.textContent = '🧺';
    gameArea.appendChild(basket);

    const startBtn = document.createElement('button');
    startBtn.className = 'big-btn';
    startBtn.textContent = 'Start! 🍬';
    container.appendChild(startBtn);

    app.appendChild(container);

    let candyScore = 0;
    let candyTimer = 25;
    let gameActive = false;

    function moveBasket(e) {
        if (!gameActive) return;
        const rect = gameArea.getBoundingClientRect();
        let clientX = e.touches ? e.touches[0].clientX : e.clientX;
        let pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(5, Math.min(95, pct));
        basket.style.left = pct + '%';
    }

    gameArea.addEventListener('mousemove', moveBasket);
    gameArea.addEventListener('touchmove', (e) => { e.preventDefault(); moveBasket(e); }, { passive: false });

    startBtn.addEventListener('click', () => {
        playSound('click');
        startBtn.style.display = 'none';
        gameActive = true;

        const candyEmojis = ['🍬', '🍭', '🍫', '🍪', '🧁', '🍩'];

        const candyInterval = setInterval(() => {
            if (!gameActive) return;
            const candy = document.createElement('div');
            candy.className = 'falling-candy';
            candy.textContent = candyEmojis[Math.floor(Math.random() * candyEmojis.length)];
            candy.style.left = (5 + Math.random() * 90) + '%';
            const fallDuration = 2 + Math.random() * 1.5;
            candy.style.animationDuration = fallDuration + 's';
            gameArea.appendChild(candy);

            const checkCatch = setInterval(() => {
                if (!candy.parentNode || !gameActive) { clearInterval(checkCatch); return; }
                const cr = candy.getBoundingClientRect();
                const br = basket.getBoundingClientRect();
                if (cr.bottom >= br.top && cr.left < br.right && cr.right > br.left && cr.top < br.bottom) {
                    playSound('catch');
                    candyScore++;
                    document.getElementById('candy-score').textContent = 'Caught: ' + candyScore;
                    candy.classList.add('caught');
                    setTimeout(() => candy.remove(), 200);
                    clearInterval(checkCatch);
                }
            }, 50);

            setTimeout(() => { if (candy.parentNode) candy.remove(); clearInterval(checkCatch); }, fallDuration * 1000);
        }, 700);

        const timerInterval = setInterval(() => {
            candyTimer--;
            document.getElementById('candy-timer').textContent = 'Time: ' + candyTimer + 's';
            if (candyTimer <= 0) {
                gameActive = false;
                clearInterval(candyInterval);
                clearInterval(timerInterval);

                gameArea.innerHTML = '';
                const starsEarned = Math.min(5, Math.max(1, Math.ceil(candyScore / 3)));
                updateStarCount(starsEarned);
                playSound('success');

                const result = document.createElement('div');
                result.className = 'game-result';
                result.innerHTML = '<h3>🎉 Yummy Kabir! 🎉</h3>' +
                    '<p>You caught ' + candyScore + ' candies!</p>' +
                    '<p>⭐ You earned ' + starsEarned + ' stars! ⭐</p>';
                const nextBtn = document.createElement('button');
                nextBtn.className = 'big-btn';
                nextBtn.textContent = 'Next! ➡️';
                nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                result.appendChild(nextBtn);
                gameArea.appendChild(result);
            }
        }, 1000);
    });
}

// ==================== 5. COLOR THE HEART ====================
function showColorHeart() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Color the heart for Papa! 🎨", 'small'));

    const title = document.createElement('h2');
    title.textContent = '🎨 Color the Heart! 🎨';
    container.appendChild(title);

    const palette = document.createElement('div');
    palette.className = 'color-palette';
    const colors = ['#ff0000', '#ff69b4', '#ff1493', '#8b00ff', '#4169e1', '#00bfff', '#ffd700', '#ff6347', '#32cd32', '#ff8c00'];
    let selectedColor = colors[0];

    colors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color;
        if (color === selectedColor) swatch.classList.add('selected');
        swatch.addEventListener('click', () => {
            playSound('click');
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
            swatch.classList.add('selected');
            selectedColor = color;
        });
        palette.appendChild(swatch);
    });
    container.appendChild(palette);

    const heartContainer = document.createElement('div');
    heartContainer.className = 'heart-canvas';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.setAttribute('width', '280');
    svg.setAttribute('height', '280');

    const sections = [
        { d: 'M100,180 Q60,140 30,120 Q0,100 10,70 Q15,50 35,45 Q55,40 70,55 Q85,65 100,85 Z', fill: '#ffcccc' },
        { d: 'M100,180 Q140,140 170,120 Q200,100 190,70 Q185,50 165,45 Q145,40 130,55 Q115,65 100,85 Z', fill: '#ffcccc' },
        { d: 'M100,85 Q85,65 70,55 Q55,40 35,45 Q15,50 10,70 Q5,90 30,100 Q55,110 100,130 Z', fill: '#ffdddd' },
        { d: 'M100,85 Q115,65 130,55 Q145,40 165,45 Q185,50 190,70 Q195,90 170,100 Q145,110 100,130 Z', fill: '#ffdddd' },
        { d: 'M100,130 Q55,110 30,100 Q5,90 30,120 Q60,140 100,180 Z', fill: '#ffeeee' },
        { d: 'M100,130 Q145,110 170,100 Q195,90 170,120 Q140,140 100,180 Z', fill: '#ffeeee' }
    ];

    sections.forEach(section => {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', section.d);
        path.setAttribute('fill', section.fill);
        path.setAttribute('stroke', '#ff69b4');
        path.setAttribute('stroke-width', '2');
        path.style.cursor = 'pointer';
        path.addEventListener('click', () => {
            playSound('sparkle');
            path.setAttribute('fill', selectedColor);
        });
        svg.appendChild(path);
    });

    heartContainer.appendChild(svg);
    container.appendChild(heartContainer);

    const doneBtn = document.createElement('button');
    doneBtn.className = 'big-btn';
    doneBtn.textContent = "I'm done! 🎨";
    doneBtn.addEventListener('click', () => {
        playSound('success');
        updateStarCount(3);
        container.innerHTML = '';

        const result = document.createElement('div');
        result.className = 'game-result';
        result.innerHTML = '<h3>🎉 Beautiful Kabir! 🎉</h3>' +
            '<p>Papa loves your heart! ❤️</p>' +
            '<p>⭐ You earned 3 stars! ⭐</p>';
        const nextBtn = document.createElement('button');
        nextBtn.className = 'big-btn';
        nextBtn.textContent = 'Next! ➡️';
        nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
        result.appendChild(nextBtn);
        container.appendChild(result);
    });
    container.appendChild(doneBtn);

    app.appendChild(container);
}

// ==================== 6. PAPA LOVES YOU BECAUSE ====================
function showPapaLovesYou() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Papa has something special to say! 💕", 'small'));

    const title = document.createElement('h2');
    title.textContent = '💝 Papa Loves Kabir Because... 💝';
    container.appendChild(title);

    const reasonsContainer = document.createElement('div');
    reasonsContainer.className = 'reasons-container';
    container.appendChild(reasonsContainer);

    app.appendChild(container);

    const reasons = [
        { emoji: '💪', text: 'You are so brave' },
        { emoji: '🧁', text: 'You are cutiepie' },
        { emoji: '🤗', text: 'You have best hugs' },
        { emoji: '❤️', text: 'You love papa more' },
        { emoji: '😈', text: 'You are naughty' }
    ];

    let idx = 0;

    function showNextReason() {
        if (idx >= reasons.length) {
            playSound('success');
            updateStarCount(5);

            const finalMsg = document.createElement('div');
            finalMsg.className = 'reason-item final-reason';
            finalMsg.innerHTML = '<span class="reason-emoji">💖</span>' +
                '<span class="reason-text">Papa loves you SO MUCH, Kabir!</span>';
            reasonsContainer.appendChild(finalMsg);

            setTimeout(() => {
                const nextBtn = document.createElement('button');
                nextBtn.className = 'big-btn';
                nextBtn.textContent = 'Next! ➡️';
                nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                container.appendChild(nextBtn);
            }, 1000);
            return;
        }

        const reason = reasons[idx];
        const item = document.createElement('div');
        item.className = 'reason-item';
        item.innerHTML = '<span class="reason-emoji">' + reason.emoji + '</span>' +
            '<span class="reason-text">' + reason.text + '</span>';
        reasonsContainer.appendChild(item);
        playSound('sparkle');
        idx++;
        setTimeout(showNextReason, 1500);
    }

    setTimeout(showNextReason, 1000);
}

// ==================== 7. SCRATCH CARD ====================
function showScratchCard() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Scratch to reveal a secret message! 🤫", 'small'));

    const title = document.createElement('h2');
    title.textContent = '🎫 Scratch Card! 🎫';
    container.appendChild(title);

    const cardContainer = document.createElement('div');
    cardContainer.className = 'scratch-card-container';

    const hiddenMessage = document.createElement('div');
    hiddenMessage.className = 'hidden-message';
    hiddenMessage.innerHTML = '<p class="scratch-reveal">💖</p>' +
        '<p class="scratch-reveal-text">Kabir loves<br>Papa the most!</p>' +
        '<p class="scratch-reveal">💖</p>';
    cardContainer.appendChild(hiddenMessage);

    const canvas = document.createElement('canvas');
    canvas.className = 'scratch-canvas';
    canvas.width = 300;
    canvas.height = 200;
    cardContainer.appendChild(canvas);

    const hint = document.createElement('p');
    hint.className = 'scratch-hint';
    hint.textContent = '👆 Scratch with your finger or mouse!';

    container.appendChild(cardContainer);
    container.appendChild(hint);
    app.appendChild(container);

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff69b4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px Fredoka One, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch Here! ✨', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '18px sans-serif';
    ctx.fillText('👆👆👆', canvas.width / 2, canvas.height / 2 + 20);

    let isScratching = false;
    let revealed = false;

    function scratch(x, y) {
        if (revealed) return;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let transparent = 0;
        for (let i = 3; i < imageData.data.length; i += 4) {
            if (imageData.data[i] === 0) transparent++;
        }
        const percentScratched = (transparent / (canvas.width * canvas.height)) * 100;

        if (percentScratched > 45) {
            revealed = true;
            canvas.style.display = 'none';
            hint.textContent = '';
            playSound('success');
            updateStarCount(3);

            setTimeout(() => {
                const nextBtn = document.createElement('button');
                nextBtn.className = 'big-btn';
                nextBtn.textContent = 'Next! ➡️';
                nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                container.appendChild(nextBtn);
            }, 1000);
        }
    }

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        let cx = e.touches ? e.touches[0].clientX : e.clientX;
        let cy = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: (cx - rect.left) * (canvas.width / rect.width),
            y: (cy - rect.top) * (canvas.height / rect.height)
        };
    }

    canvas.addEventListener('mousedown', (e) => { isScratching = true; const p = getPos(e); scratch(p.x, p.y); });
    canvas.addEventListener('mousemove', (e) => { if (isScratching) { const p = getPos(e); scratch(p.x, p.y); } });
    canvas.addEventListener('mouseup', () => isScratching = false);
    canvas.addEventListener('mouseleave', () => isScratching = false);
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); isScratching = true; const p = getPos(e); scratch(p.x, p.y); }, { passive: false });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); if (isScratching) { const p = getPos(e); scratch(p.x, p.y); } }, { passive: false });
    canvas.addEventListener('touchend', () => isScratching = false);
}

// ==================== 8. BLOW A KISS ====================
function showBlowKiss() {
    const container = document.createElement('div');
    container.className = 'game-screen';

    container.appendChild(createMascot("Send Papa some kisses! 😘", 'small'));

    const title = document.createElement('h2');
    title.textContent = '😘 Blow Kisses to Papa! 😘';
    container.appendChild(title);

    const counter = document.createElement('p');
    counter.className = 'kiss-counter';
    counter.textContent = 'Kisses sent: 0';
    container.appendChild(counter);

    const kissArea = document.createElement('div');
    kissArea.className = 'kiss-area';
    container.appendChild(kissArea);

    const kissBtn = document.createElement('button');
    kissBtn.className = 'kiss-btn';
    kissBtn.textContent = '😘 Blow a Kiss!';
    container.appendChild(kissBtn);

    app.appendChild(container);

    let kissCount = 0;
    let done = false;

    kissBtn.addEventListener('click', () => {
        if (done) return;
        playSound('kiss');
        kissCount++;
        counter.textContent = 'Kisses sent: ' + kissCount;

        const kiss = document.createElement('div');
        kiss.className = 'flying-kiss';
        kiss.textContent = ['💋', '😘', '💕', '💖'][Math.floor(Math.random() * 4)];
        kiss.style.left = (20 + Math.random() * 60) + '%';
        kiss.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
        kiss.style.animationDuration = (1 + Math.random() * 1.5) + 's';
        kissArea.appendChild(kiss);
        setTimeout(() => kiss.remove(), 2500);

        if (kissCount >= 10 && !done) {
            done = true;
            playSound('success');
            updateStarCount(3);
            kissBtn.style.display = 'none';
            counter.innerHTML = '<strong>💖 Papa got all your kisses! 💖</strong>';

            setTimeout(() => {
                const nextBtn = document.createElement('button');
                nextBtn.className = 'big-btn';
                nextBtn.textContent = 'Next! ➡️';
                nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
                container.appendChild(nextBtn);
            }, 1500);
        }
    });
}

// ==================== 9. TROPHY ====================
function showTrophy() {
    const container = document.createElement('div');
    container.className = 'trophy-screen';

    createConfetti(container, 80);
    playSound('success');

    const trophy = document.createElement('div');
    trophy.className = 'trophy';
    trophy.textContent = '🏆';
    container.appendChild(trophy);

    const cert = document.createElement('div');
    cert.className = 'certificate';
    cert.innerHTML = '<div class="cert-border">' +
        '<h2>🌟 Certificate of Awesomeness 🌟</h2>' +
        '<p class="cert-text">This certifies that</p>' +
        '<h1 class="cert-name">KABIR OZA</h1>' +
        '<p class="cert-text">is officially the</p>' +
        '<h2 class="cert-title">🏆 World\'s Best Son 🏆</h2>' +
        '<p class="cert-stars">Total Stars Earned: ⭐ ' + totalStars + '</p>' +
        '<p class="cert-text">With all of Papa\'s love ❤️</p>' +
        '<p class="cert-date">Valentine\'s Day 2026</p>' +
        '</div>';
    container.appendChild(cert);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'big-btn';
    nextBtn.textContent = '🎉 Dance Party! 🎉';
    nextBtn.addEventListener('click', () => { playSound('click'); nextScreen(); });
    container.appendChild(nextBtn);

    app.appendChild(container);
}

// ==================== 10. DANCE PARTY ====================
function showDanceParty() {
    const container = document.createElement('div');
    container.className = 'dance-screen';

    createConfetti(container, 100);
    startMusic();

    const title = document.createElement('h1');
    title.className = 'dance-title';
    title.textContent = '🎉 DANCE PARTY! 🎉';
    container.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'dance-subtitle';
    subtitle.textContent = 'Papa loves you Kabir! ❤️';
    container.appendChild(subtitle);

    const dancers = document.createElement('div');
    dancers.className = 'dancers';
    ['🕺', '💃', '🧸', '🐰', '⭐', '🎵', '❤️', '🌟'].forEach((emoji, i) => {
        const dancer = document.createElement('div');
        dancer.className = 'dancer';
        dancer.textContent = emoji;
        dancer.style.animationDelay = (i * 0.2) + 's';
        dancers.appendChild(dancer);
    });
    container.appendChild(dancers);

    const loveMsg = document.createElement('div');
    loveMsg.className = 'final-love-msg';
    loveMsg.innerHTML = '<p>Papa loves you</p>' +
        '<p class="big-heart">❤️</p>' +
        '<p>Happy Valentine\'s Day!</p>' +
        '<p>⭐ ' + totalStars + ' Stars! ⭐</p>';
    container.appendChild(loveMsg);

    const restartBtn = document.createElement('button');
    restartBtn.className = 'big-btn';
    restartBtn.textContent = '🔄 Play Again!';
    restartBtn.addEventListener('click', () => {
        stopMusic();
        totalStars = 0;
        document.getElementById('star-count').textContent = '0';
        currentScreen = 0;
        showScreen('welcome');
    });
    container.appendChild(restartBtn);

    app.appendChild(container);
}

// ==================== MUSIC TOGGLE ====================
document.getElementById('music-toggle').addEventListener('click', () => {
    initAudio();
    if (musicPlaying) {
        stopMusic();
    } else {
        startMusic();
    }
});

// ==================== SPARKLE TRAIL ON MOUSE ====================
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.92) {
        createSparkle(e.clientX, e.clientY);
    }
});

// ==================== START ====================
showScreen('welcome');