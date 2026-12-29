class Solution {
    // returns index
    findPivot(nums: number[]): number {
        let left = 0;
        let right = nums.length - 1;
        while (left < right) {
            // alrd sorted
            if (nums[left] < nums[right]) return right;
            const midIndex = Math.floor((left + right) / 2);
            const val = nums[midIndex];
            // if rhs bigger than midVal, means midVal is the pivot
            if (val > nums[midIndex + 1]) return midIndex;

            if (val > nums[left]) {
                // drop left
                left = midIndex + 1;
            } else {
                // drop right
                right = midIndex - 1;
            }
        }
        return left;
    }
    binarySearch(nums: number[], left: number = 0, right: number = nums.length - 1, target: number): number {
        if (left > right) return -1;
        const midIndex = Math.floor((right + left) / 2);
        const val = nums[midIndex];
        if (val === target) return midIndex;
        if (val > target) {
            // recurse lhs
            return this.binarySearch(nums, left, midIndex - 1, target);
        }
        // recurse rhs
        return this.binarySearch(nums, midIndex + 1, right, target);
    }
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // idea is binary search for a number that is:
        // 1) preceeded by a smaller number (or below 0 index)
        // 2) followed by a bigger number (or beyond length)
        // that is the biggest number
        // if we can find the biggest number, then we can
        // basically split into 2 sorted array and binary search with target
        const pivotIndex = this.findPivot(nums);
        const pivotVal = nums[pivotIndex]; // biggest val
        if (target > pivotVal) {
            return -1;
        }
        if (target === pivotVal) return pivotIndex;
        if (target >= nums[0]) {
            return this.binarySearch(nums, 0, pivotIndex - 1, target);
        }
        return this.binarySearch(nums, pivotIndex + 1, nums.length - 1, target);
    }
}
