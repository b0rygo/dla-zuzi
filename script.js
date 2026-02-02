// Tekst do wypisania
const welcomeText = "Hej Zuzia! Mam do Ciebie pytanko...";
let charIndex = 0;
let heartsClicked = 0;

// Efekt pisania litera po literze
function typeWriter() {
    const typingElement = document.getElementById('typing-text');
    const button = document.getElementById('btn-jakie');

    if (charIndex < welcomeText.length) {
        typingElement.textContent += welcomeText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 80);
    } else {
        // Pokaż przycisk po zakończeniu pisania
        setTimeout(() => {
            button.classList.remove('hidden');
            button.style.animation = 'fadeInUp 0.5s ease';
        }, 500);
    }
}

// Przejście do galerii
document.getElementById('btn-jakie').addEventListener('click', function() {
    showScreen('gallery');
});

// Funkcja pokazywania ekranów
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    setTimeout(() => {
        document.getElementById(screenId).classList.add('active');
    }, 300);
}

// Klikanie w serduszka
function clickHeart(photoNumber) {
    const photo = document.getElementById('photo' + photoNumber);

    // Sprawdź czy poprzednie są odblokowane
    if (photoNumber > 1) {
        const prevPhoto = document.getElementById('photo' + (photoNumber - 1));
        if (!prevPhoto.classList.contains('clicked')) {
            return; // Nie można kliknąć jeśli poprzednie nie jest odblokowane
        }
    }

    if (!photo.classList.contains('clicked')) {
        photo.classList.add('clicked');
        photo.classList.remove('locked');
        photo.classList.add('unlocked');
        heartsClicked++;

        // Odblokuj następne zdjęcie
        if (photoNumber < 3) {
            const nextPhoto = document.getElementById('photo' + (photoNumber + 1));
            setTimeout(() => {
                nextPhoto.classList.remove('locked');
            }, 400);
        }

        // Pokaż pytanie po kliknięciu wszystkich serduszek
        if (heartsClicked === 3) {
            setTimeout(() => {
                document.querySelector('.photos-container').style.display = 'none';
                document.querySelector('#gallery h2').style.display = 'none';
                document.getElementById('question-container').classList.remove('hidden');
                initRunawayButton();
            }, 800);
        }
    }
}

// Uciekający przycisk "NIE"
function initRunawayButton() {
    const btnNie = document.getElementById('btn-nie');
    const isMobile = window.innerWidth <= 768;

    // Pozycje dla telefonu (kilka ustalonych miejsc)
    const mobilePositions = [
        { x: 20, y: 'calc(50% - 100px)' },
        { x: 'calc(100% - 120px)', y: 'calc(50% + 50px)' },
        { x: 'calc(50% - 50px)', y: '20%' },
        { x: 20, y: 'calc(70%)' },
        { x: 'calc(100% - 120px)', y: '25%' }
    ];
    let mobileIndex = 0;

    btnNie.addEventListener('mouseover', runAway);
    btnNie.addEventListener('touchstart', function(e) {
        e.preventDefault();
        runAway();
    });

    function runAway() {
        if (isMobile) {
            // Na telefonie - przeskakuje do ustalonych pozycji (spokojniej)
            btnNie.style.position = 'fixed';
            btnNie.style.left = typeof mobilePositions[mobileIndex].x === 'number'
                ? mobilePositions[mobileIndex].x + 'px'
                : mobilePositions[mobileIndex].x;
            btnNie.style.top = mobilePositions[mobileIndex].y;
            btnNie.style.zIndex = '1000';
            btnNie.style.transition = 'all 0.3s ease';

            mobileIndex = (mobileIndex + 1) % mobilePositions.length;
        } else {
            // Na komputerze - losowa pozycja
            const btnRect = btnNie.getBoundingClientRect();
            const maxX = window.innerWidth - btnRect.width - 20;
            const maxY = window.innerHeight - btnRect.height - 20;

            let newX = Math.random() * maxX;
            let newY = Math.random() * maxY;

            // Upewnij się, że nie jest za blisko przycisku TAK
            const btnTak = document.getElementById('btn-tak');
            const takRect = btnTak.getBoundingClientRect();

            // Jeśli za blisko TAK, przesuń dalej
            let attempts = 0;
            while (Math.abs(newX - takRect.left) < 150 && Math.abs(newY - takRect.top) < 100 && attempts < 10) {
                newX = Math.random() * maxX;
                newY = Math.random() * maxY;
                attempts++;
            }

            btnNie.style.position = 'fixed';
            btnNie.style.left = newX + 'px';
            btnNie.style.top = newY + 'px';
            btnNie.style.zIndex = '1000';
            btnNie.style.transition = 'all 0.15s ease';
        }
    }
}

// Kliknięcie TAK
function sayYes() {
    showScreen('finale');
    createConfetti();
}

// Konfetti na finale
function createConfetti() {
    const colors = ['#ff6b9d', '#e75480', '#ff69b4', '#ffb6c1', '#ffc0cb'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: fall ${2 + Math.random() * 3}s linear forwards;
                z-index: 1000;
            `;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 50);
    }

    // Dodaj animację spadania
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Start
window.onload = function() {
    setTimeout(typeWriter, 500);
};
