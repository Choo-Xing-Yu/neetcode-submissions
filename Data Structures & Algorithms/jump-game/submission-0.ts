class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let left = 0;

        while (left < nums.length) {
            const right = left + nums[left];
            if (left === nums.length - 1) return true;
            let maxRight = 0;
            let next = left + 1;
            for (let i = next; i <= right; i++) {
                const newRight = nums[i] + i;
                if (newRight > maxRight) {
                    maxRight = newRight;
                    next = i;
                }
            }

            if (maxRight === 0) return false; // cannot jump
            left = next;
        }

        return true;
    }
}
