class SortingAlgorithms {
    constructor() {
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = 0;
        this.endTime = 0;
    }

    // 冒泡排序
    async bubbleSort(array, visualizeCallback) {
        this.resetStats();
        const n = array.length;
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                // 高亮正在比较的元素
                await visualizeCallback('comparing', [j, j + 1]);
                
                this.comparisons++;
                if (array[j] > array[j + 1]) {
                    // 交换元素
                    await visualizeCallback('swapping', [j, j + 1]);
                    [array[j], array[j + 1]] = [array[j + 1], array[j]];
                    this.swaps++;
                    await visualizeCallback('swapped', [j, j + 1]);
                }
                
                // 移除高亮
                await visualizeCallback('normal', [j, j + 1]);
            }
            // 标记已排序的部分
            await visualizeCallback('sorted', [n - i - 1]);
        }
        // 标记第一个元素为已排序
        await visualizeCallback('sorted', [0]);
        
        this.endTime = Date.now();
        return array;
    }

    // 快速排序
    async quickSort(array, visualizeCallback) {
        this.resetStats();
        this.startTime = Date.now();
        
        await this.quickSortHelper(array, 0, array.length - 1, visualizeCallback);
        
        this.endTime = Date.now();
        return array;
    }

    async quickSortHelper(array, low, high, visualizeCallback) {
        if (low < high) {
            const pivotIndex = await this.partition(array, low, high, visualizeCallback);
            
            // 标记pivot为已排序
            await visualizeCallback('sorted', [pivotIndex]);
            
            // 递归排序左右两部分
            await this.quickSortHelper(array, low, pivotIndex - 1, visualizeCallback);
            await this.quickSortHelper(array, pivotIndex + 1, high, visualizeCallback);
        } else if (low === high) {
            // 单个元素标记为已排序
            await visualizeCallback('sorted', [low]);
        }
    }

    async partition(array, low, high, visualizeCallback) {
        const pivot = array[high];
        let i = low - 1;

        // 高亮pivot
        await visualizeCallback('pivot', [high]);

        for (let j = low; j < high; j++) {
            // 高亮当前比较元素
            await visualizeCallback('comparing', [j]);
            this.comparisons++;

            if (array[j] <= pivot) {
                i++;
                if (i !== j) {
                    // 交换元素
                    await visualizeCallback('swapping', [i, j]);
                    [array[i], array[j]] = [array[j], array[i]];
                    this.swaps++;
                    await visualizeCallback('swapped', [i, j]);
                }
            }
            
            // 移除比较高亮
            await visualizeCallback('normal', [j]);
        }

        // 将pivot放到正确位置
        if (i + 1 !== high) {
            await visualizeCallback('swapping', [i + 1, high]);
            [array[i + 1], array[high]] = [array[high], array[i + 1]];
            this.swaps++;
            await visualizeCallback('swapped', [i + 1, high]);
        }

        return i + 1;
    }

    // 归并排序
    async mergeSort(array, visualizeCallback) {
        this.resetStats();
        this.startTime = Date.now();
        
        const auxiliaryArray = [...array];
        await this.mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, visualizeCallback);
        
        this.endTime = Date.now();
        return array;
    }

    async mergeSortHelper(mainArray, startIdx, endIdx, auxiliaryArray, visualizeCallback) {
        if (startIdx === endIdx) {
            await visualizeCallback('sorted', [startIdx]);
            return;
        }

        const middleIdx = Math.floor((startIdx + endIdx) / 2);
        await this.mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, visualizeCallback);
        await this.mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, visualizeCallback);
        await this.doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, visualizeCallback);
    }

    async doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, visualizeCallback) {
        let k = startIdx;
        let i = startIdx;
        let j = middleIdx + 1;

        // 高亮正在合并的范围
        const mergeRange = [];
        for (let idx = startIdx; idx <= endIdx; idx++) {
            mergeRange.push(idx);
        }
        await visualizeCallback('merging', mergeRange);

        while (i <= middleIdx && j <= endIdx) {
            // 高亮正在比较的元素
            await visualizeCallback('comparing', [i, j]);
            this.comparisons++;

            if (auxiliaryArray[i] <= auxiliaryArray[j]) {
                mainArray[k++] = auxiliaryArray[i++];
            } else {
                mainArray[k++] = auxiliaryArray[j++];
                this.swaps++; // 这里计为移动操作
            }
            
            // 更新可视化
            await visualizeCallback('merged', [k - 1]);
        }

        while (i <= middleIdx) {
            mainArray[k++] = auxiliaryArray[i++];
            await visualizeCallback('merged', [k - 1]);
        }

        while (j <= endIdx) {
            mainArray[k++] = auxiliaryArray[j++];
            await visualizeCallback('merged', [k - 1]);
        }

        // 标记整个范围为已排序
        await visualizeCallback('sorted', mergeRange);
    }

    // 生成随机数组
    generateRandomArray(size, min = 10, max = 300) {
        const array = [];
        for (let i = 0; i < size; i++) {
            array.push(Math.floor(Math.random() * (max - min + 1)) + min);
        }
        return array;
    }

    // 重置统计数据
    resetStats() {
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = Date.now();
        this.endTime = 0;
    }

    // 获取算法描述
    getAlgorithmDescription(algorithm) {
        const descriptions = {
            bubble: {
                name: "冒泡排序",
                complexity: "时间复杂度: O(n²) | 空间复杂度: O(1)",
                description: "冒泡排序是一种简单的排序算法。它重复地遍历要排序的数列，一次比较两个元素，如果它们的顺序错误就把它们交换过来。遍历数列的工作是重复地进行直到没有再需要交换，也就是说该数列已经排序完成。"
            },
            quick: {
                name: "快速排序",
                complexity: "时间复杂度: O(n log n) 平均 | O(n²) 最坏 | 空间复杂度: O(log n)",
                description: "快速排序采用分治法策略来把一个序列分为较小和较大的两个子序列，然后递归地排序两个子序列。选择一个元素作为基准，通过一趟排序将待排序序列分割成独立的两部分，其中一部分记录的关键字均比另一部分的关键字小，则可分别对这两部分记录继续进行排序，以达到整个序列有序。"
            },
            merge: {
                name: "归并排序",
                complexity: "时间复杂度: O(n log n) | 空间复杂度: O(n)",
                description: "归并排序是建立在归并操作上的一种有效的排序算法。该算法是采用分治法的一个非常典型的应用。将已有序的子序列合并，得到完全有序的序列；即先使每个子序列有序，再使子序列段间有序。若将两个有序表合并成一个有序表，称为二路归并。"
            }
        };
        return descriptions[algorithm] || descriptions.bubble;
    }

    // 获取统计数据
    getStats() {
        return {
            comparisons: this.comparisons,
            swaps: this.swaps,
            executionTime: this.endTime ? this.endTime - this.startTime : 0
        };
    }
}