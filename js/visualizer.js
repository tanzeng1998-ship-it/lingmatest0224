class Visualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.array = [];
        this.bars = [];
        this.isSorting = false;
        this.speed = 50;
        this.animationSpeed = 1000 - (this.speed * 9); // 转换为毫秒延迟
    }

    // 设置数组
    setArray(array) {
        this.array = array;
        this.render();
    }

    // 渲染柱状图
    render() {
        this.container.innerHTML = '';
        this.bars = [];
        
        const maxValue = Math.max(...this.array);
        const containerWidth = this.container.offsetWidth;
        const barWidth = Math.max(2, (containerWidth - (this.array.length - 1) * 2) / this.array.length);
        
        this.array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${(value / maxValue) * 280}px`;
            bar.style.width = `${barWidth}px`;
            bar.dataset.index = index;
            bar.dataset.value = value;
            
            // 在柱子顶部显示数值
            const valueLabel = document.createElement('span');
            valueLabel.textContent = value;
            valueLabel.style.position = 'absolute';
            valueLabel.style.top = '-25px';
            valueLabel.style.left = '50%';
            valueLabel.style.transform = 'translateX(-50%)';
            valueLabel.style.fontSize = '10px';
            valueLabel.style.color = '#333';
            valueLabel.style.fontWeight = 'bold';
            
            bar.appendChild(valueLabel);
            this.container.appendChild(bar);
            this.bars.push(bar);
        });
    }

    // 更新动画速度
    setSpeed(speed) {
        this.speed = speed;
        this.animationSpeed = 1000 - (speed * 9);
    }

    // 可视化回调函数
    async visualizeCallback(action, indices) {
        if (!this.isSorting) return;
        
        switch (action) {
            case 'comparing':
                this.highlightBars(indices, 'comparing');
                break;
            case 'swapping':
                this.highlightBars(indices, 'swapping');
                break;
            case 'swapped':
                // 更新柱子高度和数值显示
                indices.forEach(index => {
                    const newValue = this.array[index];
                    this.bars[index].style.height = `${(newValue / Math.max(...this.array)) * 280}px`;
                    this.bars[index].dataset.value = newValue;
                    this.bars[index].querySelector('span').textContent = newValue;
                });
                break;
            case 'sorted':
                this.highlightBars(indices, 'sorted');
                break;
            case 'pivot':
                this.highlightBars(indices, 'pivot');
                break;
            case 'merging':
                this.highlightBars(indices, 'merging');
                break;
            case 'merged':
                // 更新单个柱子
                const index = indices[0];
                if (index < this.bars.length) {
                    const newValue = this.array[index];
                    this.bars[index].style.height = `${(newValue / Math.max(...this.array)) * 280}px`;
                    this.bars[index].dataset.value = newValue;
                    this.bars[index].querySelector('span').textContent = newValue;
                }
                break;
            case 'normal':
                this.clearHighlights(indices);
                break;
        }
        
        // 等待动画完成
        await this.sleep(this.animationSpeed);
    }

    // 高亮指定索引的柱子
    highlightBars(indices, className) {
        indices.forEach(index => {
            if (index >= 0 && index < this.bars.length) {
                // 移除其他状态类
                this.bars[index].className = 'bar';
                // 添加新的状态类
                this.bars[index].classList.add(className);
            }
        });
    }

    // 清除高亮
    clearHighlights(indices) {
        indices.forEach(index => {
            if (index >= 0 && index < this.bars.length) {
                this.bars[index].className = 'bar';
            }
        });
    }

    // 睡眠函数
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // 开始排序
    async startSorting(sortFunction) {
        this.isSorting = true;
        document.getElementById('sort-btn').disabled = true;
        document.getElementById('generate-btn').disabled = true;
        
        try {
            await sortFunction();
        } catch (error) {
            console.error('排序过程中出错:', error);
        } finally {
            this.isSorting = false;
            document.getElementById('sort-btn').disabled = false;
            document.getElementById('generate-btn').disabled = false;
        }
    }

    // 停止排序
    stopSorting() {
        this.isSorting = false;
    }

    // 重置可视化
    reset() {
        this.isSorting = false;
        this.clearAllHighlights();
        document.getElementById('sort-btn').disabled = false;
        document.getElementById('generate-btn').disabled = false;
    }

    // 清除所有高亮
    clearAllHighlights() {
        this.bars.forEach(bar => {
            bar.className = 'bar';
        });
    }

    // 显示统计信息
    updateStats(stats) {
        document.getElementById('comparisons').textContent = stats.comparisons;
        document.getElementById('swaps').textContent = stats.swaps;
        document.getElementById('execution-time').textContent = `${stats.executionTime}ms`;
    }

    // 更新算法描述
    updateAlgorithmDescription(description) {
        const descElement = document.getElementById('algorithm-description');
        descElement.innerHTML = `
            <h4>${description.name}</h4>
            <p><strong>${description.complexity}</strong></p>
            <p>${description.description}</p>
        `;
    }
}