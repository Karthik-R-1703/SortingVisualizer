/**
 * Sorting Algorithms
 * Each function returns an array of "animation frames":
 *   { type: 'compare', indices: [i, j] }
 *   { type: 'swap', indices: [i, j] }
 *   { type: 'overwrite', index: i, value: v }
 *   { type: 'sorted', index: i }
 */

const SortingAlgorithms = (() => {

    // ── Bubble Sort ──
    function bubbleSort(arr) {
        const a = arr.slice();
        const animations = [];
        const n = a.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                animations.push({ type: 'compare', indices: [j, j + 1] });
                if (a[j] > a[j + 1]) {
                    animations.push({ type: 'swap', indices: [j, j + 1] });
                    [a[j], a[j + 1]] = [a[j + 1], a[j]];
                }
            }
            animations.push({ type: 'sorted', index: n - i - 1 });
        }
        animations.push({ type: 'sorted', index: 0 });
        return animations;
    }

    // ── Insertion Sort ──
    function insertionSort(arr) {
        const a = arr.slice();
        const animations = [];
        const n = a.length;
        animations.push({ type: 'sorted', index: 0 });
        for (let i = 1; i < n; i++) {
            let key = a[i];
            let j = i - 1;
            animations.push({ type: 'compare', indices: [i, j >= 0 ? j : 0] });
            while (j >= 0 && a[j] > key) {
                animations.push({ type: 'compare', indices: [j, j + 1] });
                animations.push({ type: 'overwrite', index: j + 1, value: a[j] });
                a[j + 1] = a[j];
                j--;
            }
            animations.push({ type: 'overwrite', index: j + 1, value: key });
            a[j + 1] = key;
        }
        for (let i = 0; i < n; i++) {
            animations.push({ type: 'sorted', index: i });
        }
        return animations;
    }

    // ── Selection Sort ──
    function selectionSort(arr) {
        const a = arr.slice();
        const animations = [];
        const n = a.length;
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            for (let j = i + 1; j < n; j++) {
                animations.push({ type: 'compare', indices: [minIdx, j] });
                if (a[j] < a[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx !== i) {
                animations.push({ type: 'swap', indices: [i, minIdx] });
                [a[i], a[minIdx]] = [a[minIdx], a[i]];
            }
            animations.push({ type: 'sorted', index: i });
        }
        animations.push({ type: 'sorted', index: n - 1 });
        return animations;
    }

    // ── Merge Sort ──
    function mergeSort(arr) {
        const a = arr.slice();
        const animations = [];

        function mergeSortHelper(a, l, r) {
            if (l >= r) return;
            const m = Math.floor((l + r) / 2);
            mergeSortHelper(a, l, m);
            mergeSortHelper(a, m + 1, r);
            merge(a, l, m, r);
        }

        function merge(a, l, m, r) {
            const left = a.slice(l, m + 1);
            const right = a.slice(m + 1, r + 1);
            let i = 0, j = 0, k = l;

            while (i < left.length && j < right.length) {
                animations.push({ type: 'compare', indices: [l + i, m + 1 + j] });
                if (left[i] <= right[j]) {
                    animations.push({ type: 'overwrite', index: k, value: left[i] });
                    a[k] = left[i];
                    i++;
                } else {
                    animations.push({ type: 'overwrite', index: k, value: right[j] });
                    a[k] = right[j];
                    j++;
                }
                k++;
            }
            while (i < left.length) {
                animations.push({ type: 'overwrite', index: k, value: left[i] });
                a[k] = left[i];
                i++;
                k++;
            }
            while (j < right.length) {
                animations.push({ type: 'overwrite', index: k, value: right[j] });
                a[k] = right[j];
                j++;
                k++;
            }
        }

        mergeSortHelper(a, 0, a.length - 1);
        for (let i = 0; i < a.length; i++) {
            animations.push({ type: 'sorted', index: i });
        }
        return animations;
    }

    // ── Quick Sort ──
    function quickSort(arr) {
        const a = arr.slice();
        const animations = [];

        function quickSortHelper(a, low, high) {
            if (low < high) {
                const pi = partition(a, low, high);
                animations.push({ type: 'sorted', index: pi });
                quickSortHelper(a, low, pi - 1);
                quickSortHelper(a, pi + 1, high);
            } else if (low === high) {
                animations.push({ type: 'sorted', index: low });
            }
        }

        function partition(a, low, high) {
            const pivot = a[high];
            let i = low - 1;
            for (let j = low; j < high; j++) {
                animations.push({ type: 'compare', indices: [j, high] });
                if (a[j] < pivot) {
                    i++;
                    animations.push({ type: 'swap', indices: [i, j] });
                    [a[i], a[j]] = [a[j], a[i]];
                }
            }
            animations.push({ type: 'swap', indices: [i + 1, high] });
            [a[i + 1], a[high]] = [a[high], a[i + 1]];
            return i + 1;
        }

        quickSortHelper(a, 0, a.length - 1);
        return animations;
    }

    // ── Heap Sort ──
    function heapSort(arr) {
        const a = arr.slice();
        const animations = [];
        const n = a.length;

        function heapify(a, n, i) {
            let largest = i;
            const left = 2 * i + 1;
            const right = 2 * i + 2;

            if (left < n) {
                animations.push({ type: 'compare', indices: [left, largest] });
                if (a[left] > a[largest]) largest = left;
            }
            if (right < n) {
                animations.push({ type: 'compare', indices: [right, largest] });
                if (a[right] > a[largest]) largest = right;
            }
            if (largest !== i) {
                animations.push({ type: 'swap', indices: [i, largest] });
                [a[i], a[largest]] = [a[largest], a[i]];
                heapify(a, n, largest);
            }
        }

        // Build max heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            heapify(a, n, i);
        }

        // Extract elements
        for (let i = n - 1; i > 0; i--) {
            animations.push({ type: 'swap', indices: [0, i] });
            [a[0], a[i]] = [a[i], a[0]];
            animations.push({ type: 'sorted', index: i });
            heapify(a, i, 0);
        }
        animations.push({ type: 'sorted', index: 0 });
        return animations;
    }

    return { bubbleSort, insertionSort, selectionSort, mergeSort, quickSort, heapSort };
})();
