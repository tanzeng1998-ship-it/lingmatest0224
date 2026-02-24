class SortingVisualizerApp {
    constructor() {
        this.algorithms = new SortingAlgorithms();
        this.visualizer = new Visualizer('visualization');
        this.currentArray = [];
        this.arraySize = 20;
        
        this.initializeEventListeners();
        this.generateNewArray();
        this.updateAlgorithmDescription();
    }

    initializeEventListeners() {
        // 算法选择变化
        document.getElementById('algorithm').addEventListener('change', () => {
            this.updateAlgorithmDescription();
        });

        // 速度滑块
        const speedSlider = document.getElementById('speed');
        const speedValue = document.getElementById('speed-value');
        speedSlider.addEventListener('input', (e) => {
            const value = e.target.value;
            speedValue.textContent = value;
            this.visualizer.setSpeed(parseInt(value));
        });

        // 数组大小滑块
        const sizeSlider = document.getElementById('size');
        const sizeValue = document.getElementById('size-value');
        sizeSlider.addEventListener('input', (e) => {
            const value = e.target.value;
            sizeValue.textContent = value;
            this.arraySize = parseInt(value);
            this.generateNewArray();
        });

        // 生成新数组按钮
        document.getElementById('generate-btn').addEventListener('click', () => {
            this.generateNewArray();
        });

        // 开始排序按钮
        document.getElementById('sort-btn').addEventListener('click', () => {
            this.startSorting();
        });

        // 重置按钮
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.reset();
        });
    }

    generateNewArray() {
        this.currentArray = this.algorithms.generateRandomArray(this.arraySize);
        this.visualizer.setArray([...this.currentArray]);
        this.resetStats();
    }

    async startSorting() {
        const algorithm = document.getElementById('algorithm').value;
        const arrayCopy = [...this.currentArray];
        
        // 重置统计数据
        this.algorithms.resetStats();
        this.resetStats();
        
        // 根据选择的算法开始排序
        switch (algorithm) {
            case 'bubble':
                await this.visualizer.startSorting(() => 
                    this.algorithms.bubbleSort(arrayCopy, (action, indices) => 
                        this.visualizer.visualizeCallback(action, indices)
                    )
                );
                break;
            case 'quick':
                await this.visualizer.startSorting(() => 
                    this.algorithms.quickSort(arrayCopy, (action, indices) => 
                        this.visualizer.visualizeCallback(action, indices)
                    )
                );
                break;
            case 'merge':
                await this.visualizer.startSorting(() => 
                    this.algorithms.mergeSort(arrayCopy, (action, indices) => 
                        this.visualizer.visualizeCallback(action, indices)
                    )
                );
                break;
        }
        
        // 更新最终统计信息
        this.updateStats();
    }

    reset() {
        this.visualizer.reset();
        this.resetStats();
        this.visualizer.setArray([...this.currentArray]);
    }

    resetStats() {
        document.getElementById('comparisons').textContent = '0';
        document.getElementById('swaps').textContent = '0';
        document.getElementById('execution-time').textContent = '0ms';
    }

    updateStats() {
        const stats = this.algorithms.getStats();
        this.visualizer.updateStats(stats);
    }

    updateAlgorithmDescription() {
        const algorithm = document.getElementById('algorithm').value;
        const description = this.algorithms.getAlgorithmDescription(algorithm);
        this.visualizer.updateAlgorithmDescription(description);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.sortingApp = new SortingVisualizerApp();
});

// 添加键盘快捷键支持
document.addEventListener('keydown', (e) => {
    // 空格键开始/暂停排序
    if (e.code === 'Space') {
        e.preventDefault();
        if (!window.sortingApp.visualizer.isSorting) {
            window.sortingApp.startSorting();
        } else {
            window.sortingApp.visualizer.stopSorting();
        }
    }
    
    // R键重置
    if (e.key === 'r' || e.key === 'R') {
        window.sortingApp.reset();
    }
    
    // G键生成新数组
    if (e.key === 'g' || e.key === 'G') {
        window.sortingApp.generateNewArray();
    }
});