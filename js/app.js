/**
 * Main application – wires up UI controls, array generation, and sorting.
 */
(() => {
    // ── DOM references ──
    const container   = document.getElementById('array-container');
    const btnNewArray = document.getElementById('btn-new-array');
    const sizeSlider  = document.getElementById('array-size');
    const speedSlider = document.getElementById('speed');
    const sizeLabel   = document.getElementById('size-value');
    const speedLabel  = document.getElementById('speed-value');
    const algoButtons = document.querySelectorAll('.algo-btn');

    let array = [];

    // ── Initialisation ──
    generateArray();

    // ── Event listeners ──
    btnNewArray.addEventListener('click', () => {
        if (Animator.isRunning()) return;
        generateArray();
    });

    sizeSlider.addEventListener('input', () => {
        sizeLabel.textContent = sizeSlider.value;
        if (!Animator.isRunning()) generateArray();
    });

    speedSlider.addEventListener('input', () => {
        speedLabel.textContent = speedSlider.value;
    });

    algoButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (Animator.isRunning()) return;
            runAlgorithm(btn.dataset.algo);
        });
    });

    // ── Generate random array & render ──
    function generateArray() {
        const size = parseInt(sizeSlider.value, 10);
        array = [];
        for (let i = 0; i < size; i++) {
            // values between 5 and 100 (used as % height)
            array.push(randomInt(5, 100));
        }
        renderBars();
    }

    function renderBars() {
        container.innerHTML = '';
        const barWidth = Math.max(2, Math.floor((container.clientWidth - array.length) / array.length));
        array.forEach(val => {
            const bar = document.createElement('div');
            bar.classList.add('array-bar');
            bar.style.height = `${val}%`;
            bar.style.width  = `${barWidth}px`;
            bar.dataset.value = val;
            container.appendChild(bar);
        });
    }

    // ── Run a selected algorithm ──
    function runAlgorithm(name) {
        const algoMap = {
            mergeSort:     SortingAlgorithms.mergeSort,
            quickSort:     SortingAlgorithms.quickSort,
            heapSort:      SortingAlgorithms.heapSort,
            bubbleSort:    SortingAlgorithms.bubbleSort,
            insertionSort: SortingAlgorithms.insertionSort,
            selectionSort: SortingAlgorithms.selectionSort,
        };

        const algo = algoMap[name];
        if (!algo) return;

        // Reset bar colours before running
        const bars = container.querySelectorAll('.array-bar');
        bars.forEach(b => b.style.backgroundColor = Animator.COLORS.DEFAULT);

        // Get animation frames
        const frames = algo(array);

        // Disable controls while sorting
        setControlsDisabled(true);

        // Highlight active button
        algoButtons.forEach(b => b.classList.remove('active'));
        document.querySelector(`[data-algo="${name}"]`).classList.add('active');

        const speed = parseInt(speedSlider.value, 10);
        Animator.play(Array.from(bars), frames, speed, () => {
            setControlsDisabled(false);
            algoButtons.forEach(b => b.classList.remove('active'));
            // Sync internal array with final bar state
            const finalBars = container.querySelectorAll('.array-bar');
            array = Array.from(finalBars).map(b => parseInt(b.dataset.value, 10));
        });
    }

    // ── Enable / disable controls during animation ──
    function setControlsDisabled(disabled) {
        btnNewArray.disabled = disabled;
        sizeSlider.disabled  = disabled;
        algoButtons.forEach(b => b.disabled = disabled);
    }

    // ── Utility ──
    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Re-render when window resizes
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (!Animator.isRunning()) renderBars();
        }, 200);
    });
})();
