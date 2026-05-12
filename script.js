/* ========================================
   Projeto de Vida — Script
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Fade-in on Scroll (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach((el) => fadeObserver.observe(el));

    // --- Interactive Cards (toggle on click) ---
    const cards = document.querySelectorAll('.card');

    cards.forEach((card) => {
        card.addEventListener('click', () => {
            cards.forEach((c) => {
                if (c !== card) c.classList.remove('active');
            });
            card.classList.toggle('active');
        });
    });

    // --- Stepper Checklist ---
    const checkboxes = document.querySelectorAll('.step__checkbox');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const totalSteps = checkboxes.length;

    function updateProgress() {
        const completed = document.querySelectorAll('.step__checkbox:checked').length;
        const percent = (completed / totalSteps) * 100;

        progressFill.style.width = percent + '%';
        progressText.textContent = completed + ' de ' + totalSteps + ' etapas concluídas';

        checkboxes.forEach((cb) => {
            const step = cb.closest('.step');
            if (cb.checked) {
                step.classList.add('completed');
            } else {
                step.classList.remove('completed');
            }
        });
    }

    checkboxes.forEach((cb) => {
        cb.addEventListener('change', updateProgress);
    });

    // --- Dream Board ---
    const goalInput = document.getElementById('goalInput');
    const addGoalBtn = document.getElementById('addGoalBtn');
    const dreamBoard = document.getElementById('dreamBoard');
    const emptyMessage = document.getElementById('emptyMessage');
    let goalCount = 0;

    function loadGoals() {
        const saved = localStorage.getItem('projetoVida_goals');
        if (saved) {
            const goals = JSON.parse(saved);
            goals.forEach((text) => addDreamCard(text, false));
        }
    }

    function saveGoals() {
        const cards = dreamBoard.querySelectorAll('.dream-card__text');
        const goals = Array.from(cards).map((el) => el.textContent);
        localStorage.setItem('projetoVida_goals', JSON.stringify(goals));
    }

    function addDreamCard(text, shouldSave) {
        goalCount++;

        const card = document.createElement('div');
        card.classList.add('dream-card');

        const textEl = document.createElement('p');
        textEl.classList.add('dream-card__text');
        textEl.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('dream-card__delete');
        deleteBtn.innerHTML = '&times;';
        deleteBtn.title = 'Remover';
        deleteBtn.addEventListener('click', () => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.remove();
                goalCount--;
                updateNumbers();
                toggleEmptyMessage();
                saveGoals();
            }, 300);
        });

        const numberEl = document.createElement('span');
        numberEl.classList.add('dream-card__number');
        numberEl.textContent = '#' + goalCount;

        card.appendChild(textEl);
        card.appendChild(deleteBtn);
        card.appendChild(numberEl);
        dreamBoard.appendChild(card);

        toggleEmptyMessage();

        if (shouldSave) {
            saveGoals();
        }
    }

    function updateNumbers() {
        const numberEls = dreamBoard.querySelectorAll('.dream-card__number');
        numberEls.forEach((el, i) => {
            el.textContent = '#' + (i + 1);
        });
        goalCount = numberEls.length;
    }

    function toggleEmptyMessage() {
        const hasCards = dreamBoard.querySelectorAll('.dream-card').length > 0;
        emptyMessage.classList.toggle('hidden', hasCards);
    }

    function handleAddGoal() {
        const text = goalInput.value.trim();
        if (!text) {
            goalInput.classList.add('shake');
            setTimeout(() => goalInput.classList.remove('shake'), 500);
            goalInput.focus();
            return;
        }

        addDreamCard(text, true);
        goalInput.value = '';
        goalInput.focus();
    }

    addGoalBtn.addEventListener('click', handleAddGoal);

    goalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleAddGoal();
        }
    });

    // --- Load Stepper State ---
    function loadStepperState() {
        const saved = localStorage.getItem('projetoVida_stepper');
        if (saved) {
            const states = JSON.parse(saved);
            checkboxes.forEach((cb, i) => {
                cb.checked = states[i] || false;
            });
            updateProgress();
        }
    }

    function saveStepperState() {
        const states = Array.from(checkboxes).map((cb) => cb.checked);
        localStorage.setItem('projetoVida_stepper', JSON.stringify(states));
    }

    checkboxes.forEach((cb) => {
        cb.addEventListener('change', () => {
            updateProgress();
            saveStepperState();
        });
    });

    // Initialize
    loadGoals();
    loadStepperState();
    toggleEmptyMessage();
});
