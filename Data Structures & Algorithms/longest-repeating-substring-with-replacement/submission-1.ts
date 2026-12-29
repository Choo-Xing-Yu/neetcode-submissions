class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let start = 0;
        let ans = 0;
        let maxFreq = 0;
        const countMap = new Map<string, number>();

        for (let end = 0; end < s.length; end++) {
            const c = s[end];
            const countAdd = (countMap.get(c) ?? 0) + 1;
            countMap.set(c, countAdd);
            maxFreq = Math.max(maxFreq, countAdd);
            let length = end - start + 1;
            while (length - maxFreq > k) {
                // beyond k, so we shift start
                const cStart = s[start];
                countMap.set(cStart, (countMap.get(cStart) ?? 0) - 1);
                start++;
                length--;
            }
            ans = Math.max(ans, length);
        }

        return ans;
    }
}
