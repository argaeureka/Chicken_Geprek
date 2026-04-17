const startScreen = document.getElementById('start-screen');
const prepScreen = document.getElementById('prep-screen');
const smashScreen = document.getElementById('smash-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const goSmashBtn = document.getElementById('go-smash-btn');
const restartBtn = document.getElementById('restart-btn');

const chiliOptions = document.querySelectorAll('.chili-option');
const smashChicken = document.getElementById('smash-chicken');
const progressBar = document.getElementById('smash-progress');
const hitSound = document.getElementById('hit-sound');

let gameData = {
    chiliLevel: 3,
    progress: 0,
    isSmashing: false
};

// --- Navigation ---
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

startBtn.addEventListener('click', () => {
    showScreen(prepScreen);
});

goSmashBtn.addEventListener('click', () => {
    gameData.progress = 0;
    progressBar.style.width = '0%';
    showScreen(smashScreen);
});

restartBtn.addEventListener('click', () => {
    showScreen(startScreen);
});

// --- Preparation ---
chiliOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        chiliOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        gameData.chiliLevel = parseInt(opt.dataset.level);
    });
});

// --- Smashing Logic ---
smashChicken.addEventListener('click', handleSmash);
smashChicken.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleSmash();
});

function handleSmash() {
    if (gameData.progress >= 100) return;

    // Visual feedback
    smashChicken.style.transform = 'scale(1.1) rotate(5deg)';
    setTimeout(() => {
        smashChicken.style.transform = 'scale(1) rotate(0deg)';
    }, 500);

    // Progress
    gameData.progress += 5;
    progressBar.style.width = `${gameData.progress}%`;

    // Audio
    hitSound.currentTime = 0;
    hitSound.play().catch(e => console.log("Audio play failed"));

    // Particles/Visual effect
    createParticle();

    // Check completion
    if (gameData.progress >= 100) {
        setTimeout(finishGame, 800);
    }
}

function createParticle() {
    const p = document.createElement('div');
    p.innerText = '💥';
    p.style.position = 'absolute';
    p.style.left = `${Math.random() * 80 + 10}%`;
    p.style.top = `${Math.random() * 80 + 10}%`;
    p.style.fontSize = '2rem';
    p.style.pointerEvents = 'none';
    p.style.zIndex = '10';
    p.style.animation = 'flyOut 0.5s forwards';
    document.getElementById('damage-particles').appendChild(p);
    
    setTimeout(() => p.remove(), 500);
}

// Add CSS for particles dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes flyOut {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-50px) scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(style);

function finishGame() {
    const finalMsg = document.getElementById('result-message');
    const intensity = gameData.chiliLevel > 5 ? "HUHAH! PEDESS BANGET!" : 
                       gameData.chiliLevel > 2 ? "Mantap, pas pedasnya!" : "Enak, gak pedas!";
    
    finalMsg.innerText = `Ayam Geprek KVC Parepare Level ${gameData.chiliLevel} Siap! \n ${intensity}`;
    
    // Scale the red indicator based on chili level
    const sambal = document.getElementById('sambal-layer');
    sambal.style.opacity = gameData.chiliLevel / 10;
    sambal.style.transform = `translate(-50%, -50%) scale(${0.5 + (gameData.chiliLevel / 10)})`;

    showScreen(resultScreen);
}
