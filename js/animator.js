/**
 * Animator – plays back sorting animation frames on the DOM bars.
 */
const Animator = (() => {

    const COLORS = {
        DEFAULT:  '#61dafb',
        COMPARE:  '#e74c3c',
        SWAP:     '#f39c12',
        SORTED:   '#2ecc71',
    };

    let timeouts = [];
    let running  = false;

    /**
     * Play an array of animation frames on the bar elements.
     * @param {HTMLElement[]} bars   - The bar DOM elements
     * @param {object[]}      frames - Animation frames from sorting algorithms
     * @param {number}         speed - 1..100 (higher = faster)
     * @param {Function}      onDone - Callback after animation completes
     */
    function play(bars, frames, speed, onDone) {
        stop();                       // cancel any running animation
        running = true;

        const delay = getDelay(speed);

        frames.forEach((frame, i) => {
            const tid = setTimeout(() => {
                if (!running) return;
                processFrame(bars, frame);

                // last frame
                if (i === frames.length - 1) {
                    running = false;
                    if (onDone) onDone();
                }
            }, i * delay);
            timeouts.push(tid);
        });
    }

    function stop() {
        running = false;
        timeouts.forEach(clearTimeout);
        timeouts = [];
    }

    function isRunning() {
        return running;
    }

    // ── internal helpers ──

    function getDelay(speed) {
        // Maps speed 1..100  →  ~300ms .. 1ms
        return Math.max(1, Math.round(300 - (speed / 100) * 299));
    }

    function processFrame(bars, frame) {
        switch (frame.type) {
            case 'compare':
                resetColors(bars);
                bars[frame.indices[0]].style.backgroundColor = COLORS.COMPARE;
                bars[frame.indices[1]].style.backgroundColor = COLORS.COMPARE;
                break;

            case 'swap': {
                const [i, j] = frame.indices;
                bars[i].style.backgroundColor = COLORS.SWAP;
                bars[j].style.backgroundColor = COLORS.SWAP;
                // Swap heights
                const tmpH = bars[i].style.height;
                bars[i].style.height = bars[j].style.height;
                bars[j].style.height = tmpH;
                // Also swap stored data-value
                const tmpV = bars[i].dataset.value;
                bars[i].dataset.value = bars[j].dataset.value;
                bars[j].dataset.value = tmpV;
                break;
            }

            case 'overwrite':
                bars[frame.index].style.backgroundColor = COLORS.SWAP;
                bars[frame.index].style.height = `${frame.value}%`;
                bars[frame.index].dataset.value = frame.value;
                break;

            case 'sorted':
                bars[frame.index].style.backgroundColor = COLORS.SORTED;
                break;
        }
    }

    /** Reset non-sorted bars back to default color */
    function resetColors(bars) {
        for (const bar of bars) {
            if (bar.style.backgroundColor !== COLORS.SORTED &&
                bar.style.backgroundColor !== 'rgb(46, 204, 113)') {
                bar.style.backgroundColor = COLORS.DEFAULT;
            }
        }
    }

    return { play, stop, isRunning, COLORS };
})();
