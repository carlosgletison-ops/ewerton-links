/* ==========================================================================
   EWERTON DANTAS — INTRO ANIMATION & LIVE METRIC COUNTER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initIntroAnimation();
    initCounterAnimation();
});

function initIntroAnimation() {
    const introScreen = document.getElementById('intro-screen');
    if (!introScreen) return;

    // After circle expansion completes (1.4s), hide and remove preloader
    setTimeout(() => {
        introScreen.classList.add('done');
    }, 1400);

    setTimeout(() => {
        introScreen.style.display = 'none';
    }, 1800);
}

function initCounterAnimation() {
    const counterEl = document.getElementById('counter');
    if (!counterEl) return;

    // Trigger counter after elements start sliding up (1.5s delay)
    setTimeout(() => {
        const target = parseInt(counterEl.getAttribute('data-target') || '1000', 10);
        const duration = 2000; // 2.0 seconds
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease-out cubic calculation
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeOutProgress * target);

            counterEl.textContent = currentVal.toLocaleString('pt-BR');

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counterEl.textContent = target.toLocaleString('pt-BR');
            }
        }

        requestAnimationFrame(updateCounter);
    }, 1500);
}
