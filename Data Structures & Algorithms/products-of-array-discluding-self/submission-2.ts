class Solution {
    nSq(nums: number[]): number[] {
        const ans: number[] = new Array(nums.length).fill(-1);
        for (let i = 0; i < nums.length; i++) {
            // i is cur
            let product = 1;
            for (let j = 0; j < nums.length; j++) {
                if (i === j) continue;
                product *= nums[j];
            }
            ans[i] = product;
        }
        return ans;
    }

    n(nums: number[]): number[] {
        const suffixProducts: number[] = new Array(nums.length).fill(1);
        let suffixProduct = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
            suffixProduct *= nums[i];
            suffixProducts[i] = suffixProduct
        }
        const prefixProducts: number[] = new Array(nums.length).fill(1);
        let prefixProduct = 1;
        for (let i = 0; i < nums.length; i++) {
            prefixProduct *= nums[i];
            prefixProducts[i] = prefixProduct
        }
        const ans: number[] = new Array(nums.length).fill(1);
        for (let i = 0; i < ans.length; i++) {
            if (i === 0) {
                ans[i] = suffixProducts[i + 1];
                continue;
            }
            if (i === ans.length - 1) {
                ans[i] = prefixProducts[i - 1];
                continue;
            }
            ans[i] = suffixProducts[i + 1] * prefixProducts[i - 1];
        }
        return ans;

    }
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        return this.n(nums);
    }
}
